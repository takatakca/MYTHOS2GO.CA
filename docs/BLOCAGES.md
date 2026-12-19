# Blocages — MYTHOS2GO (historique du 9 décembre 2026)

> **État actuel, 12 décembre 2026** : Taktak est autorisé par Matt à opérer le DNS, le déploiement et la configuration ; seuls paiement, code, signature et saisie de secret restent des gestes Matt. Le panneau Coolify répond HTTP 200, mais l'inventaire exige une authentification (401). L'application Mythos dédiée n'est pas identifiée, et `mythos.pppmtl.com`, `mythosgo.ca` et `mythos2go.ca` restent NXDOMAIN. La CI nº 25 du SHA `f74f660f` est verte 2/2 (338 tests), sans déploiement public. **La livraison directe et ses anciens frais PPP de 5 $ ont déjà été retirés du parcours** ; le point 10 ci-dessous est historique, non un état du code courant. La caisse attend la vérification du marchand NDG et de ses options. Voir [le guide de relève opérateur](DEPLOIEMENT-OPERATEUR-2026-12-12.md).


Ce fichier liste ce qui ne peut PAS être terminé sans une décision, un fichier ou un paiement de Matt.
Aucune de ces valeurs n'a été devinée ni inventée. Aucun achat n'a été fait.

## Ce que Matt doit fournir ou décider

1. **Logo officiel de Mythos & Go.** Aucun fichier de logo n'existe dans le dépôt ni dans le Drive. Le site utilise une marque en texte générée (`src/components/brand/brand-mark.ts`). À fournir : le logo (SVG ou PNG haute résolution).
2. **Domaine mythosgo.ca.** Non acheté (achat réservé au propriétaire). Le site reste sur `mythos.pppmtl.com` (`src/config/site.ts`, `src/config/business.ts`, `src/config/brands.ts`). À décider : acheter le domaine, puis donner l'ordre de changer `SITE_URL` et le domaine de la marque.
3. **Menu de Saint-Léonard.** Le menu de cet emplacement est marqué « non publié » (`src/config/locations.ts`). À confirmer : le menu offert à Saint-Léonard et son ouverture à la commande en ligne.
4. **Contradictions dans les fiches Drive (Mythos & Go).** Les trois fiches de listage ne concordent pas avec le fichier maître v3 sur : les heures (16 h–3 h ou 10 h–23 h au lieu de 11 h–23 h), le courriel de contact (takatak.ca@gmail.com ou mythosgo.ca@gmail.com) et le site web. Le site applique le fichier maître v3 (11 h–23 h, 450-999-4999). À trancher : quelle valeur est la bonne pour chaque fiche.
5. **Adresse de Hochelaga (3583 rue Sainte-Catherine E).** Fermée selon la consigne de Matt, mais `COMPANY-INFORMATION.md` (fichier maître) la liste encore comme emplacement. Elle n'est pas utilisée dans le code de Mythos & Go. À décider : corriger le fichier maître ou confirmer l'adresse.
6. **Application mobile.** Le dossier de l'application mobile de pppmtl n'a pas été copié (le code de l'API mobile web est là, `src/lib/mobile`). À décider : veut-on une application Mythos & Go, et avec quel logo.
7. **Flux de déploiement.** Le workflow de déploiement de pppmtl (Coolify) n'a pas été copié. La CI (`.github/workflows/ci.yml`) a été conservée. À décider : où et comment déployer (hébergement Coolify, domaine, variables d'environnement). Les secrets (Clover, Stripe, SMTP, PostgreSQL) restent dans le coffre sécurisé : jamais dans GitHub.
8. **Photos réelles de Mythos & Go.** Aucune photo de devanture ou d'équipe n'a été fournie. Les pages marketing utilisent des photos de plats réels du catalogue Clover de la marque (`src/config/brand-photos.ts`). Le fil social est vide volontairement. À fournir : photos réelles (devanture, équipe, plats) et publications de la marque.
9. **Textes de marque (histoire, franchise, carrières, récompenses, offres).** Aucun texte de marque officiel n'existe encore pour l'histoire, l'offre de franchise, les carrières, le programme de récompenses ni les offres. Les textes factuels actuels se limitent au menu, aux deux cuisines et aux heures canoniques. À fournir : textes officiels ou confirmation que ces pages doivent être retirées.
10. **Frais de livraison du site.** Le code garde des frais fixes de 5 $ hérités de PPP (`src/config/delivery.ts`), avec une zone de livraison autour de NDG « à confirmer avec le propriétaire ». Les multiplicateurs ×1,20 (livraison) et ×1,15 (ramassage DoorDash) du fichier maître concernent les menus Uber Eats et DoorDash, pas le site : le site affiche le prix en succursale. À décider : les frais et la zone de livraison du site de Mythos & Go.
11. **Services affichés.** `src/config/business.ts` annonce repas sur place, ramassage et livraison. Seuls ramassage et livraison sont confirmés par les notes. À confirmer : le repas sur place.
12. **Liens de livraison.** Un lien Uber Eats « Mythos & Go » (Saint-Léonard) est déjà actif dans les données de marque héritées et paraît dans `/llms.txt` ; je ne l'ai ni créé ni vérifié. Les liens Uber Eats et DoorDash de Mythos & Go sont marqués « masqué » ou « désactivé » dans `src/config/brands.ts`. À confirmer avant de les rendre publics.
13. **Carte « PPP Pizzeria » et autres marques du groupe sur `/marques`.** Le répertoire des marques du groupe affiche une carte PPP Pizzeria (rôtisserie, pizza, poutine, heures 16 h–3 h) et d'autres marques sœurs. À décider : garder ce répertoire de groupe ou le limiter à Mythos & Go.
14. **Autres marques dans `brands.ts`.** Les blocs des marques sœurs (descriptions avec « boisson », plats d'autres marques) sont conservés pour le fonctionnement des pages de marques. Ils ne font pas partie des données Mythos & Go.

## Ce qui n'est pas vérifiable d'ici

- Le mode LIVE réel de Clover, BMO, Uber et DoorDash : aucune clé n'est dans le dépôt (par règle). Le code est en production par défaut ; seules les variables `CLOVER_ENV`, `DOORDASH_ENV` et l'état Uber activent un mode test, et elles doivent rester vides en production.
- La CI sur PostgreSQL : elle est exécutée par GitHub, pas ici.
- Les transactions réelles.

— Taktak
