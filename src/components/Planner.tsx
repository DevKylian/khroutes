"use client";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { placeById, places } from "@/data/places";
import { durationRange, findPaths, legBetween, legModes, legsFrom, primaryMode } from "@/lib/graph";
import { fmtRange, modeMeta } from "@/lib/format";
import { decodeTrip, encodeTrip, trip, useTrip, type TripLeg } from "@/lib/trip";
import { PlaceCombo } from "./PlaceCombo";
import { BookLink } from "./Book";
import { routeHref } from "@/data/rollout";
import { ModeIcon } from "./ModeIcon";

const today = () => new Date().toISOString().slice(0, 10);
const P = (id: string) => placeById.get(id);

function bestPath(from: string, to: string): TripLeg[] | null {
  const direct = legBetween(from, to);
  if (direct) return [{ from, to }];
  const [p] = findPaths([from], to, { limit: 1 });
  return p ? p.legs.map((l) => ({ from: l.from, to: l.to })) : null;
}

export function Planner() {
  const legs = useTrip();
  const params = useSearchParams();
  const router = useRouter();
  const [start, setStart] = useState<string | null>(null);
  const [further, setFurther] = useState<string | null>(null);
  const [opened, setOpened] = useState<Set<number>>(new Set());
  const [shared, setShared] = useState<TripLeg[] | null>(null);
  const [copied, setCopied] = useState(false);
  const [notFound, setNotFound] = useState<string | null>(null);

  // ?route=a~b (from the finder) and ?t=… (shared link)
  useEffect(() => {
    const r = params.get("route");
    const t = params.get("t");
    if (r) {
      const [a, b] = r.split("~");
      if (P(a) && P(b)) {
        const path = bestPath(a, b);
        if (path) {
          const current = trip.get();
          const already = path.every((l) => current.some((c) => c.from === l.from && c.to === l.to));
          if (!already) trip.add(path);
        } else setNotFound(`${P(a)!.name} → ${P(b)!.name}`);
      }
      router.replace("/trip", { scroll: false });
    } else if (t) {
      const decoded = decodeTrip(t).filter((l) => P(l.from) && P(l.to));
      if (decoded.length) setShared(decoded);
      router.replace("/trip", { scroll: false });
    }
  }, [params, router]);

  const endpoint = legs.length ? legs[legs.length - 1].to : start;
  const nexts = useMemo(() => {
    if (!endpoint) return [];
    const used = new Set(legs.map((l) => l.from));
    return legsFrom(endpoint)
      .filter((l) => !used.has(l.to) || l.to === legs[0]?.from)
      .sort((a, b) => a.cost - b.cost);
  }, [endpoint, legs]);

  const total = legs.reduce<[number, number]>(
    (acc, l) => {
      const d = legBetween(l.from, l.to);
      if (!d) return acc;
      const r = durationRange(d);
      return [acc[0] + r[0], acc[1] + r[1]];
    },
    [0, 0],
  );
  const codes = legs.length ? [legs[0].from, ...legs.map((l) => l.to)].map((id) => P(id)?.code ?? "?") : [];
  const dated = legs.filter((l) => l.date).map((l) => l.date!).sort();

  const addFurther = (to: string | null) => {
    setFurther(null);
    if (!to || !endpoint || to === endpoint) return;
    const path = bestPath(endpoint, to);
    if (path) {
      if (!legs.length && start) setStart(null);
      trip.add(path);
      setNotFound(null);
    } else setNotFound(`${P(endpoint)!.name} → ${P(to)!.name}`);
  };

  return (
    <div className="planner">
      <section className="pl-main" aria-label="Your legs">
        {shared && (
          <div className="pl-shared">
            <p>
              <strong>Shared trip:</strong> {[shared[0].from, ...shared.map((l) => l.to)].map((id) => P(id)?.code).join(" › ")}
            </p>
            <div>
              <button className="btn btn-ink" onClick={() => { trip.set(shared); setShared(null); }}>Load it</button>
              <button className="btn btn-ghost" onClick={() => setShared(null)}>Dismiss</button>
            </div>
          </div>
        )}

        {!legs.length && (
          <div className="pl-start">
            <p className="pl-step">Step 1</p>
            <h2>Where does your trip start?</h2>
            <p className="muted">Usually the airport you land at, or the city you are in. Then add legs one by one: the next ones are suggested each time.</p>
            <div className="pl-start-grid">
              <PlaceCombo label="Starting point" value={start} onChange={setStart} placeholder="Type an airport, port or town" />
            </div>
            <div className="chips">
              {places
                .filter((p) => p.gateway)
                .map((p) => (
                  <button key={p.id} className={`chip ${start === p.id ? "is-on" : ""}`} onClick={() => setStart(p.id)}>
                    <b>{p.code}</b> {p.short ?? p.name}
                  </button>
                ))}
            </div>
          </div>
        )}

        {legs.length > 0 && (
          <ol className="pl-legs">
            {legs.map((l, i) => {
              const d = legBetween(l.from, l.to);
              const prev = legs[i - 1];
              const gap = prev && prev.to !== l.from;
              const mode = d ? primaryMode(d) : "bus";
              return (
                <li key={`${l.from}-${l.to}-${i}`} className="pl-leg-wrap">
                  {gap && (
                    <div className="pl-gap">
                      <span>
                        Gap: {P(prev.to)?.name} → {P(l.from)?.name}
                      </span>
                      <button
                        className="linkish"
                        onClick={() => {
                          const fill = bestPath(prev.to, l.from);
                          if (fill) trip.insert(i, fill);
                        }}
                      >
                        Fill the gap
                      </button>
                    </div>
                  )}
                  <div className="pl-leg">
                    <span className="pl-n">{String(i + 1).padStart(2, "0")}</span>
                    <div className="pl-route">
                      <MaybeLink href={routeHref(`${l.from}-to-${l.to}`)} className="pl-codes">
                        <span>{P(l.from)?.code}</span>
                        <i className={`pl-mode m-${mode}`}>
                          <ModeIcon mode={mode} size={16} />
                        </i>
                        <span>{P(l.to)?.code}</span>
                      </MaybeLink>
                      <span className="pl-names">
                        {P(l.from)?.name} → {P(l.to)?.name}
                      </span>
                      {d && (
                        <span className="pl-meta">
                          {legModes(d).map((m) => modeMeta[m].label).join(" · ")} · {fmtRange(durationRange(d))}
                        </span>
                      )}
                    </div>
                    <label className="pl-date">
                      <span className="sr-only">Date for leg {i + 1}</span>
                      <input
                        type="date"
                        value={l.date ?? ""}
                        min={legs[i - 1]?.date ?? today()}
                        onChange={(e) => trip.update(i, { date: e.target.value || undefined })}
                      />
                    </label>
                    <div className="pl-actions">
                      <button aria-label="Move up" disabled={i === 0} onClick={() => trip.move(i, -1)}>↑</button>
                      <button aria-label="Move down" disabled={i === legs.length - 1} onClick={() => trip.move(i, 1)}>↓</button>
                      <button aria-label="Remove leg" onClick={() => trip.remove(i)}>×</button>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        )}

        {endpoint && (
          <div className="pl-next">
            <p className="pl-step">{legs.length ? `Leg ${legs.length + 1}` : "Step 2"}</p>
            <h2>
              Next from <span className="hl">{P(endpoint)?.name}</span>
            </h2>
            {nexts.length > 0 ? (
              <div className="pl-next-grid">
                {nexts.map((n) => {
                  const m = primaryMode(n);
                  return (
                    <button
                      key={n.slug}
                      className="nextcard"
                      onClick={() => {
                        trip.add([{ from: n.from, to: n.to }]);
                        setStart(null);
                      }}
                    >
                      <span className={`nc-mode m-${m}`}>
                        <ModeIcon mode={m} size={18} />
                      </span>
                      <span className="nc-to">
                        <b>{P(n.to)?.code}</b> {P(n.to)?.name}
                      </span>
                      <span className="nc-time">{fmtRange(durationRange(n))}</span>
                      <span className="nc-add">+</span>
                    </button>
                  );
                })}
              </div>
            ) : (
              <p className="muted">No direct legs listed from here yet.</p>
            )}
            <div className="pl-further">
              <PlaceCombo label="Or jump further: the legs are chained for you" value={further} onChange={addFurther} placeholder="Any destination" />
            </div>
            {notFound && <p className="pl-warn">No connection found for {notFound} yet.</p>}
          </div>
        )}
      </section>

      <aside className="pl-summary" aria-label="Trip summary">
        <div className="sum-card">
          <p className="sum-kicker">Your trip</p>
          {legs.length ? (
            <>
              <p className="sum-codes">{codes.join(" › ")}</p>
              <dl className="sum-stats">
                <div>
                  <dt>Legs</dt>
                  <dd>{legs.length}</dd>
                </div>
                <div>
                  <dt>Travel time</dt>
                  <dd>{fmtRange(total)}</dd>
                </div>
                <div>
                  <dt>Dates</dt>
                  <dd>{dated.length ? `${dated[0].slice(5).replace("-", "/")}${dated.length > 1 ? ` → ${dated[dated.length - 1].slice(5).replace("-", "/")}` : ""}` : "—"}</dd>
                </div>
              </dl>
              <ol className="runway">
                  {legs.map((l, i) => {
                    return (
                      <li key={i} className={opened.has(i) ? "is-done" : ""} onClickCapture={() => setOpened((s) => new Set(s).add(i))}>
                        <span className="rw-n">{opened.has(i) ? "✓" : i + 1}</span>
                        <span className="rw-leg">
                          {P(l.from)?.code} → {P(l.to)?.code}
                          <small>{l.date ?? "pick a date on 12Go"}</small>
                        </span>
                        <BookLink from={l.from} to={l.to} src={`trip-${i + 1}of${legs.length}`} date={l.date} />
                      </li>
                    );
                  })}
                  <li className="runway-note">One button per leg. Each opens 12Go in a new tab, with the leg&rsquo;s date if you set one.</li>
                </ol>
              <div className="sum-tools">
                <button
                  className="linkish"
                  onClick={async () => {
                    const url = `${location.origin}/trip?t=${encodeURIComponent(encodeTrip(legs))}`;
                    try {
                      await navigator.clipboard.writeText(url);
                      setCopied(true);
                      setTimeout(() => setCopied(false), 2000);
                    } catch {
                      prompt("Copy this link", url);
                    }
                  }}
                >
                  {copied ? "Link copied ✓" : "Copy share link"}
                </button>
                <button className="linkish danger" onClick={() => { trip.clear(); setOpened(new Set()); }}>
                  Clear trip
                </button>
              </div>
            </>
          ) : (
            <p className="muted">Add your first leg and it shows up here, with the total time and one button to book every leg.</p>
          )}
        </div>
        <p className="sum-foot">Times are typical ranges. Live departures and fares are on 12Go.</p>
      </aside>
    </div>
  );
}

function MaybeLink({ href, className, children }: { href?: string; className: string; children: React.ReactNode }) {
  return href ? (
    <Link href={href} className={className}>
      {children}
    </Link>
  ) : (
    <span className={className}>{children}</span>
  );
}
