# Supabase — V2 member accounts

Project: **ontario-trades-alerts** (ref `dmkeiwrnwpqkarikpbtf`, org GrainHub,
Free plan, us-east-1). Dashboard:
https://supabase.com/dashboard/project/dmkeiwrnwpqkarikpbtf

## Applying the migration

The app never applies schema itself. To apply:

1. Open the Supabase dashboard → SQL Editor → New query.
2. Paste the contents of `migrations/0001_v2_accounts.sql` and run it.
3. Verify: `select count(*) from public.profiles;` should return 0 rows and
   no error; `select * from pg_policies where tablename in
   ('profiles','saved_searches','alert_log');` should list 7 policies.

## RLS negative test (do this once, after applying)

1. Create two test accounts (sign in with two different emails via
   `/account/sign-in`, or create them in Auth → Users).
2. As user A, create a saved search on `/account`.
3. In the SQL editor, run as user A is not possible directly — instead use
   the app: sign in as user B and open `/account`. User B must see only
   their own searches (empty list), never A's.
4. Direct check with the Supabase JS client using user B's JWT:
   `supabase.from('saved_searches').select('*')` must return only B's rows;
   `supabase.from('profiles').select('*')` must return only B's row; and an
   update of `profiles` setting `plan = 'founding'` as B must fail
   (column-level grant — plan is service-role only).

## Weekly backup habit (Free tier has no automatic backups)

Once a week, export the three tables from the dashboard (Table Editor →
each table → Export as CSV) and keep the files in the goal workspace under
`files/backups/`. If the project ever pauses after 7 idle days, restore it
from the dashboard (Settings → General → Restore) — the daily alert job
keeps it awake once alerts are live; until then the pause risk is real and
the public pages are unaffected (they don't touch Supabase).

## Env vars the app needs (Vercel, production)

- `NEXT_PUBLIC_SUPABASE_URL` — https://dmkeiwrnwpqkarikpbtf.supabase.co
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` — from Settings → API (public by design)
- `SUPABASE_SERVICE_ROLE_KEY` — from Settings → API, production only,
  server-side only. Never in git, never in a `NEXT_PUBLIC_` variable.
- `KIT_API_KEY` — Kit Settings → Developer, production only.
- `KIT_FOUNDING_TAG_ID` — the Kit tag id that marks a founding member
  (created in Kit when the paid product is created; optional until then).
- `KIT_WEBHOOK_SECRET` — a long random string; the shared secret guarding
  `/api/kit-webhook` (legacy Kit webhooks are unsigned). Production only.
- `ALERT_JOB_SECRET` — a long random string; shared by the GitHub Actions
  alert job and the unsubscribe-token HMAC. Also a GitHub repo secret.
