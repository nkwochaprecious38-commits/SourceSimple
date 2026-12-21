import Link from "next/link";
import Logo from "./Logo";
const COLS = [
  { h: "Platform", l: [["Scout Overview", "/platform"], ["Agent Studio", "/platform/agent-studio"], ["Reporting & Intelligence", "/platform/reporting-intelligence"], ["Integrations", "/platform/integrations"]] },
  { h: "Capabilities", l: [["Intake & Orchestration", "/capabilities/intake-orchestration"], ["Sourcing", "/capabilities/sourcing"], ["Supplier Management", "/capabilities/supplier-management"], ["Contract Management", "/capabilities/contract-management"], ["Risk Management", "/capabilities/risk-management"], ["Invoice Automation", "/capabilities/procure-to-pay"]] },
  { h: "Company", l: [["Manifesto", "/manifesto"], ["About Us", "/company"], ["Media Kit", "/media-kit"], ["Newsroom", "/newsroom"], ["Partnerships", "/partnerships"], ["Security", "/security"], ["Contact Us", "/contact-us"]] },
  { h: "Resources", l: [["Resource Hub", "/resources"], ["Events", "/events-and-webinars"], ["Blog", "/blog"], ["Glossary", "/glossary"], ["Pricing", "/pricing"]] },
  { h: "Customers", l: [["All Stories", "/customers"]] },
];
export default function Footer() {
  return (
    <footer className="bg-brand-deep text-white">
      <div className="wrap grid gap-12 py-16 lg:grid-cols-[1fr_300px]">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-5">
          {COLS.map((c) => (
            <div key={c.h}>
              <p className="mb-4 text-[13px] text-white/50">{c.h}</p>
              <ul className="space-y-2.5">{c.l.map(([t, h]) => <li key={h}><Link href={h} className="text-[14px] text-white/90 hover:text-accent">{t}</Link></li>)}</ul>
            </div>
          ))}
        </div>
        <div className="rounded-md bg-white/[0.07] p-6">
          <p className="text-[13px] text-white/60">Start today</p>
          <p className="mt-3 text-[15px] leading-relaxed text-white/90">Create a workspace and put your first supplier, sourcing event and contract in one place.</p>
          <Link href="/get-started" className="btn-white mt-6 w-full">Get started</Link>
        </div>
      </div>
      <div className="wrap flex flex-col gap-6 border-t border-white/10 py-7 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-5"><Logo light size={30} /><span className="text-[13px] text-white/60">© SourceSimple {new Date().getFullYear()}</span></div>
        <div className="flex flex-wrap gap-x-7 gap-y-2 text-[13px] text-white/75">
          <Link href="/security">Security</Link><Link href="/terms-of-service">Terms of Service</Link><Link href="/privacy-policy">Privacy Policy</Link><Link href="/pricing">Pricing</Link>
        </div>
        <div className="flex gap-3 text-white/80">
          {["in", "X", "▶"].map((t) => <span key={t} aria-hidden className="grid h-9 w-9 place-items-center rounded-full border border-white/25 text-[13px] font-semibold">{t}</span>)}
        </div>
      </div>
    </footer>
  );
}
