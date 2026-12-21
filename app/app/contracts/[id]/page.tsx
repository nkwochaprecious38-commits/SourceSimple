import Link from "next/link";
import { notFound } from "next/navigation";
import { getCtx, money, fdate } from "@/lib/app";
import { PageHead, Card, Badge } from "@/components/AppUi";
import { AiButton } from "@/components/Actions";
import { AskForm } from "@/components/ContractForms";
export default async function ContractPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params; const { sb } = await getCtx();
  const { data: c } = await sb.from("ss_contracts").select("*, ss_suppliers(name)").eq("id", id).maybeSingle(); if (!c) notFound();
  const { data: qa } = await sb.from("ss_contract_questions").select("*").eq("contract_id", id).order("created_at", { ascending: false });
  const s = c.ai_summary; const sev: Record<string, any> = { high: "red", medium: "amber", low: "gray" };
  const Row = ({ l, v }: { l: string; v: any }) => <div><p className="text-[12px] uppercase tracking-wider text-gray-500">{l}</p><p className="mt-1">{v}</p></div>;
  return (<>
    <Link href="/app/contracts" className="text-sm text-gray-500 hover:underline">← Contracts</Link>
    <PageHead title={c.title} sub={[c.ss_suppliers?.name, money(c.value), `${fdate(c.start_date)} to ${fdate(c.end_date)}`].filter(Boolean).join(" · ")} action={<AiButton action="contract_summary" body={{ contractId: id }} label={s ? "Re-run summary" : "Summarise with Scout"} busyLabel="Reading contract…" />} />
    {s ? <Card className="mb-6"><h2 className="serif text-2xl">Scout's summary</h2>
      <div className="mt-5 grid gap-5 sm:grid-cols-2"><Row l="Parties" v={s.parties.join(" · ") || "Not stated"} /><Row l="Term" v={s.term} /><Row l="Value" v={s.value} /><Row l="Renewal" v={s.renewal} /><Row l="Payment terms" v={s.payment_terms} /><Row l="Termination" v={s.termination} /></div>
      {s.obligations.length > 0 && <><h3 className="mt-6 font-medium">Key obligations</h3><ul className="mt-2 list-disc space-y-1 pl-5 text-gray-700">{s.obligations.map((o: string, i: number) => <li key={i}>{o}</li>)}</ul></>}
      {s.risks.length > 0 && <><h3 className="mt-6 font-medium">Flags for review</h3><ul className="mt-2 space-y-2">{s.risks.map((r: any, i: number) => <li key={i} className="rounded bg-cream p-3 text-sm"><Badge tone={sev[r.severity]}>{r.severity}</Badge> {r.issue}<p className="mt-1 text-gray-500">{r.clause}</p></li>)}</ul></>}
      <p className="mt-5 text-[12px] text-gray-500">AI-generated draft. Verify against the contract before acting.</p></Card>
      : <Card className="mb-6"><p className="text-gray-600">No summary yet. Run Scout to extract parties, term, renewal mechanics, obligations and flags. Dates found in the contract fill any blanks above.</p></Card>}
    <Card><h2 className="serif text-2xl">Ask this contract</h2><div className="mt-4"><AskForm contractId={id} /></div>
      <div className="mt-6 space-y-5">{qa?.map((q: any) => <div key={q.id} className="border-t border-black/10 pt-5"><p className="font-medium">{q.question}</p><p className="mt-2 text-gray-700">{q.answer}</p>{q.citations?.map((x: any, i: number) => <blockquote key={i} className="mt-2 border-l-2 border-accent pl-3 text-sm text-gray-600">“{x.quote}” <span className="text-gray-400">{x.location}</span></blockquote>)}</div>)}{!qa?.length && <p className="text-gray-500">No questions yet.</p>}</div></Card>
  </>);
}
