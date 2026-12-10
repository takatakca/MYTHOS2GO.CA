# Mythos & Go à NDG · Rapprochement du 10 décembre 2026

**Les 12 prix de base concordent. Huit plats proposent dans la PR des choix absents des fiches publiques Clover.** Le lien de commande NDG mène à [On2GO.ca sur Clover](https://6280.cloveronline.com/menu/all). Son en-tête indique le **6284**, avenue Somerled. La [PR nº 1](https://github.com/takatakca/MYTHOS2GO.CA/pull/1), [PPP](https://pppmtl.com/marques/mythos) et [ON2GO](https://on2go.ca/restaurants/mythos-and-go/) indiquent le **6280**. Confirmer l’identité du marchand et la cuisine de destination avant d’activer la commande directe.

## Comparaison par article

Les liens pointent vers les fiches Clover, toutes accessibles en HTTP 200. Les prix sont en dollars canadiens, hors suppléments. Dans les colonnes doubles, le premier nombre correspond à la fiche publique et le second à la PR. La colonne « Choix » inclut les options gratuites et payantes, obligatoires et facultatives.

| Article | Référence Clover | Prix | Groupes obligatoires | Choix | Groupes supplémentaires dans la PR |
| --- | --- | ---: | ---: | ---: | --- |
| Assiette gyros | [1JBFM5YK1MSGT](https://6280.cloveronline.com/menu/assiette-gyros-1JBFM5YK1MSGT) | 15,99 | 4 / 5 | 51 / 60 | Format d’assiette requis, viande en extra |
| Assiette souvlaki porc | [93A61ZY15KTWY](https://6280.cloveronline.com/menu/assiette-souvlaki-porc-93A61ZY15KTWY) | 16,99 | 4 / 5 | 51 / 61 | Nombre de souvlakis requis, viande en extra |
| Assiette souvlaki poulet | [D74FME072WNFE](https://6280.cloveronline.com/menu/assiette-souvlaki-poulet-D74FME072WNFE) | 16,99 | 4 / 5 | 51 / 61 | Nombre de souvlakis requis, viande en extra |
| Trio nº 12 | [H5QAG8XDM7KC0](https://6280.cloveronline.com/menu/trio-12-2-assiettes-deux-brochettes-poulet-ou-porc-2-breuvages-H5QAG8XDM7KC0) | 39,99 | 4 / 4 | 26 / 26 | Aucun |
| Pita ou wrap gyros | [R06FJ1J754K70](https://6280.cloveronline.com/menu/pita-wrap-gyros-R06FJ1J754K70) | 8,49 | 3 / 3 | 53 / 59 | Viande en extra |
| Pita ou wrap souvlaki porc | [DJY7QBZW0SCCG](https://6280.cloveronline.com/menu/pita-wrap-souvlaki-porc-DJY7QBZW0SCCG) | 8,99 | 3 / 3 | 53 / 59 | Viande en extra |
| Pita ou wrap souvlaki poulet | [143A5SF8PBW3G](https://6280.cloveronline.com/menu/pita-wrap-souvlaki-poulet-143A5SF8PBW3G) | 8,99 | 3 / 3 | 53 / 59 | Viande en extra |
| Salade grecque | [3X7W15NDS9YK4](https://6280.cloveronline.com/menu/salade-grecque-3X7W15NDS9YK4) | 12,49 | 2 / 2 | 27 / 35 | Viande et vinaigrette en extra |
| Poutine gyros | [H9Q6YDCSNF218](https://6280.cloveronline.com/menu/poutine-gyros-H9Q6YDCSNF218) | 9,00 | 1 / 1 | 45 / 45 | Aucun |
| Sous-marin gyros | [YVZKRHA5SZWCP](https://6280.cloveronline.com/menu/sous-marin-gyros-YVZKRHA5SZWCP) | 9,35 | 2 / 2 | 56 / 56 | Aucun |
| Pizza gyros | [GDW759EPRDWHW](https://6280.cloveronline.com/menu/pizza-gyros-GDW759EPRDWHW) | 11,99 | 2 / 2 | 60 / 61 | Mozzarella en extra |
| Feta, 2 portions | [SH6288Z189A7W](https://6280.cloveronline.com/menu/2-fromage-feta-SH6288Z189A7W) | 2,79 | 0 / 0 | 0 / 0 | Aucun |
| **Total** | **12 fiches** | | **32 / 35** | **526 / 582** | **12 groupes sur 8 plats** |

## Conséquences pour la commande

- **Trois assiettes.** La PR exige un choix de format gyros (`048G7K2MFJS0M`) ou de quantité de souvlaki (`HETG9QPZG95V4`). Les suppléments vont jusqu’à 6,00 $. Les deux groupes de sauce visibles sur chaque fiche ont des choix distincts. Conserver la distinction entre sauce du plat et vinaigrette.
- **Neuf groupes facultatifs supplémentaires.** La PR affiche la viande à 2,92 $ sur les six assiettes et pitas, les garnitures de viande à 2,71 $ et la vinaigrette à 1,25 $ sur la salade, et la mozzarella à 3,33 $ sur la pizza.
- **Contrôle avant ouverture.** Comparer les groupes avec l’inventaire actif du marchand NDG confirmé. Une différence de canal peut expliquer une absence sur la fiche publique. Dans la [validation de caisse](../src/lib/integration/providers/clover/checkout.ts), une sélection inconnue ou un choix obligatoire manquant entraîne `menu_changed`. Tester ces cas et les montants en environnement de test avant de modifier le catalogue.
- **Fiches externes.** PPP reprend les 12 prix. ON2GO indique 15,99 $ pour chacune des deux assiettes souvlaki, 10,00 $ pour le sous-marin et 3,33 $ pour la feta. PPP mentionne encore Hochelaga. PPP et ON2GO annoncent 16 h à 3 h à NDG. ON2GO annonce 9 h à 21 h à Saint-Léonard. La PR retient deux cuisines ouvertes de 11 h à 23 h.

## Portée du contrôle

Lecture sans cache le 10 décembre vers 18 h 27, heure de Montréal. Comparaison avec la [révision 0a512800](https://github.com/takatakca/MYTHOS2GO.CA/tree/0a5128007f797a7445dad7a133bce81937a0bb6e), son [inventaire du 29 octobre](../src/data/clover/inventory.snapshot.json) et ses [règles d’affichage](../src/lib/integration/providers/clover/site-groups.ts). Les suggestions commerciales sont exclues. Les groupes réutilisés sont comptés une fois par plat.

Sur les **79 groupes communs**, les 526 choix visibles et leurs suppléments concordent après rapprochement des libellés par article et par groupe. Les minima affichés et les 44 plafonds explicitement chiffrés concordent également. Les 35 autres plafonds restent à confirmer. Les fiches publiques ne prouvent ni les identifiants internes des options ni l’acceptation en caisse. Aucun ajout au panier, achat, paiement ou changement de tarif.
