// Tender board data — transcribed from files/issue-3-draft.md (Issue #3, week of
// Nov 30, 2026). Every deadline, amount, and official link comes from that
// verified draft; nothing here is invented. Trade/region tags are our own
// categorisation for filtering only. closesISO is used only for
// deadline-first sorting; closesLabel is the exact wording from the draft.
// Dec 4, 2026 re-verification: heydon-park-renos and edgeware-road closings
// moved to Dec 16 on their official bids&tenders pages — those two entries
// carry the amended dates, noted in their notes fields.

export type TenderType = "tender" | "long-window";

export type Tender = {
  id: string;
  title: string;
  buyer: string;
  location: string;
  region: string;
  trades: string[];
  closesISO: string;
  closesLabel: string;
  type: TenderType;
  status: "NEW" | "Still open";
  description: string;
  notes?: string;
  value?: string;
  sourceUrl: string;
};

export const TENDERS: Tender[] = [
  {
    id: "laurentian-sim-centre",
    title:
      "Interprofessional Health Simulation Centre interior renovations (26-TWM-37) — Sudbury",
    buyer: "Laurentian University",
    location: "Sudbury",
    region: "Sudbury",
    trades: ["General Construction"],
    closesISO: "2026-12-04T14:00:00-05:00",
    closesLabel: "Fri Dec 4, 2026 (time not shown on the official listing)",
    type: "tender",
    status: "NEW",
    description:
      "Interior renovations for the Interprofessional Health Simulation Centre.",
    notes: "The optional site visit was Nov 17, 2026 — already past.",
    sourceUrl: "https://merx.com/oupma/laurentian",
  },
  {
    id: "halton-roofing-prequal",
    title:
      "Pre-qualification: roofing contractors (W-3461A-A-26) — Region of Halton",
    buyer: "Region of Halton",
    location: "Halton Region",
    region: "Halton",
    trades: ["Roofing"],
    closesISO: "2026-12-07T14:00:59-05:00",
    closesLabel: "Mon Dec 7, 2026 — 2:00:59 p.m. EST",
    type: "tender",
    status: "Still open",
    description:
      "Pre-qualification (RFPQ) for roofing work at public works facilities, 20-month term. This is a pre-qualification, not a single roofing job — qualify now to be invited to bid on facility roofing work.",
    sourceUrl:
      "https://haltonregion.bidsandtenders.ca/Module/Tenders/en/Tender/Detail/65ad7647-6ea0-40ca-b289-59ff5c030b69",
  },
  {
    id: "montfort-vor-gc",
    title:
      "Vendor of Record — General Contractor services for projects up to $250k (HM_RFSQ_2026-27-0010) — Ottawa",
    buyer: "Hôpital Montfort",
    location: "Ottawa",
    region: "Ottawa",
    trades: ["General Construction"],
    closesISO: "2026-12-07T15:00:00-05:00",
    closesLabel: "Mon Dec 7, 2026 — 3:00 p.m. EST",
    type: "tender",
    status: "NEW",
    description:
      "Vendor-of-record list for general contractor services on projects valued up to $250,000. 3-year term plus a 2-year option.",
    notes:
      "A bid intent is required by Mon Nov 30, 2026, 3:00 p.m. EST — the day this issue goes out. Submissions go through the hospital's Workday portal, not MERX.",
    sourceUrl:
      "https://merx.com/solicitations/open-bids/Vendor-of-Record-for-General-Contractor-Services-for-projects-valued-up-to-250k/0000337235",
  },
  {
    id: "nrc-sewer-phase-4",
    title: "Sanitary & storm sewer separation, Phase 4 — Ottawa",
    buyer: "National Research Council Canada",
    location: "1200 Montreal Road, Ottawa",
    region: "Ottawa",
    trades: ["Civil & Roads"],
    closesISO: "2026-12-08T14:00:00-05:00",
    closesLabel: "Tue Dec 8, 2026 — 2:00 p.m. EST",
    type: "tender",
    status: "Still open",
    description:
      "Sewer separation construction at NRC's Montreal Road campus.",
    notes:
      "The closing moved: Addendum 2 extended it from Nov 24 to Dec 8 — the date above is the amended one, from the official addendum.",
    sourceUrl:
      "https://canadabuys.canada.ca/en/tender-opportunities/tender-notice/cb-800-29484688",
  },
  {
    id: "ldcsb-roof-replacements-2026-34",
    title:
      "2027 roof replacement projects (RFT 2026-34) — London, Woodstock, Aylmer, St. Thomas & Tillsonburg",
    buyer: "London District Catholic School Board",
    location: "Schools in London, Woodstock, Aylmer, St. Thomas and Tillsonburg",
    region: "London",
    trades: ["Roofing"],
    closesISO: "2026-12-08T14:00:00-05:00",
    closesLabel: "Tue Dec 8, 2026 — 2:00 p.m. EST",
    type: "tender",
    status: "Still open",
    description:
      "Roof replacements at multiple schools; work to finish by Aug 28, 2027.",
    notes: "Open only to pre-qualified roofing contractors.",
    sourceUrl:
      "https://ldcsb.bidsandtenders.ca/Module/Tenders/en/Tender/Detail/10c88908-3a72-4def-a67d-049cd036f4cf",
  },
  {
    id: "hunt-club-library",
    title: "New Hunt Club Library fit-up (36526-90922-T02) — Ottawa",
    buyer: "City of Ottawa",
    location: "3310 McCarthy Rd, Ottawa",
    region: "Ottawa",
    trades: ["General Construction"],
    closesISO: "2026-12-08T15:00:00-05:00",
    closesLabel: "Tue Dec 8, 2026 — 3:00 p.m. EST",
    type: "tender",
    status: "NEW",
    description:
      "Fit-up of the new Hunt Club Library, with substantial completion Mar 31, 2027. Addendum 1 dated Nov 23, 2026.",
    notes:
      "Verified at listing level on the official MERX page (status Open, closing as shown); the detail page did not render, so no further scope detail is available from the official page. A notice of interest is due Mon Nov 30, 2026 — the day this issue goes out.",
    sourceUrl:
      "https://merx.com/cityofottawa/solicitations/open-bids/IWSD-IS-DCFB-CF002525-New-Hunt-Club-Library-Fit-up/0000338181",
  },
  {
    id: "ucdsb-roofing-prequal",
    title:
      "Pre-qualification: roofing contractors (26-097) — Upper Canada District School Board",
    buyer: "Upper Canada District School Board",
    location: "80+ buildings across the board's area",
    region: "Eastern Ontario",
    trades: ["Roofing"],
    closesISO: "2026-12-08T15:00:00-05:00",
    closesLabel: "Tue Dec 8, 2026 — 3:00 p.m. EST",
    type: "tender",
    status: "Still open",
    description:
      "Three-year pre-qualification for roofing work (install, replace, repair, maintain and inspect low-slope systems); pre-qualified firms get invited to bid on jobs of $100,000+ or as subcontractors. This is a pre-qualification, not a single roofing job.",
    sourceUrl:
      "https://ucdsb.bidsandtenders.ca/Module/Tenders/en/Tender/Detail/a55048f1-621a-4331-9e89-5fae2f82b767",
  },
  {
    id: "nrc-masonry-s77",
    title: "Masonry conservation, S-77 Sections A and B — Ottawa",
    buyer: "National Research Council Canada",
    location: "100 Sussex Dr, Building S-77, Ottawa",
    region: "Ottawa",
    trades: ["General Construction"],
    closesISO: "2026-12-09T14:00:00-05:00",
    closesLabel:
      "Wed Dec 9, 2026 — 2:00 p.m. (timezone not stated in the CanadaBuys open-data record)",
    type: "tender",
    status: "Still open",
    description:
      "Heritage masonry/façade restoration to stop further deterioration of the building envelope.",
    sourceUrl:
      "https://canadabuys.canada.ca/en/tender-opportunities/tender-notice/cb-806-6332445",
  },
  {
    id: "heydon-park-renos",
    title: "Interior renovations at Heydon Park SS (TR-26-0561) — Toronto",
    buyer: "Toronto District School Board",
    location: "Heydon Park Secondary School, Toronto",
    region: "Toronto",
    trades: ["General Construction"],
    closesISO: "2026-12-16T14:00:00-05:00",
    closesLabel: "Wed Dec 16, 2026 — 2:00 p.m. EST",
    type: "tender",
    status: "Still open",
    description:
      "Interior renovations at Heydon Park Secondary School; detailed scope lives in the bid documents (the listing refers to the RFT front-end document). 12-month duration.",
    notes:
      "The closing moved: the official TDSB page now shows Dec 16 (was Dec 9) — the date above is the amended one, re-verified Dec 4, 2026. Question deadline Wed Dec 9, 2026, 12:00 p.m. EST.",
    sourceUrl:
      "https://tdsb.bidsandtenders.ca/Module/Tenders/en/Tender/Detail/a3366871-c61c-430b-bf43-4c9ef628b40f",
  },
  {
    id: "nrc-humidifier-m50",
    title: "Steam-to-electric humidifier conversion — Building M-50, Ottawa",
    buyer: "National Research Council Canada",
    location: "1200 Montreal Road, Ottawa",
    region: "Ottawa",
    trades: ["HVAC", "Electrical"],
    closesISO: "2026-12-10T14:00:00-05:00",
    closesLabel: "Thu Dec 10, 2026 — 2:00 p.m. ET",
    type: "tender",
    status: "Still open",
    description:
      "Replace steam humidifier 50HUM26 with a new electric humidifier, remove the existing steam infrastructure in the ATF C Wing, and isolate, valve and cap the associated services. A mechanical/HVAC job with an electrical component.",
    notes:
      "Amendment 003 (Nov 27) exists on this notice; the closing is unchanged.",
    sourceUrl:
      "https://canadabuys.canada.ca/en/tender-opportunities/tender-notice/cb-956-47149959",
  },
  {
    id: "edgeware-road",
    title: "South Edgeware Road construction — St. Thomas",
    buyer: "City of St. Thomas",
    location: "South Edgeware Road, St. Thomas",
    region: "St. Thomas",
    trades: ["Civil & Roads"],
    closesISO: "2026-12-16T14:00:59-05:00",
    closesLabel: "Wed Dec 16, 2026 — 2:00:59 p.m. EST",
    type: "tender",
    status: "Still open",
    description:
      "Road construction, six-month duration. The official page gives no further scope detail beyond the road name.",
    notes:
      "The closing moved: the official St. Thomas page now shows Dec 16 (was Dec 10) — the date above is the amended one, re-verified Dec 4, 2026. Question deadline Tue Dec 8, 2026, 12:00 p.m. EST.",
    sourceUrl:
      "https://stthomas.bidsandtenders.ca/Module/Tenders/en/Tender/Detail/e9de873a-7357-42bf-9fde-e44a07d791f8",
  },
  {
    id: "hazardous-waste",
    title:
      "Household hazardous waste (e-waste) collection and disposal (SPMD-26-EWAS/A) — Ontario-wide",
    buyer: "Public Services and Procurement Canada",
    location: "Ontario-wide (multiple regions of coverage)",
    region: "Ontario-wide",
    trades: ["Other Services"],
    closesISO: "2026-12-10T14:30:00-05:00",
    closesLabel: "Thu Dec 10, 2026 — 2:30 p.m. ET",
    type: "tender",
    status: "Still open",
    description:
      "As-and-when-required collection, transport and disposal of household hazardous waste/e-waste; 2-year term from Dec 21, 2026 plus three 1-year options; one contract per region.",
    sourceUrl:
      "https://canadabuys.canada.ca/en/tender-opportunities/tender-notice/cb-408-77992883",
  },
  {
    id: "mount-hope-library",
    title:
      "General contractor — Mount Hope Library renovations (C13-17-26) — Hamilton",
    buyer: "City of Hamilton",
    location: "Mount Hope Library, Hamilton",
    region: "Hamilton",
    trades: ["General Construction"],
    closesISO: "2026-12-10T15:00:59-05:00",
    closesLabel: "Thu Dec 10, 2026 — 3:00:59 p.m. EST",
    type: "tender",
    status: "NEW",
    description:
      "General contractor for renovations to the Mount Hope Library. 16-month duration.",
    notes:
      "Question deadline Mon Dec 7, 2026, 12:00 p.m. EST. Bid documents carry a $65.99 download fee.",
    sourceUrl:
      "https://hamilton.bidsandtenders.ca/Module/Tenders/en/Tender/Detail/19100d91-6381-48da-946b-d15d74ae2024",
  },
  {
    id: "grenfell-bridge",
    title: "Grenfell Dr. bridge rehabilitation — London",
    buyer: "City of London",
    location: "London",
    region: "London",
    trades: ["Civil & Roads"],
    closesISO: "2026-12-11T14:00:00-05:00",
    closesLabel: "Fri Dec 11, 2026 — 2:00 p.m. EST",
    type: "tender",
    status: "Still open",
    description:
      "Bridge rehab plus storm-sewer upgrade, new curb and gutter, sidewalks, asphalt and waterproofing.",
    notes:
      "The $40 on the page is a document download fee, not the contract value.",
    sourceUrl:
      "https://london.bidsandtenders.ca/Module/Tenders/en/Tender/Detail/a6533b00-0d99-44e7-8684-8883ede4c90e",
  },
  {
    id: "office-fitup",
    title: "Office fit-up, Phase II (EQ754-270562) — Ontario (except NCR)",
    buyer: "Public Services and Procurement Canada",
    location:
      "Ontario (except NCR) — the specific site is not stated on the official notice",
    region: "Ontario-wide",
    trades: ["General Construction"],
    closesISO: "2026-12-11T14:00:00-05:00",
    closesLabel: "Fri Dec 11, 2026 — 2:00 p.m. EST",
    type: "tender",
    status: "Still open",
    description:
      "Office fit-up construction services for a Government of Canada facility; lowest-price selection.",
    sourceUrl:
      "https://canadabuys.canada.ca/en/tender-opportunities/tender-notice/ws5855064749-doc6000377146",
  },
  {
    id: "ycdsb-mechanical",
    title:
      "Mechanical services — HVAC, boilers, refrigeration, chillers, gas fitting, plumbing & sheet metal",
    buyer: "York Catholic District School Board",
    location: "York Region schools",
    region: "York Region",
    trades: ["HVAC", "Plumbing"],
    closesISO: "2026-12-14T12:00:00-05:00",
    closesLabel: "Mon Dec 14, 2026 — 12:00 p.m. EST",
    type: "tender",
    status: "Still open",
    description:
      "A school board mechanical-services opportunity covering HVAC, boilers, refrigeration, chillers, gas fitting, plumbing and sheet metal — a 60-month vendor-partnership term, listed on the board's official bid portal (bid 2027-07-P). Addendum #1 (Nov 17) and Addendum #2 (Nov 19) exist; the closing is unchanged.",
    sourceUrl:
      "https://ycdsb.bidsandtenders.ca/Module/Tenders/en/Tender/Detail/7d667841-8bb5-4ae7-b064-8405c7027eb1",
  },
  {
    id: "peel-airport-road-pumping",
    title:
      "State-of-good-repair upgrades — Airport Road Pumping Station & Inlet Tower (2026-382T, Project 25-1955) — Brampton",
    buyer: "Region of Peel",
    location: "Airport Road Pumping Station & Inlet Tower, Brampton",
    region: "Brampton",
    trades: ["General Construction"],
    closesISO: "2026-12-14T12:00:00-05:00",
    closesLabel: "Mon Dec 14, 2026 — 12:00 p.m. ET",
    type: "tender",
    status: "NEW",
    description:
      "State-of-good-repair upgrades at the Airport Road pumping station and inlet tower.",
    notes:
      "Question deadline Tue Dec 8, 2026, 5:00 p.m. ET. Earlier listings showed a Nov 30 closing; the official portal now shows Dec 14.",
    sourceUrl:
      "https://peelregion.bidsandtenders.ca/Module/Tenders/en/Tender/Detail/ae3998ca-1f17-4afd-9914-be549a26aa38",
  },
  {
    id: "airport-ops-facilities",
    title:
      "Airport operations & facilities management — Ottawa Macdonald-Cartier Airport (RFP, WS5703372389)",
    buyer: "Public Services and Procurement Canada (for Global Affairs Canada)",
    location: "Ottawa Macdonald-Cartier International Airport",
    region: "Ottawa",
    trades: ["Other Services"],
    closesISO: "2026-12-14T14:00:00-05:00",
    closesLabel:
      "Mon Dec 14, 2026 — 2:00 p.m. (timezone not stated in the CanadaBuys open-data record)",
    type: "tender",
    status: "NEW",
    description:
      "Airport operations, facilities management and coordination of airport courtesies (greet-and-meet for foreign and Canadian dignitaries) at the Canada Reception Centre Terminal Lounge and Hangar 11.",
    notes:
      "This is a facilities-management services contract, not a construction job — relevant to facilities/operations firms. Amendment 1 (Nov 25) exists on this notice. Submissions through SAP Ariba.",
    sourceUrl:
      "https://canadabuys.canada.ca/en/tender-opportunities/tender-notice/WS5703372389-Doc5965667788",
  },
  {
    id: "glen-erin-units",
    title:
      "Unit 10C & 20C interior unit upgrade — 3477 Glen Erin Dr (2026-621T, Project PL24-WP06) — Mississauga",
    buyer: "Region of Peel",
    location: "3477 Glen Erin Dr, Mississauga",
    region: "Mississauga",
    trades: ["General Construction"],
    closesISO: "2026-12-15T12:00:00-05:00",
    closesLabel: "Tue Dec 15, 2026 — 12:00 p.m. ET",
    type: "tender",
    status: "NEW",
    description:
      "Interior unit upgrade of Units 10C and 20C. 12-month duration.",
    notes:
      "Question deadline Tue Dec 8, 2026, 12:00 p.m. ET. The closing was amended from Dec 11 to Dec 15 — the date above is the amended one.",
    sourceUrl:
      "https://peelregion.bidsandtenders.ca/Module/Tenders/en/Tender/Detail/976bcd66-b016-4b86-b451-e78391ebe684",
  },
  {
    id: "iceland-washroom",
    title: "New permanent washroom building — Iceland Cricket Grounds, Mississauga",
    buyer: "City of Mississauga",
    location: "Iceland South / Redbrush Park, Mississauga",
    region: "Mississauga",
    trades: ["General Construction"],
    closesISO: "2026-12-15T14:00:00-05:00",
    closesLabel: "Tue Dec 15, 2026 — 2:00 p.m. EST",
    type: "tender",
    status: "Still open",
    description:
      "Build a new washroom structure (two all-gender barrier-free washrooms, one universal washroom, service room) plus site-service connections.",
    sourceUrl:
      "https://mississauga.bidsandtenders.ca/Module/Tenders/en/Tender/Detail/54defab4-74c9-47bb-aff2-0ac453215c7a/",
  },
  {
    id: "mississauga-landscaping-equipment",
    title:
      "Supply & delivery of small landscaping equipment (PRC005624) — Mississauga",
    buyer: "City of Mississauga",
    location: "Mississauga",
    region: "Mississauga",
    trades: ["Landscaping"],
    closesISO: "2026-12-15T14:00:00-05:00",
    closesLabel: "Tue Dec 15, 2026 — 2:00 p.m. EST",
    type: "tender",
    status: "Still open",
    description:
      "60-month supply arrangement for commercial, professional-grade small landscaping equipment as the City transitions to a battery-powered fleet — equipment, batteries, chargers, accessories, warranty and repairs for parks, sports fields, cemeteries and marinas.",
    sourceUrl:
      "https://mississauga.bidsandtenders.ca/Module/Tenders/en/Tender/Detail/408ecc7c-a855-45a5-b5e1-3eafa2940072",
  },
  {
    id: "woodward-valves",
    title:
      "Pre-treatment isolation valves & raw water control valve flowmeter — Woodward Ave Water Treatment Plant (C13-03-26) — Hamilton",
    buyer: "City of Hamilton",
    location: "Woodward Avenue Water Treatment Plant, Hamilton",
    region: "Hamilton",
    trades: ["Plumbing", "General Construction"],
    closesISO: "2026-12-15T15:00:59-05:00",
    closesLabel: "Tue Dec 15, 2026 — 3:00:59 p.m. EST",
    type: "tender",
    status: "NEW",
    description:
      "Contractor required for pre-treatment isolation valves and a raw water control valve flowmeter at the water treatment plant. 14-month duration.",
    notes:
      "Question deadline Thu Dec 10, 2026, 11:59 p.m. EST. Bid documents carry a $65.99 download fee.",
    sourceUrl:
      "https://hamilton.bidsandtenders.ca/Module/Tenders/en/Tender/Detail/20452824-e607-4388-bc83-dc12a93388da",
  },
  {
    id: "tank-waste-removal",
    title: "Underground tank waste removal (W0125-27WR13) — CFB Petawawa / Trenton",
    buyer: "Department of National Defence",
    location: "CFB Petawawa, Trenton, Ontario",
    region: "Eastern Ontario",
    trades: ["Other Services"],
    closesISO: "2026-12-16T14:00:00-05:00",
    closesLabel:
      "Wed Dec 16, 2026 — 2:00 p.m. (timezone not stated in the CanadaBuys open-data record)",
    type: "tender",
    status: "NEW",
    description:
      "Removal of waste from underground tanks, with all work complete by Jan 31, 2027. Submissions through SAP Ariba.",
    sourceUrl:
      "https://canadabuys.canada.ca/en/tender-opportunities/tender-notice/WS6005777796-Doc6007526244",
  },
  {
    id: "francois-dupuis-prequal",
    title:
      "Pre-qualification: new Francois Dupuis District Park construction — Ottawa",
    buyer: "City of Ottawa",
    location: "2263 Portobello St, Ottawa",
    region: "Ottawa",
    trades: ["General Construction", "Landscaping"],
    closesISO: "2026-12-16T15:00:00-05:00",
    closesLabel: "Wed Dec 16, 2026 — 3:00 p.m. EST",
    type: "tender",
    status: "Still open",
    description:
      "This is a pre-qualification, not the tender itself — qualify now to be in line for the park construction work.",
    sourceUrl:
      "https://www.merx.com/cityofottawa/solicitations/open-bids/IWS-IS-DCFB-CF001403-Francois-Dupuis-District-Park/0000336939?origin=1&purchasingGroupId=149352201",
  },
  {
    id: "peel-police-hq",
    title:
      "Interior renovations — Peel Regional Police Headquarters, 7150 Mississauga Rd (2026-627P) — Mississauga",
    buyer: "Region of Peel",
    location: "7150 Mississauga Road, Mississauga",
    region: "Mississauga",
    trades: ["General Construction"],
    closesISO: "2026-12-17T12:00:00-05:00",
    closesLabel: "Thu Dec 17, 2026 — 12:00 p.m. EST",
    type: "tender",
    status: "NEW",
    description:
      "Interior renovations at Peel Regional Police Headquarters. 4-month duration.",
    notes: "Question deadline Fri Dec 11, 2026, 12:00 p.m. EST.",
    sourceUrl:
      "https://peelregion.bidsandtenders.ca/Module/Tenders/en/Tender/Detail/5f3fc73e-4a91-4c3d-bbc1-427a60170be6",
  },
  {
    id: "nassau-mills-dam",
    title: "Nassau Mills Dam at Lock 22 replacement — Peterborough",
    buyer: "Public Services and Procurement Canada",
    location: "3779 Nassau Mills Rd, Peterborough (Trent–Severn Waterway)",
    region: "Peterborough",
    trades: ["Civil & Roads"],
    closesISO: "2026-12-17T14:00:00-05:00",
    closesLabel: "Thu Dec 17, 2026 — 2:00 p.m. EST",
    type: "tender",
    status: "Still open",
    description: "Design and construction services to replace the dam.",
    notes:
      "The closing moved: Amendment 011 extended it from Dec 3 to Dec 17 — the date above is the amended one. The mandatory site visit was Oct 15, 2026 — already past — and bidders who missed it may not be able to bid.",
    sourceUrl:
      "https://canadabuys.canada.ca/en/tender-opportunities/tender-notice/WS5881296127-Doc5881315907",
  },
  {
    id: "westlake-hall-drains",
    title:
      "Westlake Hall sanitary & stormwater drains replacement (EQ754-270900) — Kingston",
    buyer: "Public Services and Procurement Canada",
    location: "Westlake Hall, 446–466 Union Street, Kingston",
    region: "Kingston",
    trades: ["Plumbing"],
    closesISO: "2026-12-17T14:00:00-05:00",
    closesLabel: "Thu Dec 17, 2026 — 2:00 p.m. EST",
    type: "tender",
    status: "NEW",
    description: "Sanitary and stormwater drain replacement at Westlake Hall.",
    notes: "Optional site visit Mon Dec 7, 2026, 11:00 a.m. EST.",
    sourceUrl:
      "https://canadabuys.canada.ca/en/tender-opportunities/tender-notice/WS6003445778-Doc6003484500",
  },
  {
    id: "chapelview-garage",
    title: "Chapelview garage repairs (2026-652T, Project 26206) — Brampton",
    buyer: "Region of Peel",
    location: "Chapelview, 16 John Street, Brampton",
    region: "Brampton",
    trades: ["General Construction"],
    closesISO: "2026-12-18T12:00:00-05:00",
    closesLabel: "Fri Dec 18, 2026 — 12:00 p.m. ET",
    type: "tender",
    status: "NEW",
    description: "Parking garage repairs at Chapelview.",
    notes: "Question deadline Mon Dec 14, 2026, 12:00 p.m. ET.",
    sourceUrl:
      "https://peelregion.bidsandtenders.ca/Module/Tenders/en/Tender/Detail/90cb8d75-1c53-4ea9-9484-5f6724b26bc4",
  },
  {
    id: "jordan-farm-retrofit",
    title: "Jordan Research Farm Building 30 retrofit (EQ754-270345) — Jordan, Niagara",
    buyer:
      "Public Services and Procurement Canada (for Agriculture and Agri-Food Canada)",
    location: "Jordan Research Farm, Jordan, Ontario",
    region: "Niagara",
    trades: ["General Construction", "HVAC", "Electrical"],
    closesISO: "2026-12-18T14:00:00-05:00",
    closesLabel: "Fri Dec 18, 2026 — 2:00 p.m. EST",
    type: "tender",
    status: "NEW",
    description:
      "Retrofit of Building 30: interior and exterior modifications, two walk-in refrigerators, mechanical and electrical upgrades, and a standby diesel generator.",
    notes: "Optional site visit Wed Dec 10, 2026, 10:00 a.m. EST.",
    sourceUrl:
      "https://canadabuys.canada.ca/en/tender-opportunities/tender-notice/WS6003769993-Doc6003799161",
  },
  {
    id: "clarington-assessments",
    title:
      "Corporate facilities building condition assessments, electrical load-capacity & decarbonization study (RFP2026-9) — Clarington",
    buyer: "Municipality of Clarington",
    location: "40 municipal facilities, Clarington",
    region: "Durham",
    trades: ["Electrical"],
    closesISO: "2026-12-21T14:00:00-05:00",
    closesLabel: "Mon Dec 21, 2026 — 2:00 p.m. EST",
    type: "tender",
    status: "Still open",
    description:
      "Building condition assessments, electrical load-capacity assessments and a decarbonization implementation study. 12-month term.",
    notes:
      "This is a professional-services/consulting study, not a construction job — relevant to electrical/energy consultants rather than trades. The closing moved from Dec 9 to Dec 21 — the date above is the amended one. Question deadline Dec 15, 2026.",
    sourceUrl:
      "https://clarington.bidsandtenders.ca/Module/Tenders/en/Tender/Detail/af5e1f6f-19d7-4416-9a9a-72e533f22d06",
  },
  {
    id: "cadss-majaid-trenton",
    title:
      "New CADSS/MAJAID facility — request for expression of interest, step 1 (TRS18081_73944) — Trenton",
    buyer: "Defence Construction Canada",
    location: "8 Wing, CFB Trenton, Ontario",
    region: "Trenton",
    trades: ["General Construction"],
    closesISO: "2026-12-21T14:00:00-05:00",
    closesLabel:
      "Mon Dec 21, 2026 — 2:00 p.m. (timezone not stated in the CanadaBuys open-data record)",
    type: "tender",
    status: "NEW",
    description:
      "Expression of interest from general contractors to build a new 1,554 m² warehouse and operations facility for the Combat Aerial Delivery Support Section / Major Air Disaster unit — parachute inspection, drying, preparation and packing, admin, storage, a carpentry shop, a 20-tonne overhead bridge crane and a parachute drying tower.",
    notes:
      "This is step 1 of a two-step process: only firms that express interest by this date will be invited to the tender phase (~January 2027).",
    value:
      "Rough order-of-magnitude estimate: ~$12.5 million, per the notice. DCC is sponsoring security-clearance (DOS) applications for firms that don't hold one.",
    sourceUrl:
      "https://www.merx.com/public/solicitations/4205294574/abstract?language=EN",
  },
  {
    id: "hamilton-arena-refrigeration",
    title:
      "Preventative maintenance & demand services — refrigeration, dehumidification & gas monitoring equipment for arenas (C11-35-26) — Hamilton",
    buyer: "City of Hamilton",
    location: "Arenas across Hamilton",
    region: "Hamilton",
    trades: ["HVAC"],
    closesISO: "2026-12-21T15:00:59-05:00",
    closesLabel: "Mon Dec 21, 2026 — 3:00:59 p.m. EST",
    type: "tender",
    status: "NEW",
    description:
      "Preventative maintenance and demand services for refrigeration, dehumidification and gas-monitoring equipment at City arenas. 60-month term.",
    notes:
      "Question deadline Wed Dec 16, 2026, 12:00 p.m. EST. Bid documents carry a $65.99 download fee.",
    sourceUrl:
      "https://hamilton.bidsandtenders.ca/Module/Tenders/en/Tender/Detail/cd7e12dc-3167-40e7-b818-9694759ea01e",
  },
  {
    id: "janitorial-walkley",
    title: "Janitorial services — Walkley Rd Admiral Building (EJ196-260987) — Ottawa",
    buyer: "Public Services and Procurement Canada",
    location: "2074 and 2086 Walkley Road, Ottawa",
    region: "Ottawa",
    trades: ["Other Services"],
    closesISO: "2026-12-22T14:00:00-05:00",
    closesLabel: "Tue Dec 22, 2026 — 2:00 p.m. EST",
    type: "tender",
    status: "NEW",
    description:
      "Janitorial services (all labour, material and equipment) for the Admiral Building. Contract start May 1, 2027.",
    notes:
      "The mandatory site visit is Tue Dec 2, 2026, 10:30 a.m. EST, and bidders had to confirm attendance by Nov 25, 2026 — already past — so a reader who did not confirm cannot bid. Amendment 1 (Nov 17) exists on this notice.",
    sourceUrl:
      "https://canadabuys.canada.ca/en/tender-opportunities/tender-notice/WS5616302123-Doc5670963856",
  },
  {
    id: "overhead-doors-shirleys-bay",
    title: "Overhead doors maintenance — Shirley's Bay (EJ196-251407) — Ottawa",
    buyer: "Public Services and Procurement Canada",
    location: "Shirley's Bay, Ottawa",
    region: "Ottawa",
    trades: ["Other Services"],
    closesISO: "2026-12-22T14:00:00-05:00",
    closesLabel: "Tue Dec 22, 2026 — 2:00 p.m. EST",
    type: "tender",
    status: "NEW",
    description:
      "Overhead doors maintenance at Shirley's Bay. No site visit is listed on the notice.",
    sourceUrl:
      "https://canadabuys.canada.ca/en/tender-opportunities/tender-notice/WS5967738782-Doc5973178348",
  },
  {
    id: "elevator-queenston",
    title:
      "Elevator modernization — two passenger elevators, 831 Queenston Rd (1105 / 26-11-CAI-VP34) — Hamilton",
    buyer: "Victoria Park Community Homes",
    location: "831 Queenston Road, Hamilton",
    region: "Hamilton",
    trades: ["Other Services", "Electrical"],
    closesISO: "2026-12-22T16:00:00-05:00",
    closesLabel: "Tue Dec 22, 2026 — 4:00 p.m. EST",
    type: "tender",
    status: "NEW",
    description:
      "Complete modernization of two passenger elevators: replacement of elevator equipment, controls, door systems, electrical and safety components, cab upgrades, fire alarm and emergency power integration, testing, commissioning, TSSA approvals, and associated maintenance services.",
    notes:
      "Question deadline Wed Dec 9, 2026, 4:00 p.m. EST. Submissions are by email to the buyer (capital@vpch.com), not through a portal.",
    sourceUrl:
      "https://vpch.bidsandtenders.ca/Module/Tenders/en/Tender/Detail/e087fe84-d31e-4e13-b147-73b1e534fbe1",
  },
  {
    id: "john-foote-armoury",
    title:
      "John Foote Armoury recapitalization — Construction Manager at Risk (TT25CM01-88062) — Hamilton",
    buyer: "Defence Construction Canada",
    location: "John Foote Armoury, 200 James St N, Hamilton",
    region: "Hamilton",
    trades: ["General Construction"],
    closesISO: "2026-12-23T14:00:00-05:00",
    closesLabel: "Wed Dec 23, 2026 — 2:00 p.m. EST",
    type: "tender",
    status: "NEW",
    description:
      "Construction Management at Risk for a multi-project recapitalization program at the John Foote Armoury, under a single CCDC 5B contract covering pre-construction, construction, cost control and post-construction services.",
    notes:
      "The contract includes an Indigenous Benefits Plan, and the selected manager must hold a valid Designated Organization Screening. The recommended site visit was Nov 23, 2026 — already past. Proposals through the MERX Electronic Bidding System.",
    value: "Estimated construction cost: ~$110 million, per the notice",
    sourceUrl:
      "https://www.merx.com/public/solicitations/4194601467/abstract?language=EN",
  },
  // ---- Long-window opportunities (Issue #3) ----
  {
    id: "dcc-kingston-facilities-apn",
    title:
      "Defence Construction Canada advance notice: Facilities Maintenance & Support Services, CFB Kingston",
    buyer: "Defence Construction Canada",
    location: "CFB Kingston (plus armouries in Brockville and Cornwall)",
    region: "Ontario-wide",
    trades: ["General Construction", "HVAC", "Electrical", "Plumbing"],
    closesISO: "2026-12-29T14:00:00-05:00",
    closesLabel:
      "Response by Tue Dec 29, 2026, 2:00 p.m. (timezone not stated in the CanadaBuys open-data record)",
    type: "long-window",
    status: "NEW",
    description:
      "Not a bid yet — an advance procurement notice for a facilities maintenance contract covering ~130 buildings across 6 sites (Kingston, plus armouries in Brockville and Cornwall). Anticipated posting: February 2027. Services span HVACR, electrical, plumbing, fire detection and suppression, elevators and lifting systems, overhead cranes and hoists, generators and UPS, and roofs and interior repairs.",
    notes:
      "Anticipated security requirement is Facility Security Clearance (Secret); DCC sponsorship through its Industrial Security Program is the early step.",
    value:
      "Approximate estimate of $40 million for 5 years, with 6 optional years at ~$8M/year — ~$90 million over 11 years, per the notice",
    sourceUrl:
      "https://www.merx.com/dcc/solicitations/open-bids/APN_FACILITIES-MAINTENANCE-SUPPORT-SERVICES-CFB-KINGSTON-ONTARIO/0000338558?origin=0",
  },
  {
    id: "dcc-kingston-hvac-apn",
    title:
      "Defence Construction Canada advance notice: ITM & minor repair of HVAC and chiller systems, CFB Kingston",
    buyer: "Defence Construction Canada",
    location:
      "CFB Kingston, Royal Military College, Fort Frontenac, Kingston and Brockville Armouries",
    region: "Kingston",
    trades: ["HVAC"],
    closesISO: "2026-12-30T14:00:00-05:00",
    closesLabel:
      "Response by Wed Dec 30, 2026, 2:00 p.m. (timezone not stated in the CanadaBuys open-data record)",
    type: "long-window",
    status: "NEW",
    description:
      "Also an advance notice, not a bid: inspection, testing, maintenance and minor repair of HVAC and chiller systems at CFB Kingston, including the Royal Military College, Fort Frontenac, and the Kingston and Brockville Armouries — Daikin, Smardt, Trane and McQuay chillers, air handling units, condensing units and exhaust fans. Anticipated posting: February 2027. One firm, 2 years plus three 1-year options.",
    notes:
      "Anticipated security requirement is Facility Security Clearance (Secret); DCC sponsorship is the early step.",
    value:
      "Approximate estimate: $1.58 million, up to $3.95 million, per the notice",
    sourceUrl:
      "https://www.merx.com/public/solicitations/4209394052/abstract?language=EN",
  },
  {
    id: "dcc-borden-quarters",
    title:
      "Defence Construction Canada advance notice: Training Quarters Buildings 2 & 3, CFB Borden",
    buyer: "Defence Construction Canada",
    location: "CFB Borden",
    region: "Ontario-wide",
    trades: ["General Construction"],
    closesISO: "2026-12-22T14:00:00-05:00",
    closesLabel: "Response by Tue Dec 22, 2026, 2:00 p.m. EST",
    type: "long-window",
    status: "Still open",
    description:
      "Not a bid yet — an advance procurement notice for two new five-storey training quarters buildings at CFB Borden. Anticipated Step 1 (expression of interest) posting: January 2027; Step 2 (tender): February 2027. The action now is security clearance: the contracts will require Designated Organization Screening, and DCC is offering sponsorship through its Industrial Security Program so contractors can start the clearance process early. Sub-trade and supplier packages will follow a project this size.",
    value: "Approximate estimate of $168 million for both buildings, per the notice",
    sourceUrl:
      "https://www.merx.com/public/solicitations/4194579805/abstract?language=EN",
  },
  {
    id: "dcc-hangar-ottawa",
    title:
      "Defence Construction Canada advance notice: Maintenance & Storage Hangar (Modified Design-Build), Ottawa",
    buyer: "Defence Construction Canada",
    location: "Ottawa region",
    region: "Ottawa",
    trades: ["General Construction"],
    closesISO: "2027-01-05T14:00:00-05:00",
    closesLabel: "Response by Tue Jan 5, 2027, 2:00 p.m. EST",
    type: "long-window",
    status: "Still open",
    description:
      "Also an advance notice, not a bid: design and construction of a purpose-built aircraft maintenance and storage hangar facility in the Ottawa region. Anticipated posting: Winter 2027. Anticipated security requirement is Facility Security Clearance (Secret); DCC sponsorship through its Industrial Security Program is the early step, and proponents will need an Indigenous Benefits Plan.",
    value:
      "Estimated at $180M–$220M (with possible additional scope estimated at $120M), per the notice",
    sourceUrl:
      "https://www.merx.com/public/solicitations/4075364466/abstract?language=EN",
  },
  {
    id: "dcc-source-lists",
    title:
      "Defence Construction Canada — Open Construction Source Lists (Ontario bases)",
    buyer: "Defence Construction Canada",
    location:
      "Borden, Petawawa, Kingston, 8 Wing Trenton, ASU Toronto/GTA, and North Bay",
    region: "Ontario-wide",
    trades: ["General Construction"],
    closesISO: "2029-03-31T14:00:00-04:00",
    closesLabel: "Lists run Apr 1, 2026 – Mar 31, 2029",
    type: "long-window",
    status: "Still open",
    description:
      "Per the notices, these lists are used to tender construction work with an estimated value of $10 million and below, for Apr 1, 2026 – Mar 31, 2029. Bidding runs through MERX (active MERX account required; fees may apply, per the notices).",
    sourceUrl:
      "https://www.merx.com/public/solicitations/3776296410/abstract?language=EN",
  },
];

export const TRADE_OPTIONS: string[] = Array.from(
  new Set(TENDERS.flatMap((t) => t.trades)),
).sort();

export const REGION_OPTIONS: string[] = Array.from(
  new Set(TENDERS.map((t) => t.region)),
).sort();
