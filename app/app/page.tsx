import Link from "next/link";
import { getCtx, fdate, money } from "@/lib/app";
import { Card, PageHead, Stat, Badge, Empty } from "@/components/AppUi";
export default async function Dashboard() {
  const { sb, user, planInfo, used, limit } = await getCtx();
  const in60 = new Date(Date.now() + 60 * 864e5).toISOString().slice(0, 10), today = new Date().toISOString().slice(0, 10);
  const [sup, req, ev, con, inv, exp, notes] = await Promise.all([
    sb.from("ss_suppliers").select("id,annual_spend", { count: "exact" }),
    sb.from("ss_requests").select("id", { count: "exact", head: true }).in("status", ["new", "in_review"]),
    sb.from("ss_sourcing_events").select("id", { count: "exact", head: true }).neq("status", "awarded"),
    sb.from("ss_contracts").select("id", { count: "exact", head: true }),
    sb.from("ss_invoices").select("id", { count: "exact", head: true }).in("status", ["pending", "disputed", "exception"]),
    sb.from("ss_contracts").select("id,title,end_date,auto_renew").gte("end_date", today).lte("end_date", in60).order("end_date"),
    sb.from("ss_notifications").select("*").order("created_at", { ascending: false }).limit(5),
  ]);
  const spend = (sup.data || []).reduce((s, r: any) => s + Number(r.annual_spend || 0), 0);
  const empty = !(sup.count || 0) && !(con.count || 0);
  return (<>
    <PageHead title="Dashboard" sub={`Signed in as ${user.email}`} action={<Link href="/app/sourcing/new" className="btn-brand">New sourcing event</Link>} />
    {empty && <Card className="mb-6 !bg-brand text-white"><h2 className="serif text-2xl">Welcome. Let us get your first records in.</h2><p className="mt-2 max-w-2xl text-white/75">Add a supplier, submit an intake request, or upload a contract and ask it a question. Each takes under a minute.</p><div className="mt-5 flex flex-wrap gap-3"><Link href="/app/suppliers" className="btn-white">Add a supplier</Link><Link href="/app/contracts" className="btn bg-white/10 hover:bg-white/20">Upload a contract</Link><Link href="/app/requests" className="btn bg-white/10 hover:bg-white/20">Submit a request</Link></div></Card>}
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <Stat label="Suppliers" value={sup.count ?? 0} href="/app/suppliers" hint={`${money(spend)} annual spend`} />
      <Stat label="Open requests" value={req.count ?? 0} href="/app/requests" />
      <Stat label="Active sourcing events" value={ev.count ?? 0} href="/app/sourcing" />
      <Stat label="Invoices to review" value={inv.count ?? 0} href="/app/invoices" />
    </div>
    <div className="mt-6 grid gap-6 lg:grid-cols-3">
      <Card className="lg:col-span-2"><h2 className="serif text-2xl">Contracts ending in 60 days</h2>
        {exp.data?.length ? <ul className="mt-4 divide-y divide-black/10">{exp.data.map((c: any) => <li key={c.id} className="flex items-center justify-between py-3"><Link href={`/app/contracts/${c.id}`} className="hover:underline">{c.title}</Link><span className="flex items-center gap-3 text-sm text-gray-500">{c.auto_renew && <Badge tone="amber">auto-renews</Badge>}{fdate(c.end_date)}</span></li>)}</ul> : <p className="mt-3 text-gray-500">Nothing is ending soon. Add end dates to your contracts to see renewals here.</p>}</Card>
      <Card><h2 className="serif text-2xl">AI usage</h2><p className="serif mt-4 text-5xl">{used}<span className="text-xl text-gray-500"> / {limit > 99999 ? "∞" : limit}</span></p><p className="mt-2 text-sm text-gray-500">{planInfo.name} plan{planInfo.id === "trial" ? " (total)" : " (this month)"}</p><Link href="/app/billing" className="btn-outline mt-5 !py-2 text-sm">{planInfo.id === "trial" ? "Upgrade" : "Manage plan"}</Link></Card>
    </div>
    <Card className="mt-6"><div className="flex items-center justify-between"><h2 className="serif text-2xl">Recent notifications</h2><Link href="/app/notifications" className="text-sm underline">View all</Link></div>
      {notes.data?.length ? <ul className="mt-3 divide-y divide-black/10">{notes.data.map((n: any) => <li key={n.id} className="py-3"><p className={n.read ? "text-gray-600" : "font-medium"}>{n.title}</p>{n.body && <p className="text-sm text-gray-500">{n.body}</p>}</li>)}</ul> : <p className="mt-3 text-gray-500">No notifications yet. Renewals, risk alerts and invoice exceptions will appear here.</p>}</Card>
  </>);
}
