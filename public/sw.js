// Service worker — PWA offline shell (Phase 3).
//
// Conservative by design:
// - The app shell (main public pages + brand images) is precached, so
//   the board, calendar, grants, awards and learn pages open offline
//   after one online visit.
// - Hashed Next.js assets (/_next/static/*) are cache-first — the hash
//   in the URL makes them immutable, so they can never go stale.
// - Navigations are stale-while-revalidate: the cached page answers
//   instantly, the network refreshes it in the background.
// - Auth and API traffic is NEVER cached: /api/*, /auth/*, /account*,
//   and React Server Component fetches (?_rsc=) always go to the network.
// - Tender data lives in the JS bundles the pages ship with, so the
//   cached board is the board as of the last visit — the page header
//   always shows the issue week, so a stale board can't masquerade as
//   fresh. (True background sync of board data is a later step, once
//   the board moves to an API.)
//
// Bump CACHE_NAME whenever the precache list changes.
const CACHE_NAME = "ota-v1";

const PRECACHE_URLS = [
  "/",
  "/board",
  "/calendar",
  "/grants",
  "/awards",
  "/learn",
  "/sample",
  "/join",
  "/issues",
  "/icon-192.png",
  "/icon-512.png",
  "/brand-mark.webp",
  "/brand-wordmark.webp",
];

const OFFLINE_HTML = `<!doctype html><html lang="en-CA"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Offline — Ontario Trades Alerts</title><style>body{font-family:system-ui,sans-serif;margin:0;background:#14213d;color:#fff;display:flex;min-height:100vh;align-items:center;justify-content:center;text-align:center;padding:24px}h1{font-size:22px}a{color:#fca311}</style></head><body><main><h1>You&rsquo;re offline</h1><p>Ontario Trades Alerts needs a connection for the latest board.<br>If you&rsquo;ve visited before, the pages you opened are cached — try going back.</p><p><a href="/">Try the homepage again</a></p></main></body></html>`;

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) =>
        Promise.allSettled(
          PRECACHE_URLS.map((url) => cache.add(url)),
        ),
      )
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

function isAuthOrApi(url) {
  return (
    url.pathname.startsWith("/api/") ||
    url.pathname.startsWith("/auth/") ||
    url.pathname.startsWith("/account") ||
    url.search.includes("_rsc=")
  );
}

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return; // third-party: leave alone
  if (isAuthOrApi(url)) return; // auth/API/RSC: network only, never cached

  // Hashed Next.js assets: cache-first, immutable by URL.
  if (url.pathname.startsWith("/_next/static/")) {
    event.respondWith(
      caches.open(CACHE_NAME).then(async (cache) => {
        const hit = await cache.match(request);
        if (hit) return hit;
        const res = await fetch(request);
        if (res.ok) cache.put(request, res.clone());
        return res;
      }),
    );
    return;
  }

  // Navigations + other same-origin GETs: stale-while-revalidate.
  event.respondWith(
    caches.open(CACHE_NAME).then(async (cache) => {
      const hit = await cache.match(request);
      const network = fetch(request)
        .then((res) => {
          if (res.ok) cache.put(request, res.clone());
          return res;
        })
        .catch(() => null);
      if (hit) {
        // Refresh in the background; answer from cache now.
        event.waitUntil(network);
        return hit;
      }
      const res = await network;
      if (res) return res;
      if (request.mode === "navigate") {
        return new Response(OFFLINE_HTML, {
          headers: { "Content-Type": "text/html" },
        });
      }
      return new Response("Offline", { status: 503 });
    }),
  );
});
