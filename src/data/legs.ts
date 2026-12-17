/**
 * The leg graph. One entry = one origin/destination pair, published in both directions.
 *
 * Editorial rules (README, docs/SOURCES.md):
 *  - Durations are typical ranges taken from a named source (operator, Royal Railway timetable,
 *    or a dated route guide). No source, no duration: the option is left out.
 *  - Frequencies only when a source gives them. Operators only when a source names them.
 *  - No fare is printed unless checked: `fromUsd` together with `checked` (YYYY-MM). There is none today,
 *    so every page says "Live on 12Go".
 *  - `seasonal` marks boats that only run (or only run well) part of the year, with the sourced period.
 *    Seasonal options never set the headline time of a leg.
 *  - `sources` lists keys of docs/SOURCES.md.
 */
export type Mode = "bus" | "van" | "train" | "ferry" | "flight" | "transfer";

export interface LegOption {
  modes: Mode[];
  label?: string;
  operators?: string[];
  /** typical duration range in minutes */
  minutes: [number, number];
  frequency?: string;
  note?: string;
  /** "Wet season, June to November": shown as a tag, and the option is ignored for headline times */
  seasonal?: string;
  fromUsd?: number;
  checked?: string;
}

export interface Leg {
  a: string;
  b: string;
  options: LegOption[];
  /** where and how to buy */
  buy: string[];
  /** short, practical notes */
  tips?: string[];
  /** direction-specific overrides of `buy` / `tips` when going b → a */
  reverse?: { buy?: string[]; tips?: string[] };
  /** id of the land border crossed (src/data/borders.ts) */
  border?: string;
  /** 12Go slugs to use instead of the places' own (flights are listed between cities on 12Go) */
  tg?: [string, string];
  /** keys of docs/SOURCES.md */
  sources: string[];
}

const H = 60;

