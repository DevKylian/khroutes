import type { Metadata } from "next";
import { SITE } from "./links";
import { bordersFor, journeyBySlug, legBySlug, type DirectedLeg } from "./graph";
import { legs as rawLegs } from "@/data/legs";
import { sources } from "@/data/sources";
import { routeWaveDate } from "@/data/rollout";

/**
 * Page titles, descriptions, Open Graph and JSON-LD, so every page follows the same rules:
 *  - title at most 60 characters; " · khroutes" is added only when it still fits;
 *  - description between 110 and 160 characters;
 *  - absolute canonical (https, no www, no trailing slash), og:url, og:locale, Twitter card;
 *  - Organization and WebSite are defined once (layout) and every page points to them by @id.
 */
export const TITLE_MAX = 60;
export const DESC_MIN = 110;
export const DESC_MAX = 160;
const BRAND = ` · ${SITE.name}`;

/** The first candidate that fits in 60 characters, with the brand suffix if it still fits. */
export function fitTitle(...candidates: string[]) {
  const t = candidates.find((c) => c.length <= TITLE_MAX) ?? candidates[candidates.length - 1];
  return t.length + BRAND.length <= TITLE_MAX ? t + BRAND : t;
}

/** The first part, then each following part that still fits in 160 characters, in order. */
export function fitDescription(...parts: (string | false | undefined)[]) {
  const [first, ...rest] = parts.filter((p): p is string => !!p);
  let out = first;
  for (const p of rest) if (out.length + 1 + p.length <= DESC_MAX) out += ` ${p}`;
  return out;
}

export const abs = (path: string) => `${SITE.url}${path === "/" ? "" : path}`;

/** Full metadata for one page. `title` is used as is (build it with fitTitle). */
/** The site card (src/app/opengraph-image.tsx, 1200×630). Segments with their own opengraph-image file keep theirs: file metadata wins. */
const DEFAULT_IMAGE = { url: "/opengraph-image", width: 1200, height: 630, alt: "khroutes: how to get from A to B in Cambodia" };

export function pageMeta({ title, description, path, image = DEFAULT_IMAGE }: { title: string; description: string; path: string; image?: { url: string; width: number; height: number; alt: string } }): Metadata {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: abs(path) },
    openGraph: {
      title,
      description,
      url: abs(path),
      siteName: SITE.name,
      locale: "en_US",
      type: "website",
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export const ORG_ID = `${SITE.url}/#organization`;
export const WEBSITE_ID = `${SITE.url}/#website`;

/** Organization + WebSite: rendered once per page by the layout, referenced everywhere by @id. */
export const siteGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": ORG_ID,
      name: SITE.name,
      url: SITE.url,
      logo: { "@type": "ImageObject", url: `${SITE.url}/logo/khroutes-mark-512.png`, width: 1024, height: 1024 },
      description: SITE.tagline,
    },
    {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      name: SITE.name,
      url: SITE.url,
      description: SITE.tagline,
      inLanguage: "en",
      publisher: { "@id": ORG_ID },
    },
  ],
};

/** The page node: WebPage (or a subtype) linked to the site, the publisher and the breadcrumb. */
export function webPageLd({ type = "WebPage", path, name, description, published, modified, extra = {} }: { type?: string | string[]; path: string; name: string; description: string; published?: string; modified?: string; extra?: Record<string, unknown> }) {
  return {
    "@context": "https://schema.org",
    "@type": type,
    "@id": `${abs(path)}#webpage`,
    url: abs(path),
    name,
    description,
    inLanguage: "en",
    isPartOf: { "@id": WEBSITE_ID },
    publisher: { "@id": ORG_ID },
    ...(path !== "/" ? { breadcrumb: { "@id": `${abs(path)}#breadcrumb` } } : {}),
    ...(published ? { datePublished: published } : {}),
    ...(modified ? { dateModified: modified } : {}),
    ...extra,
  };
}

/** "15 Dec 2026" */
export const fmtDate = (iso: string) => new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

/** Dates of pages that do not follow the waves: bump when the page's text changes. */
export const STATIC_UPDATED = { about: "2026-12-10", trip: "2026-12-10" } as const;

/** The source keys a leg cites (legs.ts lists them once for both directions). */
export const legSourceKeys = (d: DirectedLeg) => rawLegs.find((l) => (l.a === d.from && l.b === d.to) || (l.a === d.to && l.b === d.from))?.sources ?? [];

/** Every source a route page cites: its legs (first path for a multi-leg trip) and the borders crossed. */
export function routeSourceKeys(slug: string) {
  const d = legBySlug.get(slug);
  const ls = d ? [d] : (journeyBySlug.get(slug)?.paths[0].legs ?? []);
  return [...ls.flatMap(legSourceKeys), ...bordersFor(ls).flatMap((b) => b.sources)];
}

/**
 * Dates of a route page. Published = its wave. Updated = the later of that and the last time one of
 * its sources was read, so it is never earlier than the publication. Used by the page and the sitemap.
 */
export function routeDates(slug: string) {
  const published = routeWaveDate(slug)!;
  const modified = [published, ...routeSourceKeys(slug).map((k) => sources[k]?.seen)].filter((x): x is string => !!x).reduce((a, b) => (b > a ? b : a));
  return { published, modified };
}
