import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import SignupForm from "@/components/SignupForm";

export const metadata: Metadata = {
  title: "Sign up free — Ontario Trades Alerts",
  description:
    "Get the free sample issue, then the weekly digest of Ontario tenders, grants & rebates for trades & contractors — verified against the official source, deadline-first.",
};

export default function SignupPage() {
  return (
    <div className="container">
      <div className="page-head">
        <Link href="/" className="back-link">
          ← Home
        </Link>
        <h1>Sign up free</h1>
        <p className="week">
          Get the free sample issue first, then the weekly digest.
        </p>
        <p className="section-intro">
          Every Ontario tender, grant &amp; rebate that matters to your trade
          — in one email, deadline-first, with the official link on
          everything. Not sure yet?{" "}
          <Link href="/sample">Read the free sample issue first →</Link>
        </p>
      </div>

      {/* Suspense: SignupForm reads the board-preview query params
          (?trade=&region=) via useSearchParams, which needs a boundary. */}
      <Suspense>
        <SignupForm />
      </Suspense>

      <div className="cta-box">
        <p>
          <strong>What you get, every week:</strong> tenders from CanadaBuys,
          city &amp; school-board portals, MERX, Save on Energy, and Enbridge
          — plus grants &amp; rebates for your shop and your customers. Every
          item checked against its official source page.
        </p>
      </div>
    </div>
  );
}
