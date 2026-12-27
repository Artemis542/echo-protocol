# Echo Protocol
*Vingt secondes. Un seul joueur. Plusieurs versions de toi.*

Document de conception 0.2 · Direction artistique retenue. Le principe de coopération avec ses propres enregistrements sur des boucles de vingt secondes est acquis. L’option B, Abyss Protocol, est retenue. Les autres choix ci-dessous sont des pistes de conception.

[Explorer la salle 01](SALLE-01.html) · [Architecture](ARCHITECTURE.md) · [Progression](ROADMAP.md)

## 1. La promesse

Au fond de l’océan, une station de recherche répète les vingt secondes qui précèdent son verrouillage. Tu es la dernière technicienne dans le secteur. Le système de sécurité imprime tes gestes dans la salle. À chaque reprise, tu peux compter sur la personne que tu étais vingt secondes plus tôt.

Le plaisir recherché est de voir une action parfaitement inutile au premier passage devenir la pièce manquante du suivant. Au début, le joueur comprend comment occuper deux endroits. À la fin de la démo, il doit aussi choisir *quand quitter* une plaque.

Chaque salle tient sur un écran. On repère la sortie, on suit les fils des mécanismes, on enregistre un trajet, puis on agit en parallèle de ses échos. Le décor raconte l’accident par petites touches. Les portes fonctionnent même si l’on ignore toute la narration.

## 2. Contrat de jeu proposé

- **Préparation.** Le temps attend le premier mouvement. Le joueur peut étudier les connexions. Une pause ou une perte de focus gèle la simulation et réinitialise les touches maintenues.
- **Action.** Flèches, ZQSD ou WASD. Déplacement orthogonal sur grille, animé entre les cases. La première démo n’a besoin d’aucune touche d’interaction pour les plaques.
- **Enregistrement.** À vingt secondes, un passage non gagnant devient un écho et la salle revient à son état initial. Espace permet d’enregistrer plus tôt. La fin de la piste est alors remplie d’immobilité. Sur une plaque, l’écho maintiendra le contact jusqu’à la fin.
- **Correction.** R recommence la tentative sans la mémoriser. Retour arrière retire le dernier écho et repart au début. Réinitialiser toute la salle demande une confirmation. La pause contient des boutons équivalents, avec remappage à prévoir.
- **Coopération.** Les échos répètent les positions enregistrées, traversent les autres personnages et ne poussent pas d’objets. Ils activent les plaques. Ils peuvent retraverser une porte qui a changé d’état. Cette convention évite qu’un nouveau trajet dérègle tous les anciens. Seul le personnage présent peut sortir.
- **Limite.** Trois échos simultanés, essais illimités. À capacité atteinte, le jeu met en pause et propose de réessayer, d’annuler le dernier écho ou de recommencer la salle. Aucune piste n’est remplacée silencieusement.
- **Échec et victoire.** Un laser touché invalide seulement la tentative en cours. Une sortie atteinte au dernier pas valide la salle avant la remise à zéro. Un passage déjà engagé dans une porte ne peut pas être écrasé par sa fermeture.
- **Score facultatif.** Compter les pistes conservées à la victoire, puis le temps du dernier passage. Aucun malus d’apprentissage pour les essais annulés.

### La partition temporelle

Une ligne par écho sous la salle. Le trait représente le mouvement, un segment hachuré le maintien d’une plaque, un losange l’entrée et un curseur vertical le présent. En pause, sélectionner un instant pour voir les positions futures des échos déjà enregistrés. Revenir au présent avant de reprendre. Cette prévisualisation ne change ni la tentative ni les pistes.

## 3. Salle témoin 01 · Le sas

[Frise interactive hors ligne](SALLE-01.html). La frise illustre le résultat attendu sur un plan simplifié et omet les déplacements libres. Le couloir est rectiligne. Une case prend 0,5 s. La plaque A est huit cases à gauche du départ. Le seuil fermé est quatre cases à droite, la sortie quatre cases plus loin. Un câble visible relie A au verrou. La plaque s’éteint dès que la case est quittée. La porte est trop éloignée pour que le joueur traverse seul.

