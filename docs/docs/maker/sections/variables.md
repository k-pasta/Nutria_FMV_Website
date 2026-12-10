---
description: "Nutria FMV Maker, the Variables section: the values a story remembers, their types and starting values."
---

# Variables

The values the story remembers and changes as it plays. How to use them is in
[Variables and conditions](../../guides/variables.md).

## Adding and naming

Click **+** to add a variable. Names start with a letter and use letters,
numbers, `-` and `_`; they must be unique, and can't be a word expressions use
(`and`, `or`, `is`, `not`…).

Math nodes follow a renamed variable. Conditions, values and texts that write
its name (`coins > 3`, `$coins`) don't yet: change them too. Conditions that
name a variable that doesn't exist turn red.

The trash button deletes one; Math and Compare nodes that used it turn red.

## Types and starting values

| Type | Starting value |
| --- | --- |
| **Bool** | True or False |
| **Number** | Any number; the two fields beside it are an optional minimum and maximum (−∞ and +∞: no limit) |
| **Text** | Any text |
| **List** | Items separated by commas |

Changing a variable's type keeps what it can: a text that is a number becomes
that number, and a list and a text turn into each other.

## In texts

Type `$name` in a question, an answer or a text on a screen to show the
variable's value; `$$` writes a dollar sign.
