import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { questionBySlug, questions, type Question } from "@/data/questions";
import { photos, type ImageKey } from "@/data/images";
import { placeById } from "@/data/places";
import { isLiveHub, routeHref } from "@/data/rollout";
import { legModes, legsFrom, primaryMode } from "@/lib/graph";
import { modeMeta } from "@/lib/format";
import { abs, fitTitle, pageMeta, webPageLd } from "@/lib/seo";
import { AxisCard, routeSummary } from "@/components/AxisCard";
import { Breadcrumbs, Byline, JsonLd } from "@/components/Boxes";
import { KhmerName, Photo } from "@/components/Cards";
import { Arrow, ModeIcon } from "@/components/ModeIcon";
import { RouteMap } from "@/components/RouteMap";
import { TipIcon } from "@/components/TipIcon";
import { SITE } from "@/lib/links";

export const dynamicParams = false;
export function generateStaticParams() {
  return questions.map((q) => ({ slug: q.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const q = questionBySlug.get(slug);
  if (!q) return {};
  const { w, h, alt } = photos[q.image];
  return pageMeta({ title: fitTitle(q.title, q.h1), description: q.description, path: `/${slug}`, image: { url: `/img/${q.image}-1600.webp`, width: w, height: h, alt } });
}

/** "text [label](/path) text" to text and links */
function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\[[^\]]+\]\([^)]+\))/g).map((part, i) => {
        const m = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        return m ? (
          <Link key={i} href={m[2]}>
            {m[1]}
          </Link>
        ) : (
          part
        );
      })}
    </>
  );
}

const anchor = (h: string) => h.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const destId = (href: string) => href.match(/^\/destinations\/(.+)$/)?.[1];

/** Wide card under a section: the route page that answers what was just described. */
function RoutePromo({ slug, image }: { slug: string; image: ImageKey }) {
  const { href, mode, time, name, answer } = routeSummary(slug);
  if (!href) return null;
  return (
    <Link href={href} className={`q-promo mode-${mode}`}>
      <span className="q-promo-img">
        <Photo k={image} size={800} sizes="(max-width: 640px) 100vw, 240px" decorative />
      </span>
      <span className="q-promo-body">
        <span className="q-promo-meta">
          <ModeIcon mode={mode} size={17} />
          <span>
            {modeMeta[mode].label} · <span className="num">{time}</span>
          </span>
        </span>
        <span className="q-promo-name">{name}</span>
        <span className="q-promo-text">{answer}</span>
      </span>
      <span className="btn btn-brand">
        See the route <Arrow />
      </span>
    </Link>
  );
}

/** Destination card: photo, name, the ways in and out, one button. */
function PlaceCard({ id, label, text }: { id: string; label: string; text: string }) {
  const p = placeById.get(id)!;
  const out = legsFrom(id);
  const modes = [...new Set(out.flatMap(legModes))];
  return (
    <li className="q-place">
      <div className="q-place-img">
        <Photo k={p.image} size={800} sizes="(max-width: 640px) 100vw, 50vw" />
        <span className="place-code">{p.code}</span>
      </div>
      <div className="q-place-body">
        <h3>
          <Link href={`/destinations/${id}`}>{label}</Link>
        </h3>
        <KhmerName id={id} />
        <p>{text}</p>
        <ul className="q-modes" aria-label={`Ways in and out of ${label}`}>
          {modes.map((m) => (
            <li key={m} className={`m-${m}`}>
              <ModeIcon mode={m} size={17} />
              <span>{modeMeta[m].label}</span>
            </li>
          ))}
        </ul>
        <span className="btn btn-brand" aria-hidden>
          See all {out.length} routes <Arrow />
        </span>
      </div>
    </li>
  );
}

