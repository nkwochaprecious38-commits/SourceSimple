import Link from "next/link";
import { getCtx, money, fdate } from "@/lib/app";
import { PageHead, Card, Badge, Empty } from "@/components/AppUi";
import RequestForm from "@/components/RequestForm";
import { AiButton, DeleteButton, StatusSelect } from "@/components/Actions";
export const metadata = { title: "Intake" };
const ROUTE: Record<string, string> = { quick_buy: "Quick buy", sourcing_event: "Run a sourcing event", existing_contract: "Use an existing contract", needs_clarification: "Needs clarification" };
export default async function Requests() {
  const { sb } = await getCtx();
  const { data } = await sb.from("ss_requests").select("*").order("created_at", { ascending: false });
  return (<>
    <PageHead title="Intake & orchestration" sub="One front door for purchase requests. Scout triages each one into a category, urgency and route." />
    <RequestForm />
    {data?.length ? <div className="space-y-4">{data.map((r: any) => <Card key={r.id}>
      <div className="flex flex-wrap items-start justify-between gap-3"><div><h2 className="serif text-xl">{r.title}</h2><p className="mt-1 text-sm text-gray-500">{[r.requester, r.category, money(r.estimated_spend), fdate(r.created_at)].filter(Boolean).join(" · ")}</p></div>
        <div className="flex items-center gap-2"><StatusSelect table="ss_requests" id={r.id} value={r.status} options={["new", "in_review", "approved", "declined"]} /><DeleteButton table="ss_requests" id={r.id} /></div></div>
      {r.description && <p className="mt-3 text-gray-600">{r.description}</p>}
      {r.triage ? <div className="mt-4 rounded bg-brand-tint p-4 text-sm"><div className="flex flex-wrap gap-2"><Badge tone="green">{r.triage.category}</Badge><Badge tone={r.triage.urgency === "high" ? "red" : r.triage.urgency === "medium" ? "amber" : "gray"}>{r.triage.urgency} urgency</Badge><Badge tone="blue">{ROUTE[r.triage.route] || r.triage.route}</Badge></div><p className="mt-3">{r.triage.summary}</p>
        {r.triage.questions?.length > 0 && <><p className="mt-3 font-medium">Questions to ask</p><ul className="mt-1 list-disc pl-5 text-gray-700">{r.triage.questions.map((q: string) => <li key={q}>{q}</li>)}</ul></>}
        {r.triage.route === "sourcing_event" && <Link href={`/app/sourcing/new?title=${encodeURIComponent(r.title)}&budget=${r.estimated_spend}&category=${encodeURIComponent(r.category || "")}&description=${encodeURIComponent(r.description || "")}`} className="btn-brand mt-4 !py-2 text-sm">Start a sourcing event</Link>}</div>
        : <div className="mt-4"><AiButton action="triage" body={{ requestId: r.id }} label="Triage with Scout" /></div>}
    </Card>)}</div> : <Empty title="No requests yet" text="Submit the first request above and let Scout triage it." />}
  </>);
}
