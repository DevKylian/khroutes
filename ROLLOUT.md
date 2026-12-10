# Calendrier de publication — khroutes.com

> Fichier généré par `npm run rollout:md` à partir de `src/data/rollout.ts`. Pour changer une date ou déplacer une page, modifier `src/data/rollout.ts` puis relancer la commande.

## Le principe

- On lance avec **36 pages** : les trajets les plus faits, quelques trajets de niche, et les pages principales. Le reste arrive par vagues d’une dizaine de pages, une par semaine.
- Une page qui n’est pas encore publiée n’existe pas du tout dans le site : pas de page, pas dans le sitemap, pas dans les index, aucun lien vers elle. Le trajet reste visible dans les tableaux (sans lien), avec ses boutons « + Add to trip » et « Check times & book » qui marchent. Aucun lien mort.
- C’est la **date du build** (UTC) qui décide : une vague est publiée par le premier déploiement fait à sa date ou après. Il faut donc **déployer le jour de chaque vague**, sinon rien ne change.

## Avant la vague 1

- [x] ID partenaire 12Go en place : `z=17003608` (même compte que thailandvoyager.com et phroutes.com), `sub_id=khroutes-<page>`
- [ ] Vérifier dans l’espace partenaire 12Go le format du lien d’affiliation (paramètres `z` et `sub_id`)
- [ ] Brancher le domaine khroutes.com sur Cloudflare (puis décommenter les routes dans `wrangler.jsonc`)
- [ ] Cliquer chaque bouton « Check times & book » des pages de la vague 1 et noter ceux qui tombent sur une page 12Go vide
- [ ] Déclarer le site khroutes.com dans l’espace partenaire 12Go (même ID `z`)
- [ ] Après une à deux semaines, noter dans `src/data/priority.ts` (colonne `position12go`) la position de 12Go sur Google pour chaque axe prioritaire
- [ ] Créer la propriété Google Search Console et envoyer `https://khroutes.com/sitemap.xml`

## À faire le jour de chaque vague

1. Déployer : `npm run deploy` (ou un push sur `main` si Cloudflare est relié au dépôt).
2. Vérifier que les nouvelles pages répondent (liste ci-dessous) et qu’elles apparaissent dans `/sitemap.xml`.
3. Dans Search Console : renvoyer le sitemap, et demander l’indexation des 2–3 pages les plus importantes de la vague.
4. Cocher la vague ici.

Aperçu de tout le site en local, toutes vagues publiées : `ROLLOUT_DATE=all npm run build && npm start`. Aperçu à une date précise : `ROLLOUT_DATE=2027-01-05 npm run build`.

## Vue d’ensemble

| Vague | Date | Contenu | Pages ajoutées | Total en ligne |
|---|---|---|---|---|
| 1 | 2026-12-10 | Lancement : les 6 axes dans les deux sens, les aéroports, la côte sud | 36 | 36 |
| 2 | 2026-12-15 | Les retours : vers les aéroports, Battambang, Kep, Ha Tien | 12 | 48 |
| 3 | 2026-12-22 | Côte sud et îles : Koh Rong Samloem, Kep, Koh Tonsay | 12 | 60 |
| 4 | 2026-12-29 | Les vols intérieurs et Bangkok | 11 | 71 |
| 5 | 2027-01-05 | Vietnam : Hô Chi Minh-Ville, Ha Tien, Phu Quoc | 11 | 82 |
| 6 | 2027-01-12 | Mékong et longues liaisons : Châu Đốc, Kampong Cham, Siem Reap ↔ côte | 12 | 94 |
| 7 | 2027-01-19 | Nord-est 1 : Kratie et Stung Treng | 10 | 104 |
| 8 | 2027-01-26 | Nord-est 2 : vers le Laos (Don Det, Trapeang Kriel) | 9 | 113 |
| 9 | 2027-02-02 | Nord-est 3 : Ratanakiri (Banlung) et Mondulkiri (Sen Monorom) | 8 | 121 |

## Vague 1 — jeudi 10 décembre 2026

- [ ] Déployée · **Lancement : les 6 axes dans les deux sens, les aéroports, la côte sud**

Pages principales : `/`, `/routes`, `/destinations`, `/borders`, `/trip`, `/about`

Trajets (25) :

