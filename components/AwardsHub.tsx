"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import AwardCard from "@/components/AwardCard";
import { AWARDS_BY_DATE, AWARD_TRADES } from "@/lib/awards";

export default function AwardsHub() {
  const [trade, setTrade] = useState("all");

  const shown = useMemo(
    () =>
      trade === "all"
        ? AWARDS_BY_DATE
        : AWARDS_BY_DATE.filter((a) => a.trades.includes(trade)),
    [trade],
  );

  const totalStated = useMemo(
    () =>
      shown.reduce(
        (sum, a) =>
          sum + (a.amount ? Number(a.amount.replace(/[^0-9.]/g, "")) : 0),
        0,
      ),
    [shown],
  );

  return (
    <>
      <div className="filters" role="group" aria-label="Filter awards">
        <label>
          Trade{" "}
          <select value={trade} onChange={(e) => setTrade(e.target.value)}>
            <option value="all">All trades</option>
            {AWARD_TRADES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </label>
        {trade !== "all" && (
          <button
            className="btn btn-secondary"
            onClick={() => setTrade("all")}
          >
            Clear filter
          </button>
        )}
      </div>

      <section className="section">
        <p className="section-label">Awarded, newest first</p>
        <h2>
          {shown.length} award{shown.length === 1 ? "" : "s"}
          {totalStated > 0 && (
            <>
              {" · "}
              {new Intl.NumberFormat("en-CA", {
                style: "currency",
                currency: "CAD",
                maximumFractionDigits: 0,
              }).format(totalStated)}{" "}
              in stated amounts
            </>
          )}
        </h2>
        {shown.length > 0 ? (
          <div className="grid">
            {shown.map((a) => (
              <AwardCard key={a.id} a={a} />
            ))}
          </div>
        ) : (
          <p className="section-intro">
            No awards listed for that trade yet.{" "}
            <button className="link-btn" onClick={() => setTrade("all")}>
              Clear the filter
            </button>{" "}
            to see everything.
          </p>
        )}
        <p className="provenance">
          Every award here was checked against its official source — a
          CanadaBuys award notice or contract history, or Defence
          Construction Canada&apos;s daily Recently Awarded Contracts list.
          Where the official page states no contract amount, the card says
          so instead of guessing one. DCC&apos;s list updates daily, so its
          entries scroll off over time; each DCC card notes the list date
          it appeared in. New awards are added as they&apos;re verified —
          this page is a starting set, not a complete history.
        </p>
      </section>

      <div className="cta-box">
        <p>
          <strong>Want to be the next name on this page?</strong> The
          tenders that become these awards start on the board — and
          founding members get a ping the morning a matching tender posts.
        </p>
        <Link href="/board" className="btn btn-primary">
          See the open board
        </Link>{" "}
        <Link href="/join" className="btn btn-secondary">
          Become a founding member
        </Link>
      </div>
    </>
  );
}
