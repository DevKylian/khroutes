import type { ImageKey } from "./images";

export type PlaceKind = "airport" | "port" | "town" | "city" | "island";
export type RegionId = "phnom-penh-mekong" | "siem-reap-angkor" | "northwest" | "south-coast" | "northeast" | "borders";
export type Country = "KH" | "TH" | "VN" | "LA";

export interface Place {
  id: string;
  /**
   * 3-letter code shown on boards. IATA for airports (verified, see the comment on each),
   * house codes for everything else. PNH and REP are the codes travellers know for the two
   * cities; the airports themselves are now KTI and SAI.
   */
  code: string;
  name: string;
  /** Short name used in tight UI ("Techo", "Koh Touch") */
  short?: string;
  /**
   * Name in Khmer script, copied from the title of the place's km.wikipedia.org article
   * (see docs/SOURCES.md). Left out when no article was found: then nothing is shown.
   */
  km?: string;
  kind: PlaceKind;
  region: RegionId;
  country: Country;
  lat: number;
  lng: number;
  image: ImageKey;
  /** One factual line: what this point is, for travellers. */
  blurb: string;
  /** "Around": 1–2 lines max. The subject stays the trip. */
  around?: string;
  /**
   * 12Go location slug used by /go (https://12go.asia/en/travel/<from>/<to>).
   * Defaults to `id`. 12Go answers bots with a wall, so slugs cannot be checked from here:
   * the README lists the ones to test by clicking.
   */
  tg?: string;
  /** Popular starting point, offered first in the planner */
  gateway?: boolean;
}

export const regions: Record<RegionId, { name: string; blurb: string }> = {
  "phnom-penh-mekong": { name: "Phnom Penh & Mekong", blurb: "The capital, its new airport, and the Mekong towns north to Kratie and Stung Treng." },
  "siem-reap-angkor": { name: "Siem Reap & Angkor", blurb: "The temple town and the new Siem Reap–Angkor airport, 50 km out." },
  northwest: { name: "Northwest", blurb: "Battambang, by road or by boat across the Tonle Sap." },
  "south-coast": { name: "South coast & islands", blurb: "Sihanoukville and its ferries, the Koh Rong islands, Kampot, Kep and Rabbit Island." },
  northeast: { name: "Northeast", blurb: "Ratanakiri and Mondulkiri: long road days to the hills." },
  borders: { name: "Borders", blurb: "Across the land borders: Ho Chi Minh City, Hà Tiên, Phú Quốc, Châu Đốc, the 4,000 Islands, and Bangkok by air." },
};

export const countryName: Record<Country, string> = { KH: "Cambodia", TH: "Thailand", VN: "Vietnam", LA: "Laos" };

