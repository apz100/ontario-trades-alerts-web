import GrantsHub from "@/components/GrantsHub";

export default function GrantsPage() {
  return (
    <div className="container">
      <div className="page-head">
        <p className="section-label">Grants tracker</p>
        <h1>Grants &amp; rebates for Ontario trades</h1>
        <p className="week">
          The open programs worth knowing about — training grants, hiring
          incentives, energy retrofits — plus the closed ones people still
          quote by mistake.
        </p>
        <p className="section-intro">
          Separate from the tender board on purpose: these aren&apos;t
          contracts to bid on, they&apos;re money on the table for your
          business or your customers&apos; projects. Filter by your trade
          to see what applies to your shop.
        </p>
      </div>
      <GrantsHub />
    </div>
  );
}
