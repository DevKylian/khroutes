import { placeById } from "@/data/places";
import { durationRange, journeyBySlug, legBySlug } from "@/lib/graph";
import { fmtRange } from "@/lib/format";
import { modesText } from "@/lib/answer";
import { ogCard, ogContentType, ogSize } from "@/lib/og";

export const alt = "Route on khroutes";
export const size = ogSize;
export const contentType = ogContentType;

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const d = legBySlug.get(slug);
  if (d) {
    const a = placeById.get(d.from)!;
    const b = placeById.get(d.to)!;
    return ogCard({ kicker: `${a.code} → ${b.code}`, title: `${a.short ?? a.name} to ${b.short ?? b.name}`, sub: `${modesText(d)}, ${fmtRange(durationRange(d))}` });
  }
  const j = journeyBySlug.get(slug)!;
  const ls = j.paths[0].legs;
  const codes = [ls[0].from, ...ls.map((l) => l.to)].map((id) => placeById.get(id)!.code).join(" → ");
  return ogCard({ kicker: codes, title: `${j.from.name} to ${j.to.name}`, sub: `${ls.length} legs, ${fmtRange(j.paths[0].minutes)} of travel` });
}

// Built with the pages: one card per published route, generated at build time (the Worker cannot read fonts from disk).
export const dynamicParams = false;
export { generateStaticParams } from "./page";
