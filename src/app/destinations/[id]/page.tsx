import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { countryName, placeById, regions } from "@/data/places";
import { legsFrom, legsTo, primaryMode } from "@/lib/graph";
import { liveHubIds, isLiveHub } from "@/data/rollout";
import { Photo, RouteList } from "@/components/Cards";
import { RouteMap } from "@/components/RouteMap";
import { BeforeYouGo, Breadcrumbs, JsonLd, ThailandLinks } from "@/components/Boxes";
import { SITE, TV } from "@/lib/links";

export const dynamicParams = false;
export function generateStaticParams() {
  return liveHubIds().map((id) => ({ id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const p = placeById.get(id);
  if (!p) return {};
  const n = legsFrom(id).length;
  const title = `${p.name}: getting there and away (${n} routes)`;
  const description = `${p.blurb} Every route in and out of ${p.short ?? p.name}, with typical times and live departures on 12Go.`;
  return { title, description, alternates: { canonical: `/destinations/${id}` }, openGraph: { title, description, url: `/destinations/${id}`, images: [`/img/${p.image}-1600.webp`] } };
}

export default async function Destination({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const p = placeById.get(id);
  if (!p || !isLiveHub(id)) notFound();
  const out = legsFrom(id).sort((a, b) => a.cost - b.cost);
  const inn = legsTo(id).sort((a, b) => a.cost - b.cost);
  const neighbours = [...new Set(out.map((l) => l.to))];
  const name = p.short ?? p.name;

  return (
    <article className="dest">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Place",
          name: p.name,
          ...(p.km ? { alternateName: p.km } : {}),
          description: p.blurb,
          geo: { "@type": "GeoCoordinates", latitude: p.lat, longitude: p.lng },
          address: { "@type": "PostalAddress", addressCountry: p.country },
          url: `${SITE.url}/destinations/${p.id}`,
        }}
      />
      <div className="dest-hero">
        <div className="dest-photo">
          <Photo k={p.image} priority sizes="100vw" />
        </div>
        <div className="wrap dest-hero-inner">
          <header className="dest-head">
            <Breadcrumbs items={[{ name: "Places", href: "/destinations" }, { name: regions[p.region].name, href: p.region === "borders" ? "/borders" : `/destinations#${p.region}` }, { name: p.name }]} />
            <p className="r-codes">
              {p.code}
              {p.country !== "KH" ? ` · ${countryName[p.country]}` : ""}
            </p>
            <h1 className="r-title">{p.name}</h1>
            {p.km && (
              <p className="r-km" lang="km">
                {p.km}
              </p>
            )}
            <p className="dest-blurb">{p.blurb}</p>
            <ul className="dest-facts">
              <li>
                <b>{out.length}</b> routes out
              </li>
              <li>
                <b>{inn.length}</b> routes in
              </li>
              <li>{regions[p.region].name}</li>
            </ul>
          </header>
        </div>
      </div>
      <div className="wrap">
        {p.around && <p className="dest-around">{p.around}</p>}
        <div className="dest-grid">
          <div className="dest-main">
            <section>
              <h2>Leaving {name}</h2>
              <RouteList legs={out} src={`dest-${p.id}-out`} />
            </section>
            <section>
              <h2>Getting to {name}</h2>
              <RouteList legs={inn} src={`dest-${p.id}-in`} />
            </section>
          </div>
          <aside className="dest-side">
            <figure className="mapcard">
              <RouteMap
                hub={p.id}
                highlight={out.map((l) => ({ from: l.from, to: l.to, mode: primaryMode(l) }))}
                focus={neighbours}
                label={`Map: routes from ${p.name}`}
                ratio={0.9}
              />
              <figcaption>
                <span>{p.code}</span>
                <span>{out.length} routes out</span>
              </figcaption>
            </figure>
            {p.country === "TH" && (
              <ThailandLinks
                links={[
                  { href: TV.bangkok, text: "Bangkok: the city guide" },
                  { href: TV.pattaya, text: "Pattaya" },
                  { href: TV.bangkokToKohChang, text: "Bangkok to Koh Chang" },
                ]}
              />
            )}
            <BeforeYouGo place={p} />
          </aside>
        </div>
      </div>
    </article>
  );
}

