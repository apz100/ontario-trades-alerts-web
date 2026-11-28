import { notFound } from "next/navigation";
import Link from "next/link";
import fs from "fs";
import path from "path";
import Markdown from "@/components/Markdown";
import { TOPICS } from "@/lib/topics";
import { SIGNUP_URL } from "@/lib/issues";

export function generateStaticParams() {
  return TOPICS.map((topic) => ({ slug: topic.slug }));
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

  return (
    <div className="container">
      <div className="page-head">
        <Link href="/topics" className="back-link">
          ← All topics
        </Link>
        <h1>{topic.title}</h1>
        <p className="week">{topic.description}</p>
      </div>
      <Markdown content={content} />
      <p className="provenance">
        Also published on Kit:{" "}
        <a href={topic.kitUrl} target="_blank" rel="noopener noreferrer">
          {topic.kitUrl}
        </a>
      </p>
      <div className="cta-box">
        <p>
          <strong>Get every tender that fits your shop, weekly.</strong>{" "}
          The digest covers all of this — tenders, grants, and rebates —
          filtered by your trade and region.
        </p>
        <a
          href={SIGNUP_URL}
          className="btn btn-primary"
          target="_blank"
          rel="noopener noreferrer"
        >
          Get the free sample issue
        </a>
      </div>
    </div>
  );
}
