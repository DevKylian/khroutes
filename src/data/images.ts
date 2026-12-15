// Photos from Unsplash (Unsplash License). Files live in /public/img as `<key>-1600.webp` and `<key>-800.webp`.
// Authors are kept here only: no photo credit is displayed anywhere on the site.
export type ImageKey =
  | "angkor-wat"
  | "angkor-sunrise"
  | "angkor-gate"
  | "angkor-aerial"
  | "pp-palace"
  | "pp-riverside"
  | "koh-rong-sunset"
  | "krs-palms"
  | "kampot-river"
  | "kampot-salt"
  | "kep-pier"
  | "mekong-boat"
  | "mekong-kampong-cham"
  | "battambang-tower"
  | "bangkok-wat-arun";

export interface Photo {
  alt: string;
  author: string;
  /** Unsplash photo page */
  url: string;
  /** focal point for object-position */
  focus?: string;
  /** intrinsic size of the 1600 file, for the width/height attributes (no layout shift) */
  w: number;
  h: number;
}

export const photos: Record<ImageKey, Photo> = {
  "angkor-wat": { alt: "Angkor Wat's five towers reflected in the pond in front of the temple", author: "Vicky T", url: "https://unsplash.com/photos/EY3tC81nFt0", focus: "52% 40%", w: 1600, h: 900 },
  "angkor-sunrise": { alt: "Silhouette of Angkor Wat and palm trees at sunrise, mirrored in still water", author: "Niels Baars", url: "https://unsplash.com/photos/ridd77X1G6Y", focus: "48% 55%", w: 1600, h: 1066 },
  "angkor-gate": { alt: "The stone face tower over the east gate of Angkor Thom, with the road running through it", author: "allPhoto Bangkok", url: "https://unsplash.com/photos/o4ispOaaO48", focus: "50% 45%", w: 1600, h: 1064 },
  "angkor-aerial": { alt: "Stone towers of an Angkor temple among trees", author: "Mario La Pergola", url: "https://unsplash.com/photos/T2-G15zcH2M", w: 1600, h: 1066 },
  "pp-palace": { alt: "The Royal Palace of Phnom Penh under a bright sky", author: "René DeAnda", url: "https://unsplash.com/photos/evxOM30A3Tk", focus: "50% 70%", w: 1600, h: 1200 },
  "pp-riverside": { alt: "The Phnom Penh skyline lit up at night across the river", author: "Tep Dara", url: "https://unsplash.com/photos/z0_qJKVqIfE", focus: "50% 60%", w: 1600, h: 900 },
  "koh-rong-sunset": { alt: "Sunset over the sea and a wet sand beach on Koh Rong", author: "Christian Holzinger", url: "https://unsplash.com/photos/TgVAjSAUszE", w: 1600, h: 1066 },
  "krs-palms": { alt: "Palm trees and a clear shallow bay on Koh Rong Samloem", author: "allPhoto Bangkok", url: "https://unsplash.com/photos/7vv9NRfc3BE", focus: "40% 60%", w: 1600, h: 934 },
  "kampot-river": { alt: "A boat on the Kampot river below the green Bokor hills", author: "Siborey Sean", url: "https://unsplash.com/photos/XrpE-fcUjaY", w: 1600, h: 1066 },
  "kampot-salt": { alt: "Workers carrying baskets across the salt fields near Kampot", author: "Niels Baars", url: "https://unsplash.com/photos/HWJE-tUkUpY", w: 1067, h: 1600 },
  "kep-pier": { alt: "A wooden pier running out to sea at sunset in Kep", author: "allPhoto Bangkok", url: "https://unsplash.com/photos/1fBXrSZ6vgo", focus: "50% 70%", w: 1200, h: 1600 },
  "mekong-boat": { alt: "A lone boat seen from above, sailing across the Mekong", author: "Hannah Wright", url: "https://unsplash.com/photos/ir8rtrmLkEk", w: 1600, h: 900 },
  "mekong-kampong-cham": { alt: "A small boat on the wide Mekong at Kampong Cham", author: "Lai Yan Chan", url: "https://unsplash.com/photos/Vin9LVV9cpU", w: 1600, h: 900 },
  "battambang-tower": { alt: "The Independence Monument of Battambang beside the Sangker river", author: "Siborey Sean", url: "https://unsplash.com/photos/w6l6Jv2c_S4", w: 1600, h: 1066 },
  "bangkok-wat-arun": { alt: "Wat Arun on the Chao Phraya river in Bangkok", author: "Anantachai Saothong", url: "https://unsplash.com/photos/0DKDTSFBXc8", w: 1600, h: 1066 },
};

export const img = (key: ImageKey, size: 800 | 1600 = 1600) => `/img/${key}-${size}.webp`;
