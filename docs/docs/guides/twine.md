---
description: "Nutria FMV and Twine: plan an interactive story in Twine (SugarCube or Harlowe), import it into the Maker, and turn it into an interactive movie. What comes across, and how."
---

# Coming from Twine

[Twine](https://twinery.org) is where many interactive stories are written.
If you plan yours there, the Maker can import it: every passage becomes a
video node, ready for its video.

!!! warning "Beta"
    The import is new. It reads most choice-based stories; what it doesn't
    understand is never dropped silently, but listed on the node it belongs to.

![A Twine story after its import: passages are video nodes, with their text in comments](../../assets/screenshots/twine-import.png)

## Importing

1. In Twine, open the story and use **Build > Publish to File** (an `.html`
   file), or **Twee > Export as Twee** (a `.twee` file).
2. In the Maker, **File > Import a Twine Story… (Beta)** and pick the file.
3. The story is added to the open project, as one step you can undo. In an
   empty project it starts from the origin node and gives the project its
   title; otherwise it goes below what's there.

The notice at the bottom says how many passages came in, and how many things
weren't understood.

Both story formats Twine offers by default are read: **SugarCube** and
**Harlowe**. Other formats come in as passages and links only.

## What becomes what

| In Twine | In the Maker |
| --- | --- |
| A passage | A video node with the passage's name, waiting for its video |
| Its text | A comment attached above the node (it's your script) |
| Two or more links, or a link inside an `if` | A branched node: each link an answer, the `if` its [condition](answers.md#answers-offered-only-sometimes) |
| One link | A simple video node leading there |
| `<<set>>`, `(set:)`, `(put:)` | Edit Variable nodes in front of the passage |
| A link that sets something: `[[Take it\|Hall][$key to true]]`, `<<link>>…<<set>>`, `(link:)[(set:)(go-to:)]` | Edit Variable nodes between the answer and where it leads |
| `<<goto>>`, `(go-to:)` | A connection. Inside `if`s: Compare nodes in front of the passage (Simple when the condition reads as rows, Script otherwise) |
| `StoryInit` (SugarCube), passages tagged `startup` (Harlowe) | The variables' starting values |
| The start passage | Connected from the origin node |

Variables are created as the story uses them: true/false, numbers, texts and
lists (SugarCube's arrays, Harlowe's `(a:)`). If the project already has a
variable of the same name, it's used.

## Expressions

Conditions are turned into [our expressions](../reference/expressions.md),
which also take Twine's ways of writing (`$name`, `is`, `gte`, `≥`, `%`):

| SugarCube | Harlowe | Becomes |
| --- | --- | --- |
| `$coins gte 3 && !$key` | `$coins >= 3 and not $key` | the same, without `$`: `coins gte 3 and not key` |
| `$inv.includes("lamp")` | `$inv contains "lamp"` | `inv contains "lamp"` |
| `$inv.length` | `$inv's length` | `count(inv)` |
| `Math.round($x)` | `(round: $x)` | `round(x)` |
| `random(1, 6)`, `either(…)` | `(random: 1, 6)`, `(either: …)` | `random(1, 6)`, `either(…)` |
| `visited("Cave")` | `(visited: "Cave")`, `(history:) contains "Cave"` | `visited("Cave")` |
| `visited("Cave") > 2` | | `visits("Cave") > 2` |
| `$x to $x + 1` | `(set: $x to it + 1)` | an Edit Variable node: Add 1 |

Temporary variables (`_x`) become ordinary ones named `temp_x`. A variable
named like a word expressions use (`is`, `and`…) gets a `_` after its name.

## What isn't imported

Listed under **Not imported** in the node's comment:

- other macros (`<<audio>>`, `(print:)`, `(display:)`, `<<include>>`…),
  JavaScript and CSS;
- links to passages that don't exist;
- changes made only inside an `if` (the Edit Variable node would run either way).

Text formatting, timed and hover text have no equivalent: a video replaces
them. Special passages (`StoryCaption`, `PassageHeader`, widgets, scripts,
Harlowe's headers and footers) aren't places in the story and aren't made
into nodes.

## After importing

1. Give each node its video: drag it from Imported Media onto the node, or
   click the **+** where its picture goes.
2. Read the comments: delete them, or keep them as your script.
3. Rearrange: the import lays passages out in columns by distance from the
   start, a first draft.
4. Press **F5** and play it through.
