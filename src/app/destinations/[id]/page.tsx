import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { countryName, placeById, regions, type Place } from "@/data/places";
import { legModes, legsFrom, legsTo, primaryMode } from "@/lib/graph";
import { modeMeta, joinWords } from "@/lib/format";
import { abs, fitDescription, fitTitle, pageMeta, webPageLd } from "@/lib/seo";
import { photos } from "@/data/images";
import { hubUpdatedDate, hubWaveDate, liveHubIds, isLiveHub } from "@/data/rollout";
import { Photo, RouteList } from "@/components/Cards";
import { RouteMap } from "@/components/RouteMap";
import { BeforeYouGo, Breadcrumbs, Byline, JsonLd, ThailandLinks } from "@/components/Boxes";
import { TV } from "@/lib/links";

export const dynamicParams = false;
export function generateStaticParams() {
  return liveHubIds().map((id) => ({ id }));
}

function seo(p: Place) {
  const name = p.short ?? p.name;
  const out = legsFrom(p.id);
  const modes = [...new Set(out.flatMap(legModes))].map((m) => (m === "transfer" ? "taxi" : modeMeta[m].noun));
  return {
    title: fitTitle(`${p.name}: getting there and away (${out.length} routes)`, `${name}: getting there and away (${out.length} routes)`, `${name}: getting there and away`),
    description: fitDescription(`Getting to and from ${name}: ${out.length} routes by ${joinWords(modes, "and")}, with typical times and live departures on 12Go.`, p.blurb, "Each route links to its own page."),
  };
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const p = placeById.get(id);
  if (!p) return {};
  const { title, description } = seo(p);
  return pageMeta({ title, description, path: `/destinations/${id}`, image: { url: `/img/${p.image}-1600.webp`, width: photos[p.image].w, height: photos[p.image].h, alt: photos[p.image].alt } });
}

export default async function Destination({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const p = placeById.get(id);
  if (!p || !isLiveHub(id)) notFound();
  const out = legsFrom(id).sort((a, b) => a.cost - b.cost);
  const inn = legsTo(id).sort((a, b) => a.cost - b.cost);
  const neighbours = [...new Set(out.map((l) => l.to))];
  const name = p.short ?? p.name;
  const path = `/destinations/${p.id}`;
  const meta = seo(p);

  return (
    <article className="dest">
      <JsonLd
        data={webPageLd({
          path,
          name: meta.title,
          description: meta.description,
          published: hubWaveDate(p.id),
          modified: hubUpdatedDate(p.id),
          authored: true,
          extra: {
            primaryImageOfPage: { "@type": "ImageObject", url: abs(`/img/${p.image}-1600.webp`), width: photos[p.image].w, height: photos[p.image].h },
            about: {
              "@type": "Place",
              "@id": `${abs(path)}#place`,
              name: p.name,
              ...(p.km ? { alternateName: p.km } : {}),
              description: p.blurb,
              geo: { "@type": "GeoCoordinates", latitude: p.lat, longitude: p.lng },
              address: { "@type": "PostalAddress", addressCountry: p.country },
            },
          },
        })}
      />
      <div className="dest-hero">
        <div className="dest-photo">
          <Photo k={p.image} priority sizes="100vw" />
        </div>
        <div className="wrap dest-hero-inner">
          <header className="dest-head">
            <Breadcrumbs path={path} items={[{ name: "Places", href: "/destinations" }, { name: regions[p.region].name, href: p.region === "borders" ? "/borders" : `/destinations#${p.region}` }, { name: p.name }]} />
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
            <Byline className="r-updated" updated={hubUpdatedDate(p.id)} />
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

