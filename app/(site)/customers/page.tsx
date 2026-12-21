import Link from "next/link";
import { Hero } from "@/components/Page";
import { CtaBand, Motif } from "@/components/Ui";
import { Building2, Users, Factory, Landmark } from "lucide-react";
export const metadata = { title: "Customers" };
const WHO = [
  { i: Users, t: "Lean procurement teams", d: "One to five buyers covering every category. SourceSimple gives you the leverage of a bigger team: triage, drafting and matching handled by agents." },
  { i: Building2, t: "Finance-led purchasing", d: "Controllers and finance managers who own purchasing without a dedicated function and need records, approvals and invoice checks in one place." },
  { i: Factory, t: "Operations and facilities", d: "Teams buying services, equipment and maintenance who need a simple way to compare suppliers and keep contracts under control." },
  { i: Landmark, t: "Growing companies", d: "Businesses outgrowing spreadsheets that want structure now without a long implementation." },
];
export default function Customers() {
  return (<>
    <Hero chip="Customers" title="Built for the teams" em="who buy for everyone else." sub="SourceSimple is new, and we will publish customer stories only when customers choose to tell them. Until then, here is who we build for." />
    <section className="bg-cream py-20"><div className="wrap grid gap-5 md:grid-cols-2">
      {WHO.map((w, i) => <div key={w.t} className="grid gap-6 bg-white p-6 sm:grid-cols-[160px_1fr]"><Motif tone={(i % 4 + 1) as 1|2|3|4} icon={<w.i size={30} strokeWidth={1.4} />} className="!aspect-square" /><div><h2 className="h-md">{w.t}</h2><p className="mt-3 text-gray-500">{w.d}</p></div></div>)}
    </div></section>
    <section className="bg-white py-20"><div className="wrap max-w-3xl"><h2 className="h-lg">Be one of our first stories</h2><p className="lede mt-5">If SourceSimple helps your team, we would love to share how, in your words and with your approval. <Link href="/contact-us" className="underline">Tell us about your team</Link>.</p></div></section>
    <CtaBand title="Join the teams" em="making procurement simple." sub="Create your workspace and bring in your first supplier today." />
  </>);
}
