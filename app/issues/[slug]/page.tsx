import { notFound } from "next/navigation";
import Link from "next/link";
import fs from "fs";
import path from "path";
import Markdown from "@/components/Markdown";
import { ISSUES } from "@/lib/issues";
import { parseIssueTeaser } from "@/lib/issue-teaser";
import { createClient } from "@/lib/supabase/server";

export function generateStaticParams() {
  return ISSUES.map((issue) => ({ slug: issue.slug }));
}

export const dynamic = "force-dynamic";

// Full issues are a founding-member perk. Everyone else — logged out or
// on the free list — gets the header, the blurb, and a lock screen that
// points at /join. The free sample issue stays public on /sample; this
// page is the archive.
//
// Honest limitation, stated on the lock screen itself: this is a SOFT
// gate. The issue text lives in this site's public GitHub repo, so anyone
// who can read the repo can read the text. The hard paywall is the emailed
// weekly digest (Kit's paid segment), not this page. Moving issue content
// into Supabase Storage with RLS is the V2.1 hardening step.
export default async function IssuePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const issue = ISSUES.find((i) => i.slug === slug);
  if (!issue) notFound();

  let plan: string | null = null;
  let signedIn = false;
  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (user) {
      signedIn = true;
      const { data } = await supabase
        .from("profiles")
        .select("plan")
        .eq("id", user.id)
        .single();
      plan = (data as { plan?: string } | null)?.plan ?? "free";
    }
  } catch {
    // Supabase not configured — treat as logged out (lock screen).
    plan = null;
  }

  const unlocked = plan === "founding";

  const filePath = path.join(
    process.cwd(),
    "content",
    "issues",
    issue.file,
  );
  const content = unlocked ? fs.readFileSync(filePath, "utf8") : null;
  // The teaser parses titles + closing dates only — the full tender
  // descriptions stay behind the gate. The file is read server-side;
  // nothing beyond the parsed teaser ever reaches the page.
  const teaser = unlocked
    ? null
    : parseIssueTeaser(fs.readFileSync(filePath, "utf8"));

  return (
    <div className="container">
      <div className="page-head">
        <Link href="/issues" className="back-link">
          ← All issues
        </Link>
        <h1>Ontario Trades Alerts — {issue.title}</h1>
        <p className="week">{issue.week}</p>
        <p className="section-intro">{issue.blurb}</p>
      </div>

      {unlocked && content !== null ? (
        <Markdown content={content} />
      ) : (
        <>
          {teaser && (
            <section className="issue-teaser">
              <p className="section-label">Inside this issue</p>
              <p className="teaser-counts">
                {issue.tenderCount} tenders · {teaser.longWindow.length}{" "}
                long-window{" "}
                {teaser.longWindow.length === 1
                  ? "opportunity"
                  : "opportunities"}{" "}
                · {issue.grantCount} grants &amp; rebates
              </p>
              {teaser.tenders.length > 0 && (
                <>
                  <h2 className="teaser-heading">
                    Closing first — a taste
                  </h2>
                  <ul className="teaser-list">
                    {teaser.tenders.slice(0, 5).map((t) => (
                      <li
                        className="teaser-item"
                        key={`${t.closes}-${t.title}`}
                      >
                        <strong>{t.title}</strong>
                        <span className="teaser-meta">
                          {t.closes} · {t.buyer}
                        </span>
                        {t.sourceUrl && (
                          <a
                            className="source-link"
                            href={t.sourceUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            Official source →
                          </a>
                        )}
                      </li>
                    ))}
                  </ul>
                </>
              )}
              {teaser.longWindow.length > 0 && (
                <>
                  <h2 className="teaser-heading">
                    Long-window opportunities
                  </h2>
                  <ul className="teaser-list teaser-list-plain">
                    {teaser.longWindow.slice(0, 3).map((w) => (
                      <li key={w.title}>
                        {w.title}
                        {w.closes ? (
                          <> — response by {w.closes}</>
                        ) : null}
                      </li>
                    ))}
                  </ul>
                </>
              )}
              {teaser.grants.length > 0 && (
                <>
                  <h2 className="teaser-heading">Grants &amp; rebates</h2>
                  <ul className="teaser-list teaser-list-plain">
                    {teaser.grants.slice(0, 3).map((g) => (
                      <li key={g.title}>{g.title}</li>
                    ))}
                  </ul>
                </>
              )}
              <p className="teaser-more">
                That&apos;s the first few — the full issue has{" "}
                {issue.tenderCount} tenders, {teaser.longWindow.length}{" "}
                long-window{" "}
                {teaser.longWindow.length === 1
                  ? "opportunity"
                  : "opportunities"}{" "}
                and {issue.grantCount} grants &amp; rebates, every one
                verified against its official source.
              </p>
            </section>
          )}

          <div className="lock-screen">
          <h2>Full issues are for founding members</h2>
          <p>
            {signedIn
              ? "You're on the free list — the full issue archive unlocks when you join the founding cohort."
              : "Sign in to read the full issue, or join the founding cohort to unlock the whole archive."}
          </p>
          <p>
            Founding is <strong>$29/month, locked</strong> (regular
            $49/month): the full weekly digest, filtered to your trade and
            region, plus closing-soon alerts and this archive.
          </p>
          <p>
            <Link href="/join" className="btn btn-primary">
              Become a founding member — $29/mo
            </Link>
          </p>
          <p className="cta-secondary">
            or{" "}
            <Link href="/sample">read the free sample issue →</Link>
            {!signedIn && (
              <>
                {" · "}
                <Link href="/account/sign-in">sign in →</Link>
              </>
            )}
          </p>
          <p className="form-note">
            A plain note on the gate itself: this archive page is a soft
            gate — the issue text lives in this site&apos;s public code
            repository. The real paywall is the emailed weekly digest, which
            only goes to founding members.
          </p>
          </div>
        </>
      )}

      <div className="cta-box">
        <p>
          <strong>Want the next issue in your inbox?</strong> Get the free
          sample first, then join the founding cohort — $29/month locked
          (regular $49/month). Nobody is charged from the signup form.
        </p>
        <Link href="/join" className="btn btn-primary">
          Become a founding member
        </Link>
        <p className="cta-secondary">
          or <Link href="/sample">start with the free sample →</Link>
        </p>
      </div>
    </div>
  );
}
