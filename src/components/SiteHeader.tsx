import Link from "next/link";
import { Logo } from "./Logo";
import { NavMenus } from "./NavMenus";
import { MobileMenu } from "./MobileMenu";
import { TripNavCount } from "./TripTray";
import { placeById, places, regions, type RegionId } from "@/data/places";
import { journeyBySlug, legBySlug } from "@/lib/graph";
import { isLiveHub, isLiveRoute } from "@/data/rollout";
import { priority } from "@/data/priority";

export type MenuRoute = { href: string; label: string; codes: string };
export type MenuRegion = { id: RegionId; name: string; href: string; hubs: { href: string; name: string; code: string }[] };

function codesOf(slug: string) {
  const d = legBySlug.get(slug);
  if (d) return `${placeById.get(d.from)!.code} → ${placeById.get(d.to)!.code}`;
  const j = journeyBySlug.get(slug)!;
  const ls = j.paths[0].legs;
  return `${placeById.get(ls[0].from)!.code} → ${placeById.get(ls[ls.length - 1].to)!.code}`;
}

/** Menu data: the priority axes (published direction(s) only) and the places by region. */
export function menuData() {
  const routes: MenuRoute[] = priority.flatMap((ax) => {
    const slug = ax.slugs.find(isLiveRoute);
    return slug ? [{ href: `/routes/${slug}`, label: ax.label, codes: codesOf(slug) }] : [];
  });
  const regs: MenuRegion[] = (Object.keys(regions) as RegionId[]).map((r) => ({
    id: r,
    name: regions[r].name,
    href: r === "borders" ? "/borders" : `/destinations#${r}`,
    hubs: places.filter((p) => p.region === r && isLiveHub(p.id)).map((p) => ({ href: `/destinations/${p.id}`, name: p.short ?? p.name, code: p.code })),
  }));
  return { routes, regions: regs };
}

export function SiteHeader() {
  const { routes, regions: regs } = menuData();
  return (
    <header className="site-head">
      <div className="wrap head-inner">
        <Link href="/" className="brand" aria-label="khroutes home">
          <Logo height={36} variant="dark" />
        </Link>
        <NavMenus routes={routes} regions={regs} />
        <div className="head-actions">
          <Link href="/trip" className="nav-trip">
            Trip <TripNavCount />
          </Link>
          <MobileMenu routes={routes} regions={regs} />
        </div>
      </div>
    </header>
  );
}
