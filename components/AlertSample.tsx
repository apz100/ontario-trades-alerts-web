import type { Tender } from "@/lib/tenders";

// A sample closing alert, rendered as a live card from the real board —
// not an image, not a mockup. It shows what a founding member's alert
// email looks like, using the soonest-closing tender on the board right
// now. The caption is honest about the state of alerts: built, but not
// sending until the sending domain is set up.
export default function AlertSample({ tender }: { tender: Tender }) {
  return (
    <div className="alert-sample">
      <p className="alert-sample-label">
        Sample alert — what founding members get emailed
      </p>
      <div className="alert-sample-mail">
        <p className="alert-sample-from">
          Ontario Trades Alerts · Closing alert
        </p>
        <p className="alert-sample-subject">
          Closing soon: {tender.title}
        </p>
        <p className="alert-sample-body">
          {tender.buyer} · {tender.location}
          <br />
          Closes: {tender.closesLabel}
        </p>
        <p className="alert-sample-body">
          This alert goes to founding members whose saved search matches
          this tender — so a job you&apos;d bid on never slips past while
          you&apos;re on site.
        </p>
      </div>
      <p className="form-note">
        Alerts are built and will start sending once the sending domain is
        set up — founding members get them first.
      </p>
    </div>
  );
}
