/**
 * Pre-projects the geography drawn behind every map.
 *
 *   npm run map:land   → writes src/data/kh-map.ts
 *
 * Sources (public domain):
 *   - land, country shapes and borders: Natural Earth 1:10m via the `world-atlas` package (countries-10m)
 *   - Tonlé Sap and the rivers: Natural Earth 1:10m `ne_10m_lakes` and `ne_10m_rivers_lake_centerlines`,
 *     downloaded once into .cache/ne (or read from NE_DIR). If they cannot be had, the lake and the
 *     rivers are left out: nothing is drawn by hand in their place.
 *
 * Everything is projected with src/lib/mapProjection.ts, clipped to the frame and simplified to
 * sub-pixel tolerance, so pages ship a few short SVG paths and no geo data.
 */
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { feature, mesh } from "topojson-client";
import type { Topology, GeometryCollection } from "topojson-specification";
import { MAP, project } from "../src/lib/mapProjection";

type Pt = [number, number];
type Pos = number[];

const ROOT = join(__dirname, "..");
const M = 24; // clip margin outside the frame, so cut edges never show
const box = { x0: -M, y0: -M, x1: MAP.W + M, y1: MAP.H + M };
const TOL = 0.5; // simplification tolerance, px
const MIN_AREA = 1.2; // drop specks smaller than this, px²

/** Sutherland–Hodgman clip of a closed ring against the frame. */
function clip(ring: Pt[]): Pt[] {
  const edges: [(p: Pt) => boolean, (a: Pt, b: Pt) => Pt][] = [
    [(p) => p[0] >= box.x0, (a, b) => at(a, b, 0, box.x0)],
    [(p) => p[0] <= box.x1, (a, b) => at(a, b, 0, box.x1)],
    [(p) => p[1] >= box.y0, (a, b) => at(a, b, 1, box.y0)],
    [(p) => p[1] <= box.y1, (a, b) => at(a, b, 1, box.y1)],
  ];
  let out = ring;
  for (const [inside, cut] of edges) {
    const src = out;
    out = [];
    for (let i = 0; i < src.length; i++) {
      const cur = src[i];
      const prev = src[(i + src.length - 1) % src.length];
      if (inside(cur)) {
        if (!inside(prev)) out.push(cut(prev, cur));
        out.push(cur);
      } else if (inside(prev)) out.push(cut(prev, cur));
    }
    if (!out.length) break;
  }
  return out;
}
function at(a: Pt, b: Pt, axis: 0 | 1, v: number): Pt {
  const t = (v - a[axis]) / (b[axis] - a[axis]);
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
}
const inBox = (p: Pt) => p[0] >= box.x0 && p[0] <= box.x1 && p[1] >= box.y0 && p[1] <= box.y1;

/** Douglas–Peucker on an open polyline. */
function simplify(pts: Pt[], tol: number): Pt[] {
  if (pts.length < 3) return pts;
  const keep = new Uint8Array(pts.length);
  keep[0] = keep[pts.length - 1] = 1;
  const stack: [number, number][] = [[0, pts.length - 1]];
  while (stack.length) {
    const [i, j] = stack.pop()!;
    const [ax, ay] = pts[i];
    const [bx, by] = pts[j];
    const dx = bx - ax;
    const dy = by - ay;
    const len = Math.hypot(dx, dy) || 1;
    let best = -1;
    let bi = -1;
    for (let n = i + 1; n < j; n++) {
      const d = Math.abs((pts[n][0] - ax) * dy - (pts[n][1] - ay) * dx) / len;
      if (d > best) [best, bi] = [d, n];
    }
    if (best > tol) {
      keep[bi] = 1;
      stack.push([i, bi], [bi, j]);
    }
  }
  return pts.filter((_, n) => keep[n]);
}

/** A closed ring: split at the point farthest from the start, simplify both halves. */
function simplifyRing(r: Pt[], tol: number): Pt[] {
  let far = 0;
  let best = -1;
  r.forEach((p, i) => {
    const d = Math.hypot(p[0] - r[0][0], p[1] - r[0][1]);
    if (d > best) [best, far] = [d, i];
  });
  const a = simplify(r.slice(0, far + 1), tol);
  const b = simplify([...r.slice(far), r[0]], tol);
  return [...a, ...b.slice(1, -1)];
}

function area(r: Pt[]): number {
  let a = 0;
  for (let i = 0; i < r.length; i++) {
    const [x1, y1] = r[i];
    const [x2, y2] = r[(i + 1) % r.length];
    a += x1 * y2 - x2 * y1;
  }
  return Math.abs(a / 2);
}

const near = (ring: Pos[]) =>
  ring.some(([lng, lat]) => lng > MAP.B.minLng - 1.5 && lng < MAP.B.maxLng + 1.5 && lat > MAP.B.minLat - 1.5 && lat < MAP.B.maxLat + 1.5);

/** Polygons (Polygon / MultiPolygon geometries) → projected, clipped, simplified rings. */
function ringsOf(geoms: { type: string; coordinates?: unknown }[], tol = TOL): Pt[][] {
  const out: Pt[][] = [];
  for (const g of geoms) {
    const polys = (g.type === "Polygon" ? [g.coordinates] : g.type === "MultiPolygon" ? g.coordinates : []) as Pos[][][];
    for (const poly of polys)
      for (const ring of poly) {
        if (!near(ring)) continue;
        const c = clip(ring.slice(0, -1).map(([lng, lat]) => project(lng, lat)));
        if (c.length < 3 || area(c) < MIN_AREA) continue;
        const s = simplifyRing(c, tol);
        if (s.length >= 3) out.push(s);
      }
  }
  return out;
}

