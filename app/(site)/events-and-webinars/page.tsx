import { Hero } from "@/components/Page";
import { Subscribe } from "@/components/Forms";
export const metadata = { title: "Events" };
export default function Events() {
  return (<>
    <Hero chip="Events" title="Connect with the" em="SourceSimple community." sub="No sessions are scheduled right now. Leave your email and we will tell you when the next webinar is announced." cta={false} />
    <section className="bg-cream py-16"><div className="wrap grid gap-5 md:grid-cols-2"><div className="bg-white p-10"><h2 className="h-md">Upcoming</h2><p className="mt-4 text-gray-500">Nothing scheduled yet.</p></div><div className="bg-white p-10"><h2 className="h-md">Get notified</h2><div className="mt-5"><Subscribe kind="events" /></div></div></div></section>
  </>);
}
