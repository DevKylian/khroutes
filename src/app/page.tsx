import Link from "next/link";
import { placeById, places, regions } from "@/data/places";
import { borders } from "@/data/borders";
import { priority } from "@/data/priority";
import { durationRange, journeyBySlug, legBySlug, legsFrom, primaryMode } from "@/lib/graph";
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
import { sources } from "@/data/sources";
import type { ImageKey } from "@/data/images";

// The hero already shows Angkor Wat: cards that end in Siem Reap get another Angkor photo.
const alt: Partial<Record<ImageKey, ImageKey[]>> = { "angkor-wat": ["angkor-sunrise", "angkor-gate", "angkor-aerial"] };
const pickImage = (used: Set<ImageKey>, k: ImageKey) => {
  const pick = [k, ...(alt[k] ?? [])].find((x) => !used.has(x)) ?? k;
  used.add(pick);
  return pick;
};

function AxisCard({ slugs, label, featured, image }: { slugs: [string, string]; label: string; featured?: boolean; image?: ImageKey }) {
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
    <li className={`axis mode-${m}${featured ? " is-featured" : ""}`}>
      <div className="axis-media">
        <Photo k={image ?? to.image} size={featured ? 1600 : 800} sizes={featured ? "(max-width: 900px) 100vw, 55vw" : "(max-width: 640px) 100vw, (max-width: 1100px) 50vw, 33vw"} decorative />
        <span className="axis-badge">
          <ModeIcon mode={m} size={15} />
          {modeMeta[m].label}
        </span>
      </div>
      <div className="axis-body">
        <div className="axis-top">
          <span className="axis-codes">
            {from.code} → {to.code}
          </span>
          <span className="axis-time num">{time}</span>
        </div>
        <h3 className="axis-title">{href ? <Link href={href}>{label}</Link> : label}</h3>
        <p className="axis-answer">{answer}</p>
        <div className="axis-acts">
          {href && (
            <Link href={href} className="axis-more" tabIndex={-1} aria-hidden>
              Full answer →
            </Link>
          )}
          <BookLink from={firstLeg.from} to={firstLeg.to} src={`home-axis-${slug}`} />
        </div>
      </div>
    </li>
  );
}

const axisTo = (slugs: [string, string]) => {
  const slug = slugs.find((s) => routeHref(s)) ?? slugs[0];
  const d = legBySlug.get(slug);
  const j = journeyBySlug.get(slug);
  return d ? placeById.get(d.to)! : placeById.get(j!.paths[0].legs[j!.paths[0].legs.length - 1].to)!;
};

export default function Home() {
  const usedImages = new Set<ImageKey>(["angkor-wat"]);
  const hubs = places.filter((p) => isLiveHub(p.id));
  const live = liveRouteSlugs().length;
  const popular = priority
    .map((ax) => {
      const slug = ax.slugs.find((s) => routeHref(s));
      if (!slug) return null;
      const d = legBySlug.get(slug);
      const j = journeyBySlug.get(slug);
      const a = d ? placeById.get(d.from)! : placeById.get(j!.paths[0].legs[0].from)!;
      const b = d ? placeById.get(d.to)! : placeById.get(j!.paths[0].legs[j!.paths[0].legs.length - 1].to)!;
      return { href: routeHref(slug)!, codes: `${a.code} → ${b.code}`, label: `${a.short ?? a.name} to ${b.short ?? b.name}` };
    })
    .filter((x) => x !== null)
    .slice(0, 5);
  const stats = [
    { n: live, label: "routes answered, more every Tuesday" },
    { n: borders.length, label: "land borders, open or not" },
    { n: Object.keys(sources).length, label: "named sources behind the times" },
    { n: 1, label: "booking partner: 12Go" },
  ];
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "WebSite", name: SITE.name, url: SITE.url, description: SITE.tagline }} />
      <section className="hero">
        <div className="hero-photo">
          <Photo k="angkor-wat" priority sizes="(max-width: 900px) 100vw, 45vw" />
        </div>
        <div className="wrap hero-grid">
          <div className="hero-text">
            <p className="kicker on-dark">Cambodia · bus, van, train, boat, plane</p>
            <h1 className="hero-title">
              Where <span className="to">to</span> in Cambodia?
            </h1>
            <p className="hero-sub">Pick two places. You get the answer first: how you go, how long it takes, how often it runs. Then a button to book it on 12Go.</p>
            <RouteFinder />
            <div className="hero-popular">
              <span>Most asked</span>
              <ul>
                {popular.map((x) => (
                  <li key={x.href}>
                    <Link href={x.href} title={x.label}>
                      {x.codes}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="stats" aria-label="khroutes in numbers">
        <ul className="wrap stats-grid">
          {stats.map((x) => (
            <li key={x.label}>
              <b className="num">{x.n}</b>
              <span>{x.label}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="band band-axes">
        <div className="wrap">
          <div className="block-head">
            <div>
              <p className="kicker">The six big ones</p>
              <h2>The routes everyone takes</h2>
            </div>
            <Link href="/routes" className="btn-line">
              Every route, A to Z →
            </Link>
          </div>
          <ul className="axes">
            {priority.map((ax, i) => (
              <AxisCard key={ax.label} slugs={ax.slugs} label={ax.label} featured={i === 0} image={pickImage(usedImages, axisTo(ax.slugs).image)} />
            ))}
          </ul>
        </div>
      </section>

      <section className="mapblock" aria-labelledby="map-h">
        <div className="wrap mapblock-grid">
          <div className="mapblock-text">
            <p className="kicker on-dark">The network</p>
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
            <Link href="/borders" className="btn-line on-dark">
              The six land borders →
            </Link>
          </div>
          <div className="mapblock-map">
            <NetworkMap />
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <div className="block-head">
            <div>
              <p className="kicker">Hubs</p>
              <h2>Places</h2>
            </div>
            <Link href="/destinations" className="btn-line">
              All places →
            </Link>
          </div>
          <ul className="places">
            {hubs.map((p) => (
              <li key={p.id} className="place">
                <Link href={hubHref(p.id)!}>
                  <span className="place-img">
                    <Photo k={p.image} size={800} sizes="(max-width: 700px) 50vw, 20vw" />
                    <span className="place-code">{p.code}</span>
                  </span>
                  <span className="place-body">
                    <span className="place-name">{p.name}</span>
                    {p.km && (
                      <span className="km" lang="km">
                        {p.km}
                      </span>
                    )}
                    <span className="place-meta">
                      <span>{regions[p.region].name}</span>
                      <b className="num">{legsFrom(p.id).length} routes</b>
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="band band-soft">
        <div className="wrap">
          <div className="block-head">
            <div>
              <p className="kicker">Overland</p>
              <h2>Across the land borders</h2>
            </div>
            <Link href="/borders" className="btn-line">
              Borders →
            </Link>
          </div>
          <ul className="gates">
            {borders.map((b) => (
              <li key={b.id}>
                <Link href={`/borders#${b.id}`} className={`gate${b.status === "suspended" ? " is-closed" : ""}`}>
                  <span className={`gate-status${b.status === "suspended" ? " is-closed" : ""}`}>{b.status === "open" ? "Open" : "Suspended"}</span>
                  <span className="gate-pair">
                    {b.kh} <span aria-hidden>↔</span> {b.other}
                  </span>
                  <span className="gate-to">To {b.toward}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="band how">
        <div className="wrap">
          <div className="how-card">
            <p className="kicker on-dark">The method</p>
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
            <Link href="/about" className="btn-line on-dark">
              More on how it works →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
