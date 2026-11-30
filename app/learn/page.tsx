import type { Metadata } from "next";
import Link from "next/link";
import { GUIDES } from "@/lib/learn";

export const metadata: Metadata = {
  title: "Learn — Ontario Trades Alerts",
  description:
    "Short, plain guides to bidding on public work in Ontario: how tendering works, pre-qualifications, addenda, the bid portals, and grants vs rebates vs loans.",
};

export default function LearnPage() {
  return (
    <div className="container">
      <div className="page-head">
        <p className="section-label">Learn the ropes</p>
        <h1>Guides for bidding on public work</h1>
        <p className="section-intro">
          Short, plain guides — written from the listings we actually check
          every week. No invented deadlines, amounts, or process details:
          where an official source doesn&apos;t state something, the guide
          says so, and every guide links its sources.
        </p>
      </div>
      <div className="section">
        <div className="grid">
          {GUIDES.map((guide) => (
            <div className="card" key={guide.slug}>
              <h3>{guide.title}</h3>
              <p>{guide.blurb}</p>
              <Link href={`/learn/${guide.slug}`}>Read the guide →</Link>
            </div>
          ))}
        </div>
      </div>
      <div className="cta-box">
        <p>
          <strong>Want the work itself, weekly?</strong> The digest is the
          tenders, grants, and rebates that fit your shop, deadline-first —
          filtered by your trade and region.
        </p>
        <Link href="/sample" className="btn btn-primary">
          Get the free sample issue
        </Link>{" "}
        <Link href="/join" className="btn btn-secondary">
          Become a founding member
        </Link>
      </div>
    </div>
  );
}
