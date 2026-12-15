import type { Metadata } from "next";
import { Suspense } from "react";
import { Planner } from "@/components/Planner";
import { Breadcrumbs, JsonLd } from "@/components/Boxes";
import { fitTitle, pageMeta, STATIC_UPDATED, webPageLd } from "@/lib/seo";

// WebPage, deliberately not WebApplication: Google wants ratings for that type, and we never invent any.
const TITLE = fitTitle("Trip planner: chain your legs across Cambodia");
const DESC = "Chain your legs across Cambodia, set a date on each, and book every leg on 12Go, one button per leg. Saved in your browser only.";
export const metadata: Metadata = pageMeta({ title: TITLE, description: DESC, path: "/trip" });

export default function TripPage() {
  return (
    <>
      <JsonLd data={webPageLd({ path: "/trip", name: TITLE, description: DESC, modified: STATIC_UPDATED.trip })} />
      <div className="page-top">
        <div className="wrap">
          <Breadcrumbs path="/trip" items={[{ name: "Trip" }]} />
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
