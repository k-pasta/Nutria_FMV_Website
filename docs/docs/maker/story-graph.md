---
description: "Nutria FMV Maker, the story graph: the canvas where a story is built from nodes and connections. Moving around, selecting, adding and connecting nodes."
---

# Story graph

The canvas in the middle of the window, where the story is built: each
**node** is a video or a step of logic, each **connection** a path from one to
the next. The story starts at the **origin node**.

![The story graph](../../assets/screenshots/story-graph.png)

## Moving around

- **Zoom:** the mouse wheel, or **+** and **−**.
- **Pan:** drag with the middle button, or with Shift and the left button; or
  the arrow keys.
- **F** frames the selected nodes, **Home** frames them all.

## Selecting

- Click a node to select it; **Ctrl+click** (or Shift+click) adds or removes
  one.
- Drag on empty space to select every node in a box.
- **Ctrl+A** selects everything.
- Drag a selected node to move the whole selection. With grid snapping on
  (**Ctrl+G**), or while you hold Shift, nodes line up on the grid.

## Adding nodes

- **Right-click** empty space: **Simple Video**, **Branching Video**, **Edit Variable**,
  **Compare**, **Comment**.
- **Drag a video** from Imported Media onto empty space: a video node with
  that video. [Preferences](sections/preferences.md) say whether new video
  nodes are simple or branching.
- **Drag a video onto a node** to change its video; drop subtitles on it to
  link them, or audio to make it the node's music.
- **Ctrl+D** duplicates, **Ctrl+C** / **Ctrl+V** copy and paste.

## Connecting

- Drag from an **output** (the diamonds on a node's right) to an **input**
  (the diamond on another node's left). An output leads to one place; an input
  can be reached from many.
- Drag a connected output to pick its connection up: drop it on another
  output to move it there, or on empty space to remove it.
- **Ctrl+Delete** disconnects the selected nodes.

Connections are colored like the nodes they come from. Their shape (curved or
straight) is a [preference](sections/preferences.md).

## Node colors

Each node has a color, picked at the bottom of its settings (the ▾ button on
the node). Colors are for you, to tell acts or
characters apart, but they also carry settings: every node of a color starts
from that color's [defaults](sections/defaults.md).

## The main branch

What the origin can reach is the **main branch**: only that is exported and
played. Nodes outside it are kept in the project; **Edit > Select Nodes
Outside the Main Branch** finds them.

## See also

- [Nodes](nodes.md): every kind of node.
- [Keyboard shortcuts](shortcuts.md)
