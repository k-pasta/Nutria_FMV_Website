---
description: "Nutria FMV: stories that remember. Variables (true/false, numbers, texts and lists), Edit Variable nodes that change them, Compare nodes and conditional answers that test them, all without code."
---

# Variables and conditions

Variables let the story remember what the viewer did: whether they took the
key, how many coins they have, which friends they met. No code is needed:
changes and tests are nodes, and simple conditions are rows: a variable, a
sign and a value.

![Variables, an Edit Variable node and an answer offered only with an apple](../../assets/screenshots/conditions.png)

## 1. Make the variables

Open the **Variables** section in the left panel and click **+**. Give each
variable a name (letters, numbers, `-` and `_`, starting with a letter) and a
type:

| Type | Holds | Starts at |
| --- | --- | --- |
| **Bool** | true or false | False, unless you change it |
| **Number** | any number, whole or not; optionally kept between a minimum and a maximum | 0 |
| **Text** | a word or a sentence (a name, a password) | empty |
| **List** | a list of words: an inventory, people met, places seen | empty, or the items you type, separated by commas |

## 2. Change them: Edit Variable nodes

Put an **Edit Variable** node (right-click the story graph) on a path, between a video
and the next. When the story goes through it, it changes one variable and
moves on at once: the viewer doesn't see it.

1. Type the variable's name: the list offers only variables, with their
   types. Anything else is shown in red and isn't kept.
2. Pick what to do. The arrows step through the common operations; right-click
   for all of them.
    - Numbers: **Set**, **Add**, **Subtract**, **Multiply**, **Divide** (and
      Power, Absolute).
    - True/false: **Set**, **Toggle** (and And, Or, Either).
    - Texts: **Set**.
    - Lists: **Add Item**, **Remove Item**, **Clear**.
3. Type the value. It's an [expression](../reference/expressions.md): a
   plain value (`5`, `true`) or a calculation (`coins * 2`, `random(1, 6)`,
   `not has_key`, `coins > 3`). Long values wrap onto more lines.

    For texts and lists, a value in quotes (`"key"`) or starting with a
    function is an expression. Anything else is taken as plain text, with
    `$name` showing a variable (`Sir $player`); the field draws it as plain
    text, so you can see which it is.

The node's title says what it does (Increment, Set Variable, Toggle…).

## 3. Test them: Compare nodes

A **Compare** node sends the story one way or another: its **True** output
when its condition holds, its **False** output when it doesn't. It has two
tabs at the top, **Simple** and **Script**. Each keeps what you wrote in it,
and the tab showing is the one that counts.

In **Simple**, each row is *variable · sign · value*:

- signs for numbers: `=` `≠` `<` `≤` `>` `≥`;
- for true/false and texts: `=` `≠`;
- for lists: **contains** (`inventory` · contains · `key`).

A value is one thing: a number, true or false, another variable, `"a text"`
in quotes, or (for texts and lists) a single word. Add rows with **+**; the
button next to it decides whether **All Must Hold** or **One Is Enough**.

For anything rows can't show (`coins + gems > 10`, brackets mixing *and* and
*or*), use the **Script** tab and write the condition as an
[expression](../reference/expressions.md).

## 4. Offer answers only sometimes

Answers can have conditions too, written as expressions above the answer:
right-click an answer, **Make Answer Conditional**. See
[Questions and answers](answers.md#answers-offered-only-sometimes).

## 5. Show them in texts

Type `$name` in any text of the story (a question, an answer, a text on a
screen) to show the variable's value: `Welcome back, $player!`. After `$`,
a list offers the variables' names. Write `$$` for a dollar sign.

## Where the viewer has been

Without making a variable:

- `visited("The cave")` holds once the viewer has gone through the node
  named *The cave*;
- `visits("The cave")` counts how many times.

They work for video and logic nodes whose names are unique. Rename a node
with **F2**.

## Saved games

A saved game keeps the variables as they were when the video playing
started, and loading it plays that video again.

## Checking your logic

- An Edit Variable or Compare node that can't run (no variable picked, a value of the
  wrong kind, a deleted variable) turns red and says why. Problems are also
  listed in the [Project](../maker/sections/project.md) section.
- Press **F5** to play: the corner shows the variables as they change.
  **Shift+F5** plays from the selected node, with the variables at their
  starting values.

## See also

- [Expressions and functions](../reference/expressions.md): every sign and
  function.
- [Coming from Twine](twine.md): how Twine's variables come across.
- [Variables section](../maker/sections/variables.md)
