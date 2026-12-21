import { getCtx, fdate } from "@/lib/app";
import { PageHead, Card, Badge } from "@/components/AppUi";
import PlanCards from "@/components/Billing";
export const metadata = { title: "Billing" };
export default async function Billing({ searchParams }: { searchParams: Promise<{ plan?: string }> }) {
  const { plan: hl } = await searchParams; const { sb, user, plan, planInfo, used, limit, sub } = await getCtx();
  const { count: sc } = await sb.from("ss_suppliers").select("id", { count: "exact", head: true });
  const pct = Math.min(100, Math.round((used / Math.max(1, limit)) * 100));
  return (<>
    <PageHead title="Billing & usage" sub="Plans are activated after Stripe confirms payment. Usage resets monthly on paid plans." />
    <div className="grid gap-5 md:grid-cols-3">
      <Card><p className="text-[13px] text-gray-500">Current plan</p><p className="serif mt-2 text-3xl">{planInfo.name}</p><p className="mt-1"><Badge tone={plan === "trial" ? "gray" : "green"}>{plan === "trial" ? "free trial" : sub?.status}</Badge></p>{sub?.current_period_start && plan !== "trial" && <p className="mt-2 text-[13px] text-gray-500">Active since {fdate(sub.current_period_start)}</p>}</Card>
      <Card><p className="text-[13px] text-gray-500">AI actions {plan === "trial" ? "(total)" : "(this month)"}</p><p className="serif mt-2 text-3xl">{used} <span className="text-lg text-gray-500">/ {limit > 99999 ? "∞" : limit}</span></p><div className="mt-3 h-2 rounded bg-black/10"><div className={`h-full rounded ${pct >= 90 ? "bg-red-600" : "bg-brand"}`} style={{ width: `${pct}%` }} /></div></Card>
      <Card><p className="text-[13px] text-gray-500">Suppliers</p><p className="serif mt-2 text-3xl">{sc ?? 0} <span className="text-lg text-gray-500">/ {planInfo.suppliers > 99999 ? "unlimited" : planInfo.suppliers}</span></p></Card>
    </div>
    <h2 className="serif mb-5 mt-10 text-3xl">Choose a plan</h2>
    <PlanCards userId={user.id} email={user.email || ""} current={plan} highlight={hl} />
    <p className="mt-6 text-sm text-gray-500">Payments are processed by Stripe. Need an invoice, a change or a cancellation? <a href="/contact-us" className="underline">Contact us</a> with your account email.</p>
  </>);
}
