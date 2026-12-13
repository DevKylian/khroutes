"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { MenuRegion, MenuRoute } from "./SiteHeader";

/**
 * Desktop menus. Each dropdown opens on click or hover; with the keyboard: Enter/Space or ↓ opens
 * and focuses the first link, ↑/↓ move, Home/End jump, Escape closes and returns to the button,
 * Tab out closes.
 */
type MenuId = "routes" | "places";

export function NavMenus({ routes, regions }: { routes: MenuRoute[]; regions: MenuRegion[] }) {
  const [open, setOpen] = useState<MenuId | null>(null);
  const path = usePathname();
  const root = useRef<HTMLElement>(null);
  const buttons = useRef<Record<MenuId, HTMLButtonElement | null>>({ routes: null, places: null });
  const panels = useRef<Record<MenuId, HTMLDivElement | null>>({ routes: null, places: null });

  useEffect(() => setOpen(null), [path]);
  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(null);
    };
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, [open]);

  const links = (id: MenuId) => [...(panels.current[id]?.querySelectorAll<HTMLAnchorElement>("a") ?? [])];
  const focusLink = (id: MenuId, which: "first" | "last") => {
    requestAnimationFrame(() => {
      const ls = links(id);
      (which === "first" ? ls[0] : ls[ls.length - 1])?.focus();
    });
  };
  const onButtonKey = (id: MenuId) => (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setOpen(id);
      focusLink(id, "first");
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setOpen(id);
      focusLink(id, "last");
    } else if (e.key === "Escape") setOpen(null);
  };
  const onPanelKey = (id: MenuId) => (e: React.KeyboardEvent) => {
    const ls = links(id);
    const i = ls.indexOf(document.activeElement as HTMLAnchorElement);
    if (e.key === "ArrowDown") {
      e.preventDefault();
      ls[(i + 1) % ls.length]?.focus();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      ls[(i - 1 + ls.length) % ls.length]?.focus();
    } else if (e.key === "Home") {
      e.preventDefault();
      ls[0]?.focus();
    } else if (e.key === "End") {
      e.preventDefault();
      ls[ls.length - 1]?.focus();
    } else if (e.key === "Escape") {
      e.preventDefault();
      setOpen(null);
      buttons.current[id]?.focus();
    }
  };
  const onBlur = (id: MenuId) => (e: React.FocusEvent) => {
    const wrap = e.currentTarget;
    if (!wrap.contains(e.relatedTarget as Node) && open === id) setOpen(null);
  };
  const item = (id: MenuId, label: string, panel: React.ReactNode) => (
    <div className={`nav-item${open === id ? " is-open" : ""}`} onBlur={onBlur(id)} onMouseEnter={() => setOpen(id)} onMouseLeave={() => setOpen((o) => (o === id ? null : o))}>
      <button
        ref={(el) => {
          buttons.current[id] = el;
        }}
        type="button"
        className="nav-link"
        aria-expanded={open === id}
        aria-controls={`menu-${id}`}
        onClick={() => setOpen((o) => (o === id ? null : id))}
        onKeyDown={onButtonKey(id)}
      >
        {label}
        <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true" className="chev">
          <path d="M2 3.5 5 6.5l3-3" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      <div
        id={`menu-${id}`}
        ref={(el) => {
          panels.current[id] = el;
        }}
        className={`nav-panel nav-panel-${id}`}
        hidden={open !== id}
        onKeyDown={onPanelKey(id)}
      >
        {panel}
      </div>
    </div>
  );

  return (
    <nav className="nav" aria-label="Main" ref={root}>
      {item(
        "routes",
        "Routes",
        <>
          <p className="nav-h">Most travelled</p>
          <ul className="nav-routes">
            {routes.map((r) => (
              <li key={r.href}>
                <Link href={r.href}>
                  <span className="nr-codes">{r.codes}</span>
                  <span className="nr-name">{r.label}</span>
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/routes" className="nav-all">
            Every route, A to Z →
          </Link>
        </>,
      )}
      {item(
        "places",
        "Destinations",
        <>
          <div className="nav-regions">
            {regions.map((r) => (
              <div key={r.id} className="nav-region">
                <Link href={r.href} className="nav-h">
                  {r.name}
                </Link>
                {r.hubs.length > 0 ? (
                  <ul>
                    {r.hubs.map((h) => (
                      <li key={h.href}>
                        <Link href={h.href}>
                          <span className="nr-code">{h.code}</span> {h.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="nav-soon">{r.id === "borders" ? "The six land crossings" : "Pages coming soon"}</p>
                )}
              </div>
            ))}
          </div>
          <Link href="/destinations" className="nav-all">
            All places →
          </Link>
        </>,
      )}
      <Link href="/borders" className="nav-link">Borders</Link>
      <Link href="/#map" className="nav-link">Route map</Link>
      <Link href="/about" className="nav-link">
        How it works
      </Link>
    </nav>
  );
}
