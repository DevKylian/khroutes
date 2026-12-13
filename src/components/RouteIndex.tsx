"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import type { Mode } from "@/data/legs";
import { ModeIcon } from "./ModeIcon";

export interface IndexRow {
  slug: string;
  fromCode: string;
  toCode: string;
  from: string;
  to: string;
  region: string;
  mode: Mode;
  modes: string;
  time: string;
  multi: boolean;
  border: boolean;
}

/** /routes: published routes grouped A–Z by departure, with a text filter and filter chips. */
export function RouteIndex({ rows, regions }: { rows: IndexRow[]; regions: { id: string; name: string }[] }) {
  const [q, setQ] = useState("");
  const [region, setRegion] = useState<string | null>(null);
  const [kind, setKind] = useState<"all" | "single" | "multi" | "border">("all");
  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    return rows.filter(
      (r) =>
        (!region || r.region === region) &&
        (kind === "all" || (kind === "border" ? r.border : (kind === "multi") === r.multi)) &&
        (!s || s.split(/\s+/).every(word => word === "to" || `${r.from} ${r.to} ${r.fromCode} ${r.toCode} ${r.modes}`.toLowerCase().includes(word))),
    );
  }, [rows, q, region, kind]);
  const groups = useMemo(() => {
    const m = new Map<string, IndexRow[]>();
    for (const r of list) {
      const k = r.from.charAt(0).toUpperCase();
      m.set(k, [...(m.get(k) ?? []), r]);
    }
    return [...m.entries()];
  }, [list]);

  return (
    <div className="ridx">
      <div className="ridx-bar">
        <label className="ridx-search">
          <span className="sr-only">Filter routes</span>
          <input type="search" placeholder="Kampot, REP, ferry…" value={q} onChange={(e) => setQ(e.target.value)} />
        </label>
        <span className="ridx-count" aria-live="polite">
          {list.length} route{list.length === 1 ? "" : "s"}
        </span>
      </div>
      <div className="chips" role="group" aria-label="Filter">
        {(["all", "single", "multi", "border"] as const).map((k) => (
          <button key={k} type="button" aria-pressed={kind === k} className={`chip${kind === k ? " is-on" : ""}`} onClick={() => setKind(k)}>
            {k === "all" ? "All" : k === "single" ? "Direct" : k === "multi" ? "Multi-leg" : "Crosses a border"}
          </button>
        ))}
      </div>
      <div className="chips" role="group" aria-label="Region">
        <button type="button" aria-pressed={!region} className={`chip${!region ? " is-on" : ""}`} onClick={() => setRegion(null)}>
          Everywhere
        </button>
        {regions.map((r) => (
          <button key={r.id} type="button" aria-pressed={region === r.id} className={`chip${region === r.id ? " is-on" : ""}`} onClick={() => setRegion(region === r.id ? null : r.id)}>
            {r.name}
          </button>
        ))}
      </div>
      {(q || region || kind !== "all") && (
        <button className="reset-filters" type="button" onClick={() => { setQ(""); setRegion(null); setKind("all"); }}>
          Clear filters
        </button>
      )}
      {groups.map(([letter, rs]) => (
        <section key={letter} className="ridx-group">
          <h2 className="ridx-letter">{letter}</h2>
          <ul className="rlist">
            {rs.map((r) => (
              <li key={r.slug} className="rr rr-index">
                <Link href={`/routes/${r.slug}`} className="rr-main">
                  <span className="rr-codes">
                    {r.fromCode} → {r.toCode}
                  </span>
                  <span className="rr-names">
                    {r.from} <span className="rr-to">to</span> {r.to}
                  </span>
                  <span className={`rr-mode m-${r.mode}`}>
                    <ModeIcon mode={r.mode} size={17} />
                    <span>{r.modes}</span>
                  </span>
                  <span className="rr-time">{r.time}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
      {!list.length && <p className="muted">No published route matches. Try the <Link href="/#find">route finder</Link> for connecting journeys.</p>}
    </div>
  );
}
