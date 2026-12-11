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

### Des films interactifs, facilement

Déposez vos vidéos. Tracez des lignes. C'est prêt. Une vidéo est un nœud, un choix une ligne : une vidéo qui finit par une question a une sortie par réponse, et minuteurs, réponses par défaut et pauses sont des réglages, pas des scripts.

[Démarrage rapide](docs/getting-started.md)

</div>
</div>

<div class="nutria-feature nutria-feature--flip" markdown>

![Le menu principal, conçu sur une image du film](../assets/screenshots/menu-designer.png)

<div markdown>

<span class="nutria-feature__tag">Un éditeur de menus puissant</span>

### Concevez vos propres menus

Menus, écrans de réponses, polices, minuteurs, effets : faits à la main, montrés tels quels. Menu principal, pause, réglages, sauvegardes, sous-titres et générique prennent le style de votre histoire, et ce que vous voyez dans l'éditeur, le public le voit.

[Concevoir vos écrans](docs/guides/screens.md)

</div>
</div>

<div class="nutria-feature" markdown>

![Une réponse proposée seulement une fois la pomme cueillie](../assets/screenshots/conditions.png)

<div markdown>

<span class="nutria-feature__tag">De la profondeur quand il en faut</span>

### Plus que des vidéos à embranchements

Des choix qui se souviennent. Comptez les points, portez un inventaire, ne proposez une réponse qu'à ceux qui ont trouvé la clé : les variables sont à un menu près, et une condition est une ligne (*pièces · ≥ · 3*) ou une courte formule au-dessus d'une réponse (`pommes ≥ 1`).

[Variables et conditions](docs/guides/variables.md)

</div>
</div>

<div class="nutria-feature nutria-feature--flip" markdown>

![Une histoire Twine après son import dans le Maker](../assets/screenshots/twine-import.png)

<div markdown>

<span class="nutria-feature__tag">Compatible avec Twine (bêta)</span>

### Écrivez dans Twine, filmez dans Nutria

Écrivez et testez les embranchements dans Twine, puis importez l'histoire. Les histoires SugarCube et Harlowe arrivent en nœuds, réponses et conditions.

[Venir de Twine](docs/guides/twine.md)

</div>
</div>

</div>

<div class="grid cards" markdown>

-   **Des sous-titres dans toutes les langues**

    ---

    Liez des fichiers `.srt` à vos vidéos, un par langue. Le public
    choisit la sienne. [En savoir
    plus](docs/guides/music-and-subtitles.md#subtitles)

-   **Une musique qui coule**

    ---

    La musique de fond passe d'une scène à l'autre, s'enchaîne en fondu
    avec la suivante, s'éteint quand vous le décidez. [En savoir
    plus](docs/guides/music-and-subtitles.md)

-   **F5, et ça joue**

    ---

    L'histoire se joue dans l'éditeur, depuis le début ou depuis n'importe
    quel nœud, variables à l'écran. [En savoir
    plus](docs/maker/play-mode.md)

-   **Partagez-la**

    ---

    Un jeu Windows autonome avec son nom et son icône, un seul `.fmvpack`,
    ou un `.fmv` pour le Player. D'autres formats arrivent. [En savoir
    plus](docs/maker/exporting.md)

-   **Jouez entre amis (bêta)**

    ---

    Ouvrez une salle, et chacun vote depuis son téléphone. Sans
    application, sans compte, sans installation. [En savoir
    plus](docs/player/audience-voting.md)

-   **Multiplateforme**

    ---

    Windows et Linux aujourd'hui, Android ensuite. Dans les transports, en
    classe.

-   **Libre comme la liberté**

    ---

    Maker, Player, site et serveur de vote : tout en GPLv3, rien de
    propriétaire, aucun pistage. Rien ne quitte votre ordinateur sauf si
    vous ouvrez une salle.

-   **Envie de jouer, simplement ?**

    ---

    Prenez Nutria FMV Player, et ouvrez n'importe quelle histoire faite
    avec le Maker. [Télécharger](download.md)

</div>

Nutria FMV est publié sous licence GPLv3. Son code source est sur GitHub :
[Maker](https://github.com/k-pasta/Nutria_FMV_Maker) (avec le serveur de vote),
[Player](https://github.com/k-pasta/Nutria_FMV_Player) et
[site](https://github.com/k-pasta/Nutria_FMV_Website).

<small>Images des captures : [Big Buck Bunny](https://peach.blender.org/)
© Blender Foundation, [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/deed.fr).</small>
