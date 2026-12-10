/**
 * The axes travellers search most, worked with the most care in wave 1.
 * `position12go`: the page's position for this axis in 12Go's own ranking / search, to be filled in
 * by the owner (as on klroutes). Nothing is measured for Cambodia yet, so every value is null.
 */
export interface PriorityAxis {
  /** both route slugs of the axis */
  slugs: [string, string];
  label: string;
  why: string;
  position12go: number | null;
}

export const priority: PriorityAxis[] = [
  { slugs: ["phnom-penh-to-siem-reap", "siem-reap-to-phnom-penh"], label: "Phnom Penh ↔ Siem Reap", why: "The country's number-one axis.", position12go: null },
  { slugs: ["bangkok-to-siem-reap", "siem-reap-to-bangkok"], label: "Bangkok ↔ Siem Reap", why: "The classic way in. The Poipet land border is suspended: flights only for now.", position12go: null },
  { slugs: ["phnom-penh-to-ho-chi-minh-city", "ho-chi-minh-city-to-phnom-penh"], label: "Phnom Penh ↔ Ho Chi Minh City", why: "The classic way out to Vietnam, through Bavet.", position12go: null },
  { slugs: ["phnom-penh-to-sihanoukville", "sihanoukville-to-phnom-penh"], label: "Phnom Penh ↔ Sihanoukville", why: "Access to the islands, by the expressway or the train.", position12go: null },
  { slugs: ["sihanoukville-to-koh-rong", "koh-rong-to-sihanoukville"], label: "Sihanoukville ↔ Koh Rong", why: "The island ferries.", position12go: null },
  { slugs: ["sihanoukville-to-koh-rong-samloem", "koh-rong-samloem-to-sihanoukville"], label: "Sihanoukville ↔ Koh Rong Samloem", why: "The island ferries.", position12go: null },
  { slugs: ["phnom-penh-to-kampot", "kampot-to-phnom-penh"], label: "Phnom Penh ↔ Kampot", why: "The calm coast, with Kep next door.", position12go: null },
];

/** The slugs of the menu's "Routes" dropdown: one direction of each axis, the way most people travel. */
export const menuSlugs = priority.map((p) => p.slugs[0]);
