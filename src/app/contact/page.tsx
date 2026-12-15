import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs, JsonLd } from "@/components/Boxes";
import { SITE } from "@/lib/links";
import { fitTitle, pageMeta, STATIC_UPDATED, webPageLd } from "@/lib/seo";

const TITLE = fitTitle("Contact khroutes");
const DESC = "Write to khroutes to report a changed time, a reopened border or a mistake. For a booking, contact 12Go directly: we do not sell tickets.";
export const metadata: Metadata = pageMeta({ title: TITLE, description: DESC, path: "/contact" });

export default function Contact() {
  return (
    <>
      <JsonLd data={webPageLd({ type: "ContactPage", path: "/contact", name: TITLE, description: DESC, modified: STATIC_UPDATED.contact })} />
      <div className="page-top">
        <div className="wrap">
          <Breadcrumbs path="/contact" items={[{ name: "Contact" }]} />
          <header className="page-head">
            <h1>Contact</h1>
            <p>
              One address for everything: <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            </p>
          </header>
        </div>
      </div>
      <div className="wrap page prose">
        <h2>Corrections</h2>
        <p>
          Times, frequencies and border status change. If a page is out of date, tell us which page and, if you can, link to your source: an operator&rsquo;s page, a timetable or an official notice. Pages are corrected and their &ldquo;Updated&rdquo; date moves.
        </p>

        <h2>Bookings</h2>
        <p>
          khroutes does not sell tickets. If you booked through the &ldquo;Check times &amp; book&rdquo; button, your booking is with 12Go: contact their support from your booking confirmation for changes, refunds or a missing ticket.
        </p>

        <h2>Everything else</h2>
        <p>
          Partnerships, press or questions about the site: same address. Who runs the site: <Link href="/authors">{SITE.author}</Link>. Legal details: <Link href="/legal">Legal notice</Link>.
        </p>
      </div>
    </>
  );
}
