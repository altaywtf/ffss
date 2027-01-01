---
name: verify
description: "Prove that a user flow, integration, deployment, recovery, event order or speedup really works when existing checks leave gaps. Use before calling risky or user-facing work done, or when asked to verify, test end to end or write a verification guide."
---

# Verify

Say exactly what should work, on which version and where.

| Claim | Try | Then check |
| --- | --- | --- |
| A user can do it | Drive the real app to the end | Reopen it and look at the saved result |
| Two systems work together | Send a real request through | What crossed over, and how many times it took effect |
| It's delivered | Get it from where users get it | The version that is really running. If it's critical, sign in and use it there |
| It recovers | Stop it before and after a save, lose the reply, restart, try again | Nothing lost, nothing done twice |
| Order doesn't matter | Control the clock and swap the events | The promise holds after every step |
| It's faster | Same work, same guarantees, old against new | Use [benchmarks](../build/references/lab.md#benchmark) |

- Start with the repo's own checks and any `verify-*` skill. Look for what they miss.
- Know the right answer before you run it, from the spec or the input. Don't take it from the code.
- If a change edits its own tests, judge it with the tests from main.
- Break it on purpose once. The check must fail for that reason, then pass again. If you can't do that safely, say so.
- Break things only on data and services that are yours alone, never in production.
- Don't fix the product while you verify it, unless asked.

## Report

- Say what you ran, on which version and where, and link the proof.
- Keep "works here", "is deployed" and "works live" apart.
- "Couldn't run" isn't a pass or a failure. Say what was faked and what nobody tested.

To write or update a project's own verification, see [guides](references/guides.md).
