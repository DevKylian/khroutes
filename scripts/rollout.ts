/**
 * Publication schedule tools.
 *   npx tsx scripts/rollout.ts check   → every route/destination page is scheduled exactly once
 *   npx tsx scripts/rollout.ts md      → writes ROLLOUT.md from src/data/rollout.ts
 */
import { writeFileSync } from "node:fs";
import { waves } from "../src/data/rollout";
import { allRouteSlugs, journeyBySlug, legBySlug } from "../src/lib/graph";
import { placeById, places } from "../src/data/places";

const STATIC_PAGES = ["/", "/routes", "/destinations", "/borders", "/trip", "/about"];

function check(): string[] {
  const errors: string[] = [];
  const seenR = new Map<string, number>();
  const seenH = new Map<string, number>();
  const routes = new Set(allRouteSlugs());
  const hubs = new Set(places.map((p) => p.id));
  for (const w of waves) {
    for (const r of w.routes) {
      if (!routes.has(r)) errors.push(`wave ${w.n}: unknown route "${r}"`);
      if (seenR.has(r)) errors.push(`route "${r}" in waves ${seenR.get(r)} and ${w.n}`);
      seenR.set(r, w.n);
    }
    for (const h of w.hubs) {
      if (!hubs.has(h)) errors.push(`wave ${w.n}: unknown destination "${h}"`);
      if (seenH.has(h)) errors.push(`destination "${h}" in waves ${seenH.get(h)} and ${w.n}`);
      seenH.set(h, w.n);
    }
  }
  for (const r of routes) if (!seenR.has(r)) errors.push(`route "${r}" is not scheduled`);
  for (const h of hubs) if (!seenH.has(h)) errors.push(`destination "${h}" is not scheduled`);
  const dates = waves.map((w) => w.date);
  if (dates.some((d, i) => i > 0 && d <= dates[i - 1])) errors.push("wave dates must be strictly increasing");
  return errors;
}

const routeName = (slug: string) => {
  const l = legBySlug.get(slug);
  if (l) return `${placeById.get(l.from)!.name} → ${placeById.get(l.to)!.name}`;
  const j = journeyBySlug.get(slug)!;
  return `${j.from.name} → ${j.to.name} (plusieurs étapes)`;
};
const hubName = (id: string) => placeById.get(id)!.name;
const frDate = (d: string) => new Date(`${d}T12:00:00Z`).toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

