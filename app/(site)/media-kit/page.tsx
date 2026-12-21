import Image from "next/image";
import { Hero } from "@/components/Page";
export const metadata = { title: "Media Kit" };
const C = [["Brand green", "#13402B", "bg-brand"], ["Accent orange", "#DB7A13", "bg-accent"], ["Cream", "#F8F7F5", "bg-cream border"], ["Ink", "#0E0E0E", "bg-ink"]];
export default function Media() {
  return (<>
    <Hero chip="Media kit" title="Logos, colours" em="and boilerplate." cta={false} />
    <section className="bg-cream py-16"><div className="wrap grid gap-5 md:grid-cols-3">
      <div className="grid place-items-center bg-white p-12"><Image src="/logo.png" alt="SourceSimple logo" width={320} height={225} /><a href="/logo.png" download className="btn-outline mt-8">Download logo (PNG)</a></div>
      <div className="grid place-items-center bg-brand p-12"><Image src="/mark-white.png" alt="SourceSimple mark in white" width={180} height={180} /><a href="/mark-white.png" download className="btn-white mt-8">Download mark, white</a></div>
      <div className="grid place-items-center bg-white p-12"><Image src="/mark.png" alt="SourceSimple mark" width={180} height={180} /><a href="/mark.png" download className="btn-outline mt-8">Download mark</a></div>
    </div></section>
    <section className="bg-white py-16"><div className="wrap"><h2 className="h-lg mb-8">Colours</h2><div className="grid gap-4 sm:grid-cols-4">{C.map(([n, h, c]) => <div key={n}><div className={`${c} h-24 rounded`} /><p className="mt-2 font-medium">{n}</p><p className="text-sm text-gray-500">{h}</p></div>)}</div>
      <h2 className="h-lg mb-4 mt-16">About SourceSimple</h2><p className="max-w-2xl leading-relaxed text-gray-600">SourceSimple is an autonomous procurement platform that brings intake, sourcing, supplier management, contracts, risk and invoice matching into one workspace, with AI agents handling repetitive work inside rules set by the team.</p></div></section>
  </>);
}
