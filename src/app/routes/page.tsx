import type { Metadata } from "next";
import { directedLegs, durationRange, isInternational, journeys, legModes, primaryMode } from "@/lib/graph";
import { placeById, regions, type RegionId } from "@/data/places";
import { fmtRange, modeMeta } from "@/lib/format";
import { RouteIndex, type IndexRow } from "@/components/RouteIndex";
import { Breadcrumbs, JsonLd } from "@/components/Boxes";
import { abs, fitTitle, pageMeta, webPageLd } from "@/lib/seo";
import { isLiveRoute, latestLiveWaveDate } from "@/data/rollout";

const TITLE = fitTitle("All routes in Cambodia, A to Z");
const DESC = "Every published bus, minivan, train, boat and flight route on khroutes, plus multi-leg trips and border crossings, searchable by place, code or mode.";
export const metadata: Metadata = pageMeta({ title: TITLE, description: DESC, path: "/routes" });

export default function RoutesIndex() {
  const rows: IndexRow[] = [
    ...directedLegs
      .filter((l) => isLiveRoute(l.slug))
      .map((l) => {
        const a = placeById.get(l.from)!;
        const b = placeById.get(l.to)!;
        return {
          slug: l.slug,
          fromCode: a.code,
          toCode: b.code,
          from: a.name,
          to: b.name,
          region: a.region,
          mode: primaryMode(l),
          modes: legModes(l).map((m) => modeMeta[m].label).join(", "),
          time: fmtRange(durationRange(l)),
          multi: false,
          border: isInternational(l.from, l.to),
        };
      }),
    ...journeys
      .filter((j) => isLiveRoute(j.slug))
      .map((j) => {
        const ls = j.paths[0].legs;
        const a = placeById.get(ls[0].from)!;
        const b = placeById.get(ls[ls.length - 1].to)!;
        return {
          slug: j.slug,
          fromCode: a.code,
          toCode: b.code,
          from: j.from.name,
          to: j.to.name,
          region: placeById.get(j.from.ids[0])!.region,
          mode: primaryMode(ls[0]),
          modes: `${ls.map((l) => modeMeta[primaryMode(l)].label).join(" + ")} · ${ls.length} legs`,
          time: fmtRange(j.paths[0].minutes),
          multi: true,
          border: isInternational(j.from.ids[0], j.to.ids[0]),
        };
      }),
  ].sort((x, y) => x.from.localeCompare(y.from) || x.to.localeCompare(y.to));

  const used = new Set(rows.map((r) => r.region));
  return (
    <>
      <JsonLd
        data={webPageLd({
          type: "CollectionPage",
          path: "/routes",
          name: TITLE,
          description: DESC,
          modified: latestLiveWaveDate(),
          extra: {
            mainEntity: {
              "@type": "ItemList",
              numberOfItems: rows.length,
              itemListElement: rows.map((r, i) => ({ "@type": "ListItem", position: i + 1, url: abs(`/routes/${r.slug}`), name: `${r.from} to ${r.to}` })),
            },
          },
        })}
      />
      <div className="page-top">
        <div className="wrap">
          <Breadcrumbs path="/routes" items={[{ name: "Routes" }]} />
          <header className="page-head">
            <h1>All routes, A to Z</h1>
            <p>
              {rows.filter((r) => !r.multi).length} direct routes and {rows.filter((r) => r.multi).length} multi-leg trips so far. Type a place, a three-letter code or a mode.
            </p>
          </header>
        </div>
      </div>
      <div className="wrap page">
        <RouteIndex rows={rows} regions={(Object.keys(regions) as RegionId[]).filter((r) => used.has(r)).map((r) => ({ id: r, name: regions[r].name }))} />
      </div>
    </>
  );
}
