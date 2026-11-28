# Ontario Trades Alerts — website (v1)

Weekly digest of Ontario tenders, grants & rebates for trades & contractors.
Static Next.js site, $0 — Vercel Hobby free tier, no backend, no database.

## Pages

- `/` — home: what it is, who it's for, free sample, pricing
- `/board` — searchable/filterable tender board (Issue #2: 34 tenders + 4 long-window items), deadline-first
- `/issues` — issue archive (Sample Issue #0, Issue #2), each as its own page
- `/topics` — the 11 SEO content pages, migrated from the verified staged drafts

## Content

- `content/issues/` — the issue markdown files, verbatim from the goal workspace
  (`files/sample-issue-0.md`, `files/issue-2-draft.md`). The only change to
  Issue #2 is the title line: "(DRAFT — not published)" removed, since the
  issue is published.
- `content/topics/` — the 11 topic pages, migrated from
  `files/promotion-kit/seo-pages.md` and `seo-pages-2026-11-23.md`.
  - One correction vs. the staged draft: the sewer page's NRC sewer
    separation closing was Nov 24 in the staged draft; Addendum 2 (verified
    in Issue #2) moved it to **Tue Dec 8, 2026, 2:00 p.m. EST**. The page
    uses the amended date.
  - The YCDSB mechanical-services link in the plumbing and school-board
    pages uses the full tender-detail URL from Issue #2 (the staged draft
    had a truncated portal URL).
- `lib/tenders.ts` — structured board data transcribed from Issue #2.
  Deadlines, amounts, and official links come from the verified draft;
  trade/region tags are our own categorisation for filtering only.

## Signup

Kit stays the signup/email backend — the site links out to the live Kit page
(https://ontario-trades-alerts.kit.com/a93a3e9ed9). No signup form is
rebuilt here, and no email is sent from this site.

## Develop

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # static export to out/
```

## Deploy

Vercel Hobby (free). Import the `apz100/ontario-trades-alerts-web` repo in
the Vercel dashboard, or `vercel --prod` from this directory once the
Vercel CLI is authenticated. No domain is configured — the site runs on its
free `*.vercel.app` address until a domain purchase is approved.
