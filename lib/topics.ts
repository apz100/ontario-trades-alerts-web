export type Topic = {
  slug: string;
  title: string;
  description: string;
  file: string;
  /** Live Kit post this page was migrated from. */
  kitUrl: string;
  /** Substantive hub intro — what this trade's public-tender work
   * looks like, the pre-quals that matter, where the work comes from.
   * Written from the verified board data and files/source-list.md. */
  intro: string;
  /** Live tender filter (trade/region/buyer substring/keywords). When
   * none is set, the page shows the intro and the latest-issue notes
   * with no live list. */
  trades?: string[];
  regions?: string[];
  buyerIncludes?: string[];
  keywords?: string[];
  /** Live grant cards (by grant id in lib/grants.ts). */
  grantIds?: string[];
};

export const TOPICS: Topic[] = [
  {
    slug: "hvac-tenders-ottawa",
    title: "HVAC Tenders in Ottawa",
    description: "Live HVAC and mechanical opportunities in Ottawa, verified against the official sources.",
    file: "hvac-tenders-ottawa.md",
    kitUrl:
      "https://ontario-trades-alerts.kit.com/posts/hvac-tenders-in-ottawa-closing-soon-week-of-nov-23-2026-ontario-trades-alerts",
    intro: `HVAC work in the public sector comes in three shapes: school-board mechanical bundles, federal building retrofits, and long maintenance contracts for arenas and hospitals.

School boards bundle HVAC with boilers, refrigeration, chillers, gas fitting, plumbing, and sheet metal into multi-year vendor partnerships — the York Catholic board's runs 60 months. Federal work shows up on CanadaBuys: the National Research Council's steam-to-electric humidifier conversion in Ottawa, for example, is a mechanical job with an electrical component, and its amendments are tracked on the notice. And Defence Construction Canada posts advance notices for HVAC and chiller maintenance at Kingston-area bases, two years plus options — the action there is responding early, because the contracts carry a security-clearance requirement.

The pattern to watch: mechanical work rarely appears as a one-off small job. It is bundled, multi-year, and often pre-qualified — so the boards and the federal notices are where the pipeline lives.`,
    trades: ["HVAC"],
    regions: ["Ottawa"],
  },
  {
    slug: "plumbing-tenders-ontario",
    title: "Plumbing Tenders in Ontario",
    description: "Open plumbing and water work across Ontario — school-board mechanical bundles, water-treatment valves, and drain replacement.",
    file: "plumbing-tenders-ontario.md",
    kitUrl:
      "https://ontario-trades-alerts.kit.com/posts/plumbing-tenders-in-ontario-open-now-week-of-nov-23-2026-ontario-trades-alerts",
    intro: `Plumbing shows up in public work in three places: water and wastewater infrastructure, school-board mechanical bundles, and building drain replacement.

The infrastructure work is the steadiest — water-treatment plant valves in Hamilton, pumping-station upgrades in Brampton, sanitary and storm drain replacement in Kingston. The school-board bundles fold plumbing into HVAC, boilers, and sheet metal under multi-year vendor partnerships. And the federal notices cover the odd corners: underground tank waste removal, overhead door maintenance, and facilities work at National Research Council campuses.

Two things to watch: water-treatment and pumping-station jobs are usually tendered as general construction with a plumbing scope, so filtering by trade alone can miss them — the sewer & watermain hub is the other place to look. And question deadlines on these jobs are short, often a week before closing.`,
    trades: ["Plumbing"],
  },
  {
    slug: "construction-tenders-mississauga",
    title: "Construction Tenders in Mississauga",
    description: "City of Mississauga and Peel Region work — interior upgrades, police HQ renovations, and the Iceland washroom build.",
    file: "construction-tenders-mississauga.md",
    kitUrl:
      "https://ontario-trades-alerts.kit.com/posts/construction-tenders-in-mississauga-open-now-week-of-nov-23-2026-ontario-trades-alerts",
    intro: `Peel Region and the City of Mississauga buy steadily, and most of it runs through their bids&tenders portals — listings are free to view, and the detail pages show the exact closing date and time, the question deadline, and the duration.

The work this week is typical of the mix: interior unit upgrades in Mississauga, the Peel Regional Police headquarters renovation, and a new washroom building at the Iceland Cricket Grounds. Peel's jobs carry question deadlines about a week before closing, and closings move — the Glen Erin upgrade was amended from December 11 to December 15, and the Airport Road pumping station from November 30 to December 14.

One caution from our own checking: some Peel and Mississauga listings carry a document download fee, and aggregator mirrors of these portals have been caught publishing wrong closing dates. The official portal page is the source of record.`,
    trades: ["General Construction"],
    regions: ["Mississauga"],
  },
  {
    slug: "sewer-watermain-tenders-ontario",
    title: "Sewer & Watermain Tenders in Ontario",
    description: "Water and underground work — sewer separation, pumping stations, treatment-plant valves, and drain replacement.",
    file: "sewer-watermain-tenders-ontario.md",
    kitUrl:
      "https://ontario-trades-alerts.kit.com/posts/sewer-watermain-tenders-in-ontario-week-of-nov-23-2026-ontario-trades-alerts",
    intro: `Water and underground work is the steadiest municipal spending in the province: sewer separation, pumping stations, treatment-plant valves, and drain replacement. It is tendered by cities, regions, and federal buyers, and it runs year-round.

The current board shows the shape of it: the National Research Council's sewer separation, Phase 4, in Ottawa — extended by addendum from November 24 to December 8. Peel Region's Airport Road pumping station state-of-good-repair work in Brampton. Pre-treatment isolation valves at Hamilton's Woodward Avenue water treatment plant. Sanitary and stormwater drain replacement at Westlake Hall in Kingston.

These jobs are often tendered as general construction with a civil or plumbing scope, so they don't always surface under a single trade filter — this hub pulls them together by what the work actually is. Watch the question deadlines: the Woodward valves job stops taking questions on December 10.`,
    keywords: ["sewer", "watermain", "water treatment", "drain", "pumping"],
  },
  {
    slug: "grants-incentives-ontario-contractors",
    title: "Grants & Incentives for Ontario Contractors",
    description: "Money most shops never claim — apprentice incentives, the Ontario Job Grant, the federal tax credit, and the new $5,000 Starter Company Plus grant.",
    file: "grants-incentives-ontario-contractors.md",
    kitUrl:
      "https://ontario-trades-alerts.kit.com/posts/grants-incentives-for-ontario-contractors-and-their-apprentices-ontario-trades-alerts",
    intro: `Most shops leave money on the table — not because the programs don't exist, but because nobody tells them in plain language, with the catch stated.

The ones that pay contractors directly: the Achievement Incentive, which pays employers up to $17,000 per apprentice journey as milestones are hit; the Ontario Job Grant, up to $10,000 per trainee for employer training; and the federal Apprenticeship Job Creation Tax Credit, 10% of apprentice wages up to $2,000 per apprentice per year — a credit on your tax return, not a cheque.

There is also money for the business itself: Starter Company Plus offers up to $5,000 plus training and mentoring, though you must contribute at least 25% yourself and apply through your local Small Business Advisory Centre — Hamilton's Winter 2027 intake is open now, apply by January 8, 2027. And the Save on Energy Small Business Program is a work channel as much as a rebate: only qualified Save on Energy contractors may install under it.

Two warnings, both verified on the official pages: meeting the requirements does not guarantee funding — programs run on fixed budgets. And some famous programs are closed: the Canada Greener Homes Grant is closed, and the Apprenticeship Incentive Grant closed March 31, 2025. The grants tracker keeps the closed ones listed so you can check before you quote them to a customer.`,
    grantIds: [
      "achievement-incentive",
      "ontario-job-grant",
      "apprenticeship-tax-credit",
      "starter-company-plus",
      "save-on-energy-small-business",
    ],
  },
  {
    slug: "school-board-tenders-ontario",
    title: "School Board Tenders in Ontario",
    description: "School boards buy like clockwork — interior renovations and mechanical services.",
    file: "school-board-tenders-ontario.md",
    kitUrl:
      "https://ontario-trades-alerts.kit.com/posts/school-board-tenders-in-ontario-open-now-week-of-nov-23-2026-ontario-trades-alerts",
    intro: `School boards buy like clockwork, and they buy the same things every year: roofs, interiors, and mechanical services. If your shop can do one of those three, the boards are a pipeline, not a one-off.

The pattern is consistent across the boards. Roofing goes through pre-qualification — the Upper Canada and London District boards both run roofing pre-quals, and the London board's 2027 roof replacements are open only to pre-qualified firms. Mechanical services go out as multi-year vendor partnerships covering HVAC, boilers, refrigeration, chillers, gas fitting, plumbing, and sheet metal — York Catholic's runs 60 months. Interiors go out as single-project tenders with a 12-month duration, like the Toronto District School Board's Heydon Park renovation.

Almost all of it runs on the boards' own bids&tenders portals, where the listings are free to view and the detail pages show exact closing times and question deadlines. The work is steady, the buyers pay, and the pre-quals are the highest-leverage bids a shop can make: qualify once, get invited for years.`,
    buyerIncludes: ["School Board"],
  },
  {
    slug: "defence-construction-ontario",
    title: "Defence Construction Work in Ontario",
    description: "DCC work — John Foote Armoury ~$110M, Kingston facilities ~$90M, Borden $168M, and the source lists.",
    file: "defence-construction-ontario.md",
    kitUrl:
      "https://ontario-trades-alerts.kit.com/posts/defence-construction-work-in-ontario-source-lists-what-s-coming-ontario-trades-alerts",
    intro: `Defence Construction Canada is one of the biggest construction buyers in Ontario, and most of its work arrives as advance notices months before the tender — which is exactly why it is worth watching early.

The current pipeline: the John Foote Armoury recapitalization in Hamilton (~$110M, Construction Manager at Risk), facilities maintenance at CFB Kingston (~$90M over 11 years), two new training quarters buildings at CFB Borden ($168M), a new CADSS/MAJAID facility at 8 Wing Trenton (~$12.5M, expression of interest first), and a maintenance and storage hangar in the Ottawa region ($180M–$220M). Those are the headlines; the steady work is the open construction source lists for Ontario bases — Borden, Petawawa, Kingston, Trenton, Toronto/GTA, and North Bay — used to tender work valued at $10 million and below through March 2029.

The catch is security clearance. The big jobs need a valid Designated Organization Screening or Facility Security Clearance, and DCC sponsors clearance applications for firms that don't hold one — that sponsorship is the early step, and the advance notices exist so firms can start it months before the tender posts. Bidding runs through MERX, and an active MERX account is required.`,
    buyerIncludes: ["Defence Construction Canada"],
  },
  {
    slug: "energy-rebates-ontario-businesses",
    title: "Energy Rebates for Ontario Businesses",
    description: "Save on Energy and Enbridge rebates your commercial customers can use — including the new Custom Retrofit up to 75% and one that pays HVAC contractors directly.",
    file: "energy-rebates-ontario-businesses.md",
    kitUrl:
      "https://ontario-trades-alerts.kit.com/posts/energy-rebates-your-commercial-customers-can-use-and-one-that-pays-hvac-contractors-directly-ontario-trades-alerts",
    intro: `Energy rebates are two opportunities at once: money for your commercial customers, and — in one case — money paid to your shop directly.

For customers: Save on Energy's Retrofit Program covers up to 50% of eligible project costs for commercial, industrial, municipal, school, hospital, and agricultural facilities — HVAC and chiller upgrades, VFDs, lighting controls — but the customer must apply and be approved before starting. Enbridge's Custom Retrofit Program covers up to 75% of eligible project costs, up to $100,000 per project, for custom commercial and industrial projects. One caution from our own checking: Enbridge pages summarised the custom program two different ways, so never quote a figure without advisor confirmation — talk to an Energy Solutions Advisor before buying equipment.

For your shop: Enbridge's Business Partner Incentives pay HVAC contractors, engineers, and distributors directly — $150 per unit on eligible measures, $50 per adaptive thermostat, $400 per custom project unit, plus one-time volume bonuses for units installed and submitted in 2026 ($2,000 at 50–99 units, $5,000 at 100–199, $8,000 at 200+). The 2026 window closes December 31, and equipment must be installed by then. The Small Business Program is also a work channel: only qualified Save on Energy contractors may install under it.`,
    grantIds: [
      "enbridge-business-partner",
      "enbridge-custom-retrofit",
      "save-on-energy-retrofit",
      "save-on-energy-small-business",
    ],
  },
  {
    slug: "bridge-road-civil-tenders-ontario",
    title: "Bridge, Road & Civil Tenders in Ontario",
    description: "Bridge rehab, road construction, and dam replacement across the province.",
    file: "bridge-road-civil-tenders-ontario.md",
    kitUrl:
      "https://ontario-trades-alerts.kit.com/posts/bridge-road-civil-tenders-in-ontario-week-of-nov-23-2026-ontario-trades-alerts",
    intro: `Civil work in the public sector is bridge rehabilitation, road construction, and waterway infrastructure — tendered by cities, regions, and the federal government, usually as single-project tenders with a defined duration.

The current board shows the range: the Grenfell Drive bridge rehabilitation in London (bridge rehab plus storm-sewer upgrade, new curb and gutter, sidewalks, and asphalt), South Edgeware Road construction in St. Thomas (six months), and the Nassau Mills Dam replacement at Lock 22 in Peterborough — design and construction, moved by Amendment 011 from December 3 to December 17.

Two things to watch on civil jobs. First, the document fee is not the contract value: the Grenfell bridge page lists $40, and that is a document download fee. Second, site visits can be mandatory and already past — the Nassau Mills Dam's was October 15, and bidders who missed it may not be able to bid. Check the visit line on the notice before you spend a day pricing the job.`,
    trades: ["Civil & Roads"],
  },
  {
    slug: "snow-ice-winter-contracts-ontario",
    title: "Snow, Ice & Winter-Service Contracts in Ontario",
    description: "Winter work books up early — no open snow or ice contracts in Issue #3; new ones land here in season.",
    file: "snow-ice-winter-contracts-ontario.md",
    kitUrl:
      "https://ontario-trades-alerts.kit.com/posts/snow-ice-winter-service-contracts-in-ontario-week-of-nov-23-2026-ontario-trades-alerts",
    intro: `Winter work books up early — most snow and ice contracts for a season are awarded before the snow flies, so the board is quietest on this trade in December and busiest in late summer and fall.

There are no open snow or ice contracts in Issue #3. When the next ones post, they land here and on the tender board, and a saved search for your region will catch them the morning they appear — set one up on your dashboard so the season doesn't pass while you're working.

If you do winter work for a municipality, the other place to watch is the long-window list: multi-year service contracts are often announced as advance notices first.`,
  },
  {
    slug: "roofing-tenders-prequalifications-ontario",
    title: "Roofing Tenders & Pre-Qualifications in Ontario",
    description: "Roof replacements and pre-qualifications — three still-open pre-qualifications (Halton, UCDSB, LDCSB) carried over from Issue #2; new ones land here when they post.",
    file: "roofing-tenders-prequalifications-ontario.md",
    kitUrl:
      "https://ontario-trades-alerts.kit.com/posts/roofing-tenders-pre-qualifications-in-ontario-open-now-week-of-nov-23-2026-ontario-trades-alerts",
    intro: `Roofing is the trade where pre-qualification matters most. School boards and regions don't tender every roof as a one-off — they qualify a list of roofing contractors, then invite only the firms on the list to bid when work comes up. Get on the list and the jobs come to you.

Three pre-qualifications are open right now, all carried over from Issue #2 and re-checked: the Region of Halton's, for public-works facilities on a 20-month term, closing December 7; the Upper Canada District School Board's, three years, closing December 8 — pre-qualified firms get invited to bid on jobs of $100,000+ or as subcontractors; and the London District Catholic School Board's 2027 roof replacements, closing December 8, which are open only to pre-qualified firms — the pre-qual itself is the gate.

The actual replacements are the second half of the trade: the LDCSB's 2027 program covers schools in London, Woodstock, Aylmer, St. Thomas, and Tillsonburg, with work to finish by August 28, 2027. If you are not on a board's list yet, the pre-qualifications above are where to start.`,
    trades: ["Roofing"],
  },
];
