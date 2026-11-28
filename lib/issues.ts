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

export const SIGNUP_URL =
  "https://ontario-trades-alerts.kit.com/a93a3e9ed9";
