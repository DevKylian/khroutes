import type { ImageKey } from "./images";

export type TipIconKey = "phone" | "fare" | "ticket" | "night" | "bus" | "boat" | "motorbike" | "shield" | "health";

/** One tip as a card: a short title, the text, an icon. */
export interface Tip {
  h: string;
  p: string;
  icon: TipIconKey;
}

export interface QuestionSection {
  h: string;
  /** plain paragraphs; use `tips` when each paragraph is a separate piece of advice */
  p?: string[];
  tips?: Tip[];
  /** photo above the text */
  image?: ImageKey;
  /** route page promoted under the text */
  route?: { slug: string; image: ImageKey };
}

/**
 * Question pages (/<slug>): one question, answered first, then sections, a FAQ and the route and
 * destination cards the page leads to. Text may contain [label](/path) links.
 * Only facts already on the site: no numbers invented.
 */
export interface Question {
  slug: string;
  /** main keyword: in the title, the H1 and the first paragraph */
  title: string;
  h1: string;
  description: string;
  published: string;
  updated: string;
  /** answer card: one sentence, then three key facts */
  answer: string;
  facts: string[];
  intro: string;
  /** hero photo */
  image: ImageKey;
  sections: QuestionSection[];
  faq: { q: string; a: string }[];
  /** route pages shown as cards in "Getting there" (three fill the row) */
  routes: { slug: string; image?: ImageKey }[];
  /** other pages the question leads to: destinations become photo cards, the trip planner a panel */
  go: { href: string; label: string; text: string }[];
}

