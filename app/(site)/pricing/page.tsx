import Link from "next/link";
import { Check } from "lucide-react";
import { Hero } from "@/components/Page";
import { CtaBand } from "@/components/Ui";
import { PLANS, PAID } from "@/lib/plans";
export const metadata = { title: "Pricing", description: "Simple monthly pricing for SourceSimple. Start free, upgrade when you need more AI actions and suppliers." };
const FAQ = [
  ["How does the free trial work?", "Every new account gets 5 AI actions in total and up to 5 suppliers, with every module unlocked, so you can try the workflows on real data."],
  ["What counts as an AI action?", "Each time an agent runs, for example drafting a questionnaire, scoring a bid, summarising a contract, answering a contract question or assessing supplier risk."],
  ["When does my plan activate?", "Plans are activated from a verified payment event from Stripe, or by our team confirming your payment. Returning from the payment page alone does not unlock a plan, so activation can take a few minutes."],
  ["Can I change or cancel?", "Yes. Manage your subscription from the Stripe receipt email, or contact us and we will help."],
];
export default function Pricing() {
  return (<>
    <Hero chip="Pricing" title="Simple pricing" em="that grows with your team." sub="Start free. Upgrade when your team needs more AI actions and suppliers. Prices are per month." cta={false} />
    <section className="bg-floral py-16 lg:py-24"><div className="wrap grid gap-6 lg:grid-cols-3">
      {PAID.map((id) => { const p = PLANS[id]; return (
        <div key={id} className={`relative flex flex-col bg-white p-8 ${p.featured ? "ring-2 ring-brand" : "ring-1 ring-black/5"}`}>
          {p.featured && <span className="chip absolute -top-3 left-8">Most popular</span>}
          <h2 className="serif text-3xl">{p.name}</h2><p className="mt-2 text-gray-500">{p.tagline}</p>
          <p className="mt-8"><span className="serif text-6xl">${p.price}</span><span className="text-gray-500"> / month</span></p>
          <Link href={`/get-started?plan=${id}`} className={`${p.featured ? "btn-brand" : "btn-dark"} btn-lg mt-8`}>Get started</Link>
          <ul className="mt-8 space-y-3 text-[15px]">{p.features.map((f) => <li key={f} className="flex gap-3"><Check size={18} className="mt-0.5 shrink-0 text-brand" />{f}</li>)}</ul>
        </div>); })}
    </div>
    <p className="wrap mt-8 text-center text-[14px] text-gray-500">Checkout is handled securely by Stripe. Create your account first so we can attach the subscription to it.</p></section>
    <section className="bg-white py-20"><div className="wrap max-w-3xl"><h2 className="h-lg mb-10">Questions</h2>
      {FAQ.map(([q, a]) => <details key={q} className="group border-t border-black/10 py-5 last:border-b"><summary className="serif cursor-pointer list-none text-[21px]">{q}</summary><p className="mt-3 leading-relaxed text-gray-500">{a}</p></details>)}</div></section>
    <CtaBand title="Start free," em="upgrade when you are ready." sub="No card required to create your workspace." />
  </>);
}
