// Awards intel — "Who won". Every award here was verified against its
// official source page on 2026-12-05. Amounts are shown ONLY where the
// official source states one; where it doesn't, amount is undefined and
// the card says so plainly — never invent an amount.
//
// Sources:
//  - DCC "Recently Awarded Contracts" — a daily PDF from Defence
//    Construction Canada listing contract number, description, location,
//    award date, award amount and contractor. It is a rolling list, so
//    each DCC award carries a sourceNote with the list date it appeared
//    in; the award date and amount are as published in that list.
//  - CanadaBuys award notices / contract history — stable pages that
//    name the winner and award date but (on the pages checked) do NOT
//    state a contract amount.

export interface Award {
  id: string;
  title: string;
  buyer: string;
  location: string;
  region: string;
  trades: string[];
  winner: string;
  /** Display amount, e.g. "$5,896,700". Undefined when the official source states none. */
  amount?: string;
  awardDateISO: string; // YYYY-MM-DD
  awardDateLabel: string; // e.g. "Nov 18, 2026"
  description: string;
  sourceUrl: string;
  sourceLabel: string;
  sourceNote?: string;
}

const DCC_PDF =
  "https://dccmft.dcc-cdc.gc.ca/?u=contracts_public&p=public&path=/Recently_Awarded_Contracts.pdf";

