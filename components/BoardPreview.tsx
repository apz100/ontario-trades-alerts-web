"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { REGION_OPTIONS, TENDERS, TRADE_OPTIONS } from "@/lib/tenders";
import TenderCard from "@/components/TenderCard";

// "Try your board" — the preview on /join. Two pickers filter the REAL
// tender data the way a member's saved search filters it, and the visitor
// sees their personalized board live. No account needed to look; the CTA
// carries the picks to /signup, where the form pre-checks them (board
// vocabulary -> Kit tags, exact matches only — see lib/trade-mapping.ts).
// Nothing here is a screenshot or a mockup: every card is the site's own
// TenderCard rendering live data.
export default function BoardPreview() {
  const [trade, setTrade] = useState("All trades");
  const [region, setRegion] = useState("All regions");

  const filtered = useMemo(() => {
    const sorted = [...TENDERS].sort((a, b) =>
      a.closesISO.localeCompare(b.closesISO),
    );
    return sorted.filter(
      (t) =>
        (trade === "All trades" || t.trades.includes(trade)) &&
        (region === "All regions" || t.region === region),
    );
  }, [trade, region]);

  const visible = filtered.slice(0, 5);

  const params = new URLSearchParams();
  if (trade !== "All trades") params.set("trade", trade);
  if (region !== "All regions") params.set("region", region);
  const query = params.toString();
  const signupHref = query ? `/signup?${query}` : "/signup";

  const picksMade = trade !== "All trades" || region !== "All regions";
  const picksLabel = [
    trade !== "All trades" ? trade : null,
    region !== "All regions" ? region : null,
  ]
    .filter(Boolean)
    .join(" · ");

  return (
    <div className="preview-panel">
      <div className="filters">
        <label className="filter-field">
          Trade
          <select value={trade} onChange={(e) => setTrade(e.target.value)}>
            <option>All trades</option>
            {TRADE_OPTIONS.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </label>
        <label className="filter-field">
          Region
          <select value={region} onChange={(e) => setRegion(e.target.value)}>
            <option>All regions</option>
            {REGION_OPTIONS.map((r) => (
              <option key={r}>{r}</option>
            ))}
          </select>
        </label>
      </div>

      <p className="preview-count">
        {filtered.length === 0 ? (
          <>No tenders match that trade and region right now.</>
        ) : (
          <>
            {filtered.length} {filtered.length === 1 ? "tender" : "tenders"}{" "}
            match{picksMade ? ` — ${picksLabel}` : ""} · showing the{" "}
            {Math.min(5, filtered.length)} soonest closing
          </>
        )}
      </p>

      {filtered.length === 0 && (
        <p>
          Nothing on the board for that combination this week. Try widening
          the filters — or{" "}
          <button
            type="button"
            className="link-button"
            onClick={() => {
              setTrade("All trades");
              setRegion("All regions");
            }}
          >
            clear both picks
          </button>{" "}
          to see the whole board.
        </p>
      )}

      {visible.map((t) => (
        <TenderCard key={t.id} t={t} />
      ))}

      {filtered.length > 5 && (
        <p className="preview-more">
          That&apos;s the first 5 of {filtered.length} — the full list is on
          the <Link href="/board">tender board →</Link>
        </p>
      )}

      <div className="preview-cta">
        <Link href={signupHref} className="btn btn-primary">
          Save this board — create your free account
        </Link>
        <p className="preview-note">
          Free — no charge.{" "}
          {picksMade
            ? `Your picks (${picksLabel}) carry over to the signup form, and from there into your first saved search.`
            : "Your trade and region carry over to the signup form, and from there into your first saved search."}
        </p>
      </div>
    </div>
  );
}
