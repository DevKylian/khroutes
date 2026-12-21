/**
 * /llms.txt (a map of the site) and /llms-full.txt (the answer of every page), for AI engines.
 * Both list published pages only (src/data/rollout.ts), and say only what the pages say:
 * sourced typical times, no fares, no visa advice.
 */
import { placeById, places } from "@/data/places";
import { borders, EVISA_URL } from "@/data/borders";
import { sourceList } from "@/data/sources";
import { bordersFor, directedLegs, durationRange, journeys, legsFrom, primaryMode, type DirectedLeg, type Journey } from "./graph";
import { fmtRange, modeMeta } from "./format";
import { legAnswer, modesText, pathModes, pathVia } from "./answer";
import { hubHref, isLiveRoute, routeHref } from "@/data/rollout";
import { questions } from "@/data/questions";
import { SITE } from "./links";
import { abs, routeDates, routeSourceKeys } from "./seo";

const name = (id: string) => placeById.get(id)!.name;
const liveLegs = () => directedLegs.filter((d) => isLiveRoute(d.slug));
const liveJourneys = () => journeys.filter((j) => isLiveRoute(j.slug));
const liveHubs = () => places.filter((p) => hubHref(p.id));

const INTRO = `> ${SITE.tagline}

Each route page answers first: the usual way to go, the typical travel time and, when a source gives it, how often it runs. Times are typical ranges taken from named, dated sources (operators, the railway timetable, airports, route guides), not timetables. No fare is printed: fares are live on 12Go, the booking partner (affiliate link, we may earn a commission). No visa advice: entry rules are on ${EVISA_URL}. The two land crossings to Thailand are suspended.`;

export function llmsTxt() {
  const lines = [
    `# ${SITE.name}`,
    "",
    INTRO,
    "",
    "## Main pages",
    "",
    `- [All routes, A to Z](${abs("/routes")}): every published route and multi-leg trip`,
    `- [Destinations](${abs("/destinations")}): towns, islands, airports and the cities across the borders`,
    `- [Land borders](${abs("/borders")}): the six crossings, open or suspended, and where you change bus`,
    `- [How khroutes works](${abs("/about")}): where the numbers come from, how the site earns money`,
    `- [Trip planner](${abs("/trip")}): chain legs and book each one on 12Go`,
    `- [Author](${abs("/authors")}): ${SITE.author}, who researches and writes every page`,
    `- [Contact](${abs("/contact")}): ${SITE.email}, for corrections`,
    "",
    "## Questions",
    "",
    ...questions.map((q) => `- [${q.h1}](${abs(`/${q.slug}`)}): ${q.answer}`),
    "",
    "## Routes",
    "",
    ...liveLegs().map((d) => `- [${name(d.from)} to ${name(d.to)}](${abs(`/routes/${d.slug}`)}): ${legAnswer(d)}`),
    ...liveJourneys().map((j) => `- [${j.from.name} to ${j.to.name}](${abs(`/routes/${j.slug}`)}): no direct trip, ${pathModes(j.paths[0]).toLowerCase()} via ${pathVia(j.paths[0]).join(" and ")}, ${fmtRange(j.paths[0].minutes)}.`),
    "",
    "## Destinations",
    "",
    ...liveHubs().map((p) => `- [${p.name}](${abs(hubHref(p.id)!)}): ${p.blurb}`),
    "",
    "## Optional",
    "",
    `- [Full text](${abs("/llms-full.txt")}): the answer, options, where to buy and sources of every published route`,
    "",
  ];
  return lines.join("\n");
}

function sourcesLine(slug: string) {
  const list = sourceList(routeSourceKeys(slug));
  return list.length ? [`Sources: ${list.map((s) => `${s.name} (${s.url})`).join("; ")}.`] : [];
}

function legBlock(d: DirectedLeg) {
  const brds = bordersFor([d]);
  return [
    `## ${name(d.from)} to ${name(d.to)}`,
    "",
    `URL: ${abs(`/routes/${d.slug}`)}`,
    `Updated: ${routeDates(d.slug).modified}`,
    "",
    `In short: ${legAnswer(d)} By ${modesText(d)}, ${fmtRange(durationRange(d))}.`,
    "",
    "Options:",
    ...d.options.map((o) => `- ${o.label ?? modeMeta[primaryMode(o)].label}: ${fmtRange(o.minutes)}${o.frequency ? `. ${o.frequency}` : ""}${o.seasonal ? ` (seasonal: ${o.seasonal})` : ""}${o.operators ? `. Operators: ${o.operators.join(", ")}` : ""}.${o.note ? ` ${o.note}` : ""}`),
    "",
    "Where to buy:",
    ...d.buy.map((t) => `- ${t}`),
    ...(d.tips.length ? ["", "Good to know:", ...d.tips.map((t) => `- ${t}`)] : []),
    ...brds.flatMap((b) => ["", `Border crossing (${b.status}): ${b.kh} (Cambodia) and ${b.other}. ${b.status_note} ${b.how}${b.hours ? ` Opening hours: ${b.hours}` : ""}`]),
    "",
    ...sourcesLine(d.slug),
    "",
  ];
}

function journeyBlock(j: Journey) {
  const p = j.paths[0];
  return [
    `## ${j.from.name} to ${j.to.name}`,
    "",
    `URL: ${abs(`/routes/${j.slug}`)}`,
    `Updated: ${routeDates(j.slug).modified}`,
    "",
    `In short: no direct trip. ${p.legs.length} legs, ${pathModes(p).toLowerCase()} via ${pathVia(p).join(" and ")}, ${fmtRange(p.minutes)} of travel plus the connections.`,
    "",
    "Ways to do it:",
    ...j.paths.map((x) => `- ${pathModes(x)}: ${x.legs.map((l) => `${name(l.from)} to ${name(l.to)} (${fmtRange(durationRange(l))})`).join(", then ")}. Total ${fmtRange(x.minutes)}.`),
    "",
    ...sourcesLine(j.slug),
    "",
  ];
}

export function llmsFullTxt() {
  return [
    `# ${SITE.name}: full text`,
    "",
    INTRO,
    "",
    ...liveLegs().flatMap(legBlock),
    ...liveJourneys().flatMap(journeyBlock),
    "# Destinations",
    "",
    ...liveHubs().flatMap((p) => [
      `## ${p.name}`,
      "",
      `URL: ${abs(hubHref(p.id)!)}`,
      "",
      p.blurb,
      ...(p.around ? ["", p.around] : []),
      "",
      "Routes out:",
      ...legsFrom(p.id).map((d) => `- ${name(d.to)}: ${modesText(d)}, ${fmtRange(durationRange(d))}${routeHref(d.slug) ? ` (${abs(routeHref(d.slug)!)})` : ""}`),
      "",
    ]),
    "# Land borders",
    "",
    ...borders.flatMap((b) => [`## ${b.kh} to ${b.other} (${b.status})`, "", `${b.status_note} ${b.how}${b.hours ? ` Opening hours: ${b.hours}` : ""}`, ""]),
  ].join("\n");
}
