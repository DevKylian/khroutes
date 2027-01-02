import type { Metadata } from "next";
import Link from "next/link";
import { partnerHref, partners, type PartnerId } from "@/data/partners";
import { Breadcrumbs, JsonLd } from "@/components/Boxes";
import { fitTitle, ORG_ID, pageMeta, STATIC_UPDATED, webPageLd } from "@/lib/seo";

const TITLE = fitTitle("How khroutes works");
const DESC = "Where the travel times come from, why no fares are printed, how the 12Go booking button works, and how khroutes earns money from it.";
export const metadata: Metadata = pageMeta({ title: TITLE, description: DESC, path: "/about" });

const secondary: { id: PartnerId; q?: string; text: string }[] = [
  { id: "trip-hotels", q: "Phnom Penh", text: "Hotels" },
  { id: "getyourguide", q: "Siem Reap", text: "Tours and temple tickets" },
  { id: "holafly", text: "Cambodia eSIM" },
  { id: "safetywing", text: "Travel medical insurance" },
  { id: "revolut", text: "A card for spending abroad" },
];

export default function About() {
  return (
    <>
      <JsonLd data={webPageLd({ type: "AboutPage", path: "/about", name: TITLE, description: DESC, modified: STATIC_UPDATED.about, authored: true, extra: { about: { "@id": ORG_ID } } })} />
      <div className="page-top">
        <div className="wrap">
          <Breadcrumbs path="/about" items={[{ name: "How it works" }]} />
          <header className="page-head">
            <h1>How khroutes works</h1>
            <p>One question, asked a thousand ways: how do I get from A to B in Cambodia? Each page answers it first, then lets you book.</p>
          </header>
        </div>
      </div>
      <div className="wrap page prose">

        <h2>The answer first</h2>
        <p>Every route page opens with the way most people go, the typical time and how often it runs. The other options, where to buy, the border crossing if there is one, and the next leg come after.</p>

        <h2>Where the numbers come from</h2>
        <p>
          Times are typical ranges taken from a named source: the bus company, the railway, an airport, or a route guide with a date. The sources are listed at the bottom of each page. When no source gives a frequency, we do not print one. Times are ranges, not timetables: roads, weather and the season change them.
        </p>
        <p>
          No fare is printed. Prices move with the date, the operator and the season, so the only honest place for them is the live search: &ldquo;Live on 12Go&rdquo;.
        </p>

        <h2>Borders</h2>
        <p>
          Every international route has a &ldquo;Border crossing&rdquo; box: the two posts, where you change vehicle, and the opening hours only when a source publishes them. We do not give visa advice: the official e-visa site is <a href="https://www.evisa.gov.kh/">evisa.gov.kh</a>. Check it before you go. See <Link href="/borders">all six land borders</Link>, and <Link href="/is-cambodia-safe">is Cambodia safe for tourists</Link> for what to know before you travel, and <Link href="/is-cambodia-expensive">is Cambodia expensive</Link> for what moves the cost, and <Link href="/how-many-days-in-cambodia">how many days in Cambodia</Link> to size the trip, and <Link href="/angkor-wat-ticket-price">Angkor Wat ticket price</Link> for the temple pass, and <Link href="/koh-rong-or-koh-rong-samloem">Koh Rong or Koh Rong Samloem</Link> to pick an island, and <Link href="/is-battambang-worth-visiting">is Battambang worth visiting</Link> for a stop inland.
        </p>

        <h2>How khroutes earns money</h2>
        <p>
          The saffron &ldquo;Check times &amp; book&rdquo; button opens 12Go, our only transport partner, in a new tab. If you book there, we may earn a commission, at no extra cost to you. It does not change what the pages say: the answer is the same whether or not a route can be booked.
        </p>
        <p>On place pages, a small &ldquo;Before you go&rdquo; box links to a few other services. We may earn a commission from these too:</p>
        <ul className="ticks">
          {secondary.map((s) => (
            <li key={s.id}>
              <a href={partnerHref(s.id, s.q)} rel="sponsored nofollow noopener noreferrer" target="_blank">
                {s.text}: {partners[s.id].name} ↗
              </a>
            </li>
          ))}
        </ul>

        <h2>Names</h2>
        <p>
          Under each English name, the Khmer name is copied from the title of the place&rsquo;s Khmer Wikipedia article. Where no article was found, no Khmer name is shown.
        </p>

        <h2>Your trip</h2>
        <p>
          The <Link href="/trip">trip planner</Link> keeps your legs in your own browser (local storage). Nothing is sent to us. Booking links carry a page tag so 12Go can tell which page a booking came from; no personal data is attached.
        </p>
      </div>
    </>
  );
}
