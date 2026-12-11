---
description: "Nutria FMV est un outil libre et gratuit pour créer des films interactifs : des histoires vidéo à embranchements, construites dans un éditeur de nœuds, où le spectateur choisit ce qui arrive."
title: Nutria FMV
hide:
  - navigation
  - toc
---

<div class="nutria-hero" markdown>

<img src="../assets/nutria_app_logo.svg" alt="" class="nutria-hero__logo">

# Nutria FMV

**Créez des films interactifs : des histoires en vidéo à embranchements, où
le spectateur choisit ce qui se passe.** Libre et open source, pour Windows
et Linux.

[Télécharger](download.md){ .md-button .md-button--primary }
[Documentation](docs/index.md){ .md-button }

</div>

<div class="nutria-join" markdown>

## Vous votez sur une histoire ?

<form class="nutria-join__form" data-join>
  <label for="room-code">Entrez le code de la salle affiché à l'écran</label>
  <div class="nutria-join__row">
    <input id="room-code" name="code" maxlength="4" autocomplete="off"
           autocapitalize="characters" spellcheck="false" required>
    <button type="submit" class="md-button md-button--primary">Rejoindre</button>
  </div>
  <p class="nutria-join__error" hidden>Ce n'est pas un code de salle : c'est quatre lettres.</p>
</form>

</div>

<div class="nutria-showcase" markdown>

## Ce que vous pouvez en faire

<div class="nutria-feature" markdown>

![Le graphe de l'histoire : chaque vidéo un nœud, chaque lien un chemin](../assets/screenshots/story-graph.png)

<div markdown>

<span class="nutria-feature__tag">Sans programmer</span>

### Les vidéos sont des nœuds, les choix des chemins

Déposez vos clips sur le graphe de l'histoire et reliez-les. Une vidéo qui se termine par une question a une sortie par réponse : tirez chacune vers sa suite. Minuteurs, réponses par défaut et pauses sont des réglages, pas des scripts.

[Démarrage rapide](docs/getting-started.md)

</div>
</div>

<div class="nutria-feature nutria-feature--flip" markdown>

![Le menu principal, conçu autour de l'image de l'histoire](../assets/screenshots/menu-designer.png)

<div markdown>

<span class="nutria-feature__tag">Un éditeur de menus puissant</span>

### Une interface au style de votre histoire

Concevez le menu principal, les réponses, le menu de pause, les réglages, les sauvegardes, les sous-titres et le générique : fonds, polices, couleurs, dispositions, entrées et effets. Ce que vous voyez dans l'éditeur, le public le voit.

[Concevoir vos écrans](docs/guides/screens.md)

</div>
</div>

<div class="nutria-feature" markdown>

![Une réponse proposée seulement une fois la pomme cueillie](../assets/screenshots/conditions.png)

<div markdown>

<span class="nutria-feature__tag">De la profondeur quand il en faut</span>

### Des histoires qui se souviennent

Comptez les points, portez un inventaire, ne proposez une réponse qu'à ceux qui ont trouvé la clé. Les variables sont changées et testées par des nœuds ; une condition est une ligne (*pièces · ≥ · 3*) ou une courte formule au-dessus d'une réponse (`pommes ≥ 1`), avec des fonctions comme `random` et `visited` quand il vous en faut plus.

[Variables et conditions](docs/guides/variables.md)

</div>
</div>

<div class="nutria-feature nutria-feature--flip" markdown>

![Une histoire Twine après son import dans le Maker](../assets/screenshots/twine-import.png)

<div markdown>

<span class="nutria-feature__tag">Compatible avec Twine (bêta)</span>

### Préparez-la dans Twine, filmez-la ici

Écrivez et testez les embranchements dans Twine, l'outil de référence des histoires interactives, puis importez l'histoire (SugarCube ou Harlowe) : les passages deviennent des nœuds vidéo, les liens des réponses, et les variables suivent.

[Venir de Twine](docs/guides/twine.md)

</div>
</div>

</div>

<div class="grid cards" markdown>

-   **Sous-titres en plusieurs langues**

    ---

    Liez des fichiers `.srt` à vos vidéos, un par langue ; le public choisit la sienne.

-   **Une musique qui continue**

    ---

    La musique de fond passe d'une vidéo à l'autre, s'enchaîne en fondu avec la suivante, s'éteint quand vous le décidez.

-   **Jouer avec un public**

    ---

    La salle vote sur chaque réponse depuis ses téléphones : sans application ni compte, juste un code de salle.

-   **Essayez au fur et à mesure**

    ---

    F5 joue l'histoire dans l'éditeur, depuis le début ou depuis n'importe quel nœud, en montrant les variables.

-   **Partagez-la comme vous voulez**

    ---

    Un fichier pour Nutria FMV Player, ou un jeu à part entière pour Windows, avec le nom et l'icône de votre histoire.

-   **Logiciel libre**

    ---

    GPLv3, fait uniquement de logiciels libres : sans compte, sans abonnement, rien n'est envoyé nulle part sauf si vous ouvrez une salle de vote.

</div>


Nutria FMV est publié sous licence GPLv3. Son code source est sur GitHub :
[Maker](https://github.com/k-pasta/Nutria_FMV_Maker) et
[Player](https://github.com/k-pasta/Nutria_FMV_Player).

<small>Images des captures : [Big Buck Bunny](https://peach.blender.org/)
© Blender Foundation, [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/deed.fr).</small>
