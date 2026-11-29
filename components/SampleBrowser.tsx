"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { TENDERS, type Tender } from "@/lib/tenders";
import { GRANTS } from "@/lib/grants";

// Regions in deadline order (by the earliest closing in each region).
const REGION_ORDER = [
  "Sudbury",
  "Halton",
  "Ottawa",
  "London",
  "Eastern Ontario",
  "Toronto",
  "St. Thomas",
  "Ontario-wide",
  "Hamilton",
  "York Region",
  "Brampton",
  "Mississauga",
  "Peterborough",
  "Kingston",
  "Niagara",
  "Trenton",
  "Durham",
];

const dateFmt = new Intl.DateTimeFormat("en-CA", {
  weekday: "short",
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "America/Toronto",
});

function formatDate(iso: string): string {
  return dateFmt.format(new Date(iso));
}

function earliestClosing(items: Tender[]): string {
  const earliest = [...items].sort((a, b) =>
    a.closesISO.localeCompare(b.closesISO),
  )[0];
  return formatDate(earliest.closesISO);
}

function TenderCard({ t }: { t: Tender }) {
  return (
    <article className="tender-card">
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
  );
}

type Filter = "all" | "grants" | "long-window" | string;

export default function SampleBrowser() {
  const [filter, setFilter] = useState<Filter>("all");

  // Open grants only: the Canada Greener Homes card is a closed-program
  // warning, not a live grant — it stays visible but must not inflate
  // the "grants & rebates" counts (homepage stat is 8 open grants).
  const openGrants = useMemo(
    () => GRANTS.filter((g) => !g.closed),
    [],
  );

  const tenders = useMemo(
    () =>
      [...TENDERS]
        .filter((t) => t.type === "tender")
        .sort((a, b) => a.closesISO.localeCompare(b.closesISO)),
    [],
  );
  const longWindow = useMemo(
    () =>
      [...TENDERS]
        .filter((t) => t.type === "long-window")
        .sort((a, b) => a.closesISO.localeCompare(b.closesISO)),
    [],
  );

  const regions = useMemo(
    () =>
      REGION_ORDER.map((region) => ({
        region,
        items: tenders.filter((t) => t.region === region),
      })).filter((g) => g.items.length > 0),
    [tenders],
  );

  // Default view: one tender per region (the earliest-closing one),
  // deadline-first, capped at 5 — a taste from 5 different locations.
  const teaser = useMemo(() => {
    const perRegion = regions
      .map((g) => g.items[0])
      .filter((t): t is Tender => Boolean(t));
    return [...perRegion]
      .sort((a, b) => a.closesISO.localeCompare(b.closesISO))
      .slice(0, 5);
  }, [regions]);

  const selectedRegion =
    filter !== "all" && filter !== "grants" && filter !== "long-window"
      ? regions.find((g) => g.region === filter)
      : undefined;

  return (
    <>
      <div className="filter-chips" role="group" aria-label="Filter by region">
        <button
          type="button"
          className={`filter-chip${filter === "all" ? " active" : ""}`}
          onClick={() => setFilter("all")}
        >
          All regions · this week at a glance
        </button>
        {regions.map((g) => (
          <button
            type="button"
            key={g.region}
            className={`filter-chip${filter === g.region ? " active" : ""}`}
            onClick={() => setFilter(g.region)}
          >
            {g.region} ({g.items.length})
          </button>
        ))}
        <button
          type="button"
          className={`filter-chip${filter === "long-window" ? " active" : ""}`}
          onClick={() => setFilter("long-window")}
        >
          Long-window ({longWindow.length})
        </button>
        <button
          type="button"
          className={`filter-chip${filter === "grants" ? " active" : ""}`}
          onClick={() => setFilter("grants")}
        >
          Grants &amp; rebates ({openGrants.length})
        </button>
      </div>

      {filter === "all" && (
        <section className="region-section">
          <h2>
            This week at a glance{" "}
            <span className="region-meta">
              5 tenders · one from each of 5 different regions, soonest
              closing first
            </span>
          </h2>
          {teaser.map((t) => (
            <TenderCard key={t.id} t={t} />
          ))}
          <p className="section-intro">
            That&apos;s a taste — pick a region above to see every tender
            there, or browse the {longWindow.length} long-window opportunities
            and {openGrants.length} grants &amp; rebates.
          </p>
        </section>
      )}

      {selectedRegion && (
        <section className="region-section">
          <h2>
            {selectedRegion.region}{" "}
            <span className="region-meta">
              {selectedRegion.items.length}{" "}
              {selectedRegion.items.length === 1 ? "tender" : "tenders"} ·
              earliest closing {earliestClosing(selectedRegion.items)}
            </span>
          </h2>
          {selectedRegion.items.map((t) => (
            <TenderCard key={t.id} t={t} />
          ))}
        </section>
      )}

      {filter === "long-window" && (
        <section className="region-section">
          <h2>
            Long-window opportunities{" "}
            <span className="region-meta">
              {longWindow.length} items · not bids yet — advance notices and
              standing lists, so you can get ready early
            </span>
          </h2>
          {longWindow.map((t) => (
            <TenderCard key={t.id} t={t} />
          ))}
        </section>
      )}

      {filter === "grants" && (
        <section className="region-section">
          <h2>
            Grants &amp; rebates{" "}
            <span className="region-meta">
              {GRANTS.length} items · money for your shop and your customers
            </span>
          </h2>
          {GRANTS.map((g) => (
            <article className="tender-card" key={g.id}>
              <h3>
                {g.title}
                {g.closed && (
                  <span className="badge badge-closed">Closed</span>
                )}
              </h3>
              <p className="desc">{g.description}</p>
              <a
                className="source-link"
                href={g.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Official source →
              </a>
            </article>
          ))}
        </section>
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

      <div className="cta-box">
        <p>
          <strong>Want the next issue in your inbox?</strong> Get the free
          sample first, then join the founding cohort — $29/month locked
          (regular $49/month). Nobody is charged from the signup form.
        </p>
        <Link href="/join" className="btn btn-primary">
          Become a founding member — $29/mo
        </Link>
        <p className="cta-secondary">
          or <Link href="/signup">sign up free</Link> and get the sample
          first
        </p>
      </div>
    </>
  );
}
