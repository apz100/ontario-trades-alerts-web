// Learn hub — short, plain guides for contractors bidding on public
// work in Ontario. Every factual claim is grounded in the project's own
// verified sources (files/source-list.md and the verified issue drafts):
// portal names, what is free vs paid, and the traps we actually found
// while checking listings. No invented deadlines, amounts, or process
// details — where an official source doesn't state something, the guide
// says so. Guide bodies are markdown, rendered by components/Markdown.

export type Guide = {
  slug: string;
  title: string;
  blurb: string;
  body: string;
  sources: { label: string; url: string }[];
};

export const GUIDES: Guide[] = [
  {
    slug: "how-public-tendering-works",
    title: "How public tendering works in Ontario",
    blurb:
      "Who buys, where the notices live, and why there is no single place to look — the fragmentation this site exists to flatten.",
    body: `Public work in Ontario is bought by a lot of different buyers, and none of them use the same front door.

**Who buys.** Federal departments and agencies (through Public Services and Procurement Canada), Ontario ministries and agencies (through Supply Ontario), municipalities, school boards, hospitals, universities, and Defence Construction Canada. The work ranges from a school roof replacement to a $110M armoury recapitalization — and it is all published somewhere, if you know where to look.

**Where the notices live.** There is no single Ontario portal. Federal notices live on CanadaBuys. Provincial postings live on the Ontario Tenders Portal (run on Jaggaer). Municipal and school-board work is scattered across per-buyer portals — most cities and boards run their own bids&tenders site, Ottawa routes to MERX, Toronto bids through SAP Ariba, and Windsor and Welland use Biddingo. MERX also carries hospitals, universities, school boards, Metrolinx, and Infrastructure Ontario.

**What a notice tells you.** The buyer, what they want, the closing date and time, how long the work runs, where to get the documents, the question deadline, and whether there is a site visit. The closing is the hard edge — miss it and the bid is not read.

**The catch.** Closings move. Buyers issue addenda and amendments that change dates, and aggregator mirrors have been caught publishing wrong closing dates against the official pages. Always confirm the date on the official source page before bidding — it is the only date that counts.

That fragmentation is the whole reason Ontario Trades Alerts exists: one deadline-first list across all of it, every item checked against its official source.`,
    sources: [
      { label: "CanadaBuys", url: "https://canadabuys.canada.ca" },
      { label: "MERX", url: "https://merx.com" },
      {
        label: "Ontario Tenders Portal",
        url: "https://ontariotenders.app.jaggaer.com",
      },
    ],
  },
  {
    slug: "pre-qualifications-explained",
    title: "Pre-qualifications, explained",
    blurb:
      "Qualify once, get invited to the jobs for years. The highest-leverage bid a shop can make — and the one most small contractors miss.",
    body: `A pre-qualification (often labelled RFPQ, RFQ, or vendor-of-record) is not a single job. It is a buyer building a list of qualified firms — and then inviting only the firms on that list to bid when work comes up.

**Why they matter.** One application can mean years of invitations. The Upper Canada District School Board's roofing pre-qualification runs three years; pre-qualified firms get invited to bid on jobs of $100,000+ or as subcontractors. The Region of Halton's roofing pre-qualification covers public-works facilities on a 20-month term. Hôpital Montfort runs a vendor-of-record list for general contractor services on projects up to $250,000, on a three-year term plus a two-year option.

**Source lists are the same idea, bigger.** Defence Construction Canada keeps open construction source lists for Ontario bases — Borden, Petawawa, Kingston, Trenton, Toronto/GTA, and North Bay — used to tender construction work valued at $10 million and below, running April 1, 2026 to March 31, 2029. Bidding runs through MERX, and an active MERX account is required; fees may apply, per the notices.

**What to watch.** A pre-qualification has its own closing date, and missing it means waiting for the next round — sometimes years. Some are open only to firms that are already pre-qualified for the follow-on work: the London District Catholic School Board's 2027 roof replacements, for example, are open only to pre-qualified roofing contractors. And a vendor-of-record can have its own gate: Montfort requires a bid intent by the date in the notice.

**The move.** Get on the lists for your trade and your region before you need the work. The pre-qualifications open on this board right now are the cheapest bids you will ever make.`,
    sources: [
      {
        label: "Halton roofing pre-qualification (bids&tenders)",
        url: "https://haltonregion.bidsandtenders.ca/Module/Tenders/en/Tender/Detail/65ad7647-6ea0-40ca-b289-59ff5c030b69",
      },
      {
        label: "UCDSB roofing pre-qualification (bids&tenders)",
        url: "https://ucdsb.bidsandtenders.ca/Module/Tenders/en/Tender/Detail/a55048f1-621a-4331-9e89-5fae2f82b767",
      },
      {
        label: "Hôpital Montfort vendor of record (MERX)",
        url: "https://merx.com/solicitations/open-bids/Vendor-of-Record-for-General-Contractor-Services-for-projects-valued-up-to-250k/0000337235",
      },
    ],
  },
  {
    slug: "reading-addenda",
    title: "How to read an addendum (and why closings move)",
    blurb:
      "The closing date on the listing is not final until the buyer says it is. Addenda move dates, change scope, and set traps for anyone bidding on stale information.",
    body: `A tender's closing date is a moving target until the bids are in. Buyers change it by addendum or amendment — and the digest tracks those changes so you don't bid on a stale date.

**Dates move — a lot.** In Issue #3 alone: the NRC sewer separation job in Ottawa moved from November 24 to December 8 by Addendum 2. The Nassau Mills Dam replacement moved from December 3 to December 17 by Amendment 011. The Municipality of Clarington's facilities study moved from December 9 to December 21. Peel Region's Glen Erin unit upgrade moved from December 11 to December 15, and its Airport Road pumping station work moved from November 30 to December 14. Every one of those dates is the amended one, taken from the official addendum — not the date the listing first showed.

**Question deadlines are real deadlines too.** Most notices set a date after which the buyer stops answering questions — the Mount Hope Library renovation, for example, stops taking questions on December 7 at noon. If you need a clarification, ask before that date, not the day the bid closes.

**Site visits: mandatory is mandatory.** Some visits are optional — the Westlake Hall drain replacement and the Jordan Research Farm retrofit both list optional visits. Others are mandatory, and missing one can end your bid: the janitorial contract for the Walkley Road Admiral Building required bidders to confirm attendance by November 25 for a December 2 visit, and a reader who did not confirm cannot bid. The Nassau Mills Dam had a mandatory visit on October 15 — already past, and bidders who missed it may not be able to bid.

**The rule.** Re-check the official source page the week you bid, and the day before you submit. If a listing and an addendum disagree, the addendum wins.`,
    sources: [
      {
        label: "NRC sewer separation, Addendum 2 (CanadaBuys)",
        url: "https://canadabuys.canada.ca/en/tender-opportunities/tender-notice/cb-800-29484688",
      },
      {
        label: "Nassau Mills Dam, Amendment 011 (CanadaBuys)",
        url: "https://canadabuys.canada.ca/en/tender-opportunities/tender-notice/WS5881296127-Doc5881315907",
      },
    ],
  },
  {
    slug: "bid-portals",
    title: "The bid portals, one by one",
    blurb:
      "CanadaBuys, MERX, bids&tenders, the Ontario Tenders Portal, Biddingo, SAP Ariba — what each one costs, what is free, and the traps we found while checking them.",
    body: `There is no single place Ontario public work is posted. These are the portals that matter, and what each one actually costs.

**CanadaBuys (canadabuys.canada.ca).** Free to browse, no registration needed to read notices and documents. It also carries provincial and municipal notices syndicated from other systems, and a companion open-data file updates through the day — the most automation-friendly feed we found. The catch: many notices bid through a third-party system — SAP Ariba, MERX, or the Ontario Tenders Portal — where an account, and for MERX fees, may apply. CanadaBuys states this on the notice. One quirk we verified: the closing date often does not appear in the fetched text of an individual notice page — take it from the listing table or the amendment text, and cross-check both.

**Ontario Tenders Portal (ontariotenders.app.jaggaer.com).** Ontario ministries and provincial agencies. Registration is free; full listings and bidding require a free supplier login, so listings are not publicly text-readable without it. The monitoring path: Ontario postings syndicate to CanadaBuys as "onref…" notices, which are publicly verifiable.

**MERX (merx.com).** Basic solicitation abstracts are free without a login — title, buyer, location, closing, short description. Ottawa, hospitals, universities, school boards, Metrolinx and Infrastructure Ontario all post here. Full document access and submission cost depends on the buyer and plan — do not assume free bidding. And watch the abstract trap: a Correctional Service Canada HVAC standing-offer abstract read as current, but its offer period showed the solicitation itself had already closed. Always confirm a MERX abstract is still open before listing it.

**bids&tenders (per-buyer subdomains).** Cities, regions, and school boards — Hamilton, Peel, Mississauga, London, Toronto District School Board, and dozens more. Listings are publicly viewable free without a login: title, status, published and closing dates, description, categories. Downloading secured documents or participating can need a subscription or a pay-per-bid fee for that opportunity, and some buyers charge a document fee — $40 on one London listing, $65.99 on Hamilton ones. Those are document fees, not contract values. And never trust a mirror: free aggregator mirrors of these listings were caught publishing wrong closing dates against the official pages. Mirrors are discovery only, never the source of record.

**Biddingo (biddingo.com).** Used by Windsor, Welland, and many municipal and broader-public-sector buyers, including the LCBO, OECM, the City of Kingston, school boards, and hospital buying groups. Listing tables are visible in search results, but documents and submission sit behind the account, and full use is paywalled — registration and per-document fees, Premium noted at $250. No digest item is sourced from Biddingo until a listing can be verified freely.

**Toronto — SAP Ariba.** The City of Toronto's browse list is public; bidding requires SAP Business Network registration.

The pattern: reading is mostly free, bidding usually needs an account somewhere, and the official page is always the source of record.`,
    sources: [
      { label: "CanadaBuys", url: "https://canadabuys.canada.ca" },
      { label: "MERX", url: "https://merx.com" },
      {
        label: "Ontario Tenders Portal",
        url: "https://ontariotenders.app.jaggaer.com",
      },
    ],
  },
  {
    slug: "grants-rebates-loans",
    title: "Grants, rebates, and loans — what each one actually is",
    blurb:
      "A grant is not a rebate is not a loan, and some of the best-known programs are closed. How to tell them apart, and what is actually open right now.",
    body: `Money for your shop comes in four shapes, and the labels matter — especially when you are quoting them to a customer.

**A grant** is money you do not pay back, usually with conditions attached. The Starter Company Plus grant (up to $5,000, plus training and mentoring) requires you to contribute at least 25% of the grant amount yourself, and you apply through your local Small Business Advisory Centre — each centre runs its own intake. Hamilton's Winter 2027 intake is open now, apply by January 8, 2027; Toronto's current round is closed.

**A rebate or incentive** pays you back after you spend, or discounts the work directly. Save on Energy's Retrofit Program covers up to 50% of eligible project costs for commercial customers — but the customer must apply and be approved before starting. Enbridge's Custom Retrofit Program covers up to 75% of eligible project costs, up to $100,000 per project, per the official Enbridge business partners page. One caution from our own checking: Enbridge pages summarised the custom program two different ways (75% / $100,000 on the specific page versus 50% incremental on the landing page), so never quote a custom-retrofit figure without advisor confirmation — talk to an Energy Solutions Advisor before buying equipment.

**A tax credit** comes off your tax bill, not as a cheque. The federal Apprenticeship Job Creation Tax Credit is 10% of apprentice wages, max $2,000 per apprentice per year, for Red Seal apprentices in their first 24 months — claimed on your tax return.

**A loan is not a grant.** The Canada Small Business Financing Program is a government-backed loan, and it is always labelled as a loan here, never as a grant.

**Some famous programs are closed.** The Canada Greener Homes Grant is closed (applications ran May 2021 to February 2024), and its loan is closed to new applications — it is still promoted in older posts and videos, so do not quote it to customers as available. The federal Apprenticeship Incentive Grant closed March 31, 2025. The Apprenticeship Service is not currently accepting applications.

**Two rules of thumb.** Meeting the requirements does not guarantee funding — programs run on fixed budgets, and the Ontario Job Grant says so on its own page. And every program in the digest is verified on its own official program page, never on a finder result alone — the federal Business Benefits Finder is good for discovery, and nothing more.`,
    sources: [
      {
        label: "Starter Company Plus (Ontario)",
        url: "https://www.ontario.ca/page/starter-company-plus",
      },
      {
        label: "Ontario Job Grant",
        url: "https://www.ontario.ca/page/ontario-job-grant",
      },
      {
        label: "Save on Energy Retrofit Program",
        url: "https://saveonenergy.ca/en/For-Business-and-Industry/Programs-and-incentives/Retrofit-Program",
      },
      {
        label: "Enbridge Gas business partners",
        url: "https://www.enbridgegas.com/ontario/business-industrial/incentives-conservation/energy-solutions-by-business-type/business-partners",
      },
    ],
  },
  {
    slug: "using-this-site",
    title: "Getting the most out of this site",
    blurb:
      "Saved searches, alerts, the calendar, the archive — what each piece does, and how they fit together.",
    body: `This site is one list of Ontario public work, built so you can stop checking five portals every morning. Here is how the pieces fit.

**The tender board** is the whole current list, deadline-first, with a search box and filters for trade, region, type, and status. Every item carries its official source link — that page is the source of record, and it is where you confirm the details before bidding.

**Saved searches** are the board's filters, saved. Create one for your trade and region — "Ottawa roofing", say — and your dashboard shows only what matches it. You can keep up to five.

**Closing alerts** watch your saved searches and email you once a morning when a match is closing within the window you set for that search (default three days, up to fourteen). One email a day, all matches grouped by search. Alerts are built and will start sending once the sending domain is set up — founding members get them first. Until then, the matches still show on your dashboard.

**The bid calendar** is the same board as a month view — every closing date on a grid, so you can see at a glance which weeks are heavy. Long-window opportunities (advance notices, not bids yet) show up distinctly.

**The grants tracker** is the grants and rebates list on its own page, filterable by trade and region — including a "checked and closed" section, so you can see which famous programs are actually dead.

**The archive** holds every past issue. Full past issues are a founding-member perk; the free sample issue stays public, and every locked issue shows you what is inside it before you join.

**The weekly digest** is the email version of all of this — the full issue, filtered to your trade and region, every Monday. It is paid-only for founding members; the free list gets the sample issue and the founding invitation.`,
    sources: [
      {
        label: "Tender board",
        url: "https://ontario-trades-alerts-web.vercel.app/board",
      },
      {
        label: "Bid calendar",
        url: "https://ontario-trades-alerts-web.vercel.app/calendar",
      },
      {
        label: "Grants tracker",
        url: "https://ontario-trades-alerts-web.vercel.app/grants",
      },
    ],
  },
];
