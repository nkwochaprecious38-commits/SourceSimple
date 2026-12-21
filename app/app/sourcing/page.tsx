import Link from "next/link";
import { getCtx, money, fdate } from "@/lib/app";
import { PageHead, Card, Badge, Empty } from "@/components/AppUi";
import { DeleteButton } from "@/components/Actions";
export const metadata = { title: "Sourcing" };
export default async function Sourcing() {
  const { sb } = await getCtx();
  const { data } = await sb.from("ss_sourcing_events").select("*, ss_bids(count)").order("created_at", { ascending: false });
  return (<>
    <PageHead title="Sourcing" sub="Run RFP events: let Scout draft the questionnaire, collect bids, then score and compare them." action={<Link href="/app/sourcing/new" className="btn-brand">New event</Link>} />
    {data?.length ? <div className="grid gap-4 md:grid-cols-2">{data.map((e: any) => <Card key={e.id} className="transition hover:shadow-md"><div className="flex items-start justify-between gap-3"><Link href={`/app/sourcing/${e.id}`} className="min-w-0 flex-1"><h2 className="serif text-xl hover:underline">{e.title}</h2><p className="mt-1 text-sm text-gray-500">{[e.category, money(e.budget), e.due_date && `due ${fdate(e.due_date)}`].filter(Boolean).join(" · ")}</p></Link><DeleteButton table="ss_sourcing_events" id={e.id} confirm="Delete this event and all its bids?" /></div>
      <div className="mt-4 flex gap-2"><Badge tone={e.status === "awarded" ? "green" : e.status === "evaluating" ? "blue" : "gray"}>{e.status}</Badge><Badge>{e.ss_bids?.[0]?.count ?? 0} bids</Badge>{e.questionnaire && <Badge tone="green">questionnaire ready</Badge>}</div></Card>)}</div>
      : <Empty title="No sourcing events" text="Create an event and Scout will draft the questionnaire and criteria." cta={<Link href="/app/sourcing/new" className="btn-brand">Create your first event</Link>} />}
  </>);
}
