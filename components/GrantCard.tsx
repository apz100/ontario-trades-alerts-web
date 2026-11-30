import type { Grant } from "@/lib/grants";

// One grant card, shared by the grants tracker and the trade hubs —
// same markup everywhere, live data only.
export default function GrantCard({ g }: { g: Grant }) {
  return (
    <article className="card">
      <h3>
        {g.title}
        {g.closed && <span className="badge badge-closed">Closed</span>}
      </h3>
      <p>{g.description}</p>
      {(g.trades?.length || g.regions?.length) && (
        <p className="meta">
          {g.trades?.length
            ? `For: ${g.trades.join(", ")}`
            : "For: all trades"}
          {g.regions?.length ? ` · ${g.regions.join(", ")}` : ""}
        </p>
      )}
      <a
        className="source-link"
        href={g.sourceUrl}
        target="_blank"
        rel="noopener noreferrer"
      >
        Official source →
      </a>
    </article>
  );
}
