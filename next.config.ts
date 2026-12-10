import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Publication schedule (src/data/rollout.ts): the build date is frozen into both server and client
  // bundles, so every part of a build agrees on which pages are live. ROLLOUT_DATE overrides it.
  env: { KHR_ROLLOUT_DATE: process.env.ROLLOUT_DATE || new Date().toISOString().slice(0, 10) },
  trailingSlash: false,
  images: { unoptimized: true },
  poweredByHeader: false,
  async redirects() {
    return [{ source: "/routes/:slug/", destination: "/routes/:slug", permanent: true }];
  },
};

export default nextConfig;

// Lets `next dev` read Cloudflare bindings (vars) through getCloudflareContext().
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";
initOpenNextCloudflareForDev();