- Phnom Penh → Siem Reap — `/routes/phnom-penh-to-siem-reap`
- Siem Reap → Phnom Penh — `/routes/siem-reap-to-phnom-penh`
- Bangkok → Siem Reap (plusieurs étapes) — `/routes/bangkok-to-siem-reap`
- Siem Reap → Bangkok (plusieurs étapes) — `/routes/siem-reap-to-bangkok`
- Phnom Penh → Ho Chi Minh City — `/routes/phnom-penh-to-ho-chi-minh-city`
- Ho Chi Minh City → Phnom Penh — `/routes/ho-chi-minh-city-to-phnom-penh`
- Phnom Penh → Sihanoukville — `/routes/phnom-penh-to-sihanoukville`
- Sihanoukville → Phnom Penh — `/routes/sihanoukville-to-phnom-penh`
- Sihanoukville → Koh Rong — `/routes/sihanoukville-to-koh-rong`
- Koh Rong → Sihanoukville — `/routes/koh-rong-to-sihanoukville`
- Sihanoukville → Koh Rong Samloem — `/routes/sihanoukville-to-koh-rong-samloem`
- Koh Rong Samloem → Sihanoukville — `/routes/koh-rong-samloem-to-sihanoukville`
- Phnom Penh → Kampot — `/routes/phnom-penh-to-kampot`
- Kampot → Phnom Penh — `/routes/kampot-to-phnom-penh`
- Techo International Airport → Phnom Penh — `/routes/techo-airport-to-phnom-penh`
- Siem Reap–Angkor International Airport → Siem Reap — `/routes/siem-reap-airport-to-siem-reap`
- Techo International Airport → Siem Reap–Angkor International Airport — `/routes/techo-airport-to-siem-reap-airport`
- Siem Reap → Battambang — `/routes/siem-reap-to-battambang`
- Phnom Penh → Battambang — `/routes/phnom-penh-to-battambang`
- Kampot → Kep — `/routes/kampot-to-kep`
- Kep → Koh Tonsay (Rabbit Island) — `/routes/kep-to-koh-tonsay`
- Phnom Penh → Koh Rong (plusieurs étapes) — `/routes/phnom-penh-to-koh-rong`
- Siem Reap → Sihanoukville — `/routes/siem-reap-to-sihanoukville`
- Kampot → Hà Tiên — `/routes/kampot-to-ha-tien`
- Phnom Penh → Kep — `/routes/phnom-penh-to-kep`

Pages destination (5) :

- Phnom Penh — `/destinations/phnom-penh`
- Siem Reap — `/destinations/siem-reap`
- Sihanoukville — `/destinations/sihanoukville`
- Kampot — `/destinations/kampot`
- Koh Rong — `/destinations/koh-rong`

## Vague 2 — mardi 15 décembre 2026

- [ ] Déployée · **Les retours : vers les aéroports, Battambang, Kep, Ha Tien**

Trajets (11) :

- Phnom Penh → Techo International Airport — `/routes/phnom-penh-to-techo-airport`
- Siem Reap → Siem Reap–Angkor International Airport — `/routes/siem-reap-to-siem-reap-airport`
- Sihanouk International Airport → Sihanoukville — `/routes/sihanoukville-airport-to-sihanoukville`
- Sihanoukville → Sihanouk International Airport — `/routes/sihanoukville-to-sihanoukville-airport`
- Battambang → Siem Reap — `/routes/battambang-to-siem-reap`
- Battambang → Phnom Penh — `/routes/battambang-to-phnom-penh`
- Kep → Kampot — `/routes/kep-to-kampot`
- Koh Tonsay (Rabbit Island) → Kep — `/routes/koh-tonsay-to-kep`
- Koh Rong → Phnom Penh (plusieurs étapes) — `/routes/koh-rong-to-phnom-penh`
- Sihanoukville → Siem Reap — `/routes/sihanoukville-to-siem-reap`
- Hà Tiên → Kampot — `/routes/ha-tien-to-kampot`

Pages destination (1) :

- Battambang — `/destinations/battambang`

## Vague 3 — mardi 22 décembre 2026

- [ ] Déployée · **Côte sud et îles : Koh Rong Samloem, Kep, Koh Tonsay**

Trajets (9) :

