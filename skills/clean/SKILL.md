---
name: clean
description: "Simplify code, tests, dependencies, configuration or agent instructions without changing what they do. Use when asked to clean up, simplify, shorten or find what can go."
---

# Clean

If asked what can go, list it and stop.

## Look for

- Code, options and files nothing uses. Check dynamic loading and saved data first.
- The same fact in two places. Keep it with its owner and derive the rest.
- Wrappers that only pass a call along. Keep the ones that hide complexity or protect a boundary.
- Comments that repeat the code.
- Dependencies that cost more than the code they save.

Keep public names, options and accepted inputs, even if nothing here uses them.

## Tests

- Merge tests that repeat each other, but keep every distinct input and expected result.
- Before merging or deleting tests, break each case they protect, one at a time. A remaining test must fail for that reason.
- Replace fixed sleeps with a wait for the thing itself.
- Expected values come from the spec or real data, never from the code's own output.

## Agent instructions

- Keep a line only if an agent would do something different without it.
- Say each thing once, where it applies.
- Cut advice any good engineer already follows.
- List approvals and safety limits that could go. Don't cut them yourself.

## Finish

- On a repeat pass, read the current files, not just the last diff.
- Finding nothing to change is a good result.
- Run the repo's checks. Say what went away, and what you kept because you weren't sure.
