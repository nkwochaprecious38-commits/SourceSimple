import Link from "next/link";
export function PageHead({ title, sub, action }: { title: string; sub?: string; action?: React.ReactNode }) {
  return <div className="mb-8 flex flex-wrap items-end justify-between gap-4"><div><h1 className="serif text-3xl md:text-4xl">{title}</h1>{sub && <p className="mt-2 max-w-2xl text-gray-500">{sub}</p>}</div>{action}</div>;
}
export const Card = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => <div className={`rounded-md bg-white p-5 shadow-sm ring-1 ring-black/5 md:p-6 ${className}`}>{children}</div>;
export function Empty({ title, text, cta }: { title: string; text: string; cta?: React.ReactNode }) {
  return <div className="rounded-md border border-dashed border-black/20 bg-white/60 p-10 text-center"><p className="serif text-2xl">{title}</p><p className="mx-auto mt-2 max-w-md text-gray-500">{text}</p>{cta && <div className="mt-5">{cta}</div>}</div>;
}
const tones: Record<string, string> = { green: "bg-green-100 text-green-800", amber: "bg-amber-100 text-amber-800", red: "bg-red-100 text-red-800", gray: "bg-gray-100 text-gray-700", blue: "bg-sky-100 text-sky-800" };
export const Badge = ({ children, tone = "gray" }: { children: React.ReactNode; tone?: keyof typeof tones }) => <span className={`inline-block rounded px-2 py-0.5 text-[12px] font-medium capitalize ${tones[tone]}`}>{children}</span>;
export const riskTone = (l?: string | null) => l === "high" ? "red" : l === "medium" ? "amber" : l === "low" ? "green" : "gray";
export function Stat({ label, value, href, hint }: { label: string; value: React.ReactNode; href?: string; hint?: string }) {
  const body = <Card className="h-full transition hover:shadow-md"><p className="text-[13px] text-gray-500">{label}</p><p className="serif mt-2 text-4xl">{value}</p>{hint && <p className="mt-1 text-[12px] text-gray-500">{hint}</p>}</Card>;
  return href ? <Link href={href}>{body}</Link> : body;
}
export function SetupNotice() {
  return <Card className="max-w-2xl"><h1 className="serif text-3xl">One-time database setup needed</h1><p className="mt-3 text-gray-600">The SourceSimple tables have not been created in your Supabase project yet. Open the Supabase dashboard → SQL Editor, paste the contents of <code className="rounded bg-black/5 px-1">supabase/schema.sql</code> from the repository, and run it. Then refresh this page.</p></Card>;
}
