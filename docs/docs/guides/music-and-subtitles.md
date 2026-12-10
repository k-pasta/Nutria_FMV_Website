---
description: "Nutria FMV: background music that carries on from video to video and crossfades, and subtitles in several languages that viewers can pick."
---

# Music and subtitles

## Background music

Most interactive movies have music that goes on across several videos,
instead of starting again with each clip. In Nutria FMV that's a **music
track**.

1. Import the audio files in **Imported Media** (MP3, WAV, OGG, FLAC, M4A,
   AAC, Opus, WMA).
2. In the **Music** section, click **+** to make a track and pick its file.
   Give it a name, a volume, fades in and out, and whether it loops.
3. On each video node, pick the track in the **Music** setting (or set it once
   for every node of a color in [Defaults](../maker/sections/defaults.md)).

Quicker: drop an audio file on a video node to make a track and pick it.

As the story plays from node to node:

| The next node's Music | What happens |
| --- | --- |
| the **same track** | it goes on, without starting again |
| **another track** | the music crossfades to it |
| **None** | the music fades out |
| **Keep what plays** | whatever plays goes on (the default) |

The music pauses when the viewer pauses the story. Answer screens and menus can have music of
their own (see [Designing your screens](screens.md#menu-music)); while the
viewer chooses, the story's music pauses for it.

## Subtitles

Subtitles are `.srt` files (SubRip), which most subtitle tools write.

1. Import them in **Imported Media**.
2. Link each to its video: drop the `.srt` on the video in Imported Media, or
   on its node. With **Link Subtitles by Name** on (in Preferences), a file
   named like its video (`scene_04.srt` for `scene_04.mp4`) is linked as it's
   imported.
3. A video with subtitles shows it in Imported Media; right-click it and
   **Unlink Subtitles** to undo.

Subtitles can use **bold** (`<b>…</b>`) and *italics* (`<i>…</i>`), and lines
break where the file breaks them.

### Several languages

1. In the **Project** section, add the story's **languages**; the first is the
   main one.
2. Link one subtitle file per language to a video: the Maker asks which
   language each is in.
3. Viewers pick the language (or no subtitles) in the Player's settings.

### How they look

The **Subtitles** screen of the [screen designer](screens.md) sets their
font, size, colors, background and place on screen.
