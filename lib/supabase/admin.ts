// Service-role Supabase client — bypasses RLS. Server-only, never import
// from client code. Used only where the app must act for a member it has
// verified another way: setting plan after a Kit purchase/tag check,
// the alert job's reads/writes, and the unsubscribe endpoint.
import { createClient as createSupabaseClient } from "@supabase/supabase-js";
import { SUPABASE_SERVICE_ROLE_KEY, SUPABASE_URL } from "@/lib/site";

export function getAdminClient() {
  if (!SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY) {
    throw new Error(
      "SUPABASE_SERVICE_ROLE_KEY is not configured (server-only env var).",
    );
  }
  return createSupabaseClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
}
