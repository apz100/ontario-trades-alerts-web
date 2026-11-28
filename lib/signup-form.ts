// Signup form spec — mirrors the Kit form (form 10216471) field-for-field,
// so subscribers land in Kit exactly as if they'd used the Kit landing page.
// Tag IDs and labels were read from the live Kit page on 2026-11-27; the
// landing page itself is no longer linked anywhere on this site — signup
// happens here, on this page, with our own styling.

export const KIT_SUBSCRIBE_URL =
  "https://app.kit.com/forms/10216471/subscriptions";

export type TagOption = { id: string; label: string };

export const TRADE_OPTIONS: TagOption[] = [
  { id: "26183676", label: "Electrician" },
  { id: "26183680", label: "Plumber" },
  { id: "26183682", label: "HVAC" },
  { id: "26183685", label: "Carpenter" },
  { id: "26183690", label: "Welder" },
  { id: "26183691", label: "General Contractor" },
  { id: "26183693", label: "Other" },
];

export type RegionGroup = { heading: string; options: TagOption[] };

export const REGION_GROUPS: RegionGroup[] = [
  {
    heading: "East",
    options: [
      { id: "26183709", label: "Ottawa" },
      { id: "26183824", label: "Kingston" },
      { id: "26183825", label: "Cornwall" },
      { id: "26183826", label: "Brockville" },
      { id: "26183829", label: "Belleville" },
      { id: "26183830", label: "Pembroke" },
      { id: "26183832", label: "Renfrew" },
      { id: "26183834", label: "Smiths Falls" },
      { id: "26183835", label: "Perth" },
      { id: "26183836", label: "Hawkesbury" },
      { id: "26183837", label: "Russell/Embrun" },
      { id: "26183838", label: "Kemptville" },
      { id: "26183839", label: "Winchester" },
    ],
  },
  {
    heading: "GTA, Durham & York",
    options: [
      { id: "26183852", label: "Mississauga" },
      { id: "26183853", label: "Brampton" },
      { id: "26183854", label: "Vaughan" },
      { id: "26183862", label: "Toronto" },
      { id: "26183936", label: "Markham" },
      { id: "26183941", label: "Richmond Hill" },
      { id: "26183943", label: "Oshawa" },
      { id: "26183945", label: "Whitby" },
      { id: "26183946", label: "Ajax" },
      { id: "26183947", label: "Pickering" },
      { id: "26183950", label: "Newmarket" },
    ],
  },
  {
    heading: "Halton, Hamilton & Niagara",
    options: [
      { id: "26183957", label: "Burlington" },
      { id: "26183958", label: "Oakville" },
      { id: "26183967", label: "Milton" },
      { id: "26183974", label: "Hamilton" },
      { id: "26183979", label: "St. Catharines" },
      { id: "26183983", label: "Niagara Falls" },
      { id: "26183985", label: "Welland" },
      { id: "26183986", label: "Brantford" },
    ],
  },
  {
    heading: "Central",
    options: [
      { id: "26184006", label: "Barrie" },
      { id: "26184007", label: "Orillia" },
      { id: "26184010", label: "Midland" },
      { id: "26184011", label: "Collingwood" },
      { id: "26184016", label: "Peterborough" },
      { id: "26184019", label: "Lindsay" },
      { id: "26184025", label: "Muskoka (Bracebridge/Huntsville)" },
    ],
  },
  {
    heading: "Southwest",
    options: [
      { id: "26184040", label: "London" },
      { id: "26184044", label: "Kitchener-Waterloo" },
      { id: "26184045", label: "Cambridge" },
      { id: "26184046", label: "Guelph" },
      { id: "26184047", label: "Windsor" },
      { id: "26184048", label: "Chatham-Kent" },
      { id: "26184049", label: "Sarnia" },
      { id: "26184052", label: "Stratford" },
      { id: "26184060", label: "Woodstock" },
      { id: "26184063", label: "Owen Sound" },
    ],
  },
  {
    heading: "North",
    options: [
      { id: "26184087", label: "Sudbury" },
      { id: "26184088", label: "North Bay" },
      { id: "26184089", label: "Thunder Bay" },
      { id: "26184092", label: "Sault Ste. Marie" },
      { id: "26184103", label: "Timmins" },
      { id: "26184104", label: "Kenora" },
      { id: "26184105", label: "Dryden" },
    ],
  },
];

export const ALL_ONTARIO_OPTION: TagOption = {
  id: "26184119",
  label: "All Ontario",
};

export const CONSENT_OPTION: TagOption = {
  id: "26184419",
  label:
    "Yes, email me the free sample issue and the weekly digest. I can unsubscribe anytime.",
};
