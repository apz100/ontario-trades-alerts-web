import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { Inter, Oswald } from "next/font/google";
import AuthNav from "@/components/AuthNav";
import ServiceWorkerRegister from "@/components/ServiceWorkerRegister";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });
const oswald = Oswald({ subsets: ["latin"], weight: ["600", "700"] });

export const viewport: Viewport = {
  themeColor: "#14213d",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title:
    "Ontario Trades Alerts — Ontario tenders, grants & rebates for trades",
  description:
    "Every Ontario tender, grant & rebate that matters to trades & contractors, in one weekly email — deadline-first, in plain English, with the official link on everything.",
  metadataBase: new URL("https://ontario-trades-alerts-web.vercel.app"),
  appleWebApp: {
    capable: true,
    title: "Trades Alerts",
    statusBarStyle: "default",
  },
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
      <body className={inter.className}>
        <ServiceWorkerRegister />
        <header className="site-header">
          <div className="container header-inner">
            <Link href="/" className="brand">
              <img
                src="/brand-mark.webp"
                alt="Ontario Trades Alerts logo"
                className="brand-mark"
              />
              <span className={`brand-name ${oswald.className}`}>
                Ontario Trades <span className="brand-alerts">Alerts</span>
              </span>
            </Link>
            <nav className="site-nav">
              <Link href="/board">Tender Board</Link>
              <Link href="/calendar">Calendar</Link>
              <Link href="/grants">Grants</Link>
              <Link href="/awards">Awards</Link>
              <Link href="/learn">Learn</Link>
              <Link href="/issues">Issues</Link>
              <Link href="/topics">Topics</Link>
              <AuthNav />
            </nav>
          </div>
        </header>
        <main>{children}</main>
        <footer className="site-footer">
          <div className="container">
            <img
              src="/brand-wordmark.webp"
              alt="Ontario Trades Alerts"
              className="footer-logo"
            />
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
              <Link href="/signup">Sign up free</Link>{" "}
              ·{" "}
              <Link href="/join">Become a founding member</Link>{" "}
              ·{" "}
              <Link href="/board">Tender board</Link> ·{" "}
              <Link href="/calendar">Bid calendar</Link> ·{" "}
              <Link href="/grants">Grants</Link> ·{" "}
              <Link href="/awards">Awards</Link> ·{" "}
              <Link href="/issues">Issue archive</Link> ·{" "}
              <Link href="/topics">Topics</Link> ·{" "}
              <Link href="/learn">Learn</Link>
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
