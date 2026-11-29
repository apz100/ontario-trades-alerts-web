export type Issue = {
  slug: string;
  title: string;
  week: string;
  blurb: string;
  file: string;
  tenderCount: number;
  grantCount: number;
  /** Live Kit post, when published there. */
  kitUrl?: string;
};

export const ISSUES: Issue[] = [
  {
    slug: "issue-3",
    title: "Issue #3",
    week: "Week of November 30, 2026",
    blurb:
      "32 tenders (19 new, 13 still open), 5 long-window opportunities, and 8 grants & rebates. Headlines: the Hôpital Montfort bid intent and the Hunt Club Library notice of interest are both due Mon Nov 30, the Nassau Mills Dam closing moved to Dec 17, and the Enbridge partner-incentive window closes Dec 31.",
    file: "issue-3.md",
    tenderCount: 32,
    grantCount: 8,
  },
  {
    slug: "issue-2",
    title: "Issue #2",
    week: "Week of November 23, 2026",
    blurb:
      "34 tenders (21 new, 13 still open), 4 long-window opportunities, and 8 grants & rebates. Headlines: three Toronto tenders close Mon Nov 30 at noon, the NRC sewer job was amended to Dec 8, and the Enbridge smart-thermostat install deadline is Nov 30.",
    file: "issue-2.md",
    tenderCount: 34,
    grantCount: 8,
  },
  {
    slug: "sample-issue-0",
    title: "Sample Issue #0",
    week: "Week of November 19, 2026",
    blurb:
      "The free sample — 22 verified tenders closing Nov 23 – Dec 16, 2026, 2 long-window lists, and 7 grants & rebates, including the Canada Greener Homes closed warning. This is exactly what subscribers get.",
    file: "sample-issue-0.md",
    tenderCount: 22,
    grantCount: 7,
    kitUrl:
      "https://ontario-trades-alerts.kit.com/posts/ontario-trades-alerts-sample-issue-0",
  },
];
