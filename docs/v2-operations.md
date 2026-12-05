# V2 operations — what to set up, in what order, and what stays manual

Written with the V2 build (Nov 29, 2026). The code is done; the items
below are the setup steps that need a human with the account logins.
Nothing here costs money except the sending-domain decision (Adam's call).

## 1. Vercel env vars (production) — set these first, then redeploy

| Variable | Value / source |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | https://dmkeiwrnwpqkarikpbtf.supabase.co |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase dashboard → Settings → API → anon public key |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase dashboard → Settings → API → service_role key (server-only, never `NEXT_PUBLIC_`) |
| `KIT_API_KEY` | Kit → Settings → Developer → create a v4 API key |
| `KIT_FOUNDING_TAG_ID` | (Optional until the paid product exists) The Kit tag id that marks a founding member — see §3 |
| `KIT_WEBHOOK_SECRET` | (Optional until the webhook is registered) A long random string — see §4 |
| `ALERT_JOB_SECRET` | A long random string — shared by the alert job and unsubscribe tokens. Also a GitHub repo secret |

Without the first four, the account pages show a plain "not set up yet"
message instead of crashing, and /api/signup falls back to the direct
Kit form post (Option B).

## 2. Supabase — apply the migration

Paste `supabase/migrations/0001_v2_accounts.sql` into the Supabase
dashboard SQL editor (project ontario-trades-alerts) and run it. See
`supabase/README.md` for the verification steps and the RLS negative
test. Free-tier notes: the project pauses after 7 days of inactivity —
the daily alert job keeps it awake once alerts run; until then, any
sign-in does too. No automatic backups on Free: export the three tables
weekly (Table Editor → Export CSV) into `files/backups/`.

### 2.1 Migration 0002 — new-tender + amendment alerts (Dec 5, 2026)

Paste `supabase/migrations/0002_new_match_amendment_alerts.sql` into
the same SQL editor and run it. It adds:

- `board_snapshots` — one row per board item (last-seen closing date).
  Service-role only; no client access.
- `saved_searches.alert_new_matches` / `alert_amendments` — per-search
  toggles, default on.
- `alert_log.alert_type` (`closing` | `new_match` | `amendment`) and a
  widened unique key, so the same tender can be alerted once per type.

**Then seed the snapshot once** — otherwise the first live run treats
the whole board as "new" and the first alert email would list all 41
items. In the repo: Actions → Closing alerts → Run workflow → check
`seed_snapshot` (leave dry-run off). It writes the snapshot and sends
nothing. Or, with the service-role key set locally:
`npx tsx scripts/send-closing-alerts.ts --seed-snapshot`.

The migration is safe to apply before the seed, and the job is safe to
run before either: without the table it logs that new/amendment alerts
are disabled and runs closing alerts only; the /account toggles and the
saved-searches API fall back gracefully (missing values read as on,
inserts retry without the new columns). Nothing fails the scheduled
run over the new kinds.

## 3. Kit — the paid product, when Stripe is connected

When the founding product exists in Kit Commerce:
1. Create a tag in Kit (e.g. "founding-member") and note its id → set
   `KIT_FOUNDING_TAG_ID` in Vercel.
2. In Kit, add an automation: **when the founding product is purchased,
   add the founding tag**. This is what the "Sync my membership" button
   and the claim flow read — API keys cannot read purchase data directly
   (Kit's `GET /v4/purchases` is OAuth-only; verified 2026-11-29 on
   developers.kit.com).
3. Point /join's CTA at the Kit checkout link (already-planned work).

## 4. Kit purchase webhook (billing sync)

Verified 2026-11-29: Kit's NEW v4 webhook endpoints have no purchase
event (`subscriber.product_purchased` is "Planned"). Purchase events
exist ONLY on the legacy v3 webhooks, which Kit says keep working with
no plans to remove them. Legacy deliveries are unsigned, so the route
is guarded by a shared secret instead.

To register (one-time, needs the v3 API secret key from Kit Settings →
Developer):
```sh
curl -X POST https://api.convertkit.com/v3/automations/hooks \
  -H 'Content-Type: application/json' \
  -d '{
    "api_secret": "<v3 api secret>",
    "target_url": "https://ontario-trades-alerts-web.vercel.app/api/kit-webhook?secret=<KIT_WEBHOOK_SECRET>",
    "event": { "name": "purchase.purchase_create" }
  }'
```
The route sets `profiles.plan = 'founding'` for the buyer's email on a
paid purchase. If the buyer has no member account yet, it logs and does
nothing — the claim flow picks up founding from the tag at account
creation. When Kit ships the v4 purchase event, replace this with a
signed v4 endpoint (X-Kit-Signature).

**What has no automation:** cancellations and refunds. Neither webhook
system fires on them, and purchases can't be read with an API key. The
manual fallback is the V2 state: once a week, check Kit's paid segment
against `profiles.plan` in the Supabase dashboard and flip `free` by
hand. At 0–5 paid members this is a 2-minute job.

## 5. Alerts — the sending-domain decision (Adam's call)

Alerts send through Resend (free: 3,000/mo, hard-capped 100/day, no
card). Resend only sends from a VERIFIED domain. Options:
- **Buy ontariotradesalerts.ca (~US$8.62/yr at Porkbun)** and verify it
  in Resend. Recommended: it also unblocks custom SMTP for the
  magic-link emails and the site's eventual custom domain.
- **Say no** and ship V2 in two phases: accounts/saved searches/archive
  now, alerts the moment a domain exists. The workflow and script are
  already in the repo; until then they run in forced dry-run mode (they
  query Supabase as the keep-alive and log what would be sent).

Once the domain is decided: create the Resend account (owner: the
outreach Outlook account), verify the domain, create an API key, and set
these GitHub repo secrets — `RESEND_API_KEY`, `ALERTS_FROM` (e.g.
`alerts@ontariotradesalerts.ca`), `ALERT_JOB_SECRET`,
`NEXT_PUBLIC_SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`,
`NEXT_PUBLIC_SITE_URL`. Then apply migration 0002 (§2.1) and seed the
snapshot, run the workflow manually with dry-run off, and check that
one real alert lands before calling it done.

Alert kinds (Phase 2, Dec 5, 2026): each saved search has three
toggles in /account — closing-soon (with its 1–14 day window), new
matches (a tender appears on the board matching the search), and
deadline moves (a matching tender's closing date changes). All three
land in the same one-email-a-day message, grouped by search, each
deduped separately in `alert_log` by `alert_type`. A dry run never
updates the snapshot — the same new/amended items show again the next
day until a live run (or a seed) records them. **Live sending is still
blocked on the sending-domain decision above** — until then the job
runs in forced dry-run and sends nothing.

Magic-link email deliverability: Supabase's built-in auth sender is
rate-limited and not meant for production volume. It is fine at V2
scale (0–30 members); configure a custom SMTP provider in Supabase Auth
settings once the sending domain exists.

## 6. QA checklist (what was / wasn't tested at build time)

- [x] `npm run build` passes clean; public pages render as before.
- [x] `/account` redirects logged-out visitors to `/account/sign-in`.
- [x] Alert script dry-run works with 0 members (queries, matches
      nothing, sends nothing).
- [x] Board diff verified by script (`scripts/verify-board-diff.ts`):
      empty snapshot → all 41 new; a pre-Dec-4 snapshot flags exactly
      Heydon Park (Dec 9 → Dec 16) and South Edgeware (Dec 10 → Dec 16)
      as amended; identical snapshot → empty diff.
- [ ] Migration 0002 applied in Supabase + snapshot seeded (needs a
      human with the dashboard login — see §2.1).
- [ ] RLS negative test (supabase/README.md) — needs the migration
      applied + two test accounts.
- [ ] Magic-link sign-in with Adam's own email (his step).
- [ ] Kit subscribe via /api/signup end-to-end (needs KIT_API_KEY set;
      the fallback path is exercised instead until then).
- [ ] Archive gate with a manually-set `plan='founding'` row (founding
      can't be tested for real until Stripe is connected).
- [ ] First live alert (needs the domain + Resend key).
- [ ] Go-live tap (Adam).
