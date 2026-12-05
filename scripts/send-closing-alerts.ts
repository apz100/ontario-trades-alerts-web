// Closing-alerts job — run daily by GitHub Actions (see
// .github/workflows/closing-alerts.yml) and manually with:
//   npx tsx scripts/send-closing-alerts.ts [--dry-run] [--seed-snapshot]
//
// What it does (design §4, extended Phase 2):
// - Reads the tender list from lib/tenders.ts (same file the site builds
//   from — one source of truth, zero sync).
// - Diffs the board against board_snapshots (migration 0002) to find NEW
//   tenders and CLOSING-DATE CHANGES (amendments — e.g. the Heydon Park /
//   South Edgeware moves to Dec 16). The diff is logged on every run.
// - For every member with alerts on, matches their saved searches:
//   (a) closing-soon matches (existing behaviour): tenders closing
//       within the search's window (default 3 days), long-window items
//       excluded, deduped by alert_log type 'closing';
//   (b) NEW matches: tenders added since the last snapshot that match
//       the search's trade/region (long-window items included — they're
//       advance notices worth knowing about the morning they appear),
//       deduped by alert_log type 'new_match', only when the search has
//       alert_new_matches on;
//   (c) AMENDMENTS: matching tenders whose closing date moved since the
//       last snapshot, deduped by alert_log type 'amendment', only when
//       the search has alert_amendments on.
// - Sends ONE email per member per day, all three kinds grouped by saved
//   search, via Resend. Unsubscribing stops all three kinds.
// - Resend's free tier caps at 100 emails/day: if more members than that
//   ever have matches, founding members go first, then free members by
//   oldest signup; skipped members are logged (never silently dropped).
// - Every email carries a one-click unsubscribe (List-Unsubscribe header
//   + a link) that sets profiles.email_alerts=false. Unsubscribing from
//   alerts never unsubscribes from the Kit weekly digest.
//
// Snapshot lifecycle:
// - A LIVE run upserts the current board into board_snapshots at the end
//   (and deletes rows for tenders that left the board), so tomorrow's
//   diff is fresh. A DRY RUN never touches the snapshot — the same new /
//   amended items will show again tomorrow, honestly, until a live run
//   (or a seed) records them.
// - First run ever: the snapshot is empty, so the whole board looks new.
//   Seed it once with --seed-snapshot (workflow_dispatch input
//   seed_snapshot) after applying migration 0002, before the first live
//   run — otherwise the first live email would list all 41 board items
//   as "new". The seed writes the snapshot and sends nothing.
// - If migration 0002 hasn't been applied yet (no board_snapshots table,
//   no alert-kind columns), the job logs that and runs closing alerts
//   only — it never fails the scheduled run over the new kinds.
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
import {
  diffBoard,
  snapshotRowsFor,
  type Amendment,
  type SnapshotRow,
} from "../lib/board-diff";
import { unsubscribeUrl } from "../lib/unsubscribe";

const DRY_RUN = process.argv.includes("--dry-run");
const SEED_SNAPSHOT = process.argv.includes("--seed-snapshot");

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

type AlertType = "closing" | "new_match" | "amendment";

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
  // Migration 0002 columns; rows fetched before it was applied lack
  // them — treated as on (the DB default) wherever they are read.
  alert_new_matches?: boolean;
  alert_amendments?: boolean;
};

type MemberMail = {
  closing: Match[];
  newMatches: Match[];
  amendments: AmendmentMatch[];
};

type Match = { search: SearchRow; tender: Tender };
type AmendmentMatch = { search: SearchRow; amendment: Amendment };

