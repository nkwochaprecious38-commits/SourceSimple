-- SourceSimple schema (all objects prefixed ss_ so it can share a Supabase project with other apps). Run once in Supabase Dashboard > SQL Editor.

create table if not exists ss_profiles (
  id uuid primary key references auth.users on delete cascade,
  full_name text, company text, job_title text, email text,
  created_at timestamptz default now()
);
create table if not exists ss_subscriptions (
  user_id uuid primary key references auth.users on delete cascade,
  plan text not null default 'trial', status text not null default 'inactive',
  source text, stripe_customer_id text, stripe_session_id text,
  current_period_start timestamptz, updated_at timestamptz default now()
);
create table if not exists ss_suppliers (
  id uuid primary key default gen_random_uuid(), user_id uuid not null default auth.uid() references auth.users on delete cascade,
  name text not null, category text, contact_email text, website text, country text,
  status text default 'active', annual_spend numeric default 0, notes text,
  risk_score int, risk_level text, risk_summary text, risk_factors jsonb, risk_assessed_at timestamptz,
  created_at timestamptz default now()
);
create table if not exists ss_requests (
  id uuid primary key default gen_random_uuid(), user_id uuid not null default auth.uid() references auth.users on delete cascade,
  title text not null, description text, category text, estimated_spend numeric default 0,
  requester text, status text default 'new', triage jsonb, created_at timestamptz default now()
);
create table if not exists ss_sourcing_events (
  id uuid primary key default gen_random_uuid(), user_id uuid not null default auth.uid() references auth.users on delete cascade,
  title text not null, category text, description text, budget numeric default 0, due_date date,
  status text default 'draft', questionnaire jsonb, criteria jsonb, created_at timestamptz default now()
);
create table if not exists ss_bids (
  id uuid primary key default gen_random_uuid(), user_id uuid not null default auth.uid() references auth.users on delete cascade,
  event_id uuid not null references ss_sourcing_events on delete cascade, supplier_id uuid references ss_suppliers on delete set null,
  supplier_name text not null, price numeric default 0, response_text text,
  ai_score numeric, ai_comment text, criteria_scores jsonb, created_at timestamptz default now()
);
create table if not exists ss_contracts (
  id uuid primary key default gen_random_uuid(), user_id uuid not null default auth.uid() references auth.users on delete cascade,
  supplier_id uuid references ss_suppliers on delete set null, title text not null,
  file_path text, file_mime text, contract_text text, value numeric default 0,
  start_date date, end_date date, auto_renew boolean default false, status text default 'active',
  ai_summary jsonb, created_at timestamptz default now()
);
create table if not exists ss_contract_questions (
  id uuid primary key default gen_random_uuid(), user_id uuid not null default auth.uid() references auth.users on delete cascade,
  contract_id uuid not null references ss_contracts on delete cascade, question text not null, answer text, citations jsonb,
  created_at timestamptz default now()
);
create table if not exists ss_invoices (
  id uuid primary key default gen_random_uuid(), user_id uuid not null default auth.uid() references auth.users on delete cascade,
  supplier_id uuid references ss_suppliers on delete set null, supplier_name text,
  invoice_number text not null, po_number text, invoice_amount numeric not null, po_amount numeric, received_amount numeric,
  invoice_date date, due_date date, status text default 'pending', match_result jsonb, created_at timestamptz default now()
);
create table if not exists ss_notifications (
  id uuid primary key default gen_random_uuid(), user_id uuid not null default auth.uid() references auth.users on delete cascade,
  title text not null, body text, href text, read boolean default false, created_at timestamptz default now()
);
create table if not exists ss_usage_events (
  id uuid primary key default gen_random_uuid(), user_id uuid not null default auth.uid() references auth.users on delete cascade,
  kind text not null, created_at timestamptz default now()
);
create table if not exists ss_leads (id uuid primary key default gen_random_uuid(), email text not null, kind text default 'newsletter', created_at timestamptz default now());
create table if not exists ss_contact_messages (
  id uuid primary key default gen_random_uuid(), name text, email text not null, company text, topic text, message text, created_at timestamptz default now()
);

-- Row level security
do $$ declare t text; begin
  foreach t in array array['ss_profiles','ss_subscriptions','ss_suppliers','ss_requests','ss_sourcing_events','ss_bids','ss_contracts','ss_contract_questions','ss_invoices','ss_notifications','ss_usage_events','ss_leads','ss_contact_messages']
  loop execute format('alter table %I enable row level security', t); end loop;
end $$;

create policy "ss own profile" on ss_profiles for all using (id = auth.uid()) with check (id = auth.uid());
create policy "read own subscription" on ss_subscriptions for select using (user_id = auth.uid());
-- (ss_subscriptions are written only by the service role: Stripe webhook / admin page)
do $$ declare t text; begin
  foreach t in array array['ss_suppliers','ss_requests','ss_sourcing_events','ss_bids','ss_contracts','ss_contract_questions','ss_invoices','ss_notifications']
  loop execute format('create policy "own rows" on %I for all using (user_id = auth.uid()) with check (user_id = auth.uid())', t); end loop;
end $$;
create policy "own usage read" on ss_usage_events for select using (user_id = auth.uid());
create policy "own usage insert" on ss_usage_events for insert with check (user_id = auth.uid());
create policy "anyone can subscribe" on ss_leads for insert with check (true);
create policy "anyone can contact" on ss_contact_messages for insert with check (true);

-- New user -> profile + trial subscription row
create or replace function ss_handle_new_user() returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into ss_profiles (id, full_name, company, email) values (new.id, new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'company', new.email) on conflict do nothing;
  insert into ss_subscriptions (user_id, plan, status) values (new.id, 'trial', 'inactive') on conflict do nothing;
  return new;
end $$;
drop trigger if exists ss_on_auth_user_created on auth.users;
create trigger ss_on_auth_user_created after insert on auth.users for each row execute function ss_handle_new_user();

-- Private storage bucket for contract files: files live under <user_id>/...
insert into storage.buckets (id, name, public) values ('ss-contracts', 'ss-contracts', false) on conflict do nothing;
create policy "ss contracts read own" on storage.objects for select using (bucket_id = 'ss-contracts' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "ss contracts upload own" on storage.objects for insert with check (bucket_id = 'ss-contracts' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "ss contracts delete own" on storage.objects for delete using (bucket_id = 'ss-contracts' and (storage.foldername(name))[1] = auth.uid()::text);

-- API role privileges (this project does not auto-grant them). RLS above still restricts rows.
grant usage on schema public to anon, authenticated;
grant select, insert, update, delete on ss_profiles, ss_suppliers, ss_requests, ss_sourcing_events, ss_bids, ss_contracts, ss_contract_questions, ss_invoices, ss_notifications to authenticated;
grant select on ss_subscriptions to authenticated;
grant select, insert on ss_usage_events to authenticated;
grant insert on ss_leads, ss_contact_messages to anon, authenticated;
