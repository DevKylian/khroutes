import type { Metadata } from "next";
import Link from "next/link";
import { RouteFinder } from "@/components/RouteFinder";

// Next adds <meta name="robots" content="noindex"> to this page.
export const metadata: Metadata = { title: { absolute: "Page not found · khroutes" } };

export default function NotFound() {
  return (
    <>
      <div className="page-top">
        <div className="wrap">
          <header className="page-head">
            <p className="r-codes">404</p>
            <h1>
              No page here <span className="to">yet</span>
            </h1>
            <p>This route or place may not be published yet: pages go live in weekly waves. Ask the search instead, it plans any trip.</p>
          </header>
        </div>
      </div>
      <div className="wrap page">
        <RouteFinder />
        <p style={{ marginTop: 24 }}>
          <Link href="/routes" className="textlink">
            Every published route →
          </Link>
        </p>
      </div>
    </>
  );
}
