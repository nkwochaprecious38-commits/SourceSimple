import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "./Reveal";

export function CtaBand({ title, em, sub, cta = "Get started", href = "/get-started" }: { title: string; em: string; sub: string; cta?: string; href?: string }) {
  return (
    <section className="on-dark bg-brand py-24 text-center text-white lg:py-36">
      <div className="wrap">
        <Reveal><h2 className="h-xl mx-auto max-w-4xl">{title}<br /><span className="em">{em}</span></h2>
          <p className="mx-auto mt-6 max-w-xl text-[15px] text-white/75">{sub}</p>
          <Link href={href} className="btn-white btn-lg mt-9">{cta}</Link></Reveal>
      </div>
    </section>
  );
}
export function StatRow({ stats, cols = 4 }: { stats: { v: string; l: string }[]; cols?: number }) {
  return (
    <section className="border-y border-black/10 bg-white">
      <div className={`mx-auto grid max-w-site grid-cols-2 ${cols === 3 ? "md:grid-cols-3" : "md:grid-cols-4"}`}>
        {stats.map((s, i) => (
          <div key={i} className="flex flex-col items-center justify-center border-black/10 px-4 py-14 text-center md:border-r md:last:border-r-0 lg:py-20">
            <p className="serif text-5xl lg:text-[64px] lg:leading-none">{s.v}</p><p className="mt-3 text-[15px] text-gray-500">{s.l}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
export function ArrowLink({ href, children, className = "" }: { href: string; children: React.ReactNode; className?: string }) {
  return <Link href={href} className={`inline-flex items-center gap-1.5 underline-offset-4 hover:underline ${className}`}>{children}<ArrowRight size={15} /></Link>;
}
/** Abstract brand panel (no product mock-ups): soft gradient with the node-link motif. */
export function Motif({ tone = 1, icon, className = "" }: { tone?: 1 | 2 | 3 | 4; icon?: React.ReactNode; className?: string }) {
  return (
    <div className={`pill-grad-${tone} relative grid aspect-square place-items-center overflow-hidden rounded-[6px] ${className}`}>
      <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full opacity-[0.35]" fill="none" stroke="#13402b" strokeWidth="2.2" strokeLinecap="round">
        <path d="M30 60 L70 36 M70 36 L70 90 L112 116 M112 116 L150 96 L150 140 L118 160 M60 150 L96 128 M110 60 L150 36" />
        {[[30,60],[70,36],[112,116],[150,96],[150,140],[118,160],[60,150],[96,128],[150,36],[110,60]].map(([x,y],i)=><circle key={i} cx={x} cy={y} r={i%3===0?7:5} fill="#13402b" />)}
      </svg>
      {icon && <div className="relative grid h-24 w-24 place-items-center rounded-full bg-white/80 text-brand shadow-lg backdrop-blur">{icon}</div>}
    </div>
  );
}
