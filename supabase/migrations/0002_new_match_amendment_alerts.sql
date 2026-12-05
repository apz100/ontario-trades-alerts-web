-- 0002_new_match_amendment_alerts.sql — new-tender + amendment alerts
--
-- Adds:
--   * public.board_snapshots — one row per board item: the last-seen
--     closing date/label. The alert job diffs lib/tenders.ts against this
--     table each morning to find NEW tenders and CLOSING-DATE CHANGES
--     (amendments). Written by the alert job only (service-role key).
--   * saved_searches.alert_new_matches / alert_amendments — per-search
--     toggles (default true: members who already have alerts on get the
--     new kinds too, and can turn either off in /account).
--   * alert_log.alert_type ('closing' | 'new_match' | 'amendment') and a
--     widened unique constraint, so the same tender can be alerted once
--     per type per search (a new-match alert must not block the later
--     closing alert for the same tender).
--
-- APPLY: paste into the Supabase dashboard SQL editor for project
-- ontario-trades-alerts (ref dmkeiwrnwpqkarikpbtf) and run as project owner.
-- Do NOT run against the GrainBids/GrainHub project.
--
-- AFTER APPLYING: seed the snapshot once, before the first live alert
-- run, or every board item will look "new" (see
-- docs/v2-operations.md §2.1): run the closing-alerts workflow with
-- the seed_snapshot input, or:
--   npx tsx scripts/send-closing-alerts.ts --seed-snapshot
-- with the service-role key set. Until the snapshot is seeded, the job
-- runs in dry-run and reports the whole board as new — honestly, and
-- without sending anything.
--
-- Safe to re-run: IF NOT EXISTS / guarded DO blocks are used throughout.

-- ---------------------------------------------------------- board_snapshots
create table if not exists public.board_snapshots (
  tender_id text primary key,
  title text not null,
  closes_iso timestamptz not null,
  closes_label text not null,
  first_seen_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Keep updated_at honest.
create or replace function public.set_board_snapshot_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists board_snapshots_set_updated_at on public.board_snapshots;
create trigger board_snapshots_set_updated_at
  before update on public.board_snapshots
  for each row execute function public.set_board_snapshot_updated_at();

-- ---------------------------------------------------------- saved_searches
alter table public.saved_searches
  add column if not exists alert_new_matches boolean not null default true;
alter table public.saved_searches
  add column if not exists alert_amendments boolean not null default true;

-- ---------------------------------------------------------------- alert_log
alter table public.alert_log
  add column if not exists alert_type text not null default 'closing'
  check (alert_type in ('closing', 'new_match', 'amendment'));

-- Widen the dedupe key to include alert_type. Existing rows are all
-- closing alerts (the default), so nothing is lost. Drop whatever unique
-- constraint(s) exist on the table first, then add the widened one —
-- done in DO blocks so the migration is safe to re-run.
do $$
declare
  c record;
begin
  for c in
    select conname from pg_constraint
    where conrelid = 'public.alert_log'::regclass and contype = 'u'
  loop
    execute 'alter table public.alert_log drop constraint ' || quote_ident(c.conname);
  end loop;
end $$;

do $$
begin
  if not exists (
    select 1 from pg_constraint
    where conrelid = 'public.alert_log'::regclass
      and conname = 'alert_log_unique_alert'
  ) then
    alter table public.alert_log
      add constraint alert_log_unique_alert
      unique (user_id, saved_search_id, tender_id, alert_type);
  end if;
end $$;

create index if not exists alert_log_user_tender_type_idx
  on public.alert_log (user_id, tender_id, alert_type);

-- ---------------------------------------------------------------------- RLS
alter table public.board_snapshots enable row level security;

-- board_snapshots: service-role only (the alert job). No client access at
-- all — no select/insert/update/delete grants for authenticated.
revoke all on public.board_snapshots from authenticated;
revoke all on public.board_snapshots from anon;

-- saved_searches new columns: covered by the existing own-row policies
-- (full CRUD on your own rows); no new policy needed.
