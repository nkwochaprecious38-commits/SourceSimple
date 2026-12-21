export type Item = { t: string; d: string };
export type FeaturePageData = {
  slug: string; section: "capabilities" | "platform"; label: string; title: [string, string]; sub: string;
  stats: { v: string; l: string }[]; sections: { title: string; items: Item[] }[];
  commit: { q: string; c: string }; explore: string; related: string[]; cta: { t: string; em: string; sub: string };
};
export const FEATURE_PAGES: FeaturePageData[] = [
  {
    slug: "capabilities/intake-orchestration", section: "capabilities", label: "Intake & Orchestration",
    title: ["Every request,", "routed the right way."], sub: "Give the business one front door for purchasing and let Scout triage, categorise and route each request before a buyer opens it.",
    stats: [{ v: "1", l: "Front door for every request" }, { v: "<1 min", l: "To submit a request" }, { v: "0", l: "Requests lost in email" }],
    sections: [
      { title: "One front door for the business", items: [
        { t: "Requests that arrive complete", d: "A single intake form captures what is needed, how much it may cost, who is asking and why, so buyers stop chasing missing details." },
        { t: "Stakeholders who can self-serve", d: "Requesters see their own submissions and their status in one list, which removes the “any update?” messages from your inbox." },
        { t: "A record from the very first minute", d: "Every request is saved with its history, so the path from need to purchase can always be reconstructed." } ] },
      { title: "Triage without the manual sorting", items: [
        { t: "Category and urgency suggested for you", d: "Scout reads the request and proposes a spend category, an urgency level and the likely procurement route, ready for a buyer to confirm." },
        { t: "The right route for the size of the spend", d: "Small purchases are flagged for a quick buy; larger ones are pointed to a sourcing event so you compete the spend where it matters." },
        { t: "Questions to ask before you act", d: "Scout lists the clarifying questions a buyer would ask, so missing information is requested up front." } ] },
      { title: "Orchestrate the next step", items: [
        { t: "From request to sourcing in one click", d: "Promote an approved request into a sourcing event and carry the description, budget and category across." },
        { t: "Status your team can trust", d: "Move each request through new, in review, approved or declined, with notifications along the way." },
        { t: "Visibility for finance and leadership", d: "See open requests by category and spend at a glance, so demand is never a surprise." } ] } ],
    commit: { q: "A request should never have to be explained twice. Capture it once, completely, and let the system do the routing.", c: "Our commitment on intake" },
    explore: "intake", related: ["five-procurement-workflows-agents-can-run", "why-intake-is-the-most-important-procurement-process", "procurement-policy-without-the-policing"],
    cta: { t: "Make every request", em: "easy to start and easy to track.", sub: "Open the intake module in your workspace and submit your first request." } },
  {
    slug: "capabilities/sourcing", section: "capabilities", label: "Sourcing",
    title: ["Capture the savings.", "Keep the strategy."], sub: "Scale sourcing with Scout managing every step, so your team can focus on the decisions that drive the business.",
    stats: [{ v: "Minutes", l: "To a structured RFP draft" }, { v: "1 click", l: "To score every bid" }, { v: "10x", l: "More events per buyer, as the goal" }],
    sections: [
      { title: "Run more sourcing events", items: [
        { t: "Structured RFPs ready in minutes", d: "Describe what you are buying. Scout drafts the questionnaire with sections, question types and the criteria suppliers should be scored on, editable before it goes out." },
        { t: "Category expertise on demand", d: "Source with confidence in unfamiliar categories. Scout suggests what to ask, what to compare and what usually matters." },
        { t: "Stakeholders who can source safely", d: "Let the business start events without losing control: criteria and budget are explicit, and a buyer reviews before anything is sent." } ] },
      { title: "Have every answer at your fingertips", items: [
        { t: "Side-by-side comparisons", d: "Enter each supplier's price and response and see them ranked together, with a weighted score against your criteria." },
        { t: "Every supplier scored and explained", d: "Scout scores each bid against your criteria and writes a short comment, so your team reviews the reasoning instead of starting from zero." },
        { t: "Deterministic price comparison", d: "Price position is calculated, not guessed: lowest bid, spread and variance against budget are exact figures." } ] },
      { title: "Go into negotiation prepared", items: [
        { t: "Know where you have leverage", d: "Combine bid spread, budget and supplier history to see which levers are worth pulling." },
        { t: "Award with a clear record", d: "Mark the winning bid and keep the evaluation on file for audit and for the next event." },
        { t: "Reuse what worked", d: "Past events and their criteria stay in the workspace so the next RFP starts ahead." } ] } ],
    commit: { q: "A shortlist is only useful if you can see why it is a shortlist. Every score ships with its reasoning.", c: "Our commitment on sourcing" },
    explore: "sourcing", related: ["five-procurement-workflows-agents-can-run", "how-to-score-supplier-bids-fairly", "writing-an-rfp-that-gets-comparable-answers"],
    cta: { t: "Deliver more impact with every", em: "AI sourcing event.", sub: "Make sourcing faster, clearer and more consistent with agents guiding every step." } },
  {
    slug: "capabilities/supplier-management", section: "capabilities", label: "Supplier Management",
    title: ["The full picture", "for every supplier."], sub: "One record per supplier that brings together contacts, spend, contracts, bids, invoices and risk.",
    stats: [{ v: "360°", l: "View of each supplier" }, { v: "CSV", l: "Import and export, any time" }, { v: "1", l: "Source of truth" }],
    sections: [
      { title: "Records that stay current", items: [
        { t: "One profile for every supplier", d: "Category, contacts, country, status, annual spend and notes live in a single record that the whole team can rely on." },
        { t: "Bring your data with you", d: "Import your existing supplier list from a spreadsheet instead of retyping it, and export whenever you want it back." },
        { t: "Statuses that mean something", d: "Mark suppliers as active, onboarding, on hold or offboarded, and filter the whole workspace by status." } ] },
      { title: "Everything connected", items: [
        { t: "Contracts, bids and invoices in context", d: "Open a supplier and see the agreements, events and invoices that involve them, not three disconnected lists." },
        { t: "Spend you can see", d: "Annual spend by supplier and category rolls up into reporting automatically." },
        { t: "Find overlap and concentration", d: "See where you rely heavily on one supplier or where several suppliers cover the same category." } ] },
      { title: "Decide with context", items: [
        { t: "Risk on the record", d: "Each supplier carries its latest risk score, level and summary, with the date it was assessed." },
        { t: "Prepare for reviews", d: "Walk into a business review with spend, contract dates and open issues already assembled." },
        { t: "Act on the long tail", d: "Spot inactive or low-spend suppliers and decide whether to consolidate or retire them." } ] } ],
    commit: { q: "Supplier data is only useful when it is in one place and people trust it. We start there.", c: "Our commitment on supplier data" },
    explore: "supplier management", related: ["supplier-risk-in-plain-language", "five-procurement-workflows-agents-can-run", "how-to-build-a-supplier-master-list"],
    cta: { t: "Know every supplier", em: "before the next conversation.", sub: "Add your first supplier or import your list in a few clicks." } },
  {
    slug: "capabilities/contract-management", section: "capabilities", label: "Contract Management",
    title: ["Surface what is hiding", "in every agreement."], sub: "Upload agreements, ask questions in plain language and get answers that point to the clause they came from.",
    stats: [{ v: "PDF", l: "And text contracts supported" }, { v: "Clause", l: "Level source citations" }, { v: "60 days", l: "Renewal look-ahead" }],
    sections: [
      { title: "Analyze contracts in seconds", items: [
        { t: "Get answers without waiting on legal", d: "Ask “what are the payment terms?” or “can we terminate for convenience?” and get a direct answer from the document itself." },
        { t: "Go straight to the clause", d: "Every answer quotes the relevant language so your team can verify it instantly and act with confidence." },
        { t: "A summary the moment you upload", d: "Scout extracts parties, term, value, renewal mechanics, key obligations and risks into a structured summary." } ] },
      { title: "See how agreements connect", items: [
        { t: "Dates and values in one place", d: "Start dates, end dates, value and auto-renew flags are captured per contract so the portfolio is searchable." },
        { t: "Link contracts to suppliers", d: "Attach each agreement to its supplier so the contract shows up exactly where the relationship is managed." },
        { t: "Spot risk and opportunity", d: "Unfavourable terms and unusual clauses are listed in the AI summary for a human to review." } ] },
      { title: "Win your renewals", items: [
        { t: "Never miss a renewal window", d: "Contracts ending in the next 60 days are highlighted on your dashboard and trigger notifications." },
        { t: "Bring context to the table", d: "See value, term and key obligations together before you decide to renew, renegotiate or exit." },
        { t: "Keep the audit trail", d: "Every question and answer is saved against the contract for later reference." } ] } ],
    commit: { q: "Contract AI is only worth trusting if you can check it in seconds. Every answer links back to the source language.", c: "Our commitment on contracts" },
    explore: "contract management", related: ["reading-a-contract-for-renewal-risk", "five-procurement-workflows-agents-can-run", "procurement-policy-without-the-policing"],
    cta: { t: "See what your contracts are", em: "really telling you.", sub: "Upload an agreement and ask your first question." } },
  {
    slug: "capabilities/risk-management", section: "capabilities", label: "Risk Management",
    title: ["Handle risk", "across every supplier."], sub: "Combine your own supplier data with AI analysis to produce a clear, explainable risk picture for each supplier.",
    stats: [{ v: "5", l: "Risk dimensions scored" }, { v: "0-100", l: "Transparent score" }, { v: "Plain", l: "Language summaries" }],
    sections: [
      { title: "A consistent way to assess risk", items: [
        { t: "Five dimensions, one score", d: "Financial, operational, compliance, concentration and geographic risk are rated individually and combined into a single, transparent score." },
        { t: "Explained, not just scored", d: "Each assessment comes with a short summary and the factors that drove it, so reviewers understand the number." },
        { t: "Concentration is calculated", d: "Your dependency on a supplier is computed from real spend data, not estimated." } ] },
      { title: "From signal to action", items: [
        { t: "Recommended next steps", d: "Scout proposes concrete mitigations such as dual-sourcing, tighter terms or a review meeting." },
        { t: "Notifications when it matters", d: "Suppliers assessed as high risk create a notification so the issue is seen, not buried." },
        { t: "A history of assessments", d: "The latest assessment and its date are always on the supplier record." } ] },
      { title: "Keep it proportionate", items: [
        { t: "Focus on the suppliers that matter", d: "Sort by risk and spend to spend your attention where exposure is highest." },
        { t: "Human in the loop", d: "Scores are advice for a reviewer. Nothing is blocked or changed without a person deciding." },
        { t: "Reportable", d: "Risk distribution across the portfolio feeds the reporting dashboard." } ] } ],
    commit: { q: "A risk score nobody can explain is just a number. We show the factors, the date and the reasoning.", c: "Our commitment on risk" },
    explore: "risk management", related: ["supplier-risk-in-plain-language", "how-to-build-a-supplier-master-list", "five-procurement-workflows-agents-can-run"],
    cta: { t: "Manage risk", em: "before it starts.", sub: "Run your first supplier risk assessment in seconds." } },
  {
    slug: "capabilities/procure-to-pay", section: "capabilities", label: "Procure-to-Pay",
    title: ["Match every invoice", "with total clarity."], sub: "Check each invoice against what was ordered and received, and see exactly why it passes or needs a second look.",
    stats: [{ v: "3-way", l: "Invoice, order and receipt match" }, { v: "Exact", l: "Deterministic arithmetic" }, { v: "2%", l: "Default tolerance, adjustable in code" }],
    sections: [
      { title: "Match what was ordered and received", items: [
        { t: "Three-way match built in", d: "Enter the invoice, the purchase order and the received value, and the workspace compares all three automatically." },
        { t: "Calculated, never guessed", d: "Matching uses precise arithmetic in code rather than AI, because money needs exact answers." },
        { t: "Clear verdicts", d: "Each invoice is marked matched, over-billed, under-received or missing a purchase order, with the difference shown." } ] },
      { title: "Catch problems early", items: [
        { t: "Duplicate detection", d: "An invoice number reused for the same supplier is flagged as a likely duplicate before it is paid." },
        { t: "Exceptions in a queue", d: "Anything that does not match is surfaced for review instead of slipping through." },
        { t: "Due dates in view", d: "See what is due soon and what is overdue so payment timing stays under control." } ] },
      { title: "Pay with confidence", items: [
        { t: "Approve or dispute", d: "Move each invoice to approved or disputed, and keep the reasoning on the record." },
        { t: "Spend flows into reporting", d: "Approved invoice totals roll into your spend dashboards by supplier." },
        { t: "An audit trail for finance", d: "Every match result is stored with the figures that produced it." } ] } ],
    commit: { q: "Where precision matters, we use arithmetic, not guesswork. AI helps you read and decide; math decides what matches.", c: "Our commitment on payments" },
    explore: "procure-to-pay", related: ["three-way-match-explained", "five-procurement-workflows-agents-can-run", "procurement-policy-without-the-policing"],
    cta: { t: "Pay only", em: "what you owe.", sub: "Enter an invoice and see the three-way match in seconds." } },
  {
    slug: "platform", section: "platform", label: "Scout Overview",
    title: ["One platform.", "Every step of procurement."], sub: "Scout connects intake, sourcing, suppliers, contracts, risk and payables so your team works from complete context.",
    stats: [{ v: "6", l: "Connected modules" }, { v: "1", l: "Shared data model" }, { v: "∞", l: "Records, within plan limits" }],
    sections: [
      { title: "Smoother processes, smarter decisions", items: [
        { t: "Intake & Orchestration", d: "Kick off stakeholder requests with ease and route them the right way." },
        { t: "Sourcing and Supplier Management", d: "Run events and keep a complete record of every supplier you work with." },
        { t: "Contracts, Risk and Procure-to-Pay", d: "Read every agreement, assess every supplier and match every invoice." } ] },
      { title: "Built to earn trust", items: [
        { t: "Private by design", d: "Row-level security keeps every record scoped to your account and contract files in a private folder." },
        { t: "Human in the loop", d: "AI outputs are drafts that people review, edit and accept." },
        { t: "Usage you can see", d: "AI actions are counted per plan and shown in Billing, so there are no surprises." } ] },
      { title: "Work from anywhere", items: [
        { t: "Responsive in the browser", d: "The workspace is designed to work on a phone as well as a desktop." },
        { t: "Notifications built in", d: "Renewals, risk alerts and invoice exceptions show up in your notification bell." },
        { t: "Export your data", d: "Download your records as CSV whenever you need them." } ] } ],
    commit: { q: "We built the platform so that starting is easy and growing into it never means starting over.", c: "Our commitment on the platform" },
    explore: "the platform", related: ["five-procurement-workflows-agents-can-run", "why-intake-is-the-most-important-procurement-process", "procurement-policy-without-the-policing"],
    cta: { t: "See the platform that helps", em: "procurement deliver.", sub: "Experience how agents, connected data and automation work together." } },
  {
    slug: "platform/agent-studio", section: "platform", label: "Agent Studio",
    title: ["One place to shape", "your agents and workflows."], sub: "Agent Studio is where you decide what each agent does, what it must ask before it acts and what it is never allowed to touch.",
    stats: [{ v: "5", l: "Built-in agents" }, { v: "Review", l: "Before anything is applied" }, { v: "Logged", l: "Every action counted" }],
    sections: [
      { title: "Agents for the work you repeat", items: [
        { t: "Intake triage agent", d: "Reads new requests and proposes category, urgency and route." },
        { t: "Sourcing agent", d: "Drafts questionnaires and criteria, then scores bids against them." },
        { t: "Contract agent", d: "Summarises agreements and answers questions with cited clauses." } ] },
      { title: "Guardrails you control", items: [
        { t: "Drafts, not decisions", d: "Outputs are saved as suggestions. People confirm what goes forward." },
        { t: "Plan-based limits", d: "Each plan has a monthly AI action allowance so usage stays predictable." },
        { t: "Validated outputs", d: "Responses are checked against a strict structure before they are saved, so malformed output never reaches your data." } ] },
      { title: "Always improving", items: [
        { t: "Risk agent", d: "Scores five risk dimensions and recommends mitigations." },
        { t: "More agents coming", d: "New agents arrive on the same pattern: clear inputs, structured outputs, human review." },
        { t: "Feedback built in", d: "Tell us where an agent fell short through the contact page and it shapes the roadmap." } ] } ],
    commit: { q: "An agent you cannot inspect is an agent you cannot trust. We keep inputs, outputs and limits visible.", c: "Our commitment on agents" },
    explore: "agents", related: ["five-procurement-workflows-agents-can-run", "procurement-policy-without-the-policing", "how-to-score-supplier-bids-fairly"],
    cta: { t: "Put agents to work", em: "inside your rules.", sub: "Create a workspace and try each agent on your own data." } },
  {
    slug: "platform/reporting-intelligence", section: "platform", label: "Reporting & Intelligence",
    title: ["Procurement reporting", "that builds itself."], sub: "Every record you add feeds live dashboards for spend, suppliers, events, contracts and risk.",
    stats: [{ v: "Live", l: "Dashboards from your data" }, { v: "0", l: "Spreadsheets to maintain" }, { v: "CSV", l: "Export for any report" }],
    sections: [
      { title: "See spend clearly", items: [
        { t: "Spend by category", d: "Annual supplier spend is grouped by category so concentration is easy to see." },
        { t: "Top suppliers", d: "The suppliers that account for the most spend are ranked for you." },
        { t: "Invoice totals", d: "Approved and pending invoice value are tracked alongside supplier spend." } ] },
      { title: "Understand the portfolio", items: [
        { t: "Risk distribution", d: "See how many suppliers sit at low, medium and high risk." },
        { t: "Contract timeline", d: "Contracts are shown by end date so renewals are planned, not discovered." },
        { t: "Sourcing pipeline", d: "Events by status show where work is moving and where it is stuck." } ] },
      { title: "Share what you learn", items: [
        { t: "Export to CSV", d: "Download suppliers, contracts and invoices for use in your own tools." },
        { t: "Usage reporting", d: "See AI actions used against your plan limit." },
        { t: "Consistent definitions", d: "Everyone reads the same numbers because they come from the same records." } ] } ],
    commit: { q: "Reports should be a by-product of doing the work, not another job.", c: "Our commitment on reporting" },
    explore: "reporting", related: ["five-procurement-workflows-agents-can-run", "how-to-build-a-supplier-master-list", "three-way-match-explained"],
    cta: { t: "Turn everyday work", em: "into instant reporting.", sub: "Add your data and watch the dashboard fill itself." } },
  {
    slug: "platform/integrations", section: "platform", label: "Integrations",
    title: ["Connected to the systems", "you already run."], sub: "Start with import and export today and grow into deeper connections as your stack requires.",
    stats: [{ v: "CSV", l: "Import and export" }, { v: "Stripe", l: "Payments for subscriptions" }, { v: "Supabase", l: "Secure data platform" }],
    sections: [
      { title: "Available today", items: [
        { t: "CSV import and export", d: "Move supplier lists in and records out using a standard spreadsheet format." },
        { t: "Stripe billing", d: "Subscriptions are processed through Stripe, with plan access activated from verified payment events." },
        { t: "Secure authentication", d: "Email and password sign-in with password recovery, powered by Supabase Auth." } ] },
      { title: "AI provider", items: [
        { t: "Gemini-powered agents", d: "Agents call the Gemini API from the server, so your key never reaches the browser." },
        { t: "Structured outputs", d: "Responses are requested as JSON and validated before use." },
        { t: "Graceful fallback", d: "If AI is unavailable, the rest of the workspace keeps working and tells you clearly what is missing." } ] },
      { title: "On the roadmap", items: [
        { t: "ERP and accounting connectors", d: "Direct connections to finance systems are planned. We will not list a connector until it really works." },
        { t: "E-signature and CLM", d: "Contract workflow integrations are planned for a later release." },
        { t: "Tell us what you need", d: "Use the contact page to request an integration and help us prioritise." } ] } ],
    commit: { q: "We only list integrations that work today. The roadmap is labelled as a roadmap.", c: "Our commitment on integrations" },
    explore: "integrations", related: ["five-procurement-workflows-agents-can-run", "how-to-build-a-supplier-master-list", "procurement-policy-without-the-policing"],
    cta: { t: "Connect procurement", em: "to the rest of your business.", sub: "Start with import and export, then grow from there." } },
];
