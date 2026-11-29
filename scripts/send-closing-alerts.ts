// Closing-alerts job — run daily by GitHub Actions (see
// .github/workflows/closing-alerts.yml) and manually with:
//   npx tsx scripts/send-closing-alerts.ts [--dry-run]
//
// What it does (design §4):
// - Reads the tender list from lib/tenders.ts (same file the site builds
//   from — one source of truth, zero sync).
// - For every member with alerts on, matches their saved searches against
//   tenders closing within the search's window (default 3 days), skipping
//   anything already in alert_log for that (member, search, tender) — so a
//   tender is alerted at most once per search, and a missed day is a
//   delay, never a duplicate.
// - Sends ONE email per member per day, all new matches grouped by saved
//   search, via Resend. Long-window items are NOT alerted (they are
//   advance notices, not closing tenders).
// - Resend's free tier caps at 100 emails/day: if more members than that
//   ever have matches, founding members go first, then free members by
//   oldest signup; skipped members are logged (never silently dropped).
// - Every email carries a one-click unsubscribe (List-Unsubscribe header
//   + a link) that sets profiles.email_alerts=false. Unsubscribing from
//   alerts never unsubscribes from the Kit weekly digest.
//
// Configuration (GitHub repo secrets — never in this file):
//   NEXT_PUBLIC_SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, RESEND_API_KEY,
//   ALERTS_FROM (e.g. alerts@ontariotradesalerts.ca — a VERIFIED Resend
//   sender; the sending domain is Adam's decision, still open), 
//   ALERT_JOB_SECRET (unsubscribe-token HMAC).
//
// Behaviour when not fully configured (before the domain decision):
// - No service-role key -> log "not configured" and exit 0 (no failure
//   spam from the scheduler; the keep-alive query can't run either).
// - No Resend key / no ALERTS_FROM -> forced dry-run: still queries
//   Supabase (the keep-alive that stops the free project pausing) and
//   logs what WOULD be sent. Exit 0.
// - Resend 429 / send error for one member -> log, skip that member's
//   alert_log rows (so it retries tomorrow), continue with the rest,
//   exit 0. A failed run must never retry-and-double-send.
import { createClient } from "@supabase/supabase-js";
import { Resend } from "resend";
import { TENDERS, type Tender } from "../lib/tenders";
import { unsubscribeUrl } from "../lib/unsubscribe";

const DRY_RUN = process.argv.includes("--dry-run");

const SUPABASE_URL =
  process.env.NEXT_PUBLIC_SUPABASE_URL ?? process.env.SUPABASE_URL ?? "";
const SERVICE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY ?? "";
const RESEND_KEY = process.env.RESEND_API_KEY ?? "";
const ALERTS_FROM = process.env.ALERTS_FROM ?? "";
const ALERT_JOB_SECRET = process.env.ALERT_JOB_SECRET ?? "";
const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  "https://ontario-trades-alerts-web.vercel.app";

const RESEND_DAILY_CAP = 100;

type ProfileRow = {
  id: string;
  email: string;
  plan: string;
  email_alerts: boolean;
  created_at: string;
};

type SearchRow = {
  id: string;
  user_id: string;
  name: string;
  trades: string[];
  regions: string[];
  alert_enabled: boolean;
  alert_days: number;
};

type Match = { search: SearchRow; tender: Tender };

function matchesSearch(tender: Tender, search: SearchRow, now: Date): boolean {
  if (tender.type !== "tender") return false; // long-window items excluded
  const closes = new Date(tender.closesISO);
  if (Number.isNaN(closes.getTime())) return false;
  if (closes.getTime() <= now.getTime()) return false; // already closed
  const windowMs = search.alert_days * 24 * 60 * 60 * 1000;
  if (closes.getTime() > now.getTime() + windowMs) return false;
  if (
    search.trades.length > 0 &&
    !tender.trades.some((t) => search.trades.includes(t))
  ) {
    return false;
  }
  if (search.regions.length > 0 && !search.regions.includes(tender.region)) {
    return false;
  }
  return true;
}

