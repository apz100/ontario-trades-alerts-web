"use client";

import { useEffect, useMemo, useState } from "react";
import { REGION_OPTIONS, TENDERS, TRADE_OPTIONS } from "@/lib/tenders";

const SORTED = [...TENDERS].sort((a, b) =>
  a.closesISO.localeCompare(b.closesISO),
);

export default function BoardPage() {
  const [query, setQuery] = useState("");
  const [trade, setTrade] = useState("All trades");
  const [region, setRegion] = useState("All regions");
  const [type, setType] = useState("All items");
  const [status, setStatus] = useState("All");
  const [showAll, setShowAll] = useState(false);

  // Collapse back to the first 10 whenever the filters change.
  useEffect(() => {
    setShowAll(false);
  }, [query, trade, region, type, status]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SORTED.filter((t) => {
      if (trade !== "All trades" && !t.trades.includes(trade)) return false;
      if (region !== "All regions" && t.region !== region) return false;
      if (type === "Tenders only" && t.type !== "tender") return false;
      if (type === "Long-window only" && t.type !== "long-window")
        return false;
      if (status !== "All" && t.status !== status) return false;
      if (
        q &&
        !`${t.title} ${t.buyer} ${t.location} ${t.description}`
          .toLowerCase()
          .includes(q)
      )
        return false;
      return true;
    });
  }, [query, trade, region, type, status]);

  const visible = showAll ? filtered : filtered.slice(0, 10);

  return (
    <div className="container">
      <div className="page-head">
        <h1>Tender Board</h1>
        <p className="week">
          Issue #3, week of November 30, 2026, plus 4 still-open items from
          Issue #2 — deadline-first. Every item verified against its
          official source page.
        </p>
      </div>

      <div className="filters">
        <label className="filter-field">
          Search
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search title, buyer, place…"
          />
        </label>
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
        <label className="filter-field">
          Type
          <select value={type} onChange={(e) => setType(e.target.value)}>
            <option>All items</option>
            <option>Tenders only</option>
            <option>Long-window only</option>
          </select>
        </label>
        <label className="filter-field">
          Status
          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            <option>All</option>
            <option>NEW</option>
            <option>Still open</option>
          </select>
        </label>
      </div>

      <p className="result-count">
        Showing {visible.length} of {filtered.length} items
      </p>

      {filtered.length === 0 && (
        <p>
          No items match those filters. Try clearing the search or choosing a
          different trade or region.
        </p>
      )}

      {visible.map((t) => (
        <article className="tender-card" key={t.id}>
          <h3>
            {t.title}
            {t.status === "NEW" ? (
              <span className="badge badge-new">New</span>
            ) : (
              <span className="badge badge-open">Still open</span>
            )}
            {t.type === "long-window" && (
              <span className="badge badge-long">Long-window</span>
            )}
          </h3>
          <p className="tender-buyer">
            {t.buyer} · {t.location}
          </p>
          <p className="tender-closes">
            <span className="label">Closes: </span>
            {t.closesLabel}
          </p>
          <p className="desc">{t.description}</p>
          {t.value && (
            <p className="tender-value">
              <strong>{t.value}</strong>
            </p>
          )}
          {t.notes && <p className="tender-notes">{t.notes}</p>}
          <div className="chips">
            {t.trades.map((trade) => (
              <span className="chip" key={trade}>
                {trade}
              </span>
            ))}
            <span className="chip">{t.region}</span>
          </div>
          <a
            className="source-link"
            href={t.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Official source →
          </a>
        </article>
      ))}

      {filtered.length > 10 && (
        <button
          type="button"
          className="btn btn-secondary show-all-btn"
          onClick={() => setShowAll((v) => !v)}
        >
          {showAll
            ? "Show fewer"
            : `Show all ${filtered.length} items`}
        </button>
      )}

      <p className="provenance">
        Most items come from Issue #3 (week of Nov 30, 2026); the Halton,
        UCDSB and LDCSB roofing pre-qualifications and the NRC sewer job are
        still-open items carried over from Issue #2, re-checked and still
        open. Every item is checked against its official source page or the
        official CanadaBuys open-data record. Where a source didn&apos;t
        publish a value, time, or timezone, we say so — we don&apos;t fill
        it in. Always confirm details on the official source page before
        bidding — buyers can amend deadlines.
      </p>
    </div>
  );
}
