// Join flow, Option A (design §3.1): one form submission seeds both
// systems — Kit (the email list) and Supabase (the member account).
//
// Order matters and is deliberate:
//   1. Kit first: create the subscriber (inactive, so double opt-in still
//      applies), add them to the signup form (this sends Kit's confirmation
//      email), then tag them with the trade/region/consent tags they picked.
//      If Kit is down or unconfigured, we answer { fallback: true } and
//      the form falls back to Option B — the direct Kit form POST it used
//      before V2. A Supabase account is NEVER created without the Kit
//      subscribe.
//   2. Supabase second: signInWithOtp sends the magic link. Clicking it
//      signs the member in AND confirms the account. The profile row is
//      created by the database trigger; the first saved search is prefilled
//      from the Kit tags on the first /account visit (claim flow).
//
// CASL: the consent checkbox is required in the form AND verified here —
// a request without the consent tag id is rejected outright.
import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import {
  addKitSubscriberToForm,
  createKitSubscriber,
  kitConfigured,
  tagKitSubscriber,
} from "@/lib/kit";
import {
  KIT_CONSENT_TAG_ID,
  KNOWN_KIT_TAG_IDS,
} from "@/lib/trade-mapping";
import { SITE_URL } from "@/lib/site";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as {
    email?: unknown;
    businessName?: unknown;
    tagIds?: unknown;
  } | null;
  if (!body) {
    return NextResponse.json({ error: "No signup data sent." }, { status: 400 });
  }

  const email =
    typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  if (!EMAIL_RE.test(email)) {
    return NextResponse.json({ error: "Enter a valid email address." }, { status: 400 });
  }
  const businessName =
    typeof body.businessName === "string"
      ? body.businessName.trim().slice(0, 120)
      : "";
  const tagIds = Array.isArray(body.tagIds)
    ? (body.tagIds as unknown[]).filter((t): t is string => typeof t === "string")
    : [];

  // CASL consent is mandatory, and every tag id must be one the form
  // actually offers — anything else is rejected, never passed to Kit.
  if (!tagIds.includes(KIT_CONSENT_TAG_ID)) {
    return NextResponse.json(
      { error: "Consent is required — tick the email consent box." },
      { status: 400 },
    );
  }
  if (!tagIds.every((t) => KNOWN_KIT_TAG_IDS.has(t) || t === KIT_CONSENT_TAG_ID)) {
    return NextResponse.json({ error: "Unknown tag in the signup." }, { status: 400 });
  }

  // --- Step 1: Kit ------------------------------------------------------
  if (!kitConfigured()) {
    return NextResponse.json(
      { fallback: true, reason: "kit-not-configured" },
      { status: 503 },
    );
  }
  try {
    await createKitSubscriber({
      email,
      businessName: businessName || undefined,
      state: "inactive",
    });
    await addKitSubscriberToForm(email);
  } catch (err) {
    console.error("api/signup: Kit subscribe failed", err);
    return NextResponse.json(
      { fallback: true, reason: "kit-error" },
      { status: 502 },
    );
  }
  // Tags are best-effort: a missed tag never blocks the signup — the
  // member can fix their preferences on /account, and the sync button
  // re-reads Kit tags.
  const tagResults = await Promise.allSettled(
    tagIds.map((tagId) => tagKitSubscriber(tagId, email)),
  );
  const failedTags = tagResults.filter((r) => r.status === "rejected").length;
  if (failedTags > 0) {
    console.error(`api/signup: ${failedTags} Kit tag(s) failed for ${email}`);
  }

  // --- Step 2: Supabase magic link --------------------------------------
  try {
    const supabase = await createClient();
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: {
        emailRedirectTo: `${SITE_URL}/auth/callback?next=${encodeURIComponent("/account")}`,
      },
    });
    if (error) throw error;
  } catch (err) {
    console.error("api/signup: magic link failed", err);
    // Kit worked, auth didn't. The member is on the list; they can get a
    // fresh sign-in link from /account/sign-in any time.
    return NextResponse.json({
      ok: true,
      kitOk: true,
      authOk: false,
      email,
      message:
        "You're on the free list, but the sign-in link didn't send. Use the sign-in page to get a fresh link.",
    });
  }

  return NextResponse.json({ ok: true, kitOk: true, authOk: true, email });
}
