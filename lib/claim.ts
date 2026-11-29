// Claim + membership sync: the bridge between a Kit subscriber and their
// Supabase account. Used by /account (first visit) and by the
// "Sync my membership" button (POST /api/sync-membership).
//
// What it does, in order:
// 1. Looks the member up in Kit by email (GET /v4/subscribers, API key).
//    Not on the list -> nothing to sync, returns { foundInKit: false }.
// 2. If the member has no saved searches yet, builds their first one from
//    their Kit trade/region tags (design §1 mapping, exact-name rule for
//    regions — see lib/trade-mapping.ts). The search is inserted with the
//    member's own client, so RLS applies.
// 3. If KIT_FOUNDING_TAG_ID is set and the subscriber carries that tag,
//    the profile's plan is set to 'founding' — via the service-role key,
//    because members cannot write `plan` themselves (column-level grant,
//    migration 0001). This path only ever upgrades; downgrades (refunds,
//    cancellations) are a manual reconciliation — Kit has no cancellation
//    webhook and API keys cannot read purchases (verified 2026-11-29).
// 4. Stores the Kit subscriber id on the profile (service-role key).
//
// Nothing here charges anyone or subscribes anyone to anything new.
import type { SupabaseClient } from "@supabase/supabase-js";
import { getKitSubscriberByEmail, kitConfigured } from "@/lib/kit";
import { mapKitTagLabelsToSearch } from "@/lib/trade-mapping";
import { KIT_FOUNDING_TAG_ID } from "@/lib/site";
import { getAdminClient } from "@/lib/supabase/admin";
import type { SavedSearch } from "@/lib/members";

export type SyncResult = {
  foundInKit: boolean;
  kitSubscriberId: string | null;
  prefilledSearch: SavedSearch | null;
  plan: "free" | "founding";
  foundingTagSeen: boolean;
};

export async function syncMemberFromKit(input: {
  userClient: SupabaseClient;
  userId: string;
  email: string;
  needsPrefill: boolean;
}): Promise<SyncResult> {
  const fallback: SyncResult = {
    foundInKit: false,
    kitSubscriberId: null,
    prefilledSearch: null,
    plan: "free",
    foundingTagSeen: false,
  };
  if (!kitConfigured()) return fallback;

  let subscriber;
  try {
    subscriber = await getKitSubscriberByEmail(input.email);
  } catch (err) {
    console.error("syncMemberFromKit: Kit lookup failed", err);
    return fallback;
  }
  if (!subscriber) return fallback;

  const tagLabels = (subscriber.tags ?? []).map((t) => t.name);
  const foundingTagSeen =
    Boolean(KIT_FOUNDING_TAG_ID) &&
    (subscriber.tags ?? []).some(
      (t) => String(t.id) === KIT_FOUNDING_TAG_ID,
    );

  // Prefill the first saved search from the Kit tags (claim flow).
  let prefilledSearch: SavedSearch | null = null;
  if (input.needsPrefill) {
    const { trades, regions } = mapKitTagLabelsToSearch(tagLabels);
    if (trades.length > 0 || regions.length > 0) {
      const { data, error } = await input.userClient
        .from("saved_searches")
        .insert({
          user_id: input.userId,
          name: "My trade & region",
          trades,
          regions,
          alert_enabled: true,
          alert_days: 3,
        })
        .select()
        .single();
      if (error) {
        console.error("syncMemberFromKit: prefill insert failed", error);
      } else {
        prefilledSearch = data as SavedSearch;
      }
    }
  }

  // Profile writes need the service-role key (plan / kit_subscriber_id
  // are not member-writable). If it isn't configured, skip quietly — the
  // member still gets their searches; plan sync waits for setup.
  let plan: "free" | "founding" = "free";
  try {
    const admin = getAdminClient();
    const patch: Record<string, unknown> = {
      kit_subscriber_id: String(subscriber.id),
    };
    if (foundingTagSeen) {
      patch.plan = "founding";
      plan = "founding";
    }
    const { data } = await admin
      .from("profiles")
      .update(patch)
      .eq("id", input.userId)
      .select("plan")
      .single();
    if (data?.plan === "founding") plan = "founding";
  } catch (err) {
    console.error(
      "syncMemberFromKit: profile update skipped (service key?)",
      err instanceof Error ? err.message : err,
    );
  }

  return {
    foundInKit: true,
    kitSubscriberId: String(subscriber.id),
    prefilledSearch,
    plan,
    foundingTagSeen,
  };
}
