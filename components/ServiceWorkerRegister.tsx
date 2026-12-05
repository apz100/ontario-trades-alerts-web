"use client";

import { useEffect } from "react";

// Registers the service worker (public/sw.js) in production only —
// in dev it would cache half-built pages and confuse the build loop.
// Failures are silent: the site works exactly the same without it.
export default function ServiceWorkerRegister() {
  useEffect(() => {
    if (
      process.env.NODE_ENV === "production" &&
      typeof navigator !== "undefined" &&
      "serviceWorker" in navigator
    ) {
      navigator.serviceWorker.register("/sw.js").catch(() => {
        // Offline support is a bonus, not a requirement.
      });
    }
  }, []);
  return null;
}
