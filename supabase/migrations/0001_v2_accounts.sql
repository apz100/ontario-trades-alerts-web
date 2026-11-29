-- 0001_v2_accounts.sql — V2 member accounts (Ontario Trades Alerts)
--
-- Tables: profiles, saved_searches, alert_log (+ handle_new_user trigger).
-- APPLY: paste into the Supabase dashboard SQL editor for project
-- ontario-trades-alerts (ref dmkeiwrnwpqkarikpbtf) and run as project owner.
-- Do NOT run against the GrainBids/GrainHub project.
--
-- Design: files/app-v2-design.md §2.3. Verified Kit facts used by the app
-- (2026-11-29, developers.kit.com): API keys cannot read purchase data
-- (GET /v4/purchases is OAuth-only), so `profiles.plan` is written only by
-- the service-role key (sync route + legacy purchase webhook) — never by a
-- signed-in member. See the column-level grants below.
--
-- Safe to re-run: CREATE TABLE IF NOT EXISTS / CREATE OR REPLACE / DROP
-- TRIGGER IF EXISTS are used throughout.

-- ---------------------------------------------------------------- profiles
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text not null unique,
  business_name text,
  plan text not null default 'free' check (plan in ('free', 'founding')),
  kit_subscriber_id text,
  email_alerts boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- One profile row per auth user, created by trigger. Runs as the function
-- owner (postgres), so it is not subject to the client RLS policies.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email)
  values (new.id, new.email)
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Keep updated_at honest.
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists profiles_set_updated_at on public.profiles;
create trigger profiles_set_updated_at
  before update on public.profiles
  for each row execute function public.set_updated_at();

-- ---------------------------------------------------------- saved_searches
create table if not exists public.saved_searches (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  name text not null,
  trades text[] not null default '{}',
  regions text[] not null default '{}',
  alert_enabled boolean not null default true,
  alert_days integer not null default 3 check (alert_days between 1 and 14),
  created_at timestamptz not null default now()
);

create index if not exists saved_searches_user_id_idx
  on public.saved_searches (user_id);

-- ---------------------------------------------------------------- alert_log
-- Dedupe record for sent closing alerts. Written by the alert job only
-- (service-role key, which bypasses RLS). No client insert/update/delete.
create table if not exists public.alert_log (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  saved_search_id uuid references public.saved_searches (id) on delete set null,
  tender_id text not null,
  sent_at timestamptz not null default now(),
  unique (user_id, saved_search_id, tender_id)
);

create index if not exists alert_log_user_tender_idx
  on public.alert_log (user_id, tender_id);

-- ---------------------------------------------------------------------- RLS
alter table public.profiles enable row level security;
alter table public.saved_searches enable row level security;
alter table public.alert_log enable row level security;

-- profiles: a member reads/updates their own row only. No client insert
-- (the trigger creates the row) and no client delete.
drop policy if exists profiles_select_own on public.profiles;
create policy profiles_select_own on public.profiles
  for select using (auth.uid() = id);

drop policy if exists profiles_update_own on public.profiles;
create policy profiles_update_own on public.profiles
  for update using (auth.uid() = id) with check (auth.uid() = id);

-- Column-level hardening: a signed-in member may change ONLY business_name
-- and email_alerts on their own row. `plan` and `kit_subscriber_id` can
-- only be written with the service-role key (the sync route and the Kit
-- purchase webhook), because an API key cannot read Kit purchase data and
-- the plan must never be self-assignable.
revoke update on public.profiles from authenticated;
grant select on public.profiles to authenticated;
grant update (business_name, email_alerts) on public.profiles to authenticated;

-- saved_searches: full CRUD on your own rows only. The 5-per-user cap is
-- enforced in app logic (POST /api/saved-searches counts first).
drop policy if exists saved_searches_select_own on public.saved_searches;
create policy saved_searches_select_own on public.saved_searches
  for select using (auth.uid() = user_id);

drop policy if exists saved_searches_insert_own on public.saved_searches;
create policy saved_searches_insert_own on public.saved_searches
  for insert with check (auth.uid() = user_id);

drop policy if exists saved_searches_update_own on public.saved_searches;
create policy saved_searches_update_own on public.saved_searches
  for update using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists saved_searches_delete_own on public.saved_searches;
create policy saved_searches_delete_own on public.saved_searches
  for delete using (auth.uid() = user_id);

grant select, insert, update, delete on public.saved_searches to authenticated;

-- alert_log: members may read their own rows. Nothing else from the client.
drop policy if exists alert_log_select_own on public.alert_log;
create policy alert_log_select_own on public.alert_log
  for select using (auth.uid() = user_id);

revoke insert, update, delete on public.alert_log from authenticated;
grant select on public.alert_log to authenticated;
