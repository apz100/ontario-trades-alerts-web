import type { Metadata } from "next";
import Link from "next/link";
import { SIGNUP_URL } from "@/lib/issues";
import "./globals.css";

export const metadata: Metadata = {
  title:
    "Ontario Trades Alerts — Ontario tenders, grants & rebates for trades",
  description:
    "Every Ontario tender, grant & rebate that matters to trades & contractors, in one weekly email — deadline-first, in plain English, with the official link on everything.",
  metadataBase: new URL("https://ontario-trades-alerts-web.vercel.app"),
  openGraph: {
    title: "Ontario Trades Alerts",
    description:
      "Ontario tenders, grants & rebates for trades & contractors — verified against the official source, deadline-first.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-CA">
      <body>
        <header className="site-header">
          <div className="container header-inner">
            <Link href="/" className="brand">
              Ontario Trades Alerts
            </Link>
            <nav className="site-nav">
              <Link href="/board">Tender Board</Link>
              <Link href="/issues">Issues</Link>
              <Link href="/topics">Topics</Link>
              <a
                href={SIGNUP_URL}
                className="btn btn-nav"
                target="_blank"
                rel="noopener noreferrer"
              >
                Get the free sample
              </a>
            </nav>
          </div>
        </header>
        <main>{children}</main>
        <footer className="site-footer">
          <div className="container">
            <p>
              <strong>Ontario Trades Alerts</strong> — a weekly digest of
              Ontario tenders, grants &amp; rebates for trades &amp;
              contractors.
            </p>
            <p>
              Not affiliated with any government, portal, or buyer listed.
              Always confirm details on the official source page before
              bidding — buyers can amend deadlines.
            </p>
            <p>
              <a href={SIGNUP_URL} target="_blank" rel="noopener noreferrer">
                Sign up free
              </a>{" "}
              ·{" "}
              <Link href="/board">Tender board</Link> ·{" "}
              <Link href="/issues">Issue archive</Link> ·{" "}
              <Link href="/topics">Topics</Link>
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
