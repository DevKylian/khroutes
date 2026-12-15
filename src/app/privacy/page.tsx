import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs, JsonLd } from "@/components/Boxes";
import { SITE } from "@/lib/links";
import { fitTitle, pageMeta, STATIC_UPDATED, webPageLd } from "@/lib/seo";

const TITLE = fitTitle("Privacy policy");
const DESC = "What khroutes does with your data: no account, no cookies, no analytics. Your trip stays in your browser; only Cloudflare's technical logs remain.";
// noindex, follow: needed by law, useless in search results.
export const metadata: Metadata = pageMeta({ title: TITLE, description: DESC, path: "/privacy", noindex: true });

export default function Privacy() {
  return (
    <>
      <JsonLd data={webPageLd({ path: "/privacy", name: TITLE, description: DESC, modified: STATIC_UPDATED.privacy })} />
      <div className="page-top">
        <div className="wrap">
          <Breadcrumbs path="/privacy" items={[{ name: "Privacy" }]} />
          <header className="page-head">
            <h1>Privacy policy</h1>
            <p>Short version: no account, no cookies, no analytics, no advertising trackers.</p>
          </header>
        </div>
      </div>
      <div className="wrap page prose">
        <h2>Who is responsible</h2>
        <p>
          {SITE.author}, publisher of {SITE.domain}. Contact: <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
        </p>

        <h2>Your trip</h2>
        <p>
          The <Link href="/trip">trip planner</Link> saves your legs and dates in your own browser (local storage). They are never sent to us. Clear them from the planner or with your browser&rsquo;s site data.
        </p>

        <h2>Technical logs</h2>
        <p>
          The site runs on Cloudflare. Like any web server, it records technical data for each request (IP address, browser, page requested, time) to deliver the page, keep the site secure and fix errors. These logs are kept for a few days and are not used to profile anyone. Cloudflare acts as our processor: see its <a href="https://www.cloudflare.com/privacypolicy/">privacy policy</a>.
        </p>

        <h2>Partner links</h2>
        <p>
          The &ldquo;Check times &amp; book&rdquo; button and the partner links first pass through {SITE.domain}/go/, then open the partner&rsquo;s site. The link carries a page tag (for example the route you were reading) so the partner can tell which page a booking came from; it carries no personal data. Once on the partner&rsquo;s site, its own privacy policy and cookies apply.
        </p>

        <h2>Your rights</h2>
        <p>
          Under the GDPR you can ask to access, correct or delete data about you, or object to its use: write to <a href={`mailto:${SITE.email}`}>{SITE.email}</a>. You can also complain to your data protection authority (in France, the CNIL).
        </p>
      </div>
    </>
  );
}
