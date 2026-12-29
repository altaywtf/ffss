---
name: slopswarm
description: "Split authorized research or implementation across agents, compare attempts, coordinate a backlog, pause, resume or take over work."
disable-model-invocation: true
---

# Slopswarm

Keep one lead session per project. Previews, plans, handoffs and status
requests start no agents. For “show routing”, resolve [workers](references/setup.md#workers)
and stop. For status, check owners and evidence without waking anyone.
Lead status updates with what's ready to try and any decision only the user can make.

## Choose a strategy

Split the work into independently verifiable assignments. Honor requested
models and counts. Keep small tasks local unless asked to delegate.

| Strategy | Brief | Finish |
| --- | --- | --- |
| Partition | Split independent work. Share definitions. | Verify coverage and name gaps. |
| Race | Give independent attempts one objective and acceptance check. | Verify the first valid result yourself. Account for and preserve other attempts. |
| Arena | Set common criteria, inputs and constraints. Separate outputs. | Compare anonymously where practical. Verify the selected or combined result. |
| Coordinate | Assign each lane a usable outcome across layers. Map dependencies. | Exercise the combined journey yourself. |

For independent judgments on one question use the [council method](../slopcouncil/SKILL.md)
only within review authority. No recursive delegation.

## Project kickoff

For a large project, use this structure in the kickoff message, including
when reporting launches. Open in **bold** with who leads, who implements,
verified worker models, effort and concurrency. Label proposals.

- **`## Milestone: <outcome>`** — number the objectives and name what must
  keep working.
- **`## Wave 1 — <result>`** — use a Markdown table with **Lane | Assignment |
  Acceptance criteria**. Number lanes **01**, **02** and onward across waves.
  Link issues, give observable checks and explain shared ownership below.
  Show a delivery lifecycle and failure paths in Mermaid when relevant.
- Give each later wave its own heading and table. For investigation use
  **Lane | Question** and state what needs approval. Start work as soon as
  dependencies clear, even while earlier waves run.
- **`## Wave N — Integration and proof`** — the lead owns combined verification.
  Use **Measure | Baseline | Desired outcome** when measurements exist.
- **`## Orchestration rules`** — bullets for placement, isolation, integration,
  tracker, approvals and safety. End with actual launches, blockers and tracker
  changes. For planning only, recommend the first wave and say what hasn't started.

When execution is authorized, dispatch in the same turn. Keep lane numbers
stable and report changes since kickoff in later updates.

## Dispatch

1. Resolve [routing and resource limits](references/setup.md#workers) before
   launch. For a backlog use [grooming and kickoff](references/setup.md#groom)
   and the [board and ledger](references/formats.md). A short research swarm
   can stay in this conversation. Create no tracker structure without approval.
2. Give each worker a self-contained brief: intended outcome, relevant decisions,
   exact target, owned slice, exclusions, authority, dependencies, environment,
   checks and where to stop. Include applicable guidance the worker won't
   inherit. Keep private context and review arrangements within approved routes.
3. Give writers separate worktrees and outputs. One owner edits each shared
   file. Isolate ports, caches, devices and data before serializing scarce
   resources. Respect host limits. Only the authorized owner performs external
   writes. Parallel candidates must not publish competing results.
4. Launch all ready assignments in parallel within explicit and host limits.
   Skip model and headcount questions when defaults apply. If the user
   answers a routing question for an authorized task, dispatch in that turn.
   Report who actually started, what each owns and any launch failures.
5. As each worker returns, verify its route, changes and proof. Pass revisions
   to dependents and launch newly ready work before waiting for other workers.

## Steering

After returns or compaction, recover agreed outcomes and corrections from
the tracker or conversation. Before waiting, advance every ready lane.
Name gaps, owners and blockers. Show the working result early: a screenshot,
recording or reproducible example. For open choices recommend one option,
ask what matters most and continue independent work.

For takeover, hold, interruption, a changed plan or final cleanup follow
[recovery and closeout](playbooks/recovery.md). Preserve work that someone
else owns. A completed assignment confers no ongoing reporting authority.
