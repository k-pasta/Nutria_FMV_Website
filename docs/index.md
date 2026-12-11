---
description: "Nutria FMV is a free, open-source tool for making interactive movies: branching video stories, built in a node editor, where the viewer chooses what happens."
title: Nutria FMV
hide:
  - navigation
  - toc
---

<div class="nutria-hero" markdown>

<img src="assets/nutria_app_logo.svg" alt="" class="nutria-hero__logo">

# Nutria FMV

**Make interactive movies: branching video stories where the viewer
chooses what happens.** Free and open-source, for Windows and Linux.

[Download](download.md){ .md-button .md-button--primary }
[Documentation](docs/index.md){ .md-button }

</div>

<div class="nutria-join" markdown>

## Voting on a story?

<form class="nutria-join__form" data-join>
  <label for="room-code">Enter the room code shown on the screen</label>
  <div class="nutria-join__row">
    <input id="room-code" name="code" maxlength="4" autocomplete="off"
           autocapitalize="characters" spellcheck="false" required>
    <button type="submit" class="md-button md-button--primary">Join</button>
  </div>
  <p class="nutria-join__error" hidden>That isn't a room code: it's four letters.</p>
</form>

</div>

<div class="nutria-showcase" markdown>

## What you can make with it

<div class="nutria-feature" markdown>

![The story graph: each video a node, each connection a path](assets/screenshots/story-graph.png)

<div markdown>

<span class="nutria-feature__tag">No coding needed</span>

### Make interactive movies, easily

Drag in your videos. Draw lines. Done. A video is a node, a choice is a line: a video that ends with a question gets one output per answer, and timers, default answers and pauses are settings, not scripts.

[Quick start](docs/getting-started.md)

</div>
</div>

<div class="nutria-feature nutria-feature--flip" markdown>

![The main menu, designed over a still from the film](assets/screenshots/menu-designer.png)

<div markdown>

<span class="nutria-feature__tag">A powerful menu editor</span>

### Design your own menus

Menus, answer screens, fonts, timers, effects: built by hand, shown exactly so. The main menu, pause, settings, saves, subtitles and credits take your story's look, and what you see in the designer is what players get.

[Designing your screens](docs/guides/screens.md)

</div>
</div>

<div class="nutria-feature" markdown>

![An answer offered only once the viewer has picked an apple](assets/screenshots/conditions.png)

<div markdown>

<span class="nutria-feature__tag">Depth when you want it</span>

### More than branching videos

Choices that remember. Keep score, carry an inventory, offer an answer only to those who found the key: variables are a menu away, and a condition is a row (*coins · ≥ · 3*) or a short line above an answer (`apples ≥ 1`).

[Variables and conditions](docs/guides/variables.md)

</div>
</div>

<div class="nutria-feature nutria-feature--flip" markdown>

![A Twine story after its import into the Maker](assets/screenshots/twine-import.png)

<div markdown>

<span class="nutria-feature__tag">Twine interoperability (beta)</span>

### Write in Twine, film in Nutria

Write and test the branches in Twine, then bring the story in. SugarCube and Harlowe stories come in as nodes, answers and conditions.

[Coming from Twine](docs/guides/twine.md)

</div>
</div>

</div>

<div class="grid cards" markdown>

-   **Subtitles in any language**

    ---

    Link `.srt` files to your videos, one per language. Viewers pick
    theirs. [More](docs/guides/music-and-subtitles.md#subtitles)

-   **Music that flows**

    ---

    Background music carries from scene to scene, crossfades to the next
    track, fades out when you say.
    [More](docs/guides/music-and-subtitles.md)

-   **Press F5, watch it**

    ---

    Play the story right in the editor, from the start or from any node,
    with the variables showing. [More](docs/maker/play-mode.md)

-   **Share it**

    ---

    A standalone Windows game with its own name and icon, a single
    `.fmvpack`, or a `.fmv` for the Player. More formats coming.
    [More](docs/maker/exporting.md)

-   **Play with friends (beta)**

    ---

    Open a room, and everyone votes from their phone. No app, no account,
    no setup. [More](docs/player/audience-voting.md)

-   **Cross-platform**

    ---

    Windows and Linux today, Android next. On the commute, in the
    classroom.

-   **Free as in freedom**

    ---

    Maker, Player, website and voting server: all GPLv3, nothing
    proprietary, no tracking. Nothing leaves your computer unless you open
    a room.

-   **Just want to play?**

    ---

    Get Nutria FMV Player, and open any story made with the Maker.
    [Download](download.md)

</div>

Nutria FMV is published under the GPLv3 licence. Its source code is on
GitHub: [Maker](https://github.com/k-pasta/Nutria_FMV_Maker) (with the voting server),
[Player](https://github.com/k-pasta/Nutria_FMV_Player) and
[website](https://github.com/k-pasta/Nutria_FMV_Website).

<small>Footage in the screenshots: [Big Buck Bunny](https://peach.blender.org/)
© Blender Foundation, [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/).</small>
