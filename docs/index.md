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

### Videos are nodes, choices are paths

Drop your clips on the story graph and connect them. A video that ends with a
question gets one output per answer; drag each to where it leads. Timers,
default answers and pauses are settings, not scripts.

[Quick start](docs/getting-started.md)

</div>
</div>

<div class="nutria-feature nutria-feature--flip" markdown>

![The main menu, designed around the story's own picture](assets/screenshots/menu-designer.png)

<div markdown>

<span class="nutria-feature__tag">A powerful menu editor</span>

### An interface in your story's style

Design the main menu, the answers, the pause menu, settings, saved games,
subtitles and credits: backgrounds, fonts, colors, layouts, entrances and
effects. What you see in the designer is what viewers get.

[Designing your screens](docs/guides/screens.md)

</div>
</div>

<div class="nutria-feature" markdown>

![An answer offered only once the viewer has picked an apple](assets/screenshots/conditions.png)

<div markdown>

<span class="nutria-feature__tag">Depth when you want it</span>

### Stories that remember

Keep score, carry an inventory, offer an answer only to those who found the
key. Variables are changed and tested by nodes; a condition is a row
(*coins · ≥ · 3*) or a short line above an answer (`apples ≥ 1`), with
functions like `random` and `visited` when you need more.

[Variables and conditions](docs/guides/variables.md)

</div>
</div>

<div class="nutria-feature nutria-feature--flip" markdown>

![A Twine story after its import into the Maker](assets/screenshots/twine-import.png)

<div markdown>

<span class="nutria-feature__tag">Twine interoperability (beta)</span>

### Plan it in Twine, film it here

Write and test the branches in Twine, the standard tool for interactive
stories, then import the story (SugarCube or Harlowe): passages become video
nodes, links become answers, variables come along.

[Coming from Twine](docs/guides/twine.md)

</div>
</div>

</div>

<div class="grid cards" markdown>

-   **Subtitles in several languages**

    ---

    Link `.srt` files to your videos, one per language; viewers pick theirs.
    [More](docs/guides/music-and-subtitles.md#subtitles)

-   **Music that carries on**

    ---

    Background music goes on from video to video, crossfades to the next
    track, fades out when you say.
    [More](docs/guides/music-and-subtitles.md)

-   **Play with an audience**

    ---

    The room votes on each answer from their phones: no app, no account, just
    a room code. [More](docs/player/audience-voting.md)

-   **Try it as you go**

    ---

    F5 plays the story inside the editor, from the start or from any node,
    with the variables shown as they change. [More](docs/maker/play-mode.md)

-   **Share it your way**

    ---

    One file for Nutria FMV Player, or a game of its own for Windows, with
    your story's name and icon. [More](docs/maker/exporting.md)

-   **Free software**

    ---

    GPLv3, made of free software only: no account, no subscription, nothing
    sent anywhere unless you open a voting room.

</div>

Nutria FMV is published under the GPLv3 licence. Its source code is on
GitHub: [Maker](https://github.com/k-pasta/Nutria_FMV_Maker) and
[Player](https://github.com/k-pasta/Nutria_FMV_Player).

<small>Footage in the screenshots: [Big Buck Bunny](https://peach.blender.org/)
© Blender Foundation, [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/).</small>
