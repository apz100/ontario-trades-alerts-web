// Server Supabase client (Route Handlers + Server Components).
// Uses the anon key with the request cookies, so RLS applies as the
// signed-in member — the server never sees another member's rows.
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { SUPABASE_ANON_KEY, SUPABASE_URL } from "@/lib/site";

export async function createClient() {
  if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
    throw new Error(
      "Supabase is not configured — set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY.",
    );
  }
  const cookieStore = await cookies();
  return createServerClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) =>
            cookieStore.set(name, value, options),
          );
        } catch {
          // Called from a Server Component — cookies can't be set there.
          // The middleware refreshes the session instead.
        }
      },
    },
  });
}

// Same as createClient, but returns null instead of throwing when
// Supabase isn't configured — so API routes can answer a clean 503
// ("accounts aren't set up yet") instead of a 500.
export async function tryCreateClient() {
  try {
    return await createClient();
  } catch {
    return null;
  }
}
