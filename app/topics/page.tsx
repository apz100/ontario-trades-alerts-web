import Link from "next/link";
import { TOPICS } from "@/lib/topics";

export default function TopicsPage() {
  return (
    <div className="container">
      <div className="page-head">
        <h1>Topics</h1>
        <p className="week">
          Trade and subject pages, built from the verified issues — each with
          the official link on every item.
        </p>
      </div>
      <div className="section">
        <div className="grid">
          {TOPICS.map((topic) => (
            <div className="card" key={topic.slug}>
              <h3>{topic.title}</h3>
              <p>{topic.description}</p>
              <Link href={`/topics/${topic.slug}`}>Read →</Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
