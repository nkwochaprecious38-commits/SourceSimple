import Link from "next/link";
import { Hero } from "@/components/Page";
import { CtaBand, StatRow } from "@/components/Ui";
export const metadata = { title: "About Us" };
const VALUES = [["Simple first", "If a task needs a manual, we have not finished designing it. Every screen should make the next step obvious."], ["Show your working", "AI that cannot cite its source is a liability. We show where answers come from."], ["Respect the buyer", "Procurement people carry real accountability. We build tools that prepare their decisions, never take them away."], ["Use math for money", "Anything involving money is calculated exactly. AI helps people read and decide."]];
export default function Company() {
  return (<>
    <Hero chip="Company" title="Our mission is to make" em="procurement simple." sub="SourceSimple exists because buying well should not require an enterprise budget or a six-month implementation." />
    <StatRow cols={3} stats={[{ v: "6", l: "Modules in one workspace" }, { v: "5", l: "AI agents, all reviewable" }, { v: "$47", l: "Starting price per month" }]} />
    <section className="bg-cream py-20 lg:py-28"><div className="wrap grid gap-14 lg:grid-cols-2"><h2 className="h-xl">Why we are building this</h2><div className="space-y-5 text-[17px] leading-[1.85] text-gray-600"><p>Procurement is one of the few business functions where a small team can move a large number. Better sourcing, cleaner contracts and accurate payments pay for themselves many times over.</p><p>Yet the tools built for it assume a large team and a large budget. Everyone else is left with spreadsheets, shared inboxes and good intentions.</p><p>We are building the procurement platform we wished existed: one place for requests, suppliers, events, contracts, risk and invoices, with agents doing the repetitive work and people making the decisions.</p></div></div></section>
    <section className="bg-white py-20 lg:py-28"><div className="wrap"><h2 className="h-lg mb-12">What we value</h2><div className="grid gap-px bg-black/10 sm:grid-cols-2 lg:grid-cols-4">{VALUES.map(([t, d]) => <div key={t} className="bg-white p-7"><h3 className="h-md">{t}</h3><p className="mt-4 text-[15px] leading-relaxed text-gray-500">{d}</p></div>)}</div></div></section>
    <section className="bg-alice py-20"><div className="wrap flex flex-col items-start justify-between gap-6 md:flex-row md:items-center"><div><h2 className="h-lg">Careers</h2><p className="lede mt-3 max-w-xl">We are not hiring through a job board yet. If you are excited by AI for procurement, say hello.</p></div><Link href="/contact-us" className="btn-dark">Contact us</Link></div></section>
    <CtaBand title="See procurement" em="the simple way." sub="Create a workspace and try it on your own data." />
  </>);
}
