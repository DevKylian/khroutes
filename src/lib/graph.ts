import { legs, type Leg, type LegOption, type Mode } from "@/data/legs";
import { places, placeById, getPlace, type Place } from "@/data/places";
import { borderById, type Border } from "@/data/borders";

export interface DirectedLeg {
  slug: string;
  from: string;
  to: string;
  options: LegOption[];
  buy: string[];
  tips: string[];
  border?: string;
  tg?: [string, string];
  /** fastest typical midpoint of the year-round options, minutes */
  cost: number;
}

const mid = (o: LegOption) => (o.minutes[0] + o.minutes[1]) / 2;
export const legSlug = (from: string, to: string) => `${from}-to-${to}`;
/** Options that run all year: they set the headline time and the route cost. */
const yearRound = (opts: LegOption[]) => {
  const y = opts.filter((o) => !o.seasonal);
  return y.length ? y : opts;
};

function direct(leg: Leg, reverse: boolean): DirectedLeg {
  const from = reverse ? leg.b : leg.a;
  const to = reverse ? leg.a : leg.b;
  return {
    slug: legSlug(from, to),
    from,
    to,
    options: leg.options,
    buy: (reverse && leg.reverse?.buy) || leg.buy,
    tips: (reverse && leg.reverse?.tips) || leg.tips || [],
    border: leg.border,
    tg: leg.tg ? (reverse ? [leg.tg[1], leg.tg[0]] : leg.tg) : undefined,
    cost: Math.min(...yearRound(leg.options).map(mid)),
  };
}

export const directedLegs: DirectedLeg[] = legs.flatMap((l) => [direct(l, false), direct(l, true)]);
export const legBySlug = new Map(directedLegs.map((d) => [d.slug, d]));
export const legBetween = (from: string, to: string) => legBySlug.get(legSlug(from, to));

export const legsFrom = (id: string) => directedLegs.filter((d) => d.from === id);
export const legsTo = (id: string) => directedLegs.filter((d) => d.to === id);

/** All modes used on a leg, in editorial order (main option first), deduped */
export function legModes(d: { options: LegOption[] }): Mode[] {
  const out: Mode[] = [];
  for (const o of yearRound(d.options)) for (const m of o.modes) if (!out.includes(m)) out.push(m);
  for (const o of d.options) for (const m of o.modes) if (!out.includes(m)) out.push(m);
  return out;
}

/** Primary mode: the "main" vehicle (flight beats boat beats train beats road beats a transfer). */
const weight: Record<Mode, number> = { flight: 7, ferry: 6, train: 5, bus: 4, van: 3, transfer: 1 };
export function primaryMode(o: LegOption | { options: LegOption[] }): Mode {
  const modes = "modes" in o ? o.modes : yearRound(o.options)[0].modes;
  return [...modes].sort((a, b) => weight[b] - weight[a])[0];
}

/** Typical range across the year-round options. */
export function durationRange(d: { options: LegOption[] }): [number, number] {
  const src = yearRound(d.options);
  return [Math.min(...src.map((o) => o.minutes[0])), Math.max(...src.map((o) => o.minutes[1]))];
}

/** Range of the quickest year-round option: what a multi-leg total adds up. */
export function fastestRange(d: { options: LegOption[] }): [number, number] {
  return [...yearRound(d.options)].sort((a, b) => mid(a) - mid(b))[0].minutes;
}

export const isInternational = (from: string, to: string) => getPlace(from).country !== getPlace(to).country;

// ── Journeys: multi-leg pairs that have no direct leg ─────────────────────────
export interface Area {
  slug: string;
  name: string;
  /** first id is where the journey starts and ends; the others are its airports */
  ids: string[];
}

export const areas: Area[] = [
  { slug: "phnom-penh", name: "Phnom Penh", ids: ["phnom-penh", "techo-airport"] },
  { slug: "siem-reap", name: "Siem Reap", ids: ["siem-reap", "siem-reap-airport"] },
  { slug: "sihanoukville", name: "Sihanoukville", ids: ["sihanoukville", "sihanoukville-airport"] },
  { slug: "bangkok", name: "Bangkok", ids: ["bangkok"] },
  { slug: "koh-rong", name: "Koh Rong", ids: ["koh-rong"] },
  { slug: "koh-rong-samloem", name: "Koh Rong Samloem", ids: ["koh-rong-samloem"] },
  { slug: "kampot", name: "Kampot", ids: ["kampot"] },
  { slug: "kep", name: "Kep", ids: ["kep"] },
  { slug: "koh-tonsay", name: "Rabbit Island", ids: ["koh-tonsay"] },
  { slug: "phu-quoc", name: "Phú Quốc", ids: ["phu-quoc"] },
  { slug: "don-det", name: "Don Det", ids: ["don-det"] },
  { slug: "battambang", name: "Battambang", ids: ["battambang"] },
  { slug: "ho-chi-minh-city", name: "Ho Chi Minh City", ids: ["ho-chi-minh-city"] },
  { slug: "kratie", name: "Kratie", ids: ["kratie"] },
];
const areaBySlug = new Map(areas.map((a) => [a.slug, a]));

