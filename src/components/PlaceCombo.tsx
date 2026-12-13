"use client";
import { useId, useMemo, useRef, useState } from "react";
import { places, countryName, type Place } from "@/data/places";

const kindLabel: Record<Place["kind"], string> = { airport: "Airport", port: "Port", town: "Town", city: "City", island: "Island" };

function score(p: Place, q: string) {
  const s = q.trim().toLowerCase();
  if (!s) return p.gateway ? 1 : 0;
  if (p.code.toLowerCase() === s) return 100;
  const name = p.name.toLowerCase();
  if (name.startsWith(s)) return 50;
  if ((p.short ?? "").toLowerCase().startsWith(s)) return 40;
  if (name.split(/[\s(]+/).some((w) => w.startsWith(s))) return 30;
  if (countryName[p.country].toLowerCase().startsWith(s)) return 15;
  if (name.includes(s)) return 10;
  return 0;
}

export function PlaceCombo({
  label,
  value,
  onChange,
  placeholder,
  only,
  autoFocus,
  onEdit,
}: {
  label: string;
  value: string | null;
  onChange: (id: string | null) => void;
  placeholder?: string;
  only?: string[];
  autoFocus?: boolean;
  onEdit?: () => void;
}) {
  const id = useId();
  const selected = places.find((p) => p.id === value) ?? null;
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const input = useRef<HTMLInputElement>(null);

  const results = useMemo(() => {
    const pool = only ? places.filter((p) => only.includes(p.id)) : places;
    return pool
      .map((p) => ({ p, s: score(p, q) }))
      .filter((x) => x.s > 0 || (!q && !only))
      .sort((a, b) => b.s - a.s || a.p.name.localeCompare(b.p.name))
      .slice(0, 8)
      .map((x) => x.p);
  }, [q, only]);

  const pick = (p: Place) => {
    onChange(p.id);
    setQ("");
    setOpen(false);
    input.current?.blur();
  };

  return (
    <div className={`combo ${open ? "is-open" : ""}`}>
      <label htmlFor={id} className="combo-label">
        {label}
      </label>
      <div className="combo-field">
        {selected && !open && <span className="combo-code">{selected.code}</span>}
        <input
          ref={input}
          id={id}
          autoFocus={autoFocus}
          role="combobox"
          aria-expanded={open}
          aria-controls={open && results.length ? `${id}-list` : undefined}
          aria-activedescendant={open && results[active] ? `${id}-${active}` : undefined}
          aria-autocomplete="list"
          autoComplete="off"
          placeholder={selected ? selected.name : placeholder}
          value={open ? q : selected?.name ?? q}
          onFocus={() => {
            setOpen(true);
            setQ("");
            setActive(0);
          }}
          onBlur={() => setTimeout(() => setOpen(false), 120)}
          onChange={(e) => {
            if (selected) onEdit?.();
            setQ(e.target.value);
            setActive(0);
            setOpen(true);
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") {
              e.preventDefault();
              setActive((a) => Math.max(0, Math.min(a + 1, results.length - 1)));
            } else if (e.key === "ArrowUp") {
              e.preventDefault();
              setActive((a) => Math.max(a - 1, 0));
            } else if (e.key === "Enter" && open && results[active]) {
              e.preventDefault();
              pick(results[active]);
            } else if (e.key === "Escape") setOpen(false);
          }}
        />
      </div>
      {open && results.length === 0 && <p className="combo-list combo-empty" role="status">No matches. Try another place or airport code.</p>}
      {open && results.length > 0 && (
        <ul className="combo-list" id={`${id}-list`} role="listbox">
          {results.map((p, i) => (
            <li
              key={p.id}
              id={`${id}-${i}`}
              role="option"
              aria-selected={i === active}
              className={i === active ? "is-active" : ""}
              onMouseDown={(e) => {
                e.preventDefault();
                pick(p);
              }}
              onMouseEnter={() => setActive(i)}
            >
              <span className="code">{p.code}</span>
              <span className="nm">{p.name}</span>
              <span className="kd">{p.country === "KH" ? kindLabel[p.kind] : countryName[p.country]}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