function tradeRegionMatch(
  tender: Tender,
  search: Pick<SearchRow, "trades" | "regions">,
): boolean {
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

function stillOpen(tender: Tender, now: Date): boolean {
  const closes = new Date(tender.closesISO);
  return !Number.isNaN(closes.getTime()) && closes.getTime() > now.getTime();
}

function matchesClosing(
  tender: Tender,
  search: SearchRow,
  now: Date,
): boolean {
  if (tender.type !== "tender") return false; // long-window items excluded
  if (!stillOpen(tender, now)) return false;
  const windowMs = search.alert_days * 24 * 60 * 60 * 1000;
  if (new Date(tender.closesISO).getTime() > now.getTime() + windowMs)
    return false;
  return tradeRegionMatch(tender, search);
}

/** A newly-appeared board item matches a search: trade/region + still open. Long-window items included. */
function matchesNew(
  tender: Tender,
  search: SearchRow,
  now: Date,
): boolean {
  if (!stillOpen(tender, now)) return false;
  return tradeRegionMatch(tender, search);
}

/** A closing-date change matters whenever the tender still closes in the future and matches the search. No window limit — the move itself is the news. */
function matchesAmendment(
  amendment: Amendment,
  search: SearchRow,
  now: Date,
): boolean {
  if (!stillOpen(amendment.tender, now)) return false;
  return tradeRegionMatch(amendment.tender, search);
}

function esc(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function tenderLine(t: Tender): string {
  const dateLine =
    t.type === "long-window"
      ? esc(t.closesLabel)
      : `Closes: ${esc(t.closesLabel)}`;
  return `<li><strong>${esc(t.title)}</strong><br>${esc(t.buyer)} · ${esc(t.location)}<br>${dateLine}<br><a href="${esc(t.sourceUrl)}">Official source →</a></li>`;
}

function buildEmail(
  member: ProfileRow,
  mail: MemberMail,
  unsub: string,
): { subject: string; html: string } {
  const parts: string[] = [];
  if (mail.newMatches.length > 0)
    parts.push(
      `${mail.newMatches.length} new tender${mail.newMatches.length === 1 ? "" : "s"}`,
    );
  if (mail.amendments.length > 0)
    parts.push(
      `${mail.amendments.length} deadline move${mail.amendments.length === 1 ? "" : "s"}`,
    );
  if (mail.closing.length > 0)
    parts.push(
      `${mail.closing.length} closing soon`,
    );
  const subject = `${parts.join(", ")} for your searches — Ontario Trades Alerts`;

  const sections: string[] = [];
  if (mail.newMatches.length > 0) {
    const items = mail.newMatches.map((m) => tenderLine(m.tender)).join("\n");
    sections.push(
      `<h2>New on the board</h2><p>These matched your saved searches and appeared since yesterday.</p><ul>${items}</ul>`,
    );
  }
  if (mail.amendments.length > 0) {
    const items = mail.amendments
      .map(
        (m) =>
          `<li><strong>${esc(m.amendment.tender.title)}</strong><br>${esc(m.amendment.tender.buyer)} · ${esc(m.amendment.tender.location)}<br>Closing moved: ${esc(m.amendment.previousClosesLabel)} → <strong>${esc(m.amendment.tender.closesLabel)}</strong><br><a href="${esc(m.amendment.tender.sourceUrl)}">Official source →</a></li>`,
      )
      .join("\n");
    sections.push(
      `<h2>Deadlines moved</h2><p>A tender you watch had its closing date changed by the buyer. Check the official page — question deadlines and site visits may have moved too.</p><ul>${items}</ul>`,
    );
  }
  if (mail.closing.length > 0) {
    const bySearch = new Map<string, Tender[]>();
    for (const m of mail.closing) {
      const list = bySearch.get(m.search.name) ?? [];
      list.push(m.tender);
      bySearch.set(m.search.name, list);
    }
    const blocks = [...bySearch.entries()]
      .map(([name, tenders]) => {
        const items = tenders.map((t) => tenderLine(t)).join("\n");
        return `<h3>${esc(name)}</h3><ul>${items}</ul>`;
      })
      .join("\n");
    sections.push(`<h2>Closing soon</h2>${blocks}`);
  }

  const html = `<!doctype html><html><body style="font-family: sans-serif; line-height: 1.6; max-width: 600px;">
<p>Something changed for your saved searches. Every item was verified against its official source page — always confirm details there before bidding.</p>
${sections.join("\n")}
<p><a href="${SITE_URL}/board">See them all on the tender board →</a></p>
<hr>
<p style="font-size: 13px; color: #555;">You're getting this because you turned on alerts for a saved search at Ontario Trades Alerts. <a href="${unsub}">Unsubscribe from alerts</a> — this only stops the alerts, not the weekly digest. Or manage everything from <a href="${SITE_URL}/account">your account</a>.</p>
</body></html>`;
  return { subject, html };
}

// board_snapshots columns are snake_case (migration 0002). SnapshotRow
// (lib/board-diff) is camelCase to match Tender — map at the DB boundary,
// so an upsert never asks PostgREST for a camelCase column (PGRST204 —
// this killed the first seed run, #7).
function snapshotDbRowsFor(current: Tender[]) {
  return snapshotRowsFor(current).map((r) => ({
    tender_id: r.tender_id,
    title: r.title,
    closes_iso: r.closesISO,
    closes_label: r.closesLabel,
  }));
}

async function main(): Promise<void> {
  const startedAt = new Date();
  console.log(
    `[alerts] starting at ${startedAt.toISOString()}${DRY_RUN ? " (dry run)" : ""}${SEED_SNAPSHOT ? " (seed snapshot)" : ""}`,
  );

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

  // --- Snapshot seed mode: record the current board, send nothing. ---
  if (SEED_SNAPSHOT) {
    const rows = snapshotDbRowsFor(TENDERS);
    const { error } = await supabase
      .from("board_snapshots")
      .upsert(rows, { onConflict: "tender_id" });
    if (error) throw error;
    console.log(
      `[alerts] snapshot seeded: ${rows.length} board item(s) recorded. Nothing sent. The next run will only flag genuinely new or amended tenders.`,
    );
    return;
  }

  // --- Load the board snapshot (migration 0002). Missing table = the
  // migration hasn't been applied yet: log it and run closing alerts
  // only, never fail the scheduled run over the new kinds. ---
  let snapshot: SnapshotRow[] = [];
  let snapshotAvailable = false;
  const { data: snapData, error: snapError } = await supabase
    .from("board_snapshots")
    .select("tender_id, title, closes_iso, closes_label");
  if (snapError) {
    console.log(
      `[alerts] board_snapshots unavailable (${snapError.message}) — migration 0002 not applied yet. New-match and amendment alerts are disabled until then; closing alerts continue.`,
    );
  } else {
    snapshotAvailable = true;
    snapshot = (snapData ?? []).map((r: Record<string, unknown>) => ({
      tender_id: String(r.tender_id),
      title: String(r.title),
      closesISO: String(r.closes_iso),
      closesLabel: String(r.closes_label),
    }));
  }

  const diff = snapshotAvailable
    ? diffBoard(TENDERS, snapshot)
    : { added: [], amended: [], removed: [] };
  console.log(
    `[alerts] board diff vs snapshot: ${diff.added.length} new, ${diff.amended.length} closing-date change(s), ${diff.removed.length} removed. ` +
      (diff.amended.length > 0
        ? `Moved: ${diff.amended.map((a) => `${a.tender.id} (${a.previousClosesLabel} → ${a.tender.closesLabel})`).join("; ")}. `
        : "") +
      (snapshotAvailable
        ? ""
        : "(No snapshot — new/amendment detection is off until migration 0002 + a seed.)"),
  );
  if (dryRun && snapshotAvailable && diff.added.length > 0) {
    console.log(
      `[alerts] dry run does NOT update the snapshot — these ${diff.added.length} new item(s) will show again tomorrow. Seed the snapshot (--seed-snapshot) or wait for a live run to record them.`,
    );
  }

  // Members with alerts on, and their alert-enabled searches.
  const { data: profiles, error: profilesError } = await supabase
    .from("profiles")
    .select("id, email, plan, email_alerts, created_at")
    .eq("email_alerts", true)
    .order("created_at", { ascending: true });
  if (profilesError) throw profilesError;
  const members = (profiles ?? []) as ProfileRow[];

  // select("*") on purpose: rows saved before migration 0002 lack the
  // new alert-kind columns, and an explicit select of a missing column
  // errors. Missing values read as undefined → treated as on below.
  const { data: searches, error: searchesError } = await supabase
    .from("saved_searches")
    .select("*")
    .eq("alert_enabled", true);
  if (searchesError) throw searchesError;
  const allSearches = (searches ?? []) as SearchRow[];

  // alert_log with alert_type (migration 0002). If the column doesn't
  // exist yet, fall back to the old three-column select and treat every
  // row as a closing alert — closing alerts keep working, and the new
  // kinds simply have no dedupe rows yet (they can't fire anyway: the
  // snapshot is unavailable pre-migration, so their match lists are
  // empty — see above).
  let alertTypeSupported = true;
  let logged: {
    user_id: string;
    saved_search_id: string;
    tender_id: string;
    alert_type?: string;
  }[] = [];
  const logAttempt = await supabase
    .from("alert_log")
    .select("user_id, saved_search_id, tender_id, alert_type");
  if (logAttempt.error) {
    alertTypeSupported = false;
    const legacy = await supabase
      .from("alert_log")
      .select("user_id, saved_search_id, tender_id");
    if (legacy.error) throw legacy.error;
    logged = (legacy.data ?? []) as typeof logged;
    console.log(
      "[alerts] alert_log has no alert_type column (migration 0002 not applied) — dedupe is closing-only for this run.",
    );
  } else {
    logged = (logAttempt.data ?? []) as typeof logged;
  }
  const seen = new Set(
    logged.map(
      (r) =>
        `${r.user_id}|${r.saved_search_id}|${r.tender_id}|${r.alert_type ?? "closing"}`,
    ),
  );

  const now = new Date();
  const searchesByUser = new Map<string, SearchRow[]>();
  for (const s of allSearches) {
    const list = searchesByUser.get(s.user_id) ?? [];
    list.push(s);
    searchesByUser.set(s.user_id, list);
  }

  // Per-member mail, deduped against alert_log per alert type.
  const memberMail = new Map<string, MemberMail>();
  for (const member of members) {
    const memberSearches = searchesByUser.get(member.id) ?? [];
    const mail: MemberMail = { closing: [], newMatches: [], amendments: [] };
    for (const search of memberSearches) {
      for (const tender of TENDERS) {
        if (matchesClosing(tender, search, now)) {
          if (seen.has(`${member.id}|${search.id}|${tender.id}|closing`))
            continue;
          mail.closing.push({ search, tender });
        }
      }
      if (snapshotAvailable && search.alert_new_matches !== false) {
        for (const tender of diff.added) {
          if (!matchesNew(tender, search, now)) continue;
          if (seen.has(`${member.id}|${search.id}|${tender.id}|new_match`))
            continue;
          mail.newMatches.push({ search, tender });
        }
      }
      if (snapshotAvailable && search.alert_amendments !== false) {
        for (const amendment of diff.amended) {
          if (!matchesAmendment(amendment, search, now)) continue;
          if (
            seen.has(
              `${member.id}|${search.id}|${amendment.tender.id}|amendment`,
            )
          )
            continue;
          mail.amendments.push({ search, amendment });
        }
      }
    }
    if (
      mail.closing.length > 0 ||
      mail.newMatches.length > 0 ||
      mail.amendments.length > 0
    ) {
      memberMail.set(member.id, mail);
    }
  }

  // Resend cap: founding first, then free by oldest signup.
  const ordered = members
    .filter((m) => memberMail.has(m.id))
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
    const mail = memberMail.get(member.id)!;
    const unsub = ALERT_JOB_SECRET
      ? unsubscribeUrl(SITE_URL, member.id, ALERT_JOB_SECRET)
      : `${SITE_URL}/account`;
    const { subject, html } = buildEmail(member, mail, unsub);
    if (dryRun) {
      console.log(
        `[alerts] DRY RUN — would send to ${member.email} (${member.plan}): "${subject}" — new: ${mail.newMatches.map((m) => m.tender.id).join(", ") || "—"}, moved: ${mail.amendments.map((m) => m.amendment.tender.id).join(", ") || "—"}, closing: ${mail.closing.map((m) => m.tender.id).join(", ") || "—"}`,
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
      // Record the dedupe rows only after a successful send, one row
      // per alert type — a new-match alert must not block the later
      // closing alert for the same tender.
      const rows: {
        user_id: string;
        saved_search_id: string;
        tender_id: string;
        alert_type: AlertType;
      }[] = [
        ...mail.closing.map((m) => ({
          user_id: member.id,
          saved_search_id: m.search.id,
          tender_id: m.tender.id,
          alert_type: "closing" as AlertType,
        })),
        ...mail.newMatches.map((m) => ({
          user_id: member.id,
          saved_search_id: m.search.id,
          tender_id: m.tender.id,
          alert_type: "new_match" as AlertType,
        })),
        ...mail.amendments.map((m) => ({
          user_id: member.id,
          saved_search_id: m.search.id,
          tender_id: m.amendment.tender.id,
          alert_type: "amendment" as AlertType,
        })),
      ];
      const { error: insertError } = alertTypeSupported
        ? await supabase.from("alert_log").upsert(rows, {
            onConflict: "user_id,saved_search_id,tender_id,alert_type",
            ignoreDuplicates: true,
          })
        : // Pre-migration: no alert_type column, and the only rows that
          // can exist here are closing alerts (the new kinds can't fire
          // without a snapshot), so the old three-column key is exact.
          await supabase
            .from("alert_log")
            .upsert(
              rows.map(({ alert_type: _t, ...rest }) => rest),
              {
                onConflict: "user_id,saved_search_id,tender_id",
                ignoreDuplicates: true,
              },
            );
      if (insertError) {
        console.error(
          `[alerts] sent to ${member.email} but alert_log write failed — may re-alert tomorrow:`,
          insertError.message,
        );
      }
      sent += 1;
      console.log(`[alerts] sent to ${member.email}: "${subject}"`);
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

  // A live run records the board as it is now, so tomorrow's diff is
  // fresh. A dry run never does this (see the header comment).
  if (!dryRun && snapshotAvailable) {
    const rows = snapshotDbRowsFor(TENDERS);
    const { error: upsertError } = await supabase
      .from("board_snapshots")
      .upsert(rows, { onConflict: "tender_id" });
    if (upsertError) {
      console.error(
        "[alerts] snapshot update failed — tomorrow's diff may repeat today's new/amended items:",
        upsertError.message,
      );
    } else {
      const currentIds = new Set(TENDERS.map((t) => t.id));
      const stale = snapshot
        .filter((r) => !currentIds.has(r.tender_id))
        .map((r) => r.tender_id);
      if (stale.length > 0) {
        const { error: deleteError } = await supabase
          .from("board_snapshots")
          .delete()
          .in("tender_id", stale);
        if (deleteError) {
          console.error(
            "[alerts] snapshot cleanup failed:",
            deleteError.message,
          );
        }
      }
      console.log(
        `[alerts] snapshot updated: ${rows.length} board item(s) recorded, ${stale.length} removed.`,
      );
    }
  }

  const totals = [...memberMail.values()].reduce(
    (acc, m) => ({
      closing: acc.closing + m.closing.length,
      newMatches: acc.newMatches + m.newMatches.length,
      amendments: acc.amendments + m.amendments.length,
    }),
    { closing: 0, newMatches: 0, amendments: 0 },
  );
  console.log(
    `[alerts] done: ${members.length} member(s) with alerts on, ${allSearches.length} active search(es), ${totals.newMatches} new match(es), ${totals.amendments} amendment match(es), ${totals.closing} closing match(es), ${sent} email(s) sent, ${failed} failed, ${skipped.length} skipped by cap${dryRun ? " (dry run — nothing sent, nothing logged, snapshot untouched)" : ""}.`,
  );
}

main().catch((err) => {
  console.error("[alerts] unexpected error:", err);
  process.exit(1);
});
