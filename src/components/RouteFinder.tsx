"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { PlaceCombo } from "./PlaceCombo";
import { areas, journeyBySlug, legBySlug, legSlug } from "@/lib/graph";
import { Arrow } from "./ModeIcon";
import { isLiveRoute } from "@/data/rollout";

export function resolveRoute(from: string, to: string): string {
  const direct = legSlug(from, to);
  // a published page when there is one, otherwise the planner works the route out
  if (legBySlug.has(direct) && isLiveRoute(direct)) return `/routes/${direct}`;
  const fa = areas.find((a) => a.ids.includes(from));
  const ta = areas.find((a) => a.ids.includes(to));
  if (fa && ta) {
    const j = legSlug(fa.slug, ta.slug);
    if (journeyBySlug.has(j) && isLiveRoute(j)) return `/routes/${j}`;
  }
  return `/trip?route=${from}~${to}`;
}

export function RouteFinder() {
  const router = useRouter();
  const [from, setFrom] = useState<string | null>(null);
  const [to, setTo] = useState<string | null>(null);
  const ready = from && to && from !== to;
  return (
    <form
      id="find"
      className="finder"
      onSubmit={(e) => {
        e.preventDefault();
        if (ready) return router.push(resolveRoute(from, to));
        // not ready: send the cursor to the field still missing
        const inputs = e.currentTarget.querySelectorAll("input");
        inputs[from ? 1 : 0]?.focus();
      }}
    >
      <div className="finder-pair">
        <PlaceCombo label="From" value={from} onChange={setFrom} placeholder="Town or island" />
        <button
          type="button"
          className="finder-swap"
          aria-label="Swap origin and destination"
          title="Swap"
          onClick={() => {
            setFrom(to);
            setTo(from);
          }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 8h15M15 4l4 4-4 4M20 16H5M9 12l-4 4 4 4" />
          </svg>
        </button>
        <PlaceCombo label="To" value={to} onChange={setTo} placeholder="Where next?" />
      </div>
      <button type="submit" className={`finder-go ${ready ? "is-ready" : ""}`}>
        Show me how <Arrow size={18} />
      </button>
    </form>
  );
}
