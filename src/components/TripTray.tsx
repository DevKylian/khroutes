"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTrip } from "@/lib/trip";
import { placeById } from "@/data/places";

/** Small bar that appears once a leg is in the trip, everywhere but the planner and route pages (they have their own bar). */
export function TripTray() {
  const legs = useTrip();
  const path = usePathname();
  if (!legs.length || path?.startsWith("/trip") || path?.startsWith("/routes/")) return null;
  const codes = [legs[0].from, ...legs.map((l) => l.to)].map((id) => placeById.get(id)?.code ?? "···");
  return (
    <Link href="/trip" className="tray" aria-label={`Your trip: ${legs.length} legs. Review and book.`}>
      <span className="tray-count">{legs.length}</span>
      <span className="tray-codes">
        {codes.slice(0, 5).join(" › ")}
        {codes.length > 5 && " …"}
      </span>
      <span className="tray-cta">Review →</span>
    </Link>
  );
}

export function TripNavCount() {
  const legs = useTrip();
  return (
    <span className={`navcount${legs.length ? "" : " is-zero"}`} aria-label={`${legs.length} legs in your trip`}>
      {legs.length}
    </span>
  );
}
