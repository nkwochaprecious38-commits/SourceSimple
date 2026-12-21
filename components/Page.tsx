import Link from "next/link";
export function Hero({ chip, title, em, sub, cta = true }: { chip?: string; title: string; em?: string; sub?: string; cta?: boolean }) {
  return (
    <section className="bg-white pb-14 pt-14 lg:pb-20 lg:pt-24"><div className="wrap rise">
      {chip && <span className="chip">{chip}</span>}
      <h1 className="h-display mt-7 max-w-5xl !text-[40px] sm:!text-6xl lg:!text-[80px]">{title}{em && <><br /><span className="em">{em}</span></>}</h1>
      {sub && <p className="mt-6 max-w-2xl text-[17px] leading-relaxed text-gray-500">{sub}</p>}
      {cta && <div className="mt-8"><Link href="/get-started" className="btn-brand">Get started</Link></div>}
    </div></section>
  );
}
export function Prose({ children }: { children: React.ReactNode }) {
  return <div className="wrap max-w-3xl pb-24 [&_h2]:serif [&_h2]:mb-4 [&_h2]:mt-12 [&_h2]:text-3xl [&_p]:mb-5 [&_p]:leading-[1.85] [&_p]:text-gray-600 [&_ul]:mb-5 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:text-gray-600 [&_li]:mb-2 [&_strong]:text-ink [&_a]:underline">{children}</div>;
}
