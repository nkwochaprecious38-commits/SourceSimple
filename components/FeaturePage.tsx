import Link from "next/link";
import { Zap, Layers, GitCompare } from "lucide-react";
import Accordion from "./Accordion";
import Reveal from "./Reveal";
import { CtaBand, StatRow, Motif } from "./Ui";
import { ARTICLES } from "@/lib/articles";
import type { FeaturePageData } from "@/lib/pages";

export default function FeaturePage({ p }: { p: FeaturePageData }) {
  const icons = [<Zap size={40} strokeWidth={1.3} key="a" />, <Layers size={40} strokeWidth={1.3} key="b" />, <GitCompare size={40} strokeWidth={1.3} key="c" />];
  const related = p.related.map((s) => ARTICLES.find((a) => a.slug === s)).filter(Boolean) as typeof ARTICLES;
  return (
    <>
      <section className="bg-white pb-12 pt-14 lg:pb-16 lg:pt-20">
        <div className="wrap rise">
          <span className="chip">{p.label}</span>
          <h1 className="h-display mt-7 max-w-5xl !text-[40px] sm:!text-6xl lg:!text-[84px]">{p.title[0]}<br />{p.title[1]}</h1>
          <p className="mt-6 max-w-2xl text-[17px] text-gray-500">{p.sub}</p>
          <div className="mt-8 flex gap-3"><Link href="/get-started" className="btn-brand">Get started</Link><Link href="/pricing" className="btn-outline">See pricing</Link></div>
          <div className="relative mt-12 overflow-hidden rounded-[4px] bg-brand-deep p-8 text-white md:p-14 lg:h-[420px]" style={{ background: "radial-gradient(70% 100% at 85% 0%, #2a7a56, #13402b 55%, #0a2217)" }}>
            <svg className="absolute inset-y-0 right-0 h-full opacity-25" viewBox="0 0 200 200" fill="none" stroke="#fff" strokeWidth="1" preserveAspectRatio="xMaxYMid slice"><path d="M30 60 L70 36 M70 36 L70 90 L112 116 M112 116 L150 96 L150 140 L118 160 M60 150 L96 128 M110 60 L150 36" />{[[30,60],[70,36],[112,116],[150,96],[150,140],[118,160],[60,150],[96,128],[150,36],[110,60]].map(([x,y],i)=><circle key={i} cx={x} cy={y} r="4" fill="#db7a13" stroke="none" />)}</svg>
            <div className="relative flex h-full max-w-xl flex-col justify-end"><p className="eyebrow !text-white/60">{p.section === "platform" ? "PLATFORM" : "CAPABILITY"}</p><p className="serif mt-4 text-3xl leading-snug md:text-4xl">{p.sub}</p></div>
          </div>
        </div>
      </section>
      <StatRow stats={p.stats} cols={3} />
      {p.sections.map((s, i) => (
        <section key={s.title} className="on-dark bg-brand-deep py-20 text-white lg:py-28">
          <div className={`wrap grid items-center gap-12 lg:grid-cols-2 lg:gap-24 ${i % 2 ? "lg:[&>*:first-child]:order-2" : ""}`}>
            <Reveal><Motif tone={((i % 4) + 1) as 1 | 2 | 3 | 4} icon={icons[i % 3]} className="max-h-[520px] w-full" /></Reveal>
            <Reveal delay={100}><h2 className="h-lg mb-10">{s.title}</h2><Accordion items={s.items} /></Reveal>
          </div>
        </section>
      ))}
      <section className="bg-white py-20 lg:py-28">
        <div className="wrap max-w-5xl"><Reveal>
          <blockquote className="serif text-[28px] leading-[1.35] md:text-[40px]">“{p.commit.q}”</blockquote>
          <p className="mt-8 text-[14px] font-semibold">{p.commit.c}</p>
          <Link href="/manifesto" className="btn-outline mt-8">Read our manifesto</Link></Reveal></div>
      </section>
      <section className="border-t border-black/10 bg-cream py-20 lg:py-28">
        <div className="wrap"><h2 className="h-lg mb-10">Explore {p.explore}</h2>
          <div className="grid gap-5 md:grid-cols-3">
            {related.map((a, i) => (
              <Link key={a.slug} href={`/blog/${a.slug}`} className="group bg-white transition hover:-translate-y-1 hover:shadow-lg">
                <div className={`pill-grad-${(i % 4) + 1} h-44`} />
                <div className="p-6 pb-8"><h3 className="serif text-[22px] leading-snug">{a.title}</h3><p className="mt-6 text-[13px] text-gray-500">{a.date}</p></div>
              </Link>))}
          </div></div>
      </section>
      <CtaBand title={p.cta.t} em={p.cta.em} sub={p.cta.sub} />
    </>
  );
}
