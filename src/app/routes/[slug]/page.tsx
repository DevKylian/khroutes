import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { placeById, regions } from "@/data/places";
import { allRouteSlugs, bordersFor, durationRange, isInternational, journeyBySlug, journeys, km, legBySlug, legsFrom, legsTo, primaryMode, type DirectedLeg, type Journey } from "@/lib/graph";
import { fmtRange, modeMeta } from "@/lib/format";
import { headlineModes, journeyTitle, legAnswer, legTitle, modesLabel, modesText, pathModes, pathVia } from "@/lib/answer";
import { abs, fitDescription, fitTitle, fmtDate, legSourceKeys, pageMeta, routeDates, routeSourceKeys, webPageLd } from "@/lib/seo";
import { AddToTrip, BookLink, BookPanel } from "@/components/Book";
import { KhmerName, LegChip, Photo } from "@/components/Cards";
import { ModeIcon } from "@/components/ModeIcon";
import { RouteMap } from "@/components/RouteMap";
import { BorderBox, Breadcrumbs, JsonLd, SourcesNote, ThailandLinks } from "@/components/Boxes";
import { goUrl, TV } from "@/lib/links";
import { hubHref, isLiveRoute, routeHref } from "@/data/rollout";
import { sourceList } from "@/data/sources";

export const dynamicParams = false;
export function generateStaticParams() {
  // only the pages whose wave is published (src/data/rollout.ts)
  return allRouteSlugs().filter(isLiveRoute).map((slug) => ({ slug }));
}

const P = (id: string) => placeById.get(id)!;
const nm = (id: string) => P(id).short ?? P(id).name;
const touchesThailand = (ids: string[]) => ids.some((id) => P(id).country === "TH");
const tvLinks = [{ href: TV.bangkok, text: "Bangkok: the city guide" }];
const legSources = legSourceKeys;

/** Title (at most 60 characters: long airport names fall back to short names, then drop the time) and description. */
function legSeo(d: DirectedLeg) {
  const a = P(d.from);
  const b = P(d.to);
  const m = modesText(d);
  const t = fmtRange(durationRange(d));
  const short = `${nm(a.id)} to ${nm(b.id)}`;
  return {
    title: fitTitle(legTitle(d), `${short}: ${m}, ${t}`, `${short}: ${m}`, short),
    description: fitDescription(`${a.name} to ${b.name} by ${m}: ${legAnswer(d)}`, `Where to buy${d.border ? ", the border crossing" : ""}, and live times on 12Go.`, "Typical times come from named, dated sources."),
  };
}

function journeySeo(j: Journey) {
  const p = j.paths[0];
  const pair = `${j.from.name} to ${j.to.name}`;
  const modes = pathModes(p).toLowerCase();
  return {
    title: fitTitle(journeyTitle(j), `${pair}: ${modes}, ${fmtRange(p.minutes)}`, `${pair}: ${modes}`, pair),
    description: fitDescription(`No direct trip from ${pair}: ${p.legs.length} legs, ${modes} via ${pathVia(p).join(" and ")}, about ${fmtRange(p.minutes)} of travel.`, "Every leg, with live times on 12Go.", "Typical times come from named sources."),
  };
}

function RouteLd({ slug, title, description }: { slug: string; title: string; description: string }) {
  const { published, modified } = routeDates(slug);
  const sourceKeys = routeSourceKeys(slug);
  return (
    <JsonLd
      data={webPageLd({
        path: `/routes/${slug}`,
        name: title,
        description,
        published,
        modified,
        extra: {
          primaryImageOfPage: { "@type": "ImageObject", url: abs(`/routes/${slug}/opengraph-image`), width: 1200, height: 630 },
          citation: sourceList(sourceKeys).map((s) => ({ "@type": "CreativeWork", name: s.name, url: s.url })),
        },
      })}
    />
  );
}

function Updated({ slug }: { slug: string }) {
  const { modified } = routeDates(slug);
  const sourceKeys = routeSourceKeys(slug);
  return (
    <p className="r-updated">
      Updated <time dateTime={modified}>{fmtDate(modified)}</time>
      {sourceList(sourceKeys).length > 0 && (
        <>
          {" · "}
          <a href="#sources">Sources</a>
        </>
      )}
    </p>
  );
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const d = legBySlug.get(slug);
  const j = d ? undefined : journeyBySlug.get(slug);
  if (!d && !j) return {};
  const { title, description } = d ? legSeo(d) : journeySeo(j!);
  return pageMeta({ title, description, path: `/routes/${slug}` });
}

