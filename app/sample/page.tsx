import type { Metadata } from "next";
import Link from "next/link";
import SampleBrowser from "@/components/SampleBrowser";
import { SIGNUP_URL } from "@/lib/issues";

export const metadata: Metadata = {
  title: "Free Sample Issue — Ontario Trades Alerts",
  description:
    "Read the free sample issue: Issue #2, week of November 23, 2026 — 34 tenders grouped by region, 4 long-window opportunities, and 8 grants & rebates. Every item verified against its official source.",
};

export default function SamplePage() {
  return (
    <div className="container">
      <div className="page-head">
        <Link href="/" className="back-link">
          ← Home
        </Link>
        <h1>Free Sample Issue</h1>
        <p className="week">
          Issue #2 — week of November 23, 2026. This is exactly what
          subscribers get.
        </p>
        <p className="section-intro">
          34 tenders, 4 long-window opportunities, and 8 grants &amp;
          rebates — every item checked against its official source page, with
          the official link on everything. No invented deadlines, no filler.
        </p>
        <div className="sample-top-cta">
          <a
            href={SIGNUP_URL}
            className="btn btn-primary"
            target="_blank"
            rel="noopener noreferrer"
          >
            Sign up free
          </a>
          <p>
            Like what you see? Join the founding cohort — $29/month locked
            (regular $49/month). Nobody is charged from the signup form.
          </p>
        </div>
      </div>

      <SampleBrowser />
    </div>
  );
}
