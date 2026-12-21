import { Hero } from "@/components/Page";
import { CtaBand } from "@/components/Ui";
import { Lock, Database, Eye, KeyRound, FileLock, ShieldCheck } from "lucide-react";
export const metadata = { title: "Security" };
const S = [
  [Lock, "Encrypted in transit", "All traffic to the application and to the database is carried over HTTPS."],
  [Database, "Row-level isolation", "Every table uses Postgres row-level security so a signed-in user can only read and write their own records."],
  [FileLock, "Private file storage", "Contract files are stored in a private bucket in a per-user folder, accessible only to their owner."],
  [KeyRound, "Secrets stay on the server", "AI keys, the Stripe webhook secret and the database service key are server-side environment variables and are never sent to the browser."],
  [Eye, "AI usage is logged", "Each AI action is recorded against the account, and plan limits are enforced on the server."],
  [ShieldCheck, "Verified payments", "Plans are activated from signature-verified Stripe webhook events or an administrator, never from a browser redirect."],
] as const;
export default function Security() {
  return (<>
    <Hero chip="Security" title="Your data, protected" em="by design." sub="This page describes the controls that exist in the product today. We do not claim certifications we do not hold." cta={false} />
    <section className="bg-cream py-20"><div className="wrap grid gap-5 md:grid-cols-2 lg:grid-cols-3">{S.map(([I, t, d]) => <div key={t} className="bg-white p-7"><I size={34} strokeWidth={1.3} /><h2 className="h-md mt-8">{t}</h2><p className="mt-3 text-[15px] leading-relaxed text-gray-500">{d}</p></div>)}</div></section>
    <section className="bg-white py-20"><div className="wrap max-w-3xl"><h2 className="h-lg">Compliance status</h2><p className="lede mt-5">SourceSimple has not yet completed formal third-party audits such as SOC 2 or ISO 27001. If your organisation requires one, tell us through the contact page so we can plan around real needs. To report a vulnerability, contact us with the subject “Security”.</p></div></section>
    <CtaBand title="Control you can" em="see and verify." sub="Create a workspace and explore the controls yourself." />
  </>);
}
