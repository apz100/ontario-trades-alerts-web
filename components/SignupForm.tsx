"use client";

import { useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ALL_ONTARIO_OPTION,
  CONSENT_OPTION,
  KIT_SUBSCRIBE_URL,
  REGION_GROUPS,
  TRADE_OPTIONS,
} from "@/lib/signup-form";
import {
  boardRegionToKitTagId,
  boardTradeToKitTagId,
} from "@/lib/trade-mapping";

type Status = "idle" | "sending" | "done" | "done-fallback" | "error";

// Signup form — posts to /api/signup (Option A: Kit subscribe + Supabase
// magic link in one step). If the API subscribe is unavailable or fails,
// it falls back to Option B: the direct Kit form POST, exactly as before
// V2, and the success screen asks the visitor to create their member
// account from /account/sign-in. Either way the visitor lands on the Kit
// list with the same tags and the same consent.
export default function SignupForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [email, setEmail] = useState("");
  const [authNote, setAuthNote] = useState("");

  // Board-preview carry-over: /join's "try your board" links here with
  // ?trade=<board trade>&region=<board region>. The picks are translated
  // to Kit tags (exact matches only — see lib/trade-mapping.ts) and the
  // matching boxes start checked. A pick with no exact Kit equivalent is
  // left unchecked and the note below says so, instead of guessing it
  // into a tag. Either way the visitor's real choices reach Kit, and the
  // account's first saved search is prefilled from those same tags.
  const searchParams = useSearchParams();
  const previewTrade = searchParams.get("trade");
  const previewRegion = searchParams.get("region");
  const previewTradeTagId = previewTrade
    ? boardTradeToKitTagId(previewTrade)
    : null;
  const previewRegionTagId = previewRegion
    ? boardRegionToKitTagId(previewRegion)
    : null;
  const previewNote = [
    previewTrade
      ? previewTradeTagId
        ? `Your board preview was for ${previewTrade} — checked below.`
        : `Your board preview was for ${previewTrade} — there's no exact match in this list, so pick the closest trade below.`
      : null,
    previewRegion
      ? previewRegionTagId
        ? previewRegion === "Ontario-wide"
          ? "Your board preview was for all of Ontario — checked below."
          : `Your board preview was for ${previewRegion} — checked below.`
        : `Your board preview was for ${previewRegion} — that's not a signup region, so pick the closest one below.`
      : null,
  ]
    .filter(Boolean)
    .join(" ");

  async function postDirectToKit(formData: FormData): Promise<boolean> {
    try {
      const res = await fetch(KIT_SUBSCRIBE_URL, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: formData,
      });
      return res.ok;
    } catch {
      return false;
    }
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    setStatus("sending");
    setAuthNote("");
    const formData = new FormData(e.currentTarget);
    const emailValue = String(formData.get("email_address") ?? "").trim();
    const businessName = String(formData.get("fields[business_name]") ?? "").trim();
    const tagIds = formData.getAll("tags[]").map(String);

    try {
      const res = await fetch("/api/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: emailValue, businessName, tagIds }),
      });
      const body = (await res.json().catch(() => null)) as {
        ok?: boolean;
        authOk?: boolean;
        fallback?: boolean;
        message?: string;
        error?: string;
      } | null;

      if (body?.fallback) {
        // Option B: Kit API unavailable — direct form POST instead.
        const directOk = await postDirectToKit(formData);
        if (!directOk) throw new Error("kit direct post failed");
        setEmail(emailValue);
        setStatus("done-fallback");
        return;
      }
      if (!res.ok || !body?.ok) {
        throw new Error(body?.error ?? "signup failed");
      }
      setEmail(emailValue);
      if (body.authOk === false) {
        setAuthNote(
          body.message ??
            "You're on the free list, but the sign-in link didn't send — use the sign-in page to get a fresh link.",
        );
      }
      setStatus("done");
    } catch {
      // Network failure talking to our own API — try the direct Kit POST
      // once before giving up, so the visitor still lands on the list.
      const directOk = await postDirectToKit(formData);
      if (directOk) {
        setEmail(emailValue);
        setStatus("done-fallback");
        return;
      }
      setStatus("error");
    }
  }

  if (status === "done" || status === "done-fallback") {
    return (
      <div className="form-success">
        <h2>You&apos;re on the list.</h2>
        {status === "done" ? (
          <>
            <p>
              Two emails are coming to <strong>{email}</strong> — click both:
            </p>
            <p>
              1. <strong>Your sign-in link</strong> — click it to open your
              member account, where your saved searches and alerts live.
            </p>
            <p>
              2. <strong>Kit&apos;s confirmation email</strong> — click the
              link in it to start receiving the digest. Nothing arrives until
              you confirm.
            </p>
            {authNote && <p>{authNote}</p>}
          </>
        ) : (
          <>
            <p>
              We sent a confirmation email to <strong>{email}</strong>. Click
              the link in it to start receiving the digest — nothing arrives
              until you confirm.
            </p>
            <p>
              Your member account is a separate step:{" "}
              <Link href={`/account/sign-in?email=${encodeURIComponent(email)}`}>
                create it with a sign-in link →
              </Link>{" "}
              (same email — we&apos;ll pull in the trade and region choices
              from your signup).
            </p>
          </>
        )}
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

      {previewNote && (
        <p className="preview-carryover" role="note">
          {previewNote}
        </p>
      )}

      <fieldset className="check-group">
        <legend>Trade(s)</legend>
        <div className="check-grid">
          {TRADE_OPTIONS.map((t) => (
            <label className="check-item" key={t.id}>
              <input
                type="checkbox"
                name="tags[]"
                value={t.id}
                defaultChecked={previewTradeTagId === t.id}
              />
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
            defaultChecked={previewRegionTagId === ALL_ONTARIO_OPTION.id}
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
                  <input
                    type="checkbox"
                    name="tags[]"
                    value={o.id}
                    defaultChecked={previewRegionTagId === o.id}
                  />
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
