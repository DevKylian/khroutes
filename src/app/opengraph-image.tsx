import { ogCard, ogContentType, ogSize } from "@/lib/og";

export const alt = "khroutes: how to get from A to B in Cambodia";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogCard({ kicker: "PNH · REP · SHV · KPT", title: "Where to in Cambodia?", sub: "Buses, vans, trains, boats and flights. The answer first." });
}