export const places: Place[] = [
  // ── Phnom Penh & Mekong ───────────────────────────────────────
  { id: "phnom-penh", code: "PNH", name: "Phnom Penh", km: "ភ្នំពេញ", kind: "city", region: "phnom-penh-mekong", country: "KH", lat: 11.5564, lng: 104.9282, image: "pp-riverside", gateway: true,
    blurb: "The capital, where the Mekong meets the Tonle Sap. Buses for every corner of the country, the railway station, and the boat to Vietnam.",
    around: "The Royal Palace and the riverside promenade face the water; the Central Market is a short tuk-tuk ride inland." },
  // KTI verified 2026-12-10 (Wikipedia, Techo International Airport): commercial operations from 9 September 2025,
  // replacing Phnom Penh International (PNH) for all commercial flights. Over 30 km south of the city.
  { id: "techo-airport", code: "KTI", name: "Techo International Airport", short: "Techo Airport", km: "អាកាសយានដ្ឋានអន្តរជាតិតេជោ", kind: "airport", region: "phnom-penh-mekong", country: "KH", lat: 11.3629, lng: 104.9166, image: "pp-palace", gateway: true, tg: "phnom-penh-airport",
    blurb: "Phnom Penh's airport since September 2025, over 30 km south of the city. It replaced the old Phnom Penh International (PNH) for every commercial flight." },
  { id: "kampong-cham", code: "KGC", name: "Kampong Cham", km: "ក្រុងកំពង់ចាម", kind: "town", region: "phnom-penh-mekong", country: "KH", lat: 11.9934, lng: 105.4635, image: "mekong-kampong-cham",
    blurb: "Mekong riverside town north-east of the capital, the first stop on the road to Kratie." },
  { id: "kratie", code: "KRT", name: "Kratie", km: "ក្រុងក្រចេះ", kind: "town", region: "phnom-penh-mekong", country: "KH", lat: 12.4881, lng: 106.0188, image: "mekong-boat",
    blurb: "Mekong town where people stop for the Irrawaddy dolphins, which live in deep pools of the river between Kratie and Stung Treng." },
  { id: "stung-treng", code: "STG", name: "Stung Treng", km: "ក្រុងស្ទឹងត្រែង", kind: "town", region: "phnom-penh-mekong", country: "KH", lat: 13.5259, lng: 105.9683, image: "mekong-boat",
    blurb: "Quiet town on the Mekong, the last stop before the Lao border and the road east to Ratanakiri." },

  // ── Siem Reap & Angkor ────────────────────────────────────────
  { id: "siem-reap", code: "REP", name: "Siem Reap", km: "ក្រុងសៀមរាប", kind: "city", region: "siem-reap-angkor", country: "KH", lat: 13.3633, lng: 103.856, image: "angkor-wat", gateway: true,
    blurb: "The town for the temples of Angkor. Buses to Phnom Penh, Battambang and the coast; boats across the Tonle Sap in the wet season.",
    around: "Angkor Wat is about 7 km north of town; Pub Street and the Old Market are the centre." },
  // SAI verified 2026-12-10 (Wikipedia, Siem Reap–Angkor International Airport): opened 16 October 2023,
  // replacing Siem Reap International (REP). About 50 km east of Siem Reap.
  { id: "siem-reap-airport", code: "SAI", name: "Siem Reap–Angkor International Airport", short: "Siem Reap Airport", km: "អាកាសយានដ្ឋានអន្តរជាតិសៀមរាប-អង្គរ", kind: "airport", region: "siem-reap-angkor", country: "KH", lat: 13.3753, lng: 104.2208, image: "angkor-gate", gateway: true, tg: "siem-reap-airport",
    blurb: "Siem Reap's airport since October 2023, about 50 km east of town. It replaced the old airport (REP) next to the temples." },

  // ── Northwest ─────────────────────────────────────────────────
  { id: "battambang", code: "BBM", name: "Battambang", km: "ក្រុងបាត់ដំបង", kind: "city", region: "northwest", country: "KH", lat: 13.0957, lng: 103.2022, image: "battambang-tower",
    blurb: "Riverside town of colonial shophouses, reached by bus, by the daily train from Phnom Penh, or by boat from Siem Reap.",
    around: "Phnom Sampov and the bamboo train are short tuk-tuk rides out of town." },

  // ── South coast & islands ─────────────────────────────────────
  { id: "sihanoukville", code: "SHV", name: "Sihanoukville", km: "ក្រុងព្រះសីហនុ", kind: "city", region: "south-coast", country: "KH", lat: 10.6253, lng: 103.5234, image: "koh-rong-sunset", gateway: true,
    blurb: "Port city and the jumping-off point for the islands. Ferries to Koh Rong and Koh Rong Samloem, the train and the expressway to Phnom Penh." },
  // KOS verified 2026-12-10 (Wikipedia, Sihanouk International Airport): IATA KOS, about 20 km east of the city.
  { id: "sihanoukville-airport", code: "KOS", name: "Sihanouk International Airport", short: "Sihanoukville Airport", km: "អាកាសយានដ្ឋានអន្តរជាតិក្រុងព្រះសីហនុ", kind: "airport", region: "south-coast", country: "KH", lat: 10.5797, lng: 103.6366, image: "koh-rong-sunset", tg: "sihanoukville-airport",
    blurb: "Sihanoukville's airport, about 20 km east of the city." },
  { id: "koh-rong", code: "KRG", name: "Koh Rong", short: "Koh Rong", km: "កោះរ៉ុង", kind: "island", region: "south-coast", country: "KH", lat: 10.7175, lng: 103.2433, image: "koh-rong-sunset",
    blurb: "The larger of the two islands off Sihanoukville. Most ferries land at Koh Touch; some call at Long Set and Sok San beaches.",
    around: "Koh Touch is the village by the main pier; Long Set beach is a walk south." },
  { id: "koh-rong-samloem", code: "KRS", name: "Koh Rong Samloem", km: "កោះរុងសំឡឹម", kind: "island", region: "south-coast", country: "KH", lat: 10.5878, lng: 103.3006, image: "krs-palms",
    blurb: "The quieter island south of Koh Rong. Ferries land at Saracen Bay and M'Pai Bay.",
    around: "Saracen Bay on the east coast has the main pier; M'Pai Bay is the village at the north tip." },
  { id: "kampot", code: "KPT", name: "Kampot", km: "ក្រុងកំពត", kind: "town", region: "south-coast", country: "KH", lat: 10.6104, lng: 104.1815, image: "kampot-river", gateway: true,
    blurb: "Riverside town below the Bokor hills, on the railway between Phnom Penh and Sihanoukville. Vans run on to Kep and Hà Tiên.",
    around: "Pepper farms and the salt fields lie between Kampot and Kep." },
  { id: "kep", code: "KEP", name: "Kep", km: "ក្រុងកែប", kind: "town", region: "south-coast", country: "KH", lat: 10.4829, lng: 104.3167, image: "kep-pier",
    blurb: "Small seaside town 21 km from Kampot, known for its crab market. Boats to Rabbit Island leave from the pier." },
  { id: "koh-tonsay", code: "TSY", name: "Koh Tonsay (Rabbit Island)", short: "Rabbit Island", km: "កោះទន្សាយ", kind: "island", region: "south-coast", country: "KH", lat: 10.4495, lng: 104.2858, image: "kep-pier",
    blurb: "Small island off Kep, reached by boat from the Kep pier." },

  // ── Northeast ─────────────────────────────────────────────────
  { id: "banlung", code: "BLG", name: "Banlung", km: "ក្រុងបានលុង", kind: "town", region: "northeast", country: "KH", lat: 13.7394, lng: 106.9873, image: "mekong-kampong-cham",
    blurb: "Capital of Ratanakiri province, in the hills of the far northeast." },
  { id: "sen-monorom", code: "SMR", name: "Sen Monorom", km: "សែនមនោរម្យ", kind: "town", region: "northeast", country: "KH", lat: 12.4558, lng: 107.1881, image: "mekong-kampong-cham",
    blurb: "Capital of Mondulkiri province, on the plateau of the far east." },

  // ── Across the borders ────────────────────────────────────────
  { id: "bangkok", code: "BKK", name: "Bangkok", km: "បាងកក", kind: "city", region: "borders", country: "TH", lat: 13.7563, lng: 100.5018, image: "bangkok-wat-arun", gateway: true,
    blurb: "Thailand's capital. With every Thailand–Cambodia land crossing suspended, Bangkok is reached by air." },
  { id: "ho-chi-minh-city", code: "SGN", name: "Ho Chi Minh City", km: "ទីក្រុងហូជីមិញ", kind: "city", region: "borders", country: "VN", lat: 10.7676, lng: 106.6932, image: "mekong-boat", tg: "ho-chi-minh",
    blurb: "Vietnam's largest city, six hours by bus from Phnom Penh through the Bavet–Moc Bai border." },
  { id: "ha-tien", code: "HTN", name: "Hà Tiên", kind: "town", region: "borders", country: "VN", lat: 10.3833, lng: 104.4833, image: "kep-pier",
    blurb: "Vietnamese border town on the coast, with fast ferries to Phú Quốc. Vans cross to Kampot and Kep through Prek Chak." },
  { id: "phu-quoc", code: "PQC", name: "Phú Quốc", kind: "island", region: "borders", country: "VN", lat: 10.2899, lng: 103.984, image: "krs-palms",
    blurb: "Vietnamese island in the Gulf of Thailand; fast ferries from Hà Tiên dock at Bãi Vòng port." },
  { id: "chau-doc", code: "CHD", name: "Châu Đốc", kind: "town", region: "borders", country: "VN", lat: 10.7071, lng: 105.1178, image: "mekong-boat",
    blurb: "Mekong Delta town in Vietnam, linked to Phnom Penh by a daily boat through the Kaam Samnor–Vinh Xuong border." },
  { id: "don-det", code: "DDT", name: "Don Det (4,000 Islands)", short: "Don Det", km: "ដនដេត", kind: "island", region: "borders", country: "LA", lat: 13.9667, lng: 105.9167, image: "mekong-boat",
    blurb: "Mekong island in southern Laos, among the 4,000 Islands. Vans from Stung Treng cross at Trapeang Kriel and finish by boat." },
];

export const placeById = new Map(places.map((p) => [p.id, p]));
export const getPlace = (id: string) => {
  const p = placeById.get(id);
  if (!p) throw new Error(`Unknown place: ${id}`);
  return p;
};
export const tgSlug = (p: Place) => p.tg ?? p.id;