/** Popular pairs travellers search for. Published in both directions. */
const journeyPairs: [string, string][] = [
  ["bangkok", "siem-reap"],
  ["phnom-penh", "koh-rong"],
  ["phnom-penh", "koh-rong-samloem"],
  ["siem-reap", "koh-rong"],
  ["phnom-penh", "koh-tonsay"],
  ["kampot", "koh-rong"],
  ["kampot", "phu-quoc"],
  ["phnom-penh", "phu-quoc"],
  ["phnom-penh", "don-det"],
  ["siem-reap", "don-det"],
  ["kratie", "don-det"],
  ["ho-chi-minh-city", "siem-reap"],
];

export interface Path {
  legs: DirectedLeg[];
  minutes: [number, number];
  cost: number;
}

const TRANSFER = 60;
/** check-in, security and boarding: flights cost more than their air time */
const FLIGHT_OVERHEAD = 90;
const legCost = (l: DirectedLeg) => l.cost + (primaryMode(l) === "flight" ? FLIGHT_OVERHEAD : 0);

/** Enumerate simple paths (≤ maxLegs) from any start id to target, best first. */
export function findPaths(startIds: string[], target: string, opts: { maxLegs?: number; limit?: number } = {}): Path[] {
  const maxLegs = opts.maxLegs ?? 4;
  const found: Path[] = [];
  const walk = (node: string, acc: DirectedLeg[], seen: Set<string>) => {
    if (node === target && acc.length) {
      const cost = acc.reduce((s, l) => s + legCost(l), 0) + TRANSFER * (acc.length - 1);
      const minutes: [number, number] = [0, 0];
      for (const l of acc) {
        const r = fastestRange(l);
        minutes[0] += r[0];
        minutes[1] += r[1];
      }
      found.push({ legs: [...acc], minutes, cost });
      return;
    }
    if (acc.length >= maxLegs) return;
    for (const next of legsFrom(node)) {
      if (seen.has(next.to) || !isFinite(next.cost)) continue;
      seen.add(next.to);
      acc.push(next);
      walk(next.to, acc, seen);
      acc.pop();
      seen.delete(next.to);
    }
  };
  for (const s of startIds) walk(s, [], new Set([s]));
  found.sort((x, y) => x.cost - y.cost || x.legs.length - y.legs.length);
  if (!found.length) return [];
  const best = found[0].cost;
  const out: Path[] = [];
  const vias = new Set<string>();
  const fewest = Math.min(...found.map((p) => p.legs.length));
  for (const p of found) {
    if (p.cost > best * 1.5 + 60) break;
    if (p.legs.filter((l) => primaryMode(l) === "flight").length > 1) continue;
    // before a flight only short access legs (to the airport) make sense
    const firstFlight = p.legs.findIndex((l) => primaryMode(l) === "flight");
    if (firstFlight > 0 && p.legs.slice(0, firstFlight).some((l) => l.cost > 120)) continue;
    const via = p.legs.map((l) => l.to).join(">");
    if (vias.has(via) || p.legs.length > fewest + 1) continue;
    vias.add(via);
    out.push(p);
    if (out.length >= (opts.limit ?? 3)) break;
  }
  return out;
}

export interface Journey {
  slug: string;
  from: Area;
  to: Area;
  paths: Path[];
}

function buildJourneys(): Journey[] {
  const out: Journey[] = [];
  for (const [x, y] of journeyPairs) {
    for (const [a, b] of [[x, y], [y, x]] as const) {
      const from = areaBySlug.get(a)!;
      const to = areaBySlug.get(b)!;
      const slug = legSlug(from.slug, to.slug);
      if (legBySlug.has(slug)) continue;
      const paths = findPaths([from.ids[0]], to.ids[0]);
      if (paths.length) out.push({ slug, from, to, paths });
    }
  }
  return out;
}

export const journeys: Journey[] = buildJourneys();
export const journeyBySlug = new Map(journeys.map((j) => [j.slug, j]));

export const allRouteSlugs = () => [...directedLegs.map((d) => d.slug), ...journeys.map((j) => j.slug)];

/** The land border(s) a set of legs goes through, or the suspended border that would apply (Thailand). */
export function bordersFor(ls: DirectedLeg[]): Border[] {
  const ids = [...new Set(ls.map((l) => l.border).filter((b): b is string => !!b))];
  return ids.map((id) => borderById.get(id)!).filter(Boolean);
}

// ── Helpers ───────────────────────────────────────────────────────────────────
export function km(a: Place, b: Place) {
  const R = 6371;
  const toRad = (x: number) => (x * Math.PI) / 180;
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const s = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return Math.round(2 * R * Math.asin(Math.sqrt(s)));
}

export { places, placeById, getPlace };
