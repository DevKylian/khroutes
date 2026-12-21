import type { MetadataRoute } from "next";
import { hubUpdatedDate, latestLiveWaveDate, liveHubIds, liveRouteSlugs } from "@/data/rollout";
import { questions } from "@/data/questions";
import { abs, routeDates, STATIC_UPDATED } from "@/lib/seo";

/** Published pages only (src/data/rollout.ts), each with the date it last changed (not the build date). */
export default function sitemap(): MetadataRoute.Sitemap {
  const index = latestLiveWaveDate();
  return [
    ...["/", "/routes", "/destinations", "/borders"].map((p) => ({ url: abs(p), lastModified: index })),
    { url: abs("/trip"), lastModified: STATIC_UPDATED.trip },
    { url: abs("/about"), lastModified: STATIC_UPDATED.about },
    { url: abs("/authors"), lastModified: STATIC_UPDATED.authors },
    { url: abs("/contact"), lastModified: STATIC_UPDATED.contact },
    ...questions.map((q) => ({ url: abs(`/${q.slug}`), lastModified: q.updated })),
    // /legal and /privacy are noindex: not listed.
    ...liveRouteSlugs().map((s) => ({ url: abs(`/routes/${s}`), lastModified: routeDates(s).modified })),
    ...liveHubIds().map((id) => ({ url: abs(`/destinations/${id}`), lastModified: hubUpdatedDate(id) })),
  ];
}
