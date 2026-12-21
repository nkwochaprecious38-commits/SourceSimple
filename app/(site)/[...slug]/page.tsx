import { notFound } from "next/navigation";
import FeaturePage from "@/components/FeaturePage";
import { FEATURE_PAGES } from "@/lib/pages";
export function generateStaticParams() { return FEATURE_PAGES.map((p) => ({ slug: p.slug.split("/") })); }
const find = (s: string[]) => FEATURE_PAGES.find((p) => p.slug === s.join("/"));
export async function generateMetadata({ params }: { params: Promise<{ slug: string[] }> }) {
  const p = find((await params).slug); return p ? { title: p.label, description: p.sub } : {};
}
export default async function Page({ params }: { params: Promise<{ slug: string[] }> }) {
  const p = find((await params).slug); if (!p) notFound(); return <FeaturePage p={p} />;
}
