---
description: "Nutria FMV Maker, exporting: the ways to export a story (.fmv, .fmv + media, .fmvpack, a game for Windows), and what each makes."
---

# Exporting

**File > Export Project** (**Ctrl+E**) makes the story viewers play. The
project file (`.nfmv`) is for the Maker; exports are for the
[Player](../player/index.md), or play on their own.

Only what the origin node reaches is exported, with the videos numbered in
order; answers that lead nowhere are left out.

## Problems found before exporting

If the story has [problems](sections/project.md#problems) (a node without a
video, an answer leading nowhere, logic that can't run…), they're listed
first. **Export Anyway** goes on; the Player skips what can't run.

## The ways to export

| Choice | Makes | For |
| --- | --- | --- |
| **.fmv** | The story's file only; the media stay where they are | Trying it in the Player on your own computer |
| **.fmv + media** | A folder with the story and a copy of every file it uses | Copying the story elsewhere, as files |
| **.fmvpack** | One file holding the story and its media | Sharing: send one file, open it in the Player |
| **.exe** | A folder with the story and a player of its own: a game | People who don't have the Player (Windows) |

### A game for Windows (.exe)

- The program is named after the story's title and shows its
  [Game Icon](sections/project.md#information). Windows lists it under that
  name, and its settings and saved games are kept apart from other games'.
- **Pack into a .zip file** makes one file to upload or send.
- The folder has the program, the story, and the licences the free software
  inside it requires (`LICENSE.txt`, `NOTICE.txt`,
  `THIRD_PARTY_NOTICES.txt`): keep them with it.
- It's offered on Windows only, and only in copies of the Maker that include
  the Player's runtime (the downloads do).

## Media

Exports keep your files as they are: no re-encoding. Videos the Player plays
best are MP4 (H.264 or H.265) with AAC sound; most other formats play too.
Missing files are left out, and the notice says how many.
