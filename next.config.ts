import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Fully static export — deployable as plain files on Vercel Hobby (free).
  output: "export",
};

export default nextConfig;
