/**
 * Where every duration, frequency, operator, border note and airport fact comes from.
 * Keys are used by `sources` in legs.ts and borders.ts. docs/SOURCES.md is generated from this
 * file (npm run sources:md), together with the Khmer names of places.ts.
 * `seen` is the date the page was read for khroutes; `updated` the page's own "last updated" when it shows one.
 */
export interface Source {
  name: string;
  url: string;
  updated?: string;
  seen: string;
  note?: string;
}

const S = "2026-12-10";
const gecko = (path: string, updated: string): Source => ({ name: "GeckoRoutes", url: `https://www.geckoroutes.com/cambodia/${path}/`, updated, seen: S });
const goasia = (path: string): Source => ({ name: "GoAsia", url: `https://goasia.cc/en/cambodia/${path}`, updated: "2026-10/11", seen: S });

export const sources: Record<string, Source> = {
  "techo-official": { name: "Techo International Airport: public transport", url: "https://www.techoairport.com.kh/transportation/public", seen: S, note: "Airport Express Bus 05:30–23:30" },
  "wiki-kti": { name: "Wikipedia: Techo International Airport", url: "https://en.wikipedia.org/wiki/Techo_International_Airport", seen: S, note: "IATA KTI, commercial operations from 9 September 2025" },
  "gecko-kti": gecko("phnom-penh-airport", "2026-08-26"),
  "cambopedia-kti": { name: "Cambopedia: Techo airport to Phnom Penh", url: "https://cambopedia.com/how-to-get-from-techo-international-airport-to-phnom-penh/", seen: S },
  "helloangkor-sai": { name: "Hello Angkor: Siem Reap–Angkor International Airport", url: "https://helloangkor.com/attractions/siem-reap-angkor-international-airport/", updated: "2026-02", seen: S },
  "movetocambodia-sai": { name: "Move to Cambodia: from the airport into Siem Reap", url: "https://movetocambodia.com/transportation/how-to-get-from-the-airport-into-siem-reap/", seen: S },
  "wiki-sai": { name: "Wikipedia: Siem Reap–Angkor International Airport", url: "https://en.wikipedia.org/wiki/Siem_Reap%E2%80%93Angkor_International_Airport", seen: S, note: "IATA SAI, opened 16 October 2023" },
  "gecko-kos": gecko("sihanoukville-airport", "2026"),
  "wiki-kos": { name: "Wikipedia: Sihanouk International Airport", url: "https://en.wikipedia.org/wiki/Sihanouk_International_Airport", seen: S, note: "IATA KOS" },
  "gecko-pp-sr": gecko("phnom-penh-to-siem-reap", "2026-02-16"),
  "gecko-bkk-sr": gecko("bangkok-to-siem-reap", "2026-04-22"),
  "gecko-pp-shv": gecko("phnom-penh-to-sihanoukville", "2026-09-20"),
  "gecko-sr-shv": gecko("siem-reap-to-sihanoukville", "2026-01-27"),
  "gecko-pp-kampot": gecko("phnom-penh-to-kampot", "2026-01-27"),
  "gecko-pp-kep": gecko("phnom-penh-to-kep", "2026-01-25"),
  "gecko-kpt-kep": gecko("kampot-to-kep", "2026-09-10"),
  "gecko-shv-kr": gecko("sihanoukville-to-koh-rong", "2026-02-10"),
  "gecko-shv-krs": gecko("sihanoukville-to-koh-rong-samloem", "2026-02-08"),
  "gecko-sr-btb": gecko("siem-reap-to-battambang", "2026-02-18"),
  "gecko-pp-btb": gecko("phnom-penh-to-battambang", "2026-02-25"),
  giantibis: { name: "Giant Ibis Transport: schedule and routes", url: "https://www.giantibis.com/schedule", seen: S },
  seat61: { name: "The Man in Seat 61: Cambodia", url: "https://www.seat61.com/Cambodia.htm", updated: "2026-12-07", seen: S },
  "goasia-pp-kgc": goasia("phnom-penh-to-kampong-cham"),
  "goasia-pp-krt": goasia("phnom-penh-to-kratie"),
  "goasia-krt-stg": goasia("kratie-to-krong-stung-treng"),
  "goasia-pp-stg": goasia("phnom-penh-to-krong-stung-treng"),
  "goasia-sr-stg": goasia("siem-reap-to-krong-stung-treng"),
  "goasia-stg-blg": goasia("krong-stung-treng-to-banlung"),
  "goasia-pp-blg": goasia("phnom-penh-to-banlung"),
  "goasia-kpt-shv": goasia("kampot-to-sihanoukville"),
  "goasia-shv-kpt": goasia("sihanoukville-to-kampot"),
  "goasia-kpt-kep": goasia("kampot-to-kep"),
  "goasia-shv-kr": goasia("sihanoukville-to-koh-rong"),
  "goasia-kr-krs": goasia("koh-rong-to-koh-rong-samloem"),
  "goasia-pp-chd": goasia("phnom-penh-to-chau-doc"),
  "goasia-stg-ddt": goasia("krong-stung-treng-to-don-khon"),
  "goasia-kpt-prekchak": goasia("kampot-to-prek-chak"),
  "vietnamtourism-ht-kpt": { name: "Vietnam Tourism: Hà Tiên to Kampot and Kep (Xà Xía – Prek Chak)", url: "https://www.vietnamtourism.com/en/ha-tien-to-kampot-and-kep-crossing-the-xa-xia-prek-chak", updated: "2026-11-14", seen: S },
  "vietnamtourism-ht-pq": { name: "Vietnam Tourism: Hà Tiên to Phú Quốc", url: "https://www.vietnamtourism.com/en/transport/ha-tien-phu-quoc", seen: "2026-12-03" },
  "vietnamcoracle-boat": { name: "Vietnam Coracle: Vietnam to Cambodia by boat", url: "https://www.vietnamcoracle.com/vietnam-to-cambodia-by-boat/", seen: S },
  "northvietnam-pp-mdk": { name: "north-vietnam.com: Phnom Penh to Mondulkiri", url: "https://north-vietnam.com/phnom-penh-to-mondulkiri/", updated: "2026-04", seen: S },
  "kep-cambodia": { name: "kep-cambodia.com: Rabbit Island", url: "https://kep-cambodia.com/mainpages/rabbit-island-kep.html", seen: S },
  "lonelyplanet-tonsay": { name: "Lonely Planet: Koh Tonsay", url: "https://www.lonelyplanet.com/cambodia/kep/attractions/koh-tonsay/a/poi-sig/1382629/355893", seen: S },
  "govuk-cambodia": { name: "GOV.UK foreign travel advice: Cambodia", url: "https://www.gov.uk/foreign-travel-advice/cambodia/safety-and-security", updated: "2026-11-18", seen: S },
  "govuk-thailand": { name: "GOV.UK foreign travel advice: Thailand", url: "https://www.gov.uk/foreign-travel-advice/thailand/warnings-and-insurance", seen: S },
  "khmertimes-border": { name: "Khmer Times: Poipet–Aranyaprathet checkpoint remains closed", url: "https://www.khmertimeskh.com/501907515/poipet-aranyaprathet-border-checkpoint-remains-closed-thai-navy-tells-public/", seen: S },
};

export const sourceList = (keys: string[]) => [...new Set(keys)].map((k) => ({ key: k, ...sources[k] })).filter((s) => s.url);
