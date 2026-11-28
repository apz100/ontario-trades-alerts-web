// Tender board data — transcribed from files/issue-2-draft.md (Issue #2, week of
// Nov 23, 2026). Every deadline, amount, and official link comes from that
// verified draft; nothing here is invented. Trade/region tags are our own
// categorisation for filtering only. closesISO is used only for
// deadline-first sorting; closesLabel is the exact wording from the draft.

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
    id: "mcallister-park",
    title: "New park construction — 160 McAllister Road, Toronto",
    buyer: "City of Toronto",
    location: "160 McAllister Road, Toronto",
    region: "Toronto",
    trades: ["General Construction", "Landscaping"],
    closesISO: "2026-11-30T12:00:00-05:00",
    closesLabel: "Mon Nov 30, 2026 — 12:00 noon (timezone not stated on the official portal)",
    type: "tender",
    status: "NEW",
    description:
      "Build a new park: concrete and asphalt paving, playground, fitness equipment, pickleball courts, water play, site furnishings and landscaping.",
    sourceUrl:
      "https://www.toronto.ca/business-economy/doing-business-with-the-city/searching-bidding-on-city-contracts/toronto-bids-portal/#gensearch/9ea642fb-fb7f-4b8c-8b33-91d2e90b569a",
  },
  {
    id: "weston-road",
    title: "Major road resurfacing & bikeway construction — Weston Road, Toronto",
    buyer: "City of Toronto",
    location: "Weston Road, 70 m south of Lanyard Road to Steeles Avenue West, Toronto",
    region: "Toronto",
    trades: ["Civil & Roads"],
    closesISO: "2026-11-30T12:00:00-05:00",
    closesLabel: "Mon Nov 30, 2026 — 12:00 noon (timezone not stated on the official portal)",
    type: "tender",
    status: "NEW",
    description:
      "Resurfacing, bikeway construction, pedestrian crossings, curb and sidewalk, intersection improvements and traffic signals.",
    sourceUrl:
      "https://www.toronto.ca/business-economy/doing-business-with-the-city/searching-bidding-on-city-contracts/toronto-bids-portal/#gensearch/b2e928ce-a6f0-4275-97fb-24ced114ab0f",
  },
  {
    id: "utility-cuts-toronto",
    title: "Permanent restoration of utility cuts & infrastructure maintenance repairs — Toronto",
    buyer: "City of Toronto",
    location: "Transportation Services, Wards 6, 8, 15, 16, 17 and 18, Toronto",
    region: "Toronto",
    trades: ["Civil & Roads"],
    closesISO: "2026-11-30T12:00:00-05:00",
    closesLabel: "Mon Nov 30, 2026 — 12:00 noon (timezone not stated on the official portal)",
    type: "tender",
    status: "NEW",
    description:
      "Permanent restoration of utility cuts and infrastructure maintenance repairs — roads, sidewalks, curbs, driveways, sidewalk accessibility ramps and boulevards.",
    sourceUrl:
      "https://www.toronto.ca/business-economy/doing-business-with-the-city/searching-bidding-on-city-contracts/toronto-bids-portal/#gensearch/27a0b525-d580-4f6e-82fb-adbd207ea2cc",
  },
  {
    id: "cfb-kingston-equipment",
    title: "Heavy construction equipment rental — snow & ice control, CFB Kingston",
    buyer: "Department of National Defence",
    location: "10 Apprentice St, Kingston",
    region: "Kingston",
    trades: ["Snow & Ice"],
    closesISO: "2026-11-30T14:00:00-05:00",
    closesLabel:
      "Mon Nov 30, 2026 — 2:00 p.m. EST (per CanadaBuys-sourced mirrors re-checked Nov 27; the official CanadaBuys page text fetched Nov 27 did not show the time)",
    type: "tender",
    status: "NEW",
    description:
      "Rental of heavy construction equipment for snow and ice control, Dec 15, 2026 – Mar 31, 2027.",
    notes:
      "This is an RFP against a supply arrangement (selective), not an open call.",
    sourceUrl:
      "https://canadabuys.canada.ca/en/tender-opportunities/tender-notice/cb-796-1092669",
  },
  {
    id: "cfia-plumbing",
    title: "Plumbing services — Ottawa Laboratory (Fallowfield)",
    buyer: "Canadian Food Inspection Agency",
    location: "Ottawa",
    region: "Ottawa",
    trades: ["Plumbing"],
    closesISO: "2026-12-01T14:00:00-05:00",
    closesLabel: "Tue Dec 1, 2026 — 2:00 p.m. (timezone not stated in the official addendum)",
    type: "tender",
    status: "Still open",
    description:
      "Plumbing services for CFIA's Ottawa Laboratory Fallowfield, under an estimated 16-month contract starting Dec 1, 2026. Closing was extended to Dec 1 by Addendum 5.",
    notes:
      "This procurement is conditionally set aside for Indigenous businesses — it's open to everyone, but if two or more Indigenous businesses bid, the set-aside applies. Security requirements apply.",
    sourceUrl:
      "https://canadabuys.canada.ca/en/tender-opportunities/tender-notice/cb-289-86328623",
  },
  {
    id: "womens-residence-netzero",
    title: "Net Zero renovations — Women's Residence / Women's Municipal Shelter, 674 Dundas St. W., Toronto",
    buyer: "City of Toronto",
    location: "674 Dundas St. W., Toronto",
    region: "Toronto",
    trades: ["General Construction"],
    closesISO: "2026-12-03T12:00:00-05:00",
    closesLabel: "Thu Dec 3, 2026 — 12:00 noon (timezone not stated on the official portal)",
    type: "tender",
    status: "NEW",
    description:
      "Net Zero renovations to the existing four-storey Women's Residence / Women's Municipal Shelter, to meet the TransformTO Net Zero Strategy. Experience/qualification requirements apply.",
    notes:
      "The mandatory site meeting was Nov 5, 2026 — already past — and non-attendance makes a bid non-compliant, per the official page.",
    sourceUrl:
      "https://www.toronto.ca/business-economy/doing-business-with-the-city/searching-bidding-on-city-contracts/toronto-bids-portal/#gensearch/144d0423-64b8-4aaf-925b-f0395bd236b1",
  },
  {
    id: "navy-hall-washroom",
    title: "Navy Hall National Historic Site washroom renovation — Niagara-on-the-Lake",
    buyer: "Parks Canada Agency",
    location: "305 Ricardo St, Niagara-on-the-Lake",
    region: "Niagara",
    trades: ["General Construction"],
    closesISO: "2026-12-03T14:00:00-05:00",
    closesLabel: "Thu Dec 3, 2026 — 2:00 p.m. (timezone not stated in the CanadaBuys open-data record)",
    type: "tender",
    status: "NEW",
    description:
      "General contractor to expand and upgrade the building's existing washroom facilities; work complete by Mar 31, 2027. Indigenous Participation Plan criteria apply. Bids by fax/email only — Parks Canada is not accepting bids via SAP Ariba for this one.",
    sourceUrl:
      "https://canadabuys.canada.ca/en/tender-opportunities/tender-notice/cb-66-94748913",
  },
  {
    id: "nassau-mills-dam",
    title: "Nassau Mills Dam at Lock 22 replacement — Peterborough",
    buyer: "Public Services and Procurement Canada",
    location: "3779 Nassau Mills Rd, Peterborough (Trent–Severn Waterway)",
    region: "Peterborough",
    trades: ["Civil & Roads"],
    closesISO: "2026-12-03T14:00:00-05:00",
    closesLabel: "Thu Dec 3, 2026 — 2:00 p.m. EST",
    type: "tender",
    status: "NEW",
    description: "Design and construction services to replace the dam.",
    notes:
      "The mandatory site visit was Oct 15, 2026 — already past — and bidders who missed it may not be able to bid.",
    sourceUrl:
      "https://canadabuys.canada.ca/en/tender-opportunities/tender-notice/WS5881296127-Doc5881315907",
  },
  {
    id: "dnd-ups-chillers",
    title: "Preventative maintenance — UPS & chillers (includes Carleton University, Ottawa)",
    buyer: "Department of National Defence",
    location: "One of four sites is in Ottawa",
    region: "Ottawa",
    trades: ["HVAC", "Electrical"],
    closesISO: "2026-12-04T14:00:00-05:00",
    closesLabel:
      "Fri Dec 4, 2026 — 2:00 p.m. (per the CanadaBuys open-data record; timezone not shown there — the exact closing is set in the SAP Business Network event)",
    type: "tender",
    status: "Still open",
    description:
      "Preventative maintenance on uninterruptible power supplies (UPS) and chillers at four sites: 408 Squadron Edmonton, VSIM Carleton University in Ottawa, 430 Squadron Val Cartier, and 403 Squadron Gagetown. The Ottawa site makes this relevant to Ottawa-area HVAC/electrical shops willing to service the other sites too.",
    sourceUrl:
      "https://canadabuys.canada.ca/en/tender-opportunities/tender-notice/cb-513-83283249",
  },
  {
    id: "diptera-unit",
    title: "New Diptera Collections Consolidation Unit — Ottawa Central Experimental Farm",
    buyer: "Agriculture and Agri-Food Canada",
    location: "K.W. Neatby Building, Room 4110, 960 Carling Ave, Ottawa",
    region: "Ottawa",
    trades: ["General Construction"],
    closesISO: "2026-12-04T14:00:00-05:00",
    closesLabel: "Fri Dec 4, 2026 — 2:00 p.m. (timezone not stated in the CanadaBuys open-data record)",
    type: "tender",
    status: "NEW",
    description:
      "Build a new environmentally-controlled collections unit for irreplaceable specimens.",
    notes:
      "The mandatory site visit was Wed Nov 26 — already past — and bidders who missed it may not be able to bid.",
    sourceUrl:
      "https://canadabuys.canada.ca/en/tender-opportunities/tender-notice/cb-387-2651855",
  },
  {
    id: "monavenir-hvac-engineering",
    title: "Mechanical engineering services for HVAC upgrades at five Ontario schools (RFQ 2026-123)",
    buyer: "Conseil scolaire catholique MonAvenir",
    location: "Schools in Toronto, Aurora, Hamilton, Etobicoke, Brantford",
    region: "Greater Toronto Area",
    trades: ["HVAC"],
    closesISO: "2026-12-04T14:00:00-05:00",
    closesLabel: "Fri Dec 4, 2026 — 2:00 p.m. EST",
    type: "tender",
    status: "NEW",
    description:
      "Mechanical engineering support for HVAC upgrades at five schools.",
    notes:
      "This is engineering services, not a construction job — relevant to mechanical engineering firms, not installers. The mandatory site visits were Nov 23–24 — already past (Notre-Dame and Monseigneur-Bourgeois Nov 23; Jacques-Cartier, Jeunes sans frontières and La-Belle-Prairie Nov 24).",
    sourceUrl:
      "https://cscmonavenir.bidsandtenders.ca/Module/Tenders/en/Tender/Detail/5d73dfea-a9e2-4b6a-a298-d43e074d14ec",
  },
  {
    id: "york-culvert",
    title: "Culvert & pipe design and rehabilitation — York Region",
    buyer: "Region of York",
    location: "Various locations, York Region",
    region: "York Region",
    trades: ["Civil & Roads"],
    closesISO: "2026-12-07T13:00:00-05:00",
    closesLabel: "Mon Dec 7, 2026 — 1:00 p.m. EST",
    type: "tender",
    status: "Still open",
    description:
      "Replacement, design and/or rehabilitation of various culverts, performed during the 2027 construction season.",
    notes:
      "The official page's mandatory requirements include OHSMS certification and a bid bond of at least 10%.",
    sourceUrl:
      "https://york.bidsandtenders.ca/Module/Tenders/en/Tender/Detail/673c377f-28e5-4534-b31a-0dde9721022a",
  },
  {
    id: "arena-refrigeration",
    title: "Arena refrigeration equipment upgrades — Rennie Park, Giovanni Caboto & Central Arena, Toronto",
    buyer: "City of Toronto — Parks, Forestry & Recreation",
    location: "Toronto",
    region: "Toronto",
    trades: ["HVAC"],
    closesISO: "2026-12-07T12:00:00-05:00",
    closesLabel: "Mon Dec 7, 2026 — 12:00 noon (timezone not stated on the official portal)",
    type: "tender",
    status: "NEW",
    description:
      "Refrigeration equipment upgrades plus miscellaneous mechanical, electrical and lighting repairs at three arenas.",
    notes:
      "Pre-qualified firms only — the official page lists four eligible firms under the qualification (373044 Ontario Ltd. o/a Trans Canada Construction 2; Black & McDonald Ltd.; CIMCO Refrigeration; Johnson Controls Canada LP). Mandatory site meeting was Fri Nov 27, 2026, 10:00 a.m. at Central Arena — already past.",
    sourceUrl:
      "https://www.toronto.ca/business-economy/doing-business-with-the-city/searching-bidding-on-city-contracts/toronto-bids-portal/#gensearch/5d1fd793-7722-474e-98de-df589f14d0b7",
  },
  {
    id: "nrc-m54",
    title: "Parking lot, watermain & storm rehabilitation — Building M-54, Ottawa",
    buyer: "National Research Council Canada",
    location: "1200 Montreal Road, Ottawa",
    region: "Ottawa",
    trades: ["Civil & Roads"],
    closesISO: "2026-12-07T14:00:00-05:00",
    closesLabel: "Mon Dec 7, 2026 — 2:00 p.m. ET",
    type: "tender",
    status: "Still open",
    description:
      "Parking lot, watermain and storm rehabilitation at NRC's M-54 building.",
    notes:
      "The mandatory site visits were Nov 10 and Nov 12 — already past — so a reader who did not attend one cannot bid.",
    sourceUrl:
      "https://canadabuys.canada.ca/en/tender-opportunities/tender-notice/cb-654-30369994",
  },
  {
    id: "halton-roofing-prequal",
    title: "Pre-qualification: roofing contractors — Region of Halton",
    buyer: "Region of Halton",
    location: "Halton Region",
    region: "Halton",
    trades: ["Roofing"],
    closesISO: "2026-12-07T14:00:59-05:00",
    closesLabel: "Mon Dec 7, 2026 — 2:00:59 p.m. EST",
    type: "tender",
    status: "NEW",
    description:
      "Pre-qualification (RFPQ) for roofing work at public works facilities, 20-month term. This is a pre-qualification, not a single roofing job — qualify now to be invited to bid on facility roofing work.",
    sourceUrl:
      "https://haltonregion.bidsandtenders.ca/Module/Tenders/en/Tender/Detail/65ad7647-6ea0-40ca-b289-59ff5c030b69",
  },
  {
    id: "lakehead-fire-alarm",
    title: "Fire alarm replacement — Lakehead University, Thunder Bay",
    buyer: "Lakehead University",
    location: "955 Oliver Rd, Thunder Bay",
    region: "Thunder Bay",
    trades: ["Electrical"],
    closesISO: "2026-12-07T16:00:00-05:00",
    closesLabel: "Mon Dec 7, 2026 — 4:00 p.m. EST",
    type: "tender",
    status: "NEW",
    description:
      "Fire alarm system upgrades in the University Center, Centennial Building, Powerhouse, and Greenhouse, 12-month term. Addendum #1 dated Nov 18, 2026.",
    notes: "The mandatory site visit was Nov 16, 2026 — already past.",
    sourceUrl:
      "https://lakeheadu.bidsandtenders.ca/Module/Tenders/en/Tender/Detail/e96fd534-b20a-4a27-be62-9654c7070eee",
  },
  {
    id: "east-gwillimbury-security",
    title: "Security system & exterior motorized gates replacement — East Gwillimbury",
    buyer: "Region of York",
    location: "80 Bales Drive East, East Gwillimbury",
    region: "York Region",
    trades: ["Electrical"],
    closesISO: "2026-12-08T13:00:00-05:00",
    closesLabel: "Tue Dec 8, 2026 — 1:00 p.m. EST",
    type: "tender",
    status: "Still open",
    description:
      "Replace the existing security system (access control and cameras) and the exterior gates to the secure parking area with motorized vertical pivot gates. 7-month term.",
    notes:
      "Prequalification required — the official page lists only five prequalified firms as eligible to bid (Bosch Building Technologies, Chubb Fire and Security Canada, Honeywell, Securitas Electronic Security Canada, 360 Advanced Security). If that's not you, watch for the Region's next security-systems qualification round instead.",
    sourceUrl:
      "https://york.bidsandtenders.ca/Module/Tenders/en/Tender/Detail/d8bd0f2b-257d-4933-b43a-e48a4ec6dbab/",
  },
  {
    id: "nrc-sewer-phase4",
    title: "Sanitary & storm sewer separation, Phase 4 — Ottawa",
    buyer: "National Research Council Canada",
    location: "1200 Montreal Road, Ottawa",
    region: "Ottawa",
    trades: ["Civil & Roads"],
    closesISO: "2026-12-08T14:00:00-05:00",
    closesLabel: "Tue Dec 8, 2026 — 2:00 p.m. EST",
    type: "tender",
    status: "Still open",
    description: "Sewer separation construction at NRC's Montreal Road campus.",
    notes:
      "The closing moved: Addendum 2 extended it from Nov 24 to Dec 8 — the date above is the amended one, from the official addendum.",
    sourceUrl:
      "https://canadabuys.canada.ca/en/tender-opportunities/tender-notice/cb-800-29484688",
  },
  {
    id: "celebration-square",
    title: "Construction management services — Celebration Square Revitalization (PRC005410) — Mississauga",
    buyer: "City of Mississauga",
    location: "300 City Centre Drive, Mississauga",
    region: "Mississauga",
    trades: ["General Construction"],
    closesISO: "2026-12-08T14:00:00-05:00",
    closesLabel: "Tue Dec 8, 2026 — 2:00 p.m. EST",
    type: "tender",
    status: "Still open",
    description:
      "The City is hiring a construction manager to execute the Celebration Square revitalization (construction Jan 2028 – Dec 31, 2028). Too big for most shops to prime — but a project this size means sub-trade packages will follow.",
    value: "Construction Budget published by the buyer: $35,000,000 (excludes the Construction Manager's Fee and HST)",
    sourceUrl:
      "https://mississauga.bidsandtenders.ca/Module/Tenders/en/Tender/Detail/deabf357-fa10-4506-825e-1fd464b80278/",
  },
  {
    id: "ldcsb-roof-2027",
    title: "2027 roof replacement projects (RFT 2026-34) — London, Woodstock, Aylmer, St. Thomas & Tillsonburg",
    buyer: "London District Catholic School Board",
    location: "Schools in London, Woodstock, Aylmer, St. Thomas and Tillsonburg",
    region: "London",
    trades: ["Roofing"],
    closesISO: "2026-12-08T14:00:00-05:00",
    closesLabel: "Tue Dec 8, 2026 — 2:00 p.m. EST",
    type: "tender",
    status: "NEW",
    description:
      "Roof replacements at multiple schools; work to finish by Aug 28, 2027.",
    notes: "Open only to pre-qualified roofing contractors.",
    sourceUrl:
      "https://ldcsb.bidsandtenders.ca/Module/Tenders/en/Tender/Detail/10c88908-3a72-4def-a67d-049cd036f4cf",
  },
  {
    id: "ucdsb-roofing-prequal",
    title: "Pre-qualification: roofing contractors (26-097) — Upper Canada District School Board",
    buyer: "Upper Canada District School Board",
    location: "80+ buildings across the board's area",
    region: "Eastern Ontario",
    trades: ["Roofing"],
    closesISO: "2026-12-08T15:00:00-05:00",
    closesLabel: "Tue Dec 8, 2026 — 3:00 p.m. EST",
    type: "tender",
    status: "NEW",
    description:
      "Three-year pre-qualification for roofing work (install, replace, repair, maintain and inspect low-slope systems); pre-qualified firms get invited to bid on jobs of $100,000+ or as subcontractors. This is a pre-qualification, not a single roofing job.",
    sourceUrl:
      "https://ucdsb.bidsandtenders.ca/Module/Tenders/en/Tender/Detail/a55048f1-621a-4331-9e89-5fae2f82b767",
  },
  {
    id: "heydon-park-renos",
    title: "Interior renovations at Heydon Park SS (TR-26-0561) — Toronto",
    buyer: "Toronto District School Board",
    location: "Heydon Park Secondary School, Toronto",
    region: "Toronto",
    trades: ["General Construction"],
    closesISO: "2026-12-09T14:00:00-05:00",
    closesLabel: "Wed Dec 9, 2026 — 2:00 p.m. EST",
    type: "tender",
    status: "NEW",
    description:
      "Interior renovations at Heydon Park Secondary School; detailed scope lives in the bid documents (the listing refers to the RFT front-end document). 12-month duration.",
    sourceUrl:
      "https://tdsb.bidsandtenders.ca/Module/Tenders/en/Tender/Detail/a3366871-c61c-430b-bf43-4c9ef628b40f",
  },
  {
    id: "nrc-masonry-s77",
    title: "Masonry conservation, S-77 Sections A and B — Ottawa",
    buyer: "National Research Council Canada",
    location: "100 Sussex Dr, Building S-77, Ottawa",
    region: "Ottawa",
    trades: ["General Construction"],
    closesISO: "2026-12-09T14:00:00-05:00",
    closesLabel: "Wed Dec 9, 2026 — 2:00 p.m. (timezone not stated in the CanadaBuys open-data record)",
    type: "tender",
    status: "NEW",
    description:
      "Heritage masonry/façade restoration to stop further deterioration of the building envelope.",
    sourceUrl:
      "https://canadabuys.canada.ca/en/tender-opportunities/tender-notice/cb-806-6332445",
  },
  {
    id: "clarington-assessments",
    title: "Corporate facilities building condition assessments, electrical load-capacity & decarbonization study (RFP2026-9) — Clarington",
    buyer: "Municipality of Clarington",
    location: "40 municipal facilities, Clarington",
    region: "Durham",
    trades: ["Electrical"],
    closesISO: "2026-12-09T14:00:00-05:00",
    closesLabel: "Wed Dec 9, 2026 — 2:00 p.m. EST",
    type: "tender",
    status: "NEW",
    description:
      "Building condition assessments, electrical load-capacity assessments and a decarbonization implementation study. 12-month term.",
    notes:
      "This is a professional-services/consulting study, not a construction job — relevant to electrical/energy consultants rather than trades.",
    sourceUrl:
      "https://clarington.bidsandtenders.ca/Module/Tenders/en/Tender/Detail/af5e1f6f-19d7-4416-9a9a-72e533f22d06",
  },
  {
    id: "nrc-humidifier-m50",
    title: "Steam-to-electric humidifier conversion — Building M-50, Ottawa",
    buyer: "National Research Council Canada",
    location: "1200 Montreal Road, Ottawa",
    region: "Ottawa",
    trades: ["HVAC"],
    closesISO: "2026-12-10T14:00:00-05:00",
    closesLabel: "Thu Dec 10, 2026 — 2:00 p.m. ET",
    type: "tender",
    status: "Still open",
    description:
      "Replace steam humidifier 50HUM26 with a new electric humidifier, remove the existing steam infrastructure in the ATF C Wing, and isolate, valve and cap the associated services. A mechanical/HVAC job with an electrical component. Amendment No. 1 exists on this notice; the closing is unchanged.",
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
    closesISO: "2026-12-10T14:00:59-05:00",
    closesLabel: "Thu Dec 10, 2026 — 2:00:59 p.m. EST",
    type: "tender",
    status: "NEW",
    description:
      "Road construction, six-month duration. The official page gives no further scope detail beyond the road name.",
    sourceUrl:
      "https://stthomas.bidsandtenders.ca/Module/Tenders/en/Tender/Detail/e9de873a-7357-42bf-9fde-e44a07d791f8",
  },
  {
    id: "hazardous-waste",
    title: "Household hazardous waste (e-waste) collection and disposal (SPMD-26-EWAS/A) — Ontario-wide",
    buyer: "Public Services and Procurement Canada",
    location: "Ontario-wide (multiple regions of coverage)",
    region: "Ontario-wide",
    trades: ["Other Services"],
    closesISO: "2026-12-10T14:30:00-05:00",
    closesLabel: "Thu Dec 10, 2026 — 2:30 p.m. ET",
    type: "tender",
    status: "NEW",
    description:
      "As-and-when-required collection, transport and disposal of household hazardous waste/e-waste; 2-year term from Dec 21, 2026 plus three 1-year options; one contract per region.",
    sourceUrl:
      "https://canadabuys.canada.ca/en/tender-opportunities/tender-notice/cb-408-77992883",
  },
  {
    id: "etherington-hall",
    title: "General contracting services — Etherington Hall roof, fire alarm and electrical upgrade, Kingston",
    buyer: "Queen's University",
    location: "94 Stuart St, Kingston",
    region: "Kingston",
    trades: ["Roofing", "Electrical"],
    closesISO: "2026-12-10T15:00:00-05:00",
    closesLabel: "Thu Dec 10, 2026 — 3:00 p.m. EST",
    type: "tender",
    status: "NEW",
    description:
      "Roof, fire alarm and electrical upgrade of Etherington Hall.",
    notes:
      "Verified on the official Bonfire listing (status Open, closing as shown; opportunity Q-2026-051-EL); the listing's detail page could not be opened (blocked by a security check), so no further scope or caveat detail is available from the official page.",
    sourceUrl:
      "https://queensu.bonfirehub.ca/portal/?tab=openOpportunities",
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
    location: "Ontario (except NCR) — the specific site is not stated on the official notice",
    region: "Ontario-wide",
    trades: ["General Construction"],
    closesISO: "2026-12-11T14:00:00-05:00",
    closesLabel: "Fri Dec 11, 2026 — 2:00 p.m. EST",
    type: "tender",
    status: "NEW",
    description:
      "Office fit-up construction services for a Government of Canada facility; lowest-price selection.",
    sourceUrl:
      "https://canadabuys.canada.ca/en/tender-opportunities/tender-notice/ws5855064749-doc6000377146",
  },
  {
    id: "ycdsb-mechanical",
    title: "Mechanical services — HVAC, boilers, refrigeration, chillers, gas fitting, plumbing & sheet metal",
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
    title: "Supply & delivery of small landscaping equipment (PRC005624) — Mississauga",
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
    id: "francois-dupuis-prequal",
    title: "Pre-qualification: new Francois Dupuis District Park construction — Ottawa",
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
  // ---- Long-window opportunities (Issue #2) ----
  {
    id: "dcc-borden-quarters",
    title: "Defence Construction Canada advance notice: Training Quarters Buildings 2 & 3, CFB Borden",
    buyer: "Defence Construction Canada",
    location: "CFB Borden",
    region: "Ontario-wide",
    trades: ["General Construction"],
    closesISO: "2026-12-22T14:00:00-05:00",
    closesLabel: "Response by Mon Dec 22, 2026, 2:00 p.m. EST",
    type: "long-window",
    status: "NEW",
    description:
      "Not a bid yet — an advance procurement notice for two new five-storey training quarters buildings at CFB Borden. Anticipated Step 1 (expression of interest) posting: January 2027; Step 2 (tender): February 2027. The action now is security clearance: the contracts will require Designated Organization Screening, and DCC is offering sponsorship through its Industrial Security Program so contractors can start the clearance process early. Sub-trade and supplier packages will follow a project this size.",
    value: "Approximate estimate of $168 million for both buildings, per the notice",
    sourceUrl:
      "https://www.merx.com/public/solicitations/4194579805/abstract?language=EN",
  },
  {
    id: "dcc-hangar-ottawa",
    title: "Defence Construction Canada advance notice: Maintenance & Storage Hangar (Modified Design-Build), Ottawa",
    buyer: "Defence Construction Canada",
    location: "Ottawa region",
    region: "Ottawa",
    trades: ["General Construction"],
    closesISO: "2027-01-05T14:00:00-05:00",
    closesLabel: "Response by Mon Jan 5, 2027, 2:00 p.m. EST",
    type: "long-window",
    status: "NEW",
    description:
      "Also an advance notice, not a bid: design and construction of a purpose-built aircraft maintenance and storage hangar facility in the Ottawa region. Anticipated posting: Winter 2027. Anticipated security requirement is Facility Security Clearance (Secret); DCC sponsorship through its Industrial Security Program is the early step, and proponents will need an Indigenous Benefits Plan.",
    value: "Estimated at $180M–$220M (with possible additional scope estimated at $120M), per the notice",
    sourceUrl:
      "https://www.merx.com/public/solicitations/4075364466/abstract?language=EN",
  },
  {
    id: "dcc-source-lists",
    title: "Defence Construction Canada — Open Construction Source Lists (Ontario bases)",
    buyer: "Defence Construction Canada",
    location: "Borden, Petawawa, Kingston, 8 Wing Trenton, ASU Toronto/GTA, and North Bay",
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
  {
    id: "pspc-supply-arrangement",
    title: "PSPC — General Contractor & Specialty Trades supply arrangement, Parliamentary Precinct (NCR)",
    buyer: "Public Services and Procurement Canada",
    location: "Parliamentary Precinct (National Capital Region)",
    region: "Ottawa",
    trades: ["General Construction", "HVAC", "Plumbing", "Electrical"],
    closesISO: "2027-08-31T14:00:00-04:00",
    closesLabel: "Closing shown as Aug 31, 2027, 2:00 p.m. in the CanadaBuys open-data record (timezone not shown there)",
    type: "long-window",
    status: "Still open",
    description:
      "Prequalify for future construction solicitations: HVAC, plumbing, sprinkler, electrical, painting, flooring, drywall, scaffolding, doors/hardware and more. Qualification is ongoing for new suppliers, per the notice. Listed via CanadaBuys; submissions through SAP Ariba as directed in the RFSA.",
    // The verified draft gives no per-tender URL for this item — it links to
    // the CanadaBuys opportunities listing, where the RFSA is published.
    sourceUrl: "https://canadabuys.canada.ca/en/tender-opportunities",
  },
];

export const TRADE_OPTIONS: string[] = Array.from(
  new Set(TENDERS.flatMap((t) => t.trades)),
).sort();

export const REGION_OPTIONS: string[] = Array.from(
  new Set(TENDERS.map((t) => t.region)),
).sort();
