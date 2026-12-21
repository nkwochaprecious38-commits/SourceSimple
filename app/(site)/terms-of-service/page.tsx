import { Hero, Prose } from "@/components/Page";
export const metadata = { title: "Terms of Service" };
export default function T() {
  return (<><Hero title="Terms of Service" sub="Last updated December 21, 2026. This is a template; have it reviewed by counsel before relying on it." cta={false} /><Prose>
    <h2>The service</h2><p>SourceSimple provides software for managing procurement records with AI-assisted features.</p>
    <h2>AI outputs</h2><p>AI results are drafts and may contain errors. You are responsible for reviewing them before relying on them. Invoice matching uses deterministic calculations but still requires human approval.</p>
    <h2>Subscriptions</h2><p>Paid plans are billed monthly through Stripe. Plan access is activated once payment is verified. Plan limits (AI actions, suppliers) apply as described on the pricing page.</p>
    <h2>Acceptable use</h2><p>Do not misuse the service, attempt to access other users' data or upload unlawful content.</p>
    <h2>Liability</h2><p>The service is provided as is, to the extent permitted by law.</p></Prose></>);
}
