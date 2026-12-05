import { NextResponse } from "next/server";
import { tryCreateClient } from "@/lib/supabase/server";
import { REGION_OPTIONS, TRADE_OPTIONS } from "@/lib/tenders";

async function requireUser() {
  const supabase = await tryCreateClient();
  if (!supabase) return { supabase: null, user: null };
  const {
    data: { user },
  } = await supabase.auth.getUser();
  return { supabase, user };
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const { supabase, user } = await requireUser();
  if (!supabase) {
    return NextResponse.json(
      { error: "Accounts aren't set up yet." },
      { status: 503 },
    );
  }
  if (!user) {
    return NextResponse.json({ error: "Sign in first." }, { status: 401 });
  }
  const body = (await request.json().catch(() => null)) as Record<
    string,
    unknown
  > | null;
  if (!body) {
    return NextResponse.json({ error: "No changes sent." }, { status: 400 });
  }
  const patch: Record<string, unknown> = {};
  if (typeof body.name === "string") {
    const name = body.name.trim();
    if (!name || name.length > 80) {
      return NextResponse.json({ error: "Bad name." }, { status: 400 });
    }
    patch.name = name;
  }
  if (Array.isArray(body.trades)) {
    if (!body.trades.every((t) => TRADE_OPTIONS.includes(t as string))) {
      return NextResponse.json({ error: "Unknown trade." }, { status: 400 });
    }
    patch.trades = body.trades;
  }
  if (Array.isArray(body.regions)) {
    if (!body.regions.every((r) => REGION_OPTIONS.includes(r as string))) {
      return NextResponse.json({ error: "Unknown region." }, { status: 400 });
    }
    patch.regions = body.regions;
  }
  if (typeof body.alert_enabled === "boolean") {
    patch.alert_enabled = body.alert_enabled;
  }
  // Phase 2 alert kinds.
  if (typeof body.alert_new_matches === "boolean") {
    patch.alert_new_matches = body.alert_new_matches;
  }
  if (typeof body.alert_amendments === "boolean") {
    patch.alert_amendments = body.alert_amendments;
  }
  if (typeof body.alert_days === "number") {
    const days = Math.round(body.alert_days);
    if (days < 1 || days > 14) {
      return NextResponse.json(
        { error: "Closing window must be 1–14 days." },
        { status: 400 },
      );
    }
    patch.alert_days = days;
  }
  if (Object.keys(patch).length === 0) {
    return NextResponse.json({ error: "No changes sent." }, { status: 400 });
  }
  // RLS + the explicit user_id match: a member can only touch their own.
  // Pre-migration fallback (see POST route): if migration 0002 hasn't
  // been applied yet, the new alert-kind columns don't exist — retry the
  // update without them instead of failing the whole save.
  let result = await supabase
    .from("saved_searches")
    .update(patch)
    .eq("id", id)
    .eq("user_id", user.id)
    .select()
    .single();
  if (
    result.error &&
    (result.error.code === "42703" ||
      /alert_new_matches|alert_amendments/.test(result.error.message))
  ) {
    const { alert_new_matches: _nm, alert_amendments: _am, ...legacy } =
      patch;
    if (Object.keys(legacy).length > 0) {
      result = await supabase
        .from("saved_searches")
        .update(legacy)
        .eq("id", id)
        .eq("user_id", user.id)
        .select()
        .single();
    } else {
      // The only changes were the new alert kinds, and the columns
      // don't exist yet — say so plainly instead of a raw DB error.
      return NextResponse.json(
        {
          error:
            "Those alert settings aren't available yet — they're waiting on a database update.",
        },
        { status: 503 },
      );
    }
  }
  const { data, error } = result;
  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
  if (!data) {
    return NextResponse.json({ error: "Search not found." }, { status: 404 });
  }
  return NextResponse.json(data);
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const { supabase, user } = await requireUser();
  if (!supabase) {
    return NextResponse.json(
      { error: "Accounts aren't set up yet." },
      { status: 503 },
    );
  }
  if (!user) {
    return NextResponse.json({ error: "Sign in first." }, { status: 401 });
  }
  const { error } = await supabase
    .from("saved_searches")
    .delete()
    .eq("id", id)
    .eq("user_id", user.id);
  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
  return NextResponse.json({ ok: true });
}
