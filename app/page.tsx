import Link from "next/link";
import PlanComparison from "@/components/PlanComparison";
import InstallPrompt from "@/components/InstallPrompt";
import { GUIDES } from "@/lib/learn";
import { ISSUES } from "@/lib/issues";
import { TOPICS } from "@/lib/topics";
import { TENDERS } from "@/lib/tenders";

const FEATURED_GUIDES = [
  "how-public-tendering-works",
  "pre-qualifications-explained",
  "reading-addenda",
]
  .map((slug) => GUIDES.find((g) => g.slug === slug)!)
  .filter(Boolean);

const NEXT_CLOSING = [...TENDERS]
  .filter((t) => t.type === "tender")
  .sort((a, b) => a.closesISO.localeCompare(b.closesISO))
  .slice(0, 3);

export default function Home() {
  const latest = ISSUES[0];

  return (
    <>
      <section className="hero">
        <div className="container">
          <p className="hero-eyebrow">
            Weekly digest · Ontario trades &amp; contractors
          </p>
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
              Get the free sample
            </Link>
            <Link href="/board" className="btn btn-secondary">
              Browse the tender board
            </Link>
          </div>
          <div className="hero-stats">
            <div>
              <span>36</span> tenders on the board
            </div>
            <div>
              <span>8</span> grants &amp; rebates
            </div>
            <div>
              <span>$29/mo</span> founding, locked
            </div>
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
          <p className="section-label">The weekly digest</p>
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
          <p className="section-label">Deadline-first</p>
          <h2>Closing soon</h2>
          <p className="section-intro">
            The next three tenders on the board, deadline-first. See them all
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
          <p className="section-label">Founding cohort</p>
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
                The free sample — Issue #3, the real thing, 32 tenders plus
                4 still open from Issue #2, and grants &amp; rebates, so you
                can see exactly what subscribers get.
              </p>
              <Link href="/sample">Read the sample →</Link>
            </div>
            <div className="price-card featured">
              <h3>Founding member</h3>
              <p className="price">
                $29 <span>/ month, locked</span>
              </p>
              <p>
                The full weekly digest, filtered by your trade and region —
                plus saved searches (5), closing-soon alerts, the member
                archive, the bid calendar, and the grants tracker. Regular
                price $49/month after the founding cohort. Founding checkout
                opens soon — join the free list now and you&apos;ll get the
                payment link first.
              </p>
              <p>
                <Link href="/join#preview">
                  Try your board first — pick your trade &amp; region →
                </Link>
              </p>
              <Link href="/join">Become a founding member →</Link>
            </div>
          </div>
          <PlanComparison />
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <p className="section-label">Tools included</p>
          <h2>More than a digest</h2>
          <p className="section-intro">
            The membership is the weekly digest — but the same verified
            data powers tools you can use any day of the week.
          </p>
          <div className="grid">
            <div className="card">
              <h3>Bid calendar</h3>
              <p>
                Every closing date on a month view. Pick a date to see
                what closes — and what it&apos;s worth.
              </p>
              <Link href="/calendar">Open the calendar →</Link>
            </div>
            <div className="card">
              <h3>Grants tracker</h3>
              <p>
                The open grants and rebates for your trade — plus the
                closed ones people still quote by mistake.
              </p>
              <Link href="/grants">Browse grants →</Link>
            </div>
            <div className="card">
              <h3>Who won</h3>
              <p>
                The awards behind the board — who won the last round of
                tenders, and for how much. Price your next bid against
                real numbers.
              </p>
              <Link href="/awards">See who won →</Link>
            </div>
            <div className="card">
              <h3>Take it with you</h3>
              <InstallPrompt />
            </div>
            <div className="card">
              <h3>Member dashboard</h3>
              <p>
                Your board, filtered by your saved searches, with the
                closings that matter to your shop front and centre.
              </p>
              <Link href="/account">Go to your dashboard →</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <p className="section-label">Read the issues</p>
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
              <p>Week of November 30, 2026</p>
              <p>
                The real thing — 36 tenders on the board plus grants &amp;
                rebates, grouped by region. This is exactly what subscribers
                get.
              </p>
              <p className="meta">
                36 tenders · 8 grants &amp; rebates
              </p>
              <Link href="/sample">Read the sample →</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <p className="section-label">Browse by trade</p>
          <h2>Browse by topic</h2>
          <p className="section-intro">
            Trade and subject pages, built from the verified issues.
          </p>
          <div className="topic-chips">
            {TOPICS.map((topic) => (
              <Link
                key={topic.slug}
                href={`/topics/${topic.slug}`}
                className="topic-chip"
              >
                {topic.title}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <p className="section-label">Learn the ropes</p>
          <h2>Guides for bidding on public work</h2>
          <p className="section-intro">
            Short, plain guides — written from the listings we actually
            check every week. No invented deadlines or process details.
          </p>
          <div className="grid">
            {FEATURED_GUIDES.map((guide) => (
              <div className="card" key={guide.slug}>
                <h3>{guide.title}</h3>
                <p>{guide.blurb}</p>
                <Link href={`/learn/${guide.slug}`}>Read the guide →</Link>
              </div>
            ))}
          </div>
          <p>
            <Link href="/learn">All guides →</Link>
          </p>
        </div>
      </section>
    </>
  );
}
