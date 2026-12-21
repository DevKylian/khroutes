import Link from "next/link";
import { placeById } from "@/data/places";
import { durationRange, journeyBySlug, legBySlug, primaryMode } from "@/lib/graph";
import { fmtRange, modeMeta } from "@/lib/format";
import { legAnswer } from "@/lib/answer";
import { routeHref } from "@/data/rollout";
import type { ImageKey } from "@/data/images";
import { Photo } from "./Cards";
import { BookLink } from "./Book";
import { ModeIcon } from "./ModeIcon";

/** What a card says about a route page, direct leg or multi-leg trip alike. */
export function routeSummary(slug: string) {
  const d = legBySlug.get(slug);
  const legs = d ? [d] : journeyBySlug.get(slug)!.paths[0].legs;
  const time = d ? fmtRange(durationRange(d)) : fmtRange(journeyBySlug.get(slug)!.paths[0].minutes);
  const from = placeById.get(legs[0].from)!;
  const to = placeById.get(legs[legs.length - 1].to)!;
  return {
    href: routeHref(slug),
    legs,
    from,
    to,
    mode: primaryMode(legs[0]),
    time,
    name: `${from.short ?? from.name} to ${to.short ?? to.name}`,
    answer: d ? legAnswer(d) : `${legs.map((l) => modeMeta[primaryMode(l)].label).join(" + ")}, ${time}.`,
  };
}

/** Photo card of a route: mode, time, short answer, route page and 12Go button. */
export function AxisCard({ slug, label, image, src }: { slug: string; label: string; image?: ImageKey; src: string }) {
  const { href, legs, from, to, mode, time, answer } = routeSummary(slug);
  return (
    <li className={`axis mode-${mode}`}>
      <div className="axis-media">
        <Photo k={image ?? to.image} size={800} sizes="(max-width: 640px) 90vw, (max-width: 1100px) 50vw, 33vw" decorative />
        <span className="axis-badge">
          <ModeIcon mode={mode} size={15} />
          {modeMeta[mode].label}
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
              View route →
            </Link>
          )}
          <BookLink from={legs[0].from} to={legs[0].to} src={src} />
        </div>
      </div>
    </li>
  );
}
