---
name: design
description: "Design, improve or critique screens, sites, user flows and diagrams. Use for layout, style, motion and ease of use, and when comparing a build with its design. Skip system and API design, and fixes that don't change the experience."
---

# Design

Use the product's own components, colors and spacing. The values here are for what it leaves open.

## Create or redesign

1. **Job.** Say in one sentence who opens this and what they want to finish. Try removing a step or the whole screen first.
2. **Look.** Use the current version with real content, and find earlier ones the person liked. Keep what worked. Look at how a good product solves the same thing. See [references](references/references.md).
3. **Explore.** If the choice matters, show two or three different structures with the same content. Recommend one and wait for the pick.
4. **Build.** Show long names, empty, loading, error and very full. If two rounds of polish don't help, change the structure.
5. **Check.** Compare it with the picked design at the same size and content. Then use it: keyboard, phone width, slow network, reduced motion. Watch new motion frame by frame, because two good screenshots can hide a broken middle.

For a small edit, just make it and compare before and after.

## Taste

- Open on the work, not on an introduction.
- Say each thing once. Cut captions and counts that repeat what's visible.
- Group with space. Keep boxes one level deep.
- Save strong color for meaning, and red for errors.
- Use a fill for selected, and a dot or quiet tag for status.
- In a list, the title gets the width. Line up everything else.
- Keep rare features quiet until they're needed.
- Show hover actions without moving the title, and make them reachable without hover.
- On a phone, lead with the most important value and hide details before shrinking text.
- Sentence case. No small label above a heading.
- React to input at once. Animation never delays the next action.
- Keep the person's selection and place when things refresh or reorder.
- Give it some character, in one place people will remember.

For a product without its own system, see [starting values](references/values.md).

## Critique

Do the task yourself and note where you waited, searched or guessed. Report what stops people first, with the place and the smallest fix. Say what should stay, and mark taste as taste.

## Diagrams

Start with the question it answers. A sentence or table may be enough.

- Who may do what: a table. Show "unknown" apart from "no". Who connects to whom: a map. What happens when: a sequence. What can happen next: states.
- Draw a shared destination once.
- Use the system's real names. In Markdown, use Mermaid or plain text in a code block.
