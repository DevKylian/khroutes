import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs, JsonLd } from "@/components/Boxes";
import { SITE, TV } from "@/lib/links";
import { fitTitle, pageMeta, person, STATIC_UPDATED, webPageLd } from "@/lib/seo";

const TITLE = fitTitle("Kylian Dev, author of khroutes");
const DESC = "Who writes khroutes: Kylian Dev researches every route, border and place on the site from named, dated sources, and keeps the pages up to date.";
export const metadata: Metadata = pageMeta({ title: TITLE, description: DESC, path: "/authors" });

export default function Authors() {
  return (
    <>
      <JsonLd
        data={webPageLd({
          type: "ProfilePage",
          path: "/authors",
          name: TITLE,
          description: DESC,
          modified: STATIC_UPDATED.authors,
          extra: { mainEntity: { ...person, email: SITE.email, description: "Publisher and author of khroutes, and of ThailandVoyager, its sister site for Thailand." } },
        })}
      />
      <div className="page-top">
        <div className="wrap">
          <Breadcrumbs path="/authors" items={[{ name: "Author" }]} />
          <header className="page-head">
            <h1>Kylian Dev</h1>
            <p>Publisher and author of khroutes. Every route, border and place page on the site is researched and written by Kylian.</p>
          </header>
        </div>
      </div>
      <div className="wrap page prose">
        <h2>What Kylian does on khroutes</h2>
        <p>
          Kylian reads the sources behind each page (bus companies, the railway timetable, airports, official border notices and dated route guides), writes the answer, and lists the sources at the bottom of the page with the date they were read. When a source changes, the page changes, and its &ldquo;Updated&rdquo; date with it.
        </p>
        <p>
          The rules are on <Link href="/about">How khroutes works</Link>: only sourced times, no fare printed unless checked, no visa advice, and one booking partner, 12Go, named on every button.
        </p>

        <h2>Also by Kylian</h2>
        <p>
          <a href={TV.home}>ThailandVoyager</a>, the sister site for Thailand.
        </p>

        <h2>Get in touch</h2>
        <p>
          Spotted a time that has changed, a border that reopened, or a mistake? Write to <a href={`mailto:${SITE.email}`}>{SITE.email}</a>, ideally with a link to your source. See <Link href="/contact">Contact</Link>.
        </p>
      </div>
    </>
  );
}