- Koh Rong → Koh Rong Samloem — `/routes/koh-rong-to-koh-rong-samloem`
- Koh Rong Samloem → Koh Rong — `/routes/koh-rong-samloem-to-koh-rong`
- Kampot → Sihanoukville — `/routes/kampot-to-sihanoukville`
- Sihanoukville → Kampot — `/routes/sihanoukville-to-kampot`
- Kep → Phnom Penh — `/routes/kep-to-phnom-penh`
- Phnom Penh → Koh Rong Samloem (plusieurs étapes) — `/routes/phnom-penh-to-koh-rong-samloem`
- Koh Rong Samloem → Phnom Penh (plusieurs étapes) — `/routes/koh-rong-samloem-to-phnom-penh`
- Kampot → Koh Rong (plusieurs étapes) — `/routes/kampot-to-koh-rong`
- Koh Rong → Kampot (plusieurs étapes) — `/routes/koh-rong-to-kampot`

Pages destination (3) :

- Koh Rong Samloem — `/destinations/koh-rong-samloem`
- Kep — `/destinations/kep`
- Koh Tonsay (Rabbit Island) — `/destinations/koh-tonsay`

## Vague 4 — mardi 29 décembre 2026

- [ ] Déployée · **Les vols intérieurs et Bangkok**

Trajets (7) :

- Siem Reap–Angkor International Airport → Techo International Airport — `/routes/siem-reap-airport-to-techo-airport`
- Bangkok → Siem Reap–Angkor International Airport — `/routes/bangkok-to-siem-reap-airport`
- Siem Reap–Angkor International Airport → Bangkok — `/routes/siem-reap-airport-to-bangkok`
- Techo International Airport → Sihanouk International Airport — `/routes/techo-airport-to-sihanoukville-airport`
- Sihanouk International Airport → Techo International Airport — `/routes/sihanoukville-airport-to-techo-airport`
- Siem Reap–Angkor International Airport → Sihanouk International Airport — `/routes/siem-reap-airport-to-sihanoukville-airport`
- Sihanouk International Airport → Siem Reap–Angkor International Airport — `/routes/sihanoukville-airport-to-siem-reap-airport`

Pages destination (4) :

- Techo International Airport — `/destinations/techo-airport`
- Siem Reap–Angkor International Airport — `/destinations/siem-reap-airport`
- Sihanouk International Airport — `/destinations/sihanoukville-airport`
- Bangkok — `/destinations/bangkok`

## Vague 5 — mardi 5 janvier 2027

- [ ] Déployée · **Vietnam : Hô Chi Minh-Ville, Ha Tien, Phu Quoc**

Trajets (8) :

- Siem Reap → Ho Chi Minh City — `/routes/siem-reap-to-ho-chi-minh-city`
- Ho Chi Minh City → Siem Reap — `/routes/ho-chi-minh-city-to-siem-reap`
- Hà Tiên → Phú Quốc — `/routes/ha-tien-to-phu-quoc`
- Phú Quốc → Hà Tiên — `/routes/phu-quoc-to-ha-tien`
- Kampot → Phú Quốc (plusieurs étapes) — `/routes/kampot-to-phu-quoc`
- Phú Quốc → Kampot (plusieurs étapes) — `/routes/phu-quoc-to-kampot`
- Phnom Penh → Phú Quốc (plusieurs étapes) — `/routes/phnom-penh-to-phu-quoc`
- Phú Quốc → Phnom Penh (plusieurs étapes) — `/routes/phu-quoc-to-phnom-penh`

Pages destination (3) :

- Ho Chi Minh City — `/destinations/ho-chi-minh-city`
- Hà Tiên — `/destinations/ha-tien`
- Phú Quốc — `/destinations/phu-quoc`

## Vague 6 — mardi 12 janvier 2027

- [ ] Déployée · **Mékong et longues liaisons : Châu Đốc, Kampong Cham, Siem Reap ↔ côte**

Trajets (10) :

- Phnom Penh → Châu Đốc — `/routes/phnom-penh-to-chau-doc`
- Châu Đốc → Phnom Penh — `/routes/chau-doc-to-phnom-penh`
- Phnom Penh → Kampong Cham — `/routes/phnom-penh-to-kampong-cham`
- Kampong Cham → Phnom Penh — `/routes/kampong-cham-to-phnom-penh`
- Siem Reap → Kampot — `/routes/siem-reap-to-kampot`
- Kampot → Siem Reap — `/routes/kampot-to-siem-reap`
- Siem Reap → Koh Rong (plusieurs étapes) — `/routes/siem-reap-to-koh-rong`
- Koh Rong → Siem Reap (plusieurs étapes) — `/routes/koh-rong-to-siem-reap`
- Phnom Penh → Rabbit Island (plusieurs étapes) — `/routes/phnom-penh-to-koh-tonsay`
- Rabbit Island → Phnom Penh (plusieurs étapes) — `/routes/koh-tonsay-to-phnom-penh`

