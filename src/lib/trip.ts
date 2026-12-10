"use client";
import { useSyncExternalStore } from "react";

export interface TripLeg {
  from: string;
  to: string;
  date?: string;
}

const KEY = "khroutes.trip.v1";
const EMPTY: TripLeg[] = [];
let state: TripLeg[] = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) state = parsed.filter((l) => l && typeof l.from === "string" && typeof l.to === "string");
    }
  } catch {
    /* private mode */
  }
  window.addEventListener("storage", (e) => {
    if (e.key !== KEY) return;
    loaded = false;
    state = EMPTY;
    load();
    emit();
  });
}

function emit() {
  for (const l of listeners) l();
}

function commit(next: TripLeg[]) {
  state = next;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    /* ignore */
  }
  emit();
}

export const trip = {
  get: () => {
    load();
    return state;
  },
  add(legs: TripLeg[]) {
    load();
    commit([...state, ...legs]);
  },
  insert(at: number, legs: TripLeg[]) {
    load();
    commit([...state.slice(0, at), ...legs, ...state.slice(at)]);
  },
  remove(i: number) {
    commit(state.filter((_, j) => j !== i));
  },
  update(i: number, patch: Partial<TripLeg>) {
    commit(state.map((l, j) => (j === i ? { ...l, ...patch } : l)));
  },
  move(i: number, dir: -1 | 1) {
    const j = i + dir;
    if (j < 0 || j >= state.length) return;
    const next = [...state];
    [next[i], next[j]] = [next[j], next[i]];
    commit(next);
  },
  set(legs: TripLeg[]) {
    commit(legs);
  },
  clear() {
    commit(EMPTY);
  },
};

function subscribe(cb: () => void) {
  load();
  listeners.add(cb);
  return () => listeners.delete(cb);
}

export function useTrip(): TripLeg[] {
  return useSyncExternalStore(subscribe, trip.get, () => EMPTY);
}

/** Share format: ?t=from~to~date|from~to */
export function encodeTrip(legs: TripLeg[]) {
  return legs.map((l) => [l.from, l.to, l.date].filter(Boolean).join("~")).join("|");
}
export function decodeTrip(s: string): TripLeg[] {
  return s
    .split("|")
    .map((part) => part.split("~"))
    .filter((p) => p.length >= 2)
    .map(([from, to, date]) => ({ from, to, ...(date && /^\d{4}-\d{2}-\d{2}$/.test(date) ? { date } : {}) }));
}
