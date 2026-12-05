// Verify the board snapshot/diff mechanism (Phase 2) against the real
// lib/tenders.ts — no Supabase needed. Run with:
//   npx tsx scripts/verify-board-diff.ts
//
// Checks:
// 1. Empty snapshot → every board item is "new" (why the seed step
//    matters before the first live run).
// 2. A snapshot taken before the Dec 4 re-verification (Heydon Park
//    closing Dec 9, South Edgeware Dec 10) flags exactly those two as
//    AMENDED, with the old labels, and nothing else.
// 3. A snapshot identical to the current board → empty diff.
// 4. A snapshot with a stale id → that id is REMOVED, nothing else.
import { TENDERS } from "../lib/tenders";
import { diffBoard, snapshotRowsFor, type SnapshotRow } from "../lib/board-diff";

function assert(cond: boolean, msg: string): void {
  if (!cond) {
    console.error(`FAIL: ${msg}`);
    process.exit(1);
  }
  console.log(`ok: ${msg}`);
}

const current = snapshotRowsFor(TENDERS);
console.log(`board: ${TENDERS.length} items`);

// 1. Empty snapshot → all new.
const empty = diffBoard(TENDERS, []);
assert(
  empty.added.length === TENDERS.length &&
    empty.amended.length === 0 &&
    empty.removed.length === 0,
  `empty snapshot → ${TENDERS.length} new, 0 amended, 0 removed`,
);

// 2. Pre-Dec-4 snapshot: Heydon Park Dec 9, Edgeware Dec 10.
const beforeDec4: SnapshotRow[] = current.map((r) => {
  if (r.tender_id === "heydon-park-renos") {
    return {
      ...r,
      closesISO: "2026-12-09T14:00:00-05:00",
      closesLabel: "Wed Dec 9, 2026 — 2:00 p.m. EST",
    };
  }
  if (r.tender_id === "edgeware-road") {
    return {
      ...r,
      closesISO: "2026-12-10T14:00:59-05:00",
      closesLabel: "Thu Dec 10, 2026 — 2:00:59 p.m. EST",
    };
  }
  return r;
});
const dec4 = diffBoard(TENDERS, beforeDec4);
assert(dec4.added.length === 0, "pre-Dec-4 snapshot → 0 new");
assert(dec4.amended.length === 2, "pre-Dec-4 snapshot → exactly 2 amended");
const amendedIds = new Set(dec4.amended.map((a) => a.tender.id));
assert(
  amendedIds.has("heydon-park-renos") && amendedIds.has("edgeware-road"),
  "amended are Heydon Park + South Edgeware",
);
const heydon = dec4.amended.find((a) => a.tender.id === "heydon-park-renos")!;
assert(
  heydon.previousClosesLabel === "Wed Dec 9, 2026 — 2:00 p.m. EST" &&
    heydon.tender.closesLabel === "Wed Dec 16, 2026 — 2:00 p.m. EST",
  "Heydon Park: Dec 9 → Dec 16",
);
const edgeware = dec4.amended.find((a) => a.tender.id === "edgeware-road")!;
assert(
  edgeware.previousClosesLabel === "Thu Dec 10, 2026 — 2:00:59 p.m. EST" &&
    edgeware.tender.closesLabel === "Wed Dec 16, 2026 — 2:00:59 p.m. EST",
  "South Edgeware: Dec 10 → Dec 16",
);
assert(dec4.removed.length === 0, "pre-Dec-4 snapshot → 0 removed");

// 3. Identical snapshot → empty diff.
const same = diffBoard(TENDERS, current);
assert(
  same.added.length === 0 &&
    same.amended.length === 0 &&
    same.removed.length === 0,
  "identical snapshot → empty diff",
);

// 4. Stale id → removed.
const stale: SnapshotRow[] = [
  ...current,
  {
    tender_id: "withdrawn-tender",
    title: "Withdrawn tender",
    closesISO: "2026-12-20T14:00:00-05:00",
    closesLabel: "Sun Dec 20, 2026",
  },
];
const withStale = diffBoard(TENDERS, stale);
assert(
  withStale.removed.length === 1 &&
    withStale.removed[0].tender_id === "withdrawn-tender",
  "stale id → 1 removed",
);
assert(
  withStale.added.length === 0 && withStale.amended.length === 0,
  "stale snapshot → nothing else flagged",
);

console.log("All board-diff checks passed.");
