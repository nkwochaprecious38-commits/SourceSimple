export const NAV = [
  { label: "Platform", items: [
    { href: "/platform", t: "Scout Overview", d: "The autonomous procurement platform." },
    { href: "/platform/agent-studio", t: "Agent Studio", d: "One place to shape your agents and workflows." },
    { href: "/platform/reporting-intelligence", t: "Reporting & Intelligence", d: "Procurement reporting that builds itself." },
    { href: "/platform/integrations", t: "Integrations", d: "Connected to the systems you already run." } ],
    promo: { t: "Meet Scout", d: "See how AI agents run sourcing, contracts, suppliers and risk inside your rules.", cta: "Get started", href: "/get-started" } },
  { label: "Capabilities", items: [
    { href: "/capabilities/intake-orchestration", t: "Intake & Orchestration", d: "Kick off stakeholder requests with ease." },
    { href: "/capabilities/sourcing", t: "Sourcing", d: "Run more events with the same headcount." },
    { href: "/capabilities/supplier-management", t: "Supplier Management", d: "Get the full picture for every supplier." },
    { href: "/capabilities/contract-management", t: "Contract Management", d: "Surface information hiding in every agreement." },
    { href: "/capabilities/risk-management", t: "Risk Management", d: "Handle risk across every supplier." },
    { href: "/capabilities/procure-to-pay", t: "Procure-to-Pay", d: "Match every invoice with total clarity." } ],
    promo: { t: "Five workflows, one agent", d: "Read how Scout handles the repeatable work of sourcing and payables.", cta: "Learn about them", href: "/blog/five-procurement-workflows-agents-can-run" } },
  { label: "Customers", href: "/customers" },
  { label: "Company", items: [
    { href: "/company", t: "About Us", d: "SourceSimple's mission and principles." },
    { href: "/newsroom", t: "Newsroom", d: "Announcements and product milestones." },
    { href: "/security", t: "Security", d: "How we keep your data safe." },
    { href: "/partnerships", t: "Partnerships", d: "See what working with us looks like." } ],
    promo: { t: "Our manifesto", d: "Procurement software should be simple to start and serious about control.", cta: "Learn why", href: "/manifesto" } },
  { label: "Resources", items: [
    { href: "/resources", t: "Resource Hub", d: "Guides and research for procurement leaders." },
    { href: "/events-and-webinars", t: "Events", d: "Connect with the SourceSimple community." },
    { href: "/blog", t: "Blog", d: "Insights on procurement and AI." },
    { href: "/glossary", t: "Glossary", d: "Procurement terms, explained plainly." } ],
    promo: { t: "Field Notes", d: "Practical write-ups on rebuilding procurement around AI.", cta: "Read the notes", href: "/blog" } },
] as const;
