---
description: "Nutria FMV expressions: the signs, words and math functions (round, floor, ceil, abs, min, max, random, either, count, visited, visits) conditions and Edit Variable nodes understand, including Twine's ways of writing them."
---

# Expressions and functions

An expression is a small formula: `coins ≥ 3 and has_key`, `round(score / 3)`.
You write one in an [answer's condition](../guides/answers.md#answers-offered-only-sometimes),
in a Compare node's **Script** tab, and in the value of an Edit Variable
node. A Compare node's **Simple** tab writes one for you from its rows.

While you type, the field colors the parts, underlines mistakes and lists
what can complete the word under the cursor: **↑ ↓** pick, **Tab** or
**Enter** put it in, **Escape** closes the list. Long expressions wrap onto
more lines; **Enter** ends the editing.

| Color | Part |
| --- | --- |
| yellow | variables |
| green | signs and words (`and`, `contains`, `≥`) |
| purple | numbers, true and false |
| orange | texts in quotes |
| teal | functions |

A text or list value of an Edit Variable node that isn't in quotes and
doesn't start with a function is plain text, not an expression: it's drawn
in the normal text color, with only `$name` colored.

## Values

| Write | Means |
| --- | --- |
| `coins`, `$coins` | the variable *coins* (the `$` is optional, as in Twine) |
| `3`, `2.5`, `-1` | numbers |
| `"Ada"` | a text, in double quotes |
| `true`, `false` | true and false |

## Signs

| Kind | Signs |
| --- | --- |
| Math | `+` `-` `*` `/`, also `×` `÷` `−`; `%` the remainder (`turn % 2 = 0`: every other turn) |
| Comparing | `=` or `==` or `is`; `≠` or `!=` or `is not`; `<` `≤` `>` `≥` (or `<=` `>=`) |
| Comparing, Twine's words | `eq`, `neq`, `gt`, `gte`, `lt`, `lte` |
| Logic | `and` (`&&`), `or` (`||`), `not` (`!`) |
| Lists | `inventory contains "key"` |
| Grouping | `( )`: `(a or b) and c` |

## Functions

| Function | Gives | Example |
| --- | --- | --- |
| `round(x)` | x to the nearest whole number | `round(score / 3)` |
| `floor(x)` | x rounded down | `floor(coins / 2)` |
| `ceil(x)` | x rounded up | `ceil(time / 60)` |
| `abs(x)` | x without its sign | `abs(trust - 5) < 2` |
| `min(a, b, …)` | the smallest | `min(health + 10, 100)`: heal, capped at 100 |
| `max(a, b, …)` | the largest | `max(health - 25, 0)` |
| `random(a, b)` | a whole number from a to b, both included | `random(1, 6)`: a die |
| `either(a, b, …)` | one of them, at random | `either("red", "blue")` |
| `count(list)` | how many items a list has | `count(inventory) ≥ 3` |
| `visited("node")` | whether the viewer went through that node | `visited("The cave")` |
| `visits("node")` | how many times | `visits("The bar") > 2` |

`visited` and `visits` take the name of a video or logic node, which must be
unique in the project. Renaming the node later means changing the name in the
expression too.

`random` and `either` give a new result each time the story goes through the
node.

## Examples

```text
coins ≥ 3 and not has_key
name = "Ada" or name = "Grace"
inventory contains "torch" and visited("The cellar")
(trust + friendship) / 2 > 5
random(1, 100) ≤ 30
```

## Mistakes the editor points out

- a name that isn't a variable (or a function);
- a value of the wrong kind: a condition must come out true or false, and a
  number variable can't be set to a text;
- a function given too few or too many values;
- `visited("…")` with a node name that doesn't exist, or isn't unique.

Logic that can't run is listed in the [Project](../maker/sections/project.md)
section; when it plays, the Player skips what it would have done.
