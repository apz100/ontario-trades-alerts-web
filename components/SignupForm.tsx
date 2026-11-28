"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ALL_ONTARIO_OPTION,
  CONSENT_OPTION,
  KIT_SUBSCRIBE_URL,
  REGION_GROUPS,
  TRADE_OPTIONS,
} from "@/lib/signup-form";

type Status = "idle" | "sending" | "done" | "error";

export default function SignupForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [email, setEmail] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    setStatus("sending");
    const data = new FormData(e.currentTarget);
    try {
      const res = await fetch(KIT_SUBSCRIBE_URL, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
      });
      if (!res.ok) throw new Error("subscribe failed");
      setEmail(String(data.get("email_address") ?? ""));
      setStatus("done");
    } catch {
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <div className="form-success">
        <h2>You&apos;re on the list.</h2>
        <p>
          We sent a confirmation email to <strong>{email}</strong>. Click the
          link in it to start receiving the digest — nothing arrives until you
          confirm.
        </p>
        <p>
          While you wait, have a look at what subscribers get:{" "}
          <Link href="/sample">Read the free sample issue →</Link>
        </p>
        <p>
          Want it every week? Founding members get the full weekly digest
          for <strong>$29/month, locked</strong> (regular $49/month).{" "}
          <Link href="/join">Join the founding cohort →</Link>
        </p>
      </div>
    );
  }

  return (
    <form className="signup-form" onSubmit={handleSubmit}>
      <div className="form-field">
        <label htmlFor="email_address">Email</label>
        <input
          type="email"
          id="email_address"
          name="email_address"
          placeholder="you@company.ca"
          autoComplete="email"
          required
        />
      </div>

      <fieldset className="check-group">
        <legend>Trade(s)</legend>
        <div className="check-grid">
          {TRADE_OPTIONS.map((t) => (
            <label className="check-item" key={t.id}>
              <input type="checkbox" name="tags[]" value={t.id} />
              {t.label}
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className="check-group">
        <legend>Region(s)</legend>
        <label className="check-item check-item-wide">
          <input
            type="checkbox"
            name="tags[]"
            value={ALL_ONTARIO_OPTION.id}
          />
          {ALL_ONTARIO_OPTION.label}
        </label>
        {REGION_GROUPS.map((group) => (
          <details key={group.heading} className="check-subgroup">
            <summary className="check-subheading">
              {group.heading} ({group.options.length})
            </summary>
            <div className="check-grid">
              {group.options.map((o) => (
                <label className="check-item" key={o.id}>
                  <input type="checkbox" name="tags[]" value={o.id} />
                  {o.label}
                </label>
              ))}
            </div>
          </details>
        ))}
      </fieldset>

      <div className="form-field">
        <label htmlFor="business_name">
          Business name <span className="optional">(optional)</span>
        </label>
        <input
          type="text"
          id="business_name"
          name="fields[business_name]"
          placeholder="Your company"
          autoComplete="organization"
        />
      </div>

      <label className="check-item consent-item">
        <input type="checkbox" name="tags[]" value={CONSENT_OPTION.id} required />
        {CONSENT_OPTION.label}
      </label>

      {status === "error" && (
        <p className="form-error" role="alert">
          Something went wrong — please check your email and try again.
        </p>
      )}

      <button
        type="submit"
        className="btn btn-primary form-submit"
        disabled={status === "sending"}
      >
        {status === "sending" ? "Sending…" : "Send me the free sample"}
      </button>

      <p className="form-note">
        Free sample first — no charge. Founding cohort $29/month locked
        (regular $49/month). Joining is a separate step after the sample;
        nobody is charged from this form. We only email you the digest.
        Unsubscribe anytime.
      </p>
    </form>
  );
}
