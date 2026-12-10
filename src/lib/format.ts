import type { Mode } from "@/data/legs";

/** Minutes rounded to 5: durations come from sources that give 2h25, 2h12, 3h40. */
const r5 = (m: number) => Math.round(m / 5) * 5;

/** "45 min", "2 h", "2h30" */
export function fmtMinutes(m: number): string {
  if (m < 60) return `${r5(m)} min`;
  return hm(m, true);
}

/** Hours and minutes: "3h30", "4h", or "4 h" when it stands alone. Never fractions. */
function hm(m: number, alone = false): string {
  const q = r5(m);
  const h = Math.floor(q / 60);
  const r = q % 60;
  if (r === 0) return alone ? `${h} h` : `${h}h`;
  return `${h}h${String(r).padStart(2, "0")}`;
}

/** "5–6 h", "35–50 min", "3h30–4h30", "45 min–1h15" */
export function fmtRange([a, b]: [number, number]): string {
  if (r5(a) === r5(b)) return fmtMinutes(a);
  if (b < 60) return `${r5(a)}–${r5(b)} min`;
  if (a < 60) return `${r5(a)} min–${hm(b)}`;
  const whole = (m: number) => r5(m) % 60 === 0;
  if (whole(a) && whole(b)) return `${r5(a) / 60}–${r5(b) / 60} h`;
  return `${hm(a)}–${hm(b)}`;
}

export const modeMeta: Record<Mode, { label: string; noun: string; plural: string }> = {
  bus: { label: "Bus", noun: "bus", plural: "buses" },
  van: { label: "Minivan", noun: "minivan", plural: "minivans" },
  train: { label: "Train", noun: "train", plural: "trains" },
  ferry: { label: "Boat", noun: "boat", plural: "boats" },
  flight: { label: "Flight", noun: "flight", plural: "flights" },
  transfer: { label: "Taxi / tuk-tuk", noun: "taxi", plural: "taxis" },
};

export function joinWords(words: string[], last = "or") {
  if (words.length <= 1) return words.join("");
  return `${words.slice(0, -1).join(", ")} ${last} ${words[words.length - 1]}`;
}

export const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
export const lowerFirst = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);
