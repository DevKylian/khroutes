/**
 * Publication schedule. Pages go live in waves instead of all at once.
 *
 * A route page (/routes/<slug>) or destination page (/destinations/<id>) exists in a build only
 * once its wave's date has passed. Before that it is not generated, not in the sitemap, not in
 * the indexes, and nothing links to it: rows for that route are shown without a link (their
 * "+ Add to trip" and "Check times & book" buttons still work), so there is never a dead link.
 *
 * The date used is the build date, frozen into the bundle by next.config.ts (KHR_ROLLOUT_DATE).
 * Override it with ROLLOUT_DATE=YYYY-MM-DD (or ROLLOUT_DATE=all to preview every page).
 *
 * ROLLOUT.md is generated from this file: `npm run rollout:md`. `npm run rollout:check` checks
 * that every page is scheduled exactly once and that the dates go up.
 */
import { places, type RegionId } from "./places";

export interface Wave {
  n: number;
  date: string; // YYYY-MM-DD: the first build on or after this date publishes the wave
  theme: string;
  routes: string[];
  hubs: string[];
}

export const waves: Wave[] = [
  {
    n: 1,
    date: "2026-12-10",
    theme: "Lancement : les 6 axes dans les deux sens, les aéroports, la côte sud",
    routes: [
      // the six priority axes, both ways
      "phnom-penh-to-siem-reap",
      "siem-reap-to-phnom-penh",
      "bangkok-to-siem-reap",
      "siem-reap-to-bangkok",
      "phnom-penh-to-ho-chi-minh-city",
      "ho-chi-minh-city-to-phnom-penh",
      "phnom-penh-to-sihanoukville",
      "sihanoukville-to-phnom-penh",
      "sihanoukville-to-koh-rong",
      "koh-rong-to-sihanoukville",
      "sihanoukville-to-koh-rong-samloem",
      "koh-rong-samloem-to-sihanoukville",
      "phnom-penh-to-kampot",
      "kampot-to-phnom-penh",
      // airports and the trips everyone on these axes also needs
      "techo-airport-to-phnom-penh",
      "siem-reap-airport-to-siem-reap",
      "techo-airport-to-siem-reap-airport",
      "siem-reap-to-battambang",
      "phnom-penh-to-battambang",
      "kampot-to-kep",
      "kep-to-koh-tonsay",
      "phnom-penh-to-koh-rong",
      "siem-reap-to-sihanoukville",
      "kampot-to-ha-tien",
      "phnom-penh-to-kep",
    ],
    hubs: ["phnom-penh", "siem-reap", "sihanoukville", "kampot", "koh-rong"],
  },
  {
    n: 2,
    date: "2026-12-15",
    theme: "Les retours : vers les aéroports, Battambang, Kep, Ha Tien",
    routes: [
      "phnom-penh-to-techo-airport",
      "siem-reap-to-siem-reap-airport",
      "sihanoukville-airport-to-sihanoukville",
      "sihanoukville-to-sihanoukville-airport",
      "battambang-to-siem-reap",
      "battambang-to-phnom-penh",
      "kep-to-kampot",
      "koh-tonsay-to-kep",
      "koh-rong-to-phnom-penh",
      "sihanoukville-to-siem-reap",
      "ha-tien-to-kampot",
    ],
    hubs: ["battambang"],
  },
  {
    n: 3,
    date: "2026-12-22",
    theme: "Côte sud et îles : Koh Rong Samloem, Kep, Koh Tonsay",
    routes: [
      "koh-rong-to-koh-rong-samloem",
      "koh-rong-samloem-to-koh-rong",
      "kampot-to-sihanoukville",
      "sihanoukville-to-kampot",
      "kep-to-phnom-penh",
      "phnom-penh-to-koh-rong-samloem",
      "koh-rong-samloem-to-phnom-penh",
      "kampot-to-koh-rong",
      "koh-rong-to-kampot",
    ],
    hubs: ["koh-rong-samloem", "kep", "koh-tonsay"],
  },
  {
    n: 4,
    date: "2026-12-29",
    theme: "Les vols intérieurs et Bangkok",
    routes: [
      "siem-reap-airport-to-techo-airport",
      "bangkok-to-siem-reap-airport",
      "siem-reap-airport-to-bangkok",
      "techo-airport-to-sihanoukville-airport",
      "sihanoukville-airport-to-techo-airport",
      "siem-reap-airport-to-sihanoukville-airport",
      "sihanoukville-airport-to-siem-reap-airport",
    ],
    hubs: ["techo-airport", "siem-reap-airport", "sihanoukville-airport", "bangkok"],
  },
  {
    n: 5,
    date: "2027-01-05",
    theme: "Vietnam : Hô Chi Minh-Ville, Ha Tien, Phu Quoc",
    routes: [
      "siem-reap-to-ho-chi-minh-city",
      "ho-chi-minh-city-to-siem-reap",
      "ha-tien-to-phu-quoc",
      "phu-quoc-to-ha-tien",
      "kampot-to-phu-quoc",
      "phu-quoc-to-kampot",
      "phnom-penh-to-phu-quoc",
      "phu-quoc-to-phnom-penh",
    ],
    hubs: ["ho-chi-minh-city", "ha-tien", "phu-quoc"],
  },
  {
    n: 6,
    date: "2027-01-12",
    theme: "Mékong et longues liaisons : Châu Đốc, Kampong Cham, Siem Reap ↔ côte",
    routes: [
      "phnom-penh-to-chau-doc",
      "chau-doc-to-phnom-penh",
      "phnom-penh-to-kampong-cham",
      "kampong-cham-to-phnom-penh",
      "siem-reap-to-kampot",
      "kampot-to-siem-reap",
      "siem-reap-to-koh-rong",
      "koh-rong-to-siem-reap",
      "phnom-penh-to-koh-tonsay",
      "koh-tonsay-to-phnom-penh",
    ],
    hubs: ["chau-doc", "kampong-cham"],
  },
  {
    n: 7,
    date: "2027-01-19",
    theme: "Nord-est 1 : Kratie et Stung Treng",
    routes: [
      "phnom-penh-to-kratie",
      "kratie-to-phnom-penh",
      "kratie-to-stung-treng",
      "stung-treng-to-kratie",
      "phnom-penh-to-stung-treng",
      "stung-treng-to-phnom-penh",
      "siem-reap-to-stung-treng",
      "stung-treng-to-siem-reap",
    ],
    hubs: ["kratie", "stung-treng"],
  },
  {
    n: 8,
    date: "2027-01-26",
    theme: "Nord-est 2 : vers le Laos (Don Det, Trapeang Kriel)",
    routes: [
      "stung-treng-to-don-det",
      "don-det-to-stung-treng",
      "phnom-penh-to-don-det",
      "don-det-to-phnom-penh",
      "siem-reap-to-don-det",
      "don-det-to-siem-reap",
      "kratie-to-don-det",
      "don-det-to-kratie",
    ],
    hubs: ["don-det"],
  },
  {
    n: 9,
    date: "2027-02-02",
    theme: "Nord-est 3 : Ratanakiri (Banlung) et Mondulkiri (Sen Monorom)",
    routes: [
      "stung-treng-to-banlung",
      "banlung-to-stung-treng",
      "phnom-penh-to-banlung",
      "banlung-to-phnom-penh",
      "phnom-penh-to-sen-monorom",
      "sen-monorom-to-phnom-penh",
    ],
    hubs: ["banlung", "sen-monorom"],
  },
];

