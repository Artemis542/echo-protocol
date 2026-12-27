# Echo Protocol · Architecture

Le moteur JavaScript game/core.js avance à 60 pas par seconde. game/view.js orchestre Canvas 2D, DOM, entrées et effets Web Audio. scripts/build.py incorpore les images et les sources dans index.html. Le jeu utilise uniquement la mémoire vive. Aucun serveur requis. Les propositions ci-dessous concernent une évolution éventuelle.

## Pistes pour plusieurs niveaux

TypeScript et Vite pour un jeu web statique. Phaser 3 gère les scènes, les sprites, la caméra et les effets. Utiliser des contrôles HTML pour les menus et la frise. Aucun serveur nécessaire pour la première démo.

| Module futur | Responsabilité | Garantie |
|---|---|---|
| core | État initial, grille, pas et conditions de sortie | Ne lit ni horloge murale ni API graphique |
| replay | Commandes par pas et positions résolues des pistes | Une piste validée reste identique quand une porte change |
| levels | Plans JSON versionnés, plaques, seuils, dépendances | Vérifier dimensions, coordonnées, références et règles avant chargement |
| view | Interpolation, sprites et effets | Aucun effet graphique ne peut activer une plaque |
| ui | Clavier, boutons, pause, frise et indices | Consulter la frise ne modifie pas le monde |
| save | Réglages et progression versionnés dans localStorage | Repli en mémoire si le stockage est refusé |

### Horloge et ordre de résolution

60 pas par seconde simulée. Un passage contient 1 200 pas, avec la position initiale à l’indice 0 puis les états 1 à 1 200. Une case exige 30 pas. Le rendu peut interpoler les positions. Le calcul du jeu reste entier. En cas de blocage prolongé du navigateur, suspendre le jeu plutôt que de sauter des entrées.

1. Lire l’entrée du pas et les positions enregistrées des échos.
2. Résoudre les déplacements engagés et les collisions du joueur selon l’état précédent des portes. Une traversée commencée est réservée.
3. Échantillonner les plaques après déplacement, puis calculer les portes et lasers pour le pas suivant. Une entrée sur A à 4 s apparaît dans l’état 240. Le premier déplacement autorisé commence au pas 241.
4. Vérifier les dangers actifs du pas, puis la sortie, puis la clôture éventuelle. Un danger prime sur la sortie en cas de conflit. Le validateur doit refuser de superposer un danger fixe et la sortie.
5. Mémoriser la position. Si une validation anticipée survient en mouvement, terminer la case engagée, puis compléter la piste par la dernière position. Restaurer l’état initial avant le passage suivant.

Pour les tests, conserver version du moteur, identifiant et version du niveau, commandes par pas et positions résolues. Les commandes servent à reproduire une tentative depuis son état de départ. Les échos utilisent les positions. Tester le cœur avec Vitest sans Phaser, puis les parcours navigateur avec Playwright. Aucun paquet installé à ce stade.
