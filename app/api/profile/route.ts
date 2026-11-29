// Member preferences — business_name and email_alerts only. The database
// column grants (migration 0001) refuse anything else, so even a forged
// request can't set `plan` from here.
import { NextResponse } from "next/server";
import { tryCreateClient } from "@/lib/supabase/server";

export async function PATCH(request: Request) {
  const supabase = await tryCreateClient();
  if (!supabase) {
    return NextResponse.json(
      { error: "Accounts aren't set up yet." },
      { status: 503 },
    );
  }
  const {
    data: { user },
  } = await supabase.auth.getUser();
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
  if ("business_name" in body) {
    if (body.business_name !== null && typeof body.business_name !== "string") {
      return NextResponse.json({ error: "Bad business name." }, { status: 400 });
    }
    const name =
      typeof body.business_name === "string"
        ? body.business_name.trim().slice(0, 120)
        : null;
    patch.business_name = name || null;
  }
  if ("email_alerts" in body) {
    if (typeof body.email_alerts !== "boolean") {
      return NextResponse.json({ error: "Bad alerts value." }, { status: 400 });
    }
    patch.email_alerts = body.email_alerts;
  }
  if (Object.keys(patch).length === 0) {
    return NextResponse.json({ error: "No changes sent." }, { status: 400 });
  }
  const { data, error } = await supabase
    .from("profiles")
    .update(patch)
    .eq("id", user.id)
    .select()
    .single();
  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
  return NextResponse.json(data);
}
