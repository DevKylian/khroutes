/**
 * Label placement shared by the maps: each label tries right of its dot, then left, then a line
 * below or above, and takes the first spot that overlaps nothing already placed (labels or dots).
 */
export type Box = { x0: number; x1: number; y0: number; y1: number };
export type LabelIn = { id: string; x: number; y: number; w: number; h: number; prefer?: "start" | "end"; optional?: boolean };
export type LabelOut = { id: string; x: number; y: number; anchor: "start" | "end"; tx: number; ty: number };

export function placeLabels(items: LabelIn[], dots: { x: number; y: number; r: number }[], gap: number, frame?: Box): LabelOut[] {
  const out: LabelOut[] = [];
  const placed: Box[] = dots.map((d) => ({ x0: d.x - d.r, x1: d.x + d.r, y0: d.y - d.r, y1: d.y + d.r }));
  const hits = (b: Box) => placed.some((p) => b.x0 < p.x1 && b.x1 > p.x0 && b.y0 < p.y1 && b.y1 > p.y0);
  const outside = (b: Box) => !!frame && (b.x0 < frame.x0 || b.x1 > frame.x1 || b.y0 < frame.y0 || b.y1 > frame.y1);
  for (const it of items) {
    const pref = it.prefer ?? "start";
    const other = pref === "start" ? "end" : "start";
    const tries: ["start" | "end", number][] = [
      [pref, 0],
      [other, 0],
      [pref, it.h],
      [pref, -it.h],
      [other, it.h],
      [other, -it.h],
    ];
    const boxOf = ([anchor, dy]: ["start" | "end", number]): Box => {
      const tx = anchor === "start" ? it.x + gap : it.x - gap;
      return { x0: anchor === "start" ? tx : tx - it.w, x1: anchor === "start" ? tx + it.w : tx, y0: it.y + dy - it.h / 2, y1: it.y + dy + it.h / 2 };
    };
    const free = tries.find((t) => !hits(boxOf(t)) && !outside(boxOf(t)));
    if (!free && it.optional) continue; // minor labels are dropped rather than overlapped
    const pick = free ?? tries.find((t) => !outside(boxOf(t))) ?? tries[0];
    placed.push(boxOf(pick));
    const [anchor, dy] = pick;
    out.push({ id: it.id, x: it.x, y: it.y, anchor, tx: anchor === "start" ? it.x + gap : it.x - gap, ty: it.y + dy + it.h * 0.32 });
  }
  return out;
}

/** A gentle curve between two points; flights bend more, so they read as air routes. */
export function curve(a: [number, number], b: [number, number], flight: boolean) {
  const [x1, y1] = a;
  const [x2, y2] = b;
  const bend = flight ? 0.2 : 0.04;
  const cx = (x1 + x2) / 2 - (y2 - y1) * bend;
  const cy = (y1 + y2) / 2 + (x2 - x1) * bend;
  return `M${x1.toFixed(1)} ${y1.toFixed(1)}Q${cx.toFixed(1)} ${cy.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`;
}