/** The date this build publishes up to. "all" publishes every wave. */
export const ROLLOUT_DATE: string = process.env.KHR_ROLLOUT_DATE || process.env.ROLLOUT_DATE || new Date().toISOString().slice(0, 10);

export const liveWaves = waves.filter((w) => ROLLOUT_DATE === "all" || w.date <= ROLLOUT_DATE);
const liveRouteSet = new Set(liveWaves.flatMap((w) => w.routes));
const liveHubSet = new Set(liveWaves.flatMap((w) => w.hubs));

export const isLiveRoute = (slug: string) => liveRouteSet.has(slug);
export const isLiveHub = (id: string) => liveHubSet.has(id);
export const liveRouteSlugs = () => [...liveRouteSet];
export const liveHubIds = () => [...liveHubSet];

/** Publication date (YYYY-MM-DD) of a route or destination page: its wave's date. */
export const routeWaveDate = (slug: string) => waves.find((w) => w.routes.includes(slug))?.date;
export const hubWaveDate = (id: string) => waves.find((w) => w.hubs.includes(id))?.date;
/** Date of the latest published wave: index pages (home, /routes, /destinations, /borders) change with each wave. */
export const latestLiveWaveDate = () => liveWaves.reduce((d, w) => (w.date > d ? w.date : d), waves[0].date);
/**
 * A destination page lists every route in and out, linked once published: it changes when the
 * hub goes live and again with each wave that publishes one of its routes.
 */
export const hubUpdatedDate = (id: string) => {
  const own = hubWaveDate(id) ?? waves[0].date;
  const touching = liveWaves.filter((w) => w.routes.some((s) => s.startsWith(`${id}-to-`) || s.endsWith(`-to-${id}`))).map((w) => w.date);
  return [own, ...touching].reduce((a, b) => (b > a ? b : a));
};

/** A route page link, or undefined while it is not published. */
export const routeHref = (slug: string) => (isLiveRoute(slug) ? `/routes/${slug}` : undefined);
/** True once at least one destination page of the region is published. */
export const isLiveRegion = (r: RegionId) => places.some((p) => p.region === r && liveHubSet.has(p.id));

/** A destination page link, or undefined while it is not published. */
export const hubHref = (id: string) => (isLiveHub(id) ? `/destinations/${id}` : undefined);
