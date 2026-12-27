# Echo Protocol · Kit graphique 01

Ouvrir Atlas.html dans un navigateur récent. Le fichier est autonome et fonctionne hors ligne. Le bouton de lecture commande toute la galerie. Le sélecteur d’orientation agit sur les quatre vignettes du plongeur. La scène illustre les huit premières secondes du deuxième passage, suivies d’une seconde d’arrêt sur la sortie.

## Utilisation

- Charte-Echo-Protocol.pdf détaille la signature, les contrastes, le mouvement et les règles de composition. Reference.png conserve la maquette validée. Les ressources redessinées sur grille simplifient ses détails pour la taille de jeu.
- Logo contient les signatures vectorielles et leurs versions PNG. Utiliser nuit sur fond sombre, clair sur fond clair et mono sur fond sombre en impression monochrome. Le symbole isolé sert aux petits espaces.
- Sprites contient les bandes PNG transparentes. Dans animations.json, chaque clé correspond au nom du fichier sans extension. Lire de gauche à droite, depuis zéro, sans marge. Les dimensions et le pivot sont exprimés en pixels depuis le coin supérieur gauche. Les pivots des effets et de la raie sont au bas de la case, comme ceux du plongeur.
- Images fournit chaque pose isolée. Animations contient les GIF de consultation sur fond opaque. La plaque utilise exclusivement les indices 0 et 1 suivant le contact. Le GIF du sas illustre les deux sens de lecture. Les GIF bouclent pour faciliter la comparaison.
- Decors contient trois compositions aplaties et leurs couches séparées. Pour animer la raie, insérer son sprite entre eau et structure. Les versions aplaties contiennent déjà la raie. La bande dalles contient dans l’ordre une dalle pleine, une grille, des hachures, une sortie, deux câbles droits et deux coudes, chacun de 32 px de côté. Les câbles alternent entre repos et activation.
- Palette.json fournit les couleurs de référence. Les teintes secondaires servent à modeler les volumes.
- Sources contient le dessin JavaScript, le modèle de la galerie et la fabrication des exports. Sous Linux avec Python 3, Playwright, Chromium dans /usr/bin et ImageMagick avec la commande convert, lancer `python3 Sources/build.py` dans une copie du kit. Cette commande régénère les exports et conserve la référence. Le code de la scène est une démonstration visuelle sans simulation de jeu.

## Origine et diffusion

Visuel de référence généré pour Echo Protocol. Lettrage vectoriel, sprites et décors dessinés par code pour ce projet. Aucune police externe embarquée dans la galerie. Usage prévu pour le portfolio Echo Protocol. Aucune licence de réutilisation commerciale ni autorisation d’utiliser le nom ou le logo n’est accordée par ce kit. Voir LICENSE et BRANDING.md à la racine du dépôt.