export const questions: Question[] = [
  {
    slug: "is-cambodia-safe",
    title: "Is Cambodia safe for tourists? What to know before you go",
    h1: "Is Cambodia safe for tourists?",
    description: "Is Cambodia safe for tourists? The short answer, the scams worth knowing, night buses and roads, health cover, and what to check just before you fly.",
    published: "2026-12-21",
    updated: "2026-12-21",
    answer: "Yes, for most visitors: the usual problems are petty theft, scams and the roads, not violence.",
    facts: ["Petty theft and overpriced rides are the common problems", "Roads and boats are the bigger physical risk", "Check your government's travel advice just before you fly"],
    intro: "Is Cambodia safe for tourists? For the ordinary trip (Phnom Penh, Siem Reap and Angkor, the south coast) the answer is yes, with the same care you would take in any busy Asian city. Here is what actually goes wrong, and how to avoid it.",
    image: "angkor-gate",
    sections: [
      {
        h: "The short answer",
        p: [
          "Most trips are uneventful. What goes wrong is small and avoidable: a phone taken from a hand at the roadside, a ride that cost more than it should, a night spent on a bus you did not want to be on.",
          "Where you go matters less than how you move. Travel in daylight when you can, book transport through a source you can check, and keep your valuables out of sight.",
        ],
      },
      {
        h: "Is Cambodia safe right now?",
        p: [
          "Conditions change, and a page like this cannot tell you what happened last week. Read your own foreign ministry's travel advice for Cambodia in the days before you leave, and again if your plans include the border areas.",
          "One thing is settled on this site: the two land crossings to Thailand are suspended. Flying is the way between the two countries for now, as on the [Bangkok to Siem Reap](/routes/bangkok-to-siem-reap) page. The crossings to Vietnam and Laos are on the [borders page](/borders).",
        ],
        route: { slug: "bangkok-to-siem-reap", image: "bangkok-wat-arun" },
      },
      {
        h: "Scams and things to watch for",
        image: "pp-palace",
        tips: [
          { h: "Street theft", icon: "phone", p: "Street theft is the main one in Phnom Penh: bags and phones are taken from people walking or riding in tuk-tuks, often by someone passing on a motorbike. Keep your phone away from the road side, and wear a bag across your body instead of hanging it off one shoulder." },
          { h: "Tuk-tuk fares", icon: "fare", p: "Agree the price before a tuk-tuk moves, or use Grab or PassApp so the fare is on the screen. Be wary of a driver who offers to take you somewhere else first, and of anyone who says your hotel is closed or your bus is full." },
          { h: "Bus and boat tickets", icon: "ticket", p: "Buy bus and boat tickets online ahead or at the operator's own office. Each company leaves from its own address, so check the address on the ticket instead of following someone who says the bus leaves from elsewhere." },
        ],
      },
      {
        h: "Roads, night buses and driving",
        image: "battambang-tower",
        tips: [
          { h: "After dark", icon: "night", p: "The road is the real risk for most visitors. Avoid travelling after dark where you can: unlit roads, slow trucks and overtaking make night driving the worst part of any journey." },
          { h: "Night buses", icon: "bus", p: "Night buses have no hotel pick-up. Make your own way to the terminal and keep your bag where you can see it. If a daytime bus gets you there, take it: the [Phnom Penh to Siem Reap](/routes/phnom-penh-to-siem-reap) page lists the options." },
          { h: "Boats", icon: "boat", p: "Boats are delayed or cancelled in storms and high swells. Skip any boat that looks overloaded, and check at the pier which sailing your ticket is for." },
          { h: "Motorbikes", icon: "motorbike", p: "If you rent a motorbike, wear a proper helmet, and check that your travel insurance covers riding before you do." },
        ],
        route: { slug: "phnom-penh-to-siem-reap", image: "angkor-sunrise" },
      },
      {
        h: "Health and insurance",
        tips: [
          { h: "Insurance", icon: "shield", p: "Take travel medical insurance that covers a hospital stay and a flight home, and read whether it covers motorbikes. Care is easier to find in the cities than in the provinces, so the further you go from Phnom Penh and Siem Reap, the more the policy matters." },
          { h: "Water and vaccines", icon: "health", p: "Drink bottled or filtered water, and ask a travel clinic before you leave about vaccines and mosquito precautions for your dates." },
        ],
      },
    ],
    faq: [
      { q: "Is it safe to travel to Cambodia right now?", a: "For most visitors, yes. Conditions change, so read your government's travel advice shortly before you leave. The land crossings to Thailand are suspended, so plan to fly between the two countries." },
      { q: "What to avoid in Phnom Penh?", a: "Walking with a phone in your hand near the road, carrying a bag on the traffic side, and tuk-tuk rides with no price agreed. Use Grab or PassApp, and keep valuables out of sight." },
      { q: "Is Cambodia safe for solo travellers?", a: "Yes, and many people do it. Travel in daylight, tell your hotel where you are going, take night transport only when you must, and keep a copy of your passport apart from the original." },
      { q: "What should I be careful of in Cambodia?", a: "Street theft, tuk-tuk overcharging, night roads, overloaded boats and motorbikes. Illness and accidents are the costly risks, so take insurance." },
    ],
    routes: [{ slug: "phnom-penh-to-siem-reap", image: "angkor-aerial" }, { slug: "bangkok-to-siem-reap", image: "bangkok-wat-arun" }, { slug: "phnom-penh-to-kampot" }],
    go: [
      { href: "/destinations/phnom-penh", label: "Phnom Penh", text: "Buses for every corner of the country, the railway station, and the boat to Vietnam." },
      { href: "/destinations/siem-reap", label: "Siem Reap", text: "The town for the temples of Angkor: buses, boats and the airport." },
      { href: "/trip", label: "Trip planner", text: "Chain your legs and book each one." },
    ],
  },
  {
    slug: "is-cambodia-expensive",
    title: "Is Cambodia expensive or cheap? What drives the cost",
    h1: "Is Cambodia expensive or cheap?",
    description: "Is Cambodia expensive or cheap? What a day is made of, where the money goes, what pushes the bill up, and how to spend less on transport and islands.",
    published: "2026-12-22",
    updated: "2026-12-22",
    answer: "Cheap on the ground, dearer where you choose comfort, islands and speed: the bill depends on how you travel more than on the country.",
    facts: ["Transport and where you sleep set most of the bill", "Islands and last-minute tickets cost more", "Booking ahead and travelling by day keeps it down"],
    intro: "Is Cambodia expensive? Not by default. It is a country where a plain trip stays modest and a trip of boats, flights and island beds does not. We have no verified price list to quote, so this page shows what a day is made of and what moves the total, then sends you to the live fares.",
    image: "pp-riverside",
    sections: [
      {
        h: "The short answer",
        p: [
          "Cambodia is cheap or expensive depending on three choices: how you get between towns, where you sleep, and whether you head for the islands. A traveller on daytime buses and simple rooms and one on flights and beachfront bungalows are not on the same trip.",
          "We do not print a price here that we have not checked. Fares change with the season and the operator, so the figure that counts is the one on the booking page the day you buy.",
        ],
      },
      {
        h: "What a day costs",
        image: "angkor-wat",
        tips: [
          { h: "A bed", icon: "night", p: "The room is the line that varies most. A guesthouse in a town such as [Siem Reap](/destinations/siem-reap) and a room on an island are priced very differently, and island rooms are the ones that fill up first in the dry months." },
          { h: "Getting around town", icon: "fare", p: "Agree the tuk-tuk price before it moves, or use Grab or PassApp so the fare is on the screen. A driver who takes you somewhere else first is what makes a short ride expensive." },
          { h: "Getting between towns", icon: "bus", p: "A day with a bus or van in it costs more than a day without one. Daytime services are the cheaper way to cover the country, and the [Phnom Penh to Siem Reap](/routes/phnom-penh-to-siem-reap) page compares the options." },
        ],
      },
      {
        h: "Where the money goes",
        image: "koh-rong-sunset",
        tips: [
          { h: "Transport", icon: "ticket", p: "Tickets are the biggest fixed cost of a route trip, and they are the part you can compare before you leave. Each leg on this site shows the options side by side, with the fare live at booking." },
          { h: "Boats and islands", icon: "boat", p: "Reaching an island needs a boat, often after a bus, and some boats only run part of the year. Add the boat, the pier transfer and island prices, and a few days on [Koh Rong](/destinations/koh-rong) cost more than the same days inland." },
          { h: "Extras that add up", icon: "fare", p: "The tuk-tuk to a pier or a station is often not in the ticket. Count it when you compare, and leave time so you are not paying for a rushed ride." },
        ],
        route: { slug: "phnom-penh-to-koh-rong", image: "koh-rong-sunset" },
      },
      {
        h: "How to spend less",
        tips: [
          { h: "Book ahead", icon: "ticket", p: "Buy bus and boat tickets online ahead or at the operator's office. It also saves you from the ride that costs more because someone offered it at the kerb." },
          { h: "Travel by day", icon: "bus", p: "A daytime bus avoids paying for a night bed on arrival and is safer than the road after dark. Check the timetable of the leg before you plan around it." },
          { h: "Do not rush the islands", icon: "boat", p: "Boats are cancelled in storms, and a missed sailing means another night. Allow a spare day in the plan, and keep the island stay to the days you want it for." },
        ],
      },
      {
        h: "What a week costs",
        p: [
          "A week is a handful of nights and two or three legs. A typical first week runs Phnom Penh, Siem Reap and one stop on the coast, so the total is mostly three or four tickets plus the beds in between.",
          "Chain the legs in the [trip planner](/trip) to see the whole route at once, then price each leg on its booking page. Adding the island, or swapping a bus for a flight, is what changes the number most.",
        ],
      },
    ],
    faq: [
      { q: "Is Cambodia cheap or expensive?", a: "Cheap for a plain trip on daytime buses and simple rooms, dearer once you add islands, flights and last-minute tickets. Transport and beds decide most of the bill." },
      { q: "Is $100 a lot in Cambodia?", a: "It depends on the day. We have no verified figure to say what it buys, so check the live fare for each ticket and the going rate for the room you want. A day with a long transfer or an island boat takes far more of it than a day in one town." },
      { q: "How much does a night in Siem Reap cost?", a: "We do not publish room prices, because they change with the season and the type of room. Compare a few guesthouses before you book, and note that the town is the base for the temples of Angkor, so rooms are easy to find." },
      { q: "Is Cambodia cheaper than Thailand?", a: "We have no side-by-side prices to give you. What we can say is that the two land crossings to Thailand are suspended, so a trip between them means a flight, which is a cost to count on any combined plan." },
    ],
    routes: [{ slug: "phnom-penh-to-siem-reap", image: "angkor-aerial" }, { slug: "phnom-penh-to-koh-rong", image: "koh-rong-sunset" }, { slug: "sihanoukville-to-koh-rong" }],
    go: [
      { href: "/destinations/siem-reap", label: "Siem Reap", text: "The town for the temples of Angkor: buses, boats and the airport." },
      { href: "/destinations/koh-rong", label: "Koh Rong", text: "The island reached by boat from Sihanoukville." },
      { href: "/trip", label: "Trip planner", text: "Chain your legs and book each one." },
    ],
  },
  {
    slug: "how-many-days-in-cambodia",
    title: "How many days in Cambodia? 7, 10 or 14 days compared",
    h1: "How many days do you need in Cambodia?",
    description: "How many days in Cambodia do you need? What fits in 7 days, 10 to 14 days and three weeks: Siem Reap, Phnom Penh, the coast, and the route for your dates.",
    published: "2026-12-24",
    updated: "2026-12-24",
    answer: "A week covers Siem Reap and Phnom Penh; ten days to two weeks adds the coast; three weeks lets you do the full loop without rushing.",
    facts: ["7 days: Siem Reap and Phnom Penh", "10 to 14 days: add Kampot, Kep or an island", "Three weeks: Battambang and the full loop"],
    intro: "How many days in Cambodia is enough? It depends on how much of the country you want, because the distances between towns eat more time than the sights do. Here is what fits in a week, in ten days to two weeks, and in three weeks.",
    image: "angkor-sunrise",
    sections: [
      {
        h: "The short answer",
        p: [
          "Seven days is enough for the two headline stops: the temples of Angkor and the capital. Ten to fourteen days lets you add the south coast. Three weeks is what you need to string the whole country together without a bus every other morning.",
          "Count the travel days as days. Each leg between towns takes a good part of a day, and island legs add a boat, so a plan with too many stops is a plan of seat time.",
        ],
      },
      {
        h: "7 days: Siem Reap and Phnom Penh",
        image: "angkor-wat",
        p: [
          "A week fits two bases. Spend the larger share in [Siem Reap](/destinations/siem-reap), the town for the temples of Angkor, and the rest in [Phnom Penh](/destinations/phnom-penh), then link them with one leg.",
          "That leg is the one most visitors take: [Phnom Penh to Siem Reap](/routes/phnom-penh-to-siem-reap) compares the options. Fly in to one city and out of the other, and you avoid doubling back.",
        ],
        route: { slug: "phnom-penh-to-siem-reap", image: "angkor-aerial" },
      },
      {
        h: "10 to 14 days: add the coast",
        image: "koh-rong-sunset",
        p: [
          "With ten days or more, add the south. [Kampot](/destinations/kampot) and [Kep](/destinations/kep) are a short step from the capital, and [Koh Rong](/destinations/koh-rong) is the island stop, reached by boat from Sihanoukville.",
          "Keep a spare day for the boat. Sailings can be cancelled in bad weather, and a missed one costs a night. If you only want a taste of the coast, pick one of the three rather than all of them.",
        ],
      },
      {
        h: "Three weeks: the full loop",
        image: "battambang-tower",
        p: [
          "Three weeks opens the loop: Phnom Penh, the coast, back through the capital and up to Siem Reap, with [Battambang](/destinations/battambang) as the stop between the two. Battambang has its own legs to Siem Reap and Phnom Penh, so it slots into the route instead of adding a detour.",
          "At this length you can afford a slow day in each town, which is the real gain over a shorter trip.",
        ],
      },
      {
        h: "The route that fits your dates",
        p: [
          "Pick the number of days first, then the stops. Chain the legs in the [trip planner](/trip) to see the whole route at once, then book each leg on its own page. If the plan looks tight, drop a stop instead of shortening the stays.",
        ],
      },
    ],
    faq: [
      { q: "Is 7 days enough for Cambodia?", a: "Yes, for the two main stops. A week fits Siem Reap with the temples of Angkor and Phnom Penh, linked by one leg. It does not leave room for the coast." },
      { q: "How many days do I need for Siem Reap?", a: "Give it the larger part of a one-week trip. It is the base for Angkor, so allow more than a single day there, and extra time if you want to move slowly between temples." },
      { q: "How many days in Koh Rong?", a: "Allow at least a couple of nights, since you need a boat to reach it. Add a spare day in case a sailing is cancelled, and see the [Koh Rong](/destinations/koh-rong) page for the legs." },
      { q: "What is the best route through Cambodia?", a: "For a first visit, Phnom Penh and Siem Reap, then the coast if you have ten days or more, and Battambang with three weeks. Build it in the [trip planner](/trip)." },
    ],
    routes: [{ slug: "phnom-penh-to-siem-reap", image: "angkor-aerial" }, { slug: "phnom-penh-to-koh-rong", image: "koh-rong-sunset" }, { slug: "siem-reap-to-battambang" }],
    go: [
      { href: "/destinations/siem-reap", label: "Siem Reap", text: "The town for the temples of Angkor: buses, boats and the airport." },
      { href: "/destinations/battambang", label: "Battambang", text: "The stop between Siem Reap and Phnom Penh." },
      { href: "/trip", label: "Trip planner", text: "Chain your legs and book each one." },
    ],
  },
  {
    slug: "angkor-wat-ticket-price",
    title: "Angkor Wat ticket price and what a pass covers",
    h1: "Angkor Wat ticket price and what a pass covers",
    description: "Angkor Wat ticket price: how the passes work, what a 1, 3 or 7-day pass covers, where to buy it and when the early start pays off. Plan it from Siem Reap.",
    published: "2026-12-26",
    updated: "2026-12-26",
    answer: "You pay for a pass by the number of days, not per temple, and one pass covers the whole Angkor area.",
    facts: ["Passes come by the day: 1, 3 or 7", "One pass covers Angkor Wat and the other temples", "Prices change: check the amount at the ticket office"],
    intro: "The Angkor Wat ticket price is the first thing most visitors ask, and the honest answer is that it depends on the pass you pick, so we do not print an amount here that could be out of date. What stays stable is how the passes work, what they cover and how to avoid paying for days you will not use.",
    image: "angkor-wat",
    sections: [
      {
        h: "The short answer",
        p: [
          "There is no separate ticket for Angkor Wat. You buy a pass for the Angkor area, valid for a set number of days, and it gets you into the main temples, Angkor Wat included. The price grows with the length of the pass.",
          "Work out how many temple days you want first, then pick the pass. The most common mistake is buying the longest one by reflex and using half of it.",
        ],
      },
      {
        h: "How much a pass costs",
        p: [
          "The amount is set by the ticket office and it can change, so we leave the figure out rather than risk quoting an old one. Read the price on the board at the office, or on the official ticket page, before you pay.",
          "What is useful to know is the shape of the pricing: a one-day pass, a three-day pass and a seven-day pass, each costing more than the one before. Compare them against your plan, not against each other.",
        ],
      },
      {
        h: "What each pass covers",
        image: "angkor-gate",
        p: [
          "Every pass covers the same ground: the temples inside the Angkor area, the walled city of Angkor Thom and the temples around it. The only difference is how long you have to use it.",
          "A one-day pass is enough to see Angkor Wat and a few neighbours if you start early and keep moving. A three-day pass spreads the same visit over a slower pace, which suits the heat, and lets you reach the outer temples. It is the pass most people take.",
          "A seven-day pass is for people who want the whole area, or who plan to stay in [Siem Reap](/destinations/siem-reap) for a week anyway. If your trip is short, it is rarely worth it.",
        ],
      },
      {
        h: "Where to buy tickets",
        p: [
          "Buy the pass at the official ticket office on the way to the temples, or online in advance. Hotels and guides also sell tours that include the pass: check what the price includes before you compare.",
          "Buying in advance saves a queue at busy hours and means you can go straight to the gate. If you arrive late in the day, or do not know your dates yet, buying at the office is fine.",
          "Keep the pass with you the whole time, because it is checked at each temple and it carries your photo.",
        ],
      },
      {
        h: "What is worth the early start",
        image: "angkor-sunrise",
        p: [
          "Sunrise at Angkor Wat is the best-known reason to be up before dawn, and it is also the busiest hour. If you want it, go; if you would rather have the temple quiet, arrive soon after the gates open or come back later in the day.",
          "The early start also beats the heat, which makes the walking between temples easier. Plan the big sites for the cool hours and keep the rest of the day for shade, lunch and a rest in town.",
          "If you are flying in, the new airport is about 50 km from town, so allow for the transfer before an early day. The [Siem Reap airport to town](/routes/siem-reap-airport-to-siem-reap) page compares the options.",
        ],
      },
      {
        h: "Fitting it into the trip",
        p: [
          "For a week in the country, give Angkor the larger share, as the [how many days in Cambodia](/how-many-days-in-cambodia) page explains. To see how the rest of the budget behaves, read [is Cambodia expensive](/is-cambodia-expensive).",
        ],
      },
    ],
    faq: [
      { q: "How much does it cost to visit Angkor Wat?", a: "It depends on the pass: one day, three days or seven days, each priced higher than the last. We do not quote a figure because it can change. Check the price at the ticket office before you pay." },
      { q: "What does a 3-day Angkor Wat pass include?", a: "Entry to the temples of the Angkor area, Angkor Wat among them, for three days. It is the choice for a slower visit that includes the outer temples." },
      { q: "Should I buy Angkor Wat tickets in advance?", a: "It is optional. Buying ahead saves time at the office when it is busy, but you can also buy on the day. Decide once you know how many days you will spend at the temples." },
      { q: "Is it free to visit Angkor Wat after 5:30?", a: "Do not count on it. Opening hours and entry rules can change, so check with the ticket office or your hotel for the current ones before you plan an evening visit around them." },
    ],
    routes: [{ slug: "phnom-penh-to-siem-reap", image: "angkor-aerial" }, { slug: "siem-reap-airport-to-siem-reap" }, { slug: "bangkok-to-siem-reap" }],
    go: [
      { href: "/destinations/siem-reap", label: "Siem Reap", text: "The town for the temples of Angkor: buses, boats and the airport." },
      { href: "/destinations/phnom-penh", label: "Phnom Penh", text: "The capital, a leg away from Siem Reap." },
      { href: "/trip", label: "Trip planner", text: "Chain your legs and book each one." },
    ],
  },
  {
    slug: "koh-rong-or-koh-rong-samloem",
    title: "Koh Rong or Koh Rong Samloem: which island to pick",
    h1: "Koh Rong or Koh Rong Samloem: which island to pick",
    description: "Koh Rong or Koh Rong Samloem? Two neighbouring islands off Sihanoukville, compared on where the boats land, the mood and how to choose where to stay.",
    published: "2026-12-29",
    updated: "2026-12-29",
    answer: "Koh Rong is the larger island with a village by the main pier; Koh Rong Samloem is the quieter one to the south.",
    facts: ["Koh Rong: larger, ferries land at Koh Touch", "Koh Rong Samloem: quieter, Saracen Bay and M'Pai Bay", "Speed ferry from Sihanoukville: 45 to 70 minutes"],
    intro: "Koh Rong or Koh Rong Samloem is the choice most people face once they reach Sihanoukville, because both islands sit a short boat ride away and both have beaches. The difference is in the size, the quieter feel of one of them and where the boats drop you.",
    image: "krs-palms",
    sections: [
      {
        h: "The short answer",
        p: [
          "Pick Koh Rong if you want the larger island, a village by the pier and more choice of beaches. Pick Koh Rong Samloem if you want the quieter one to the south.",
          "You do not have to choose for good: a boat links the two, so a short trip can include both.",
        ],
      },
      {
        h: "Koh Rong: what it is like",
        image: "koh-rong-sunset",
        p: [
          "Koh Rong is the larger of the two islands off Sihanoukville. Most ferries land at Koh Touch, the village by the main pier, and some call at Long Set and Sok San beaches.",
          "Long Set beach is a walk south of Koh Touch, which makes it easy to base yourself near the pier and still reach a beach on foot. Details are on the [Koh Rong](/destinations/koh-rong) page.",
        ],
      },
      {
        h: "Koh Rong Samloem: what it is like",
        p: [
          "Koh Rong Samloem is the quieter island, south of Koh Rong. Ferries land at Saracen Bay and M'Pai Bay.",
          "Saracen Bay, on the east coast, has the main pier. M'Pai Bay is the village at the north tip. Check which of the two your ticket names before you leave, because they are not next to each other.",
        ],
      },
      {
        h: "How to get there",
        p: [
          "Both islands are reached by speed ferry from Sihanoukville, and the crossing takes 45 to 65 minutes to Koh Rong and 45 to 70 minutes to Koh Rong Samloem. See [Sihanoukville to Koh Rong](/routes/sihanoukville-to-koh-rong) and [Sihanoukville to Koh Rong Samloem](/routes/sihanoukville-to-koh-rong-samloem) for operators and piers.",
          "Koh Rong Samloem also has a slow cargo boat to Saracen Bay. It takes three to four hours and often leaves later than scheduled.",
          "Book online ahead, and in high season the day before at the latest. Boats are delayed or cancelled in storms and high swells, so keep a buffer day before a flight.",
        ],
      },
      {
        h: "Which one for you",
        p: [
          "Choose Koh Rong for a village on arrival and a few beaches within reach. Choose Koh Rong Samloem when quiet matters more than choice.",
          "With a few days, do one after the other: the inter-island boat takes 10 to 50 minutes depending on the pier and the beach you land on. Koh Rong has several piers, so check which one your boat leaves from. See [Koh Rong to Koh Rong Samloem](/routes/koh-rong-to-koh-rong-samloem).",
        ],
      },
    ],
    faq: [
      { q: "What is better, Koh Rong or Koh Rong Samloem?", a: "Neither wins outright. Koh Rong is larger, with a village by the main pier. Koh Rong Samloem is the quieter island. Choose by the mood you want, or visit both by inter-island boat." },
      { q: "Is Koh Rong a party island?", a: "We have no figures on nightlife, so we do not rank it. What we can say is that Koh Rong is the larger of the two and has a village by its main pier, while Koh Rong Samloem is described as the quieter island." },
      { q: "Is Koh Rong Samloem expensive?", a: "We do not have island prices to quote, so we leave out a figure. Compare accommodation and boat tickets for your dates before you decide." },
      { q: "How do I get to Koh Rong?", a: "Take a speed ferry from Sihanoukville, 45 to 65 minutes. Most boats land at Koh Touch. Book ahead and check the pier named on your ticket." },
    ],
    routes: [{ slug: "sihanoukville-to-koh-rong", image: "koh-rong-sunset" }, { slug: "sihanoukville-to-koh-rong-samloem" }, { slug: "koh-rong-to-koh-rong-samloem" }],
    go: [
      { href: "/destinations/koh-rong", label: "Koh Rong", text: "The larger island, landing at Koh Touch." },
      { href: "/destinations/koh-rong-samloem", label: "Koh Rong Samloem", text: "The quieter island to the south." },
      { href: "/trip", label: "Trip planner", text: "Chain your legs and book each one." },
    ],
  },
  {
    slug: "is-battambang-worth-visiting",
    title: "Is Battambang worth visiting? What it adds to a trip",
    h1: "Is Battambang worth visiting?",
    description: "Is Battambang worth visiting? What the riverside town offers, when the detour pays off, how to get there from Siem Reap or Phnom Penh, and how long to stay.",
    published: "2027-01-02",
    updated: "2027-01-02",
    answer: "Yes, if you have a few spare days: it is a calm riverside town with short trips into the countryside.",
    facts: ["Colonial shophouses by the river", "Phnom Sampov and the bamboo train are short tuk-tuk rides out", "Siem Reap to Battambang by minivan or bus: about 3 to 4 hours"],
    intro: "Is Battambang worth visiting? For a first trip built around Angkor and the coast, it is an optional stop, not a must. For anyone with a few extra days, it is a quiet town with old shophouses, a river and easy trips out into the countryside, and it sits on a natural line between Siem Reap and Phnom Penh.",
    image: "battambang-tower",
    sections: [
      {
        h: "The short answer",
        p: [
          "Yes, if the trip is long enough to leave room for it. Battambang is not a place you tick off in an afternoon, and it does not compete with Angkor. What it gives you is a slower stop between two big destinations.",
          "If you only have a week in the country, skip it. The [how many days in Cambodia](/how-many-days-in-cambodia) page explains what fits in a short trip.",
        ],
      },
      {
        h: "What there is to see in Battambang",
        p: [
          "The town is a riverside place of colonial shophouses, with the Independence Monument beside the Sangker river. You can walk the centre in a morning.",
          "Most of what you come for is just outside. Phnom Sampov and the bamboo train are short tuk-tuk rides out of town, so a tuk-tuk for half a day covers both. Details are on the [Battambang](/destinations/battambang) page.",
        ],
      },
      {
        h: "Is it worth the detour?",
        p: [
          "It depends on where you are going next. From Siem Reap to Phnom Penh you can go direct, and Battambang then adds a stop and a little time on the road, for a town that is a change of pace from both cities.",
          "The detour costs least when you use it as a step: Siem Reap, then Battambang, then Phnom Penh. You do not double back, and the train from Phnom Penh gives you a different way to cross the country.",
          "It pays off less if you are short of days or if your priority is beaches. Then put the time into the south coast instead.",
        ],
      },
      {
        h: "How to get to Battambang",
        p: [
          "From Siem Reap, a shared minivan takes about 3 to 3.5 hours and a bus 3 to 4 hours. Giant Ibis runs two buses a day each way. Each bus company uses its own office as the departure point, so check the address. See [Siem Reap to Battambang](/routes/siem-reap-to-battambang).",
          "There is also a boat across the Tonle Sap from Chong Kneas pier. It is smoothest from August to February and usually takes 6 to 7 hours. Take it for the floating villages, not for speed.",
          "From Phnom Penh, the bus takes 4 to 6.5 hours (Giant Ibis gives 4h30). The Northern Line train runs once a day each way, leaves Phnom Penh in the morning and takes about 6.5 hours, and often runs late. See [Phnom Penh to Battambang](/routes/phnom-penh-to-battambang).",
        ],
      },
      {
        h: "How long to stay",
        p: [
          "Two nights is enough for most people: one full day for the town and a half day for the countryside around it. Add a night if you want to go slowly or take the boat.",
          "Leave a margin before a flight, because the train and the boat are the slowest ways in.",
        ],
      },
    ],
    faq: [
      { q: "Is Battambang worth visiting?", a: "Yes, if you have a few spare days. It is a quiet riverside town with short trips into the countryside, and it breaks up the road between Siem Reap and Phnom Penh. On a one-week trip, skip it." },
      { q: "How do I get from Siem Reap to Battambang?", a: "By shared minivan (about 3 to 3.5 hours), by bus (3 to 4 hours, Giant Ibis runs two a day), or by boat across the Tonle Sap, which usually takes 6 to 7 hours." },
      { q: "How much is a taxi from Siem Reap to Battambang?", a: "We have no taxi fare to quote, so we leave out a figure. Compare the minivan and the bus on the route page, and agree any private car price before you set off." },
      { q: "Is Battambang safe?", a: "We have no separate figures for the town. The usual care applies: watch your bag and agree tuk-tuk prices first. The general picture is on the is Cambodia safe page." },
    ],
    routes: [{ slug: "siem-reap-to-battambang", image: "battambang-tower" }, { slug: "phnom-penh-to-battambang" }, { slug: "battambang-to-siem-reap" }],
    go: [
      { href: "/destinations/battambang", label: "Battambang", text: "The riverside town, by bus, train or boat." },
      { href: "/destinations/siem-reap", label: "Siem Reap", text: "The town for the temples of Angkor." },
      { href: "/trip", label: "Trip planner", text: "Chain your legs and book each one." },
    ],
  },
];

export const questionBySlug = new Map(questions.map((q) => [q.slug, q]));
