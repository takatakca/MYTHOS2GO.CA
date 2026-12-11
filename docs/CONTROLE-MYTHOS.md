# Mythos & Go — état du 10 décembre 2026

La PR nº 1 contient le site candidat. La branche principale contient encore le dossier documentaire. Le dépôt du site parent et les sites des autres marques ne sont pas des cibles de déploiement de cette PR.

## Décisions de lancement mises à jour

Cette note actualise les points 2, 3, 7, 10, 11 et 12 de [la liste du 9 décembre](BLOCAGES.md).

- Le sous-domaine prévu est `mythos.pppmtl.com`. Les contrôles DNS du 10 décembre ne trouvent aucun enregistrement pour ce nom. Confirmer la ressource d’hébergement qui appartient à Mythos et le domaine attribué avant de publier.
- Deux cuisines accueillent les clients de 11 h à 23 h. Le menu direct de NDG se compose de 12 plats dans 7 catégories. Le site montre les coordonnées de Saint-Léonard et sa fiche Uber Eats. Il ne transfère pas les commandes de cette cuisine à NDG. Confirmer le menu et le compte marchand propres à Saint-Léonard avant toute ouverture de la commande directe.
- Les frais et les zones de livraison de PPP ont été retirés du parcours Mythos. La livraison directe reste fermée en attendant confirmation de la cuisine, des frais et des secteurs desservis. Le client peut appeler pour vérifier la disponibilité. Les annonces de repas sur place et d’application mobile ne sont pas requises pour commander.
- Pour NDG, vérifier séparément dans Clover le compte du 6280, avenue Somerled. Fournir la valeur contrôlée au serveur sous le nom indiqué dans [la configuration](../.env.example). Un identifiant absent ou différent empêche les appels réels au marchand et le traitement des notifications Clover. Aucun identifiant ou secret de production ne doit être versé au dépôt.
- Les tests PostgreSQL utilisent une base éphémère. La configuration du serveur public, l’acheminement vers la cuisine et la messagerie restent à certifier. Une caisse indisponible affiche le panier et le téléphone de la cuisine sans solliciter de coordonnées de paiement.

## Vérification après déploiement

Compiler avec `bun install --frozen-lockfile`, puis `NITRO_PRESET=node-server bun run build`. Fournir `SOURCE_COMMIT` à la compilation avec les 40 caractères du commit réellement livré. Quand le dossier Git est présent, la compilation privilégie la révision extraite par Git. Le serveur démarre par `node .output/server/index.mjs`. Le champ `commitSource` de `/healthz` doit valoir `build`. Une révision fournie seulement au démarrage (`runtime`) ou absente (`unknown`) ne permet pas de certifier la publication.

Une fois l’origine HTTPS confirmée, exécuter dans une copie placée sur la révision déployée

```sh
node scripts/verify-mythos.mjs "$PUBLIC_SITE_URL" "$(git rev-parse HEAD)"
```

Ce contrôle lit uniquement la santé, le catalogue, les 12 photos et 26 pages publiques. Il compare les 12 prix de base, le rattachement du menu à NDG, les liens Uber Eats de Saint-Léonard et l’absence de formulaire inactif en pied de page. Voir le [rapprochement Clover](RAPPROCHEMENT-MYTHOS-2026-12-10.md) pour les différences à confirmer avant ouverture. Une redirection, un mauvais service, une version différente ou un contrat de menu incohérent font échouer le contrôle. Le résultat ne prouve ni le paiement, ni le fonctionnement du transporteur, ni la remise de courriels. Revoir les critères du script si les tarifs, le catalogue ou la couverture de livraison approuvés changent.

## Validation du prix avant une demande de paiement

Le serveur relit l’inventaire Clover sans réutiliser le cache de consultation au moment de préparer le paiement. Il compare les montants en cents de chaque article et de chaque choix sélectionné au panier que le serveur a reconstruit. Un écart, même compensé sur une autre ligne, interrompt la demande par carte ou Interac. En production, une lecture indisponible empêche aussi la demande. Ces vérifications ne tranchent ni l’adresse du marchand ni les différences entre canaux relevées dans le rapprochement.

## Contrôle manuel sans envoi

1. Vérifier la recherche de salade grecque dans les trois langues. Deux petites salades doivent afficher un sous-total de 24,98 $.
2. Choisir Saint-Léonard, recharger, puis ouvrir le menu et le panier. La cuisine reste sélectionnée. La cueillette à NDG exige un choix explicite.
3. Vérifier que la livraison renvoie au téléphone sans demander d’adresse ni afficher de frais non approuvés. Tester le clavier, le petit écran et les liens de chaque cuisine. Ne soumettre aucune commande.
