import { Hero, Prose } from "@/components/Page";
import { CtaBand } from "@/components/Ui";
export const metadata = { title: "Manifesto" };
export default function Manifesto() {
  return (<>
    <Hero chip="Manifesto" title="Procurement software should be" em="simple to start, serious about control." cta={false} />
    <Prose>
      <p>Procurement has always been about leverage: knowing what you buy, who you buy it from and what you agreed. For most teams that knowledge is scattered across inboxes, shared drives and the memory of whoever has been there longest.</p>
      <h2>1. One place for every record</h2><p>Requests, suppliers, events, contracts and invoices describe one story. They belong in one workspace, connected, searchable and owned.</p>
      <h2>2. Agents prepare, people decide</h2><p>AI is excellent at reading, drafting and comparing. It is not accountable for the outcome. Every agent output is a draft that a person reviews, edits and accepts.</p>
      <h2>3. Show the source</h2><p>An answer without evidence is an opinion. Our agents quote the clause, cite the bid and display the figures behind a score.</p>
      <h2>4. Exact where it counts</h2><p>Money is calculated with exact arithmetic. We never ask a language model to add up an invoice.</p>
      <h2>5. Your data stays yours</h2><p>Private by default, exportable at any time, never sold, never used to train models for others.</p>
      <h2>6. Honest software</h2><p>We label roadmap items as roadmap, limits as limits and AI as AI. If a feature does not work yet, we say so.</p>
    </Prose>
    <CtaBand title="Build with us" em="the simple way." sub="Create your workspace and put the manifesto to work." />
  </>);
}
