import type { Metadata } from "next";
import Link from "next/link";
import { borders, EVISA_URL } from "@/data/borders";
import { countryName } from "@/data/places";
import { directedLegs, journeys } from "@/lib/graph";
import { latestLiveWaveDate, routeHref } from "@/data/rollout";
import { fitTitle, pageMeta, webPageLd } from "@/lib/seo";
import { sourceList } from "@/data/sources";
import { Breadcrumbs, Byline, JsonLd, SourcesNote, ThailandLinks } from "@/components/Boxes";
import { RouteList } from "@/components/Cards";
import { TV } from "@/lib/links";

const TITLE = fitTitle("Cambodia's land borders: Vietnam, Laos and Thailand");
const DESC = "The six land crossings out of Cambodia: four open to Vietnam and Laos, the two to Thailand suspended. Where you change bus, and the routes through each.";
export const metadata: Metadata = pageMeta({ title: TITLE, description: DESC, path: "/borders" });

export default function Borders() {
  return (
    <>
      <JsonLd
        data={webPageLd({
          path: "/borders",
          name: TITLE,
          description: DESC,
          modified: latestLiveWaveDate(),
          authored: true,
          extra: { citation: sourceList(borders.flatMap((b) => b.sources)).map((s) => ({ "@type": "CreativeWork", name: s.name, url: s.url })) },
        })}
      />
      <div className="page-top">
        <div className="wrap">
          <Breadcrumbs path="/borders" items={[{ name: "Borders" }]} />
          <header className="page-head">
            <h1>Land borders</h1>
            <p>
              Six crossings carry nearly every overland trip in and out of Cambodia. Four are open, to Vietnam and Laos. The two to Thailand are suspended. Entry rules and the e-visa: <a href={EVISA_URL}>evisa.gov.kh</a>. Check before you go. Planning the rest of the trip? <Link href="/is-cambodia-safe">Is Cambodia safe for tourists?</Link> Budgeting? See <Link href="/is-cambodia-expensive">is Cambodia expensive or cheap</Link>. Sizing the trip? <Link href="/how-many-days-in-cambodia">How many days in Cambodia</Link>? Temples: <Link href="/angkor-wat-ticket-price">Angkor Wat ticket price</Link>. Beaches: <Link href="/koh-rong-or-koh-rong-samloem">Koh Rong or Koh Rong Samloem</Link>. Inland: <Link href="/is-battambang-worth-visiting">is Battambang worth visiting</Link>.
            </p>
            <Byline updated={latestLiveWaveDate()} sources />
            </header>
        </div>
      </div>
      <div className="wrap page">
        <div className="borders">
          {borders.map((b) => {
            const legs = directedLegs.filter((l) => l.border === b.id && routeHref(l.slug));
            const later = directedLegs.filter((l) => l.border === b.id && !routeHref(l.slug)).length;
            const js = journeys.filter((j) => routeHref(j.slug) && j.paths[0].legs.some((l) => l.border === b.id));
            return (
              <section key={b.id} id={b.id} className={`bcard${b.status === "suspended" ? " is-closed" : ""}`}>
                <div className="bcard-head">
                  <p className="r-codes">
                    {b.gate} · to {countryName[b.country]}
                  </p>
                  <h2>
                    {b.kh} <span className="to">to</span> {b.other}
                  </h2>
                  <p className={`bstatus${b.status === "suspended" ? " is-closed" : ""}`}>{b.status === "open" ? "Open" : "Suspended"}</p>
                </div>
                <p>{b.status_note}</p>
                <p>{b.how}</p>
                {b.hours && (
                  <p>
                    <b>Opening hours.</b> {b.hours}
                  </p>
                )}
                {legs.length > 0 && (
                  <>
                    <h3>Routes through {b.kh}</h3>
                    <RouteList legs={legs} src={`borders-${b.id}`} />
                  </>
                )}
                {later > 0 && b.status === "open" && (
                  <p className="muted">
                    {legs.length ? "More routes" : `${later} route${later > 1 ? "s" : ""}`} through {b.kh} will be published in a later wave.
                  </p>
                )}
                {js.length > 0 && (
                  <p className="bjourneys">
                    Also through here:{" "}
                    {js.map((j, i) => (
                      <span key={j.slug}>
                        {i > 0 && ", "}
                        <Link href={routeHref(j.slug)!}>
                          {j.from.name} to {j.to.name}
                        </Link>
                      </span>
                    ))}
                  </p>
                )}
                {b.id === "poipet" && <ThailandLinks links={[{ href: TV.bangkok, text: "Bangkok: the city guide" }, { href: TV.pattaya, text: "Pattaya" }]} />}
                {b.id === "cham-yeam" && (
                  <ThailandLinks
                    links={[
                      { href: TV.kohChang, text: "Koh Chang" },
                      { href: TV.kohKood, text: "Koh Kood" },
                      { href: TV.kohMak, text: "Koh Mak" },
                      { href: TV.bangkokToKohChang, text: "Bangkok to Koh Chang" },
                    ]}
                  />
                )}
              </section>
            );
          })}
        </div>
        <SourcesNote keys={borders.flatMap((b) => b.sources)} />
      </div>
    </>
  );
}
