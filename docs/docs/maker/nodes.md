---
description: "Nutria FMV Maker, nodes: the origin, simple and branched video nodes, Edit Variable and Compare nodes, and comments: what each does in the story."
---

# Nodes

Every kind of node on the [story graph](story-graph.md), and what it does.

## Origin

Where the story starts: the main menu's **Start** leads to whatever its
output is connected to. There's exactly one, and it can't be deleted or
copied. It shows a small preview of the main menu, with the story's title and
description, which you can type here or in the [Project](sections/project.md)
section.

Right-click it to **Play from Start** (F5).

## Simple video

A video that plays and goes on to the next node. Its picture is a frame of
its video, with the file's name under it; click it (or drag a video onto it)
to change the video. A node with no video is listed as a problem.

## Branched video

A video that ends with a choice: the **Question** row, then one row per
**answer**, each with its own output. Type in the last row to add an answer.
See [Questions and answers](../guides/answers.md).

**Convert to Branching Node** and **Convert to Simple Video Node** switch
between the two, keeping the video and its settings.

## Settings of video nodes

The ▾ button opens the node's settings: Selection Time, Pause on End, Show
Timer, Show Question, Video Fit, Default Selection, Choice Screen and Music.
Each starts from the [defaults](sections/defaults.md) of the node's color; a
setting changed here is highlighted, and its right-click menu lists every
value and resets it. The node's color is picked at the bottom.

## Edit Variable

Changes a variable as the story goes through it, then goes on at once. Type
the variable, pick the operation and write the value (an expression). See
[Variables and conditions](../guides/variables.md).

## Compare

Sends the story to **True** or **False** depending on a condition. Its
**Simple** tab has rows of *variable · sign · value*; its **Script** tab one
expression. Each tab keeps its own content, and the tab showing counts. See
[Variables and conditions](../guides/variables.md#3-test-them-compare-nodes).

Edit Variable and Compare nodes that can't run turn red and say why.

## Comment

A note for you, never shown to viewers or exported. Comments can use
`**bold**` and `*italics*`.

- **Add Comment** in a node's right-click menu attaches one above the node:
  it moves and resizes with it. **Detach from Node** frees it.
- A free comment (right-click empty space, **Comment**) stays where you put
  it.

## Right-click menu

| Item | |
| --- | --- |
| Play from Here (the origin: Play from Start) | Plays the story from this node, in [Play mode](play-mode.md) |
| Rename (F2) | Names the node; the name is shown in Play mode and used by `visited("…")` |
| Add Comment | |
| Disconnect | Removes the node's connections |
| Convert to Branching / Simple Video Node | |
| Cut, Copy, Duplicate, Paste | |
| Delete | |
