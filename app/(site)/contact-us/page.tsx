import { Hero } from "@/components/Page";
import { ContactForm } from "@/components/Forms";
export const metadata = { title: "Contact Us" };
export default function Contact() {
  return (<>
    <Hero chip="Contact" title="Talk to" em="a human." sub="Questions about the product, billing, integrations or partnerships? Send a message and we will get back to you." cta={false} />
    <section className="bg-cream py-16 lg:py-24"><div className="wrap grid gap-12 lg:grid-cols-[1.4fr_1fr]"><div className="bg-white p-6 md:p-10"><ContactForm /></div>
      <div className="space-y-8"><div><h2 className="h-md">Support</h2><p className="mt-3 text-gray-500">Signed-in customers can reach us from the Help section of their workspace. Include the page and what you expected to happen.</p></div><div><h2 className="h-md">Security reports</h2><p className="mt-3 text-gray-500">Choose “Support” and start your message with “Security” so it is triaged first.</p></div></div></div></section>
  </>);
}
