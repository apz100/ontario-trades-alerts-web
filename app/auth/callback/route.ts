import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { SITE_URL } from "@/lib/site";

// Magic-link landing: Supabase sends the member here with ?code=…; we
// exchange it for a session and send them to /account (or ?next=…).
export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  const next = searchParams.get("next") ?? "/account";

  if (code) {
    const supabase = await createClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) {
      const redirectTo = next.startsWith("/") ? next : "/account";
      return NextResponse.redirect(`${origin}${redirectTo}`);
    }
  }

  // Bad or expired link — back to sign-in with a plain explanation.
  const signIn = new URL("/account/sign-in", SITE_URL);
  signIn.searchParams.set("error", "link");
  return NextResponse.redirect(signIn);
}
