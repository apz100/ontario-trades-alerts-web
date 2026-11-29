export type Topic = {
  slug: string;
  title: string;
  description: string;
  file: string;
  /** Live Kit post this page was migrated from. */
  kitUrl: string;
};

export const TOPICS: Topic[] = [
  {
    slug: "hvac-tenders-ottawa",
    title: "HVAC Tenders in Ottawa",
    description: "Live HVAC and mechanical opportunities in Ottawa, verified against the official sources.",
    file: "hvac-tenders-ottawa.md",
    kitUrl:
      "https://ontario-trades-alerts.kit.com/posts/hvac-tenders-in-ottawa-closing-soon-week-of-nov-23-2026-ontario-trades-alerts",
  },
  {
    slug: "plumbing-tenders-ontario",
    title: "Plumbing Tenders in Ontario",
    description: "Open plumbing and water work across Ontario — school-board mechanical bundles, water-treatment valves, and drain replacement.",
    file: "plumbing-tenders-ontario.md",
    kitUrl:
      "https://ontario-trades-alerts.kit.com/posts/plumbing-tenders-in-ontario-open-now-week-of-nov-23-2026-ontario-trades-alerts",
  },
  {
    slug: "construction-tenders-mississauga",
    title: "Construction Tenders in Mississauga",
    description: "City of Mississauga and Peel Region work — interior upgrades, police HQ renovations, and the Iceland washroom build.",
    file: "construction-tenders-mississauga.md",
    kitUrl:
      "https://ontario-trades-alerts.kit.com/posts/construction-tenders-in-mississauga-open-now-week-of-nov-23-2026-ontario-trades-alerts",
  },
  {
    slug: "sewer-watermain-tenders-ontario",
    title: "Sewer & Watermain Tenders in Ontario",
    description: "Water and underground work — sewer separation, pumping stations, treatment-plant valves, and drain replacement.",
    file: "sewer-watermain-tenders-ontario.md",
    kitUrl:
      "https://ontario-trades-alerts.kit.com/posts/sewer-watermain-tenders-in-ontario-week-of-nov-23-2026-ontario-trades-alerts",
  },
  {
    slug: "grants-incentives-ontario-contractors",
    title: "Grants & Incentives for Ontario Contractors",
    description: "Money most shops never claim — apprentice incentives, the Ontario Job Grant, the federal tax credit, and the new $5,000 Starter Company Plus grant.",
    file: "grants-incentives-ontario-contractors.md",
    kitUrl:
      "https://ontario-trades-alerts.kit.com/posts/grants-incentives-for-ontario-contractors-and-their-apprentices-ontario-trades-alerts",
  },
  {
    slug: "school-board-tenders-ontario",
    title: "School Board Tenders in Ontario",
    description: "School boards buy like clockwork — interior renovations and mechanical services.",
    file: "school-board-tenders-ontario.md",
    kitUrl:
      "https://ontario-trades-alerts.kit.com/posts/school-board-tenders-in-ontario-open-now-week-of-nov-23-2026-ontario-trades-alerts",
  },
  {
    slug: "defence-construction-ontario",
    title: "Defence Construction Work in Ontario",
    description: "DCC work — John Foote Armoury ~$110M, Kingston facilities ~$90M, Borden $168M, and the source lists.",
    file: "defence-construction-ontario.md",
    kitUrl:
      "https://ontario-trades-alerts.kit.com/posts/defence-construction-work-in-ontario-source-lists-what-s-coming-ontario-trades-alerts",
  },
  {
    slug: "energy-rebates-ontario-businesses",
    title: "Energy Rebates for Ontario Businesses",
    description: "Save on Energy and Enbridge rebates your commercial customers can use — including the new Custom Retrofit up to 75% and one that pays HVAC contractors directly.",
    file: "energy-rebates-ontario-businesses.md",
    kitUrl:
      "https://ontario-trades-alerts.kit.com/posts/energy-rebates-your-commercial-customers-can-use-and-one-that-pays-hvac-contractors-directly-ontario-trades-alerts",
  },
  {
    slug: "bridge-road-civil-tenders-ontario",
    title: "Bridge, Road & Civil Tenders in Ontario",
    description: "Bridge rehab, road construction, and dam replacement across the province.",
    file: "bridge-road-civil-tenders-ontario.md",
    kitUrl:
      "https://ontario-trades-alerts.kit.com/posts/bridge-road-civil-tenders-in-ontario-week-of-nov-23-2026-ontario-trades-alerts",
  },
  {
    slug: "snow-ice-winter-contracts-ontario",
    title: "Snow, Ice & Winter-Service Contracts in Ontario",
    description: "Winter work books up early — no open snow or ice contracts in Issue #3; new ones land here in season.",
    file: "snow-ice-winter-contracts-ontario.md",
    kitUrl:
      "https://ontario-trades-alerts.kit.com/posts/snow-ice-winter-service-contracts-in-ontario-week-of-nov-23-2026-ontario-trades-alerts",
  },
  {
    slug: "roofing-tenders-prequalifications-ontario",
    title: "Roofing Tenders & Pre-Qualifications in Ontario",
    description: "Roof replacements and pre-qualifications — three still-open pre-qualifications (Halton, UCDSB, LDCSB) carried over from Issue #2; new ones land here when they post.",
    file: "roofing-tenders-prequalifications-ontario.md",
    kitUrl:
      "https://ontario-trades-alerts.kit.com/posts/roofing-tenders-pre-qualifications-in-ontario-open-now-week-of-nov-23-2026-ontario-trades-alerts",
  },
];