/** Lines (LineString / MultiLineString) → projected, simplified runs inside the frame. */
function linesOf(geoms: { type: string; coordinates?: unknown }[], tol = TOL): Pt[][] {
  const out: Pt[][] = [];
  for (const g of geoms) {
    const lines = (g.type === "LineString" ? [g.coordinates] : g.type === "MultiLineString" ? g.coordinates : []) as Pos[][];
    for (const line of lines) {
      if (!near(line)) continue;
      let run: Pt[] = [];
      for (const [lng, lat] of line) {
        const p = project(lng, lat);
        if (inBox(p)) run.push(p);
        else if (run.length) {
          run.push(p); // finish the stroke past the edge, where it is clipped by the frame
          out.push(run);
          run = [];
        }
      }
      if (run.length > 1) out.push(run);
    }
  }
  return out.map((r) => simplify(r, tol)).filter((r) => r.length > 1);
}

const f1 = (n: number) => (Math.round(n * 10) / 10).toString();
const closed = (rs: Pt[][]) => rs.map((r) => "M" + r.map((p) => `${f1(p[0])} ${f1(p[1])}`).join("L") + "Z").join("");
const open = (rs: Pt[][]) => rs.map((r) => "M" + r.map((p) => `${f1(p[0])} ${f1(p[1])}`).join("L")).join("");

// ---- countries -------------------------------------------------------------------------------
const topo = JSON.parse(readFileSync(require.resolve("world-atlas/countries-10m.json"), "utf8")) as Topology;
const countries = topo.objects.countries as GeometryCollection<{ name: string }>;
const fc = feature(topo, countries);
const KH = "116"; // ISO 3166-1 numeric
const land = ringsOf(fc.features.filter((f) => String(f.id) !== KH).map((f) => f.geometry));
const kh = ringsOf(fc.features.filter((f) => String(f.id) === KH).map((f) => f.geometry));
const borders = linesOf([mesh(topo, countries, (a, b) => a !== b)], 0.4);

// ---- Natural Earth lakes and rivers ------------------------------------------------------------
const NE_DIR = process.env.NE_DIR || join(ROOT, ".cache", "ne");
const NE_URL = "https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson";
type FC = { features: { properties: Record<string, unknown>; geometry: { type: string; coordinates: unknown } }[] };
function ne(name: string): FC | null {
  const file = join(NE_DIR, `${name}.geojson`);
  if (!existsSync(file)) {
    try {
      mkdirSync(NE_DIR, { recursive: true });
      execFileSync("curl", ["-sSfL", "--max-time", "120", "-o", file, `${NE_URL}/${name}.geojson`], { stdio: "inherit" });
    } catch {
      console.warn(`! could not download ${name}: left out of the map`);
      return null;
    }
  }
  try {
    return JSON.parse(readFileSync(file, "utf8")) as FC;
  } catch {
    console.warn(`! could not read ${file}: left out of the map`);
    return null;
  }
}
const lakesFc = ne("ne_10m_lakes");
const riversFc = ne("ne_10m_rivers_lake_centerlines");
const lakes = lakesFc ? ringsOf(lakesFc.features.map((f) => f.geometry), 0.4) : [];
const isMajor = (p: Record<string, unknown>) => /^(Mekong River|Tonle Sap River)$/.test(String(p.name)) || Number(p.scalerank) <= 5;
const riverFeats = (riversFc?.features ?? []).filter((f) => String(f.properties.featurecla) === "River");
const riversMajor = linesOf(riverFeats.filter((f) => isMajor(f.properties)).map((f) => f.geometry), 0.4);
const riversMinor = linesOf(riverFeats.filter((f) => !isMajor(f.properties)).map((f) => f.geometry), 0.5);

const file = `// Generated by scripts/land.ts. Do not edit.
// Natural Earth 1:10m (public domain): world-atlas countries-10m, ne_10m_lakes, ne_10m_rivers_lake_centerlines.
// Projected with src/lib/mapProjection.ts.

/** Land of the neighbouring countries (Cambodia is khPath). */
export const landPath =
  ${JSON.stringify(closed(land))};

/** Cambodia alone. */
export const khPath =
  ${JSON.stringify(closed(kh))};

/** Land borders between countries. */
export const borderPath =
  ${JSON.stringify(open(borders))};

/** Lakes (Tonlé Sap). Empty if Natural Earth could not be downloaded. */
export const lakePath =
  ${JSON.stringify(closed(lakes))};

/** The Mekong, the Tonlé Sap river and other large rivers. Empty if Natural Earth could not be downloaded. */
export const riverPath =
  ${JSON.stringify(open(riversMajor))};

/** Smaller rivers. */
export const riverMinorPath =
  ${JSON.stringify(open(riversMinor))};
`;
writeFileSync(join(ROOT, "src", "data", "kh-map.ts"), file);
console.log(
  `kh-map.ts: land ${land.length}, kh ${kh.length}, borders ${borders.length}, lakes ${lakes.length}, rivers ${riversMajor.length}+${riversMinor.length}, ${(file.length / 1024).toFixed(1)} KB`,
);
