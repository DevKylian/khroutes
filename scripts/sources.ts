/**
 * docs/SOURCES.md from src/data/sources.ts and the Khmer names in src/data/places.ts.
 *   npm run sources:md      (also checks that every source key used in the data exists)
 */
import { writeFileSync } from "node:fs";
import { sources } from "../src/data/sources";
import { legs } from "../src/data/legs";
import { borders } from "../src/data/borders";
import { places } from "../src/data/places";

const used = new Map<string, string[]>();
const use = (k: string, what: string) => used.set(k, [...(used.get(k) ?? []), what]);
for (const l of legs) for (const k of l.sources) use(k, `${l.a} ↔ ${l.b}`);
for (const b of borders) for (const k of b.sources) use(k, `frontière ${b.kh}`);
const missing = [...used.keys()].filter((k) => !sources[k]);
if (missing.length) {
  console.error("unknown source keys:", missing.join(", "));
  process.exit(1);
}

const out: string[] = [];
out.push("# Sources — khroutes.com", "");
out.push("> Généré par `npm run sources:md` depuis `src/data/sources.ts` et `src/data/places.ts`. Ne pas modifier à la main.", "");
out.push("Règles : chaque durée, fréquence, opérateur, horaire de frontière et fait sur les aéroports vient d’une source listée ici. Pas de source, pas de chiffre. Aucun prix n’est publié (« Live on 12Go ») tant qu’un tarif n’a pas été vérifié avec son mois.", "");
out.push("## Trajets, frontières et aéroports", "");
out.push("| Clé | Source | Mise à jour de la page | Lue le | Utilisée pour |", "|---|---|---|---|---|");
for (const [k, s] of Object.entries(sources)) {
  out.push(`| \`${k}\` | [${s.name}](${s.url})${s.note ? ` — ${s.note}` : ""} | ${s.updated ?? "—"} | ${s.seen} | ${(used.get(k) ?? ["—"]).join(", ")} |`);
}
out.push("", "## Noms khmers", "");
out.push("Chaque nom est copié du titre de l’article km.wikipedia.org du lieu (jamais écrit de mémoire). Sans article trouvé, rien n’est affiché.", "");
out.push("| Lieu | Nom khmer | Article |", "|---|---|---|");
for (const p of places) {
  out.push(p.km ? `| ${p.name} | ${p.km} | https://km.wikipedia.org/wiki/${encodeURI(p.km)} |` : `| ${p.name} | — | ${p.id === "phu-quoc" || p.id === "ha-tien" ? "volontairement omis : le titre km.wikipedia est un nom historique khmer contesté (Koh Tral / Peam), pas le nom courant" : "pas d’article km.wikipedia trouvé"} |`);
}
out.push("", "## Photos", "");
out.push("Photos Unsplash (licence Unsplash). La liste des photos et de leurs auteurs est dans `src/data/images.ts`, et nulle part ailleurs : aucun crédit n’est affiché sur le site.", "");
out.push("## Cartes", "");
out.push("Natural Earth 1:10m, domaine public : pays et frontières via le paquet `world-atlas` (countries-10m), lacs (`ne_10m_lakes`) et fleuves (`ne_10m_rivers_lake_centerlines`). Pré-projetés par `npm run map:land`.", "");
writeFileSync(new URL("../docs/SOURCES.md", import.meta.url), out.join("\n"));
console.log(`docs/SOURCES.md written: ${Object.keys(sources).length} sources, ${places.filter((p) => p.km).length} Khmer names`);
