import Link from "next/link";
import { notFound } from "next/navigation";
import { getCtx, money, fdate } from "@/lib/app";
import { PageHead, Card, Badge } from "@/components/AppUi";
import { AiButton } from "@/components/Actions";
import { BidForm, AwardButton } from "@/components/SourcingForms";
export default async function EventPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params; const { sb } = await getCtx();
  const { data: e } = await sb.from("ss_sourcing_events").select("*").eq("id", id).maybeSingle(); if (!e) notFound();
  const [{ data: bids }, { data: sup }] = await Promise.all([sb.from("ss_bids").select("*").eq("event_id", id).order("ai_score", { ascending: false, nullsFirst: false }), sb.from("ss_suppliers").select("id,name").order("name")]);
  const prices = (bids || []).map((b: any) => Number(b.price)).filter((p) => p > 0); const low = prices.length ? Math.min(...prices) : 0, high = prices.length ? Math.max(...prices) : 0;
  const scored = (bids || []).some((b: any) => b.ai_score != null);
  return (<>
    <Link href="/app/sourcing" className="text-sm text-gray-500 hover:underline">← Sourcing</Link>
    <PageHead title={e.title} sub={[e.category, `Budget ${money(e.budget)}`, e.due_date && `Due ${fdate(e.due_date)}`].filter(Boolean).join(" · ")} action={<Badge tone={e.status === "awarded" ? "green" : "blue"}>{e.status}</Badge>} />
    {e.description && <Card className="mb-6"><p className="whitespace-pre-wrap text-gray-600">{e.description}</p></Card>}
    <Card className="mb-6"><div className="flex flex-wrap items-center justify-between gap-3"><h2 className="serif text-2xl">Questionnaire & criteria</h2><AiButton action="questionnaire" body={{ eventId: id }} label={e.questionnaire ? "Regenerate with Scout" : "Draft with Scout"} busyLabel="Drafting…" /></div>
      {e.criteria ? <div className="mt-5 grid gap-8 lg:grid-cols-[1fr_1.4fr]">
        <div><h3 className="font-medium">Evaluation criteria</h3><ul className="mt-3 space-y-3">{e.criteria.map((c: any) => <li key={c.name} className="text-sm"><div className="flex justify-between"><span className="font-medium">{c.name}</span><span>{c.weight}%</span></div><div className="mt-1 h-1.5 rounded bg-black/10"><div className="h-full rounded bg-brand" style={{ width: `${c.weight}%` }} /></div><p className="mt-1 text-gray-500">{c.description}</p></li>)}</ul></div>
        <div><h3 className="font-medium">Questionnaire</h3><div className="mt-3 space-y-4">{e.questionnaire.map((s: any) => <div key={s.title}><p className="text-sm font-semibold text-brand">{s.title}</p><ol className="mt-1 list-decimal space-y-1 pl-5 text-sm text-gray-700">{s.questions.map((q: any, i: number) => <li key={i}>{q.text} <span className="text-[11px] uppercase text-gray-400">{q.type.replace("_", "/")}</span></li>)}</ol></div>)}</div></div></div>
        : <p className="mt-3 text-gray-500">No questionnaire yet. Scout will draft sections, questions and weighted criteria (including price) from your description.</p>}</Card>
    <Card className="mb-6"><h2 className="serif mb-5 text-2xl">Add a bid</h2><BidForm eventId={id} suppliers={sup || []} /></Card>
    <Card><div className="flex flex-wrap items-center justify-between gap-3"><div><h2 className="serif text-2xl">Bids & comparison</h2>{prices.length > 1 && <p className="mt-1 text-sm text-gray-500">Lowest {money(low)} · Highest {money(high)} · Spread {money(high - low)} ({Math.round(((high - low) / low) * 100)}%){Number(e.budget) > 0 && ` · Lowest vs budget ${Math.round(((low - e.budget) / e.budget) * 100)}%`}</p>}</div>
      {bids?.length ? <AiButton action="score" body={{ eventId: id }} label={scored ? "Re-score bids" : "Score all bids"} busyLabel="Scoring…" /> : null}</div>
      {bids?.length ? <div className="mt-5 overflow-x-auto"><table className="w-full min-w-[680px] text-left text-[14px]"><thead className="border-b border-black/10 text-[12px] uppercase tracking-wider text-gray-500"><tr>{["#", "Supplier", "Price", "Score /100", "Scout's comment", ""].map((h) => <th key={h} className="px-3 py-2 font-medium">{h}</th>)}</tr></thead>
        <tbody className="divide-y divide-black/5">{bids.map((b: any, i: number) => <tr key={b.id} className="align-top"><td className="px-3 py-3">{b.ai_score != null ? i + 1 : "—"}</td><td className="px-3 py-3 font-medium">{b.supplier_name}</td><td className="px-3 py-3">{money(b.price)}{Number(b.price) === low && prices.length > 1 && <Badge tone="green">lowest</Badge>}</td>
          <td className="px-3 py-3">{b.ai_score ?? "—"}{b.criteria_scores?.scores && <p className="mt-1 text-[11px] text-gray-500">{Object.entries(b.criteria_scores.scores).map(([k, v]) => `${k} ${v}`).join(" · ")}</p>}</td><td className="max-w-sm px-3 py-3 text-gray-600">{b.ai_comment || "Not scored yet"}</td><td className="px-3 py-3">{e.status !== "awarded" && <AwardButton eventId={id} bidId={b.id} name={b.supplier_name} />}</td></tr>)}</tbody></table>
        <p className="mt-3 text-[12px] text-gray-500">Scores 0-5 per quality criterion come from the AI; price score and all weighting are calculated in code (lowest price ÷ bid price).</p></div> : <p className="mt-3 text-gray-500">No bids yet.</p>}</Card>
  </>);
}
