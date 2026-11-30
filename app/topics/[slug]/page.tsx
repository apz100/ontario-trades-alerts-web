import { notFound } from "next/navigation";
import Link from "next/link";
import fs from "fs";
import path from "path";
import Markdown from "@/components/Markdown";
import TenderCard from "@/components/TenderCard";
import GrantCard from "@/components/GrantCard";
import { TOPICS } from "@/lib/topics";
import { TENDERS } from "@/lib/tenders";
import { GRANTS } from "@/lib/grants";

export function generateStaticParams() {
  return TOPICS.map((topic) => ({ slug: topic.slug }));
}

function topicTenders(topic: (typeof TOPICS)[number]) {
  const hasFilter =
    topic.trades?.length || topic.regions?.length || topic.buyerIncludes?.length || topic.keywords?.length;
  if (!hasFilter) return [];
  return [...TENDERS]
    .filter((t) => {
      if (topic.trades?.length && !t.trades.some((tr) => topic.trades!.includes(tr))) return false;
      if (topic.regions?.length && !topic.regions.includes(t.region)) return false;
      if (
        topic.buyerIncludes?.length &&
        !topic.buyerIncludes.some((b) => t.buyer.includes(b))
      ) {
        return false;
      }
      if (topic.keywords?.length) {
        const hay = `${t.title} ${t.description}`.toLowerCase();
        if (!topic.keywords.some((k) => hay.includes(k.toLowerCase()))) return false;
      }
      return true;
    })
    .sort((a, b) => a.closesISO.localeCompare(b.closesISO));
}

export default async function TopicPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const topic = TOPICS.find((t) => t.slug === slug);
  if (!topic) notFound();

  const filePath = path.join(
    process.cwd(),
    "content",
    "topics",
    topic.file,
  );
  const content = fs.readFileSync(filePath, "utf8");

  const liveTenders = topicTenders(topic);
  const liveGrants = topic.grantIds
    ? GRANTS.filter((g) => topic.grantIds!.includes(g.id))
    : [];
  const hasLive = liveTenders.length > 0 || liveGrants.length > 0;
  const hasFilter =
    topic.trades?.length || topic.regions?.length || topic.buyerIncludes?.length || topic.keywords?.length || topic.grantIds?.length;

  return (
    <div className="container">
      <div className="page-head">
        <Link href="/topics" className="back-link">
          ← All topics
        </Link>
        <p className="section-label">Trade hub</p>
        <h1>{topic.title}</h1>
        <p className="week">{topic.description}</p>
      </div>

      <Markdown content={topic.intro} />

      {hasFilter && (
        <section className="section">
          <p className="section-label">Live on the board</p>
          <h2>Open now</h2>
          {hasLive ? (
            <>
              {liveTenders.map((t) => (
                <TenderCard key={t.id} t={t} />
              ))}
              {liveGrants.length > 0 && (
                <div className="grid" style={{ marginTop: 16 }}>
                  {liveGrants.map((g) => (
                    <GrantCard key={g.id} g={g} />
                  ))}
                </div>
              )}
              <p className="provenance">
                Live from the current board — every item verified against
                its official source page. New items land here as they post.
              </p>
            </>
          ) : (
            <p className="section-intro">
              Nothing open for this trade right now. New items land here as
              they post — and a saved search on your dashboard catches them
              the morning they appear.{" "}
              <Link href="/board">See the whole board →</Link>
            </p>
          )}
        </section>
      )}

      <section className="section">
        <p className="section-label">From the latest issue</p>
        <h2>This week&apos;s notes</h2>
        <Markdown content={content} />
      </section>

      <div className="cta-box">
        <p>
          <strong>Get every tender that fits your shop, weekly.</strong>{" "}
          The digest covers all of this — tenders, grants, and rebates —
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