Pages destination (2) :

- Châu Đốc — `/destinations/chau-doc`
- Kampong Cham — `/destinations/kampong-cham`

## Vague 7 — mardi 19 janvier 2027

- [ ] Déployée · **Nord-est 1 : Kratie et Stung Treng**

Trajets (8) :

- Phnom Penh → Kratie — `/routes/phnom-penh-to-kratie`
- Kratie → Phnom Penh — `/routes/kratie-to-phnom-penh`
- Kratie → Stung Treng — `/routes/kratie-to-stung-treng`
- Stung Treng → Kratie — `/routes/stung-treng-to-kratie`
- Phnom Penh → Stung Treng — `/routes/phnom-penh-to-stung-treng`
- Stung Treng → Phnom Penh — `/routes/stung-treng-to-phnom-penh`
- Siem Reap → Stung Treng — `/routes/siem-reap-to-stung-treng`
- Stung Treng → Siem Reap — `/routes/stung-treng-to-siem-reap`

Pages destination (2) :

- Kratie — `/destinations/kratie`
- Stung Treng — `/destinations/stung-treng`

## Vague 8 — mardi 26 janvier 2027

- [ ] Déployée · **Nord-est 2 : vers le Laos (Don Det, Trapeang Kriel)**

Trajets (8) :

- Stung Treng → Don Det (4,000 Islands) — `/routes/stung-treng-to-don-det`
- Don Det (4,000 Islands) → Stung Treng — `/routes/don-det-to-stung-treng`
- Phnom Penh → Don Det (plusieurs étapes) — `/routes/phnom-penh-to-don-det`
- Don Det → Phnom Penh (plusieurs étapes) — `/routes/don-det-to-phnom-penh`
- Siem Reap → Don Det (plusieurs étapes) — `/routes/siem-reap-to-don-det`
- Don Det → Siem Reap (plusieurs étapes) — `/routes/don-det-to-siem-reap`
- Kratie → Don Det (plusieurs étapes) — `/routes/kratie-to-don-det`
- Don Det → Kratie (plusieurs étapes) — `/routes/don-det-to-kratie`

Pages destination (1) :

- Don Det (4,000 Islands) — `/destinations/don-det`

## Vague 9 — mardi 2 février 2027

- [ ] Déployée · **Nord-est 3 : Ratanakiri (Banlung) et Mondulkiri (Sen Monorom)**

Trajets (6) :

- Stung Treng → Banlung — `/routes/stung-treng-to-banlung`
- Banlung → Stung Treng — `/routes/banlung-to-stung-treng`
- Phnom Penh → Banlung — `/routes/phnom-penh-to-banlung`
- Banlung → Phnom Penh — `/routes/banlung-to-phnom-penh`
- Phnom Penh → Sen Monorom — `/routes/phnom-penh-to-sen-monorom`
- Sen Monorom → Phnom Penh — `/routes/sen-monorom-to-phnom-penh`

Pages destination (2) :

- Banlung — `/destinations/banlung`
- Sen Monorom — `/destinations/sen-monorom`

## Après la vague 9 : nouveaux trajets à écrire

Pas encore dans les données. À rédiger avec le même niveau de vérification (durées, fréquences, où acheter), puis à ajouter comme nouvelles vagues dans `src/data/rollout.ts` :

- Bangkok ↔ Poipet ↔ Siem Reap par la route, et Trat / Koh Chang ↔ Koh Kong par Cham Yeam : à rouvrir **seulement** quand les postes thaïlandais seront rouverts et que gov.uk ne déconseillera plus la zone des 20 km (les postes sont déjà dans `src/data/borders.ts`, statut `suspended`)
- Poipet et Koh Kong comme pages destination (même condition)
- Kampong Thom et Sambor Prei Kuk (entre Phnom Penh et Siem Reap)
- Koh Ker et Preah Vihear depuis Siem Reap
- Takeo / Phnom Da, et Kampong Chhnang
- Pursat et les Cardamomes (Chi Phat)
- Vol direct Bangkok ↔ Phnom Penh (Techo) : à ajouter dès qu’une source le confirme
- Laos : Don Det ↔ Pakse, et Vietnam : Châu Đốc ↔ Cần Thơ