export const legs: Leg[] = [
  // ── Airports ──────────────────────────────────────────────────
  {
    a: "techo-airport", b: "phnom-penh",
    options: [
      { modes: ["transfer"], label: "Taxi or ride-hailing car", minutes: [30, H], frequency: "On demand", note: "Taxis wait outside arrivals; Grab and PassApp also pick up at the airport." },
      { modes: ["bus"], label: "Airport Express Bus", operators: ["Phnom Penh City Bus"], minutes: [1.5 * H, 2 * H], frequency: "Daily, 05:30–23:30", note: "Runs to Kouch Kanong Circle bus station, with a stop at Canadia Garden, in front of the railway station." },
      { modes: ["transfer"], label: "Tuk-tuk", minutes: [H, H], frequency: "On demand" },
    ],
    buy: ["Taxi and car-hire counters are in the arrivals hall; check the rates displayed at the taxi stand.", "The Airport Express Bus stop is just outside arrivals, to the left as you exit the terminal."],
    tips: ["The airport is over 30 km south of the city: allow for traffic, especially at rush hour.", "Booking a car ahead is worth it for a late-night landing."],
    reverse: { buy: ["Grab or PassApp from your hotel, or the Airport Express Bus from Kouch Kanong Circle or Canadia Garden."], tips: ["Leave early: the drive to Techo is longer than to the old airport, and rush-hour traffic adds time."] },
    sources: ["techo-official", "wiki-kti", "gecko-kti", "cambopedia-kti"],
  },
  {
    a: "siem-reap-airport", b: "siem-reap",
    options: [
      { modes: ["bus"], label: "Airport shuttle bus", minutes: [H, 1.5 * H], note: "Drops in the centre of town on 7 Makara Street, within walking distance of the Old Market area." },
      { modes: ["transfer"], label: "Taxi or minivan", minutes: [50, H], frequency: "Cars from 06:30 to 23:00", note: "Fixed rates to the city, booked at the transportation desk." },
      { modes: ["transfer"], label: "Tuk-tuk", minutes: [1.5 * H, 1.5 * H], frequency: "On demand" },
    ],
    buy: ["Shuttle tickets: the counter is on the ground floor, to your left as you walk out of the terminal.", "Taxis and minivans: the transportation desk next to it, at set prices."],
    tips: ["The airport is about 50 km east of Siem Reap, not next to the temples like the old one.", "Shuttle times change with the season: check them before you land."],
    reverse: { buy: ["Shuttle tickets are sold at the station on 7 Makara Street when you board.", "Hotels, Grab and tuk-tuk drivers in town all do the airport run."], tips: ["Allow at least 1h30 from town to the terminal on top of check-in."] },
    sources: ["helloangkor-sai", "movetocambodia-sai", "wiki-sai"],
  },
  {
    a: "sihanoukville-airport", b: "sihanoukville",
    options: [
      { modes: ["transfer"], label: "Taxi or private car", minutes: [35, 35], frequency: "On demand" },
      { modes: ["transfer"], label: "Tuk-tuk", minutes: [45, H], frequency: "On demand" },
    ],
    buy: ["Taxis and tuk-tuks wait outside arrivals; agree the fare before you leave."],
    tips: ["The airport is about 20 km east of the city."],
    sources: ["gecko-kos", "wiki-kos"],
  },

  // ── Flights ───────────────────────────────────────────────────
  {
    a: "techo-airport", b: "siem-reap-airport",
    options: [{ modes: ["flight"], label: "Flight", minutes: [55, 55], note: "Time in the air. Both airports are far out of town: add the transfers at each end." }],
    buy: ["Book online; compare times and airlines on 12Go."],
    tips: ["Door to door, flying takes about as long as the bus once both airport transfers are counted."],
    tg: ["phnom-penh", "siem-reap"],
    sources: ["gecko-pp-sr"],
  },
  {
    a: "bangkok", b: "siem-reap-airport",
    options: [{ modes: ["flight"], label: "Flight", minutes: [H, H], note: "Time in the air. Check which Bangkok airport your flight uses." }],
    buy: ["Book online; compare times and airlines on 12Go."],
    tips: ["Every Thailand–Cambodia land crossing is suspended (see Border crossing below): flying is the way between the two countries for now."],
    border: "poipet",
    tg: ["bangkok", "siem-reap"],
    sources: ["gecko-bkk-sr", "govuk-cambodia"],
  },
  {
    a: "techo-airport", b: "sihanoukville-airport",
    options: [{ modes: ["flight"], label: "Flight", minutes: [35, 35], note: "Time in the air." }],
    buy: ["Book online; compare times and airlines on 12Go."],
    tg: ["phnom-penh", "sihanoukville"],
    sources: ["gecko-pp-shv"],
  },
  {
    a: "siem-reap-airport", b: "sihanoukville-airport",
    options: [{ modes: ["flight"], label: "Flight", minutes: [70, 70], note: "Time in the air." }],
    buy: ["Book online; compare times and airlines on 12Go."],
    tg: ["siem-reap", "sihanoukville"],
    sources: ["gecko-sr-shv"],
  },

  // ── The triangle ──────────────────────────────────────────────
  {
    a: "phnom-penh", b: "siem-reap",
    options: [
      { modes: ["bus"], label: "Day bus", operators: ["Giant Ibis", "and others"], minutes: [5.5 * H, 7.5 * H], frequency: "Giant Ibis alone runs 3 day buses a day", note: "Giant Ibis gives 6 hours; other companies 5h30 to 7h30." },
      { modes: ["bus"], label: "Night sleeper bus", operators: ["Giant Ibis"], minutes: [6 * H, 6 * H], frequency: "2 a night with Giant Ibis", note: "Flat beds and an on-board toilet; no bathroom stops." },
      { modes: ["van"], label: "Shared minivan", minutes: [5.5 * H, 6 * H] },
      { modes: ["ferry"], label: "Boat across the Tonle Sap", operators: ["Cambodia River Express"], minutes: [7 * H, 8 * H], frequency: "Tuesdays and Saturdays", seasonal: "Wet season only, June to November", note: "Leaves from the main pier on Sisowath Quay, when the water is high enough." },
    ],
    buy: ["Buy online ahead for a choice of seats; bus companies leave from their own offices, so check the address on the ticket.", "Night buses: no hotel pick-up, make your own way to the terminal."],
    tips: ["Flying (Techo to Siem Reap Airport) is 55 minutes in the air, but both airports are far from town.", "Siem Reap has no single bus station: each company drops at its own office."],
    sources: ["giantibis", "gecko-pp-sr"],
  },
  {
    a: "phnom-penh", b: "sihanoukville",
    options: [
      { modes: ["bus"], label: "Bus on the expressway", operators: ["Giant Ibis", "and others"], minutes: [2.75 * H, 4.5 * H], note: "Giant Ibis gives 4 hours." },
      { modes: ["van"], label: "Shared minivan", minutes: [3 * H, 3.5 * H] },
      { modes: ["train"], label: "Train (Southern Line)", operators: ["Royal Railway"], minutes: [6.5 * H, 6.5 * H], frequency: "1 a day each way", note: "Calls at Takeo and Kampot. Leaves Phnom Penh in the morning, Sihanoukville in the afternoon." },
    ],
    buy: ["Bus and van: online ahead, or at the company offices.", "Train: Royal Railway's online booking, or the station; tickets go on sale a week ahead and weekend trains sell out."],
    tips: ["Going to the islands? The ferries leave from Sihanoukville: arrive the day before for a morning boat."],
    sources: ["giantibis", "gecko-pp-shv", "seat61"],
  },
  {
    a: "phnom-penh", b: "kampot",
    options: [
      { modes: ["van"], label: "Shared minivan", minutes: [145, 3 * H] },
      { modes: ["bus"], label: "Bus", operators: ["Giant Ibis", "and others"], minutes: [3 * H, 4 * H], frequency: "Giant Ibis: 2 a day from Phnom Penh, 3 back" },
      { modes: ["train"], label: "Train (Southern Line)", operators: ["Royal Railway"], minutes: [220, 255], frequency: "1 a day each way" },
    ],
    buy: ["Vans and buses: book a day ahead in high season.", "Train: Royal Railway's online booking or the station; the Kampot ticket office is closed on Tuesdays."],
    tips: ["Kep is 30 minutes further on by van or tuk-tuk."],
    sources: ["gecko-pp-kampot", "giantibis", "seat61"],
  },
  {
    a: "phnom-penh", b: "kep",
    options: [{ modes: ["bus"], label: "Bus", operators: ["Giant Ibis", "and others"], minutes: [3.75 * H, 4.5 * H], frequency: "Giant Ibis: 2 a day each way" }],
    buy: ["Book online ahead, or at the bus company office."],
    tips: ["Many buses to Kep call at Kampot first."],
    sources: ["gecko-pp-kep", "giantibis"],
  },
  {
    a: "siem-reap", b: "sihanoukville",
    options: [{ modes: ["bus"], label: "Night sleeper bus", operators: ["Giant Ibis"], minutes: [11 * H, 11 * H], frequency: "1 a night with Giant Ibis", note: "Through Phnom Penh, with beds and an on-board toilet." }],
    buy: ["Book online ahead; no hotel pick-up for night buses."],
    tips: ["Flying Siem Reap Airport to Sihanoukville Airport is 1h10 in the air, then 35 minutes into town."],
    sources: ["giantibis", "gecko-sr-shv"],
  },
  {
    a: "siem-reap", b: "kampot",
    options: [{ modes: ["bus"], label: "Night sleeper bus", operators: ["Giant Ibis"], minutes: [11 * H, 11 * H], frequency: "1 a night with Giant Ibis" }],
    buy: ["Book online ahead; no hotel pick-up for night buses."],
    sources: ["giantibis"],
  },

  // ── Northwest ─────────────────────────────────────────────────
  {
    a: "siem-reap", b: "battambang",
    options: [
      { modes: ["van"], label: "Shared minivan", minutes: [3 * H, 3.5 * H] },
      { modes: ["bus"], label: "Bus", operators: ["Giant Ibis", "and others"], minutes: [3 * H, 4 * H], frequency: "Giant Ibis: 2 a day each way" },
      { modes: ["ferry"], label: "Boat across the Tonle Sap", minutes: [4.25 * H, 7 * H], seasonal: "Smoothest from August to February", note: "From Chong Kneas pier, south of Siem Reap. Taken for the floating villages, not for speed: it usually takes 6 to 7 hours." },
    ],
    buy: ["Bus and van: online ahead, or through your guesthouse.", "Boat: book the day before; the tuk-tuk to Chong Kneas pier is extra."],
    tips: ["Each bus company uses its own office as the departure point: check the address."],
    sources: ["gecko-sr-btb", "giantibis"],
  },
  {
    a: "phnom-penh", b: "battambang",
    options: [
      { modes: ["bus"], label: "Bus", operators: ["Giant Ibis", "Virak Buntham", "and others"], minutes: [4 * H, 6.5 * H], note: "Giant Ibis gives 4h30." },
      { modes: ["train"], label: "Train (Northern Line)", operators: ["Royal Railway"], minutes: [390, 410], frequency: "1 a day each way", note: "Morning from Phnom Penh, afternoon from Battambang. Trains often run late." },
    ],
    buy: ["Bus: online ahead or at the company offices.", "Train: Royal Railway's online booking or the station, open 08:00–16:30 on weekdays in Phnom Penh."],
    tips: ["The line on to Poipet and the Thai border is still suspended."],
    sources: ["gecko-pp-btb", "giantibis", "seat61"],
  },

  // ── South coast & islands ─────────────────────────────────────
  {
    a: "sihanoukville", b: "koh-rong",
    options: [{ modes: ["ferry"], label: "Speed ferry", operators: ["Romny Tour Express", "Island Speed Ferry", "Buva Sea"], minutes: [45, 65], note: "Most boats land at Koh Touch; some call at Long Set and Sok San beaches." }],
    buy: ["Book online the day before in high season; the ticket names the pier, check it.", "Boats to Koh Touch leave from Serendipity pier; others from the Autonomous Port."],
    tips: ["Boats are delayed or cancelled in storms and high swells. Avoid any boat that looks overloaded."],
    sources: ["gecko-shv-kr", "goasia-shv-kr", "govuk-cambodia"],
  },
  {
    a: "sihanoukville", b: "koh-rong-samloem",
    options: [
      { modes: ["ferry"], label: "Speed ferry", operators: ["Speed Ferry Cambodia", "Romny Tour Express", "Island Speed Ferry", "Buva Sea"], minutes: [45, 70], note: "Boats land at Saracen Bay or M'Pai Bay: check which one you need." },
      { modes: ["ferry"], label: "Slow cargo boat", minutes: [3 * H, 4 * H], note: "To Saracen Bay; often leaves later than scheduled, once the cargo is loaded." },
    ],
    buy: ["Book online ahead; tickets name the pier on both sides."],
    tips: ["Boats are delayed or cancelled in storms and high swells. Avoid any boat that looks overloaded."],
    sources: ["gecko-shv-krs", "govuk-cambodia"],
  },
  {
    a: "koh-rong", b: "koh-rong-samloem",
    options: [{ modes: ["ferry"], label: "Inter-island boat", operators: ["Romny Tour Express"], minutes: [10, 50], frequency: "Daily", note: "Time depends on the pier and the beach you land on." }],
    buy: ["Book a day ahead online or at the pier offices."],
    tips: ["Koh Rong has several piers: check which one your boat leaves from."],
    sources: ["goasia-kr-krs"],
  },
  {
    a: "kampot", b: "sihanoukville",
    options: [
      { modes: ["train"], label: "Train (Southern Line)", operators: ["Royal Railway"], minutes: [132, 154], frequency: "1 a day each way" },
      { modes: ["van"], label: "Shared minivan", minutes: [2.5 * H, 2.5 * H], frequency: "4 a day from Sihanoukville" },
      { modes: ["bus"], label: "Bus", minutes: [2.5 * H, 3 * H] },
    ],
    buy: ["Train: Royal Railway's online booking or the station.", "Vans and buses: online ahead, or through your guesthouse."],
    tips: ["Ask where the van drops you in Kampot: it is not always the centre."],
    sources: ["goasia-kpt-shv", "goasia-shv-kpt"],
  },
  {
    a: "kampot", b: "kep",
    options: [
      { modes: ["van"], label: "Shared minivan", minutes: [30, H] },
      { modes: ["transfer"], label: "Tuk-tuk or taxi", minutes: [30, 30], frequency: "On demand" },
      { modes: ["train"], label: "Train (Southern Line)", operators: ["Royal Railway"], minutes: [30, 30], frequency: "1 a day each way" },
    ],
    buy: ["Vans: through your guesthouse, or online. Tuk-tuks: anywhere in town."],
    sources: ["goasia-kpt-kep", "gecko-kpt-kep"],
  },
  {
    a: "kep", b: "koh-tonsay",
    options: [
      {
        modes: ["ferry"],
        label: "Scheduled boat",
        minutes: [20, 30],
        frequency: "2 a day from Kep (09:00, 13:00), back at 15:00 or 16:00",
        note: "From Rabbit Island Pier, on the Kep mainland. Private boats can also be hired at the ticket office.",
      },
    ],
    buy: ["Return tickets at the Koh Tonsay boat ticket office on Rabbit Island Pier, or through guesthouses in Kep."],
    tips: ["Check which boat back your ticket is for when you buy it: times can change, so confirm them at the pier."],
    reverse: {
      buy: ["The boat back is part of the return ticket bought in Kep."],
      tips: ["Boats back leave at 15:00 or 16:00: check which one your ticket is for."],
    },
    sources: ["kep-cambodia", "lonelyplanet-tonsay"],
  },

  // ── Mekong & northeast ────────────────────────────────────────
  {
    a: "phnom-penh", b: "kampong-cham",
    options: [
      { modes: ["van"], label: "Minivan", minutes: [2 * H, 3.5 * H] },
      { modes: ["bus"], label: "Bus", minutes: [2 * H, 3 * H] },
    ],
    buy: ["Book online ahead, or at the company offices."],
    sources: ["goasia-pp-kgc"],
  },
  {
    a: "phnom-penh", b: "kratie",
    options: [
      { modes: ["van"], label: "Minivan", minutes: [3.5 * H, 6 * H] },
      { modes: ["bus"], label: "Bus", minutes: [4.5 * H, 5.75 * H] },
    ],
    buy: ["Book online ahead, or at the company offices."],
    tips: ["Avoid travelling after dark where you can."],
    sources: ["goasia-pp-krt"],
  },
  {
    a: "kratie", b: "stung-treng",
    options: [{ modes: ["bus"], label: "Bus", minutes: [2.25 * H, 2.25 * H], note: "On National Highway 7, newly paved." }],
    buy: ["Book online ahead, or at the departure point in Kratie."],
    sources: ["goasia-krt-stg"],
  },
  {
    a: "phnom-penh", b: "stung-treng",
    options: [
      { modes: ["bus"], label: "Bus", minutes: [6.75 * H, 9 * H] },
      { modes: ["van"], label: "Luxury van", minutes: [6.75 * H, 6.75 * H] },
    ],
    buy: ["Book online ahead; luggage space in vans is limited."],
    sources: ["goasia-pp-stg"],
  },
  {
    a: "siem-reap", b: "stung-treng",
    options: [
      { modes: ["bus"], label: "Bus", minutes: [5 * H, 5 * H] },
      { modes: ["van"], label: "Minivan", minutes: [5 * H, 5 * H] },
    ],
    buy: ["Book online ahead; some operators leave from their own office."],
    sources: ["goasia-sr-stg"],
  },
  {
    a: "stung-treng", b: "banlung",
    options: [{ modes: ["bus"], label: "Small coach", minutes: [2 * H, 2 * H] }],
    buy: ["Book online ahead and confirm the meeting point in writing."],
    sources: ["goasia-stg-blg"],
  },
  {
    a: "phnom-penh", b: "banlung",
    options: [
      { modes: ["van"], label: "Shared van", minutes: [8 * H, 10.5 * H] },
      { modes: ["bus"], label: "Bus, day or sleeper", minutes: [8.5 * H, 10 * H] },
    ],
    buy: ["Book online ahead."],
    sources: ["goasia-pp-blg"],
  },
  {
    a: "phnom-penh", b: "sen-monorom",
    options: [{ modes: ["bus", "van"], label: "Bus or minivan", operators: ["Kim Seng Express", "Virak Buntham", "and others"], minutes: [5 * H, 7 * H] }],
    buy: ["Book online ahead."],
    sources: ["northvietnam-pp-mdk"],
  },

  // ── Across the borders ────────────────────────────────────────
  {
    a: "phnom-penh", b: "ho-chi-minh-city",
    options: [{ modes: ["bus"], label: "Cross-border bus", operators: ["Giant Ibis", "and others"], minutes: [6 * H, 6 * H], frequency: "Giant Ibis alone runs 3 a day each way", note: "Through the Bavet–Moc Bai border; arrives on Pham Ngu Lao Street, District 1." }],
    buy: ["Book online ahead and have your Vietnam visa or exemption sorted before you board."],
    tips: ["At the border everyone leaves the bus for the exit stamp, then gets back on for Vietnamese immigration."],
    reverse: { buy: ["Book online ahead; check the Cambodian e-visa before you go."] },
    border: "bavet",
    sources: ["giantibis"],
  },
  {
    a: "siem-reap", b: "ho-chi-minh-city",
    options: [{ modes: ["bus"], label: "Night sleeper bus", operators: ["Giant Ibis"], minutes: [12 * H, 12 * H], frequency: "1 a day each way with Giant Ibis", note: "Overnight from Siem Reap, afternoon from Ho Chi Minh City; through the Bavet–Moc Bai border." }],
    buy: ["Book online ahead; no hotel pick-up for night buses."],
    tips: ["At the border everyone leaves the bus for the exit stamp, then gets back on for Vietnamese immigration."],
    border: "bavet",
    sources: ["giantibis"],
  },
  {
    a: "kampot", b: "ha-tien",
    options: [{ modes: ["van"], label: "Cross-border minivan", operators: ["Ha Tien Xanh", "and others"], minutes: [1.5 * H, 2 * H], frequency: "Several a day", note: "Through the Prek Chak–Xà Xía border, open in daytime only." }],
    buy: ["Book online ahead: seats sell out at weekends and on holidays.", "Confirm the pick-up point: some vans collect from hotels, others from an office."],
    tips: ["The border works in daytime only: take a morning van."],
    border: "prek-chak",
    tg: ["kampot", "ha-tien"],
    sources: ["vietnamtourism-ht-kpt", "goasia-kpt-prekchak"],
  },
  {
    a: "ha-tien", b: "phu-quoc",
    options: [
      { modes: ["ferry"], label: "Fast ferry", operators: ["Superdong"], minutes: [1.5 * H, 1.5 * H], note: "Docks at Bãi Vòng port, about half an hour by road from Dương Đông." },
      { modes: ["ferry"], label: "Car ferry", minutes: [3 * H, 3 * H], note: "Uses its own landing stages at both ends." },
    ],
    buy: ["Book online; the ticket names the pier on both sides."],
    tips: ["Sailings depend on the season and the weather."],
    sources: ["vietnamtourism-ht-pq"],
  },
  {
    a: "phnom-penh", b: "chau-doc",
    options: [
      { modes: ["ferry"], label: "Mekong express boat", operators: ["Hàng Châu"], minutes: [5.5 * H, 5.5 * H], frequency: "1 a day each way", note: "Including the border stops at Kaam Samnor and Vinh Xuong." },
      { modes: ["van"], label: "Minivan by road", minutes: [7.5 * H, 9.5 * H] },
    ],
    buy: ["Boat: book a day or two ahead. In Phnom Penh it leaves from the pier by the Titanic Restaurant; in Châu Đốc from the Victoria Hotel's jetty."],
    tips: ["Boat staff collect passports and paperwork at the start and handle both border posts."],
    border: "kaam-samnor",
    sources: ["vietnamcoracle-boat", "goasia-pp-chd"],
  },
  {
    a: "stung-treng", b: "don-det",
    options: [{ modes: ["van", "ferry"], label: "Shared van + longtail boat", minutes: [4 * H, 4 * H], frequency: "2 a day from Stung Treng", note: "Through the Trapeang Kriel–Nong Nok Khiene border; the ticket covers the boat to the islands." }],
    buy: ["Book online ahead; the ticket covers the van to the pier and the boat."],
    tips: ["The time depends on the queue at the border and on the boat connection."],
    border: "trapeang-kriel",
    sources: ["goasia-stg-ddt"],
  },
];
