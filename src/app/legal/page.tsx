import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs, JsonLd } from "@/components/Boxes";
import { SITE } from "@/lib/links";
import { fitTitle, pageMeta, STATIC_UPDATED, webPageLd } from "@/lib/seo";

const TITLE = fitTitle("Legal notice");
const DESC = "Legal notice of khroutes.com: publisher, publication director, contact, host, intellectual property, affiliate links and limits of liability.";
// noindex, follow: needed by law, useless in search results.
export const metadata: Metadata = pageMeta({ title: TITLE, description: DESC, path: "/legal", noindex: true });

export default function Legal() {
  return (
    <>
      <JsonLd data={webPageLd({ path: "/legal", name: TITLE, description: DESC, modified: STATIC_UPDATED.legal })} />
      <div className="page-top">
        <div className="wrap">
          <Breadcrumbs path="/legal" items={[{ name: "Legal notice" }]} />
          <header className="page-head">
            <h1>Legal notice</h1>
          </header>
        </div>
      </div>
      <div className="wrap page prose">
        <h2>Publisher</h2>
        <p>
          {SITE.domain} is published by {SITE.author}, who is also the publication director.
          <br />
          Contact: <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
        </p>

        <h2>Host</h2>
        <p>
          Cloudflare, Inc., 101 Townsend St, San Francisco, CA 94107, United States.
          <br />
          <a href="https://www.cloudflare.com/">cloudflare.com</a>
        </p>

        <h2>Intellectual property</h2>
        <p>
          The texts, maps and design of {SITE.domain} belong to their author. Photos come from Unsplash, under the Unsplash License. Map outlines come from Natural Earth (public domain). Khmer place names are the titles of the matching Khmer Wikipedia articles. Facts quoted from other sites are credited on each page, under &ldquo;Sources&rdquo;.
        </p>

        <h2>Affiliate links</h2>
        <p>
          Booking buttons lead to 12Go, and a few links on place pages and on <Link href="/about">How khroutes works</Link> lead to other partners. If you buy through these links, {SITE.domain} may earn a commission, at no extra cost to you. These links are marked as sponsored.
        </p>

        <h2>Liability</h2>
        <p>
          Travel times are typical ranges taken from named sources, not timetables, and border rules change. Check live departures with the operator or on 12Go, and entry rules on the official e-visa site, before you travel. {SITE.domain} sells no tickets and is not responsible for services booked with its partners.
        </p>

        <h2>Personal data</h2>
        <p>
          See the <Link href="/privacy">privacy policy</Link>.
        </p>
      </div>
    </>
  );
}