export const AWARDS: Award[] = [
  {
    id: "accommodations-cfb-kingston",
    title: "Construction New Accommodations Buildings, CFB Kingston",
    buyer: "Defence Construction Canada",
    location: "Kingston, Ontario",
    region: "Kingston",
    trades: ["General Construction"],
    winner: "Pomerleau Inc. (Ottawa, ON)",
    amount: "$2,116,927",
    awardDateISO: "2026-12-02",
    awardDateLabel: "Dec 2, 2026",
    description:
      "New accommodations buildings at CFB Kingston. The most recent Ontario award on DCC's list — a full building project, not a call-up.",
    sourceUrl: DCC_PDF,
    sourceLabel: "DCC Recently Awarded Contracts",
    sourceNote:
      "Appeared in DCC's daily list on Dec 4, 2026. The list updates daily, so this entry scrolls off over time; the award date and amount above are as published.",
  },
  {
    id: "synthetic-turf-kingston",
    title: "Design-Build New Synthetic Turf Sports Fields",
    buyer: "Defence Construction Canada",
    location: "Kingston, Ontario",
    region: "Kingston",
    trades: ["General Construction"],
    winner: "1872087 Ontario Inc. o/a JSCM Co (Ashton, ON)",
    amount: "$4,925,000",
    awardDateISO: "2026-11-25",
    awardDateLabel: "Nov 25, 2026",
    description:
      "Design-build for new synthetic turf sports fields — the largest single Ontario award on the December list.",
    sourceUrl: DCC_PDF,
    sourceLabel: "DCC Recently Awarded Contracts",
    sourceNote:
      "Appeared in DCC's daily list on Dec 4, 2026. The list updates daily, so this entry scrolls off over time; the award date and amount above are as published.",
  },
  {
    id: "exterior-retrofit-ottawa",
    title: "CFHA Exterior Retrofit II Row 6 RHUs",
    buyer: "Defence Construction Canada",
    location: "Ottawa, Ontario",
    region: "Ottawa",
    trades: ["General Construction"],
    winner: "6739741 Canada Inc o/a Gestion DMJ (Chelsea, QC)",
    amount: "$1,271,998",
    awardDateISO: "2026-11-30",
    awardDateLabel: "Nov 30, 2026",
    description:
      "Exterior retrofit of residential housing units on the base — envelope work, the kind of job local GCs bid on through DCC/MERX.",
    sourceUrl: DCC_PDF,
    sourceLabel: "DCC Recently Awarded Contracts",
    sourceNote:
      "Appeared in DCC's daily list on Dec 4, 2026. The list updates daily, so this entry scrolls off over time; the award date and amount above are as published.",
  },
  {
    id: "condensate-lines-trenton",
    title: "Repair Condensate Lines",
    buyer: "Defence Construction Canada",
    location: "Trenton, Ontario",
    region: "Eastern Ontario",
    trades: ["HVAC", "Plumbing"],
    winner: "Joint venture: 1000 Islands Mechanical & Two Row Consulting (Gananoque, ON)",
    amount: "$747,000",
    awardDateISO: "2026-11-20",
    awardDateLabel: "Nov 20, 2026",
    description:
      "Condensate line repairs at CFB Trenton — mechanical work, won by a two-firm joint venture out of Gananoque.",
    sourceUrl: DCC_PDF,
    sourceLabel: "DCC Recently Awarded Contracts",
    sourceNote:
      "Appeared in DCC's daily list on Dec 4, 2026. The list updates daily, so this entry scrolls off over time; the award date and amount above are as published.",
  },
  {
    id: "r13-elevator-kingston",
    title: "R13 Elevator Replacement, Barrier Free Entrance & Life Safety Upgrades",
    buyer: "Defence Construction Canada",
    location: "Kingston, Ontario",
    region: "Kingston",
    trades: ["General Construction", "Electrical"],
    winner: "Strong Bros General Contracting Ltd (Belleville, ON)",
    amount: "$5,896,700",
    awardDateISO: "2026-11-18",
    awardDateLabel: "Nov 18, 2026",
    description:
      "Elevator replacement plus barrier-free entrance and life-safety upgrades — the biggest Ontario award on the November list, won by a Belleville GC.",
    sourceUrl: DCC_PDF,
    sourceLabel: "DCC Recently Awarded Contracts",
    sourceNote:
      "Appeared in DCC's daily list on Dec 4, 2026. The list updates daily, so this entry scrolls off over time; the award date and amount above are as published.",
  },
  {
    id: "heating-upgrades-kingston",
    title: "HR26 Heating Upgrades",
    buyer: "Defence Construction Canada",
    location: "Kingston, Ontario",
    region: "Kingston",
    trades: ["HVAC"],
    winner: "Frecon Construction (Russell, ON)",
    amount: "$2,583,000",
    awardDateISO: "2026-11-12",
    awardDateLabel: "Nov 12, 2026",
    description:
      "Heating upgrades at CFB Kingston — won by Frecon Construction, a Russell firm. HVAC work on a federal base, awarded in the open.",
    sourceUrl: DCC_PDF,
    sourceLabel: "DCC Recently Awarded Contracts",
    sourceNote:
      "Appeared in DCC's daily list on Dec 4, 2026. The list updates daily, so this entry scrolls off over time; the award date and amount above are as published.",
  },
  {
    id: "arc-flash-kingston",
    title: "Fort Frontenac Arc Flash Study Repairs",
    buyer: "Defence Construction Canada",
    location: "Kingston, Ontario",
    region: "Kingston",
    trades: ["Electrical"],
    winner: "Emmons & Mitchell Construction 2000 Ltd. (Kingston, ON)",
    amount: "$777,000",
    awardDateISO: "2026-11-10",
    awardDateLabel: "Nov 10, 2026",
    description:
      "Electrical repairs following an arc-flash study at Fort Frontenac — a Kingston contractor winning work on its home base.",
    sourceUrl: DCC_PDF,
    sourceLabel: "DCC Recently Awarded Contracts",
    sourceNote:
      "Appeared in DCC's daily list on Dec 4, 2026. The list updates daily, so this entry scrolls off over time; the award date and amount above are as published.",
  },
  {
    id: "handrails-borden",
    title: "Replace interior handrails at various RHUs",
    buyer: "Defence Construction Canada",
    location: "Borden, Ontario",
    region: "Central Ontario",
    trades: ["General Construction"],
    winner: "Living Stone Build Ltd (North York, ON)",
    amount: "$440,000",
    awardDateISO: "2026-11-10",
    awardDateLabel: "Nov 10, 2026",
    description:
      "Interior handrail replacement across residential housing units at CFB Borden — smaller scope, but exactly the repeatable base work a mid-size GC can chase.",
    sourceUrl: DCC_PDF,
    sourceLabel: "DCC Recently Awarded Contracts",
    sourceNote:
      "Appeared in DCC's daily list on Dec 4, 2026. The list updates daily, so this entry scrolls off over time; the award date and amount above are as published.",
  },
  {
    id: "steps-sidewalk-trenton",
    title: "Steps, Railing & Sidewalk Replacements",
    buyer: "Defence Construction Canada",
    location: "Trenton, Ontario",
    region: "Eastern Ontario",
    trades: ["Civil & Roads"],
    winner: "1809792 Ontario Inc o/a Veenstra Contracting (Belleville, ON)",
    amount: "$109,700",
    awardDateISO: "2026-11-09",
    awardDateLabel: "Nov 9, 2026",
    description:
      "Steps, railings and sidewalks at CFB Trenton — small civil work, awarded to a Belleville contractor.",
    sourceUrl: DCC_PDF,
    sourceLabel: "DCC Recently Awarded Contracts",
    sourceNote:
      "Appeared in DCC's daily list on Dec 4, 2026. The list updates daily, so this entry scrolls off over time; the award date and amount above are as published.",
  },
  {
    id: "rideau-elevator-ottawa",
    title: "Rideau Committee Room — Elevator Modernization",
    buyer: "Public Services and Procurement Canada",
    location: "Ottawa, Ontario",
    region: "Ottawa",
    trades: ["General Construction", "Electrical"],
    winner: "C&L Construction Ottawa Limited",
    awardDateISO: "2026-10-07",
    awardDateLabel: "Oct 7, 2026",
    description:
      "Elevator modernization in the Rideau Committee Room on Parliament Hill. The CanadaBuys award notice names the winner and the award date; it does not state a contract amount.",
    sourceUrl:
      "https://canadabuys.canada.ca/en/tender-opportunities/award-notice/cw2471929",
    sourceLabel: "CanadaBuys award notice",
  },
  {
    id: "urgent-civil-work-csc",
    title: "Urgent Civil Work — water, sewer & asphalt standing offers",
    buyer: "Correctional Service Canada",
    location: "Ontario Region (Kingston, GTA, Kitchener, Gravenhurst)",
    region: "Ontario-wide",
    trades: ["Civil & Roads", "Plumbing"],
    winner:
      "Five firms: Injaz Construction, R.W. Tomlinson, Morven Construction, Dig'N Dirt, Hybrid Construction Group",
    awardDateISO: "2026-08-11",
    awardDateLabel: "Aug 11, 2026",
    description:
      "Standing offers for emergency water-line breaks, sewage-line breaks and asphalt reinstatement — 3-hour response, 24/7, five years (to Jul 2031). Five firms share the work across three service areas. The award notice does not state a contract amount.",
    sourceUrl:
      "https://canadabuys.canada.ca/en/tender-opportunities/award-notice/cb-446-1539468",
    sourceLabel: "CanadaBuys award notice",
  },
  {
    id: "nhq-plaza-roofs-ottawa",
    title: "NHQ Plaza Roofs Replacement",
    buyer: "National Research Council Canada",
    location: "Ottawa, Ontario",
    region: "Ottawa",
    trades: ["Roofing"],
    winner: "Brawn Construction Ltd",
    awardDateISO: "2026-04-30",
    awardDateLabel: "Apr 30, 2026",
    description:
      "Plaza roofs replacement at NRC headquarters in Ottawa. The CanadaBuys contract history names the winner and the award date; it does not state a contract amount.",
    sourceUrl:
      "https://canadabuys.canada.ca/en/tender-opportunities/contract-history/cw2445907-009",
    sourceLabel: "CanadaBuys contract history",
  },
];

/** Newest award first. */
export const AWARDS_BY_DATE: Award[] = [...AWARDS].sort((a, b) =>
  b.awardDateISO.localeCompare(a.awardDateISO),
);

export const AWARD_TRADES: string[] = [
  ...new Set(AWARDS.flatMap((a) => a.trades)),
].sort();

/** Total value of the awards that state an amount (for the page header). */
export const AWARDS_TOTAL_STATED = AWARDS.reduce((sum, a) => {
  if (!a.amount) return sum;
  return sum + Number(a.amount.replace(/[^0-9.]/g, ""));
}, 0);
