import { Hero, Prose } from "@/components/Page";
export const metadata = { title: "Privacy Policy" };
export default function P() {
  return (<><Hero title="Privacy Policy" sub="Last updated December 21, 2026. This is a plain-language template; have it reviewed by counsel before relying on it." cta={false} /><Prose>
    <h2>What we collect</h2><p>Account details (name, email, company), the procurement records you create (suppliers, events, contracts, invoices), files you upload, usage counts for AI actions, and messages you send us.</p>
    <h2>How we use it</h2><p>To operate the service, enforce plan limits, provide support and improve the product. When you run an AI action, the relevant text or file is sent to our AI provider to generate the result.</p>
    <h2>Sharing</h2><p>We use service providers for hosting and database (Supabase), AI processing (Google Gemini) and payments (Stripe). We do not sell your data.</p>
    <h2>Retention and deletion</h2><p>You can export or delete your records. Contact us to delete your account.</p>
    <h2>Contact</h2><p>Use the <a href="/contact-us">contact page</a> for privacy requests.</p></Prose></>);
}
