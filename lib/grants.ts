// Grants & rebates data — transcribed from files/issue-2-draft.md (Issue #2,
// week of Nov 23, 2026). Every amount, deadline, and official link comes from
// that verified draft; nothing here is invented.

export type Grant = {
  id: string;
  title: string;
  description: string;
  sourceUrl: string;
  /** Mark clearly closed programs so they are never mistaken for open ones. */
  closed?: boolean;
};

export const GRANTS: Grant[] = [
  {
    id: "smart-thermostat-small-business",
    title:
      "Time-sensitive — small-business smart thermostat: install by Mon Nov 30, 2026 (Enbridge + Save on Energy)",
    description:
      "For eligible small-business customers (50 or fewer employees onsite, Enbridge gas heating + cooling): the smart thermostat and installation can be fully covered — up to 100% of installed cost — with a free energy audit. The official page's catch stands: the thermostat must be installed no later than Nov 30, 2026 — one week from this issue. If you have a small commercial customer on the fence, this is the week.",
    sourceUrl:
      "https://www.enbridgegas.com/ontario/business-industrial/incentives-conservation/programs-and-incentives/small-business-prog/smart-thermostat-for-small-business",
  },
  {
    id: "enbridge-business-partner",
    title:
      "Enbridge Gas Business Partner Incentives — paid to HVAC contractors per install (2026 window closes Dec 31)",
    description:
      "For HVAC contractors, engineers, consultants and distributors in Enbridge Gas's Ontario service area: a business partner incentive of $150 per unit on eligible measures (condensing make-up air, ERV/HRV, hybrid rooftop units, air curtains, destratification fans and more), adaptive thermostats $50/unit, custom projects $400/unit — partner incentives capped at $1,500 per project under the Prescriptive Incentive Program. Plus one-time volume bonuses for units installed and submitted in 2026: 50–99 units $2,000; 100–199 units $5,000; 200+ units $8,000. As stated on the official page: offers are available Jan 1 – Dec 31, 2026, and equipment must be installed by Dec 31, 2026. Enbridge advises consulting an Energy Solutions Advisor before purchasing equipment to qualify.",
    sourceUrl:
      "https://www.enbridgegas.com/ontario/business-industrial/incentives-conservation/energy-solutions-by-business-type/business-partners",
  },
  {
    id: "achievement-incentive",
    title: "Achievement Incentive Program — up to $17,000 per apprentice journey (Ontario)",
    description:
      "Ontario pays eligible employers and group sponsors as their apprentices hit milestones: registration, in-class training levels, and certification. The official page breaks it down by milestone (up to $17,000 total, with higher amounts for apprentices under 25 and/or from under-represented groups). Sponsors are automatically notified by the Ministry when a milestone is completed — no closing date is stated on the official page.",
    sourceUrl:
      "https://www.ontario.ca/page/financial-supports-apprentices-and-sponsors",
  },
  {
    id: "ontario-job-grant",
    title:
      "Ontario Job Grant — up to $10,000 per trainee (up to $15,000 for previously unemployed new hires)",
    description:
      "For Ontario employers training existing staff or new hires through an approved third-party provider. Employers under 100 staff pay at least one-sixth of costs (possibly $0 for previously unemployed new hires); 100+ pay half. Not for apprentice training, per the official page. Applications are accepted year-round and assessed on an ongoing basis; currently accepting applications involving 25 or fewer participants. Meeting the requirements doesn't guarantee funding — there's a fixed program budget.",
    sourceUrl: "https://www.ontario.ca/page/ontario-job-grant",
  },
  {
    id: "save-on-energy-retrofit",
    title: "Save on Energy Retrofit Program — up to 50% of eligible project costs (IESO)",
    description:
      "For your commercial customers: owners/lessees of commercial, industrial, municipal, school, hospital, multi-res and ag facilities, for projects that measurably cut electricity use — HVAC/chiller upgrades, VFDs, lighting controls and more. Pre-project application and approval are required — customers must apply before starting. No closing date stated on the main program page.",
    sourceUrl:
      "https://saveonenergy.ca/en/For-Business-and-Industry/Programs-and-incentives/Retrofit-Program",
  },
  {
    id: "save-on-energy-small-business",
    title: "Save on Energy Small Business Program — up to $5,500 in direct-install upgrades (IESO)",
    description:
      "For Ontario businesses with an operating capacity of 50 or fewer employees: up to $3,000 for eligible lighting and up to $2,500 for refrigeration and smart thermostat upgrades, with the on-site assessment and installation at no cost within those limits. Owners or tenants (tenants need landlord consent). No application deadline stated on the official page — ongoing program. Note for electrical/HVAC contractors: only qualified Save on Energy contractors may install under this program — a work channel, not just a rebate.",
    sourceUrl:
      "https://saveonenergy.ca/en/For-Your-Small-Business/Programs-and-Incentives/Small-Business-Program",
  },
  {
    id: "apprenticeship-tax-credit",
    title:
      "Apprenticeship Job Creation Tax Credit — 10% of apprentice wages, max $2,000/apprentice/year (CRA)",
    description:
      "Federal, non-refundable, for eligible apprentices in Red Seal trades in their first 24 months. Claimed on your tax return — it's a credit, not a cheque, and no dated intake is stated on the pages checked.",
    sourceUrl:
      "https://www.canada.ca/content/dam/cra-arc/formspubs/pbg/t2038-ind/t2038-ind-25e.pdf",
  },
  {
    id: "greener-homes-closed",
    title: "Checked and closed — Canada Greener Homes Grant & Loan",
    description:
      "Still promoted in older posts and videos, but the official Canada.ca page states the grant program is closed (applications ran May 2021 – February 2024; participant documentation was due by December 31, 2025), and the loan is closed to new applications. Don't quote it to customers as available.",
    sourceUrl:
      "https://www.canada.ca/en/environment-climate-change/services/energy-efficiency/home-energy-efficiency/canada-greener-homes-initiative/canada-greener-homes-grant-glance-0.html",
    closed: true,
  },
];
