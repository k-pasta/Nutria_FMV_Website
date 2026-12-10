---
description: "Nutria FMV Maker, the Music section: background music tracks that video nodes pick, carried on from video to video."
---

# Music

Background music for the story, carried on from video to video. How it plays
is explained in [Music and subtitles](../../guides/music-and-subtitles.md).

## Tracks

Click **+** to make a track, then set:

- its **name** and its **file** (audio imported in Imported Media);
- its **volume**, **fade in** and **fade out** (seconds);
- whether it **loops** (a looping track plays until other music starts).

The play button plays it in the inspector. Deleting a track leaves the nodes
that played it to keep what plays.

Dropping an audio file on a video node makes a track and picks it.

## Picking a track

Each video node's **Music** setting (or its color's
[defaults](defaults.md)) picks a track, **None**, or **Keep what plays**:

- the same track goes on;
- another track crossfades;
- None fades the music out.

Menus and answer screens have their own music, set in the
[screen designer](../screen-designer/inspector.md#screen-settings).
