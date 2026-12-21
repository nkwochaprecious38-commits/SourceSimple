import Link from "next/link";
import { Hero } from "@/components/Page";
import { ARTICLES } from "@/lib/articles";
export const metadata = { title: "Blog" };
export default function Blog() {
  return (<>
    <Hero chip="Blog" title="Insights on procurement" em="and AI." cta={false} />
    <section className="bg-cream py-16"><div className="wrap grid gap-5 md:grid-cols-2 lg:grid-cols-3">{ARTICLES.map((a, i) => <Link key={a.slug} href={`/blog/${a.slug}`} className="group bg-white transition hover:-translate-y-1 hover:shadow-lg"><div className={`pill-grad-${i % 4 + 1} h-44`} /><div className="p-6 pb-8"><p className="text-[12px] uppercase tracking-widest text-gray-500">{a.tag} · {a.read}</p><h2 className="serif mt-3 text-[22px] leading-snug">{a.title}</h2><p className="mt-6 text-[13px] text-gray-500">{a.date}</p></div></Link>)}</div></section>
  </>);
}
