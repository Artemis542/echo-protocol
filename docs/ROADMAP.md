# Echo Protocol · Feuille de route

Les cases cochées indiquent les livrables réalisés. EP-01 couvre le scénario sur papier uniquement. Les autres sont des lots proposés dans leur ordre de dépendance, sans échéance promise. Voir [les preuves](PROGRESS.md) et [la recette](TESTING.md).

## [x] EP-01 · Salle témoin

[Maquette du sas à 4 s](Abyss-Protocol.png) · [Scénario et chronologie](GAME_DESIGN.md) · [Frise](SALLE-01.html). Décrire la première boucle où le joueur maintient la plaque et la seconde où son clone ouvre le passage.

**Critère de sortie** — Une chronologie pas à pas explique la victoire en deux boucles et le comportement à la limite des 20 secondes.

## [x] EP-02 · Simulation et replays

[Simulation et relectures](../game/core.js) · [Tests](../scripts/test.cjs).

**Critère de sortie** — Une même suite de commandes produit les mêmes états à 30 et 60 images par seconde.

## [ ] EP-03 · Niveaux et interface

Prototyper lasers, portails, progression et redémarrage. Prévoir un mode visuel réduit.

**Critère de sortie** — Trois niveaux possèdent une solution rejouable et restent lisibles sans dépendre uniquement de la couleur.

## [ ] EP-04 · Création et scores

Explorer éditeur, validation de niveau et classement local par boucles.

**Critère de sortie** — Exporter puis relire un niveau valide et refuser un niveau mal formé sans perdre la progression.

## Ressources visuelles disponibles

[Kit graphique 01](../Kit/LIRE-MOI.md) · [Preuves](PROGRESS.md). Tester les pivots dans le moteur lors de l’intégration.
