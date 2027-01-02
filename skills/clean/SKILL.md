---
name: clean
description: "Simplify code, tests, dependencies or configuration without changing what they do. Use when asked to clean up, simplify or find what can go. Skip docs, prompts and agent instructions."
---

# Clean

If asked what can go, list it and stop.

## Look for

- Code, options and files nothing uses. Check dynamic loading and saved data first.
- The same fact in two places. Keep it with its owner and derive the rest.
- Wrappers that only pass a call along. Keep the ones that hide complexity or protect a boundary.
- Comments that repeat the code.
- Dependencies that cost more than the code they save.

For something big, ask first how half of it could do the same job.
Count ideas, states and layers, not lines. Moving a mess to another file isn't cleaning.

Keep public names, options and accepted inputs, even if nothing here uses them.

## Tests

- Keep failing assertions and report them as possible defects.
- Merge tests that repeat each other, but keep every distinct input and expected result.
- Before merging or deleting tests, break each case they protect, one at a time. A remaining test must fail for that reason.
- Replace fixed sleeps with a wait for the thing itself.
- Expected values come from the spec or real data, never from the code's own output.

## Finish

- On a repeat pass, read the current files, not just the last diff.
- Finding nothing to change is a good result.
- Run the repo's checks. Say what went away, and what you kept because you weren't sure.
