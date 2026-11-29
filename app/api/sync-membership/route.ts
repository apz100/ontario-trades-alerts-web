import { NextResponse, type NextRequest } from "next/server";
import { tryCreateClient } from "@/lib/supabase/server";

// "Sync my membership" — re-checks the signed-in member against the Kit
// list (tags + founding tag) and, if they have no saved searches yet,
// builds their first one from their Kit tags. See lib/claim.ts.
export async function POST(_request: NextRequest) {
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
  if (!user || !user.email) {
    return NextResponse.json({ error: "Sign in first." }, { status: 401 });
  }
  const { count } = await supabase
    .from("saved_searches")
    .select("id", { count: "exact", head: true })
    .eq("user_id", user.id);

  // Dynamic import keeps the Kit client out of the route's cold path.
  const { syncMemberFromKit } = await import("@/lib/claim");
  const result = await syncMemberFromKit({
    userClient: supabase,
    userId: user.id,
    email: user.email,
    needsPrefill: (count ?? 0) === 0,
  });
  return NextResponse.json(result);
}
