import Link from "next/link";
import { notFound } from "next/navigation";
import { ARTICLES } from "@/lib/articles";
import { CtaBand } from "@/components/Ui";
export function generateStaticParams() { return ARTICLES.map((a) => ({ slug: a.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) { const { slug } = await params; const a = ARTICLES.find((x) => x.slug === slug); return a ? { title: a.title, description: a.summary } : {}; }
export default async function Post({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const a = ARTICLES.find((x) => x.slug === slug); if (!a) notFound();
  return (<>
    <article className="bg-white pb-20 pt-14 lg:pt-24"><div className="wrap max-w-3xl">
      <Link href="/blog" className="text-sm text-gray-500 hover:underline">← Blog</Link>
      <p className="mt-8 text-[12px] uppercase tracking-widest text-gray-500">{a.tag} · {a.read} read · {a.date}</p>
      <h1 className="h-xl mt-4">{a.title}</h1><p className="lede mt-6">{a.summary}</p>
      <div className="mt-12 space-y-6 text-[18px] leading-[1.85] text-gray-700">{a.body.map((p, i) => <p key={i} dangerouslySetInnerHTML={{ __html: p.replace(/\*\*(.+?)\*\*/g, "<strong class='text-ink'>$1</strong>") }} />)}</div>
    </div></article>
    <CtaBand title="Try it" em="on your own data." sub="Create a workspace and run these workflows yourself." />
  </>);
}
