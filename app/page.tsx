import Link from "next/link";
import { ISSUES, SIGNUP_URL } from "@/lib/issues";
import { TOPICS } from "@/lib/topics";
import { TENDERS } from "@/lib/tenders";

const NEXT_CLOSING = [...TENDERS]
  .filter((t) => t.type === "tender")
  .sort((a, b) => a.closesISO.localeCompare(b.closesISO))
  .slice(0, 5);

export default function Home() {
  const latest = ISSUES[0];

  return (
    <>
      <section className="hero">
        <div className="container">
          <h1>
            Every Ontario tender, grant &amp; rebate that matters to your
            trade — in one email, deadline-first.
          </h1>
          <p className="lede">
            Ontario Trades Alerts is a weekly digest for trades &amp;
            contractors. Every item is checked against its official source
            page, with the official link on everything. No invented
            deadlines, no filler.
          </p>
          <div className="hero-cta">
            <Link href="/sample" className="btn btn-primary">
              Read the free sample issue
            </Link>
            <Link href="/board" className="btn btn-secondary">
              Browse the tender board
            </Link>
          </div>
          <p className="hero-note">
            Free sample first. Founding cohort $29/month locked (regular
            $49/month) — joining is a separate step after the sample; nobody
            is charged from the signup form.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2>What you get, every week</h2>
          <p className="section-intro">
            Commercial and public-sector work, not residential-only — from
            CanadaBuys, city &amp; school-board portals, MERX, Save on
            Energy, Enbridge, and more.
          </p>
          <div className="grid">
            <div className="card">
              <h3>Tenders, deadline-first</h3>
              <p>
                Federal, municipal, and school-board tenders across Ontario —
                HVAC, plumbing, electrical, roofing, general construction,
                civil, landscaping, and snow &amp; ice.
              </p>
            </div>
            <div className="card">
              <h3>Grants &amp; rebates</h3>
              <p>
                Money for your shop and your customers — apprentice
                incentives, the Ontario Job Grant, Save on Energy, and
                Enbridge programs, with the catch stated plainly.
              </p>
            </div>
            <div className="card">
              <h3>Filtered to your trade &amp; region</h3>
              <p>
                A Whitby HVAC shop doesn&apos;t wade through Sudbury window
                jobs. Filter the board by trade, region, and closing date.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <h2>Closing soon</h2>
          <p className="section-intro">
            The next five tenders on the board, deadline-first. See them all
            on the{" "}
            <Link href="/board">tender board</Link>.
          </p>
          <div className="grid">
            {NEXT_CLOSING.map((t) => (
              <div className="card" key={t.id}>
                <h3>{t.title}</h3>
                <p>
                  {t.buyer} · {t.location}
                </p>
                <p className="meta">{t.closesLabel}</p>
                <a
                  href={t.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Official source →
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2>Latest issues</h2>
          <p className="section-intro">
            Read the full issues — every tender, grant, and rebate, with the
            official link on everything.
          </p>
          <div className="grid">
            <div className="card">
              <h3>{latest.title}</h3>
              <p>{latest.week}</p>
              <p>{latest.blurb}</p>
              <p className="meta">
                {latest.tenderCount} tenders · {latest.grantCount} grants &amp;
                rebates
              </p>
              <Link href={`/issues/${latest.slug}`}>Read the issue →</Link>
            </div>
            <div className="card">
              <h3>Free sample issue</h3>
              <p>Week of November 23, 2026</p>
              <p>
                The real thing — 34 verified tenders plus grants &amp;
                rebates, grouped by region. This is exactly what subscribers
                get.
              </p>
              <p className="meta">
                34 tenders · 8 grants &amp; rebates
              </p>
              <Link href="/sample">Read the sample →</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <h2>Browse by topic</h2>
          <p className="section-intro">
            Trade and subject pages, built from the verified issues.
          </p>
          <div className="grid">
            {TOPICS.map((topic) => (
              <div className="card" key={topic.slug}>
                <h3>{topic.title}</h3>
                <p>{topic.description}</p>
                <Link href={`/topics/${topic.slug}`}>Read →</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2>Pricing</h2>
          <p className="section-intro">
            The sample issue is free. The paid digest is a small founding
            cohort while we prove it out.
          </p>
          <div className="pricing">
            <div className="price-card">
              <h3>Free sample</h3>
              <p className="price">
                $0 <span>forever</span>
              </p>
              <p>
                The free sample — Issue #2, the real thing, 34 tenders plus
                grants &amp; rebates, so you can see exactly what
                subscribers get.
              </p>
              <Link href="/sample">Read the sample →</Link>
            </div>
            <div className="price-card featured">
              <h3>Founding member</h3>
              <p className="price">
                $29 <span>/ month, locked</span>
              </p>
              <p>
                The full weekly digest, filtered by your trade and region.
                Regular price $49/month after the founding cohort. Joining
                is a separate step after the sample — nobody is charged
                from the signup form.
              </p>
              <a
                href={SIGNUP_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                Sign up free →
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
