// Site-wide constants for V2 (accounts, alerts, Kit sync).
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  "https://ontario-trades-alerts-web.vercel.app";

export const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
export const SUPABASE_ANON_KEY =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "";

// Server-only. Never import this file from client code.
export const SUPABASE_SERVICE_ROLE_KEY =
  process.env.SUPABASE_SERVICE_ROLE_KEY ?? "";

export const KIT_API_KEY = process.env.KIT_API_KEY ?? "";
export const KIT_FORM_ID = "10216471";
// Tag id that marks a founding (paid) member in Kit. Set when the paid
// product is created in Kit (automation: purchase -> add this tag). Until
// it is set, the sync button / claim flow skip the tag check and the
// purchase webhook is the only path that sets plan='founding'.
export const KIT_FOUNDING_TAG_ID = process.env.KIT_FOUNDING_TAG_ID ?? "";
// Shared secret guarding /api/kit-webhook (legacy Kit webhooks are
// unsigned). If unset, the webhook route refuses every delivery.
export const KIT_WEBHOOK_SECRET = process.env.KIT_WEBHOOK_SECRET ?? "";
// Shared secret for the alert job + unsubscribe-token HMAC.
export const ALERT_JOB_SECRET = process.env.ALERT_JOB_SECRET ?? "";
