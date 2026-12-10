---
description: "Nutria FMV: design the screens viewers see, the main menu, answer screens, pause menu, settings, saved games, subtitles and credits, to match your story's style. No code: drag, pick styles, preview."
---

# Designing your screens

Everything the viewer sees around your videos, from the main menu to the
answers, is designed in the **screen designer**. Press **Ctrl+2** (or the
button at the top right of the story graph) to open it, **Ctrl+1** to go back.

![The main menu, with the story's own background](../../assets/screenshots/menu-designer.png)

## The screens

Pick a screen in the **Design** section on the left.

| Screen | Shown |
| --- | --- |
| **Main Menu** | When the story starts: Start, Load, Settings, Credits, Quit |
| **Choice Screens** | Over the video while the viewer chooses. Make as many as you like; each node picks one |
| **Pause Choice Screens** | Over the last frame, when a node waits at its end (Pause on End) |
| **Pause Menu** | When the viewer pauses (Escape) |
| **Settings Screen**, **Saved Games Screen** | From the menus' Settings and Load buttons |
| **Subtitles** | How subtitles look |
| **Credits** | From the main menu's Credits button. Every project has one, "Made with Nutria FMV"; make more if you like |

## Elements

A screen is made of **elements**: the title, the buttons, the answers, the
timer, texts and pictures.

- **Click** an element to change it on the right; **drag** it to move it. It
  snaps to the middle and to the other elements.
- **+ Text** and **+ Image** at the top add texts and pictures of your own,
  as many as you want. Other elements come once per screen.
- Elements a screen needs (the answers on a choice screen, say) can't be
  removed.
- Sizes are percentages of the screen, so the design looks the same in a
  window and in full screen, at any resolution.
- Texts can show variables: `Score: $score`.

## Styles

Elements share **styles**, the way a word processor's headings do: change the
*Button* style and every menu button changes. A style sets the font, text size,
bold, text color, background color and opacity, roundness, padding and the
blur behind.

- **Built-in styles** (Heading, Text, Button, Answers, Panel, Timer,
  Subtitles) can be changed but not deleted. Answers have their own style, apart from menu buttons.
- **New Style** makes one of your own; give an element a style from its
  settings.
- **Fonts:** five come with Nutria FMV (free fonts, with their licences).
  Import `.ttf` or `.otf` files in Imported Media to use your own.

## Layouts

Each screen offers **layout presets**: a classic menu, a centered one, one on
the side; answers below, on the side, in a row, as a split screen, as a pie or
in stacked bands. A preset replaces the screen's elements (you can undo it).

## Backgrounds

Drop an image or a video from Imported Media on the screen for its
background. On a choice screen the background goes *over* the video: a
picture with see-through parts can frame it.

## Answer screens

![An answer screen, previewed over the selected node's video](../../assets/screenshots/answer-designer.png)

Besides their elements, answer screens have:

- **Fade In** and **Fade Out**, and how they **come in** (fading, rising or
  growing);
- **effects**, applied from the top: darken or blur the video, dark edges,
  answers that breathe or wiggle, a glitch, a throb to a beat;
- the **answers' layout**: one under another, side by side, or full screen in
  columns, in bands or as a pie;
- the **timer**: which way it runs down, its thickness and colors;
- their own **music**, which plays while the viewer chooses (the story's
  music pauses meanwhile).

A node uses the choice screen its **Choice Screen** setting names, so a tense
scene can have a different look from the rest.

## Previewing

The bar under a choice screen shows it as the viewer will see it:

- **▶** plays the answers from when they appear, timer and effects included;
  pick with the mouse, the arrows and Enter, or 1 to 9;
- **Answers**, **Long**, **Question** and **Votes** try it with more answers,
  long ones, a question, or an audience's votes;
- **Behind** shows a solid color, the video player's frame, or (the default)
  the video of the node selected on the story graph;
- the buttons on the right preview in the window or in full screen.

## Menu music

The main menu and the pause menu can have music of their own: pick an audio
file in the screen's settings.

## See also

- [Screen designer](../maker/screen-designer/index.md) and its
  [inspector](../maker/screen-designer/inspector.md)
- [Design section](../maker/sections/design.md)
