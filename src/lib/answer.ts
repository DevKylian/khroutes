import type { LegOption, Mode } from "@/data/legs";
import { placeById } from "@/data/places";
import { durationRange, primaryMode, type DirectedLeg, type Journey, type Path } from "./graph";
import { cap, fmtRange, joinWords, modeMeta } from "./format";

/** Modes that run all year, main option first: the ones a title or headline may name. */
export function headlineModes(d: { options: LegOption[] }): Mode[] {
  const out: Mode[] = [];
  const yr = d.options.filter((o) => !o.seasonal);
  for (const o of yr.length ? yr : d.options) for (const m of o.modes) if (!out.includes(m)) out.push(m);
  return out;
}

const nounOf = (m: Mode) => (m === "transfer" ? "taxi" : modeMeta[m].noun);

/** "bus, minivan or boat" */
export const modesText = (d: { options: LegOption[] }) => joinWords(headlineModes(d).map(nounOf));

/** The page title: "Phnom Penh to Siem Reap: bus or minivan, 5h30–7h30" */
export function legTitle(d: DirectedLeg) {
  const a = placeById.get(d.from)!;
  const b = placeById.get(d.to)!;
  return `${a.name} to ${b.name}: ${modesText(d)}, ${fmtRange(durationRange(d))}`;
}

/** "Bus + boat" */
export const pathModes = (p: Path) => p.legs.map((l) => modeMeta[primaryMode(l)].label).join(" + ");
export const pathVia = (p: Path) => p.legs.slice(0, -1).map((l) => placeById.get(l.to)!.short ?? placeById.get(l.to)!.name);

export function journeyTitle(j: Journey) {
  const p = j.paths[0];
  return `${j.from.name} to ${j.to.name}: ${pathModes(p).toLowerCase()} via ${joinWords(pathVia(p), "and")}, ${fmtRange(p.minutes)}`;
}

/** First sentence of a route page: the answer. */
export function legAnswer(d: DirectedLeg) {
  const o = d.options.find((x) => !x.seasonal) ?? d.options[0];
  const m = primaryMode(o);
  const freq = o.frequency ? ` ${cap(o.frequency)}.` : "";
  const mine = fmtRange(o.minutes);
  const all = fmtRange(durationRange(d));
  const span = all === mine ? "" : `, ${all} across all options`;
  return `${cap(o.label ?? modeMeta[m].label)}, ${mine}${span}.${freq}`;
}

/** "Bus or minivan" */
export const modesLabel = (d: { options: LegOption[] }) => cap(joinWords(headlineModes(d).map((m) => modeMeta[m].noun)));
