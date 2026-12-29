# The lab

A lab runs the shipped product on one machine, breaks it safely and shows what happened. Start alongside the first usable slice. If the product depends on surviving interruption, preserving user data or coordinating concurrent work, build enough of the lab to demonstrate the central risk before depending on it. Add [benchmarks](bench.md) when performance matters.

Skip it for a script, a throwaway prototype or a small tool that a few ordinary tests cover. Start one when the product keeps user data, talks to services that fail, or gets changed by several people or agents.

## One harness per kind of risk

A product usually needs several. Add one when a risk is out of reach for the others, and prove it with a planted bug that only the new one catches.

| Risk | Harness |
| --- | --- |
| A user can't finish a task | Drive the real app through its UI or CLI |
| Faults arrive in an order nobody wrote down | Generated runs with kills, cuts and restarts |
| Two events race and break a promise | A model of the states, tied to a replay on real code |
| A screen breaks in a rare state | Every component in every state on one page |
| The platform behaves differently | The packaged app on the real OS, device or disk |
| A model gives a worse answer | Fixed scenarios with saved trials |

Share fakes, seeds and a start command. Make checks discoverable through existing repository tasks. Keep remaining judgment about which check to use beside the project's existing instructions.

## What the plan states

- Which features depend on the lab and why.
- Each harness, with the risk that only it covers.
- Each promise, the bug to plant in isolation and the check that must catch it. Preserve existing CI gates; new requirements need approval.
- The one command that replays a saved failure.
- The limits table, filled in with what is replaced and what stays untested, such as a power loss. Each replaced edge has its live check.

## Start it

- One command from a clean checkout. No cloud account, API key or Docker. In [puterminator](https://github.com/altaywtf/puterminator), `pnpm dev:fake` boots the real app with sign-in, the library and the model faked.
- Give every checkout its own address and storage, so parallel agents never meet.

## Fake only the edges

- Run the shipped code. Replace the network, clock, credentials and paid services where the program starts. A hidden test switch inside the product creates a second product. A demo mode that users can open is a feature.
- A fake keeps state. After a rename, the next listing shows the new name.
- A fake refuses what the case didn't list, writes included. [git-ship's lab](https://github.com/uinaf/git-ship/tree/main/tests/lab) fails on an unexpected read. It runs the same cases again with the real clients against a loopback server, which catches a fake that has drifted.

## Break it

- Schedule faults from a seed. Shrink a failure, print a token and replay it with one command.
- Run the unbroken build. Plant a bug in a disposable copy for each promise; check for the specific failure, restore and rerun. A surviving bug exposes a gap. See [git-ship's list](https://github.com/uinaf/git-ship/blob/main/tests/lab/mutants.blood).
- Work out the expected result without the product's code, and say so in the plan. A shared helper shares its bugs.

## Read the result

- Collect evidence at three levels: what the user saw, what left the process and what was stored.
- Give “couldn't run” its own exit code. It proves nothing, so it can't look like a pass.
- For model output, run the same scenarios against sample data and save every trial. Rate replies before you see which model wrote them.
- End with a limits table: exercised, replaced, untested. Each replaced edge needs one live check with a test account before you claim it works.
