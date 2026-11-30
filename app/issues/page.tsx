import Link from "next/link";
import fs from "fs";
import path from "path";
import { ISSUES } from "@/lib/issues";
import { parseIssueTeaser } from "@/lib/issue-teaser";

export default function IssuesPage() {
  const totalTenders = ISSUES.reduce((n, i) => n + i.tenderCount, 0);
  const totalGrants = ISSUES.reduce((n, i) => n + i.grantCount, 0);

  return (
    <div className="container">
      <div className="page-head">
        <p className="section-label">Issue archive</p>
        <h1>Every issue, in full</h1>
        <p className="week">
          {ISSUES.length} issues · {totalTenders} tenders · {totalGrants}{" "}
          grants &amp; rebates — a new issue lands every Monday morning.
        </p>
        <p className="section-intro">
          The library grows every week. Each issue is the full digest for
          its week — tenders deadline-first, long-window opportunities,
          grants &amp; rebates — every item verified against its official
          source page.
        </p>
      </div>

      <div className="section">
        <div className="grid">
          {ISSUES.map((issue) => {
            const content = fs.readFileSync(
              path.join(process.cwd(), "content", "issues", issue.file),
              "utf8",
            );
            const teaser = parseIssueTeaser(content);
            const inside = teaser.tenders.slice(0, 3).map((t) => t.title);
            return (
              <div className="card" key={issue.slug}>
                <h3>{issue.title}</h3>
                <p>{issue.week}</p>
                <p>{issue.blurb}</p>
                <p className="meta">
                  {issue.tenderCount} tenders · {issue.grantCount} grants
                  &amp; rebates
                </p>
                {inside.length > 0 && (
                  <p className="meta">
                    Inside: {inside.join(" · ")}
                    {teaser.tenders.length > 3 ? " · …" : ""}
                  </p>
                )}
                <Link href={`/issues/${issue.slug}`}>Read the issue →</Link>
              </div>
            );
          })}
        </div>
      </div>

      <div className="cta-box">
        <p>
          <strong>How the archive works.</strong> Full past issues are a
          founding-member perk — sign in to read them. The free sample
          issue stays public for everyone, and every locked issue shows
          you what&apos;s inside it before you join. A plain note: this
          archive page is a soft gate — the issue text lives in the
          site&apos;s public code repository. The real paywall is the
          emailed weekly digest, which only goes to founding members.
        </p>
        <Link href="/sample" className="btn btn-primary">
          Read the free sample →
        </Link>{" "}
        <Link href="/join" className="btn btn-secondary">
          Become a founding member
        </Link>
      </div>
    </div>
  );
}
