---
name: swarm
description: "Split authorized research or implementation across agents, compare attempts, coordinate a backlog, pause, resume or take over work."
disable-model-invocation: true
---

# Swarm

## Match the request

- Keep one lead session per project.
- For a preview, plan or handoff, return the requested material and stop before dispatch.
- For “show routing”, resolve [workers](references/setup.md#workers) and stop.
- For status, check existing evidence and ownership without waking workers.
- Lead with what the user can try now and any decision that needs their input.

## Choose a strategy

- Split the work into independently verifiable assignments.
- Honor requested models and counts.
- Keep small tasks local unless asked to delegate.

| Strategy | Brief | Finish |
| --- | --- | --- |
| Partition | Split independent work. Share definitions. | Verify coverage and name gaps. |
| Race | Give independent attempts one objective and acceptance check. | Verify the first valid result yourself. Account for and preserve other attempts. |
| Arena | Set common criteria, inputs and constraints. Separate outputs. | Compare anonymously where practical. Verify the selected or combined result. |
| Coordinate | Assign each lane a usable outcome across layers. Map dependencies. | Exercise the combined journey yourself. |

For independent judgments on one question, use the [council method](../council/SKILL.md) within review authority.
The lead handles all delegation.

## Project kickoff

For a large project, open the kickoff in **bold** with the lead, implementers, verified models, effort and concurrency.
Distinguish proposals from actual launches.

- **`## Milestone: <outcome>`** — number the objectives and name what must keep working.
- **`## Wave 1 — <result>`** — use a Markdown table with **Lane | Assignment | Acceptance criteria**.
  Number lanes **01**, **02** and onward across waves.
  Link issues, give observable checks and explain shared ownership below.
  Show a delivery lifecycle and failure paths in Mermaid when relevant.
- Give each later wave its own heading and table.
  For investigation use **Lane | Question** and state what needs approval.
  Start work as soon as dependencies clear, even while earlier waves run.
- **`## Wave N — Integration and proof`** — the lead owns combined verification.
  Use **Measure | Baseline | Desired outcome** when measurements exist.
- **`## Orchestration rules`** — bullets for placement, isolation, integration, tracker, approvals and safety.
  End with actual launches, blockers and tracker changes.
  For planning only, recommend the first wave and say what hasn't started.

- When execution is authorized, dispatch in the same turn.
- Keep lane numbers stable and report changes since kickoff in later updates.

## Dispatch

### Prepare the assignments

- Resolve [routing and resource limits](references/setup.md#workers).
- For a backlog use [grooming and kickoff](references/setup.md#groom) and the [board and ledger](references/formats.md).
- Keep short research in the conversation if that suffices.
- Get approval before creating tracker structure.
- Give each worker the intended outcome, prior decisions and exact target.
- When extending an approved example, point to the version to match and name the behavior to preserve.
- Ask workers to flag evidence that puts the chosen approach in doubt.
- Define ownership, exclusions, authority, dependencies, environment, checks and where to stop.
- Include guidance the worker won’t inherit.
- Share private context and review arrangements only through approved routes.

### Isolate the work

- Give writers separate worktrees and outputs.
- Assign one editor per shared file.
- Isolate ports, caches, devices and data before serializing scarce resources.
- Reserve external writes and publication for the authorized owner.
  Parallel candidates must not publish competing results.

### Launch and verify

1. Use the configured model and worker count when defaults apply.
2. Launch all ready assignments together within the user’s and host’s limits.
3. If the user resolves a routing question for authorized work, dispatch in that turn.
4. Report who started, what each worker owns and any launch failures.
5. As each worker returns, verify its route, changes and evidence.
6. Pass revisions to dependents and launch newly ready work before waiting for other workers.

## Steering

- After returns or compaction, recover agreed outcomes and corrections from the tracker or conversation.
  Keep recommendations separate from the user's decisions.
- If a premise fails, use the agreed fallback or hold dependent work for a decision.
  Where the choice is open, compare alternatives on the same task within existing authority.
- Before extending a new approach to other lanes, try it on one complete journey.
  Check what works, what remains unfinished and where the user has to guess or repeat work.
- Before waiting, advance every ready lane.
- Name gaps, owners and blockers.
- Show the working result early: a screenshot, recording or reproducible example.
- For open choices recommend one option, ask what matters most and continue independent work.

- For takeover, hold, interruption, a changed plan or final cleanup follow [recovery and closeout](playbooks/recovery.md).
- Preserve work that someone else owns.
- Reporting authority ends with the assignment.