function esc(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function buildEmail(
  member: ProfileRow,
  matches: Match[],
  unsub: string,
): { subject: string; html: string } {
  const total = matches.length;
  const subject = `${total} tender${total === 1 ? "" : "s"} closing soon for your searches — Ontario Trades Alerts`;
  const bySearch = new Map<string, Tender[]>();
  for (const m of matches) {
    const list = bySearch.get(m.search.name) ?? [];
    list.push(m.tender);
    bySearch.set(m.search.name, list);
  }
  const sections = [...bySearch.entries()]
    .map(([name, tenders]) => {
      const items = tenders
        .map(
          (t) => `<li><strong>${esc(t.title)}</strong><br>${esc(t.buyer)} · ${esc(t.location)}<br>Closes: ${esc(t.closesLabel)}<br><a href="${esc(t.sourceUrl)}">Official source →</a></li>`,
        )
        .join("\n");
      return `<h2>${esc(name)}</h2><ul>${items}</ul>`;
    })
    .join("\n");
  const html = `<!doctype html><html><body style="font-family: sans-serif; line-height: 1.6; max-width: 600px;">
<p>These tenders match your saved searches and close soon. Every item was verified against its official source page — always confirm details there before bidding.</p>
${sections}
<p><a href="${SITE_URL}/board">See them all on the tender board →</a></p>
<hr>
<p style="font-size: 13px; color: #555;">You're getting this because you turned on closing alerts for a saved search at Ontario Trades Alerts. <a href="${unsub}">Unsubscribe from closing alerts</a> — this only stops the alerts, not the weekly digest. Or manage everything from <a href="${SITE_URL}/account">your account</a>.</p>
</body></html>`;
  return { subject, html };
}

async function main(): Promise<void> {
  const startedAt = new Date();
  console.log(`[alerts] starting at ${startedAt.toISOString()}${DRY_RUN ? " (dry run)" : ""}`);

  if (!SUPABASE_URL || !SERVICE_KEY) {
    console.log(
      "[alerts] NOT CONFIGURED: SUPABASE_SERVICE_ROLE_KEY (or URL) is missing — skipping. Set the GitHub repo secrets to enable the job.",
    );
    return;
  }

  const sendingEnabled = Boolean(RESEND_KEY && ALERTS_FROM && ALERT_JOB_SECRET);
  const dryRun = DRY_RUN || !sendingEnabled;
  if (!sendingEnabled) {
    console.log(
      "[alerts] sending not configured (need RESEND_API_KEY + ALERTS_FROM + ALERT_JOB_SECRET) — forced dry-run. Still querying Supabase as the project keep-alive.",
    );
  }

  const supabase = createClient(SUPABASE_URL, SERVICE_KEY, {
    auth: { autoRefreshToken: false, persistSession: false },
  });

  // Members with alerts on, and their alert-enabled searches.
  const { data: profiles, error: profilesError } = await supabase
    .from("profiles")
    .select("id, email, plan, email_alerts, created_at")
    .eq("email_alerts", true)
    .order("created_at", { ascending: true });
  if (profilesError) throw profilesError;
  const members = (profiles ?? []) as ProfileRow[];

  const { data: searches, error: searchesError } = await supabase
    .from("saved_searches")
    .select("id, user_id, name, trades, regions, alert_enabled, alert_days")
    .eq("alert_enabled", true);
  if (searchesError) throw searchesError;
  const allSearches = (searches ?? []) as SearchRow[];

  const { data: logged, error: logError } = await supabase
    .from("alert_log")
    .select("user_id, saved_search_id, tender_id");
  if (logError) throw logError;
  const seen = new Set(
    (logged ?? []).map(
      (r: { user_id: string; saved_search_id: string; tender_id: string }) =>
        `${r.user_id}|${r.saved_search_id}|${r.tender_id}`,
    ),
  );

  const now = new Date();
  const searchesByUser = new Map<string, SearchRow[]>();
  for (const s of allSearches) {
    const list = searchesByUser.get(s.user_id) ?? [];
    list.push(s);
    searchesByUser.set(s.user_id, list);
  }

  // Per-member matches (deduped against alert_log).
  const memberMatches = new Map<string, Match[]>();
  for (const member of members) {
    const memberSearches = searchesByUser.get(member.id) ?? [];
    const matches: Match[] = [];
    for (const search of memberSearches) {
      for (const tender of TENDERS) {
        if (!matchesSearch(tender, search, now)) continue;
        if (seen.has(`${member.id}|${search.id}|${tender.id}`)) continue;
        matches.push({ search, tender });
      }
    }
    if (matches.length > 0) memberMatches.set(member.id, matches);
  }

  // Resend cap: founding first, then free by oldest signup.
  const ordered = members
    .filter((m) => memberMatches.has(m.id))
    .sort((a, b) => {
      if (a.plan !== b.plan) return a.plan === "founding" ? -1 : 1;
      return a.created_at.localeCompare(b.created_at);
    });
  const toSend = ordered.slice(0, RESEND_DAILY_CAP);
  const skipped = ordered.slice(RESEND_DAILY_CAP);
  if (skipped.length > 0) {
    console.log(
      `[alerts] CAP: ${skipped.length} member(s) skipped (over the ${RESEND_DAILY_CAP}/day Resend cap): ${skipped.map((m) => m.email).join(", ")} — they will be retried tomorrow. If this recurs, plan Resend Pro ($20/mo, Adam's decision).`,
    );
  }

  const resend = sendingEnabled ? new Resend(RESEND_KEY) : null;
  let sent = 0;
  let failed = 0;
  for (const member of toSend) {
    const matches = memberMatches.get(member.id) ?? [];
    const unsub = ALERT_JOB_SECRET
      ? unsubscribeUrl(SITE_URL, member.id, ALERT_JOB_SECRET)
      : `${SITE_URL}/account`;
    const { subject, html } = buildEmail(member, matches, unsub);
    if (dryRun) {
      console.log(
        `[alerts] DRY RUN — would send to ${member.email} (${member.plan}): "${subject}" — ${matches.length} tender(s): ${matches.map((m) => m.tender.id).join(", ")}`,
      );
      continue;
    }
    try {
      const { error } = await resend!.emails.send({
        from: ALERTS_FROM,
        to: member.email,
        subject,
        html,
        headers: { "List-Unsubscribe": `<${unsub}>` },
      });
      if (error) throw new Error(error.message);
      // Record the dedupe rows only after a successful send.
      const rows = matches.map((m) => ({
        user_id: member.id,
        saved_search_id: m.search.id,
        tender_id: m.tender.id,
      }));
      const { error: insertError } = await supabase
        .from("alert_log")
        .upsert(rows, {
          onConflict: "user_id,saved_search_id,tender_id",
          ignoreDuplicates: true,
        });
      if (insertError) {
        console.error(
          `[alerts] sent to ${member.email} but alert_log write failed — may re-alert tomorrow:`,
          insertError.message,
        );
      }
      sent += 1;
      console.log(`[alerts] sent to ${member.email}: ${matches.length} tender(s)`);
    } catch (err) {
      // Log, skip, continue — never fail the run (a failed run would
      // retry and double-send). The unsent matches retry tomorrow.
      failed += 1;
      console.error(
        `[alerts] FAILED to send to ${member.email} (will retry tomorrow):`,
        err instanceof Error ? err.message : err,
      );
    }
  }

  console.log(
    `[alerts] done: ${members.length} member(s) with alerts on, ${allSearches.length} active search(es), ${[...memberMatches.values()].flat().length} new match(es), ${sent} email(s) sent, ${failed} failed, ${skipped.length} skipped by cap${dryRun ? " (dry run — nothing sent, nothing logged)" : ""}.`,
  );
}

main().catch((err) => {
  console.error("[alerts] unexpected error:", err);
  process.exit(1);
});
