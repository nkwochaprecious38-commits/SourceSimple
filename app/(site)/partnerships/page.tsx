import Link from "next/link";
import { Hero } from "@/components/Page";
import { CtaBand } from "@/components/Ui";
export const metadata = { title: "Partnerships" };
const P = [["Consultants & advisors", "Procurement and finance advisors who want a modern workspace to run client engagements."], ["Technology partners", "Software teams who want to connect ERP, accounting, e-signature or supplier data with SourceSimple."], ["Referral partners", "Communities, associations and publishers who serve buyers and want to bring them a better tool."]];
export default function Partnerships() {
  return (<>
    <Hero chip="Partnerships" title="Grow with us," em="the practical way." sub="We are early, so every partnership is a conversation. Tell us what you are building and we will find the right fit." cta={false} />
    <section className="bg-cream py-20"><div className="wrap grid gap-5 md:grid-cols-3">{P.map(([t, d]) => <div key={t} className="bg-white p-8"><h2 className="h-md">{t}</h2><p className="mt-4 text-gray-500">{d}</p></div>)}</div></section>
    <section className="bg-white py-20"><div className="wrap"><Link href="/contact-us" className="btn-brand btn-lg">Start a conversation</Link></div></section>
    <CtaBand title="Better procurement" em="is a team sport." sub="Let us build something useful together." cta="Contact us" href="/contact-us" />
  </>);
}
