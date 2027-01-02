import type { Metadata } from "next";
import Link from "next/link";
import { places, regions, countryName, type RegionId } from "@/data/places";
import { legsFrom } from "@/lib/graph";
import { hubHref, latestLiveWaveDate } from "@/data/rollout";
import { abs, fitTitle, pageMeta, webPageLd } from "@/lib/seo";
import { Photo } from "@/components/Cards";
import { Breadcrumbs, JsonLd } from "@/components/Boxes";

const TITLE = fitTitle("Places: towns, islands, airports and borders");
const DESC = "Every place on khroutes by region: Phnom Penh and the Mekong, Siem Reap and Angkor, the south coast and islands, the northeast, and across the borders.";
export const metadata: Metadata = pageMeta({ title: TITLE, description: DESC, path: "/destinations" });

export default function Destinations() {
  const live = places.filter((p) => hubHref(p.id));
  return (
    <>
      <JsonLd
        data={webPageLd({
          type: "CollectionPage",
          path: "/destinations",
          name: TITLE,
          description: DESC,
          modified: latestLiveWaveDate(),
          extra: {
            mainEntity: {
              "@type": "ItemList",
              numberOfItems: live.length,
              itemListElement: live.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: abs(hubHref(p.id)!), name: p.name })),
            },
          },
        })}
      />
      <div className="page-top">
        <div className="wrap">
          <Breadcrumbs path="/destinations" items={[{ name: "Destinations" }]} />
          <header className="page-head">
            <h1>Destinations</h1>
            <p>Towns, islands, airports and the cities across the borders, by region. Each place lists every route in and out.</p>
          </header>
        </div>
      </div>
      <div className="wrap page">
        <ul className="places hub-links" aria-label="Destination guides">
          {places.map(place => {
            const href = hubHref(place.id);
            return href && (
              <li className="place" key={place.id}>
                <Link href={href}>
                  <span className="place-img"><Photo k={place.image} size={800} sizes="(max-width: 700px) 65vw, 24vw" decorative /></span>
                  <span className="place-body"><span className="place-name">{place.short ?? place.name}</span></span>
                </Link>
              </li>
            );
          })}
        </ul>
        <p className="dest-around">
          First trip? Read <Link href="/is-cambodia-safe">is Cambodia safe for tourists</Link> before you book, and <Link href="/is-cambodia-expensive">is Cambodia expensive</Link> to plan the budget. Short on time? <Link href="/how-many-days-in-cambodia">How many days in Cambodia</Link> shows what fits in a week or two, and the <Link href="/angkor-wat-ticket-price">Angkor Wat ticket price</Link> page covers the temple pass. Torn between the islands? See <Link href="/koh-rong-or-koh-rong-samloem">Koh Rong or Koh Rong Samloem</Link>. Adding a stop inland? <Link href="/is-battambang-worth-visiting">Is Battambang worth visiting?</Link>
        </p>
        {(Object.keys(regions) as RegionId[]).map((r) => (
          <section key={r} id={r} className="region">
            <div className="region-head">
              <h2>{regions[r].name}</h2>
              <p>{regions[r].blurb}</p>
            </div>
            <ul className="dlist">
              {places
                .filter((p) => p.region === r)
                .map((p) => {
                  const href = hubHref(p.id);
                  const body = (
                    <>
                      <span className="dl-code">{p.code}</span>
                      <span className="dl-name">
                        {p.name}
                        {p.km && (
                          <span className="km" lang="km">
                            {p.km}
                          </span>
                        )}
                      </span>
                      <span className="dl-meta">
                        {p.country !== "KH" ? `${countryName[p.country]} · ` : ""}
                        {legsFrom(p.id).length} routes
                      </span>
                    </>
                  );
                  return <li key={p.id}>{href ? <Link href={href}>{body}</Link> : <div className="is-static">{body}</div>}</li>;
                })}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}
