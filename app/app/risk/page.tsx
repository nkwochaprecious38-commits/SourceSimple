import { getCtx, money, fdate } from "@/lib/app";
import { PageHead, Card, Badge, Empty, riskTone } from "@/components/AppUi";
import { AiButton } from "@/components/Actions";
export const metadata = { title: "Risk" };
export default async function Risk() {
  const { sb } = await getCtx();
  const { data } = await sb.from("ss_suppliers").select("*").order("risk_score", { ascending: false, nullsFirst: false });
  return (<>
    <PageHead title="Risk management" sub="Scout rates financial, operational, compliance and geographic risk from your supplier record. Concentration is calculated from your real spend. The overall score is computed in code." />
    {data?.length ? <div className="space-y-4">{data.map((s: any) => { const f = s.risk_factors; return <Card key={s.id}>
      <div className="flex flex-wrap items-start justify-between gap-3"><div><h2 className="serif text-xl">{s.name}</h2><p className="text-sm text-gray-500">{[s.category, s.country, money(s.annual_spend)].filter(Boolean).join(" · ")}</p></div>
        <div className="flex items-center gap-3">{s.risk_level && <Badge tone={riskTone(s.risk_level)}>{s.risk_level} risk · {s.risk_score}/100</Badge>}<AiButton action="risk" body={{ supplierId: s.id }} label={s.risk_level ? "Reassess" : "Assess risk"} busyLabel="Assessing…" className="btn-outline !py-2 text-sm" /></div></div>
      {f && <div className="mt-4 grid gap-6 lg:grid-cols-[1fr_1.4fr]"><div className="space-y-2 text-sm">{(["financial", "operational", "compliance", "geographic", "concentration"] as const).map((k) => <div key={k}><div className="flex justify-between capitalize"><span>{k}</span><span>{f[k]}</span></div><div className="h-1.5 rounded bg-black/10"><div className={`h-full rounded ${f[k] >= 60 ? "bg-red-600" : f[k] >= 35 ? "bg-amber-500" : "bg-green-600"}`} style={{ width: `${f[k]}%` }} /></div></div>)}<p className="pt-1 text-[12px] text-gray-500">Share of your total spend: {f.spend_share_pct}%</p></div>
        <div className="text-sm"><p className="text-gray-700">{s.risk_summary}</p>{f.recommendations?.length > 0 && <ul className="mt-3 list-disc space-y-1 pl-5 text-gray-700">{f.recommendations.map((r: string, i: number) => <li key={i}>{r}</li>)}</ul>}<p className="mt-3 text-[12px] text-gray-500">{f.basis} Assessed {fdate(s.risk_assessed_at)}.</p></div></div>}</Card>; })}</div>
      : <Empty title="No suppliers to assess" text="Add suppliers first, then assess each one here." />}
  </>);
}
