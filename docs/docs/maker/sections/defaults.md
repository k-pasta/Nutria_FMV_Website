---
description: "Nutria FMV Maker, Defaults: the settings every video node starts with, per color."
---

# Defaults

The settings every video node starts with. Set them once here instead of on
each node.

## The settings

| Setting | |
| --- | --- |
| **Selection Time** | How long the viewer has to choose, before the video ends. |
| **Pause on End** | The video waits on its last frame until an answer is picked. |
| **Show Timer** | Shows the time left to choose. |
| **Show Question** | Shows a branched node's question above the answers. |
| **Video Fit** | How a video that isn't the screen's shape fills it: **Fit** (all of it, with bars), **Fill** (all the screen, cropped), **Fill Width**, **Fill Height**, **Stretch**. |
| **Default Selection** | The answer taken when time runs out: First, Last, Last Selected, Random (Specified: the first, for now). |
| **Choice Screen**, **Pause Choice Screen** | Which designed screens show the answers. |
| **Music** | The background [music track](music.md): keep what plays, none, or a track. |

See [Questions and answers](../../guides/answers.md) for how they play.

## Per color

The first group is for **Color 1 and colors without their own**. Add defaults
for another color with its **+**: every node of that color then starts from
them. Give a tense chapter its own color, with a short Selection Time and its
own answer screen, and every node you color that way follows.

## Overriding on a node

A node's own settings (the ▾ button on the node) override its color's
defaults, one setting at a time. An overridden setting is highlighted; its
right-click menu sets it back to the default.
