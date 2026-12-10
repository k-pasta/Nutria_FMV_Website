---
description: "Nutria FMV quick start: install the Maker, build a first interactive movie from your videos, play it and share it, in about ten minutes."
---

# Quick start

From installing the Maker to sharing your first interactive movie. You need a
few video clips; any phone video will do.

## 1. Install the Maker

1. Download the latest release from the [Download](../download.md) page.
2. Unzip it anywhere (your Documents folder, a USB stick) and start
   `nutria_fmv_maker.exe`. Nothing is installed in Windows.
3. Windows may say *"Windows protected your PC"*: the program isn't signed.
   Click **More info**, then **Run anyway**.

## 2. Bring in your videos

The Maker opens on an empty project: the **story graph** in the middle, the
**Imported Media** section on the left and the **inspector** on the right.

- Click **+** at the bottom of Imported Media (or drag files from Explorer
  onto the window) and pick your clips. Videos, music, pictures, subtitles
  and fonts all go there.
- The files stay where they are: the project remembers where they are. Keep
  them next to the project if you'll move it.

![The story graph, with Imported Media on the left](../assets/screenshots/story-graph.png)

## 3. Connect them

A story is **nodes** (each video is one) joined by **connections** (the
paths the viewer can take).

1. Drag a clip from Imported Media onto the story graph: it becomes a video
   node.
2. The **Origin node** is where the story starts. Drag from its diamond on
   the right (an *output*) to the diamond on the left of your first video (its
   *input*).
3. Drop the next clip and connect the first video's output to it. When a
   video ends, the story follows its connection.

!!! tip "Moving around"
    Scroll to zoom, drag with the middle button (or Shift and the left
    button) to move, and press **F** to frame what's selected or **Home** to
    see everything.

## 4. Ask a question

A video that ends with a choice is a **branched** node.

1. Right-click your video node and pick **Convert to Branching Node** (or
   right-click empty space and add a **Branching Video**).
2. Type the answers in its rows: each answer gets its own output.
3. Connect each answer to the video it leads to.
4. To show a question above the answers, type it in the node's **Question**
   row and turn on **Show Question** in its settings (the ▾ button on the
   node).

The answers appear on screen a little before the video ends. The viewer has
the **Selection Time** (6 seconds unless you change it) to pick; if they
don't, the **Default Selection** is taken. [Questions and answers](guides/answers.md)
explains every setting.

## 5. Play it

- Press **F5** to play the story from its main menu, inside the Maker, with
  your unsaved changes.
- Select a node and press **Shift+F5** to start from it.
- **Escape** stops; the node that was playing is selected.

## 6. Make it yours

- **Menus and answer screens:** press **Ctrl+2** to open the
  [screen designer](maker/screen-designer/index.md). Drop a picture or a video
  on the main menu for its background, pick fonts and colors.
- **Music and subtitles:** see [Music and subtitles](guides/music-and-subtitles.md).
- **Choices that remember:** see [Variables and conditions](guides/variables.md).

## 7. Save and share

- **Ctrl+S** saves the project (`.nfmv`). It's for the Maker: keep it.
- **Ctrl+E** exports the story for viewers. The simplest choice is
  **.fmvpack**: one file with every video inside, which
  [Nutria FMV Player](player/index.md) opens. Or export **.exe**: a game of its
  own, for people who don't have the Player. See [Exporting](maker/exporting.md).

## Next

- [Questions and answers](guides/answers.md)
- [Variables and conditions](guides/variables.md)
- [Designing your screens](guides/screens.md)
- [Playing with an audience](player/audience-voting.md)
- [Coming from Twine](guides/twine.md)
