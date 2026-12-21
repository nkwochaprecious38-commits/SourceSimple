import { createHmac, timingSafeEqual } from "crypto";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { planByAmount } from "@/lib/plans";
export const runtime = "nodejs";
function verify(raw: string, header: string | null, secret: string) {
  if (!header) return false;
  const parts = Object.fromEntries(header.split(",").map((kv) => kv.split("=") as [string, string]));
  const t = parts.t; const sigs = header.split(",").filter((x) => x.startsWith("v1=")).map((x) => x.slice(3));
  if (!t || !sigs.length || Math.abs(Date.now() / 1000 - Number(t)) > 300) return false;
  const exp = createHmac("sha256", secret).update(`${t}.${raw}`).digest("hex");
  return sigs.some((s) => s.length === exp.length && timingSafeEqual(Buffer.from(s), Buffer.from(exp)));
}
/** Activates plans ONLY from Stripe events whose signature verifies against STRIPE_WEBHOOK_SECRET. */
export async function POST(req: Request) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET; if (!secret) return new Response("Webhook not configured", { status: 503 });
  const raw = await req.text();
  if (!verify(raw, req.headers.get("stripe-signature"), secret)) return new Response("Bad signature", { status: 400 });
  let evt: any; try { evt = JSON.parse(raw); } catch { return new Response("Bad payload", { status: 400 }); }
  if (evt.type === "checkout.session.completed") {
    const s = evt.data.object; if (s.payment_status !== "paid") return Response.json({ ok: true, ignored: "unpaid" });
    const plan = planByAmount(s.amount_total); if (!plan) return Response.json({ ok: true, ignored: "unknown amount" });
    let db; try { db = supabaseAdmin(); } catch { return new Response("Server missing SUPABASE_SERVICE_ROLE_KEY", { status: 503 }); }
    let userId: string | null = s.client_reference_id || null;
    if (!userId && s.customer_details?.email) {
      const { data } = await db.auth.admin.listUsers({ perPage: 1000 });
      userId = data.users.find((u) => u.email?.toLowerCase() === s.customer_details.email.toLowerCase())?.id ?? null;
    }
    if (!userId) return Response.json({ ok: true, ignored: "no matching user" });
    await db.from("ss_subscriptions").upsert({ user_id: userId, plan, status: "active", source: "stripe", stripe_customer_id: s.customer || null, stripe_session_id: s.id, current_period_start: new Date().toISOString(), updated_at: new Date().toISOString() });
    await db.from("ss_notifications").insert({ user_id: userId, title: `${plan[0].toUpperCase() + plan.slice(1)} plan activated`, body: "Thanks for subscribing. Your new limits are live.", href: "/app/billing" });
  } else if (evt.type === "customer.subscription.deleted" && evt.data.object.customer) {
    let db; try { db = supabaseAdmin(); } catch { return new Response("Server missing SUPABASE_SERVICE_ROLE_KEY", { status: 503 }); }
    await db.from("ss_subscriptions").update({ status: "canceled", updated_at: new Date().toISOString() }).eq("stripe_customer_id", evt.data.object.customer);
  }
  return Response.json({ received: true });
}
