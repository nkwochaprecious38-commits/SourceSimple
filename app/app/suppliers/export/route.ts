import { supabaseServer } from "@/lib/supabase/server";
const esc = (v: any) => { const s = v == null ? "" : String(v); return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s; };
export async function GET() {
  const sb = await supabaseServer(); const { data: { user } } = await sb.auth.getUser(); if (!user) return new Response("Unauthorized", { status: 401 });
  const { data } = await sb.from("ss_suppliers").select("name,category,contact_email,website,country,annual_spend,status,risk_score,risk_level,notes");
  const cols = ["name", "category", "contact_email", "website", "country", "annual_spend", "status", "risk_score", "risk_level", "notes"];
  const csv = [cols.join(","), ...(data || []).map((r: any) => cols.map((c) => esc(r[c])).join(","))].join("\n");
  return new Response(csv, { headers: { "Content-Type": "text/csv", "Content-Disposition": 'attachment; filename="suppliers.csv"' } });
}
