// Kit purchase webhook — POST /api/kit-webhook?secret=…
//
// Verified against Kit's own docs, 2026-11-29 (developers.kit.com,
// help.kit.com):
// - The NEW v4 webhook endpoints (/v4/webhook_endpoints) do NOT have a
//   purchase event yet: `subscriber.product_purchased` is listed as
//   "Planned". They cannot notify on purchases today.
// - The LEGACY v3 webhooks (POST /v3/automations/hooks, API secret key)
//   DO fire on purchases: `purchase.purchase_create` (payload = the
//   purchase object, email_address + status at top level) and
//   `subscriber.product_purchase` (payload = { subscriber: {...} }, needs
//   a product_id when registering). Kit says legacy webhooks "keep working
//   and there are no plans to remove them".
// - Legacy webhook deliveries are UNSIGNED (no signature header) — so this
//   route is guarded by a shared secret in the query string instead, and
//   refuses every delivery when KIT_WEBHOOK_SECRET is unset (fail closed).
//   When the v4 purchase event ships, replace this with a signed v4
//   endpoint (X-Kit-Signature HMAC-SHA256).
// - There is NO cancellation/refund event in either system, and API keys
//   cannot read purchases (GET /v4/purchases is OAuth-only). So this route
//   only ever sets plan='founding' on a paid purchase; downgrades are a
//   manual reconciliation (docs/v2-operations.md).
//
// Registration (one-time, Adam's step): see docs/v2-operations.md —
// create the legacy webhook with event purchase.purchase_create pointing
// at https://ontario-trades-alerts-web.vercel.app/api/kit-webhook?secret=<KIT_WEBHOOK_SECRET>.
import { NextResponse } from "next/server";
import { getAdminClient } from "@/lib/supabase/admin";
import { KIT_WEBHOOK_SECRET } from "@/lib/site";

type PurchasePayload = {
  email_address?: unknown;
  status?: unknown;
  transaction_id?: unknown;
  subscriber?: { email_address?: unknown };
};

function extractEmail(body: PurchasePayload): string | null {
  if (typeof body.email_address === "string") return body.email_address;
  if (typeof body.subscriber?.email_address === "string") {
    return body.subscriber.email_address;
  }
  return null;
}

export async function POST(request: Request) {
  const { searchParams } = new URL(request.url);
  const secret = searchParams.get("secret");

  // Fail closed: no secret configured, or a wrong one, and nothing happens.
  if (!KIT_WEBHOOK_SECRET || secret !== KIT_WEBHOOK_SECRET) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  let body: PurchasePayload;
  try {
    body = (await request.json()) as PurchasePayload;
  } catch {
    return NextResponse.json({ error: "Bad JSON." }, { status: 400 });
  }

  const email = extractEmail(body);
  const status = typeof body.status === "string" ? body.status : null;

  // Only paid purchases upgrade a member. Refunds/cancellations have no
  // webhook event — they are handled by manual reconciliation.
  if (!email || status !== "paid") {
    console.log("kit-webhook: ignored delivery (no paid purchase)", {
      hasEmail: Boolean(email),
      status,
    });
    return NextResponse.json({ ok: true, action: "ignored" });
  }

  try {
    const admin = getAdminClient();
    const { data, error } = await admin
      .from("profiles")
      .update({ plan: "founding" })
      .eq("email", email.toLowerCase())
      .select("id, plan");
    if (error) throw error;
    if (!data || data.length === 0) {
      // The buyer has no member account yet (bought before signing in).
      // Nothing to update — the claim flow sets plan='founding' from the
      // Kit founding tag when they create their account.
      console.log(
        "kit-webhook: paid purchase, no profile yet — will sync at account creation",
        { email },
      );
      return NextResponse.json({ ok: true, action: "no-profile-yet" });
    }
    console.log("kit-webhook: plan set to founding", { email });
    return NextResponse.json({ ok: true, action: "founding" });
  } catch (err) {
    console.error("kit-webhook: profile update failed", err);
    return NextResponse.json({ error: "Update failed." }, { status: 500 });
  }
}
