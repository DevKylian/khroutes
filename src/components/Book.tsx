"use client";
import { useState } from "react";
import Link from "next/link";
import { goUrl } from "@/lib/links";
import { trip, useTrip, type TripLeg } from "@/lib/trip";

const today = () => new Date().toISOString().slice(0, 10);

/**
 * The one booking button, identical everywhere: saffron, ink text, "Check times & book",
 * and "12Go ↗" always visible. It is the only saffron thing on the site.
 */
export function BookLink({ from, to, src, date, block = false, label = "Check times & book" }: { from: string; to: string; src: string; date?: string; block?: boolean; label?: string }) {
  return (
    <a className={`book${block ? " book-block" : ""}`} href={goUrl(from, to, { date, src })} rel="sponsored nofollow noopener" target="_blank">
      <span className="book-label">{label}</span>
      <span className="book-12go">12Go ↗</span>
    </a>
  );
}

/** Outline button: never looks like the 12Go button. */
export function AddToTrip({ legs, label = "Add to trip", block = false }: { legs: TripLeg[]; label?: string; block?: boolean }) {
  const current = useTrip();
  const [justAdded, setJustAdded] = useState(false);
  const inTrip = legs.every((l) => current.some((c) => c.from === l.from && c.to === l.to));
  const cls = `addtrip${block ? " addtrip-block" : ""}`;
  if (inTrip || justAdded)
    return (
      <Link href="/trip" className={`${cls} is-in`}>
        In your trip · view
      </Link>
    );
  return (
    <button
      type="button"
      className={cls}
      onClick={() => {
        trip.add(legs);
        setJustAdded(true);
      }}
    >
      + {label}
    </button>
  );
}

/** Route-page booking panel: a date, the full-width 12Go button, and "+ Add to trip". */
export function BookPanel({ from, to, src }: { from: string; to: string; src: string }) {
  const [date, setDate] = useState("");
  return (
    <div className="bookpanel">
      <label className="datefield">
        <span>Travel date</span>
        <input type="date" min={today()} value={date} onChange={(e) => setDate(e.target.value)} />
      </label>
      <BookLink from={from} to={to} src={src} date={date || undefined} block />
      <AddToTrip legs={[{ from, to, ...(date ? { date } : {}) }]} block />
      <p className="bookpanel-note">Opens 12Go in a new tab{date ? ", with your date" : ""}. Times and fares are live there.</p>
    </div>
  );
}
