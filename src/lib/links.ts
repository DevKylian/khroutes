/**
 * Every outbound 12Go link goes through /go/<from>/<to>, never hard-coded.
 * The `s` parameter becomes 12Go's sub_id (khroutes-<page>-<button>), so reports show which page converts.
 */
export function goUrl(from: string, to: string, opts: { date?: string; src: string }) {
  const q = new URLSearchParams();
  if (opts.date) q.set("d", opts.date);
  q.set("s", opts.src.toLowerCase().replace(/[^a-z0-9\-_.]/g, "-").slice(0, 51));
  return `/go/${from}/${to}?${q.toString()}`;
}

export const SITE = {
  name: "khroutes",
  domain: "khroutes.com",
  url: "https://khroutes.com",
  email: "contact@khroutes.com",
  /** Publisher and author of every page (/authors) */
  author: "Kylian Dev",
  tagline: "How to get from A to B in Cambodia: buses, vans, trains, boats and flights, and the land borders to Vietnam and Laos.",
};

/** ThailandVoyager: same owner, plain links (not sponsored). Each URL checked with curl (200) on 2026-12-10. */
export const TV = {
  bangkok: "https://www.thailandvoyager.com/destination/bangkok",
  kohChang: "https://www.thailandvoyager.com/destination/koh-chang",
  kohKood: "https://www.thailandvoyager.com/destination/koh-kood",
  kohMak: "https://www.thailandvoyager.com/destination/koh-mak",
  pattaya: "https://www.thailandvoyager.com/destination/pattaya",
  bangkokToKohChang: "https://www.thailandvoyager.com/bangkok-to-koh-chang",
  home: "https://www.thailandvoyager.com/",
};
