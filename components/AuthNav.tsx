"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getBrowserClient } from "@/lib/supabase/client";

// The only session-aware piece on public pages: "Sign in" when logged
// out, "My account" when logged in. The shared layout stays static —
// this component reads the session in the browser after the page loads.
export default function AuthNav() {
  const [signedIn, setSignedIn] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let supabase;
    try {
      supabase = getBrowserClient();
    } catch {
      // Supabase not configured — render nothing rather than break the nav.
      setReady(true);
      return;
    }
    supabase.auth.getSession().then(({ data }) => {
      setSignedIn(Boolean(data.session));
      setReady(true);
    });
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSignedIn(Boolean(session));
    });
    return () => subscription.unsubscribe();
  }, []);

  if (!ready) return null;

  return signedIn ? (
    <Link href="/account">My account</Link>
  ) : (
    <Link href="/account/sign-in">Sign in</Link>
  );
}
