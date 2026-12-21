# SourceSimple

Autonomous procurement platform: intake, sourcing (RFPs + AI bid scoring), suppliers, contracts (AI summary and Q&A), risk, and three-way invoice matching, behind a full marketing site.

Stack: Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS · Supabase (Auth, Postgres, Storage, RLS) · Gemini API · Stripe Payment Links · Recharts · Zod.

## 1. Run locally

```bash
npm install
cp .env.example .env.local   # fill in the values
npm run dev                  # http://localhost:3000
```

## 2. One-time Supabase setup (required)

1. Supabase Dashboard → **SQL Editor** → paste all of `supabase/schema.sql` → **Run**.
   Every object is prefixed `ss_` (tables, trigger, function) and the storage bucket is `ss-contracts`, so it is safe in a Supabase project shared with other apps. It does not touch existing tables.
2. **Authentication → URL Configuration**: set *Site URL* to your domain and add `https://YOUR-DOMAIN/auth/callback` to *Redirect URLs* (needed for password reset and email confirmation).
3. Optional: **Authentication → Providers → Email**: leave "Confirm email" off for instant sign-up, or on to require confirmation (both flows are handled).

Until step 1 is done, `/app` shows a "database setup needed" notice instead of the workspace.

## 3. Environment variables

| Variable | Where | Purpose |
|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | public | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | public | Supabase anon key (safe for browser; RLS protects data) |
| `NEXT_PUBLIC_SITE_URL` | public | Canonical site URL |
| `NEXT_PUBLIC_STRIPE_LINK_STARTER` / `_PROFESSIONAL` / `_BUSINESS` | public | Stripe Payment Links ($47 / $57 / $97). Defaults to the test links supplied |
| `SUPABASE_SERVICE_ROLE_KEY` | **server only** | Stripe webhook + admin plan activation |
| `GEMINI_API_KEY` | **server only** | Enables all AI features. Without it AI buttons show a clear "not configured" error |
| `GEMINI_MODEL` | server | Defaults to `gemini-2.0-flash` |
| `STRIPE_WEBHOOK_SECRET` | **server only** | Verifies Stripe webhook signatures (`whsec_...`) |
| `ADMIN_EMAILS` | server | Comma-separated emails allowed to open `/app/admin` |

Never commit `.env.local`. The service-role key, Gemini key and webhook secret must never use the `NEXT_PUBLIC_` prefix.

## 4. Payments (Stripe)

Pricing: Starter **$47**, Professional **$57**, Business **$97** per month (monthly is an assumption; the Payment Link itself defines the real billing interval, so make sure it matches).

A redirect after checkout never unlocks a plan. Plans activate only from:

1. **Stripe webhook**: Stripe Dashboard → Developers → Webhooks → add endpoint `https://YOUR-DOMAIN/api/stripe/webhook`, events `checkout.session.completed` and `customer.subscription.deleted`. Copy the signing secret into `STRIPE_WEBHOOK_SECRET`. The handler verifies the signature, requires `payment_status = paid`, maps the amount (4700/5700/9700 cents) to a plan and matches the user by `client_reference_id` (set automatically on the Billing page) or checkout email.
2. **Admin activation**: a user listed in `ADMIN_EMAILS` can set a plan at `/app/admin` after confirming the payment in Stripe.

Plan limits (`lib/plans.ts`): trial 5 AI actions total / 5 suppliers; Starter 50 / 25; Professional 200 / 100; Business 1,000 / unlimited per month. AI limits are enforced server-side; supplier caps are enforced in `/api/suppliers`.

## 5. Deploy on Hostinger (Node.js)

Use a Hostinger plan that includes **Node.js web apps** (Business web hosting / Cloud / VPS).

1. hPanel → **Websites → Add website → Node.js Apps** → import from GitHub → choose this repository, branch `main`.
2. Framework: Next.js · Node version: 20 or 22.
3. Build command: `npm install && npm run build` · Start command: `npm start` (listens on `$PORT`, default 3000).
4. Add every variable from section 3 in the app's environment settings, then deploy.
5. Point your domain, enable SSL, then update Supabase *Site URL / Redirect URLs* and `NEXT_PUBLIC_SITE_URL` to the live domain and the Stripe webhook endpoint to the live URL.
6. On a VPS instead: `npm ci && npm run build && PORT=3000 npm start` behind Nginx/Caddy (or with PM2).

Hostinger's panel labels change over time; follow their current Node.js app guide if a menu name differs.

## 6. What is real and what is not

Working and tested: sign-up, sign-in, sign-out, password recovery, protected routes (middleware), row-level security (validated against the SQL in an in-memory Postgres), deterministic three-way invoice match (unit-tested), Stripe webhook signature verification, server-side plan limits.

Needs your credentials to run: AI features (`GEMINI_API_KEY`), automatic plan activation (`STRIPE_WEBHOOK_SECRET` + `SUPABASE_SERVICE_ROLE_KEY`). Not claimed as working until configured.

Not built (honest roadmap): team/organization workspaces (data is per user), ERP/e-signature connectors, mobile apps, SSO. Integrations page lists only CSV, Stripe, Supabase and Gemini.

See `docs/AUDIT.md` for the reference-site audit and implementation checklist.