export default async function QuestionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const q: Question | undefined = questionBySlug.get(slug);
  if (!q) notFound();
  const path = `/${q.slug}`;
  const title = fitTitle(q.title, q.h1);
  const plain = (s: string) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
  const routes = q.routes.filter((r) => routeHref(r.slug)).map((r) => ({ ...r, ...routeSummary(r.slug) }));
  const dests = q.go.flatMap((g) => {
    const id = destId(g.href);
    return id && isLiveHub(id) ? [{ id, label: g.label, text: g.text }] : [];
  });
  // direct legs only: a multi-leg trip crowds the small map with airport labels
  const mapped = routes.filter((r) => r.legs.length === 1);
  const others = q.go.filter((g) => !destId(g.href));
  const toc = [...q.sections.map((s) => s.h), "Questions", "Getting there"];

  return (
    <article>
      <JsonLd
        data={webPageLd({
          type: ["WebPage", "FAQPage"],
          path,
          name: title,
          description: q.description,
          published: q.published,
          modified: q.updated,
          authored: true,
          extra: {
            primaryImageOfPage: { "@type": "ImageObject", url: abs(`/img/${q.image}-1600.webp`), width: photos[q.image].w, height: photos[q.image].h },
            mainEntity: q.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
          },
        })}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          "@id": `${SITE.url}${path}#article`,
          headline: q.h1,
          description: q.description,
          image: abs(`/img/${q.image}-1600.webp`),
          inLanguage: "en",
          datePublished: `${q.published}T00:00:00+00:00`,
          dateModified: `${q.updated}T00:00:00+00:00`,
          mainEntityOfPage: { "@id": `${SITE.url}${path}#webpage` },
          author: { "@id": `${SITE.url}/authors#kylian-dev` },
          publisher: { "@id": `${SITE.url}/#organization` },
        }}
      />
      <div className="dest-hero q-hero">
        <div className="dest-photo">
          <Photo k={q.image} priority sizes="100vw" />
        </div>
        <div className="wrap dest-hero-inner">
          <header className="dest-head">
            <Breadcrumbs path={path} items={[{ name: q.h1 }]} />
            <h1 className="r-title">{q.h1}</h1>
            <p className="dest-blurb">{q.intro}</p>
            <Byline className="r-updated" updated={q.updated} />
          </header>
        </div>
      </div>

      <div className="wrap">
        <aside className="q-answer" aria-label="The answer">
          <p className="q-answer-text">{plain(q.answer)}</p>
          <ul className="q-facts">
            {q.facts.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
          <div className="q-answer-acts">
            <a href="#getting-there" className="btn btn-brand">
              See routes and times <Arrow />
            </a>
            <a href="#questions" className="btn btn-ghost">
              Read the questions
            </a>
          </div>
        </aside>

        <div className="r-grid">
          <div className="r-main q-main">
            {q.sections.map((s) => (
              <section key={s.h} id={anchor(s.h)}>
                <h2>{s.h}</h2>
                {s.image && (
                  <div className="q-photo">
                    <Photo k={s.image} sizes="(max-width: 900px) 100vw, 800px" />
                  </div>
                )}
                {s.p?.map((p) => (
                  <p key={p}>
                    <Rich text={p} />
                  </p>
                ))}
                {s.tips && (
                  <ul className="q-tips">
                    {s.tips.map((t) => (
                      <li key={t.h}>
                        <span className="q-tip-ic">
                          <TipIcon icon={t.icon} />
                        </span>
                        <div>
                          <h3>{t.h}</h3>
                          <p>
                            <Rich text={t.p} />
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
                {s.route && <RoutePromo {...s.route} />}
              </section>
            ))}

            <section id="questions">
              <h2>Questions</h2>
              <div className="q-faq">
                {q.faq.map((f, i) => (
                  <details key={f.q} open={i === 0}>
                    <summary>
                      <h3>{f.q}</h3>
                    </summary>
                    <p>{f.a}</p>
                  </details>
                ))}
              </div>
            </section>
          </div>

          <div className="r-side q-side">
            <nav className="q-toc" aria-label="On this page">
              <h2>On this page</h2>
              <ul>
                {toc.map((h) => (
                  <li key={h}>
                    <a href={`#${anchor(h)}`}>{h}</a>
                  </li>
                ))}
              </ul>
            </nav>
            {mapped.length > 0 && (
              <figure className="mapcard">
                <RouteMap highlight={mapped.map(({ legs: [l] }) => ({ from: l.from, to: l.to, mode: primaryMode(l) }))} label={`Map: ${mapped.map((r) => r.name).join(", ")}`} />
              </figure>
            )}
            {others.map((g) => (
              <div key={g.href} className="q-plan">
                <h2>{g.label}</h2>
                <p>{g.text}</p>
                <Link href={g.href} className="btn btn-brand">
                  Open the {g.label.toLowerCase()} <Arrow />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>

      <section className="band band-soft q-band" id="getting-there">
        <div className="wrap">
          <div className="block-head">
            <div>
              <p className="kicker">Routes</p>
              <h2>Getting there</h2>
            </div>
            <Link href="/routes" className="btn-line">
              All routes →
            </Link>
          </div>
          <ul className="axes q-axes">
            {routes.map((r) => (
              <AxisCard key={r.slug} slug={r.slug} label={r.name} image={r.image} src={`q-${q.slug}-${r.slug}`} />
            ))}
          </ul>
        </div>
      </section>

      {dests.length > 0 && (
        <section className="band q-band">
          <div className="wrap">
            <div className="block-head">
              <div>
                <p className="kicker">Destinations</p>
                <h2>Where to start</h2>
              </div>
              <Link href="/destinations" className="btn-line">
                All places →
              </Link>
            </div>
            <ul className="q-places">
              {dests.map((d) => (
                <PlaceCard key={d.id} {...d} />
              ))}
            </ul>
          </div>
        </section>
      )}
    </article>
  );
}
