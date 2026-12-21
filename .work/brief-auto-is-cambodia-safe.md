Publication automatique : une page du plan de contenu de khroutes.

Crée la page /is-cambodia-safe : « Is Cambodia safe for tourists? ».
Mot-clé principal : « is cambodia safe for tourists » (110 recherches/mois) — dans le title, le H1 et le premier paragraphe.
Angle : Ce qu'il faut savoir avant de partir : securite, arnaques courantes, zones a eviter et reflexes utiles.

SOCLE A CREER (premiere page de cette famille sur le site) : Aucune page de ce genre n'existe encore sur ce site : cree d'abord le socle des pages questions. Ajoute une route dynamique a la racine (app/[slug]/page.tsx, comme sur ~/projects/vietroutes : memes conventions, generateStaticParams sur les slugs, generateMetadata, canonical, JSON-LD FAQPage + Article, ou une section /questions/[slug] si le depot l'impose). Cree un fichier de contenu dedie (src/content/questions/... ou src/data/questions.ts au plus proche du style du depot), le registre qui liste les pages, l'ajout au sitemap (app/sitemap.ts) et a llms.txt s'il existe. Structure de page : carte reponse en tete (la reponse en une phrase + 3 faits cles), puis les sections, puis la FAQ. Les 'liens' ci-dessous sont les pages trajets/destinations du site a mettre en avant (cartes ou encadres 'Pour y aller') : ce sont les pages de conversion, chaque page question doit y renvoyer clairement. Au moins trois pages existantes du site doivent aussi pointer vers la nouvelle (destinations, routes, listes). Ensuite ecris la page demandee.

Plan de la page (les H2 attendus ; adapte si le sujet le demande) :
- The short answer
- Is Cambodia safe right now?
- Scams and things to watch for
- Roads, night buses and driving
- Health and insurance

Questions auxquelles la page doit répondre (section FAQ, avec le balisage) :
- Is it safe to travel to Cambodia right now?
- What to avoid in Phnom Penh?
- Is Cambodia safe for solo travellers?
- What should I be careful of in Cambodia?

Pages du site à lier (liens internes) : /destinations/siem-reap, /destinations/phnom-penh, /trip
Si la page existe déjà dans le dépôt en brouillon (champ draft / status), écris son contenu éditorial et passe-la en ligne (live) : ne crée pas de doublon.

Avant d'écrire : lis le dépôt (README.md, AGENTS.md s'il existe) et regarde comment sont faites 2 pages existantes du même genre (fichier de contenu, composant, registre, sitemap, langue, style). Reprends exactement la même structure et les mêmes composants. Ne change ni le design, ni le menu, ni les composants partagés.
Pages qui existent aujourd'hui : /, /about, /authors, /borders, /contact, /destinations, /destinations/battambang, /destinations/kampot, /destinations/koh-rong, /destinations/phnom-penh, /destinations/siem-reap, /destinations/sihanoukville, /routes, /routes/bangkok-to-siem-reap, /routes/battambang-to-phnom-penh, /routes/battambang-to-siem-reap, /routes/ha-tien-to-kampot, /routes/ho-chi-minh-city-to-phnom-penh, /routes/kampot-to-ha-tien, /routes/kampot-to-kep, /routes/kampot-to-phnom-penh, /routes/kep-to-kampot, /routes/kep-to-koh-tonsay, /routes/koh-rong-samloem-to-sihanoukville, /routes/koh-rong-to-phnom-penh, /routes/koh-rong-to-sihanoukville, /routes/koh-tonsay-to-kep, /routes/phnom-penh-to-battambang, /routes/phnom-penh-to-ho-chi-minh-city, /routes/phnom-penh-to-kampot, /routes/phnom-penh-to-kep, /routes/phnom-penh-to-koh-rong, /routes/phnom-penh-to-siem-reap, /routes/phnom-penh-to-sihanoukville, /routes/phnom-penh-to-techo-airport, /routes/siem-reap-airport-to-siem-reap, /routes/siem-reap-to-bangkok, /routes/siem-reap-to-battambang, /routes/siem-reap-to-phnom-penh, /routes/siem-reap-to-siem-reap-airport, /routes/siem-reap-to-sihanoukville, /routes/sihanoukville-airport-to-sihanoukville, /routes/sihanoukville-to-koh-rong, /routes/sihanoukville-to-koh-rong-samloem, /routes/sihanoukville-to-phnom-penh, /routes/sihanoukville-to-siem-reap, /routes/sihanoukville-to-sihanoukville-airport, /routes/techo-airport-to-phnom-penh, /routes/techo-airport-to-siem-reap-airport, /trip

Contenu : 4 à 7 sections utiles, une FAQ de 4 à 6 questions, 800 à 1200 mots, ton concret, zéro tic d'IA. AUCUN chiffre inventé : reprends les faits déjà présents dans le dépôt (fichiers de faits). Les sources, crédits et liens partenaires vivent uniquement sur /transparence : ne les cite pas dans le texte (pas de « selon … », pas de bloc Sources, pas de mention « lien partenaire », pas de crédit).

Liens internes : la nouvelle page renvoie vers ses voisines naturelles ; au moins trois pages existantes pointent vers elle (listes, cartes, textes, related).
SEO : title ≤ 60 caractères, description 140-160 caractères, H1 avec le mot-clé, canonical, données structurées cohérentes avec le reste du site.
Périmètre : cette page et son raccordement uniquement. Pas de refonte, pas de nouvelle dépendance, et ne touche pas au CTA du haut ni à la barre sticky mobile (déjà en place). Tu peux lancer le build du dépôt pour vérifier.
Terminé quand : le build du site passe ; un seul commit sur main ; pas de push.
