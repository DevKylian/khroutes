import type { Metadata } from "next";
import Link from "next/link";
import { places, regions, countryName, type RegionId } from "@/data/places";
import { legsFrom } from "@/lib/graph";
import { hubHref } from "@/data/rollout";
import { Photo } from "@/components/Cards";
import { Breadcrumbs } from "@/components/Boxes";

export const metadata: Metadata = {
  title: "Places: towns, islands, airports and borders",
  description: "Every place on khroutes, by region: Phnom Penh and the Mekong, Siem Reap and Angkor, the northwest, the south coast and islands, the northeast, and across the borders.",
  alternates: { canonical: "/destinations" },
};

export default function Destinations() {
  return (
    <>
      <div className="page-top">
        <div className="wrap">
          <Breadcrumbs items={[{ name: "Destinations" }]} />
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
