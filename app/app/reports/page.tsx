import { getCtx, money, fdate } from "@/lib/app";
import { PageHead, Card, Stat, Empty } from "@/components/AppUi";
import { SpendBar, Donut, Legend } from "@/components/Charts";
export const metadata = { title: "Reports" };
const tally = (rows: any[], key: string) => Object.entries(rows.reduce((a: any, r) => { const k = r[key] || "unspecified"; a[k] = (a[k] || 0) + 1; return a; }, {})).map(([name, value]) => ({ name, value: value as number }));
export default async function Reports() {
  const { sb, used, limit } = await getCtx();
  const [s, e, c, i] = await Promise.all([sb.from("ss_suppliers").select("name,category,annual_spend,risk_level"), sb.from("ss_sourcing_events").select("status,budget"), sb.from("ss_contracts").select("title,end_date,value").not("end_date", "is", null).order("end_date"), sb.from("ss_invoices").select("status,invoice_amount")]);
  const sup = s.data || [];
  const byCat = Object.entries(sup.reduce((a: any, r: any) => { const k = r.category || "Uncategorised"; a[k] = (a[k] || 0) + Number(r.annual_spend || 0); return a; }, {})).map(([name, value]) => ({ name, value: value as number })).sort((a, b) => b.value - a.value).slice(0, 8);
  const top = [...sup].sort((a: any, b: any) => Number(b.annual_spend) - Number(a.annual_spend)).slice(0, 6).map((x: any) => ({ name: x.name, value: Number(x.annual_spend || 0) }));
  const risk = tally(sup.filter((x: any) => x.risk_level), "risk_level"); const events = tally(e.data || [], "status"); const inv = tally(i.data || [], "status");
  const total = sup.reduce((t: number, x: any) => t + Number(x.annual_spend || 0), 0); const invTotal = (i.data || []).reduce((t: number, x: any) => t + Number(x.invoice_amount || 0), 0);
  const upcoming = (c.data || []).filter((x: any) => new Date(x.end_date) >= new Date()).slice(0, 8);
  if (!sup.length && !(c.data || []).length && !(i.data || []).length) return <><PageHead title="Reports" /><Empty title="Nothing to report yet" text="Reports build themselves from your suppliers, events, contracts and invoices. Add some records to get started." /></>;
  return (<>
    <PageHead title="Reporting & intelligence" sub="Live from your records. Nothing to maintain." action={<a href="/app/suppliers/export" className="btn-outline">Export suppliers CSV</a>} />
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"><Stat label="Annual supplier spend" value={money(total)} /><Stat label="Suppliers" value={sup.length} /><Stat label="Invoice value entered" value={money(invTotal)} /><Stat label="AI actions used" value={`${used}/${limit > 99999 ? "∞" : limit}`} /></div>
    <div className="mt-6 grid gap-6 lg:grid-cols-2">
      <Card><h2 className="serif text-2xl">Top suppliers by spend</h2><div className="mt-4">{top.some((t) => t.value > 0) ? <SpendBar data={top} /> : <p className="text-gray-500">Add annual spend to suppliers.</p>}</div></Card>
      <Card><h2 className="serif text-2xl">Spend by category</h2><div className="mt-4">{byCat.some((t) => t.value > 0) ? <SpendBar data={byCat} /> : <p className="text-gray-500">Add categories and spend to suppliers.</p>}</div></Card>
      <Card><h2 className="serif text-2xl">Risk distribution</h2>{risk.length ? <><Donut data={risk} /><Legend data={risk} /></> : <p className="mt-3 text-gray-500">Run risk assessments to see the distribution.</p>}</Card>
      <Card><h2 className="serif text-2xl">Sourcing pipeline</h2>{events.length ? <><Donut data={events} /><Legend data={events} /></> : <p className="mt-3 text-gray-500">No sourcing events yet.</p>}</Card>
      <Card><h2 className="serif text-2xl">Invoice status</h2>{inv.length ? <><Donut data={inv} /><Legend data={inv} /></> : <p className="mt-3 text-gray-500">No invoices yet.</p>}</Card>
      <Card><h2 className="serif text-2xl">Contract timeline</h2>{upcoming.length ? <ul className="mt-3 divide-y divide-black/10">{upcoming.map((x: any, k: number) => <li key={k} className="flex justify-between py-2.5 text-sm"><span>{x.title}</span><span className="text-gray-500">{fdate(x.end_date)}</span></li>)}</ul> : <p className="mt-3 text-gray-500">No upcoming contract end dates.</p>}</Card>
    </div></>);
}
