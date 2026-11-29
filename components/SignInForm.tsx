"use client";

import { useState } from "react";
import Link from "next/link";
import { getBrowserClient } from "@/lib/supabase/client";
import { SITE_URL } from "@/lib/site";

type Status = "idle" | "sending" | "done" | "error";

// Magic-link sign-in, the only sign-in method in V2. No password exists
// anywhere — nothing to reset, nothing to leak. If the email isn't a
// member yet, Supabase creates the account (that's the claim flow: use
// the same email you joined the free list with and we'll pull in your
// trade and region choices).
export default function SignInForm({
  next,
  linkError,
  email: emailProp,
}: {
  next: string;
  linkError: boolean;
  email?: string;
}) {
  const [status, setStatus] = useState<Status>("idle");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    setStatus("sending");
    setMessage("");
    const formEmail = String(
      new FormData(e.currentTarget).get("email") ?? "",
    ).trim();
    try {
      const supabase = getBrowserClient();
      const { error } = await supabase.auth.signInWithOtp({
        email: formEmail,
        options: {
          emailRedirectTo: `${SITE_URL}/auth/callback?next=${encodeURIComponent(next)}`,
        },
      });
      if (error) throw error;
      setEmail(formEmail);
      setStatus("done");
    } catch (err) {
      console.error(err);
      setMessage(
        "That didn't go through — check the email address and try again.",
      );
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <div className="form-success">
        <h2>Check your inbox.</h2>
        <p>
          We sent a sign-in link to <strong>{email}</strong>. Click it and
          you&apos;re in — the link works once and expires in an hour.
        </p>
        <p>
          Nothing in your inbox? Check spam, then try again — the link is
          sent fresh each time.
        </p>
        <p>
          <Link href="/signup">Not on the free list yet? Join it first →</Link>
        </p>
      </div>
    );
  }

  return (
    <form className="signup-form" onSubmit={handleSubmit}>
      {linkError && (
        <p className="form-error" role="alert">
          That sign-in link didn&apos;t work — it may have expired or already
          been used. Enter your email below and we&apos;ll send a fresh one.
        </p>
      )}
      <div className="form-field">
        <label htmlFor="email">Email</label>
        <input
          type="email"
          id="email"
          name="email"
          placeholder="you@company.ca"
          autoComplete="email"
          defaultValue={emailProp ?? ""}
          required
        />
      </div>
      {status === "error" && (
        <p className="form-error" role="alert">
          {message}
        </p>
      )}
      <button
        type="submit"
        className="btn btn-primary form-submit"
        disabled={status === "sending"}
      >
        {status === "sending" ? "Sending…" : "Email me a sign-in link"}
      </button>
      <p className="form-note">
        No password to remember. Already on the free list? Use the same
        email — we&apos;ll pull in the trade and region choices from your
        signup. New here?{" "}
        <Link href="/signup">Join the free list →</Link>
      </p>
    </form>
  );
}
