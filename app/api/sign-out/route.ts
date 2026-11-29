import { NextResponse } from "next/server";
import { tryCreateClient } from "@/lib/supabase/server";
import { SITE_URL } from "@/lib/site";

export async function POST() {
  const supabase = await tryCreateClient();
  if (!supabase) {
    // Nothing configured, so there's no session to clear — just go home.
    return NextResponse.redirect(`${SITE_URL}/`);
  }
  await supabase.auth.signOut();
  return NextResponse.redirect(`${SITE_URL}/`);
}
