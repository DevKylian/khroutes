import Link from "next/link";
import { placeById } from "@/data/places";
import { durationRange, legModes, primaryMode, type DirectedLeg } from "@/lib/graph";
import { fmtRange, modeMeta } from "@/lib/format";
import { ModeIcon } from "./ModeIcon";
import { AddToTrip, BookLink } from "./Book";
import { img, photos, type ImageKey } from "@/data/images";
import { routeHref } from "@/data/rollout";

/** Khmer name under the English one. Only rendered when a km.wikipedia title was recorded. */
export function KhmerName({ id, className = "km" }: { id: string; className?: string }) {
  const p = placeById.get(id);
  if (!p?.km) return null;
  return (
    <span className={className} lang="km">
      {p.km}
    </span>
  );
}

/** One route as a row: codes, names, modes, time; links only once the page is published. */
export function RouteRow({ leg, src, book = true }: { leg: DirectedLeg; src: string; book?: boolean }) {
  const a = placeById.get(leg.from)!;
  const b = placeById.get(leg.to)!;
  const m = primaryMode(leg);
  const href = routeHref(leg.slug);
  const body = (
    <>
      <span className="rr-codes">
        {a.code} → {b.code}
      </span>
      <span className="rr-names">
        {a.short ?? a.name} <span className="rr-to">to</span> {b.short ?? b.name}
      </span>
      <span className={`rr-mode m-${m}`}>
        <ModeIcon mode={m} size={17} />
        <span>{legModes(leg).map((x) => modeMeta[x].label).join(", ")}</span>
      </span>
      <span className="rr-time">{fmtRange(durationRange(leg))}</span>
    </>
  );
  return (
    <li className="rr">
      {href ? (
        <Link href={href} className="rr-main">
          {body}
        </Link>
      ) : (
        <div className="rr-main is-static">{body}</div>
      )}
      {book && (
        <span className="rr-acts">
          <AddToTrip legs={[{ from: leg.from, to: leg.to }]} />
          <BookLink from={leg.from} to={leg.to} src={src} />
        </span>
      )}
    </li>
  );
}

export function RouteList({ legs, src, book = true }: { legs: DirectedLeg[]; src: string; book?: boolean }) {
  return (
    <ul className="rlist">
      {legs.map((l) => (
        <RouteRow key={l.slug} leg={l} src={`${src}-${l.slug}`} book={book} />
      ))}
    </ul>
  );
}

/** Small link card for connected routes. Static (no link) while the page is not published. */
export function LegChip({ leg }: { leg: DirectedLeg }) {
  const a = placeById.get(leg.from)!;
  const b = placeById.get(leg.to)!;
  const m = primaryMode(leg);
  const href = routeHref(leg.slug);
  const inner = (
    <>
      <span className={`lc-mode m-${m}`}>
        <ModeIcon mode={m} size={17} />
      </span>
      <span className="lc-body">
        <span className="lc-codes">
          {a.code} → {b.code}
        </span>
        <span className="lc-names">
          {a.short ?? a.name} to {b.short ?? b.name}
        </span>
      </span>
      <span className="lc-time">{fmtRange(durationRange(leg))}</span>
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

export function Photo({ k, size = 1600, className, priority = false, sizes = "100vw", decorative = false }: { k: ImageKey; size?: 800 | 1600; className?: string; priority?: boolean; sizes?: string; decorative?: boolean }) {
  const p = photos[k];
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      className={className}
      src={img(k, size)}
      srcSet={`${img(k, 800)} ${Math.round(p.w / 2)}w, ${img(k, 1600)} ${p.w}w`}
      sizes={sizes}
      width={p.w}
      height={p.h}
      alt={decorative ? "" : p.alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
      style={p.focus ? { objectPosition: p.focus } : undefined}
    />
  );
}
