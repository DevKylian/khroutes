/**
 * The maps' projection: equirectangular, longitude squeezed by cos(12.5°) so shapes hold at
 * Cambodian latitudes. The frame runs from Bangkok in the west to Ho Chi Minh City in the
 * east, and from Phu Quoc in the south to the Lao border in the north.
 * Shared by the map components and scripts/land.ts, which pre-projects every geographic layer.
 */
const W = 1000;
const H = 760;
const B = { minLng: 100.1, maxLng: 108.1, minLat: 9.6, maxLat: 15.3 };
const pad = 30;
const k = Math.cos((12.5 * Math.PI) / 180);
const s = Math.min((W - 2 * pad) / ((B.maxLng - B.minLng) * k), (H - 2 * pad) / (B.maxLat - B.minLat));
const ox = (W - (B.maxLng - B.minLng) * k * s) / 2;
const oy = (H - (B.maxLat - B.minLat) * s) / 2;

/** Pixels per degree of latitude. */
export const MAP = { W, H, B, pad, s };

export function project(lng: number, lat: number): [number, number] {
  return [ox + (lng - B.minLng) * k * s, H - oy - (lat - B.minLat) * s];
}
