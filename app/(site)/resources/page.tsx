import Link from "next/link";
import { Hero } from "@/components/Page";
import { CtaBand } from "@/components/Ui";
import { ARTICLES, TERMS } from "@/lib/articles";
export const metadata = { title: "Resource Hub" };
export default function Resources() {
  return (<>
    <Hero chip="Resources" title="Guides and thinking" em="for procurement leaders." sub="Practical articles, a plain-language glossary and event updates." cta={false} />
    <section className="bg-cream py-16"><div className="wrap"><h2 className="h-lg mb-8">Latest articles</h2>
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">{ARTICLES.slice(0, 6).map((a, i) => <Link key={a.slug} href={`/blog/${a.slug}`} className="group bg-white transition hover:-translate-y-1 hover:shadow-lg"><div className={`pill-grad-${i % 4 + 1} h-40`} /><div className="p-6"><p className="text-[12px] uppercase tracking-widest text-gray-500">{a.tag}</p><h3 className="serif mt-3 text-[22px] leading-snug">{a.title}</h3><p className="mt-3 text-[14px] text-gray-500">{a.summary}</p></div></Link>)}</div>
      <Link href="/blog" className="btn-outline mt-10">All articles</Link></div></section>
    <section className="bg-white py-16"><div className="wrap grid gap-5 md:grid-cols-2">
      <Link href="/glossary" className="bg-brand p-10 text-white transition hover:bg-brand-mid"><p className="text-sm text-white/60">Glossary</p><h3 className="serif mt-3 text-3xl">{TERMS.length} procurement terms, explained plainly</h3></Link>
      <Link href="/events-and-webinars" className="bg-alice p-10 transition hover:bg-ghost"><p className="text-sm text-gray-500">Events</p><h3 className="serif mt-3 text-3xl">Webinars and community sessions</h3></Link></div></section>
    <CtaBand title="Put the ideas" em="into practice." sub="Create a workspace and try the workflows from the articles." />
  </>);
}
