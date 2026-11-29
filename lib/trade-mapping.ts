// Kit tag -> board trade/region mapping (design §1).
//
// Kit and the board use two different trade vocabularies:
// - Kit signup tags: Electrician, Plumber, HVAC, Carpenter, Welder,
//   General Contractor, Other.
// - Board `trades` values (lib/tenders.ts): General Construction, HVAC,
//   Electrical, Plumbing, Civil & Roads, Landscaping, Other Services,
//   Roofing.
// Saved searches use the BOARD vocabulary (that's what filters tenders).
// The trade mapping below is the design's mapping, line for line — do not
// guess a different one. Flag it with Adam if any line looks wrong.
//
// Regions: Kit tags are city-level; board regions are area-level. The
// design's rule is exact-name matching only — a Kit city maps to a board
// region only when the names are identical; otherwise the member picks
// regions on /account. Cities with no exact board region (Cornwall,
// Brockville, Belleville, Markham, Richmond Hill, Burlington, Oakville,
// Milton, St. Catharines, Niagara Falls, Barrie, Kitchener-Waterloo,
// Windsor, North Bay, Thunder Bay, and the rest) are dropped from the
// prefill, not guessed into a region. "All Ontario" means no region
// filter at all.

import {
  ALL_ONTARIO_OPTION,
  REGION_GROUPS,
  TRADE_OPTIONS,
} from "@/lib/signup-form";
import { REGION_OPTIONS, TRADE_OPTIONS as BOARD_TRADES } from "@/lib/tenders";

// Design §1, verbatim. `null` = no trade filter (the "Other" tag).
export const KIT_TRADE_TO_BOARD_TRADE: Record<string, string | null> = {
  Electrician: "Electrical",
  Plumber: "Plumbing",
  HVAC: "HVAC",
  Carpenter: "General Construction",
  Welder: "General Construction",
  "General Contractor": "General Construction",
  Other: null,
};

// Board region names, for the exact-name rule.
const BOARD_REGIONS = new Set<string>(REGION_OPTIONS);
const BOARD_TRADE_SET = new Set<string>(BOARD_TRADES);

export function kitTradeLabelToBoardTrade(label: string): string | null {
  if (label in KIT_TRADE_TO_BOARD_TRADE) {
    return KIT_TRADE_TO_BOARD_TRADE[label];
  }
  // Unknown Kit trade tag — no filter rather than a wrong one.
  return null;
}

export function kitRegionLabelToBoardRegion(label: string): string | null {
  if (label === ALL_ONTARIO_OPTION.label) return null; // no region filter
  return BOARD_REGIONS.has(label) ? label : null;
}

export type PrefilledSearch = {
  trades: string[];
  regions: string[];
};

/**
 * Turn Kit tag labels (trade + region tags, as returned by the Kit API)
 * into a saved search in board vocabulary. Empty trades = all trades;
 * empty regions = all regions. Unknown labels are dropped, never guessed.
 */
export function mapKitTagLabelsToSearch(tagLabels: string[]): PrefilledSearch {
  const trades = new Set<string>();
  const regions = new Set<string>();
  let allOntario = false;

  for (const label of tagLabels) {
    if (label === ALL_ONTARIO_OPTION.label) {
      allOntario = true;
      continue;
    }
    const trade = kitTradeLabelToBoardTrade(label);
    if (trade && BOARD_TRADE_SET.has(trade)) trades.add(trade);
    const region = kitRegionLabelToBoardRegion(label);
    if (region) regions.add(region);
  }

  // "All Ontario" overrides any region tags the member also picked.
  return {
    trades: [...trades].sort(),
    regions: allOntario ? [] : [...regions].sort(),
  };
}

// The tag IDs the signup form collects, for validating /api/signup input
// (a tag id not on this list is rejected, never passed to Kit).
export const KNOWN_KIT_TAG_IDS: ReadonlySet<string> = new Set([
  ...TRADE_OPTIONS.map((t) => t.id),
  ...REGION_GROUPS.flatMap((g) => g.options.map((o) => o.id)),
  ALL_ONTARIO_OPTION.id,
  // The consent tag (26184419) is validated separately — it is required,
  // not a preference.
]);

export const KIT_CONSENT_TAG_ID = "26184419";
