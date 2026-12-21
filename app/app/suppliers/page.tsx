import { getCtx, money } from "@/lib/app";
import { PageHead, Card, Badge, Empty, riskTone } from "@/components/AppUi";
import SupplierTools from "@/components/SupplierTools";
import { DeleteButton, StatusSelect } from "@/components/Actions";
export const metadata = { title: "Suppliers" };
export default async function Suppliers() {
  const { sb, planInfo } = await getCtx();
  const { data } = await sb.from("ss_suppliers").select("*").order("created_at", { ascending: false });
  const cap = planInfo.suppliers > 99999 ? "unlimited" : planInfo.suppliers;
  return (<>
    <PageHead title="Suppliers" sub={`One record per supplier. ${data?.length ?? 0} of ${cap} used on your ${planInfo.name} plan.`} />
    <SupplierTools />
    {data?.length ? <Card className="overflow-x-auto !p-0"><table className="w-full min-w-[720px] text-left text-[14px]"><thead className="border-b border-black/10 text-[12px] uppercase tracking-wider text-gray-500"><tr>{["Supplier", "Category", "Country", "Annual spend", "Status", "Risk", ""].map((h) => <th key={h} className="px-4 py-3 font-medium">{h}</th>)}</tr></thead>
      <tbody className="divide-y divide-black/5">{data.map((s: any) => <tr key={s.id}><td className="px-4 py-3"><p className="font-medium">{s.name}</p><p className="text-[12px] text-gray-500">{s.contact_email || s.website || ""}</p></td><td className="px-4 py-3">{s.category || "—"}</td><td className="px-4 py-3">{s.country || "—"}</td><td className="px-4 py-3">{money(s.annual_spend)}</td>
        <td className="px-4 py-3"><StatusSelect table="ss_suppliers" id={s.id} value={s.status} options={["active", "onboarding", "on_hold", "offboarded"]} /></td>
        <td className="px-4 py-3">{s.risk_level ? <Badge tone={riskTone(s.risk_level)}>{s.risk_level} · {s.risk_score}</Badge> : <span className="text-gray-400">Not assessed</span>}</td><td className="px-4 py-3 text-right"><DeleteButton table="ss_suppliers" id={s.id} confirm={`Delete ${s.name}? Linked contracts and invoices will keep their data but lose the link.`} /></td></tr>)}</tbody></table></Card>
      : <Empty title="No suppliers yet" text="Add your first supplier or import your list from a spreadsheet." />}
  </>);
}
