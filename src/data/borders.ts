/**
 * The six land gates of the network. Opening hours appear only where a source gives them;
 * no visa advice beyond a link to the official Cambodian e-visa site.
 */
import type { Country } from "./places";

export interface Border {
  id: string;
  /** Cambodian post */
  kh: string;
  /** Neighbour's post */
  other: string;
  country: Exclude<Country, "KH">;
  /** where it leads, for the /borders index */
  toward: string;
  gate: "West" | "Southwest" | "East" | "South" | "Mekong" | "North";
  status: "open" | "suspended";
  /** one or two sentences, sourced */
  status_note: string;
  /** "where you change bus", sourced */
  how: string;
  /** opening hours, only if sourced */
  hours?: string;
  lat: number;
  lng: number;
  /** keys of docs/SOURCES.md */
  sources: string[];
}

export const EVISA_URL = "https://www.evisa.gov.kh/";

const THAI_SUSPENDED =
  "Every land crossing between Cambodia and Thailand has been suspended since June 2025. The UK Foreign Office advice, updated on 18 November 2026, still lists them as suspended and advises against all but essential travel within 20 km of the border.";

export const borders: Border[] = [
  {
    id: "poipet",
    kh: "Poipet",
    other: "Aranyaprathet (Ban Klong Luk)",
    country: "TH",
    toward: "Bangkok",
    gate: "West",
    status: "suspended",
    status_note: THAI_SUSPENDED,
    how: "Before the closure, trains from Bangkok ran to Ban Klong Luk, 200 m from the Thai post, and travellers walked across to Poipet for buses to Siem Reap. Until it reopens, Bangkok and Siem Reap are linked by air only.",
    lat: 13.6604,
    lng: 102.5555,
    sources: ["govuk-cambodia", "govuk-thailand", "seat61", "khmertimes-border"],
  },
  {
    id: "cham-yeam",
    kh: "Cham Yeam",
    other: "Hat Lek",
    country: "TH",
    toward: "Trat and Koh Chang",
    gate: "Southwest",
    status: "suspended",
    status_note: THAI_SUSPENDED,
    how: "The coastal crossing between Koh Kong and Trat province. No route through it is listed while it stays closed.",
    lat: 11.6253,
    lng: 102.9131,
    sources: ["govuk-cambodia", "govuk-thailand"],
  },
  {
    id: "bavet",
    kh: "Bavet",
    other: "Moc Bai",
    country: "VN",
    toward: "Ho Chi Minh City",
    gate: "East",
    status: "open",
    status_note: "Open: cross-border buses run daily between Phnom Penh and Ho Chi Minh City through Bavet.",
    how: "You stay on the same bus. Everyone gets off at the border for the Cambodian exit stamp, then gets back on and is taken through Vietnamese immigration.",
    lat: 11.0805,
    lng: 106.1585,
    sources: ["giantibis"],
  },
  {
    id: "prek-chak",
    kh: "Prek Chak",
    other: "Xà Xía",
    country: "VN",
    toward: "Hà Tiên and Phú Quốc",
    gate: "South",
    status: "open",
    status_note: "Open, in daytime only: minivans between Kampot and Hà Tiên are listed for November 2026.",
    how: "Minivans run through from Kampot (and Kep) to Hà Tiên; you get off at each post for the formalities, then carry on in the same van.",
    lat: 10.4318,
    lng: 104.4512,
    sources: ["vietnamtourism-ht-kpt", "goasia-kpt-prekchak"],
  },
  {
    id: "kaam-samnor",
    kh: "Kaam Samnor",
    other: "Vinh Xuong",
    country: "VN",
    toward: "Châu Đốc and the Mekong Delta",
    gate: "Mekong",
    status: "open",
    status_note: "Open: the Hàng Châu express boat crosses here once a day in each direction.",
    how: "The boat stops on each side of the border; passengers get off for the passport checks while the crew handles the paperwork collected at the start.",
    lat: 10.9333,
    lng: 105.1667,
    sources: ["vietnamcoracle-boat"],
  },
  {
    id: "trapeang-kriel",
    kh: "Trapeang Kriel",
    other: "Nong Nok Khiene",
    country: "LA",
    toward: "Don Det and the 4,000 Islands",
    gate: "North",
    status: "open",
    status_note: "Open: shared vans from Stung Treng to the 4,000 Islands are listed for November 2026.",
    how: "You leave Cambodia at Trapeang Kriel and walk across to Nong Nok Khiene; the van carries on to the riverbank, where a longtail boat takes you to the islands.",
    hours: "Lao post: 06:00–18:00 (Lao Department of Immigration, via GoAsia, November 2026). Cambodian post: not published.",
    lat: 14.0006,
    lng: 105.9408,
    sources: ["goasia-stg-ddt"],
  },
];

export const borderById = new Map(borders.map((b) => [b.id, b]));
