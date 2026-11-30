import type { Tender } from "@/lib/tenders";

// The one tender card, shared by /board, /sample and the board preview on
// /join — same markup everywhere, so a preview shows the real board, not
// a picture of it.
export default function TenderCard({ t }: { t: Tender }) {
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
