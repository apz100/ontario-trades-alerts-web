// Grants & rebates data — transcribed from files/issue-3-draft.md (Issue #3,
// week of Nov 30, 2026). Every amount, deadline, and official link comes from
// that verified draft; nothing here is invented. The small-business
// smart-thermostat item from Issue #2 is dropped: its install-by Nov 30, 2026
// deadline is now past.

export type Grant = {
  id: string;
  title: string;
  description: string;
  sourceUrl: string;
  /** Mark clearly closed programs so they are never mistaken for open ones. */
  closed?: boolean;
  /** Our own categorisation for filtering only (empty = all trades /
   * all regions — most of these are province-wide programs). */
  trades?: string[];
  regions?: string[];
};

export const GRANTS: Grant[] = [
  {
    id: "enbridge-business-partner",
    title:
      "Time-sensitive — Enbridge Gas Business Partner Incentives: 2026 window closes Dec 31",
    description:
      "For HVAC contractors, engineers, consultants and distributors in Enbridge Gas's Ontario service area: a business partner incentive of $150 per unit on eligible measures (condensing make-up air, ERV/HRV, hybrid rooftop units, air curtains, destratification fans and more), adaptive thermostats $50/unit, custom projects $400/unit — partner incentives capped at $1,500 per project under the Prescriptive Incentive Program. Plus one-time volume bonuses for units installed and submitted in 2026: 50–99 units $2,000; 100–199 units $5,000; 200+ units $8,000. As stated on the official page: offers are available Jan 1 – Dec 31, 2026, and equipment must be installed by Dec 31, 2026 — one month from this issue. Enbridge advises consulting an Energy Solutions Advisor before purchasing equipment to qualify.",
    sourceUrl:
      "https://www.enbridgegas.com/ontario/business-industrial/incentives-conservation/energy-solutions-by-business-type/business-partners",
    trades: ["HVAC"],
    regions: ["Ontario-wide"],
  },
  {
    id: "enbridge-custom-retrofit",
    title:
      "Enbridge Gas Custom Retrofit Program — up to 75% of project costs, up to $100,000 per project",
    description:
      "For custom energy-efficiency projects at commercial and industrial sites: the Custom Retrofit Program covers up to 75% of eligible project costs, up to $100,000 per project, per the official Enbridge business partners page (re-verified Nov 29, 2026). This is Enbridge's own custom program — separate from the IESO Save on Energy Retrofit Program below, which covers up to 50%. Talk to an Energy Solutions Advisor before buying equipment.",
    sourceUrl:
      "https://www.enbridgegas.com/ontario/business-industrial/incentives-conservation/energy-solutions-by-business-type/business-partners",
    trades: ["HVAC", "Electrical"],
    regions: ["Ontario-wide"],
  },
  {
    id: "starter-company-plus",
    title:
      "Starter Company Plus — up to $5,000 grant + training & mentoring (Ontario)",
    description:
      "For Ontarians starting, expanding or buying a small business: training, mentoring and a chance at a grant of up to $5,000. You must be 18 or older, an Ontario resident and a Canadian citizen or permanent resident, not attending school full-time, and able to contribute at least 25% of the grant amount yourself ($1,250 on a $5,000 grant). You apply through your local Small Business Advisory Centre, and each centre runs its own intake. Hamilton's Winter 2027 intake is open now — apply by Jan 8, 2027 (business must be 6 months to 2 years old with a Hamilton address; cohort begins February 2027; next info session Dec 9, 2026, 12–1 p.m.). Toronto's current round is closed. Check your own centre's page for its intake dates. Hamilton intake: https://investinhamilton.ca/hamilton-business-centre/starter-company-plus/",
    sourceUrl: "https://www.ontario.ca/page/starter-company-plus",
    trades: [],
    regions: ["Ontario-wide"],
  },
  {
    id: "achievement-incentive",
    title: "Achievement Incentive Program — up to $17,000 per apprentice journey (Ontario)",
    description:
      "Ontario pays eligible employers and group sponsors as their apprentices hit milestones: registration, in-class training levels, and certification. The official page breaks it down by milestone (up to $17,000 total, with higher amounts for apprentices under 25 and/or from under-represented groups). Sponsors are automatically notified by the Ministry when a milestone is completed — no closing date is stated on the official page.",
    sourceUrl:
      "https://www.ontario.ca/page/financial-supports-apprentices-and-sponsors",
    trades: [],
    regions: ["Ontario-wide"],
  },
  {
    id: "ontario-job-grant",
    title:
      "Ontario Job Grant — up to $10,000 per trainee (up to $15,000 for previously unemployed new hires)",
    description:
      "For Ontario employers training existing staff or new hires through an approved third-party provider. Employers under 100 staff pay at least one-sixth of costs (possibly $0 for previously unemployed new hires); 100+ pay half. Not for apprentice training, per the official page. Applications are accepted year-round and assessed on an ongoing basis; currently accepting applications involving 25 or fewer participants. Meeting the requirements doesn't guarantee funding — there's a fixed program budget.",
    sourceUrl: "https://www.ontario.ca/page/ontario-job-grant",
    trades: [],
    regions: ["Ontario-wide"],
  },
  {
    id: "save-on-energy-retrofit",
    title: "Save on Energy Retrofit Program — up to 50% of eligible project costs (IESO)",
    description:
      "For your commercial customers: owners/lessees of commercial, industrial, municipal, school, hospital, multi-res and ag facilities, for projects that measurably cut electricity use — HVAC/chiller upgrades, VFDs, lighting controls and more. Pre-project application and approval are required — customers must apply before starting. No closing date stated on the main program page.",
    sourceUrl:
      "https://saveonenergy.ca/en/For-Business-and-Industry/Programs-and-incentives/Retrofit-Program",
    trades: ["HVAC", "Electrical", "General Construction"],
    regions: ["Ontario-wide"],
  },
  {
    id: "save-on-energy-small-business",
    title: "Save on Energy Small Business Program — up to $5,500 in direct-install upgrades (IESO)",
    description:
      "For Ontario businesses with an operating capacity of 50 or fewer employees: up to $3,000 for eligible lighting and up to $2,500 for refrigeration and smart thermostat upgrades, with the on-site assessment and installation at no cost within those limits. Owners or tenants (tenants need landlord consent). No application deadline stated on the official page — ongoing program. Note for electrical/HVAC contractors: only qualified Save on Energy contractors may install under this program — a work channel, not just a rebate.",
    sourceUrl:
      "https://saveonenergy.ca/en/For-Your-Small-Business/Programs-and-Incentives/Small-Business-Program",
    trades: ["Electrical", "HVAC"],
    regions: ["Ontario-wide"],
  },
  {
    id: "apprenticeship-tax-credit",
    title:
      "Apprenticeship Job Creation Tax Credit — 10% of apprentice wages, max $2,000/apprentice/year (CRA)",
    description:
      "Federal, non-refundable, for eligible apprentices in Red Seal trades in their first 24 months. Claimed on your tax return — it's a credit, not a cheque, and no dated intake is stated on the pages checked.",
    sourceUrl:
      "https://www.canada.ca/content/dam/cra-arc/formspubs/pbg/t2038-ind/t2038-ind-25e.pdf",
    trades: [],
    regions: ["Ontario-wide"],
  },
  {
    id: "greener-homes-closed",
    title: "Checked and closed — Canada Greener Homes Grant & Loan",
    description:
      "Still promoted in older posts and videos, but the official Canada.ca page states the grant program is closed (applications ran May 2021 – February 2024; participant documentation was due by December 31, 2025), and the loan is closed to new applications. Don't quote it to customers as available.",
    sourceUrl:
      "https://www.canada.ca/en/environment-climate-change/services/energy-efficiency/home-energy-efficiency/canada-greener-homes-initiative/canada-greener-homes-grant-glance-0.html",
    trades: [],
    regions: ["Ontario-wide"],
    closed: true,
  },
];
