import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { getAdminClient } from "@/lib/supabase/admin";
import { syncMemberFromKit } from "@/lib/claim";
import { boardGroupsFor, closingSoonGroupsFor } from "@/lib/search-match";
import AccountDashboard from "@/components/AccountDashboard";
import type { Profile, SavedSearch } from "@/lib/members";

export const metadata: Metadata = {
  title: "My account — Ontario Trades Alerts",
  description: "Your saved searches, closing alerts, and membership.",
};

export const dynamic = "force-dynamic";

function NotConfiguredPanel() {
  // Shown when Supabase isn't configured or the accounts tables don't
  // exist yet (migration not applied) — a plain explanation, not a crash.
  return (
    <div className="container">
      <div className="page-head">
        <h1>My account</h1>
        <p className="section-intro">
          Your member account isn&apos;t set up yet — the accounts database
          hasn&apos;t been switched on. This usually means the one-time
          setup step is still pending. Please check back shortly, or{" "}
          <Link href="/">head back to the tender board →</Link>
        </p>
      </div>
    </div>
  );
}

export default async function AccountPage() {
  let supabase;
  try {
    supabase = await createClient();
  } catch (err) {
    console.error(
      "account: Supabase not configured",
      err instanceof Error ? err.message : err,
    );
    return <NotConfiguredPanel />;
  }
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user || !user.email) redirect("/account/sign-in");

  // Profile row: the database trigger creates it when the auth account is
  // created. If it is missing (trigger race, older account), create it
  // here with the service-role key.
  let { data: profile, error: profileError } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  if (!profile && !profileError) {
    // single() with no row is an error in practice; handled below.
  }

  if (!profile) {
    try {
      const admin = getAdminClient();
      const { data, error } = await admin
        .from("profiles")
        .upsert({ id: user.id, email: user.email }, { onConflict: "id" })
        .select()
        .single();
      if (!error) profile = data;
      else console.error("account: profile upsert failed", error);
    } catch (err) {
      console.error(
        "account: service key unavailable for profile creation",
        err instanceof Error ? err.message : err,
      );
    }
  }

  if (!profile) {
    // The database tables aren't there yet (migration not applied) or
    // Supabase isn't configured — say so plainly instead of crashing.
    return <NotConfiguredPanel />;
  }

  const { data: searches } = await supabase
    .from("saved_searches")
    .select("*")
    .eq("user_id", user.id)
    .order("created_at", { ascending: true });

  let list: SavedSearch[] = (searches ?? []) as SavedSearch[];
  let prefilled = false;

  // Claim flow: first visit with no searches — build one from the Kit
  // tags on the member's free-list signup (design §1 mapping). If the
  // member isn't on the Kit list, nothing happens and they start empty.
  if (list.length === 0) {
    const sync = await syncMemberFromKit({
      userClient: supabase,
      userId: user.id,
      email: user.email,
      needsPrefill: true,
    });
    if (sync.prefilledSearch) {
      list = [sync.prefilledSearch];
      prefilled = true;
    }
    if (sync.plan === "founding" && profile.plan !== "founding") {
      profile = { ...profile, plan: "founding" };
    }
  }

  // Dashboard data: "Your board" is every saved search matched against
  // the live board (same rule as the closing-alerts job), and "Closing
  // soon" is the alert-window subset. Computed server-side from the
  // static tender list — no extra database reads.
  const now = new Date();
  const boardGroups = boardGroupsFor(list, now);
  const closingSoonGroups = closingSoonGroupsFor(list, now);
  const matchedIds = new Set(
    boardGroups.flatMap((g) => g.tenders.map((t) => t.id)),
  );
  const soonIds = new Set(
    closingSoonGroups.flatMap((g) => g.tenders.map((t) => t.id)),
  );
  const stats = { matches: matchedIds.size, closingSoon: soonIds.size };

  return (
    <AccountDashboard
      profile={profile as Profile}
      initialSearches={list}
      prefilled={prefilled}
      boardGroups={boardGroups}
      closingSoonGroups={closingSoonGroups}
      stats={stats}
    />
  );
}
