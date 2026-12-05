import type { Award } from "@/lib/awards";

// One award card — winner, amount (only where the official source states
// one), award date, and the official source link. Same markup everywhere.
export default function AwardCard({ a }: { a: Award }) {
  return (
    <article className="card">
      <h3>{a.title}</h3>
      <p className="meta">
        {a.buyer} · {a.location}
      </p>
      <p>
        <strong>Won by:</strong> {a.winner}
      </p>
      <p>
        <strong>Awarded:</strong> {a.awardDateLabel}
        {" · "}
        <strong>Amount:</strong>{" "}
        {a.amount ? (
          a.amount
        ) : (
          <span>not stated on the official page</span>
        )}
      </p>
      <p>{a.description}</p>
      <p className="meta">For: {a.trades.join(", ")}</p>
      <a
        className="source-link"
        href={a.sourceUrl}
        target="_blank"
        rel="noopener noreferrer"
      >
        {a.sourceLabel} →
      </a>
      {a.sourceNote && <p className="meta">{a.sourceNote}</p>}
    </article>
  );
}
