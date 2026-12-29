# Groom, kickoff, and dispatch

## Groom

1. Read every open issue in the requested backlog. For an existing plan,
   reuse settled decisions and the project's tracker structure.
2. Propose closes: fixed, obsolete, duplicate, nitpick, or vague, with a
   one-line reason each. Of an overlap, keep the clearest issue.
3. Map every remaining issue to one epic. Group by feature or root cause so
   one lane builds and proves every surface of a fix. An epic holds issues
   from its own repository. An issue whose fix is in another repository stays
   in an epic here, blocked by the issue there.
4. Show the epic map as a [Board](formats.md#board), settle closes and open
   questions by [Interview](formats.md#interview), and apply them on the
   user's OK: one root issue, each epic its sub-issue, each issue a sub-issue
   of its epic.

## Kickoff

Before dispatch, recover approved outcomes, fallbacks and merge rules.
Use the existing artifact or walk through the main flow directly. Show
each lane's modules, shared functions and types, and state diagrams for
affected lifecycles. Settle open choices with a concrete example. Link the
agreed design from affected epics and briefs.

The lead owns tracker structure. With write authority, keep the agreed
journey, corrections and proof in the existing epic. Workers update assigned
issues and propose dependency changes. Otherwise keep the handoff in chat.

If using `/goal`, give it a measurable finish and check the stored
objective. Flag stale or paused goals. A reminder cannot change scope.
Leave scheduling and recovery to the authorized operator or harness.

## Workers

For authorized execution or a routing preview, keep using the optional
`$XDG_CONFIG_HOME/ffss/slopflow.yaml` (default `~/.config/ffss/slopflow.yaml`).
The skill rename doesn't change this existing configuration path.
Use [project routing](../../slopcouncil/references/scopes.md) per lane before
dispatch. Only `overrides` is allowed at the top level. No match preserves
the existing lane workflow. Without a local target use the authorized default
worker route. Keep small direct tasks local unless delegation was requested.

```yaml
overrides:
  ~/projects/example:
    worker: { model: ollama-cloud/deepseek-v4.1-flash:1214, effort: high }
    reviewer: { model: claude-agent/opus, effort: medium }
    concurrency: 2
```

The current session coordinates. Each entry requires a `worker` for the
lane. `reviewer` is optional. Each role requires a provider-qualified
`model` and may specify `effort` and a required native `harness`. Use
fresh native sessions only. Before launch verify live model, effort,
capability and access. Use configured accounts without checking usage or
asking about cost, budgets or quotas unless requested. If a provider
refuses work, report the blocked lane and continue independent work.
Check actual routes after launch. Pause on
unknown fields, invalid limits, mismatches or blocked routes. Never swap
models silently or reuse a council shell command for a worker.

`concurrency` is a positive integer (default 1). Count active workers and
reviewers together across this run. Apply the lowest selected cap and any
tighter host or explicit user limits. Queue excess work. Finish the worker's turn
before starting review at a cap of one. Pin the decision in each private
brief; a new worktree never changes it.

For a configured lane reviewer, require review before integration or closeout. Have
the worker stop at a tested head. Give a fresh read-only reviewer the goal,
base and exact head, without the worker's conclusions. Require evidence,
no edits and no delegation. The coordinator checks findings and proof,
returns fixes to the owner and verifies corrections. Keep the configured
review on the final head. If the head changes and another required review
exceeds the agreed rounds, hold for a decision. Hold on unavailable or
incomplete required review. Release only under the agreed merge rule and
repository gates.

## Backlog dispatch

Resolve [workers](#workers) first. The lead integrates and verifies.
Workers stay inside their briefs and never delegate. Use a separate
worktree and native session per lane. Give shared files one owner;
dependents take the change through the lead or wait for its merge.

For tracker-backed implementation, add these details to the worker brief:

1. **Goal:** the agreed design, epic, issues in order, owned files and
   issues to leave alone.
2. **Authority:** branches, change requests, and merges in the repository
   under the merge rule from [Kickoff](#kickoff).
3. **Hosts:** where builds run and the [Host limits](#host-limits).
4. **Proof:** demonstrate each outcome on real input. Include regression
   checks and required review on the exact revision. Fix in-scope findings
   and report missing checks. Keep reviewer identity, selection and host
   details in private briefs.
5. **Delivery:** `slopcourier` for every change request. Before merge, fix
   each AI review bot finding on the final head or reject it with evidence on
   its thread.
6. **Ledger:** when authorized, assign each issue to yourself and keep the
   epic's lane checklist current. The board shows an open issue with no
   assignee, branch, or change request as queued.
7. **Report:** show the lead the first usable result, what changed and
   how to try it. Flag blockers early.
8. **Decisions:** send the lead one [question](formats.md#interview) for
   any unsettled design choice, then take the next independent issue.
   Use `needs-user` only where the tracker allows it.

## Host limits

Honor existing limits. Reduce parallel work when resources are constrained.
Changing a standing limit requires approval.

- A load ceiling per build host; check load before each heavy run.
- A device or emulator count per lane per host.
- One lock for what only one lane can use at a time, such as sign-ins on a
  shared test account: a lane takes it, acts and releases it. Build load needs
  no lock, only the ceiling.
- Worktrees, branches, simulators, emulators, and scratch carry the lane
  prefix; a lane touches only its own.
