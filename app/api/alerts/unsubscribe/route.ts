// One-click unsubscribe from closing alerts —
// GET /api/alerts/unsubscribe?uid=<profile id>&token=<hmac>
//
// The token is HMAC-SHA256("unsubscribe:<uid>", ALERT_JOB_SECRET), so the
// link works without signing in and can't be forged for another member.
// Unsubscribing from alerts NEVER unsubscribes from the Kit weekly digest
// — that is the mailing list, managed separately.
import { NextResponse } from "next/server";
import { getAdminClient } from "@/lib/supabase/admin";
import { ALERT_JOB_SECRET, SITE_URL } from "@/lib/site";
import { unsubscribeTokenValid } from "@/lib/unsubscribe";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const uid = searchParams.get("uid") ?? "";
  const token = searchParams.get("token") ?? "";

  if (!unsubscribeTokenValid(uid, token, ALERT_JOB_SECRET)) {
    return new NextResponse(
      "That unsubscribe link isn't valid. Sign in and turn alerts off from your account page instead.",
      { status: 400, headers: { "Content-Type": "text/plain" } },
    );
  }

  try {
    const admin = getAdminClient();
    await admin
      .from("profiles")
      .update({ email_alerts: false })
      .eq("id", uid);
  } catch (err) {
    console.error("alerts/unsubscribe: update failed", err);
    return new NextResponse(
      "Couldn't turn alerts off — please try again from your account page.",
      { status: 500, headers: { "Content-Type": "text/plain" } },
    );
  }

  const html = `<!doctype html><html lang="en-CA"><head><meta charset="utf-8"><title>Alerts off — Ontario Trades Alerts</title></head><body style="font-family: sans-serif; max-width: 560px; margin: 48px auto; padding: 0 20px; line-height: 1.6;"><h1>Closing alerts are off.</h1><p>You won't get closing-soon alert emails any more. You're still on the mailing list — the weekly digest is separate, and you can unsubscribe from that with the link at the bottom of any digest email.</p><p><a href="${SITE_URL}/account">Turn alerts back on from your account →</a></p></body></html>`;
  return new NextResponse(html, {
    headers: { "Content-Type": "text/html; charset=utf-8" },
  });
}
