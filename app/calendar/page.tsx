import { Suspense } from "react";
import BidCalendar from "@/components/BidCalendar";

export default function CalendarPage() {
  return (
    <div className="container">
      <div className="page-head">
        <p className="section-label">Bid calendar</p>
        <h1>Every closing date, on a calendar</h1>
        <p className="week">
          Every tender on the board, placed on its closing day. Pick a
          date to see what closes — and what it&apos;s worth.
        </p>
        <p className="section-intro">
          Dates come from the tenders themselves, verified against their
          official source pages. Where a listing states a time, the card
          shows it; where it doesn&apos;t, the card says so. Long-window
          items — advance notices whose response date is months out — are
          marked, not mixed in silently.
        </p>
      </div>
      <Suspense fallback={<p>Loading calendar…</p>}>
        <BidCalendar />
      </Suspense>
    </div>
  );
}
