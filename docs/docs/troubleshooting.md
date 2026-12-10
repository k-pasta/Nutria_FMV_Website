---
description: "Nutria FMV troubleshooting: Windows warnings, missing files, videos that don't play, voting that doesn't connect, and how to report a bug."
---

# Troubleshooting

## "Windows protected your PC"

The programs aren't signed (signing costs money every year). Click **More
info**, then **Run anyway**. The downloads come from the
[GitHub releases](https://github.com/k-pasta/Nutria_FMV_Maker/releases),
with their checksums.

## "VCRUNTIME140.dll" or "MSVCP140.dll" is missing

Install Microsoft's
[Visual C++ Redistributable](https://aka.ms/vs/17/release/vc_redist.x64.exe)
(x64), then start the program again.

## Missing files

A media file was moved, renamed or deleted since it was imported.

- **File > Locate Missing Files…** and pick the folder where the files are
  now: every one found there is relinked.
- Or right-click a missing file in Imported Media, **Find Missing File…**.

Keep a project and its media in one folder, so they move together.

## Videos that don't play, or play badly

- MP4 with H.264 video and AAC sound plays everywhere; most other formats play
  too.
- Very large videos (4K at a high bitrate) can stutter on older computers:
  export them at 1080p from your video editor.
- A video that shows no picture in the Maker usually can't be read at all: try
  opening it in another player, or re-export it.

## Audience voting doesn't connect

- The computer running the story and the phones need the internet.
- The first room of the day can take up to a minute to open: the free server
  wakes up.
- Phones join at [nutria.rigascg.com](https://nutria.rigascg.com) with the
  four-letter code, or with the QR code.

## Reporting a bug

[Open an issue](https://github.com/k-pasta/Nutria_FMV_Maker/issues) with:

- the version (**Help > About**);
- your system (Windows 10 or 11, Linux and its version);
- what you did, what you expected, and what happened;
- the project, if you can share it (without its videos is fine).
