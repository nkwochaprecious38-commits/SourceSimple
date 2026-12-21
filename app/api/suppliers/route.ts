import { z } from "zod";
import { supabaseServer } from "@/lib/supabase/server";
import { PLANS, type PlanId } from "@/lib/plans";
const Row = z.object({ name: z.string().trim().min(1).max(200), category: z.string().max(100).optional().nullable(), contact_email: z.string().max(200).optional().nullable(), website: z.string().max(200).optional().nullable(), country: z.string().max(100).optional().nullable(), annual_spend: z.coerce.number().min(0).max(1e12).optional().default(0), status: z.enum(["active", "onboarding", "on_hold", "offboarded"]).optional().default("active"), notes: z.string().max(4000).optional().nullable() });
/** Creates suppliers (single or bulk/CSV) while enforcing the plan's supplier cap on the server. */
export async function POST(req: Request) {
  const sb = await supabaseServer(); const { data: { user } } = await sb.auth.getUser();
  if (!user) return Response.json({ error: "Not signed in" }, { status: 401 });
  const parsed = z.object({ rows: z.array(Row).min(1).max(500) }).safeParse(await req.json().catch(() => null));
  if (!parsed.success) return Response.json({ error: "Invalid supplier data: " + parsed.error.issues[0]?.message }, { status: 400 });
  const { data: sub } = await sb.from("ss_subscriptions").select("plan,status").eq("user_id", user.id).maybeSingle();
  const plan = (sub?.status === "active" ? sub.plan : "trial") as PlanId; const cap = PLANS[plan]?.suppliers ?? 5;
  const { count } = await sb.from("ss_suppliers").select("id", { count: "exact", head: true });
  const room = cap - (count ?? 0);
  if (room <= 0) return Response.json({ error: `Your ${PLANS[plan].name} plan allows ${cap} suppliers. Upgrade in Billing to add more.` }, { status: 402 });
  const rows = parsed.data.rows.slice(0, room);
  const { error } = await sb.from("ss_suppliers").insert(rows.map((r) => ({ ...r, user_id: user.id })));
  if (error) return Response.json({ error: error.message }, { status: 400 });
  return Response.json({ added: rows.length, skipped: parsed.data.rows.length - rows.length });
}
