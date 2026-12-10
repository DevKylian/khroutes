// Every page on phroutes is pre-rendered at build time (no ISR),
// so the incremental cache can be served straight from static assets:
// no R2 bucket or KV namespace to provision.
import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

export default defineCloudflareConfig({
  incrementalCache: staticAssetsIncrementalCache,
  enableCacheInterception: true,
});