function md(): string {
  let cumul = STATIC_PAGES.length;
  const rows = waves.map((w) => {
    const n = w.routes.length + w.hubs.length + (w.n === 1 ? STATIC_PAGES.length : 0);
    cumul += w.routes.length + w.hubs.length;
    return `| ${w.n} | ${w.date} | ${w.theme} | ${n} | ${cumul} |`;
  });
  const out: string[] = [];
  out.push(`# Calendrier de publication — khroutes.com`);
  out.push("");
  out.push(`> Fichier généré par \`npm run rollout:md\` à partir de \`src/data/rollout.ts\`. Pour changer une date ou déplacer une page, modifier \`src/data/rollout.ts\` puis relancer la commande.`);
  out.push("");
  out.push(`## Le principe`);
  out.push("");
  out.push(`- On lance avec **${STATIC_PAGES.length + waves[0].routes.length + waves[0].hubs.length} pages** : les trajets les plus faits, quelques trajets de niche, et les pages principales. Le reste arrive par vagues d’une dizaine de pages, une par semaine.`);
  out.push(`- Une page qui n’est pas encore publiée n’existe pas du tout dans le site : pas de page, pas dans le sitemap, pas dans les index, aucun lien vers elle. Le trajet reste visible dans les tableaux (sans lien), avec ses boutons « + Add to trip » et « Check times & book » qui marchent. Aucun lien mort.`);
  out.push(`- C’est la **date du build** (UTC) qui décide : une vague est publiée par le premier déploiement fait à sa date ou après. Il faut donc **déployer le jour de chaque vague**, sinon rien ne change.`);
  out.push("");
  out.push(`## Avant la vague 1`);
  out.push("");
  out.push(`- [x] ID partenaire 12Go en place : \`z=17003608\` (même compte que thailandvoyager.com et phroutes.com), \`sub_id=khroutes-<page>\``);
  out.push(`- [ ] Vérifier dans l’espace partenaire 12Go le format du lien d’affiliation (paramètres \`z\` et \`sub_id\`)`);
  out.push(`- [ ] Brancher le domaine khroutes.com sur Cloudflare (puis décommenter les routes dans \`wrangler.jsonc\`)`);
  out.push(`- [ ] Cliquer chaque bouton « Check times & book » des pages de la vague 1 et noter ceux qui tombent sur une page 12Go vide`);
  out.push(`- [ ] Déclarer le site khroutes.com dans l’espace partenaire 12Go (même ID \`z\`)`);
  out.push(`- [ ] Après une à deux semaines, noter dans \`src/data/priority.ts\` (colonne \`position12go\`) la position de 12Go sur Google pour chaque axe prioritaire`);
  out.push(`- [ ] Créer la propriété Google Search Console et envoyer \`https://khroutes.com/sitemap.xml\``);
  out.push("");
  out.push(`## À faire le jour de chaque vague`);
  out.push("");
  out.push(`1. Déployer : \`npm run deploy\` (ou un push sur \`main\` si Cloudflare est relié au dépôt).`);
  out.push(`2. Vérifier que les nouvelles pages répondent (liste ci-dessous) et qu’elles apparaissent dans \`/sitemap.xml\`.`);
  out.push(`3. Dans Search Console : renvoyer le sitemap, et demander l’indexation des 2–3 pages les plus importantes de la vague.`);
  out.push(`4. Cocher la vague ici.`);
  out.push("");
  out.push(`Aperçu de tout le site en local, toutes vagues publiées : \`ROLLOUT_DATE=all npm run build && npm start\`. Aperçu à une date précise : \`ROLLOUT_DATE=2027-01-05 npm run build\`.`);
  out.push("");
  out.push(`## Vue d’ensemble`);
  out.push("");
  out.push(`| Vague | Date | Contenu | Pages ajoutées | Total en ligne |`);
  out.push(`|---|---|---|---|---|`);
  out.push(...rows);
  out.push("");
  for (const w of waves) {
    out.push(`## Vague ${w.n} — ${frDate(w.date)}`);
    out.push("");
    out.push(`- [ ] Déployée · **${w.theme}**`);
    out.push("");
    if (w.n === 1) {
      out.push(`Pages principales : ${STATIC_PAGES.map((p) => `\`${p}\``).join(", ")}`);
      out.push("");
    }
    if (w.routes.length) {
      out.push(`Trajets (${w.routes.length}) :`);
      out.push("");
      for (const r of w.routes) out.push(`- ${routeName(r)} — \`/routes/${r}\``);
      out.push("");
    }
    if (w.hubs.length) {
      out.push(`Pages destination (${w.hubs.length}) :`);
      out.push("");
      for (const h of w.hubs) out.push(`- ${hubName(h)} — \`/destinations/${h}\``);
      out.push("");
    }
  }
  out.push(`## Après la vague ${waves.length} : nouveaux trajets à écrire`);
  out.push("");
  out.push(`Pas encore dans les données. À rédiger avec le même niveau de vérification (durées, fréquences, où acheter), puis à ajouter comme nouvelles vagues dans \`src/data/rollout.ts\` :`);
  out.push("");
  out.push(`- Bangkok ↔ Poipet ↔ Siem Reap par la route, et Trat / Koh Chang ↔ Koh Kong par Cham Yeam : à rouvrir **seulement** quand les postes thaïlandais seront rouverts et que gov.uk ne déconseillera plus la zone des 20 km (les postes sont déjà dans \`src/data/borders.ts\`, statut \`suspended\`)`);
  out.push(`- Poipet et Koh Kong comme pages destination (même condition)`);
  out.push(`- Kampong Thom et Sambor Prei Kuk (entre Phnom Penh et Siem Reap)`);
  out.push(`- Koh Ker et Preah Vihear depuis Siem Reap`);
  out.push(`- Takeo / Phnom Da, et Kampong Chhnang`);
  out.push(`- Pursat et les Cardamomes (Chi Phat)`);
  out.push(`- Vol direct Bangkok ↔ Phnom Penh (Techo) : à ajouter dès qu’une source le confirme`);
  out.push(`- Laos : Don Det ↔ Pakse, et Vietnam : Châu Đốc ↔ Cần Thơ`);
  out.push("");
  return out.join("\n");
}

const errors = check();
if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
const cmd = process.argv[2] ?? "check";
if (cmd === "md") {
  writeFileSync(new URL("../ROLLOUT.md", import.meta.url), md());
  console.log("ROLLOUT.md written");
} else {
  const total = STATIC_PAGES.length + waves.reduce((s, w) => s + w.routes.length + w.hubs.length, 0);
  console.log(`OK: ${waves.length} waves, ${total} pages scheduled, wave 1 = ${STATIC_PAGES.length + waves[0].routes.length + waves[0].hubs.length} pages`);
}
