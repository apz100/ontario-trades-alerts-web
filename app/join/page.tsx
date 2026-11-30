import type { Metadata } from "next";
import Link from "next/link";
import AlertSample from "@/components/AlertSample";
import BoardPreview from "@/components/BoardPreview";
import PlanComparison from "@/components/PlanComparison";
import { TENDERS } from "@/lib/tenders";

export const metadata: Metadata = {
  title: "Become a founding member — Ontario Trades Alerts",
  description:
    "Join the founding cohort: the weekly digest of Ontario tenders, grants & rebates, filtered by your trade and region. $29/month locked (regular $49/month).",
};

// Soonest-closing tender on the board — the sample alert is rendered from
// this live tender, not a mockup.
const SOONEST_CLOSING = [...TENDERS]
  .filter((t) => t.type === "tender")
  .sort((a, b) => a.closesISO.localeCompare(b.closesISO))[0];

export default function JoinPage() {
  return (
    <div className="container">
      <div className="page-head">
        <Link href="/" className="back-link">
          ← Home
        </Link>
        <h1>Become a founding member</h1>
        <p className="week">
          $29/month, locked — regular price $49/month after the founding
          cohort.
        </p>
        <p className="section-intro">
          The weekly digest, filtered to your trade and region. Every tender,
          grant &amp; rebate that matters to your shop, deadline-first, with
          the official link on everything. Not sure yet?{" "}
          <Link href="/sample">Read the free sample issue first →</Link>
        </p>
      </div>

      <div className="pricing">
        <div className="price-card featured">
          <h3>Founding member</h3>
          <p className="price">
            $29 <span>/ month, locked</span>
          </p>
          <ul className="join-list">
            <li>
              The full weekly digest, filtered by your trade and region
            </li>
            <li>Urgent closing-soon alerts for your trade and region</li>
            <li>
              Saved searches (up to 5) and the member archive of past
              issues
            </li>
            <li>Bid calendar — every closing date on a month view</li>
            <li>
              Grants tracker — open grants &amp; rebates, filtered to your
              trade
            </li>
            <li>Grants &amp; rebates for your shop and your customers</li>
            <li>Every item verified against its official source page</li>
            <li>Cancel anytime — no lock-in</li>
          </ul>
          <Link href="/signup" className="btn btn-primary">
            Join the free list — get the founding link first
          </Link>
          <p className="form-note">
            Founding checkout opens as soon as payments are connected. Join
            the free list now and you&apos;ll get the payment link first —
            nobody is charged until you choose to join.
          </p>
          <p className="cta-secondary">
            Not sure yet?{" "}
            <Link href="#preview">Try your board first ↓</Link>
          </p>
        </div>
        <div className="price-card">
          <h3>Free sample</h3>
          <p className="price">
            $0 <span>forever</span>
          </p>
          <p>
            One real issue — Issue #3, 32 tenders plus grants &amp; rebates
            — so you can see exactly what subscribers get before you pay
            anything.
          </p>
          <Link href="/sample">Read the sample →</Link>
        </div>
      </div>

      <section className="section" id="preview">
        <div className="container">
          <p className="section-label">Try it first</p>
          <h2>See your board before you join</h2>
          <p className="section-intro">
            Pick your trade and region — this is the live board, filtered
            the way a member&apos;s saved search filters it. No account
            needed to look. When it looks right, save it: your picks carry
            over to the signup form, and from there into your first saved
            search.
          </p>
          <BoardPreview />
          <AlertSample tender={SOONEST_CLOSING} />
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <PlanComparison />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2>How it works</h2>
          <div className="grid">
            <div className="card">
              <h3>1. Join the free list</h3>
              <p>
                Email, trade, and region — that&apos;s it. You get the free
                sample issue right away.
              </p>
            </div>
            <div className="card">
              <h3>2. Get the founding link first</h3>
              <p>
                The moment founding checkout opens, the free list gets the
                payment link before anyone else.
              </p>
            </div>
            <div className="card">
              <h3>3. $29/month, locked</h3>
              <p>
                Join the founding cohort and the rate never goes up for you.
                The digest arrives every week, filtered to your shop.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2>Questions, answered</h2>
          <div className="faq">
            <h3>Is the $29 really locked?</h3>
            <p>
              Yes. Founding members keep $29/month for as long as they stay
              subscribed. After the founding cohort, new members pay
              $49/month.
            </p>
            <h3>When do I get charged?</h3>
            <p>
              Not from this page and not from the signup form. When founding
              checkout opens, you get the payment link first and you choose
              to join. Billing starts when you join — never before.
            </p>
            <h3>What do I get every week?</h3>
            <p>
              The full digest — tenders from CanadaBuys, city &amp;
              school-board portals, MERX, Save on Energy, and Enbridge,
              plus grants &amp; rebates — filtered to your trade and region,
              deadline-first, with the official link on every item.
            </p>
            <h3>What if it&apos;s not useful?</h3>
            <p>
              Cancel anytime, in one click, no lock-in. The sample issue is
              yours to keep either way.
            </p>
            <h3>How many founding spots are there?</h3>
            <p>
              A small cohort while we prove it out — first come, first
              served. Once it fills, the price is $49/month.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
