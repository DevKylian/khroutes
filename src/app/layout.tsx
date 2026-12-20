import type { Metadata, Viewport } from "next";
import Link from "next/link";
import "@fontsource-variable/bricolage-grotesque/index.css";
import "@fontsource-variable/inter/wght.css";
import "@fontsource-variable/kantumruy-pro/wght.css";
import "./globals.css";
import { Logo } from "@/components/Logo";
import { TripTray } from "@/components/TripTray";
import { SiteHeader, menuData } from "@/components/SiteHeader";
import { SITE } from "@/lib/links";
import { JsonLd } from "@/components/Boxes";
import { siteGraph } from "@/lib/seo";

// Audience measurement (our own tracker, trackseo). The site key is public: it ends up in the
// HTML served anyway, so it lives here in the clear rather than in a build-time variable.
const TRACKSEO_SCRIPT = "https://trackseo.kyliandev.fr/s.js";
const TRACKSEO_SITE = "tk_l_13LMw5K60r";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  // Every page sets its own absolute title, canonical and Open Graph through pageMeta (src/lib/seo.ts).
  title: "Khroutes: how to get from A to B in Cambodia",
  description: SITE.tagline,
  openGraph: { siteName: SITE.name, type: "website", locale: "en_US" },
  twitter: { card: "summary_large_image" },
  appleWebApp: { title: SITE.name },
};

export const viewport: Viewport = { themeColor: "#FFFFFF" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const { routes } = menuData();
  return (
    <html lang="en">
      <body>
        <JsonLd data={siteGraph} />
        <a className="skip" href="#main">
          Skip to content
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <footer className="site-foot">
          <div className="wrap foot-grid">
            <div className="foot-brand">
              <Logo variant="dark" height={34} />
              <p>{SITE.tagline}</p>
            </div>
            <div>
              <h2>Find a route</h2>
              <ul>
                <li>
                  <Link href="/routes">All routes, A to Z</Link>
                </li>
                <li>
                  <Link href="/destinations">Places</Link>
                </li>
                <li>
                  <Link href="/borders">Land borders</Link>
                </li>
                <li>
                  <Link href="/trip">Trip planner</Link>
                </li>
              </ul>
            </div>
            <div>
              <h2>Most travelled</h2>
              <ul>
                {routes.slice(0, 5).map((r) => (
                  <li key={r.href}>
                    <Link href={r.href}>{r.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2>khroutes</h2>
              <ul>
                <li>
                  <Link href="/about">How it works</Link>
                </li>
                <li>
                  <Link href="/authors">Author</Link>
                </li>
                <li>
                  <Link href="/contact">Contact</Link>
                </li>
                <li>
                  <Link href="/legal">Legal notice</Link>
                </li>
                <li>
                  <Link href="/privacy">Privacy</Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="wrap foot-legal">
            <p>
              Booking buttons go to our partner 12Go. If you book through them we may earn a commission, at no extra cost to you. Times are typical ranges from named sources, not timetables: check live departures before you travel.
            </p>
            <p>© {new Date().getFullYear()} khroutes.com</p>
          </div>
        </footer>
        <TripTray />
        <script defer src={TRACKSEO_SCRIPT} data-site={TRACKSEO_SITE} />
      </body>
    </html>
  );
}
