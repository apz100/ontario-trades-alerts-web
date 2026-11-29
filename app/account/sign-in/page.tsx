import type { Metadata } from "next";
import Link from "next/link";
import SignInForm from "@/components/SignInForm";

export const metadata: Metadata = {
  title: "Sign in — Ontario Trades Alerts",
  description:
    "Sign in to your Ontario Trades Alerts member account with a magic link — no password.",
};

export const dynamic = "force-dynamic";

export default async function SignInPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string; error?: string; email?: string }>;
}) {
  const params = await searchParams;
  const next =
    typeof params.next === "string" && params.next.startsWith("/")
      ? params.next
      : "/account";
  const email =
    typeof params.email === "string" && params.email.includes("@")
      ? params.email
      : undefined;

  return (
    <div className="container">
      <div className="page-head">
        <Link href="/" className="back-link">
          ← Home
        </Link>
        <h1>Sign in</h1>
        <p className="week">One link, no password.</p>
        <p className="section-intro">
          Enter your email and we&apos;ll send you a sign-in link. If
          you&apos;re already on the free list, use the same email — your
          member account is the same address.
        </p>
      </div>
      <SignInForm next={next} linkError={params.error === "link"} email={email} />
    </div>
  );
}
