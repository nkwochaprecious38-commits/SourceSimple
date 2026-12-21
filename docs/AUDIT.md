# Reference audit and implementation checklist

Reference studied: levelpath.com (public pages only; authenticated app and supplier hub were not accessed).

## Page inventory found → SourceSimple equivalent
| Reference | SourceSimple |
|---|---|
| `/` (announcement bar, video hero, logo marquee, intro split, "Meet Ranger" video, 4 workflow cards, 4-stat row, security cards, testimonial carousel, CTA band, footer) | `/` same 11 sections, same order |
| `/platform`, `/platform/ranger-studio`, `/platform/reporting-intelligence`, `/platform/integrations` | `/platform`, `/platform/agent-studio`, `/platform/reporting-intelligence`, `/platform/integrations` |
| `/capabilities/{intake-orchestration, sourcing, supplier-management, contract-management, risk-management, procure-to-pay}` | same six slugs |
| `/customers`, `/company`, `/manifesto`, `/security`, `/partnerships`, `/newsroom`, `/media-kit`, `/contact-us` | same |
| `/resources`, `/blog`, `/glossary`, `/events-and-webinars` | same, plus `/blog/[slug]` (9 articles) |
| `/book-demo` | Replaced by `/get-started` (sign-up), per instruction |
| `/privacy-policy`, `/terms-of-service` | same |
| (no public pricing page) | `/pricing` added ($47 / $57 / $97) |
| Login (app.levelpath.com) | `/sign-in`, `/forgot-password`, `/reset-password` |

## Design system carried over
Libre Caslon Text serif headlines with italic muted second line; DM Sans body; cream / floral / ghost / alice section backgrounds; dark announcement bar; transparent nav over hero with dropdown mega-menus; white-on-dark primary button; 4-up gradient-header cards; bordered stat row; dark two-column accordion sections alternating image side; big serif quote; "Explore" 3-card row; full-bleed CTA band; 5-column footer with action box. Reference teal (#0d5c6e) is replaced by the brand green sampled from the supplied logo (#13402b), with its orange (#db7a13) as accent.

## Deliberate deviations (per instructions)
- "Book a demo" → "Get started"; "Login" → "Sign in".
- No product mock-up screenshots, fake dashboards, stock photography, customer logos, testimonials or invented statistics. Where the reference used them, the slot uses a brand gradient/node motif and factual statements about the product.
- Product agent renamed Scout (reference product name is not reused).

## Known visual gaps
- Hero uses a brand gradient instead of the reference's looping photo/video (no licensed assets).
- Feature-page right-hand visuals are abstract motifs rather than product UI (mock-ups removed on request).
- Mobile and desktop were compared by screenshot for the home and a capability page; other pages share the same components.

## Product modules
Intake (AI triage) · Sourcing (AI questionnaire + criteria, bids, AI quality scoring + deterministic price scoring, award) · Suppliers (CRUD, CSV import/export, plan cap) · Contracts (private storage upload, AI summary, cited Q&A, renewal alerts) · Risk (AI dimension ratings + computed concentration + computed overall score) · Invoices (deterministic three-way match, duplicate detection) · Reports (Recharts) · Billing/usage · Settings · Notifications · Admin.
