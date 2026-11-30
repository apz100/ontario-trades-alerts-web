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

// ---------------------------------------------------------------------------
// Board -> Kit (the reverse direction, for the "try your board" preview on
// /join). The preview picks use BOARD vocabulary; the signup form uses KIT
// tags, so the picks are translated when they carry over to /signup.
//
// Same honesty rule as the Kit -> board direction: exact matches only.
// A board trade with no Kit equivalent (Civil & Roads, Landscaping, Other
// Services, Roofing) maps to null — the signup form says so plainly and
// asks the visitor to pick the closest trade, instead of guessing one
// into a tag. A board region maps only when a Kit city has the identical
// name ("Ontario-wide" -> the "All Ontario" tag); Halton, Eastern Ontario,
// St. Thomas and the other area names have no Kit city and map to null.
// "Other" is never used as a catch-all here: the Kit "Other" tag means
// "no trade filter", so silently tagging a roofer "Other" would drop their
// trade from the saved search the account prefills from Kit tags.
export const BOARD_TRADE_TO_KIT_TRADE_LABEL: Record<string, string | null> = {
  Electrical: "Electrician",
  Plumbing: "Plumber",
  HVAC: "HVAC",
  "General Construction": "General Contractor",
  "Civil & Roads": null,
  Landscaping: null,
  "Other Services": null,
  Roofing: null,
};

export function boardTradeToKitTradeLabel(boardTrade: string): string | null {
  return BOARD_TRADE_TO_KIT_TRADE_LABEL[boardTrade] ?? null;
}

export function boardRegionToKitRegionLabel(
  boardRegion: string,
): string | null {
  // Board "Ontario-wide" is the Kit "All Ontario" tag.
  if (boardRegion === "Ontario-wide") return ALL_ONTARIO_OPTION.label;
  for (const group of REGION_GROUPS) {
    if (group.options.some((o) => o.label === boardRegion)) return boardRegion;
  }
  return null;
}

// Board label -> the Kit tag id the signup form checks, or null when there
// is no exact match. Used by SignupForm for the preview carry-over.
export function boardTradeToKitTagId(boardTrade: string): string | null {
  const label = boardTradeToKitTradeLabel(boardTrade);
  if (!label) return null;
  return TRADE_OPTIONS.find((t) => t.label === label)?.id ?? null;
}

export function boardRegionToKitTagId(boardRegion: string): string | null {
  const label = boardRegionToKitRegionLabel(boardRegion);
  if (!label) return null;
  if (label === ALL_ONTARIO_OPTION.label) return ALL_ONTARIO_OPTION.id;
  for (const group of REGION_GROUPS) {
    const option = group.options.find((o) => o.label === label);
    if (option) return option.id;
  }
  return null;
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
