# Sources — khroutes.com

> Généré par `npm run sources:md` depuis `src/data/sources.ts` et `src/data/places.ts`. Ne pas modifier à la main.

Règles : chaque durée, fréquence, opérateur, horaire de frontière et fait sur les aéroports vient d’une source listée ici. Pas de source, pas de chiffre. Aucun prix n’est publié (« Live on 12Go ») tant qu’un tarif n’a pas été vérifié avec son mois.

## Trajets, frontières et aéroports

| Clé | Source | Mise à jour de la page | Lue le | Utilisée pour |
|---|---|---|---|---|
| `techo-official` | [Techo International Airport: public transport](https://www.techoairport.com.kh/transportation/public) — Airport Express Bus 05:30–23:30 | — | 2026-12-10 | techo-airport ↔ phnom-penh |
| `wiki-kti` | [Wikipedia: Techo International Airport](https://en.wikipedia.org/wiki/Techo_International_Airport) — IATA KTI, commercial operations from 9 September 2025 | — | 2026-12-10 | techo-airport ↔ phnom-penh |
| `gecko-kti` | [GeckoRoutes](https://www.geckoroutes.com/cambodia/phnom-penh-airport/) | 2026-08-26 | 2026-12-10 | techo-airport ↔ phnom-penh |
| `cambopedia-kti` | [Cambopedia: Techo airport to Phnom Penh](https://cambopedia.com/how-to-get-from-techo-international-airport-to-phnom-penh/) | — | 2026-12-10 | techo-airport ↔ phnom-penh |
| `helloangkor-sai` | [Hello Angkor: Siem Reap–Angkor International Airport](https://helloangkor.com/attractions/siem-reap-angkor-international-airport/) | 2026-02 | 2026-12-10 | siem-reap-airport ↔ siem-reap |
| `movetocambodia-sai` | [Move to Cambodia: from the airport into Siem Reap](https://movetocambodia.com/transportation/how-to-get-from-the-airport-into-siem-reap/) | — | 2026-12-10 | siem-reap-airport ↔ siem-reap |
| `wiki-sai` | [Wikipedia: Siem Reap–Angkor International Airport](https://en.wikipedia.org/wiki/Siem_Reap%E2%80%93Angkor_International_Airport) — IATA SAI, opened 16 October 2023 | — | 2026-12-10 | siem-reap-airport ↔ siem-reap |
| `gecko-kos` | [GeckoRoutes](https://www.geckoroutes.com/cambodia/sihanoukville-airport/) | 2026 | 2026-12-10 | sihanoukville-airport ↔ sihanoukville |
| `wiki-kos` | [Wikipedia: Sihanouk International Airport](https://en.wikipedia.org/wiki/Sihanouk_International_Airport) — IATA KOS | — | 2026-12-10 | sihanoukville-airport ↔ sihanoukville |
| `gecko-pp-sr` | [GeckoRoutes](https://www.geckoroutes.com/cambodia/phnom-penh-to-siem-reap/) | 2026-02-16 | 2026-12-10 | techo-airport ↔ siem-reap-airport, phnom-penh ↔ siem-reap |
| `gecko-bkk-sr` | [GeckoRoutes](https://www.geckoroutes.com/cambodia/bangkok-to-siem-reap/) | 2026-04-22 | 2026-12-10 | bangkok ↔ siem-reap-airport |
| `gecko-pp-shv` | [GeckoRoutes](https://www.geckoroutes.com/cambodia/phnom-penh-to-sihanoukville/) | 2026-09-20 | 2026-12-10 | techo-airport ↔ sihanoukville-airport, phnom-penh ↔ sihanoukville |
| `gecko-sr-shv` | [GeckoRoutes](https://www.geckoroutes.com/cambodia/siem-reap-to-sihanoukville/) | 2026-01-27 | 2026-12-10 | siem-reap-airport ↔ sihanoukville-airport, siem-reap ↔ sihanoukville |
| `gecko-pp-kampot` | [GeckoRoutes](https://www.geckoroutes.com/cambodia/phnom-penh-to-kampot/) | 2026-01-27 | 2026-12-10 | phnom-penh ↔ kampot |
| `gecko-pp-kep` | [GeckoRoutes](https://www.geckoroutes.com/cambodia/phnom-penh-to-kep/) | 2026-01-25 | 2026-12-10 | phnom-penh ↔ kep |
| `gecko-kpt-kep` | [GeckoRoutes](https://www.geckoroutes.com/cambodia/kampot-to-kep/) | 2026-09-10 | 2026-12-10 | kampot ↔ kep |
| `gecko-shv-kr` | [GeckoRoutes](https://www.geckoroutes.com/cambodia/sihanoukville-to-koh-rong/) | 2026-02-10 | 2026-12-10 | sihanoukville ↔ koh-rong |
| `gecko-shv-krs` | [GeckoRoutes](https://www.geckoroutes.com/cambodia/sihanoukville-to-koh-rong-samloem/) | 2026-02-08 | 2026-12-10 | sihanoukville ↔ koh-rong-samloem |
| `gecko-sr-btb` | [GeckoRoutes](https://www.geckoroutes.com/cambodia/siem-reap-to-battambang/) | 2026-02-18 | 2026-12-10 | siem-reap ↔ battambang |
| `gecko-pp-btb` | [GeckoRoutes](https://www.geckoroutes.com/cambodia/phnom-penh-to-battambang/) | 2026-02-25 | 2026-12-10 | phnom-penh ↔ battambang |
| `giantibis` | [Giant Ibis Transport: schedule and routes](https://www.giantibis.com/schedule) | — | 2026-12-10 | phnom-penh ↔ siem-reap, phnom-penh ↔ sihanoukville, phnom-penh ↔ kampot, phnom-penh ↔ kep, siem-reap ↔ sihanoukville, siem-reap ↔ kampot, siem-reap ↔ battambang, phnom-penh ↔ battambang, phnom-penh ↔ ho-chi-minh-city, siem-reap ↔ ho-chi-minh-city, frontière Bavet |
| `seat61` | [The Man in Seat 61: Cambodia](https://www.seat61.com/Cambodia.htm) | 2026-12-07 | 2026-12-10 | phnom-penh ↔ sihanoukville, phnom-penh ↔ kampot, phnom-penh ↔ battambang, frontière Poipet |
| `goasia-pp-kgc` | [GoAsia](https://goasia.cc/en/cambodia/phnom-penh-to-kampong-cham) | 2026-10/11 | 2026-12-10 | phnom-penh ↔ kampong-cham |
| `goasia-pp-krt` | [GoAsia](https://goasia.cc/en/cambodia/phnom-penh-to-kratie) | 2026-10/11 | 2026-12-10 | phnom-penh ↔ kratie |
| `goasia-krt-stg` | [GoAsia](https://goasia.cc/en/cambodia/kratie-to-krong-stung-treng) | 2026-10/11 | 2026-12-10 | kratie ↔ stung-treng |
| `goasia-pp-stg` | [GoAsia](https://goasia.cc/en/cambodia/phnom-penh-to-krong-stung-treng) | 2026-10/11 | 2026-12-10 | phnom-penh ↔ stung-treng |
| `goasia-sr-stg` | [GoAsia](https://goasia.cc/en/cambodia/siem-reap-to-krong-stung-treng) | 2026-10/11 | 2026-12-10 | siem-reap ↔ stung-treng |
| `goasia-stg-blg` | [GoAsia](https://goasia.cc/en/cambodia/krong-stung-treng-to-banlung) | 2026-10/11 | 2026-12-10 | stung-treng ↔ banlung |
| `goasia-pp-blg` | [GoAsia](https://goasia.cc/en/cambodia/phnom-penh-to-banlung) | 2026-10/11 | 2026-12-10 | phnom-penh ↔ banlung |
| `goasia-kpt-shv` | [GoAsia](https://goasia.cc/en/cambodia/kampot-to-sihanoukville) | 2026-10/11 | 2026-12-10 | kampot ↔ sihanoukville |
| `goasia-shv-kpt` | [GoAsia](https://goasia.cc/en/cambodia/sihanoukville-to-kampot) | 2026-10/11 | 2026-12-10 | kampot ↔ sihanoukville |
| `goasia-kpt-kep` | [GoAsia](https://goasia.cc/en/cambodia/kampot-to-kep) | 2026-10/11 | 2026-12-10 | kampot ↔ kep |
| `goasia-shv-kr` | [GoAsia](https://goasia.cc/en/cambodia/sihanoukville-to-koh-rong) | 2026-10/11 | 2026-12-10 | sihanoukville ↔ koh-rong |
| `goasia-kr-krs` | [GoAsia](https://goasia.cc/en/cambodia/koh-rong-to-koh-rong-samloem) | 2026-10/11 | 2026-12-10 | koh-rong ↔ koh-rong-samloem |
| `goasia-pp-chd` | [GoAsia](https://goasia.cc/en/cambodia/phnom-penh-to-chau-doc) | 2026-10/11 | 2026-12-10 | phnom-penh ↔ chau-doc |
| `goasia-stg-ddt` | [GoAsia](https://goasia.cc/en/cambodia/krong-stung-treng-to-don-khon) | 2026-10/11 | 2026-12-10 | stung-treng ↔ don-det, frontière Trapeang Kriel |
| `goasia-kpt-prekchak` | [GoAsia](https://goasia.cc/en/cambodia/kampot-to-prek-chak) | 2026-10/11 | 2026-12-10 | kampot ↔ ha-tien, frontière Prek Chak |
| `vietnamtourism-ht-kpt` | [Vietnam Tourism: Hà Tiên to Kampot and Kep (Xà Xía – Prek Chak)](https://www.vietnamtourism.com/en/ha-tien-to-kampot-and-kep-crossing-the-xa-xia-prek-chak) | 2026-11-14 | 2026-12-10 | kampot ↔ ha-tien, frontière Prek Chak |
| `vietnamtourism-ht-pq` | [Vietnam Tourism: Hà Tiên to Phú Quốc](https://www.vietnamtourism.com/en/transport/ha-tien-phu-quoc) | — | 2026-12-03 | ha-tien ↔ phu-quoc |
| `vietnamcoracle-boat` | [Vietnam Coracle: Vietnam to Cambodia by boat](https://www.vietnamcoracle.com/vietnam-to-cambodia-by-boat/) | — | 2026-12-10 | phnom-penh ↔ chau-doc, frontière Kaam Samnor |
| `northvietnam-pp-mdk` | [north-vietnam.com: Phnom Penh to Mondulkiri](https://north-vietnam.com/phnom-penh-to-mondulkiri/) | 2026-04 | 2026-12-10 | phnom-penh ↔ sen-monorom |
| `kep-cambodia` | [kep-cambodia.com: Rabbit Island](https://kep-cambodia.com/mainpages/rabbit-island-kep.html) | — | 2026-12-10 | kep ↔ koh-tonsay |
| `lonelyplanet-tonsay` | [Lonely Planet: Koh Tonsay](https://www.lonelyplanet.com/cambodia/kep/attractions/koh-tonsay/a/poi-sig/1382629/355893) | — | 2026-12-10 | kep ↔ koh-tonsay |
| `govuk-cambodia` | [GOV.UK foreign travel advice: Cambodia](https://www.gov.uk/foreign-travel-advice/cambodia/safety-and-security) | 2026-11-18 | 2026-12-10 | bangkok ↔ siem-reap-airport, sihanoukville ↔ koh-rong, sihanoukville ↔ koh-rong-samloem, frontière Poipet, frontière Cham Yeam |
| `govuk-thailand` | [GOV.UK foreign travel advice: Thailand](https://www.gov.uk/foreign-travel-advice/thailand/warnings-and-insurance) | — | 2026-12-10 | frontière Poipet, frontière Cham Yeam |
| `khmertimes-border` | [Khmer Times: Poipet–Aranyaprathet checkpoint remains closed](https://www.khmertimeskh.com/501907515/poipet-aranyaprathet-border-checkpoint-remains-closed-thai-navy-tells-public/) | — | 2026-12-10 | frontière Poipet |

## Noms khmers

Chaque nom est copié du titre de l’article km.wikipedia.org du lieu (jamais écrit de mémoire). Sans article trouvé, rien n’est affiché.

| Lieu | Nom khmer | Article |
|---|---|---|
| Phnom Penh | ភ្នំពេញ | https://km.wikipedia.org/wiki/%E1%9E%97%E1%9F%92%E1%9E%93%E1%9F%86%E1%9E%96%E1%9F%81%E1%9E%89 |
| Techo International Airport | អាកាសយានដ្ឋានអន្តរជាតិតេជោ | https://km.wikipedia.org/wiki/%E1%9E%A2%E1%9E%B6%E1%9E%80%E1%9E%B6%E1%9E%9F%E1%9E%99%E1%9E%B6%E1%9E%93%E1%9E%8A%E1%9F%92%E1%9E%8B%E1%9E%B6%E1%9E%93%E1%9E%A2%E1%9E%93%E1%9F%92%E1%9E%8F%E1%9E%9A%E1%9E%87%E1%9E%B6%E1%9E%8F%E1%9E%B7%E1%9E%8F%E1%9F%81%E1%9E%87%E1%9F%84 |
| Kampong Cham | ក្រុងកំពង់ចាម | https://km.wikipedia.org/wiki/%E1%9E%80%E1%9F%92%E1%9E%9A%E1%9E%BB%E1%9E%84%E1%9E%80%E1%9F%86%E1%9E%96%E1%9E%84%E1%9F%8B%E1%9E%85%E1%9E%B6%E1%9E%98 |
| Kratie | ក្រុងក្រចេះ | https://km.wikipedia.org/wiki/%E1%9E%80%E1%9F%92%E1%9E%9A%E1%9E%BB%E1%9E%84%E1%9E%80%E1%9F%92%E1%9E%9A%E1%9E%85%E1%9F%81%E1%9F%87 |
| Stung Treng | ក្រុងស្ទឹងត្រែង | https://km.wikipedia.org/wiki/%E1%9E%80%E1%9F%92%E1%9E%9A%E1%9E%BB%E1%9E%84%E1%9E%9F%E1%9F%92%E1%9E%91%E1%9E%B9%E1%9E%84%E1%9E%8F%E1%9F%92%E1%9E%9A%E1%9F%82%E1%9E%84 |
| Siem Reap | ក្រុងសៀមរាប | https://km.wikipedia.org/wiki/%E1%9E%80%E1%9F%92%E1%9E%9A%E1%9E%BB%E1%9E%84%E1%9E%9F%E1%9F%80%E1%9E%98%E1%9E%9A%E1%9E%B6%E1%9E%94 |
| Siem Reap–Angkor International Airport | អាកាសយានដ្ឋានអន្តរជាតិសៀមរាប-អង្គរ | https://km.wikipedia.org/wiki/%E1%9E%A2%E1%9E%B6%E1%9E%80%E1%9E%B6%E1%9E%9F%E1%9E%99%E1%9E%B6%E1%9E%93%E1%9E%8A%E1%9F%92%E1%9E%8B%E1%9E%B6%E1%9E%93%E1%9E%A2%E1%9E%93%E1%9F%92%E1%9E%8F%E1%9E%9A%E1%9E%87%E1%9E%B6%E1%9E%8F%E1%9E%B7%E1%9E%9F%E1%9F%80%E1%9E%98%E1%9E%9A%E1%9E%B6%E1%9E%94-%E1%9E%A2%E1%9E%84%E1%9F%92%E1%9E%82%E1%9E%9A |
| Battambang | ក្រុងបាត់ដំបង | https://km.wikipedia.org/wiki/%E1%9E%80%E1%9F%92%E1%9E%9A%E1%9E%BB%E1%9E%84%E1%9E%94%E1%9E%B6%E1%9E%8F%E1%9F%8B%E1%9E%8A%E1%9F%86%E1%9E%94%E1%9E%84 |
| Sihanoukville | ក្រុងព្រះសីហនុ | https://km.wikipedia.org/wiki/%E1%9E%80%E1%9F%92%E1%9E%9A%E1%9E%BB%E1%9E%84%E1%9E%96%E1%9F%92%E1%9E%9A%E1%9F%87%E1%9E%9F%E1%9E%B8%E1%9E%A0%E1%9E%93%E1%9E%BB |
| Sihanouk International Airport | អាកាសយានដ្ឋានអន្តរជាតិក្រុងព្រះសីហនុ | https://km.wikipedia.org/wiki/%E1%9E%A2%E1%9E%B6%E1%9E%80%E1%9E%B6%E1%9E%9F%E1%9E%99%E1%9E%B6%E1%9E%93%E1%9E%8A%E1%9F%92%E1%9E%8B%E1%9E%B6%E1%9E%93%E1%9E%A2%E1%9E%93%E1%9F%92%E1%9E%8F%E1%9E%9A%E1%9E%87%E1%9E%B6%E1%9E%8F%E1%9E%B7%E1%9E%80%E1%9F%92%E1%9E%9A%E1%9E%BB%E1%9E%84%E1%9E%96%E1%9F%92%E1%9E%9A%E1%9F%87%E1%9E%9F%E1%9E%B8%E1%9E%A0%E1%9E%93%E1%9E%BB |
| Koh Rong | កោះរ៉ុង | https://km.wikipedia.org/wiki/%E1%9E%80%E1%9F%84%E1%9F%87%E1%9E%9A%E1%9F%89%E1%9E%BB%E1%9E%84 |
| Koh Rong Samloem | កោះរុងសំឡឹម | https://km.wikipedia.org/wiki/%E1%9E%80%E1%9F%84%E1%9F%87%E1%9E%9A%E1%9E%BB%E1%9E%84%E1%9E%9F%E1%9F%86%E1%9E%A1%E1%9E%B9%E1%9E%98 |
| Kampot | ក្រុងកំពត | https://km.wikipedia.org/wiki/%E1%9E%80%E1%9F%92%E1%9E%9A%E1%9E%BB%E1%9E%84%E1%9E%80%E1%9F%86%E1%9E%96%E1%9E%8F |
| Kep | ក្រុងកែប | https://km.wikipedia.org/wiki/%E1%9E%80%E1%9F%92%E1%9E%9A%E1%9E%BB%E1%9E%84%E1%9E%80%E1%9F%82%E1%9E%94 |
| Koh Tonsay (Rabbit Island) | កោះទន្សាយ | https://km.wikipedia.org/wiki/%E1%9E%80%E1%9F%84%E1%9F%87%E1%9E%91%E1%9E%93%E1%9F%92%E1%9E%9F%E1%9E%B6%E1%9E%99 |
| Banlung | ក្រុងបានលុង | https://km.wikipedia.org/wiki/%E1%9E%80%E1%9F%92%E1%9E%9A%E1%9E%BB%E1%9E%84%E1%9E%94%E1%9E%B6%E1%9E%93%E1%9E%9B%E1%9E%BB%E1%9E%84 |
| Sen Monorom | សែនមនោរម្យ | https://km.wikipedia.org/wiki/%E1%9E%9F%E1%9F%82%E1%9E%93%E1%9E%98%E1%9E%93%E1%9F%84%E1%9E%9A%E1%9E%98%E1%9F%92%E1%9E%99 |
| Bangkok | បាងកក | https://km.wikipedia.org/wiki/%E1%9E%94%E1%9E%B6%E1%9E%84%E1%9E%80%E1%9E%80 |
| Ho Chi Minh City | ទីក្រុងហូជីមិញ | https://km.wikipedia.org/wiki/%E1%9E%91%E1%9E%B8%E1%9E%80%E1%9F%92%E1%9E%9A%E1%9E%BB%E1%9E%84%E1%9E%A0%E1%9E%BC%E1%9E%87%E1%9E%B8%E1%9E%98%E1%9E%B7%E1%9E%89 |
| Hà Tiên | — | volontairement omis : le titre km.wikipedia est un nom historique khmer contesté (Koh Tral / Peam), pas le nom courant |
| Phú Quốc | — | volontairement omis : le titre km.wikipedia est un nom historique khmer contesté (Koh Tral / Peam), pas le nom courant |
| Châu Đốc | — | pas d’article km.wikipedia trouvé |
| Don Det (4,000 Islands) | ដនដេត | https://km.wikipedia.org/wiki/%E1%9E%8A%E1%9E%93%E1%9E%8A%E1%9F%81%E1%9E%8F |

## Photos

Photos Unsplash (licence Unsplash). La liste des photos et de leurs auteurs est dans `src/data/images.ts`, et nulle part ailleurs : aucun crédit n’est affiché sur le site.

## Cartes

Natural Earth 1:10m, domaine public : pays et frontières via le paquet `world-atlas` (countries-10m), lacs (`ne_10m_lakes`) et fleuves (`ne_10m_rivers_lake_centerlines`). Pré-projetés par `npm run map:land`.
