// Free vs founding, side by side — the same table on the homepage pricing
// section and on /join, so a visitor can see what the monthly membership
// adds without reading a wall of copy. Honest to what exists today: the
// weekly digest is paid-only, and closing alerts are built but not sending
// until the sending domain is set up — the footnote says so plainly rather
// than presenting alerts as live.
const ROWS: {
  label: string;
  free: string;
  founding: string;
}[] = [
  { label: "Free sample issue", free: "✓", founding: "✓" },
  {
    label: "Full weekly digest, filtered to your trade & region",
    free: "—",
    founding: "✓",
  },
  { label: "Saved searches (up to 5)", free: "—", founding: "✓" },
  { label: "Closing-soon alerts", free: "—", founding: "✓ *" },
  { label: "Member archive — past issues", free: "—", founding: "✓" },
  {
    label: "Bid calendar — every closing date, month view",
    free: "✓",
    founding: "✓",
  },
  {
    label: "Grants tracker — open grants & rebates, filtered to your trade",
    free: "✓",
    founding: "✓",
  },
  {
    label: "Founding price lock — $29/month (regular $49)",
    free: "—",
    founding: "✓",
  },
  { label: "Cancel anytime, no lock-in", free: "✓", founding: "✓" },
];

export default function PlanComparison() {
  return (
    <div className="compare-wrap">
      <table className="compare-table">
        <caption className="compare-caption">
          Free vs founding — what the monthly membership adds
        </caption>
        <thead>
          <tr>
            <th scope="col">What you get</th>
            <th scope="col">Free</th>
            <th scope="col">Founding · $29/mo, locked</th>
          </tr>
        </thead>
        <tbody>
          {ROWS.map((row) => (
            <tr key={row.label}>
              <th scope="row">{row.label}</th>
              <td>{row.free}</td>
              <td>{row.founding}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="form-note">
        * Closing alerts are built and will start sending once the sending
        domain is set up — founding members get them first. The weekly digest
        is paid-only: the free list gets the sample issue and the founding
        invitation. The bid calendar and grants tracker are free to browse —
        founding members get them wired into their saved searches and alerts.
      </p>
    </div>
  );
}
