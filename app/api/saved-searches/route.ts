// Saved-search CRUD — all reads/writes go through the member's own
// server client, so RLS (auth.uid() = user_id) applies on every query.
import { NextResponse } from "next/server";
import { tryCreateClient } from "@/lib/supabase/server";
import { REGION_OPTIONS, TRADE_OPTIONS } from "@/lib/tenders";
import { MAX_SAVED_SEARCHES } from "@/lib/members";

function validateSearch(body: unknown): {
  ok: true;
  value: {
    name: string;
    trades: string[];
    regions: string[];
    alert_enabled: boolean;
    alert_days: number;
    alert_new_matches: boolean;
    alert_amendments: boolean;
  };
} | { ok: false; error: string } {
  if (!body || typeof body !== "object") {
    return { ok: false, error: "No search data sent." };
  }
  const b = body as Record<string, unknown>;
  const name = typeof b.name === "string" ? b.name.trim() : "";
  if (!name || name.length > 80) {
    return { ok: false, error: "Give the search a name (up to 80 characters)." };
  }
  const trades = Array.isArray(b.trades) ? b.trades : [];
  const regions = Array.isArray(b.regions) ? b.regions : [];
  if (!trades.every((t) => typeof t === "string" && TRADE_OPTIONS.includes(t))) {
    return { ok: false, error: "Unknown trade in the search." };
  }
  if (!regions.every((r) => typeof r === "string" && REGION_OPTIONS.includes(r))) {
    return { ok: false, error: "Unknown region in the search." };
  }
  const alertDays =
    typeof b.alert_days === "number" ? Math.round(b.alert_days) : 3;
  if (alertDays < 1 || alertDays > 14) {
    return { ok: false, error: "Closing window must be 1–14 days." };
  }
  return {
    ok: true,
    value: {
      name,
      trades: trades as string[],
      regions: regions as string[],
      alert_enabled: b.alert_enabled !== false,
      alert_days: alertDays,
      // Phase 2 alert kinds — default on. (If migration 0002 hasn't
      // been applied yet, the insert below retries without them.)
      alert_new_matches: b.alert_new_matches !== false,
      alert_amendments: b.alert_amendments !== false,
    },
  };
}

async function requireUser() {
  const supabase = await tryCreateClient();
  if (!supabase) return { supabase: null, user: null };
  const {
    data: { user },
  } = await supabase.auth.getUser();
  return { supabase, user };
}

export async function GET() {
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
  const { data, error } = await supabase
    .from("saved_searches")
    .select("*")
    .eq("user_id", user.id)
    .order("created_at", { ascending: true });
  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
  return NextResponse.json(data);
}

export async function POST(request: Request) {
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
  const body = await request.json().catch(() => null);
  const validated = validateSearch(body);
  if (!validated.ok) {
    return NextResponse.json({ error: validated.error }, { status: 400 });
  }
  // The 5-per-user cap (design §2.3) — enforced here, not just in the UI.
  const { count } = await supabase
    .from("saved_searches")
    .select("id", { count: "exact", head: true })
    .eq("user_id", user.id);
  if ((count ?? 0) >= MAX_SAVED_SEARCHES) {
    return NextResponse.json(
      { error: `That's the limit — ${MAX_SAVED_SEARCHES} saved searches. Delete one to add another.` },
      { status: 400 },
    );
  }
  // Insert, with a pre-migration fallback: if migration 0002 hasn't been
  // applied yet, the new alert-kind columns don't exist and the insert
  // fails with "column does not exist" (42703). Retry without them — the
  // DB defaults (true) apply once the migration lands, and the dashboard
  // treats a missing value as on. The retry never drops name/trades/
  // regions/alert_enabled/alert_days.
  let data: unknown = null;
  let error: { message: string; code?: string } | null = null;
  const attempt = await supabase
    .from("saved_searches")
    .insert({ user_id: user.id, ...validated.value })
    .select()
    .single();
  data = attempt.data;
  error = attempt.error;
  if (
    error &&
    (error.code === "42703" ||
      /alert_new_matches|alert_amendments/.test(error.message))
  ) {
    const { alert_new_matches: _nm, alert_amendments: _am, ...legacy } =
      validated.value;
    const retry = await supabase
      .from("saved_searches")
      .insert({ user_id: user.id, ...legacy })
      .select()
      .single();
    data = retry.data;
    error = retry.error;
  }
  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
  return NextResponse.json(data, { status: 201 });
}
