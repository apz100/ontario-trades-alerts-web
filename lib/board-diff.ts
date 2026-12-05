// Board snapshot / diff — the mechanism behind new-tender and amendment
// alerts (Phase 2). Pure functions: the alert job loads the snapshot from
// Supabase (board_snapshots table, migration 0002) and diffs it against
// the current lib/tenders.ts. No Supabase access here, so this is unit
// testable — see scripts/verify-board-diff.ts.
//
// A tender is NEW when its id is in the board but not in the snapshot.
// A tender is AMENDED when its id is in both but the closing date (or its
// label) changed — e.g. Heydon Park and South Edgeware, whose closings
// moved to Dec 16, 2026 by addendum. A tender in the snapshot but no
// longer on the board is REMOVED (closed, withdrawn, or superseded) —
// reported for the log, never alerted.
import type { Tender } from "./tenders";

export type SnapshotRow = {
  tender_id: string;
  title: string;
  closesISO: string;
  closesLabel: string;
};

export type Amendment = {
  tender: Tender;
  previousClosesISO: string;
  previousClosesLabel: string;
};

export type BoardDiff = {
  added: Tender[];
  amended: Amendment[];
  removed: SnapshotRow[];
};

export function diffBoard(
  current: Tender[],
  snapshot: SnapshotRow[],
): BoardDiff {
  const snap = new Map(snapshot.map((r) => [r.tender_id, r]));
  const currentIds = new Set(current.map((t) => t.id));

  const added: Tender[] = [];
  const amended: Amendment[] = [];
  for (const tender of current) {
    const prev = snap.get(tender.id);
    if (!prev) {
      added.push(tender);
      continue;
    }
    if (
      prev.closesISO !== tender.closesISO ||
      prev.closesLabel !== tender.closesLabel
    ) {
      amended.push({
        tender,
        previousClosesISO: prev.closesISO,
        previousClosesLabel: prev.closesLabel,
      });
    }
  }

  const removed = snapshot.filter((r) => !currentIds.has(r.tender_id));
  return { added, amended, removed };
}

/** In-memory snapshot rows for the current board state (camelCase, to match Tender).
 *  NOT the DB shape — scripts/send-closing-alerts.ts maps these to the
 *  snake_case board_snapshots columns before upserting. */
export function snapshotRowsFor(current: Tender[]): SnapshotRow[] {
  return current.map((t) => ({
    tender_id: t.id,
    title: t.title,
    closesISO: t.closesISO,
    closesLabel: t.closesLabel,
  }));
}
