import { z } from "zod";
import { supabaseServer } from "@/lib/supabase/server";
import { supabaseAdmin } from "@/lib/supabase/admin";
/** Trusted administrative activation (e.g. after confirming a payment in the Stripe dashboard). */
export async function POST(req: Request) {
  const sb = await supabaseServer(); const { data: { user } } = await sb.auth.getUser();
  const admins = (process.env.ADMIN_EMAILS || "").split(",").map((s) => s.trim().toLowerCase()).filter(Boolean);
  if (!user || !admins.includes((user.email || "").toLowerCase())) return Response.json({ error: "Forbidden" }, { status: 403 });
  const p = z.object({ email: z.string().email(), plan: z.enum(["trial", "starter", "professional", "business"]) }).safeParse(await req.json().catch(() => null));
  if (!p.success) return Response.json({ error: "Invalid input" }, { status: 400 });
  try {
    const db = supabaseAdmin(); const { data } = await db.auth.admin.listUsers({ perPage: 1000 });
    const target = data.users.find((u) => u.email?.toLowerCase() === p.data.email.toLowerCase()); if (!target) return Response.json({ error: "No user with that email" }, { status: 404 });
    await db.from("ss_subscriptions").upsert({ user_id: target.id, plan: p.data.plan, status: p.data.plan === "trial" ? "inactive" : "active", source: "admin", current_period_start: new Date().toISOString(), updated_at: new Date().toISOString() });
    return Response.json({ message: `${p.data.email} is now on ${p.data.plan}.` });
  } catch (e: any) { return Response.json({ error: e.message }, { status: 500 }); }
}
