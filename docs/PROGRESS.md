# Echo Protocol · Journal de vérification

## Initialisation de la continuité

Cadrage du gameplay et rédaction de la salle témoin. Aucun moteur, niveau exécutable ou test de simulation disponible.

Les sept skills, les documents de continuité et le contrôle documentaire ont été intégrés. Aucun changement fonctionnel dans ce lot documentaire.

## Format des prochaines entrées

Révision et lot | objectif | changements | commandes et résultats | contrôles non exécutés | risques | décision et prochaine action. Ajouter une entrée par lot, sans effacer les échecs précédents.
Contrôle documentaire local réussi avec python3 scripts/check_docs.py.

## EP-01 · Étude de la salle témoin
Le document de conception et le schéma interactif décrivent deux boucles complètes jusqu’à la sortie. Les décisions de gameplay restent proposées. Le contrôle des liens inclut maintenant GAME_DESIGN.md. Le premier test de visibilité a mal interprété le trait SVG vertical de largeur géométrique nulle. Le contrôle du style calculé a ensuite réussi dans Chromium à 390 et 1 280 px pour les deux passages, fin à 20 s et victoire à 8 s. Lecture visuelle du schéma à 4 s. Aucun test du moteur ou sur appareil physique. Risque à observer en maquette, la distinction entre trajectoire enregistrée et déplacement actuel.

## EP-01 · Abyss Protocol
Option B retenue. Contrôle visuel de la [maquette](Abyss-Protocol.png) à 4 s, plaque active, porte ouverte et 16 s restantes. Le curseur est légèrement en avance sur sa position de départ mais reste en deçà des 20 % attendus. Vérifier la synchronisation dans le futur prototype. Aucun test joueur à ce stade.

## Kit 01 · Maquette validée
Sources et galerie dans Kit. Chromium a bloqué la navigation file locale. Le chargement du même HTML en mémoire via Playwright a permis de vérifier les dimensions à 320 et 1920 px, le clavier, la lecture tactile simulée à 375 px et le mouvement réduit. Les 20 bandes contiennent 135 cases non vides. Vérification visuelle du PDF de six pages et correction du trajet de sortie à 8 s. Reconstruction via python3 Kit/Sources/build.py. Aucun test sur appareil réel ou dans un moteur. Réviser les dessins dans Sources avant réexport.

## EP-02 · Le sas jouable

Simulation fixe et rendu Canvas autonome. Tests Node réussis sur l’équivalence 30/60, la victoire au pas 1200, le plafond des trois pistes, la validation différée et le passage réservé. Le premier sélecteur Playwright de prévisualisation visait deux éléments. Après ciblage du bouton, tests Chromium réussis au clavier et tactile simulé, largeurs 320, 375, 844 et 1366. Un parcours à horloge réelle atteint la sortie au pas 360, environ 55 images/s sur 552 images en Chromium sans interface, sans référence antérieure. Aucun test sur téléphone physique ou Safari. Pas de niveaux supplémentaires ni de sauvegarde. Suite éventuelle EP-03.

## Publication initiale · GitHub
Licence personnelle et éducative, politique de marque et capture du niveau ajoutées. Sur copie propre, scripts/build.py reproduit index.html octet pour octet. scripts/check_docs.py, node scripts/test.cjs et python3 scripts/browser.py réussissent. Le motif de clé apparent dans le HTML provient du PNG du sas encodé en base64, vérifié par décodage. Pas de déploiement web dans ce lot.

## Démo publique du sas
[Démo](https://echo-protocol-artemis542.curlybison8.chatgpt.site/) sur ChatGPT Sites. Jeu issu de fd30173, révision hébergée 50f149b. Simulation Node et contrôle documentaire réussis. Accès public confirmé sans connexion par HTTP 200 et comparaison octet par octet avec index.html. Pour revenir à cette version, republier cet index depuis fd30173.
