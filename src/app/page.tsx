import Link from "next/link";
import { placeById, places, regions } from "@/data/places";
import { borders } from "@/data/borders";
import { priority } from "@/data/priority";
import { durationRange, journeyBySlug, legBySlug, primaryMode } from "@/lib/graph";
import { fmtRange, modeMeta } from "@/lib/format";
import { legAnswer } from "@/lib/answer";
import { RouteFinder } from "@/components/RouteFinder";
import { NetworkMap } from "@/components/NetworkMap";
import { Photo } from "@/components/Cards";
import { BookLink } from "@/components/Book";
import { ModeIcon } from "@/components/ModeIcon";
import { JsonLd } from "@/components/Boxes";
import { hubHref, isLiveHub, liveRouteSlugs, routeHref } from "@/data/rollout";
import { SITE } from "@/lib/links";

function AxisCard({ slugs, label }: { slugs: [string, string]; label: string }) {
  const slug = slugs.find((s) => routeHref(s)) ?? slugs[0];
  const href = routeHref(slug);
  const d = legBySlug.get(slug);
  const j = journeyBySlug.get(slug);
  const from = d ? placeById.get(d.from)! : placeById.get(j!.paths[0].legs[0].from)!;
  const to = d ? placeById.get(d.to)! : placeById.get(j!.paths[0].legs[j!.paths[0].legs.length - 1].to)!;
  const m = d ? primaryMode(d) : primaryMode(j!.paths[0].legs[0]);
  const time = d ? fmtRange(durationRange(d)) : fmtRange(j!.paths[0].minutes);
  const answer = d ? legAnswer(d) : `${j!.paths[0].legs.map((l) => modeMeta[primaryMode(l)].label).join(" + ")}, ${time}.`;
  const firstLeg = d ?? j!.paths[0].legs[0];
  return (
    <li className="axis">
      <p className="axis-codes">
        {from.code} → {to.code}
      </p>
      <h3 className="axis-title">{href ? <Link href={href}>{label}</Link> : label}</h3>
      <p className="axis-answer">
        <span className={`axis-mode m-${m}`}>
          <ModeIcon mode={m} size={18} />
        </span>
        {answer}
      </p>
      <p className="axis-time num">{time}</p>
      <div className="axis-acts">
        {href && (
          <Link href={href} className="textlink">
            The full answer →
          </Link>
        )}
        <BookLink from={firstLeg.from} to={firstLeg.to} src={`home-axis-${slug}`} />
      </div>
    </li>
  );
}

export default function Home() {
  const hubs = places.filter((p) => isLiveHub(p.id));
  const live = liveRouteSlugs().length;
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "WebSite", name: SITE.name, url: SITE.url, description: SITE.tagline }} />
      <section className="hero">
        <div className="wrap hero-grid">
          <div className="hero-text">
            <h1 className="hero-title">
              Where <span className="to">to</span> in Cambodia?
            </h1>
            <p className="hero-sub">Pick two places. You get the answer first: how you go, how long it takes, how often it runs. Then a button to book it on 12Go.</p>
            <RouteFinder />
            <p className="hero-note">
              {live} routes published so far, from the Siem Reap – Phnom Penh – coast triangle to the land borders with Vietnam and Laos.
            </p>
          </div>
          <div className="hero-photo">
            <Photo k="angkor-wat" priority sizes="(max-width: 900px) 100vw, 40vw" />
          </div>
        </div>
      </section>

      <section className="wrap block">
        <div className="block-head">
          <h2>The routes everyone takes</h2>
          <Link href="/routes" className="textlink">
            Every route, A to Z →
          </Link>
        </div>
        <ul className="axes">
          {priority.map((ax) => (
            <AxisCard key={ax.label} slugs={ax.slugs} label={ax.label} />
          ))}
        </ul>
      </section>

      <section className="mapblock" aria-labelledby="map-h">
        <div className="wrap mapblock-grid">
          <div className="mapblock-text">
            <h2 id="map-h">The triangle, and the ways out</h2>
            <p>Siem Reap, Phnom Penh and the south coast hold most trips. From there, open land borders lead to Vietnam and Laos; the crossings to Thailand are suspended, so Bangkok is a flight.</p>
            <ul className="legend">
              <li>
                <i className="lg-live" aria-hidden /> Published route: click it
              </li>
              <li>
                <i className="lg-line" aria-hidden /> Route coming in a later wave
              </li>
              <li>
                <i className="lg-gate" aria-hidden /> Land border, open
              </li>
              <li>
                <i className="lg-gate is-closed" aria-hidden /> Land border, suspended
              </li>
            </ul>
            <Link href="/borders" className="textlink on-dark">
              The six land borders →
            </Link>
          </div>
          <div className="mapblock-map">
            <NetworkMap />
          </div>
        </div>
      </section>

      <section className="wrap block">
        <div className="block-head">
          <h2>Places</h2>
          <Link href="/destinations" className="textlink">
            All places →
          </Link>
        </div>
        <ul className="places">
          {hubs.map((p) => (
            <li key={p.id} className="place">
              <Link href={hubHref(p.id)!}>
                <Photo k={p.image} size={800} sizes="(max-width: 700px) 100vw, 25vw" />
                <span className="place-name">{p.name}</span>
                {p.km && (
                  <span className="km" lang="km">
                    {p.km}
                  </span>
                )}
                <span className="place-region">{regions[p.region].name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap block">
        <div className="block-head">
          <h2>Across the land borders</h2>
          <Link href="/borders" className="textlink">
            Borders →
          </Link>
        </div>
        <ul className="gates">
          {borders.map((b) => (
            <li key={b.id} className={`gate${b.status === "suspended" ? " is-closed" : ""}`}>
              <span className="gate-pair">
                {b.kh} <span aria-hidden>↔</span> {b.other}
              </span>
              <span className="gate-to">To {b.toward}</span>
              <span className="gate-status">{b.status === "open" ? "Open" : "Suspended"}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap block how">
        <h2>How khroutes works</h2>
        <ol className="how-list">
          <li>
            <b>The answer first.</b> Mode, typical time and how often it runs, before anything else.
          </li>
          <li>
            <b>Only sourced numbers.</b> Every time comes from an operator, a timetable or a dated route guide. No fare is printed: fares are live on 12Go.
          </li>
          <li>
            <b>One booking partner.</b> The saffron button opens 12Go in a new tab. We may earn a commission.
          </li>
        </ol>
        <Link href="/about" className="textlink">
          More on how it works →
        </Link>
      </section>
    </>
  );
}

