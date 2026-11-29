// Unsubscribe tokens for closing-alert emails — shared by the alert job
// (which builds the links) and the unsubscribe route (which verifies them).
// HMAC-SHA256 over "unsubscribe:<profile id>" with ALERT_JOB_SECRET, so
// a link works without signing in and can't be forged for another member.
import { createHmac, timingSafeEqual } from "crypto";

export function unsubscribeToken(userId: string, secret: string): string {
  return createHmac("sha256", secret)
    .update(`unsubscribe:${userId}`)
    .digest("hex");
}

export function unsubscribeTokenValid(
  userId: string,
  token: string,
  secret: string,
): boolean {
  if (!secret || !token) return false;
  const expected = unsubscribeToken(userId, secret);
  const a = Buffer.from(token);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

export function unsubscribeUrl(
  siteUrl: string,
  userId: string,
  secret: string,
): string {
  return `${siteUrl}/api/alerts/unsubscribe?uid=${encodeURIComponent(userId)}&token=${unsubscribeToken(userId, secret)}`;
}
