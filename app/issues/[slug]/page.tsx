import { notFound } from "next/navigation";
import Link from "next/link";
import fs from "fs";
import path from "path";
import Markdown from "@/components/Markdown";
import { ISSUES, SIGNUP_URL } from "@/lib/issues";

export function generateStaticParams() {
  return ISSUES.map((issue) => ({ slug: issue.slug }));
}

export default async function IssuePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const issue = ISSUES.find((i) => i.slug === slug);
  if (!issue) notFound();

  const filePath = path.join(
    process.cwd(),
    "content",
    "issues",
    issue.file,
  );
  const content = fs.readFileSync(filePath, "utf8");

  return (
    <div className="container">
      <div className="page-head">
        <Link href="/issues" className="back-link">
          ← All issues
        </Link>
        <h1>Ontario Trades Alerts — {issue.title}</h1>
        <p className="week">{issue.week}</p>
      </div>
      <Markdown content={content} />
      {issue.kitUrl && (
        <p className="provenance">
          Also published on Kit:{" "}
          <a href={issue.kitUrl} target="_blank" rel="noopener noreferrer">
            {issue.kitUrl}
          </a>
        </p>
      )}
      <div className="cta-box">
        <p>
          <strong>Want the next issue in your inbox?</strong> Get the free
          sample first, then join the founding cohort — $29/month locked
          (regular $49/month). Nobody is charged from the signup form.
        </p>
        <a
          href={SIGNUP_URL}
          className="btn btn-primary"
          target="_blank"
          rel="noopener noreferrer"
        >
          Sign up free
        </a>
      </div>
    </div>
  );
}
