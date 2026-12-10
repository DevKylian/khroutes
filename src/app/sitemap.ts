import type { MetadataRoute } from "next";
import { liveHubIds, liveRouteSlugs } from "@/data/rollout";
import { SITE } from "@/lib/links";

/** Published pages only (src/data/rollout.ts). */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    ...["", "/routes", "/destinations", "/borders", "/trip", "/about"].map((p) => ({ url: `${SITE.url}${p}`, lastModified: now })),
    ...liveRouteSlugs().map((s) => ({ url: `${SITE.url}/routes/${s}`, lastModified: now })),
    ...liveHubIds().map((id) => ({ url: `${SITE.url}/destinations/${id}`, lastModified: now })),
  ];
}
