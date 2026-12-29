---
name: slopdesign
description: "Design or refine an experience, critique a screen, check visual parity or draw a diagram."
disable-model-invocation: true
---

# Slopdesign

The host product's design system and conventions win. These preferences fill the gaps.

| Request | Start and stop |
| --- | --- |
| Create or redesign | Start with the job. Show a recommendation and wait for the user's pick before implementing a new direction. |
| Specific edit | Apply just that change and [check](#5-check) it against the original. |
| Match an approved design | Use its actual values and components. Compare the result at matching sizes and states. |
| Critique | Use the [critique guide](references/critique.md) and stop at findings. |
| Diagram | Use the [diagram guide](references/diagrams.md) and check the reader can answer the question. |

If the current surface is inaccessible, label assumptions and give a useful
first direction. Request only the missing evidence that would change it.

## 1. Job

Write one sentence: who opens this screen, and what they need to know or finish. Try removing a step, a setting or the whole screen before designing it. Protect what people already come for. Prefer an operation in a tool they already use over a new screen. Keep an optional feature quiet and show it at the point of use.

If the sentence is a guess and the answer would change the layout, ask that one question before drawing finished screens.

**Done when** the sentence is confirmed by the user, or by evidence you can name.

## 2. Look

Inspect the current path with realistic content on relevant devices. Find earlier versions the user liked. Start with the matching reference:

- [Working tools](references/tools.md): dashboards, settings, lists, desktop apps
- [Sites and docs](references/sites.md): launch pages, personal sites, documentation
- [Foundations](references/foundations.md): color, type, spacing and motion, where the host has no answer

Prefer the host's components, approved designs and platform conventions. Inspect comparable products before borrowing. Take one specific decision and say where it stops helping. When revisiting sources, check [provenance](references/upstreams.md).

**Done when** you can name what already works and the awkward moment to fix.

## 3. Explore

When the evidence points to one structure, show it. When the choice matters,
show two or three different structures with the same content, such as a list
for scanning and a timeline for tracing a failure. Use the user's design tool.
Show relevant sizes together. Prototype interaction when a still can't settle
the choice. Recommend one direction and say what it gives up.

**Done when** the user has picked. If nobody can answer, leave a recommendation and stop before implementation.

## 4. Develop

Show the states that change the decision: long names, empty, loading, error, stale, heavily used, expanded, hover and focus as applicable. Build only when authorized. Use the product's own components.

Keep what the user liked when they reject the rest. If feedback reverses on one property, show both extremes and a midpoint. If two rounds of polish fail, return to step 1; the structure is wrong.

**Done when** the user can judge the main path and how to recover from an interruption.

## 5. Check

For a specific edit, compare before and after in place. Check affected states
and sizes, such as wrapping and the accessible name for a label. Report any
unintended difference or missing check and stop.

Try a refresh while selecting a row, a repeated action before acknowledgement,
and an interruption during motion where relevant. Preserve focus, selection
by identity and a way back. Use a recording to judge timing. A screenshot
can establish layout alone.

Compare the build with the picked design at the same size, content and theme. Run [the critique guide](references/critique.md) on it. Then use it: keyboard, narrow width, slow or failed loading, reduced motion, and cancel and recovery for anything destructive. Check that the shared component is used, since approved colors on a hand-made button still miss its disabled and focus behavior.

**Done when** each difference is fixed or reported, and you've named what you couldn't test.

## Avoid

- **A landing page on a working surface.** Open on the work, after at most a two-sentence summary.
- **Words the screen already says.** State a unit or label once. Cut captions, instructions and counts that repeat a control or a heading.
- **Boxes inside boxes.** One container level. Separate groups with space first.
- **Alarm without a problem.** Red means broken. Show selection as a fill and status as a dot or a quiet tag.
- **A desktop row squeezed onto a phone.** Lead each item with the value that does the job, then move or drop the rest.
- **Type as costume.** Sentence-case labels, no eyebrows, numbers only for a sequence. An established host style stays.
- **Brand values from memory.** Take them from the host's tokens or a named capture.
- **A generic component gallery.** Start from platform controls and gestures, then give the product character through composition and detail.
