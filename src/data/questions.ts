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
];

export const questionBySlug = new Map(questions.map((q) => [q.slug, q]));
