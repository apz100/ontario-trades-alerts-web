// Kit (ConvertKit) v4 API helpers — server-only. Never import from
// client code: KIT_API_KEY lives here.
//
// Verified against developers.kit.com, 2026-11-29:
// - POST /v4/subscribers is an upsert (existing email: first name updated,
//   state unchanged). Body: email_address, first_name, state
//   ('active' = confirmed, 'inactive' = double opt-in pending), fields
//   (custom fields keyed by field key, e.g. business_name).
// - POST /v4/forms/{form_id}/subscribers adds the email to the form; the
//   subscriber must already exist. On a double opt-in form this sends the
//   confirmation email.
// - POST /v4/tags/{tag_id}/subscribers tags by email address.
// - GET /v4/subscribers?email_address=…&include=tags looks a subscriber up
//   by exact email (status=all to include unconfirmed subscribers).
// - API keys CANNOT read purchase data: GET /v4/purchases is OAuth-only
//   (401 "OAuth authentication required"). Plan status is therefore read
//   from a Kit tag (KIT_FOUNDING_TAG_ID) or a purchase webhook — never
//   from the purchases endpoint. See docs/v2-operations.md.
import { KIT_API_KEY, KIT_FORM_ID } from "@/lib/site";

const KIT_API_BASE = "https://api.kit.com/v4";

export type KitSubscriber = {
  id: number;
  email_address: string;
  first_name: string | null;
  state: string;
  fields?: Record<string, unknown>;
  tags?: { id: number; name: string }[];
};

export function kitConfigured(): boolean {
  return Boolean(KIT_API_KEY);
}

async function kitFetch(
  path: string,
  init: RequestInit = {},
): Promise<unknown> {
  if (!KIT_API_KEY) {
    throw new Error("KIT_API_KEY is not configured (server-only env var).");
  }
  const res = await fetch(`${KIT_API_BASE}${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      "X-Kit-Api-Key": KIT_API_KEY,
      ...(init.headers ?? {}),
    },
  });
  const text = await res.text();
  let body: unknown = null;
  try {
    body = text ? JSON.parse(text) : null;
  } catch {
    body = null;
  }
  if (!res.ok) {
    const detail =
      (body as { errors?: string[] } | null)?.errors?.join("; ") ??
      `Kit API ${res.status}`;
    throw new Error(detail);
  }
  return body;
}

// Create (or upsert) a subscriber as `inactive` so Kit's double opt-in
// still applies — the confirmation email is sent by the form step below.
// first_name carries the business name only as a display fallback; the
// real business name goes in the `business_name` custom field, which the
// Kit form already uses. If that custom field key doesn't exist on the
// account, Kit rejects the whole call — so on a fields error we retry
// once without fields rather than losing the subscriber.
export async function createKitSubscriber(input: {
  email: string;
  businessName?: string;
  state?: "active" | "inactive";
}): Promise<KitSubscriber> {
  const payload: Record<string, unknown> = {
    email_address: input.email,
    state: input.state ?? "inactive",
  };
  if (input.businessName) {
    payload.first_name = input.businessName;
    payload.fields = { business_name: input.businessName };
  }
  try {
    const body = (await kitFetch("/subscribers", {
      method: "POST",
      body: JSON.stringify(payload),
    })) as { subscriber: KitSubscriber };
    return body.subscriber;
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    // The custom-field key may not exist on this Kit account. Retry
    // without fields — the subscriber matters more than the field.
    if (payload.fields && /field/i.test(message)) {
      delete payload.fields;
      const body = (await kitFetch("/subscribers", {
        method: "POST",
        body: JSON.stringify(payload),
      })) as { subscriber: KitSubscriber };
      return body.subscriber;
    }
    throw err;
  }
}

// Add the subscriber to the signup form. On a double opt-in form this is
// what sends Kit's confirmation email. 201 = new, 200 = already on it.
export async function addKitSubscriberToForm(
  email: string,
): Promise<void> {
  await kitFetch(`/forms/${KIT_FORM_ID}/subscribers`, {
    method: "POST",
    body: JSON.stringify({ email_address: email }),
  });
}

// Tag the subscriber by email. Tags do not make an unconfirmed subscriber
// emailable — they just carry the preferences. A single failed tag must
// never fail the whole signup; callers use Promise.allSettled.
export async function tagKitSubscriber(
  tagId: string,
  email: string,
): Promise<void> {
  await kitFetch(`/tags/${tagId}/subscribers`, {
    method: "POST",
    body: JSON.stringify({ email_address: email }),
  });
}

// Look a subscriber up by exact email, with their tags embedded.
// Returns null when the email is not on the Kit list.
export async function getKitSubscriberByEmail(
  email: string,
): Promise<KitSubscriber | null> {
  const body = (await kitFetch(
    `/subscribers?email_address=${encodeURIComponent(email)}&include=tags&status=all&per_page=1`,
  )) as { subscribers?: KitSubscriber[] };
  const list = body.subscribers ?? [];
  return list.length > 0 ? list[0] : null;
}
