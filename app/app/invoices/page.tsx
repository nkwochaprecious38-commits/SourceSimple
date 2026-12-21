import { getCtx, money, fdate } from "@/lib/app";
import { PageHead, Card, Badge, Empty } from "@/components/AppUi";
import InvoiceForm from "@/components/InvoiceForm";
import { DeleteButton, StatusSelect } from "@/components/Actions";
export const metadata = { title: "Invoices" };
const TONE: Record<string, any> = { matched: "green", over_billed: "red", under_received: "amber", no_po: "amber", duplicate: "red" };
export default async function Invoices() {
  const { sb } = await getCtx();
  const [{ data }, { data: sup }] = await Promise.all([sb.from("ss_invoices").select("*").order("created_at", { ascending: false }), sb.from("ss_suppliers").select("id,name").order("name")]);
  return (<>
    <PageHead title="Procure-to-pay" sub="Enter an invoice with its purchase order and received value. The three-way match is calculated exactly, with a 2% tolerance, and duplicates are flagged." />
    <InvoiceForm suppliers={sup || []} />
    {data?.length ? <Card className="overflow-x-auto !p-0"><table className="w-full min-w-[820px] text-left text-[14px]"><thead className="border-b border-black/10 text-[12px] uppercase tracking-wider text-gray-500"><tr>{["Invoice", "Supplier", "Invoice", "PO", "Received", "Match", "Decision", ""].map((h, i) => <th key={i} className="px-4 py-3 font-medium">{h}</th>)}</tr></thead>
      <tbody className="divide-y divide-black/5">{data.map((i: any) => <tr key={i.id} className="align-top"><td className="px-4 py-3"><p className="font-medium">{i.invoice_number}</p><p className="text-[12px] text-gray-500">{i.po_number ? `PO ${i.po_number}` : "No PO"} · due {fdate(i.due_date)}</p></td><td className="px-4 py-3">{i.supplier_name}</td><td className="px-4 py-3">{money(i.invoice_amount)}</td><td className="px-4 py-3">{i.po_amount == null ? "—" : money(i.po_amount)}</td><td className="px-4 py-3">{i.received_amount == null ? "—" : money(i.received_amount)}</td>
        <td className="max-w-[260px] px-4 py-3"><Badge tone={TONE[i.match_result?.status] || "gray"}>{(i.match_result?.status || "").replace("_", " ")}</Badge><p className="mt-1 text-[12px] text-gray-500">{i.match_result?.verdict}</p></td>
        <td className="px-4 py-3"><StatusSelect table="ss_invoices" id={i.id} value={i.status} options={["matched", "exception", "pending", "approved", "disputed", "paid"]} /></td><td className="px-4 py-3 text-right"><DeleteButton table="ss_invoices" id={i.id} /></td></tr>)}</tbody></table></Card>
      : <Empty title="No invoices yet" text="Add an invoice above to see the three-way match." />}
  </>);
}
