---
description: "Nutria FMV: asking the viewer a question. Branched video nodes, answers, timers, default answers, waiting at the end, and answers offered only sometimes."
---

# Questions and answers

The heart of an interactive movie: a video ends, the viewer picks what
happens next. In Nutria FMV that's a **branched video node**.

## A branched node

- Add one from the story graph's right-click menu (**Branching Video**), or
  turn a simple video node into one with **Convert to Branching Node**.
- Each row is an **answer**, with its own output on the right. Type in the
  last, empty row to add one; connect each answer to where it leads.
- An answer with text that leads nowhere is listed as a problem in the
  [Project](../maker/sections/project.md) section, and isn't exported.
- The **Question** row is shown above the answers when the node's
  **Show Question** setting is on.

Questions and answers can show variables: `You have $coins coins` shows the
value of `coins` (see [Variables and conditions](variables.md)).

## When the answers appear

The answers come on screen **Selection Time** before the video ends (6
seconds unless changed), with a timer bar running down. The video keeps
playing behind them, so shoot a few seconds of "waiting" at the end of each
clip that asks something.

| Setting | What it does |
| --- | --- |
| **Selection Time** | How long the viewer has to choose, before the video's end. |
| **Show Timer** | Shows the bar running down. |
| **Pause on End** | The video stops on its last frame and waits until an answer is picked: no timeout. Shown on the **Pause Choice Screen**. With a Selection Time of 0, the answers only appear when the video stops. |
| **Default Selection** | The answer taken when time runs out: **First**, **Last**, **Last Selected** (the same position the viewer picked last time), or **Random**. **Specified** takes the first answer for now. |
| **Show Question** | Shows the node's question above the answers. |
| **Choice Screen** | Which [answer screen](screens.md#answer-screens) this node uses. |

Settings are changed per node (the ▾ button on the node), or for every node
of a color in the [Defaults](../maker/sections/defaults.md) section. A setting
changed on a node is shown in another color; right-click it to go back to the
default.

## Answers offered only sometimes

An answer can have a **condition**: it's offered only while the condition
holds.

1. Right-click the answer and pick **Make Answer Conditional**.
2. A field appears above the answer, in the node. Type the condition as an
   [expression](../reference/expressions.md): `coins >= 3`,
   `has_key and not door_open`. The list offers variables and functions as
   you type; Enter ends the editing.
3. To take the condition away, empty the field, or pick **Remove Condition**
   from the answer's right-click menu.

`visited("Cave")` offers an answer only to viewers who went through the
node named *Cave*. See [Variables and conditions](variables.md) and
[Expressions and functions](../reference/expressions.md).

!!! note "No answer left?"
    If no answer's condition holds, the node plays like a simple video and,
    when it ends, takes the answer its Default Selection picks among all of
    them. Keep one answer without a condition when that matters.

## One answer only

A branched node with a single answer is usually a mistake, so it's listed as
a problem. Turn on **Allow No-Brainers** in
[Preferences](../maker/sections/preferences.md) if you mean it (a "Continue"
button, say).

## With an audience

When the Player shows the story to a room, everyone can vote on the answers
from their phones. See [Playing with an audience](../player/audience-voting.md).
