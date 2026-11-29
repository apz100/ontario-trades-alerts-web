import Link from "next/link";
import { ISSUES } from "@/lib/issues";

export default function IssuesPage() {
  return (
    <div className="container">
      <div className="page-head">
        <h1>Issue Archive</h1>
        <p className="week">
          Every issue of Ontario Trades Alerts, in full — tenders, grants
          &amp; rebates, with the official link on everything.
        </p>
        <p className="section-intro">
          Full past issues are a founding-member perk — sign in to read them.
          The free sample issue stays public for everyone.{" "}
          <Link href="/sample">Read the free sample →</Link>
        </p>
      </div>
      <div className="section">
        <div className="grid">
          {ISSUES.map((issue) => (
            <div className="card" key={issue.slug}>
              <h3>{issue.title}</h3>
              <p>{issue.week}</p>
              <p>{issue.blurb}</p>
              <p className="meta">
                {issue.tenderCount} tenders · {issue.grantCount} grants &amp;
                rebates
              </p>
              <Link href={`/issues/${issue.slug}`}>Read the issue →</Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
