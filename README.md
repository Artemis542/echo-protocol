# Echo Protocol · Le sas

**[Jouer à Echo Protocol dans le navigateur](https://echo-protocol-artemis542.curlybison8.chatgpt.site/)**

Sans installation ni compte. Clique sur le sol ou utilise les flèches pour avancer. Sur la plaque A, appuie sur Espace ou touche « Créer l’écho ».

Dans une station sous-marine, la porte du sas ne reste ouverte que si quelqu’un maintient la plaque A. Tu es seul. Enregistre ton trajet pendant une boucle de 20 secondes et coopère avec ton écho au passage suivant.

![Le plongeur traverse le sas pendant que son écho maintient la plaque A](docs/Le-Sas.png)

[**Télécharger le jeu autonome**](https://github.com/Artemis542/echo-protocol/raw/refs/heads/main/index.html) · [Charte](Kit/Charte-Echo-Protocol.pdf) · [Conception](docs/GAME_DESIGN.md)

## Jouer hors ligne

Enregistrer le fichier HTML et l’ouvrir dans un navigateur récent. Le premier mouvement déclenche les 20 secondes. Cliquer sur le sol, maintenir les flèches ou utiliser Q/D ou A/D. Sur la plaque A, appuyer sur Espace pour créer un écho qui répétera le trajet. Rejoindre la flèche de sortie lors de la boucle suivante.

R recommence la boucle. Retour arrière supprime la dernière piste. Échap ou P ouvre la pause et permet d’examiner les échos. Trois pistes au maximum. La partie reste en mémoire jusqu’à la fermeture ou au rechargement.

## Développement

Modifier game/core.js, game/view.js ou le modèle game/index.html. Exécuter `python3 scripts/build.py` pour produire index.html à la racine. Aucune dépendance externe en jeu. Voir la [recette](docs/TESTING.md).

[Agents](AGENTS.md) · [Documentation](docs/README.md) · [Feuille de route](docs/ROADMAP.md) · [Passation](docs/HANDOFF.md)

## Droits

© 2026 Artemis542. La [licence](LICENSE) autorise l’étude et l’usage personnel non commercial. La commercialisation exige une autorisation écrite préalable. Le nom, le logo et les illustrations sont soumis aux [conditions de marque](BRANDING.md).