| Instant écoulé | Première boucle | Deuxième boucle |
|---|---|---|
| 0 s | Départ au centre. Marcher vers la gauche. | Aller à droite pendant que l’écho repart à gauche. |
| 2 s | Quatre cases parcourues. | Arrivée devant le verrou. La porte bloque le déplacement suivant. |
| 4 s | Entrée sur A. Valider la piste ou rester immobile. | L’écho entre sur A. Le voyant et les segments du câble s’allument. |
| 6 s | A reste active. | Après deux secondes d’observation, reprendre la marche et franchir le sas. |
| 8 s | L’enregistrement maintient la position. | Sortie atteinte. La salle est validée avec un écho. |
| 20 s | Fin naturelle si Espace n’a pas été utilisé. | Si la sortie est manquée, appliquer la règle de fin de boucle. |

**Vérification sur le papier.** Traverser dès 4 s permet de gagner à 6 s. La frise montre volontairement un joueur qui attend jusqu’à 6 s pour observer l’ouverture. Les deux parcours sont valides. En solo, quitter A pour revenir au seuil prend six secondes et coupe immédiatement le contact.

**Indices progressifs.** À l’approche du verrou fermé, le câble pulse en direction de A. Après un premier essai infructueux, afficher « Laisse un écho sur la plaque ». Le joueur peut désactiver les indices.

## 4. Trois salles pour la première démo

| Salle | Découverte | Déroulé de référence |
|---|---|---|
| 01 · Le sas | Être à deux endroits | Enregistrer A puis sortir avec un écho. |
| 02 · Double fond | Combiner deux conditions | A et B se trouvent dans des alcôves distinctes. Laisser un écho sur chacune. Les deux contacts simultanés ouvrent la sortie au troisième passage. |
| 03 · La relève | Libérer un contact au bon moment | A coupe le laser d’entrée mais maintient fermée la porte du fond. Enregistrer un maintien de 3 à 10 s, puis quitter A. Au second passage, traverser le laser à 5 s, patienter dans la niche sûre et passer la porte après 10 s. |

Démontrer les trois solutions par des pistes de référence avant d’ajouter portails, éditeur, classement ou niveaux communautaires. Pas de compte requis. Conserver localement la progression et les réglages.

## 5. Direction artistique retenue · Abyss Protocol

![Le sas à quatre secondes de la deuxième boucle](Abyss-Protocol.png)

Dans cette première maquette, une raie géante bioluminescente passe derrière la vitre. En dessous, le câble orange guide le regard de l’écho turquoise sur la plaque A jusqu’à la porte ouverte devant le plongeur blanc. Le compteur indique les 16 secondes restantes. Pour le jeu, calculer la position du curseur à partir du temps écoulé, soit 20 % ici.

Vue de dessus fixe en pixel art. Des vitres épaisses ouvrent sur une eau sombre. Un projecteur de maintenance balaie lentement les particules derrière la vitre. Le sol est mat, les murs sont épais, les câbles dessinent un circuit que l’œil peut suivre. Réserver le mouvement le plus contrasté aux actions utiles.

| Rôle | Couleur | Repère indépendant de la couleur |
|---|---|---|
| Eau et hors-jeu | #07131F | Motif de profondeur, aucun sol praticable |
| Acier | #20394B | Grille et joints discontinus |
| Présent | #F4F4E9 | Combinaison pleine, triangle au-dessus du casque |
| Échos | #56E8E1 | Contour discontinu et numéro de piste |
| Mécanisme | #FFBF59 | Câble segmenté, lettre et symbole de verrou |
| Danger | #FF675F | Hachures et signal d’alerte avant activation |

**Personnage.** Petit scaphandre à large visière, sac dorsal carré et lampe dirigée vers le mouvement. Les clones conservent la silhouette. Quand deux personnages se croisent, dessiner le joueur au-dessus et décaler les numéros.

**Interface.** Nom de salle en haut à gauche, décompte en haut à droite, pistes en bas. Afficher le temps restant sur le cadran et le temps écoulé sur la frise, avec libellés explicites. Pour une base de 480 × 270 pixels logiques, réserver une bande inférieure de 48 pixels et dessiner le texte d’interface en HTML pour garder une lecture nette.

**Mouvement et son.** À la reprise, rétracter les traces vers le départ pendant 350 ms, simulation arrêtée. La version à mouvements réduits utilise une coupe directe. Donner à la plaque un clic mécanique, au sas un souffle et à l’écho un double pas filtré. Chaque indice sonore possède un équivalent visuel. Volume et effets réglables.

## 6. Avant de programmer

La maquette est validée. Évaluer la règle des échos immuables et la lecture de la frise. Le premier test utilisateur doit vérifier si la personne identifie son personnage, retrouve la plaque associée et comprend pourquoi la porte vient de s’ouvrir.
