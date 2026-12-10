---
description: "Nutria FMV Maker, Imported Media: every video, sound, image, subtitle and font the project uses; importing, missing files, subtitles."
---

# Imported Media

Every file the project uses: videos, audio, images, subtitles and fonts.

## Importing

Click **+** and pick files, or drag them from Explorer onto the window.

| Kind | Files |
| --- | --- |
| Videos | MP4, MKV, MOV, AVI, WebM, WMV, M4V, MPG, MPEG, FLV |
| Audio | MP3, WAV, OGG, FLAC, M4A, AAC, Opus, WMA |
| Images | PNG, JPG, WebP, BMP, GIF |
| Subtitles | SRT |
| Fonts | TTF, OTF |

Files aren't copied: the project remembers where they are, relative to the
project file once it's saved. Keeping a project and its media in one folder
lets you move or copy the folder whole.

Click a file to see it in the [inspector](../inspector.md). Drag it onto the
story graph or the screen designer to use it.

## Views, sorting and grouping

Right-click the list to change how it's shown: large, medium or small
thumbnails, or a list; sorted by date added, name or type; grouped by kind or
by file type.

## Missing files and relinking

A file that was moved, renamed or deleted is marked as missing, and the
project says so when it opens.

- Right-click it, **Find Missing File…**, and pick where it is now.
- **File > Locate Missing Files…** looks in a folder you pick for every
  missing file at once.
- **Replace…** swaps a file for another everywhere it's used.

## Subtitles

Drop a subtitle file on a video (here, or on its node) to link them; a video
with subtitles shows it, and its right-click menu can **Unlink Subtitles**.
Linked subtitles aren't listed on their own. With
[Link Subtitles by Name](preferences.md#media), a subtitle named like a video
is linked as it's imported. See
[Music and subtitles](../../guides/music-and-subtitles.md#subtitles).
