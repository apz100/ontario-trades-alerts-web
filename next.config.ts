import type { NextConfig } from "next";

// V2: no longer a static export — middleware, Route Handlers and
// per-request server rendering (account pages, the archive gate) need a
// normal Vercel Node deployment. Still Hobby, still $0.
// Public pages (/ , /board, /sample, /issues, /topics, /signup, /join)
// are still prerendered at build; only /account/*, the gated
// /issues/[slug], /auth/callback and /api/* render per request.
const nextConfig: NextConfig = {};

export default nextConfig;
