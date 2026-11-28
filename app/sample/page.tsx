import type { Metadata } from "next";
import Link from "next/link";
import { TENDERS, type Tender } from "@/lib/tenders";
import { GRANTS } from "@/lib/grants";
import { SIGNUP_URL } from "@/lib/issues";

export const metadata: Metadata = {
  title: "Free Sample Issue — Ontario Trades Alerts",
  description:
    "Read the free sample issue: Issue #2, week of November 23, 2026 — 34 tenders grouped by region, 4 long-window opportunities, and 8 grants & rebates. Every item verified against its official source.",
};

// Regions in deadline order (by the earliest closing in each region).
const REGION_ORDER = [
  "Toronto",
  "Kingston",
  "Ottawa",
  "Niagara",
  "Peterborough",
  "Greater Toronto Area",
  "York Region",
  "Halton",
  "Thunder Bay",
  "London",
  "Mississauga",
  "Eastern Ontario",
  "Durham",
  "St. Thomas",
  "Ontario-wide",
];

function regionSlug(region: string): string {
  return region.toLowerCase().replace(/[^a-z0-9]+/g, "-");
}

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

export default function SamplePage() {
  const tenders = [...TENDERS]
    .filter((t) => t.type === "tender")
    .sort((a, b) => a.closesISO.localeCompare(b.closesISO));
  const longWindow = [...TENDERS]
    .filter((t) => t.type === "long-window")
    .sort((a, b) => a.closesISO.localeCompare(b.closesISO));

  const regions = REGION_ORDER.map((region) => ({
    region,
    items: tenders.filter((t) => t.region === region),
  })).filter((g) => g.items.length > 0);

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
          {tenders.length} tenders, {longWindow.length} long-window
          opportunities, and {GRANTS.length} grants &amp; rebates — every item
          checked against its official source page, with the official link on
          everything. No invented deadlines, no filler. Jump to your region:
        </p>
      </div>

      <nav className="region-jump" aria-label="Jump to a region">
        {regions.map((g) => (
          <a
            key={g.region}
            className="jump-chip"
            href={`#region-${regionSlug(g.region)}`}
          >
            {g.region} ({g.items.length})
          </a>
        ))}
        <a className="jump-chip" href="#long-window">
          Long-window ({longWindow.length})
        </a>
        <a className="jump-chip" href="#grants">
          Grants &amp; rebates ({GRANTS.length})
        </a>
      </nav>

      {regions.map((g) => (
        <section
          className="region-section"
          id={`region-${regionSlug(g.region)}`}
          key={g.region}
        >
          <h2>
            {g.region}{" "}
            <span className="region-meta">
              {g.items.length}{" "}
              {g.items.length === 1 ? "tender" : "tenders"} · earliest closing{" "}
              {earliestClosing(g.items)}
            </span>
          </h2>
          {g.items.map((t) => (
            <TenderCard key={t.id} t={t} />
          ))}
        </section>
      ))}

      <section className="region-section" id="long-window">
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

      <section className="region-section" id="grants">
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

      <p className="provenance">
        All items come from Issue #2 (week of Nov 23, 2026), checked against
        their official source pages or the official CanadaBuys open-data
        record. Where a source didn&apos;t publish a value, time, or
        timezone, we say so — we don&apos;t fill it in. Always confirm
        details on the official source page before bidding — buyers can amend
        deadlines.
      </p>

      <div className="cta-box">
        <p>
          <strong>Want the next issue in your inbox?</strong> Get the free
          sample first, then join the founding cohort — $29/month locked
          (regular $49/month). Nobody is charged from the signup form.
        </p>
        <a
          href={SIGNUP_URL}
          className="btn btn-primary"
          target="_blank"
          rel="noopener noreferrer"
        >
          Sign up free
        </a>
      </div>
    </div>
  );
}
