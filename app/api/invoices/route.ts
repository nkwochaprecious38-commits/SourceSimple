import { z } from "zod";
import { supabaseServer } from "@/lib/supabase/server";
import { threeWayMatch } from "@/lib/match";
const B = z.object({ supplier_id: z.string().uuid().nullable().optional(), supplier_name: z.string({ error: "Choose a supplier or type a supplier name." }).trim().min(1, "Choose a supplier or type a supplier name.").max(200), invoice_number: z.string().trim().min(1, "Invoice number is required.").max(100), po_number: z.string().max(100).optional().nullable(), invoice_amount: z.coerce.number({ error: "Enter the invoice amount." }).positive("Invoice amount must be greater than zero.").max(1e12), po_amount: z.coerce.number().min(0).nullable().optional(), received_amount: z.coerce.number().min(0).nullable().optional(), invoice_date: z.string().optional().nullable(), due_date: z.string().optional().nullable() });
export async function POST(req: Request) {
  const sb = await supabaseServer(); const { data: { user } } = await sb.auth.getUser();
  if (!user) return Response.json({ error: "Not signed in" }, { status: 401 });
  const p = B.safeParse(await req.json().catch(() => null)); if (!p.success) return Response.json({ error: p.error.issues[0]?.message || "Invalid invoice" }, { status: 400 });
  const b = p.data;
  const { count } = await sb.from("ss_invoices").select("id", { count: "exact", head: true }).eq("invoice_number", b.invoice_number).ilike("supplier_name", b.supplier_name);
  const m = threeWayMatch({ invoice: b.invoice_amount, po: b.po_amount ?? null, received: b.received_amount ?? null, duplicate: (count ?? 0) > 0 });
  const { data, error } = await sb.from("ss_invoices").insert({ ...b, invoice_date: b.invoice_date || null, due_date: b.due_date || null, user_id: user.id, match_result: m, status: m.status === "matched" ? "matched" : "exception" }).select().single();
  if (error) return Response.json({ error: error.message }, { status: 400 });
  if (m.status !== "matched") await sb.from("ss_notifications").insert({ user_id: user.id, title: `Invoice ${b.invoice_number} needs review`, body: m.verdict, href: "/app/invoices" });
  return Response.json({ invoice: data, match: m });
}
