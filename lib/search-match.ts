// Shared search-matching for the member dashboard (and the calendar).
// Same rule as the closing-alerts job (scripts/send-closing-alerts.ts):
// a tender matches a search when its trade and region match — leave
// either blank to match everything. Long-window items are advance
// notices, not closing tenders, so they never match. Only future
// closings count.
import { TENDERS, type Tender } from "./tenders";
import type { SavedSearch } from "./members";

export type BoardGroup = { search: SavedSearch; tenders: Tender[] };

export function searchMatchesTender(
  tender: Tender,
  search: Pick<SavedSearch, "trades" | "regions">,
  now: Date,
): boolean {
  if (tender.type !== "tender") return false;
  const closes = new Date(tender.closesISO);
  if (Number.isNaN(closes.getTime())) return false;
  if (closes.getTime() <= now.getTime()) return false;
  if (
    search.trades.length > 0 &&
    !tender.trades.some((t) => search.trades.includes(t))
  ) {
    return false;
  }
  if (
    search.regions.length > 0 &&
    !search.regions.includes(tender.region)
  ) {
    return false;
  }
  return true;
}

function matchesWithinWindow(
  tender: Tender,
  search: SavedSearch,
  now: Date,
): boolean {
  if (!searchMatchesTender(tender, search, now)) return false;
  const closes = new Date(tender.closesISO).getTime();
  return closes <= now.getTime() + search.alert_days * 24 * 60 * 60 * 1000;
}

function sortByClosing(tenders: Tender[]): Tender[] {
  return [...tenders].sort((a, b) =>
    a.closesISO.localeCompare(b.closesISO),
  );
}

/** Every saved search with its matching tenders, soonest closing first. */
export function boardGroupsFor(
  searches: SavedSearch[],
  now: Date,
): BoardGroup[] {
  return searches.map((search) => ({
    search,
    tenders: sortByClosing(
      TENDERS.filter((t) => searchMatchesTender(t, search, now)),
    ),
  }));
}

/** Alert-enabled searches with matches inside their alert window. */
export function closingSoonGroupsFor(
  searches: SavedSearch[],
  now: Date,
): BoardGroup[] {
  return searches
    .filter((s) => s.alert_enabled)
    .map((search) => ({
      search,
      tenders: sortByClosing(
        TENDERS.filter((t) => matchesWithinWindow(t, search, now)),
      ),
    }))
    .filter((g) => g.tenders.length > 0);
}
