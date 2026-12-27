# Echo Protocol · Décisions

**Concept retenu** — Coopérer avec ses versions précédentes. TypeScript avec Phaser reste une proposition. Arbitrer collisions entre clones, nombre maximal de boucles, commandes mobiles et accessibilité avant production artistique.

## Politique commune
La visibilité publique du code ne donne pas de droit général de réutilisation. La [licence](../LICENSE) et les [règles de marque](../BRANDING.md) reprennent les conditions du portfolio. Documenter chaque nouvelle décision avec son statut, sa raison, les alternatives écartées, ses conséquences et la condition de réexamen.

## EP-01 · Choix artistique validé
L’utilisateur retient l’option B, Abyss Protocol, pour Echo Protocol. Le laboratoire sous-marin en pixel art 2D sépare visuellement les profondeurs et le trajet jouable. Garder la faune derrière les vitres et réduire son contraste si elle détourne le regard du circuit. La [maquette du sas](Abyss-Protocol.png) a été validée par l’utilisateur.

## EP-01 · Propositions à valider
Voir le [document de conception](GAME_DESIGN.md). Des échos à trajectoire immuable facilitent la planification. En contrepartie, un écho peut retraverser une porte fermée. Réexaminer cette règle si les joueurs confondent l’écho et le personnage actif. La limite de trois échos vise la lisibilité. Les contrôles et la pile technique restent ouverts.

## EP-02 · Choix pour le prototype

JavaScript et Canvas 2D permettent un fichier hors ligne sans installation. Revoir TypeScript et Phaser si plusieurs salles le justifient. Le couloir horizontal utilise des pas de 30 ticks, trois pistes immuables et un passage réservé après le verrou. La raie appartient au décor fixe généré à partir de la maquette. Particules et lumières animent la baie. Les sprites proviennent du kit.
