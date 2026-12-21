import Link from "next/link";
import { Search, FileText, ShieldAlert, Receipt, LineChart, Network, KeyRound, Plug } from "lucide-react";
import Reveal from "@/components/Reveal";
import { CtaBand, StatRow } from "@/components/Ui";
import { ArrowLink } from "@/components/Ui";

const MARQUEE = ["Intake & Orchestration", "Sourcing events", "Supplier records", "Contract intelligence", "Risk monitoring", "Three-way invoice match", "Reporting", "Audit trail"];
const WORK = [
  { t: "Find the right supplier faster", d: "Scout drafts sourcing events and questionnaires, scores every bid against your criteria and surfaces the strongest option. Your team reviews a shortlist, not a pile of PDFs.", i: Search, g: 1, h: "/capabilities/sourcing" },
  { t: "Ask your contracts anything", d: "Upload agreements and ask plain-language questions. Answers come back with the clause they came from, so research that took days takes minutes.", i: FileText, g: 2, h: "/capabilities/contract-management" },
  { t: "Manage risk before it starts", d: "Assess every supplier against financial, operational, compliance and concentration signals, then get a plain summary and recommended actions.", i: ShieldAlert, g: 3, h: "/capabilities/risk-management" },
  { t: "Pay only what you owe", d: "Match each invoice to what was ordered and received with deterministic checks, so every payment is one you can stand behind.", i: Receipt, g: 4, h: "/capabilities/procure-to-pay" },
];
const TRUST = [
  { l: "Auditability", t: "Traceable across every action", d: "Every AI action is recorded against your account and counted on your usage page, so you always know what ran, when and how often.", i: LineChart },
  { l: "Configurable autonomy", t: "Control in every workflow", d: "Scout proposes; your team decides. Questionnaires, scores and triage are drafts you can edit, accept or discard before anything moves forward.", i: Network },
  { l: "Isolation & permissions", t: "Your data stays yours", d: "Row-level security in the database keeps every record private to your account, and contract files sit in a private, per-user storage folder.", i: KeyRound },
  { l: "Open by design", t: "Connected to your stack", d: "Bring data in with CSV import and take it out any time. Your suppliers, events and invoices are never locked behind the app.", i: Plug },
];
const COMMIT = [
  { q: "Every supplier, contract, event and invoice lives in one workspace, so nobody has to rebuild the picture from five spreadsheets and an inbox.", c: "Our commitment on visibility" },
  { q: "AI should show its working. Each answer points back to the clause, the bid or the number it came from, so a person can verify it in seconds.", c: "Our commitment on trust" },
];

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative isolate flex min-h-[640px] items-end overflow-hidden bg-brand-deep pb-16 pt-40 text-white lg:min-h-[810px] lg:pb-24">
        <div className="absolute inset-0 -z-10" style={{ background: "radial-gradient(90% 70% at 85% 10%, #2a7a56 0%, #13402b 45%, #0a2217 100%)" }} />
        <svg className="absolute -right-10 top-24 -z-10 h-[620px] w-[620px] opacity-25 md:right-10" viewBox="0 0 200 200" fill="none" stroke="#fff" strokeWidth="1.2" strokeLinecap="round">
          <path d="M30 60 L70 36 M70 36 L70 90 L112 116 M112 116 L150 96 L150 140 L118 160 M60 150 L96 128 M110 60 L150 36" />
          {[[30,60],[70,36],[112,116],[150,96],[150,140],[118,160],[60,150],[96,128],[150,36],[110,60]].map(([x,y],i)=><circle key={i} cx={x} cy={y} r={i%3===0?5:3.4} fill="#db7a13" stroke="none" />)}
        </svg>
        <div className="absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-gradient-to-t from-black/50 to-transparent" />
        <div className="wrap rise">
          <h1 className="h-display max-w-[900px]">The Autonomous<br />Procurement Platform</h1>
          <Link href="/get-started" className="btn-white mt-9">Get started</Link>
        </div>
      </section>

      {/* MARQUEE */}
      <section className="overflow-hidden border-b border-black/10 bg-cream py-14 lg:py-[76px]" aria-label="What is covered">
        <div className="marquee flex w-max items-center gap-20 whitespace-nowrap">
          {[...MARQUEE, ...MARQUEE].map((m, i) => <span key={i} className="serif flex items-center gap-20 text-[26px] text-brand/80">{m}<span className="h-2 w-2 rounded-full bg-accent" /></span>)}
        </div>
      </section>

      {/* INTRO */}
      <section className="bg-white">
        <div className="mx-auto grid max-w-site lg:grid-cols-2">
          <div className="flex flex-col items-start justify-center gap-8 px-5 py-20 md:px-10 lg:min-h-[490px] lg:border-r lg:border-black/10">
            <h2 className="h-xl">On Scout, procurement runs itself.</h2>
            <Link href="/get-started" className="btn-dark">Get started</Link>
          </div>
          <div className="flex items-center px-5 pb-20 md:px-10 lg:py-20 lg:pl-16">
            <p className="lede max-w-xl">Scout, SourceSimple's autonomous source-to-pay agent, directs the work instead of just processing it. Operate with clarity across sourcing, contracts, suppliers and risk with AI agents that run each step inside your policies.</p>
          </div>
        </div>
      </section>

      {/* MEET SCOUT */}
      <section className="border-t border-black/10 bg-ghost py-20 lg:py-32">
        <div className="wrap">
          <Reveal><h2 className="h-xl">Meet Scout.</h2>
            <p className="lede mt-6 max-w-3xl">Why we rebuilt procurement for the agentic era, and how Scout lets everyday purchasing work move itself forward: from the first request to the last invoice.</p></Reveal>
          <Reveal className="mt-12">
            <div className="relative overflow-hidden rounded-[4px] bg-brand-deep text-white" style={{ background: "radial-gradient(80% 90% at 80% 20%, #2a7a56, #13402b 55%, #0a2217)" }}>
              <svg className="absolute inset-y-0 right-0 h-full opacity-20" viewBox="0 0 200 200" fill="none" stroke="#fff" strokeWidth="1" preserveAspectRatio="xMaxYMid slice"><path d="M30 60 L70 36 M70 36 L70 90 L112 116 M112 116 L150 96 L150 140 L118 160 M60 150 L96 128 M110 60 L150 36" />{[[30,60],[70,36],[112,116],[150,96],[150,140],[118,160],[60,150],[96,128],[150,36],[110,60]].map(([x,y],i)=><circle key={i} cx={x} cy={y} r="4" fill="#db7a13" stroke="none" />)}</svg>
              <div className="relative grid gap-10 p-8 md:p-14 lg:grid-cols-[1.1fr_1fr] lg:p-20">
                <div><p className="text-[22px] text-white/80 md:text-[34px]">Meet</p><p className="font-semibold leading-[0.9] tracking-tight" style={{ fontSize: "clamp(72px,14vw,220px)", letterSpacing: "-0.05em" }}>Scout</p></div>
                <ol className="space-y-6 self-center">
                  {[["01", "Capture", "Requests arrive through one intake form and are triaged for category, urgency and the right path."], ["02", "Decide", "Scout drafts the questionnaire, scores bids, reads contracts and assesses supplier risk."], ["03", "Pay", "Invoices are matched to orders and receipts, and exceptions are flagged before money moves."]].map(([n, t, d]) => (
                    <li key={n} className="flex gap-5 border-t border-white/20 pt-5"><span className="text-[13px] text-accent">{n}</span><div><p className="serif text-2xl">{t}</p><p className="mt-1.5 text-[15px] text-white/75">{d}</p></div></li>))}
                </ol>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* EFFICIENCY */}
      <section className="bg-floral py-20 lg:py-32">
        <div className="wrap">
          <Reveal><h2 className="h-xl max-w-4xl">The efficiency of a bigger team<br /><span className="em">without adding headcount.</span></h2>
            <p className="lede mt-8 max-w-3xl">Scout works across your most repetitive procurement workflows, delivering ranked suppliers, contract answers, risk signals and verified payments so your team spends its time on the decisions only people can make.</p></Reveal>
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {WORK.map((w, i) => (
              <Reveal key={w.t} delay={i * 80}>
                <Link href={w.h} className="group block h-full bg-white transition hover:-translate-y-1 hover:shadow-xl">
                  <div className={`pill-grad-${w.g} grid h-[260px] place-items-center`}><span className="grid h-20 w-20 place-items-center rounded-full bg-white/80 text-brand shadow-md backdrop-blur transition group-hover:scale-110"><w.i size={34} strokeWidth={1.5} /></span></div>
                  <div className="p-5 pb-8"><h3 className="h-md">{w.t}</h3><p className="mt-4 text-[15px] leading-relaxed text-gray-500">{w.d}</p></div>
                </Link>
              </Reveal>))}
          </div>
        </div>
      </section>

      <StatRow stats={[{ v: "6", l: "Connected procurement modules" }, { v: "1", l: "Workspace for every record" }, { v: "100%", l: "Of AI actions logged" }, { v: "$47", l: "Per month to start" }]} />

      {/* TRUST */}
      <section className="bg-alice py-20 lg:py-32">
        <div className="wrap">
          <Reveal><h2 className="h-xl max-w-4xl">Enterprise-minded security meets<br /><span className="em">agentic control.</span></h2>
            <p className="lede mt-8 max-w-3xl">The privacy your finance team expects with the control you have always wanted. Every AI action in SourceSimple is bounded, reviewable and counted.</p></Reveal>
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {TRUST.map((c, i) => (
              <Reveal key={c.l} delay={i * 80} className="flex min-h-[420px] flex-col justify-between bg-white p-7">
                <div><p className="text-[13px]">{c.l}</p><h3 className="h-md mt-5">{c.t}</h3><p className="mt-5 text-[15px] leading-relaxed text-gray-500">{c.d}</p></div>
                <c.i size={40} strokeWidth={1.2} className="mt-10 text-ink" />
              </Reveal>))}
          </div>
        </div>
      </section>

      {/* PRINCIPLES */}
      <section className="bg-white py-20 lg:py-28">
        <div className="wrap grid gap-16 lg:grid-cols-2">
          {COMMIT.map((c, i) => (
            <Reveal key={i} delay={i * 100}>
              <p className="eyebrow">WHAT WE PROMISE THE PEOPLE USING SOURCESIMPLE</p>
              <blockquote className="serif mt-8 text-[26px] leading-[1.4] md:text-[32px]">“{c.q}”</blockquote>
              <p className="mt-8 text-[14px] font-semibold">{c.c}</p>
              <ArrowLink href="/manifesto" className="mt-6 text-[14px]">Read our manifesto</ArrowLink>
            </Reveal>))}
        </div>
      </section>

      <CtaBand title="See what procurement looks like" em="when AI agents do the work." sub="Create your workspace in a minute. Add a supplier, launch a sourcing event and ask your first contract question today." />
    </>
  );
}
