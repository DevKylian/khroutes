"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { MenuRegion, MenuRoute } from "./SiteHeader";

/** Phones: a burger that opens a full-screen sheet with the same menu. */
export function MobileMenu({ routes, regions }: { routes: MenuRoute[]; regions: MenuRegion[] }) {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  const sheet = useRef<HTMLDivElement>(null);
  const burger = useRef<HTMLButtonElement>(null);

  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      burger.current?.focus();
    };
    document.documentElement.classList.add("menu-open");
    window.addEventListener("keydown", onKey);
    sheet.current?.querySelector<HTMLAnchorElement>("a")?.focus();
    return () => {
      document.documentElement.classList.remove("menu-open");
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const close = () => setOpen(false);
  return (
    <>
      <button ref={burger} type="button" className={`burger${open ? " is-open" : ""}`} aria-expanded={open} aria-controls="mmenu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen((o) => !o)}>
        <span />
        <span />
        <span />
      </button>
      <div id="mmenu" ref={sheet} className={`mmenu${open ? " is-open" : ""}`} hidden={!open}>
        <div className="mmenu-inner">
          <Link href="/#find" className="mmenu-find" onClick={close}>
            Find a route from A to B →
          </Link>
          <p className="mmenu-h">Routes</p>
          <ul className="mmenu-list">
            {routes.map((r) => (
              <li key={r.href}>
                <Link href={r.href} onClick={close}>
                  <span className="nr-codes">{r.codes}</span> {r.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/routes" onClick={close} className="mmenu-more">
                Every route, A to Z →
              </Link>
            </li>
          </ul>
          <p className="mmenu-h">Destinations</p>
          <ul className="mmenu-list">
            <li><Link href="/destinations" onClick={close} className="mmenu-more">All destinations →</Link></li>
            {regions.map((r) => (
              <li key={r.id}>
                <Link href={r.href} onClick={close} className="mmenu-region">
                  {r.name}
                </Link>
                {r.hubs.length > 0 && (
                  <span className="mmenu-hubs">
                    {r.hubs.map((h) => (
                      <Link key={h.href} href={h.href} onClick={close}>
                        {h.name}
                      </Link>
                    ))}
                  </span>
                )}
              </li>
            ))}
          </ul>
          <div className="mmenu-links">
            <Link href="/#map" onClick={close}>Route map</Link>
            <Link href="/about" onClick={close}>
              How it works
            </Link>
            <Link href="/trip" onClick={close}>
              Trip
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
