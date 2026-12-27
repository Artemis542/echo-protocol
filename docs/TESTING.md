# Echo Protocol · Recette

Plan de test futur. Maintenir la plaque du temps 4 s au temps 20 s. Au second passage, tenter la porte à 2 s puis à 6 s. Attendre respectivement fermeture et ouverture. Rejouer après pause et réinitialisation.

Pour chaque scénario, noter environnement, révision, entrée fictive, résultat attendu, observation et statut. Distinguer réussi, échoué, bloqué et non exécuté. Conserver les preuves non sensibles. Vérifier aussi les [risques](SECURITY.md).

## EP-01 · Vérification de la frise

Dans [la salle témoin](SALLE-01.html), contrôler les états à 2, 4, 6 et 8 s du passage 2. Vérifier aussi le terme à 20 s du passage 1. La frise utilise un scénario écrit à l’avance.

Pour le futur moteur, vérifier que le joueur présent ne peut pas sortir seul, que R ne crée aucune piste, que la quatrième piste n’écrase rien et que l’arrivée au pas 1 200 gagne avant la remise à zéro. Comparer chaque état logique à 30 et 60 images par seconde avec les mêmes entrées.

## EP-02 · Régression locale

Depuis la racine, exécuter python3 scripts/build.py, node scripts/test.cjs, puis python3 scripts/browser.py avec Playwright Python et Chromium sous Linux. Le test navigateur injecte le fichier autonome en mémoire et pilote son horloge. Contrôler la victoire au clavier, la pause et la prévisualisation sans mutation, puis la victoire par deux destinations tactiles. Tester aussi à horloge réelle en maintenant gauche quatre secondes, Espace, puis droite six secondes.
