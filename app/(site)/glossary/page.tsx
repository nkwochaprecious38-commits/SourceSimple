import { Hero } from "@/components/Page";
import { TERMS } from "@/lib/articles";
export const metadata = { title: "Glossary" };
export default function Glossary() {
  const sorted = [...TERMS].sort((a, b) => a[0].localeCompare(b[0]));
  const letters = [...new Set(sorted.map((t) => t[0][0].toUpperCase()))];
  return (<>
    <Hero chip="Glossary" title="Procurement terms," em="explained plainly." cta={false} />
    <section className="bg-cream py-16"><div className="wrap max-w-4xl">
      <div className="mb-10 flex flex-wrap gap-2">{letters.map((l) => <a key={l} href={`#l-${l}`} className="grid h-9 w-9 place-items-center bg-white text-sm hover:bg-brand hover:text-white">{l}</a>)}</div>
      {letters.map((l) => <div key={l} id={`l-${l}`} className="mb-10 scroll-mt-8"><h2 className="serif mb-4 text-5xl text-brand">{l}</h2><dl className="divide-y divide-black/10 bg-white">{sorted.filter((t) => t[0][0].toUpperCase() === l).map(([t, d]) => <div key={t} className="p-6"><dt className="serif text-[22px]">{t}</dt><dd className="mt-2 text-gray-500">{d}</dd></div>)}</dl></div>)}
    </div></section>
  </>);
}
