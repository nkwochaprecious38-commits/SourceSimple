import Link from "next/link";
import { getCtx, money, fdate } from "@/lib/app";
import { PageHead, Card, Badge, Empty } from "@/components/AppUi";
import { UploadContract } from "@/components/ContractForms";
import { DeleteButton } from "@/components/Actions";
export const metadata = { title: "Contracts" };
export default async function Contracts() {
  const { sb, user } = await getCtx();
  const [{ data }, { data: sup }] = await Promise.all([sb.from("ss_contracts").select("*, ss_suppliers(name)").order("end_date", { ascending: true, nullsFirst: false }), sb.from("ss_suppliers").select("id,name").order("name")]);
  const soon = (d?: string) => d && (new Date(d).getTime() - Date.now()) / 864e5 <= 60 && new Date(d).getTime() >= Date.now() - 864e5;
  return (<>
    <PageHead title="Contracts" sub="Upload agreements, get a structured summary, and ask questions that are answered from the document itself." />
    <UploadContract suppliers={sup || []} userId={user.id} />
    {data?.length ? <Card className="overflow-x-auto !p-0"><table className="w-full min-w-[700px] text-left text-[14px]"><thead className="border-b border-black/10 text-[12px] uppercase tracking-wider text-gray-500"><tr>{["Contract", "Supplier", "Value", "Ends", "Analysis", ""].map((h) => <th key={h} className="px-4 py-3 font-medium">{h}</th>)}</tr></thead>
      <tbody className="divide-y divide-black/5">{data.map((c: any) => <tr key={c.id}><td className="px-4 py-3"><Link href={`/app/contracts/${c.id}`} className="font-medium hover:underline">{c.title}</Link></td><td className="px-4 py-3">{c.ss_suppliers?.name || "—"}</td><td className="px-4 py-3">{money(c.value)}</td>
        <td className="px-4 py-3">{fdate(c.end_date)} {soon(c.end_date) && <Badge tone="amber">soon</Badge>} {c.auto_renew && <Badge>auto-renew</Badge>}</td><td className="px-4 py-3">{c.ai_summary ? <Badge tone="green">summarised</Badge> : <span className="text-gray-400">Not yet</span>}</td><td className="px-4 py-3 text-right"><DeleteButton table="ss_contracts" id={c.id} confirm="Delete this contract and its Q&A?" /></td></tr>)}</tbody></table></Card>
      : <Empty title="No contracts yet" text="Upload your first agreement above." />}
  </>);
}
