---
description: "Nutria FMV file formats: .nfmv projects, .fmv stories and .fmvpack bundles."
---

# File formats

## .nfmv (projects)

The Maker's project: the story graph, the screens, variables, music, settings,
and where the media are (relative to the project file). It's JSON. Open it in
the Maker; viewers never need it.

A newer Maker opens older projects (and updates them when saved); an older
Maker can't open newer ones. Keep a copy before opening a project in a new
alpha.

## .fmv (stories)

The story as the Player reads it: the nodes reachable from the origin,
numbered in order, their answers and settings, the screens, variables and
music, and the paths of the media. It's JSON too, and documented by its code:
the `nutria_fmv_protocol` package in the
[Maker's repository](https://github.com/k-pasta/Nutria_FMV_Maker/tree/main/packages/nutria_fmv_protocol),
shared by both apps.

Newer stories can use things older Players don't know (logic nodes, lists,
functions): use the Player of the same version as the Maker, or newer.

## .fmvpack (bundles)

One file holding a `.fmv` story and every media file it uses, unchanged.
The Player plays it as it is, without unpacking it.
