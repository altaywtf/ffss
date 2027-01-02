---
name: build
description: "Build features, find and fix bugs, compare technical options, migrate, benchmark, set up CI and releases, or prove that something really works. Use for bugs of any size, even when asked only why something broke. Skip general questions, routine edits and cleanups."
---

# Build

Find the code that owns the behavior and make any requested fix there.
For diagnosis only, explain the cause and stop before editing.

| Task | Do |
| --- | --- |
| Fix a bug | Reproduce it first. Find the first wrong thing, not the last. Show it failing before and passing after. If two fixes fail, write down what both assumed and test that first. |
| Build a feature | Get one small slice working end to end, then grow it. |
| Choose between options | Check whether the need can go away or an existing tool covers it. Try the real candidates on the same input with the same guarantees, including a failure. Recommend one and say what would change your mind. |
| Migrate | Use the new way for new work, move callers, then delete the old way. Decide up front when the old way goes, and give outside users a way to move first. |
| Make it faster, or build a lab or benchmark | Measure first. See [labs and benchmarks](references/lab.md). |
| Prove that something works | See [prove it works](references/verify.md). Do it before calling risky or user-facing work done. |
| Set up CI or ship | See [CI and releases](references/ci.md). |
| Write Blood or Effect, or pick tools for a stack | See [stack](references/stack.md). |

## Design

- If a value should change when its inputs change, compute it. Store it only as a record of what happened.
- Make invalid states impossible to write. Model idle, loading, failed and ready as separate states.
- Check outside data once, where it enters, and derive types from that schema.
- Keep decisions in plain functions, and read and write around them. Then you can test them without a database or a clock.
- Hide real complexity behind a small interface. If deleting a module makes the complexity disappear, inline it.
- Product rules stay with the caller. A shared engine shouldn't know who calls it.
- Keep something local until a second, different caller needs it.
- When many callers will depend on an interface, sketch two different ones and compare a real call to each.
- Test through the interface callers use. If a test has to reach past it, change the interface.

## Failure

- Retry only temporary failures of work that is safe to repeat, with a limit and a way to cancel.
- If a reply gets lost, check what was saved before trying again.
- When replacing something live, protect the whole swap. After a crash, look at what's left before deleting anything.

## Setup

- A clean checkout runs, tests and stops with the same commands CI uses.
- The app reads plain environment variables. Nobody should need your secret manager to run it.
- Use strict compiler and lint settings, and fail on warnings.
- Prefer real databases, files and processes in tests. Fake only what you can't run.
- Break the code on purpose once. The check must fail for that reason.
- For new repos, see [agent readiness](https://altay.wtf/agent-readiness), [GitHub setup](https://altay.wtf/github-setup) and [agent secrets](https://altay.wtf/agent-secrets).
