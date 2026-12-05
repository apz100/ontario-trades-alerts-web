import AwardsHub from "@/components/AwardsHub";
import { AWARDS, AWARDS_TOTAL_STATED } from "@/lib/awards";

const totalFormatted = new Intl.NumberFormat("en-CA", {
  style: "currency",
  currency: "CAD",
  maximumFractionDigits: 0,
}).format(AWARDS_TOTAL_STATED);

export default function AwardsPage() {
  return (
    <div className="container">
      <div className="page-head">
        <p className="section-label">Awards intel</p>
        <h1>Who won — and for how much</h1>
        <p className="week">
          {AWARDS.length} verified recent Ontario awards ·{" "}
          {totalFormatted} in stated amounts
        </p>
        <p className="section-intro">
          The tenders on the board don&apos;t end at the closing date —
          they end with a name and a number. This is the other half of the
          market: who actually wins Ontario public-sector work, what it
          pays, and which buyers keep awarding it. Use it to price your
          next bid and to find the buyers who buy what you sell.
        </p>
      </div>
      <AwardsHub />
    </div>
  );
}
