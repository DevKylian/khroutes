import Link from "next/link";
import { EVISA_URL, type Border } from "@/data/borders";
import { countryName, type Place } from "@/data/places";
import { partnerHref, partners, flightPairs, type PartnerId } from "@/data/partners";
import { sourceList } from "@/data/sources";
import { SITE } from "@/lib/links";
import { abs, fmtDate } from "@/lib/seo";

/** "Border crossing" box on every international route: both posts, where you change, hours only if sourced, e-visa link. */
export function BorderBox({ border, flight = false }: { border: Border; flight?: boolean }) {
  const closed = border.status === "suspended";
  return (
    <section className={`borderbox${closed ? " is-closed" : ""}`} aria-labelledby={`bx-${border.id}`}>
      <h2 id={`bx-${border.id}`} className="bx-h">
        {closed ? "Border crossing: suspended" : "Border crossing"}
      </h2>
      <p className="bx-posts">
        <span>
          <small>Cambodia</small>
          {border.kh}
        </span>
        <span className="bx-arrow" aria-hidden>
          ↔
        </span>
        <span>
          <small>{countryName[border.country]}</small>
          {border.other}
        </span>
      </p>
      <p>{border.status_note}</p>
      {flight && closed ? <p>That is why this route is a flight.</p> : <p>{border.how}</p>}
      {border.hours && (
        <p>
          <b>Opening hours.</b> {border.hours}
        </p>
      )}
      <p className="bx-visa">
        Entry rules and e-visa: <a href={EVISA_URL}>evisa.gov.kh</a>, the official Cambodian e-visa site. Check before you go: rules change.
      </p>
    </section>
  );
}

/** Before you go: the secondary partners, only on destination pages and /about. */
export function BeforeYouGo({ place }: { place: Place }) {
  const city = place.short ?? place.name;
  const keyword = place.country === "KH" ? city : `${city} ${countryName[place.country]}`;
  const flights = flightPairs[place.id] ?? [];
  const items: { id: PartnerId; q?: string; text: string }[] = [
    { id: "trip-hotels", q: keyword, text: `Hotels in ${city}` },
    ...flights.map(([a, b]) => ({ id: "trip-flights" as PartnerId, q: `${a}-${b}`, text: `Flights ${a} → ${b}` })),
    { id: "getyourguide", q: city, text: `Tours and tickets around ${city}` },
    { id: "holafly", text: "Cambodia eSIM, data from landing" },
    { id: "safetywing", text: "Travel medical insurance" },
    { id: "revolut", text: "A card for spending abroad" },
  ];
  return (
    <aside className="byg" aria-labelledby="byg-h">
      <h2 id="byg-h">Before you go</h2>
      <ul>
        {items.map((it, i) => (
          <li key={i}>
            <a href={partnerHref(it.id, it.q)} rel="sponsored nofollow noopener noreferrer" target="_blank">
              <span>{it.text}</span>
              <small>{partners[it.id].name} ↗</small>
            </a>
          </li>
        ))}
      </ul>
      <p className="byg-note">We may earn a commission if you buy through these links, at no extra cost to you.</p>
    </aside>
  );
}

/** Sources line at the bottom of route and border pages. */
export function SourcesNote({ keys }: { keys: string[] }) {
  const list = sourceList(keys);
  if (!list.length) return null;
  return (
    <section className="srcnote" id="sources">
      <h2>Sources</h2>
      <p>
        {list.map((s, i) => (
          <span key={s.key}>
            {i > 0 && " · "}
            <a href={s.url} rel="nofollow noopener" target="_blank">
              {s.name}
            </a>
            {s.updated ? ` (updated ${s.updated})` : ""}
          </span>
        ))}
        . Times are typical ranges, not timetables.
      </p>
    </section>
  );
}

/** "By Kylian Dev · Updated 15 Dec 2026 · Sources": the author and date of a content page. */
export function Byline({ updated, sources = false, className = "byline" }: { updated: string; sources?: boolean; className?: string }) {
  return (
    <p className={className}>
      By <Link href="/authors">{SITE.author}</Link> · Updated <time dateTime={updated}>{fmtDate(updated)}</time>
      {sources && (
        <>
          {" · "}
          <a href="#sources">Sources</a>
        </>
      )}
    </p>
  );
}

/** Breadcrumbs + BreadcrumbList JSON-LD. */
export function Breadcrumbs({ items, path }: { items: { name: string; href?: string }[]; /** this page's path, for the JSON-LD @id */ path: string }) {
  return (
    <>
      <nav aria-label="Breadcrumb">
        <ol className="crumbs">
          <li>
            <Link href="/">Home</Link>
          </li>
          {items.map((i) => (
            <li key={i.name}>{i.href ? <Link href={i.href}>{i.name}</Link> : <span aria-current="page">{i.name}</span>}</li>
          ))}
        </ol>
      </nav>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "@id": `${abs(path)}#breadcrumb`,
          itemListElement: [{ name: "Home", href: "/" }, ...items].map((i, n) => ({
            "@type": "ListItem",
            position: n + 1,
            name: i.name,
            ...(i.href ? { item: `${SITE.url}${i.href === "/" ? "" : i.href}` } : {}),
          })),
        }}
      />
    </>
  );
}

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

/** ThailandVoyager (same owner): plain links, only on pages that touch Thailand. Every URL in TV answered 200. */
export function ThailandLinks({ links }: { links: { href: string; text: string }[] }) {
  return (
    <aside className="tvlinks" aria-label="Thailand">
      <h2>On the Thai side</h2>
      <ul>
        {links.map((l) => (
          <li key={l.href}>
            <a href={l.href}>{l.text}</a>
          </li>
        ))}
      </ul>
      <p>Guides from ThailandVoyager, our sister site for Thailand.</p>
    </aside>
  );
}
