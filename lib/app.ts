import { redirect } from "next/navigation";
import { supabaseServer } from "@/lib/supabase/server";
import { PLANS, type PlanId } from "@/lib/plans";

export async function getCtx() {
  const sb = await supabaseServer();
  const { data: { user } } = await sb.auth.getUser();
  if (!user) redirect("/sign-in");
  const { data: sub, error } = await sb.from("ss_subscriptions").select("*").eq("user_id", user.id).maybeSingle();
  const schemaMissing = !!error && (error.code === "PGRST205" || error.code === "42P01" || /schema cache|does not exist/i.test(error.message));
  const plan: PlanId = sub?.status === "active" && sub.plan in PLANS ? (sub.plan as PlanId) : "trial";
  let used = 0;
  if (!schemaMissing) {
    let q = sb.from("ss_usage_events").select("id", { count: "exact", head: true }).eq("user_id", user.id);
    if (plan !== "trial") { const d = new Date(); d.setDate(1); d.setHours(0, 0, 0, 0); q = q.gte("created_at", d.toISOString()); }
    used = (await q).count ?? 0;
  }
  const isAdmin = (process.env.ADMIN_EMAILS || "").split(",").map((s) => s.trim().toLowerCase()).filter(Boolean).includes((user.email || "").toLowerCase());
  return { sb, user, sub, plan, planInfo: PLANS[plan], used, limit: PLANS[plan].aiActions, schemaMissing, isAdmin };
}
export const money = (n: number | null | undefined) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(Number(n || 0));
export const fdate = (d?: string | null) => d ? new Date(d).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) : "—";
