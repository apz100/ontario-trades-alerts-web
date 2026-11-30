"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import GrantCard from "@/components/GrantCard";
import { GRANTS } from "@/lib/grants";

const TRADES = [...new Set(GRANTS.flatMap((g) => g.trades ?? []))].sort();
const REGIONS = [...new Set(GRANTS.flatMap((g) => g.regions ?? []))].sort();

export default function GrantsHub() {
  const [trade, setTrade] = useState("all");
  const [region, setRegion] = useState("all");

  const open = useMemo(
    () =>
      GRANTS.filter((g) => {
        if (g.closed) return false;
        if (trade !== "all" && !(g.trades?.length === 0 || g.trades?.includes(trade)))
          return false;
        if (region !== "all" && !(g.regions?.length === 0 || g.regions?.includes(region)))
          return false;
        return true;
      }),
    [trade, region],
  );
  const closed = GRANTS.filter((g) => g.closed);

  return (
    <>
      <div className="filters" role="group" aria-label="Filter grants">
        <label>
          Trade{" "}
          <select value={trade} onChange={(e) => setTrade(e.target.value)}>
            <option value="all">All trades</option>
            {TRADES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </label>
        <label>
          Region{" "}
          <select value={region} onChange={(e) => setRegion(e.target.value)}>
            <option value="all">All regions</option>
            {REGIONS.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
        </label>
        {(trade !== "all" || region !== "all") && (
          <button
            className="btn btn-secondary"
            onClick={() => {
              setTrade("all");
              setRegion("all");
            }}
          >
            Clear filters
          </button>
        )}
      </div>

      <section className="section">
        <p className="section-label">Open now</p>
        <h2>
          {open.length} grant{open.length === 1 ? "" : "s"} &amp; rebate
          {open.length === 1 ? "" : "s"}
        </h2>
        {open.length > 0 ? (
          <div className="grid">
            {open.map((g) => (
              <GrantCard key={g.id} g={g} />
            ))}
          </div>
        ) : (
          <p className="section-intro">
            Nothing open for that filter right now.{" "}
            <button
              className="link-btn"
              onClick={() => {
                setTrade("all");
                setRegion("all");
              }}
            >
              Clear the filters
            </button>{" "}
            to see everything.
          </p>
        )}
        <p className="provenance">
          Every program here was checked against its official page. Where a
          program states no closing date, the card says so — most of these
          run year-round on fixed budgets. Meeting the requirements
          doesn&apos;t guarantee funding.
        </p>
      </section>

      {closed.length > 0 && (
        <section className="section">
          <p className="section-label">Checked and closed</p>
          <h2>Don&apos;t quote these</h2>
          <p className="section-intro">
            Still promoted in older posts and videos — but the official
            pages say they&apos;re closed. We keep them listed so you
            don&apos;t promise them to a customer.
          </p>
          <div className="grid">
            {closed.map((g) => (
              <GrantCard key={g.id} g={g} />
            ))}
          </div>
        </section>
      )}

      <div className="cta-box">
        <p>
          <strong>New grants land in the weekly digest.</strong> Founding
          members get every open grant and rebate in the Monday digest,
          filtered to their trade and region.
        </p>
        <Link href="/sample" className="btn btn-primary">
          Get the free sample issue
        </Link>{" "}
        <Link href="/join" className="btn btn-secondary">
          Become a founding member
        </Link>
      </div>
    </>
  );
}