export default async function RoutePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!isLiveRoute(slug)) notFound();
  const d = legBySlug.get(slug);
  if (d) return <LegPage d={d} />;
  const j = journeyBySlug.get(slug);
  if (j) return <JourneyPage j={j} />;
  notFound();
}

function Title({ from, to, fromKm, toKm, codes }: { from: string; to: string; fromKm: string; toKm: string; codes: string }) {
  const a = P(fromKm);
  const b = P(toKm);
  return (
    <>
      <p className="r-codes">{codes}</p>
      <h1 className="r-title">
        {from} <span className="to">to</span> {to}
      </h1>
      {a.km && b.km ? (
        <p className="r-km" lang="km">
          {a.km} → {b.km}
        </p>
      ) : (
        (a.km || b.km) && (
          <p className="r-km" lang="km">
            {a.km ?? b.km}
          </p>
        )
      )}
    </>
  );
}

function Figures({ items }: { items: { k: string; v: React.ReactNode; small?: boolean }[] }) {
  return (
    <dl className="figs">
      {items.map((i) => (
        <div key={i.k}>
          <dt>{i.k}</dt>
          <dd className={i.small ? "is-small" : ""}>{i.v}</dd>
        </div>
      ))}
    </dl>
  );
}

function Steps({ legs }: { legs: DirectedLeg[] }) {
  const stops = [legs[0].from, ...legs.map((l) => l.to)];
  return (
    <ol className="steps" aria-label="Legs, in order">
      {stops.map((id, i) => (
        <li key={`${id}-${i}`} className="step">
          <span className="step-stop">
            <b>{P(id).code}</b>
            <span>{nm(id)}</span>
          </span>
          {i < legs.length && (
            <span className={`step-leg m-${primaryMode(legs[i])}`}>
              <ModeIcon mode={primaryMode(legs[i])} size={18} />
              <span>{fmtRange(durationRange(legs[i]))}</span>
            </span>
          )}
        </li>
      ))}
    </ol>
  );
}

function MobileBar({ codes, info, children }: { codes: string; info: string; children: React.ReactNode }) {
  return (
    <div className="mbar">
      <div className="mbar-info">
        <b>{codes}</b>
        <span>{info}</span>
      </div>
      {children}
    </div>
  );
}

