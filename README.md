# khroutes.com

Comment aller de A à B au Cambodge : bus, minivans, train, bateaux, vols, et les six frontières terrestres vers la Thaïlande, le Vietnam et le Laos. Chaque page répond d’abord (mode, durée typique, fréquence quand une source la donne), puis renvoie vers 12Go pour les horaires et la réservation.

Le site est en anglais ; ce README et `ROLLOUT.md` sont en français.

Next.js 16 (App Router), déployé sur **Cloudflare Workers** avec [`@opennextjs/cloudflare`](https://opennext.js.org/cloudflare), worker `khroutes`.

## Commandes

```bash
npm install
npm run dev            # développement local (next dev)
npm run build          # next build : seulement les pages dont la vague est publiée
npm run lint           # tsc --noEmit
npm run preview        # build Cloudflare + aperçu local dans workerd (wrangler)
npm run deploy         # build Cloudflare + déploiement (après `npx wrangler login`)
npm run rollout:check  # chaque page planifiée une seule fois, couverture complète, dates croissantes
npm run rollout:md     # régénère ROLLOUT.md depuis src/data/rollout.ts
npm run sources:md     # régénère docs/SOURCES.md depuis src/data/sources.ts et les noms khmers
npm run map:land       # régénère src/data/kh-map.ts (terres, frontières, lacs, fleuves)
npm run icons          # recopie favicon, apple-icon et PNG du logo depuis docs/logo
```

Aperçu de tout le site, toutes vagues publiées : `ROLLOUT_DATE=all npm run build && npm start`. Aperçu à une date : `ROLLOUT_DATE=2027-01-05 npm run build`.

## Organisation

| Élément | Où |
| --- | --- |
| Lieux (villes, îles, aéroports, postes frontières), codes à 3 lettres, coordonnées, noms khmers, slug 12Go (`tg`) | `src/data/places.ts` |
| Trajets directs (une entrée = les deux sens), options, durées, fréquences, où acheter, sources | `src/data/legs.ts` |
| Les six frontières terrestres (postes des deux côtés, changement de bus, statut) | `src/data/borders.ts` |
| Sources citées (nom, URL, date de consultation) | `src/data/sources.ts` → `docs/SOURCES.md` |
| Axes prioritaires et colonne `position12go` | `src/data/priority.ts` |
| Graphe : trajets orientés, itinéraires multi-étapes, plus court chemin | `src/lib/graph.ts` |
| Phrase-réponse, titres de page, formats de durée (`3h30–4h30`, `45 min`, `5–6 h`) | `src/lib/answer.ts`, `src/lib/format.ts` |
| Page trajet (direct **ou** multi-étapes) et son image OG | `src/app/routes/[slug]/` |
| Page destination | `src/app/destinations/[id]/page.tsx` |
| Index A–Z avec filtres | `src/app/routes/page.tsx` |
| Frontières | `src/app/borders/page.tsx` |
| Planificateur de voyage (localStorage `khroutes.trip.v1`) | `src/components/Planner.tsx`, `/trip` |
| Redirection 12Go `/go/<from>/<to>?d=<date>&s=<page>` | `src/app/go/[from]/[to]/route.ts` |
| Redirection partenaires `/go/p/<partner>` | `src/app/go/p/[partner]/route.ts`, `src/data/partners.ts` |
| Calendrier de publication | `src/data/rollout.ts` → `ROLLOUT.md` |
| Cartes (accueil indigo, carte zoomée par page) | `src/components/NetworkMap.tsx`, `src/components/RouteMap.tsx`, `src/data/kh-map.ts` |
| Logo (fichiers de la planche, inchangés) | `docs/logo/` ; lockup inline `src/components/Logo.tsx` |
| Photos (auteur et page d’origine) | `src/data/images.ts`, fichiers `public/img/<clé>-800.webp` / `-1600.webp` |

**Ajouter un trajet** = une entrée dans `legs.ts`, plus ses deux pages (A→B et B→A) dans une vague de `rollout.ts` (sinon `rollout:check` échoue). Les pages, les liens des destinations, la carte, le planificateur et le sitemap suivent. Les itinéraires multi-étapes sont calculés sur le graphe à partir des paires listées dans `graph.ts`.

## Affiliation

Tous les liens sortants passent par `/go/...` : réponse **302**, `Cache-Control: no-store`, `X-Robots-Tag: noindex, nofollow`, `/go/` interdit dans `robots.txt`. Côté page : `rel="sponsored nofollow noopener noreferrer"` et `target="_blank"`.

- **12Go** (seul partenaire transport) : `https://12go.asia/en/travel/<from>/<to>?date=YYYY-MM-DD&z=17003608&sub_id=khroutes-<page>`.
  - `z` vient de `wrangler.jsonc` → `vars.TWELVEGO_PARTNER_ID`, avec la même valeur en repli dans le code ; `TWELVEGO_BASE` donne l’hôte.
  - `date` n’est envoyée que si le voyageur en a choisi une (et si c’est une vraie date).
  - `sub_id` : 60 caractères max, `[a-z0-9-_.]`. Nommage : `rt-<slug>` (panneau de réservation), `rt-<slug>-bar` (barre mobile), `rt-<slug>-optN` (tableau des options), `jr-<slug>-…` (multi-étapes), `dest-<id>-in|out`, `home-axis-<slug>`, `borders-<id>`, `trip-NofM` (planificateur).
- **Partenaires secondaires** (Trip.com hôtels et vols, GetYourGuide, Holafly, SafetyWing, Revolut) : uniquement dans « Before you go » des pages destination et sur `/about`, avec la mention « We may earn a commission ». Liens dans `src/data/partners.ts`.
- **ThailandVoyager** (site frère) : liens normaux, seulement sur les pages qui touchent la Thaïlande, seulement vers des URL vérifiées en 200 (`/destination/bangkok`, `koh-chang`, `koh-kood`, `koh-mak`, `pattaya`, `/bangkok-to-koh-chang`).

### Slugs 12Go à tester au clic

Le lien `/go` construit `https://12go.asia/en/travel/<from>/<to>` à partir de l’`id` du lieu, sauf si le lieu (champ `tg` dans `places.ts`) ou le trajet (champ `tg` dans `legs.ts`) en impose un autre. Ces slugs n’ont pas pu être vérifiés depuis le build : **cliquer chaque bouton une fois** et corriger `tg` si 12Go tombe sur une page vide.

| Lieu ou trajet | Slug envoyé à 12Go | Pourquoi le tester |
| --- | --- | --- |
| Aéroport Techo (KTI) | `phnom-penh-airport` | slug d’aéroport supposé |
| Aéroport Siem Reap–Angkor (SAI) | `siem-reap-airport` | slug d’aéroport supposé |
| Aéroport de Sihanoukville (KOS) | `sihanoukville-airport` | slug d’aéroport supposé |
| Hô Chi Minh-Ville | `ho-chi-minh` | slug différent de l’id |
| Kep, Koh Tonsay, Kampot, Kampong Cham | `kep`, `koh-tonsay`, `kampot`, `kampong-cham` | petites villes et île |
| Hà Tiên, Phú Quốc, Châu Đốc | `ha-tien`, `phu-quoc`, `chau-doc` | côté vietnamien |
| Koh Rong, Koh Rong Samloem, Don Det, Banlung, Sen Monorom | slug = id | îles et nord-est |
| Vol KTI → SAI | `phnom-penh` → `siem-reap` | 12Go liste les vols entre villes |
| Vol BKK → SAI (vague 4) | `bangkok` → `siem-reap` | idem |
| Vols KTI → KOS, SAI → KOS (vague 4) | `phnom-penh` → `sihanoukville`, `siem-reap` → `sihanoukville` | idem |
| Kampot → Hà Tiên | `kampot` → `ha-tien` | liaison frontalière en minivan |

## Règles éditoriales (dans le code)

- **La réponse d’abord**, le bouton ensuite. Bouton 12Go identique partout : safran, texte encre, « Check times & book » + « 12Go ↗ ». « + Add to trip » est un bouton en contour.
- **Aucun chiffre inventé.** Les durées sont des fourchettes tirées de sources nommées ; une fréquence n’apparaît que si une source la donne ; **aucun prix** n’est affiché sauf s’il est vérifié et daté (`fromUsd` + `checked` dans `legs.ts`, aucun aujourd’hui), sinon « Live on 12Go ». Toutes les sources sont dans `docs/SOURCES.md`.
- Pas de conseil de visa : un lien vers evisa.gov.kh avec « check before you go ». Rien sur les arnaques sans source.
- Encadré « Border crossing » sur chaque trajet international : les deux postes, où l’on change de bus, les horaires seulement s’ils sont sourcés.
- Bateaux saisonniers : « seasonal » et la période seulement si une source la donne.
- Noms khmers sous chaque nom anglais (`lang="km"`), copiés depuis km.wikipedia et listés dans `docs/SOURCES.md` ; rien quand le nom est introuvable (Phú Quốc et Hà Tiên, voir SOURCES.md).
- Durées au format `3h30–4h30`, `45 min`, `5–6 h`, jamais de fractions.
- **Aucun crédit photo affiché** : l’auteur et la page d’origine de chaque photo ne sont que dans `src/data/images.ts`.

## Publication par vagues

`src/data/rollout.ts` liste les vagues (date + slugs de trajets + ids de destinations). Un build ne génère, ne lie et ne met dans le sitemap que les pages dont la vague est passée (la date du build est figée dans le bundle par `next.config.ts`). Un trajet pas encore publié reste visible dans les tableaux, sans lien, avec ses boutons qui marchent. Une page non publiée répond 404. **Il faut déployer le jour de chaque vague** : voir `ROLLOUT.md`.

- Vague 1 : 10 décembre 2026, 36 pages (25 trajets, 5 destinations, 6 pages fixes).
- Ensuite chaque mardi, 10 à 12 pages, du 15 décembre 2026 au 2 février 2027 ; le nord-est en dernier. 121 pages au total.

## SEO, GEO et hébergement

Règles appliquées par le code (vérifiées par un crawl des 121 pages, toutes vagues publiées) :

| Point | Où |
| --- | --- |
| Titre ≤ 60 caractères (« · khroutes » seulement s’il tient ; noms courts des aéroports sinon), description 110–160, canonical absolu, `og:url`, `og:locale` `en_US`, carte Twitter avec image 1200×630 | `src/lib/seo.ts` (`fitTitle`, `fitDescription`, `pageMeta`) |
| JSON-LD : `Organization` + `WebSite` une seule fois (layout), chaque page en `WebPage` / `CollectionPage` + `ItemList` / `AboutPage` reliée par `@id`, `BreadcrumbList` partout sauf l’accueil, `citation` = sources citées, `Place` sur les destinations. Le planificateur est un `WebPage`, pas un `WebApplication` (Google exige des avis, on n’en invente pas) | `src/lib/seo.ts`, pages |
| « Updated » visible sur chaque trajet : la plus tardive entre la date de la vague et la dernière lecture d’une de ses sources, donc jamais avant la publication. Même date dans le sitemap et le JSON-LD | `routeDates` dans `src/lib/seo.ts` |
| Sitemap : pages publiées seulement, `lastmod` = vraie date de changement (vague, sources), pas la date du build. `/about` et `/trip` : `STATIC_UPDATED` à mettre à jour quand leur texte change | `src/app/sitemap.ts` |
| robots.txt : tout ouvert sauf `/go/`, robots IA nommés (GPTBot, ClaudeBot, PerplexityBot…), lien vers le sitemap | `src/app/robots.ts` |
| `/llms.txt` (plan du site) et `/llms-full.txt` (réponse, options, où acheter, sources de chaque trajet publié), en `noindex` | `src/lib/llms.ts` |
| Images : `width`/`height` réels (CLS ≈ 0), WebP 800 et 1600, `lazy` sauf l’image du haut | `src/data/images.ts`, `Photo` |
| Liens d’affiliation : `rel="sponsored nofollow noopener noreferrer"`, mention de commission à côté | `Book.tsx`, `Boxes.tsx` |
| Pages de confiance : `/about`, `/authors` (Kylian Dev, `ProfilePage` + `Person` relié à l’organisation), `/contact` (contact@khroutes.com), `/legal` et `/privacy` en `noindex, follow`, hors sitemap. Liens dans le pied de page. Auteur et date « Updated » visibles sur les trajets, les destinations et `/borders` | `src/app/*`, `Byline` dans `Boxes.tsx` |
| Manifest, favicon SVG, apple-touch-icon, `theme-color` | `src/app/manifest.ts`, `icon.svg`, `apple-icon.png` |

`worker.ts` enveloppe le worker d’OpenNext (`wrangler.jsonc` → `main`) :

- un seul **301** vers `https://khroutes.com` pour `www.` et pour `http://` (chemin et paramètres gardés) ;
- `X-Robots-Tag: noindex, nofollow` sur tout autre hôte (workers.dev, URL de preview) ;
- `X-Robots-Tag: noindex` sur les payloads RSC (`?_rsc=`, `text/x-component`), qui dupliqueraient chaque page en texte ;
- HTML `Cache-Control: public, max-age=0, must-revalidate` ; en-têtes de sécurité (HSTS, nosniff, Referrer-Policy, Permissions-Policy, X-Frame-Options).

Les fichiers statiques (`/_next/static`, `/img`, `/logo`) sont servis sans passer par le worker : leurs en-têtes sont dans `public/_headers` (1 an pour `/_next/static`, 30 jours pour les images, mêmes en-têtes de sécurité, `noindex` sur `*.workers.dev`).

## Cloudflare

- `wrangler.jsonc` : worker `khroutes`, vars `TWELVEGO_PARTNER_ID` et `TWELVEGO_BASE`.
- Les routes `khroutes.com` et `www.khroutes.com` sont **commentées** : les décommenter une fois le domaine ajouté au même compte Cloudflare, puis redéployer.

## Cartes

`npm run map:land` télécharge Natural Earth (pays 10m, lacs, fleuves) dans `.cache/ne` (ignoré par git), puis écrit `src/data/kh-map.ts` : chemins SVG déjà projetés (équirectangulaire, cos 12,5°). La projection et les bornes sont dans `src/lib/mapProjection.ts` ; le placement des libellés évite les collisions (`src/lib/mapLabels.ts`).

## Captures

`docs/screens/` : desktop 1440 (accueil, menu ouvert, trajet, multi-étapes, frontière, destination, /routes) et mobile 390 (accueil, menu, trajet avec la barre fixe). Régénérer avec `npm run build && npm start` puis `node scripts/screens.cjs` (variable `PORT`, 3000 par défaut).

## Reste à faire par le propriétaire

1. `npx wrangler login` puis `npm run deploy`.
2. Ajouter khroutes.com à Cloudflare, décommenter les routes de `wrangler.jsonc`, redéployer.
3. Search Console : créer la propriété, envoyer `https://khroutes.com/sitemap.xml`, puis demander l’indexation des pages principales. Bing Webmaster Tools : importer depuis Search Console (ChatGPT search s’appuie largement sur l’index de Bing).
   - Cloudflare, dans la zone khroutes.com : laisser **Always Use HTTPS** désactivé (sinon `http://www.` fait deux redirections ; `worker.ts` fait les deux en une) et vérifier **Security → Bots** : « Block AI bots » et le robots.txt géré par Cloudflare doivent être désactivés, sinon les robots IA sont bloqués ou robots.txt est réécrit.
   - Tester 2–3 types de pages (trajet, destination, `/routes`) dans le test des résultats enrichis de Google et sur validator.schema.org.
4. Déclarer khroutes.com dans l’espace partenaire 12Go (même `z=17003608`) et tester au clic les slugs ci-dessus.
5. Après une à deux semaines, remplir `position12go` dans `src/data/priority.ts`.
6. Déployer le jour de chaque vague (`ROLLOUT.md`).
