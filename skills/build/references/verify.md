# Prove it works

Say exactly what should work, on which version and where.

| Claim | Try | Then check |
| --- | --- | --- |
| A user can do it | Drive the real app to the end | Reopen it and look at the saved result |
| Two systems work together | Send a real request through | What crossed over, and how many times it took effect |
| It's delivered | Get it from where users get it | The version that is really running. If it's critical, sign in and use it there |
| It recovers | Stop it before and after a save, lose the reply, restart, try again | Nothing lost, nothing done twice |
| Order doesn't matter | Control the clock and swap the events | The promise holds after every step |
| It's faster | Same work, same guarantees, old against new | Use [benchmarks](lab.md#benchmark) |

- Start with the repo's own checks and any `verify-*` skill. Look for what they miss.
- Know the right answer before you run it, from the spec or the input. Don't take it from the code.
- If a change edits its own tests, run the tests from main too. Explain each one that fails.
- Break things only on data and services that are yours alone, never in production.
- If you were only asked to check, don't fix anything.

Then report:

- what you ran, on which version and where, with a link to the proof
- "works here", "is deployed" and "works live" as three separate things
- what couldn't run, what was faked and what nobody tested. None of these is a pass.

## A project's own check

The check is a command. Add a `verify-<area>` skill only for what a command can't explain: what a pass looks like, how to break it and what it doesn't cover. It works without this plugin.

- Start with one user flow or one promise.
- Give each run its own data, wait for the app to be ready, and clean up after. Keep proof out of Git.
- For races, test the real code with Tear (`tear skill`). For designs across systems, use everystate (its `formal-verification` skill), and replay what it finds on the real code before calling it a bug.
- An everystate pass counts only with the expected number of states. Checking nothing also exits `0`.
- Before updating a check, run the old one and read what changed since it last passed. Look for new promises nobody checks.
- When a check fails, try the real thing. If it works, fix the check. If it doesn't, you found a bug: keep the check as strict as it was.
- Add a case for each incident.