function LegPage({ d }: { d: DirectedLeg }) {
  const a = P(d.from);
  const b = P(d.to);
  const main = primaryMode(d);
  const o = d.options.find((x) => !x.seasonal) ?? d.options[0];
  const range = fmtRange(durationRange(d));
  const src = `rt-${d.slug}`;
  const next = legsFrom(b.id).filter((l) => l.to !== a.id);
  const prev = legsTo(a.id).filter((l) => l.from !== b.id);
  const back = legBySlug.get(`${b.id}-to-${a.id}`);
  const partOf = journeys.filter((j) => isLiveRoute(j.slug) && j.paths.some((p) => p.legs.some((l) => l.slug === d.slug))).slice(0, 6);
  const others = d.options.filter((x) => x !== o);
  const brds = bordersFor([d]);
  const crumbRegion = regions[b.region];
  const srcKeys = [...legSources(d), ...brds.flatMap((x) => x.sources)];
  const seo = legSeo(d);

  return (
    <article className="route">
      <RouteLd slug={d.slug} title={seo.title} description={seo.description} />
      <div className="r-top">
        <div className="r-bg" aria-hidden>
          <Photo k={b.image} priority decorative />
        </div>
        <div className="wrap">
          <Breadcrumbs path={`/routes/${d.slug}`} items={[{ name: "Routes", href: "/routes" }, { name: crumbRegion.name, href: b.region === "borders" ? "/borders" : `/destinations#${b.region}` }, { name: `${a.code} → ${b.code}` }]} />
          <div className="r-topgrid">
            <header className="r-head">
              <Title from={a.name} to={b.name} fromKm={a.id} toKm={b.id} codes={`${a.code} → ${b.code}`} />
              <p className="r-answer">
                <b>{legAnswer(d)}</b> {others.length > 0 && <>Also: {others.map((x) => `${x.label ?? modeMeta[primaryMode(x)].label} (${fmtRange(x.minutes)}${x.seasonal ? ", seasonal" : ""})`).join("; ")}.</>}
              </p>
              <Figures
                items={[
                  { k: "Typical time", v: range },
                  { k: "How often", v: o.frequency ?? "Times on 12Go", small: !o.frequency || o.frequency.length > 14 },
                  { k: "By", v: modesLabel(d), small: headlineModes(d).length > 1 },
                ]}
              />
              <Updated slug={d.slug} />
            </header>
            <aside className="r-book" aria-label="Book">
              <BookPanel from={a.id} to={b.id} src={src} />
            </aside>
          </div>
        </div>
      </div>
      <div className="wrap">
        <div className="r-grid">
          <div className="r-main">
            <section>
              <h2>Your options</h2>
              <ul className="opts">
                {d.options.map((x, i) => {
                  const pm = primaryMode(x);
                  return (
                    <li key={i} className="opt">
                      <span className={`opt-ic m-${pm}`}>
                        <ModeIcon mode={pm} size={22} />
                      </span>
                      <div className="opt-what">
                        <h3>
                          {x.label ?? modeMeta[pm].label}
                          {x.seasonal && <span className="tag">Seasonal</span>}
                        </h3>
                        {x.operators && <p className="opt-ops">{x.operators.join(", ")}</p>}
                        {x.seasonal && <p className="opt-season">{x.seasonal}</p>}
                        {x.note && <p className="opt-note">{x.note}</p>}
                      </div>
                      <dl className="opt-facts">
                        <div>
                          <dt>Time</dt>
                          <dd className="num">{fmtRange(x.minutes)}</dd>
                        </div>
                        <div>
                          <dt>Runs</dt>
                          <dd>{x.frequency ?? "—"}</dd>
                        </div>
                        <div>
                          <dt>Fare</dt>
                          <dd>
                            <a href={goUrl(a.id, b.id, { src: `${src}-opt${i + 1}` })} rel="sponsored nofollow noopener noreferrer" target="_blank">
                              Live on 12Go ↗
                            </a>
                          </dd>
                        </div>
                      </dl>
                    </li>
                  );
                })}
              </ul>
            </section>

            {brds.map((br) => (
              <BorderBox key={br.id} border={br} flight={main === "flight"} />
            ))}
            {!brds.length && isInternational(a.id, b.id) && main === "flight" && (
              <p className="r-visa">
                International flight: check entry rules and the e-visa on <a href="https://www.evisa.gov.kh/">evisa.gov.kh</a> before you go.
              </p>
            )}

            <section>
              <h2>Where to buy</h2>
              <ul className="ticks">
                {d.buy.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </section>

            {d.tips.length > 0 && (
              <section>
                <h2>Good to know</h2>
                <ul className="ticks">
                  {d.tips.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </section>
            )}

            {partOf.length > 0 && (
              <section>
                <h2>Part of these trips</h2>
                <div className="chiplist">
                  {partOf.map((j) => (
                    <JourneyChip key={j.slug} j={j} />
                  ))}
                </div>
              </section>
            )}

            {b.around && (
              <section className="around">
                <Photo k={b.image} size={800} sizes="(max-width: 700px) 100vw, 240px" />
                <div>
                  <h2>Around {nm(b.id)}</h2>
                  <p>{b.around}</p>
                  {hubHref(b.id) && <Link href={hubHref(b.id)!}>Every route in and out of {nm(b.id)} →</Link>}
                </div>
              </section>
            )}

            <SourcesNote keys={srcKeys} />
          </div>

          <div className="r-side">
            <figure className="mapcard">
              <RouteMap highlight={[{ from: a.id, to: b.id, mode: main }]} label={`Map: ${a.name} to ${b.name}`} />
              <figcaption>
                <span>
                  {a.code} → {b.code}
                </span>
                <span>{km(a, b)} km as the crow flies</span>
              </figcaption>
            </figure>
            {next.length > 0 && (
              <div className="side-block">
                <h2>Next from {nm(b.id)}</h2>
                <div className="chiplist">
                  {next.slice(0, 6).map((l) => (
                    <LegChip key={l.slug} leg={l} />
                  ))}
                </div>
              </div>
            )}
            {back && (
              <div className="side-block">
                <h2>Coming back</h2>
                <div className="chiplist">
                  <LegChip leg={back} />
                </div>
              </div>
            )}
            {touchesThailand([a.id, b.id]) && <ThailandLinks links={tvLinks} />}
            {prev.length > 0 && (
              <div className="side-block">
                <h2>Getting to {nm(a.id)}</h2>
                <div className="chiplist">
                  {prev.slice(0, 5).map((l) => (
                    <LegChip key={l.slug} leg={l} />
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      <MobileBar codes={`${a.code} → ${b.code}`} info={`${modeMeta[main].label} · ${range}`}>
        <BookLink from={a.id} to={b.id} src={`${src}-bar`} />
      </MobileBar>
    </article>
  );
}

function JourneyChip({ j }: { j: Journey }) {
  const p = j.paths[0];
  const href = routeHref(j.slug);
  const inner = (
    <>
      <span className={`lc-mode m-${primaryMode(p.legs[0])}`}>
        <ModeIcon mode={primaryMode(p.legs[0])} size={17} />
      </span>
      <span className="lc-body">
        <span className="lc-codes">
          {j.from.name} → {j.to.name}
        </span>
        <span className="lc-names">
          {pathModes(p)} · {p.legs.length} legs
        </span>
      </span>
      <span className="lc-time">{fmtRange(p.minutes)}</span>
    </>
  );
  return href ? (
    <Link href={href} className="legchip">
      {inner}
    </Link>
  ) : (
    <div className="legchip is-static">{inner}</div>
  );
}

function JourneyPage({ j }: { j: Journey }) {
  const best = j.paths[0];
  const first = P(best.legs[0].from);
  const last = P(best.legs[best.legs.length - 1].to);
  const src = `jr-${j.slug}`;
  const backJ = journeyBySlug.get(`${j.to.slug}-to-${j.from.slug}`);
  const brds = bordersFor(best.legs);
  const related = journeys.filter((x) => isLiveRoute(x.slug) && x.slug !== j.slug && x.slug !== backJ?.slug && (x.from.slug === j.from.slug || x.to.slug === j.to.slug)).slice(0, 6);
  const via = pathVia(best);
  const anyFlight = best.legs.some((l) => primaryMode(l) === "flight");
  const srcKeys = [...best.legs.flatMap(legSources), ...brds.flatMap((x) => x.sources)];
  const seo = journeySeo(j);

  return (
    <article className="route">
      <RouteLd slug={j.slug} title={seo.title} description={seo.description} />
      <div className="r-top">
        <div className="r-bg" aria-hidden>
          <Photo k={last.image} priority decorative />
        </div>
        <div className="wrap">
          <Breadcrumbs path={`/routes/${j.slug}`} items={[{ name: "Routes", href: "/routes" }, { name: regions[last.region].name, href: last.region === "borders" ? "/borders" : `/destinations#${last.region}` }, { name: `${j.from.name} → ${j.to.name}` }]} />
          <div className="r-topgrid">
            <header className="r-head">
              <Title from={j.from.name} to={j.to.name} fromKm={first.id} toKm={last.id} codes={`${first.code} → ${last.code}`} />
              <p className="r-answer">
                <b>
                  No direct trip: {best.legs.length} legs, {pathModes(best).toLowerCase()} via {via.join(" and ")}, {fmtRange(best.minutes)} of travel
                </b>{" "}
                plus the connection{best.legs.length > 2 ? "s" : ""}. {j.paths.length > 1 && <>There {j.paths.length === 2 ? "is one other way" : `are ${j.paths.length - 1} other ways`} below. </>}
                Book each leg on its own, or add them all to your trip.
              </p>
              <Figures
                items={[
                  { k: "Travel time", v: fmtRange(best.minutes) },
                  { k: "Legs", v: String(best.legs.length) },
                  { k: "By", v: [...new Set(best.legs.map((l) => modeMeta[primaryMode(l)].label))].join(" + "), small: true },
                ]}
              />
              <Steps legs={best.legs} />
              <Updated slug={j.slug} />
            </header>
            <aside className="r-book" aria-label="Book">
              <div className="bookpanel">
                <p className="bookpanel-h">Leg 1: {first.code} → {P(best.legs[0].to).code}</p>
                <BookLink from={best.legs[0].from} to={best.legs[0].to} src={`${src}-leg1`} block />
                <AddToTrip legs={best.legs.map((l) => ({ from: l.from, to: l.to }))} label={`Add all ${best.legs.length} legs to trip`} block />
                <p className="bookpanel-note">The trip planner keeps the legs in order, with a date and a 12Go button for each.</p>
              </div>
            </aside>
          </div>
        </div>
      </div>
      <div className="wrap">
        <div className="r-grid">
          <div className="r-main">
            <section>
              <h2>Ways to do it</h2>
              <div className="paths">
                {j.paths.map((p, pi) => (
                  <div key={pi} className={`path${pi === 0 ? " is-best" : ""}`}>
                    <div className="path-head">
                      <h3>
                        {pi === 0 && <span className="tag">Fastest</span>}
                        {pathModes(p)}
                        {p.legs.length > 1 && <span className="via"> via {pathVia(p).join(", ")}</span>}
                      </h3>
                      <span className="num">{fmtRange(p.minutes)}</span>
                    </div>
                    <ol className="path-legs">
                      {p.legs.map((l, li) => {
                        const m = primaryMode(l);
                        const href = routeHref(l.slug);
                        return (
                          <li key={l.slug}>
                            <span className={`opt-ic m-${m}`}>
                              <ModeIcon mode={m} size={20} />
                            </span>
                            <span className="pl-what">
                              {href ? (
                                <Link href={href}>
                                  {P(l.from).code} → {P(l.to).code}
                                </Link>
                              ) : (
                                <b>
                                  {P(l.from).code} → {P(l.to).code}
                                </b>
                              )}
                              <span>
                                {nm(l.from)} to {nm(l.to)} · {modesText(l)} · {fmtRange(durationRange(l))}
                              </span>
                            </span>
                            <BookLink from={l.from} to={l.to} src={`${src}-p${pi + 1}-leg${li + 1}`} />
                          </li>
                        );
                      })}
                    </ol>
                    <div className="path-foot">
                      <AddToTrip legs={p.legs.map((l) => ({ from: l.from, to: l.to }))} label="Add these legs to trip" />
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {brds.map((br) => (
              <BorderBox key={br.id} border={br} flight={anyFlight} />
            ))}

            {best.legs.some((l) => l.tips.length) && (
              <section>
                <h2>Good to know</h2>
                <ul className="ticks">
                  {[...new Set(best.legs.flatMap((l) => l.tips.slice(0, 2)))].map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </section>
            )}

            {last.around && (
              <section className="around">
                <Photo k={last.image} size={800} sizes="(max-width: 700px) 100vw, 240px" />
                <div>
                  <h2>Around {j.to.name}</h2>
                  <p>{last.around}</p>
                  {hubHref(last.id) && <Link href={hubHref(last.id)!}>Every route in and out of {nm(last.id)} →</Link>}
                </div>
              </section>
            )}
            <SourcesNote keys={srcKeys} />
          </div>

          <div className="r-side">
            <figure className="mapcard">
              <RouteMap highlight={best.legs.map((l) => ({ from: l.from, to: l.to, mode: primaryMode(l) }))} label={`Map: ${j.from.name} to ${j.to.name}`} />
              <figcaption>
                <span>{[first, ...best.legs.map((l) => P(l.to))].map((x) => x.code).join(" → ")}</span>
                <span>{best.legs.length} legs</span>
              </figcaption>
            </figure>
            {backJ && (
              <div className="side-block">
                <h2>Coming back</h2>
                <div className="chiplist">
                  <JourneyChip j={backJ} />
                </div>
              </div>
            )}
            {related.length > 0 && (
              <div className="side-block">
                <h2>Related trips</h2>
                <div className="chiplist">
                  {related.map((x) => (
                    <JourneyChip key={x.slug} j={x} />
                  ))}
                </div>
              </div>
            )}
            {touchesThailand([first.id, last.id]) && <ThailandLinks links={tvLinks} />}
            <div className="side-block">
              <h2>Routes into {nm(last.id)}</h2>
              <div className="chiplist">
                {legsTo(last.id)
                  .slice(0, 5)
                  .map((l) => (
                    <LegChip key={l.slug} leg={l} />
                  ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <MobileBar codes={`${first.code} → ${last.code}`} info={`Leg 1 of ${best.legs.length} · ${fmtRange(best.minutes)} in all`}>
        <BookLink from={best.legs[0].from} to={best.legs[0].to} src={`${src}-bar`} />
      </MobileBar>
    </article>
  );
}

