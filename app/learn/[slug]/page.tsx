import { notFound } from "next/navigation";
import Link from "next/link";
import Markdown from "@/components/Markdown";
import { GUIDES } from "@/lib/learn";

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = GUIDES.find((g) => g.slug === slug);
  return {
    title: guide
      ? `${guide.title} — Ontario Trades Alerts`
      : "Learn — Ontario Trades Alerts",
    description: guide?.blurb,
  };
}

export default async function GuidePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = GUIDES.find((g) => g.slug === slug);
  if (!guide) notFound();

  const others = GUIDES.filter((g) => g.slug !== slug).slice(0, 3);

  return (
    <div className="container">
      <div className="page-head">
        <Link href="/learn" className="back-link">
          ← All guides
        </Link>
        <h1>{guide.title}</h1>
        <p className="section-intro">{guide.blurb}</p>
      </div>

      <Markdown content={guide.body} />

      <section className="section">
        <h2>Sources</h2>
        <p className="section-intro">
          The official pages behind this guide. Always confirm details on
          the official source before bidding — buyers can amend deadlines.
        </p>
        <ul>
          {guide.sources.map((s) => (
            <li key={s.url}>
              <a href={s.url} target="_blank" rel="noopener noreferrer">
                {s.label} →
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="section">
        <p className="section-label">Keep learning</p>
        <h2>More guides</h2>
        <div className="grid">
          {others.map((g) => (
            <div className="card" key={g.slug}>
              <h3>{g.title}</h3>
              <p>{g.blurb}</p>
              <Link href={`/learn/${g.slug}`}>Read the guide →</Link>
            </div>
          ))}
        </div>
      </section>

      <div className="cta-box">
        <p>
          <strong>Want the work itself, weekly?</strong> The digest is the
          tenders, grants, and rebates that fit your shop, deadline-first —
          filtered by your trade and region.
        </p>
        <Link href="/sample" className="btn btn-primary">
          Get the free sample issue
        </Link>{" "}
        <Link href="/join" className="btn btn-secondary">
          Become a founding member
        </Link>
      </div>
    </div>
  );
}
