Revue design des pages questions de khroutes (https://khroutes.com).

Ce qui est en ligne : /is-cambodia-safe — rendue par src/app/[slug]/page.tsx, src/data/questions.ts.
La page est en ligne mais le rendu ne va pas : la FAQ est cassee (texte en vrac, en gras, illisible), il n'y a aucune photo, aucun bloc CTA vers les trajets et destinations, et la mise en page est pauvre (du texte nu, pas de cartes, des tailles de texte minuscules). Le reste du site est bien meilleur. Demande de Kylian : revoir le design de ces pages, en se basant sur le design du site.

Travail demande :
1. Le gabarit (src/app/[slug]/page.tsx, src/data/questions.ts) : refais-le au niveau du reste du site. Lis les pages les plus abouties du depot (destination, route, accueil) et reprends la meme grille, les memes tokens (couleurs, polices, espacements), les memes composants (cartes, photos, icones, boutons). Compare le rendu en local si tu peux (npm run dev).
2. FAQ : chaque question en titre lisible, reponse lisible, accordeon (<details>) ou cartes — jamais de paragraphes compacts en gras. Garde le JSON-LD FAQPage.
3. Photos : utilise les photos deja presentes dans le depot (public/img et src/data/images.ts, ou l'equivalent local) qui collent au sujet de la page. Rien de nouveau telecharge.
4. Conversion : ajoute des blocs CTA vers les pages trajets et destinations liees de la page (cartes avec photo, nom, acces, et un bouton principal clair). C'est le but : la page question amene vers les trajets/excursions.
5. Mobile 375px et desktop : verifie les deux.
6. Passe toutes les pages questions deja publiees sur le site avec ce gabarit (une seule pour l'instant : /is-cambodia-safe).

Contraintes : ne change ni les slugs, ni les H1, ni les mots-cles, ni les liens internes existants ; pas de nouvelle dependance ; aucun chiffre invente ; le build et le lint passent ; pas de refonte du reste du site.
Termine quand : le build du site passe, un seul commit sur main, pas de push.