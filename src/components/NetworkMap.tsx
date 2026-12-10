import Link from "next/link";
import { places, placeById } from "@/data/places";
import { legs } from "@/data/legs";
import { borders } from "@/data/borders";
import { landPath, khPath, borderPath, lakePath, riverPath, riverMinorPath } from "@/data/kh-map";
import { journeys, legSlug, primaryMode } from "@/lib/graph";
import { MAP, project } from "@/lib/mapProjection";
import { curve, placeLabels } from "@/lib/mapLabels";
import { isLiveRoute } from "@/data/rollout";

/**
 * The home map, on the indigo block: Cambodia and its neighbours, the Tonle Sap and the Mekong
 * (Natural Earth), every leg of the network. Published routes are drawn in sandstone and are
 * links; the rest stays faint and is not clickable. Land borders are small squares.
 */
const SEA_LABELS: { t: string; lng: number; lat: number; cls?: string }[] = [
  { t: "THAILAND", lng: 101.55, lat: 14.75 },
  { t: "LAOS", lng: 106.55, lat: 15.05 },
  { t: "VIETNAM", lng: 107.55, lat: 11.35 },
  { t: "CAMBODIA", lng: 102.95, lat: 12.05, cls: "is-kh" },
  { t: "Gulf of Thailand", lng: 102.0, lat: 10.3, cls: "is-sea" },
  { t: "Tonle Sap", lng: 104.35, lat: 12.62, cls: "is-water" },
  { t: "Mekong", lng: 105.62, lat: 12.95, cls: "is-water" },
];

/** A published page for this leg: either direction, else a published journey that runs on it. */
function hrefFor(a: string, b: string): string | undefined {
  for (const s of [legSlug(a, b), legSlug(b, a)]) if (isLiveRoute(s)) return `/routes/${s}`;
  const j = journeys.find((x) => isLiveRoute(x.slug) && x.paths[0].legs.some((l) => (l.from === a && l.to === b) || (l.from === b && l.to === a)));
  return j ? `/routes/${j.slug}` : undefined;
}

export function NetworkMap() {
  // crop to where the network is
  const x0 = 20;
  const y0 = 70;
  const w = MAP.W - 40;
  const h = MAP.H - 110;
  const lines = legs.map((l) => {
    const a = placeById.get(l.a)!;
    const b = placeById.get(l.b)!;
    const flight = primaryMode({ options: l.options }) === "flight";
    return { key: `${l.a}~${l.b}`, d: curve(project(a.lng, a.lat), project(b.lng, b.lat), flight), flight, href: hrefFor(l.a, l.b), name: `${a.name} – ${b.name}` };
  });
  const dots = places.map((p) => {
    const [x, y] = project(p.lng, p.lat);
    return { p, x, y };
  });
  const labelled = dots.filter((d) => d.p.kind !== "airport");
  const labels = placeLabels(
    [...labelled]
      .sort((a, b) => Number(!!b.p.gateway) - Number(!!a.p.gateway) || a.y - b.y)
      .map(({ p, x, y }) => ({ id: p.id, x, y, w: p.code.length * 9.5, h: 16, prefer: (x > 760 ? "end" : "start") as "start" | "end" })),
    dots.map((d) => ({ x: d.x, y: d.y, r: 5 })),
    8,
    { x0, x1: x0 + w, y0, y1: y0 + h },
  );

  return (
    <svg viewBox={`${x0} ${y0} ${w} ${h}`} className="nmap" role="img" aria-label="Map of Cambodia and its neighbours with every route on khroutes. Published routes are links.">
      <rect x={x0} y={y0} width={w} height={h} className="nm-sea" />
      <path d={landPath} className="nm-land" />
      <path d={khPath} className="nm-kh" />
      <path d={lakePath} className="nm-lake" />
      <path d={riverMinorPath} className="nm-river-minor" />
      <path d={riverPath} className="nm-river" />
      <path d={borderPath} className="nm-border" />
      {SEA_LABELS.map((s) => {
        const [x, y] = project(s.lng, s.lat);
        return (
          <text key={s.t} x={x} y={y} className={`nm-area ${s.cls ?? ""}`} textAnchor="middle">
            {s.t}
          </text>
        );
      })}
      {lines
        .filter((l) => !l.href)
        .map((l) => (
          <path key={l.key} d={l.d} className={`nm-line${l.flight ? " is-air" : ""}`} />
        ))}
      {lines
        .filter((l) => l.href)
        .map((l) => (
          <Link key={l.key} href={l.href!} className="nm-link" aria-label={l.name}>
            <path d={l.d} className="nm-hit" />
            <path d={l.d} className={`nm-live${l.flight ? " is-air" : ""}`} />
          </Link>
        ))}
      {borders.map((b) => {
        const [x, y] = project(b.lng, b.lat);
        return (
          <rect key={b.id} x={x - 4.5} y={y - 4.5} width={9} height={9} className={`nm-gate${b.status === "suspended" ? " is-closed" : ""}`}>
            <title>{`${b.kh} – ${b.other}${b.status === "suspended" ? " (suspended)" : ""}`}</title>
          </rect>
        );
      })}
      {dots.map(({ p, x, y }) => (
        <circle key={p.id} cx={x} cy={y} r={p.kind === "airport" ? 2.6 : p.gateway ? 4.6 : 3.4} className={`nm-dot${p.kind === "airport" ? " is-air" : ""}`} />
      ))}
      {labels.map((l) => (
        <text key={l.id} x={l.tx} y={l.ty} textAnchor={l.anchor} className={`nm-code${placeById.get(l.id)!.gateway ? " is-big" : ""}`}>
          {placeById.get(l.id)!.code}
        </text>
      ))}
    </svg>
  );
}
