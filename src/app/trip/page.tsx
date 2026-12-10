import type { Metadata } from "next";
import { Suspense } from "react";
import { Planner } from "@/components/Planner";
import { Breadcrumbs } from "@/components/Boxes";

export const metadata: Metadata = {
  title: "Trip planner",
  description: "Chain your legs across Cambodia, set a date on each, and book every leg on 12Go, one button per leg. Saved in your browser only.",
  alternates: { canonical: "/trip" },
};

export default function TripPage() {
  return (
    <>
      <div className="page-top">
        <div className="wrap">
          <Breadcrumbs items={[{ name: "Trip" }]} />
          <header className="page-head">
            <h1>Your trip</h1>
            <p>Add legs in order, put a date on each, then book them one by one on 12Go. Your trip stays in this browser: nothing is sent anywhere.</p>
          </header>
        </div>
      </div>
      <div className="wrap page">
        <Suspense fallback={null}>
          <Planner />
        </Suspense>
      </div>
    </>
  );
}
