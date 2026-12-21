import { places, placeById } from "@/data/places";
import { legs, type Mode } from "@/data/legs";
import { borders } from "@/data/borders";
import { landPath, khPath, borderPath, lakePath, riverPath, riverMinorPath } from "@/data/kh-map";
import { primaryMode } from "@/lib/graph";
import { project } from "@/lib/mapProjection";
import { curve, placeLabels } from "@/lib/mapLabels";

/**
 * A zoomed map for one route or one destination, on the light card: the pre-projected
 * geography framed on the places involved. The route is drawn in its mode's colour,
 * the rest of the network faint. Sizes are in screen pixels for a map about `width` px wide.
 */
type Hl = { from: string; to: string; mode: Mode };

export function RouteMap({ highlight, focus, hub, width = 420, ratio = 0.78, label }: { highlight: Hl[]; focus?: string[]; hub?: string; width?: number; ratio?: number; label: string }) {
  const ids = [...new Set([...highlight.flatMap((h) => [h.from, h.to]), ...(focus ?? []), ...(hub ? [hub] : [])])];
  const pts = ids.map((id) => {
    const p = placeById.get(id)!;
    return project(p.lng, p.lat);
  });
  const xs = pts.map((p) => p[0]);
  const ys = pts.map((p) => p[1]);
  let w = Math.max(Math.max(...xs) - Math.min(...xs), 1);
  let h = Math.max(Math.max(...ys) - Math.min(...ys), 1);
  w = Math.max(w * 1.45 + 90, 150);
  h = Math.max(h * 1.45 + 70, 150 * ratio);
  if (w * ratio > h) h = w * ratio;
  else w = h / ratio;
  const cx = (Math.max(...xs) + Math.min(...xs)) / 2;
  const cy = (Math.max(...ys) + Math.min(...ys)) / 2;
  const x0 = cx - w / 2;
  const y0 = cy - h / 2;
  const u = w / width; // user units per screen pixel

  const inView = (x: number, y: number, m = 0) => x > x0 - m && x < x0 + w + m && y > y0 - m && y < y0 + h + m;
  const on = new Set(highlight.map((l) => [l.from, l.to].sort().join("|")));
  const net = legs
    .filter((l) => !on.has([l.a, l.b].sort().join("|")))
    .map((l) => {
      const a = placeById.get(l.a)!;
      const b = placeById.get(l.b)!;
      const pa = project(a.lng, a.lat);
      const pb = project(b.lng, b.lat);
      const m = primaryMode({ options: l.options });
      return { key: `${l.a}-${l.b}`, d: curve(pa, pb, m === "flight"), vis: inView(...pa, 40) || inView(...pb, 40) };
    })
    .filter((e) => e.vis);
  const others = places.filter((p) => !ids.includes(p.id) && inView(...project(p.lng, p.lat), -6 * u));
  const gates = borders.filter((b) => inView(...project(b.lng, b.lat), -6 * u));
  const emph = hub ?? highlight[highlight.length - 1]?.to;

  const fs = 13.5 * u;
  const minor = others.map((p) => ({ p, xy: project(p.lng, p.lat) }));
  const labels = placeLabels(
    [...ids
      .map((id, i) => ({ id, p: placeById.get(id)!, x: pts[i][0], y: pts[i][1] }))
      .sort((a, b) => (a.id === emph ? -1 : b.id === emph ? 1 : a.y - b.y))
      .map(({ id, p, x, y }) => {
        const name = p.short ?? p.name;
        return { id, x, y, w: (p.code.length + 1) * 8.4 * u + name.length * 7.2 * u, h: 18 * u, prefer: (x > cx + w * 0.15 ? "end" : "start") as "start" | "end" };
      }),
      ...minor.map(({ p, xy }) => ({ id: p.id, x: xy[0], y: xy[1], w: p.code.length * 7 * u, h: 14 * u, prefer: "start" as const, optional: true })),
    ],
    [...ids.map((_, i) => ({ x: pts[i][0], y: pts[i][1], r: 8 * u })), ...minor.map(({ xy }) => ({ x: xy[0], y: xy[1], r: 4 * u }))],
    11 * u,
    { x0: x0 + 4 * u, x1: x0 + w - 4 * u, y0: y0 + 4 * u, y1: y0 + h - 4 * u },
  );

  return (
    <svg viewBox={`${x0.toFixed(1)} ${y0.toFixed(1)} ${w.toFixed(1)} ${h.toFixed(1)}`} className="rmap" role="img" aria-label={label}>
      <rect x={x0} y={y0} width={w} height={h} className="rm-sea" />
      <path d={landPath} className="rm-land" />
      <path d={khPath} className="rm-kh" />
      <path d={lakePath} className="rm-lake" />
      <path d={riverMinorPath} className="rm-river-minor" style={{ strokeWidth: 0.8 * u }} />
      <path d={riverPath} className="rm-river" style={{ strokeWidth: 1.6 * u }} />
      <path d={borderPath} className="rm-border" style={{ strokeWidth: 1 * u, strokeDasharray: `${3 * u} ${3 * u}` }} />
      {net.map((e) => (
        <path key={e.key} d={e.d} className="rm-net" style={{ strokeWidth: 1.2 * u }} />
      ))}
      {highlight.map((l, i) => {
        const a = placeById.get(l.from)!;
        const b = placeById.get(l.to)!;
        const d = curve(project(a.lng, a.lat), project(b.lng, b.lat), l.mode === "flight");
        return <path key={i} d={d} className={`rm-line m-${l.mode}`} style={{ strokeWidth: 3.2 * u, strokeDasharray: l.mode === "flight" ? `${7 * u} ${5 * u}` : undefined }} />;
      })}
      {gates.map((g) => {
        const [x, y] = project(g.lng, g.lat);
        return <rect key={g.id} x={x - 3.5 * u} y={y - 3.5 * u} width={7 * u} height={7 * u} className={`rm-gate${g.status === "suspended" ? " is-closed" : ""}`} style={{ strokeWidth: 1.2 * u }} />;
      })}
      {minor.map(({ p, xy }) => {
        const l = labels.find((q) => q.id === p.id);
        return (
          <g key={p.id} className="rm-other">
            <circle cx={xy[0]} cy={xy[1]} r={2.6 * u} />
            {l && (
              <text x={l.tx - 5 * u * (l.anchor === "start" ? 1 : -1)} y={l.ty} textAnchor={l.anchor} style={{ fontSize: 10.5 * u }}>
                {p.code}
              </text>
            )}
          </g>
        );
      })}
      {labels.filter((l) => ids.includes(l.id)).map((l) => {
        const p = placeById.get(l.id)!;
        return (
          <g key={l.id} className={`rm-pt${l.id === emph ? " is-end" : ""}`}>
            <circle cx={l.x} cy={l.y} r={(l.id === emph ? 6.5 : 5) * u} style={{ strokeWidth: 2 * u }} />
            <text x={l.tx} y={l.ty} textAnchor={l.anchor} style={{ fontSize: fs, strokeWidth: 3.5 * u }} className="rm-halo-text">
              <tspan className="rm-code">{p.code}</tspan> {p.short ?? p.name}
            </text>
            <text x={l.tx} y={l.ty} textAnchor={l.anchor} style={{ fontSize: fs }}>
              <tspan className="rm-code">{p.code}</tspan> {p.short ?? p.name}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
