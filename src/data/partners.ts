/**
 * Secondary partners. They never appear on route pages: only in the discreet "Before you go" box
 * on destination pages and on /about. Every link goes through /go/p/<partner>, which redirects (302).
 * The promo field stays empty until a khroutes-specific code exists (ThailandVoyager's codes are not used here).
 */
export type PartnerId = "trip-hotels" | "trip-flights" | "getyourguide" | "holafly" | "safetywing" | "revolut";

export interface Partner {
  id: PartnerId;
  name: string;
  what: string;
  promo: string;
}

export const partners: Record<PartnerId, Partner> = {
  "trip-hotels": { id: "trip-hotels", name: "Trip.com", what: "Hotels", promo: "" },
  "trip-flights": { id: "trip-flights", name: "Trip.com", what: "Flights", promo: "" },
  getyourguide: { id: "getyourguide", name: "GetYourGuide", what: "Tours and tickets", promo: "" },
  holafly: { id: "holafly", name: "Holafly", what: "Cambodia eSIM", promo: "" },
  safetywing: { id: "safetywing", name: "SafetyWing", what: "Travel medical insurance", promo: "" },
  revolut: { id: "revolut", name: "Revolut", what: "Card for spending abroad", promo: "" },
};

const TRIP = "locale=en-US&Allianceid=10651481&SID=332463916&trip_sub1=khroutes";

/** Builds the partner URL. `q` is the city (hotels, tours) or "IATA-IATA" (flights). */
export function partnerTarget(id: string, q: string | null): string | null {
  const city = (q ?? "").replace(/[^A-Za-z .'-]/g, "").slice(0, 40);
  switch (id) {
    case "trip-hotels":
      // "<City> Cambodia" (the spec's keyword); places across the border already carry their own country
      return `https://www.trip.com/hotels/list?keyword=${encodeURIComponent(/ (Cambodia|Thailand|Vietnam|Laos)$/.test(city) ? city : `${city || "Phnom Penh"} Cambodia`)}&${TRIP}`;
    case "trip-flights": {
      const m = /^([A-Z]{3})-([A-Z]{3})$/.exec(q ?? "");
      return m ? `https://www.trip.com/flights/?dcity=${m[1]}&acity=${m[2]}&${TRIP}` : `https://www.trip.com/flights/?${TRIP}`;
    }
    case "getyourguide":
      return `https://www.getyourguide.com/s/?q=${encodeURIComponent(city || "Cambodia")}&locale=en-US&partner_id=NIMERYY&cmp=khroutes`;
    case "holafly":
      return `https://holafly.sjv.io/c/7858232/3856277/24764?u=${encodeURIComponent("https://esim.holafly.com/esim-cambodia/")}&subId1=khroutes`;
    case "safetywing":
      return "https://safetywing.com/nomad-insurance?referenceID=26009330";
    case "revolut":
      return "https://revolut.com/referral/?referral-code=kylianup82!SEP2-26-AR-BOOST&geo-redirect";
    default:
      return null;
  }
}

/** Where flying is a real option, for the Trip.com flights link: destination id → [from IATA, to IATA]. */
export const flightPairs: Record<string, [string, string][]> = {
  "siem-reap": [["KTI", "SAI"], ["BKK", "SAI"]],
  "phnom-penh": [["SAI", "KTI"]],
  sihanoukville: [["KTI", "KOS"], ["SAI", "KOS"]],
};

/** Internal URL of a secondary partner link */
export const partnerHref = (id: PartnerId, q?: string) => `/go/p/${id}${q ? `?q=${encodeURIComponent(q)}` : ""}`;
