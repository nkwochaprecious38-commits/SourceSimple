import { Hero } from "@/components/Page";
import { CtaBand } from "@/components/Ui";
import { Subscribe } from "@/components/Forms";
export const metadata = { title: "Newsroom" };
const NEWS = [["December 2026", "SourceSimple opens its workspace to early users", "Intake, sourcing, suppliers, contracts, risk and invoice matching are available in one workspace, with AI agents for drafting, scoring and Q&A."], ["December 2026", "Simple monthly pricing from $47", "Three plans with transparent AI action allowances, plus a free trial for new accounts."]];
export default function Newsroom() {
  return (<>
    <Hero chip="Newsroom" title="Announcements" em="and milestones." cta={false} />
    <section className="bg-cream py-20"><div className="wrap max-w-4xl divide-y divide-black/10 bg-white">{NEWS.map(([d, t, s]) => <article key={t} className="p-8"><p className="text-[13px] text-gray-500">{d}</p><h2 className="h-md mt-3">{t}</h2><p className="mt-3 text-gray-500">{s}</p></article>)}</div></section>
    <section className="bg-white py-20"><div className="wrap"><h2 className="h-lg mb-6">Get product news</h2><Subscribe kind="newsroom" /></div></section>
    <CtaBand title="Be part of" em="what comes next." sub="Create a workspace and tell us what to build." />
  </>);
}
