# Groom, kickoff, and dispatch

## Groom

1. Read every open issue in the requested backlog.
   For an existing plan, reuse settled decisions and the project's tracker structure.
2. Propose closes: fixed, obsolete, duplicate, nitpick, or vague, with a one-line reason each.
   Of an overlap, keep the clearest issue.
3. Map every remaining issue to one epic.
   Group by feature or root cause so one lane builds and proves every surface of a fix.
   An epic holds issues from its own repository.
   An issue whose fix is in another repository stays in an epic here, blocked by the issue there.
4. Show the epic map as a [Board](formats.md#board).
5. Settle proposed closures and open questions by [Interview](formats.md#interview).
6. On approval, apply the decisions with one root issue, epics beneath it and issues under their epics.

## Kickoff

- Before dispatch, recover approved outcomes, fallbacks and merge rules.
- Use the existing artifact or walk through the main flow directly.
- Show each lane's modules, shared functions and types, and state diagrams for affected lifecycles.
- Settle open choices with a concrete example.
- Link the agreed design from affected epics and briefs.

- The lead owns tracker structure.
- With write authority, keep the agreed journey, corrections and proof in the existing epic.
- Workers update assigned issues and propose dependency changes.
- Otherwise keep the handoff in chat.

- If using `/goal`, give it a measurable finish and check the stored objective.
- Flag stale or paused goals.
- A reminder cannot change scope.
- Leave scheduling and recovery to the authorized operator or harness.

## Workers

The current session leads.
Resolve each assignment in this order:

1. The user's request.
   “Opus workers” and “DeepSeek workers” select models for this run.
   If the user names both, distribute independent work across both unless they specified a split.
   Resolve names against the live model catalog.
   Prefer an exact alias, then the harness's standard current model for that family.
   Honor explicit provider, version and effort.
2. A matching [project override](../../council/references/scopes.md) in `$XDG_CONFIG_HOME/ffss/swarm.yaml` (default `~/.config/ffss/swarm.yaml`).
   Resolve it before creating worktrees.
   See [Upgrading](#upgrading) for older installs.
3. The harness’s default worker, including for tasks outside a project or without configuration.

### Configure a worker

- Use `overrides` as the only top-level key.
- Each entry has a `worker` with a provider-qualified `model` and optional `effort` and `harness`.
- An optional positive `concurrency` limits workers on that entry only.

```yaml
overrides:
  ~/projects/example:
    worker: { model: ollama-cloud/deepseek-v4.1-flash:1214, effort: high }
```

### Dispatch limits

- Use fresh native workers.
- Verify capability and access before launch and the actual route afterward.
- For ambiguous requests, unknown fields, invalid limits or unavailable routes, hold only affected assignments.
- Explain the blocker and continue independent work.
- Get approval for model substitutions.

- Fill available slots with ready work up to any explicit limits.
- By default, worker count is uncapped.
- Apply explicit limits where they belong: a single build slot serializes heavy builds while other workers can investigate, edit or run light checks.

### Review assignments

- Run extra reviewers only on explicit request or when required by the project.
- Leave council rosters and duplicate PR bot reviews out of automatic worker selection.
- For an assigned review, give an independent read-only reviewer the goal, base and tested head without the worker's conclusions.
- Verify findings and fixes.
- Require all mandatory reviews on the final head before release.
- Hold if required review is unavailable or exceeds the agreed rounds.

### Upgrading

- Prefer `swarm.yaml`.
- If absent, use `slopswarm.yaml` in the same directory.
- An invalid file requires a correction before dispatch.
- If only `slopflow.yaml` exists in the same directory, pause routing and offer to rename it to `swarm.yaml`.
- Rename only on request.
- Preserve worker routes and explicit limits.
- If both exist, use the new file and leave the old one untouched.
- Never overwrite or merge them.

- A legacy `reviewer` key needs a decision before dispatch.
- Explain which review it required.
- Ask whether to keep that review for this run or rely on project policy.
- Hold affected work until resolved.
- Edit only on request.

## Backlog dispatch

- Resolve [workers](#workers) first.
- The lead integrates and verifies.
- Workers stay inside their briefs and never delegate.
- Use a separate worktree and native session per lane.
- Give shared files one owner; dependents take the change through the lead or wait for its merge.

For tracker-backed implementation, add these details to the worker brief:

1. **Goal:** the agreed design, epic, issues in order, owned files and issues to leave alone.
2. **Authority:** branches, change requests, and merges in the repository under the merge rule from [Kickoff](#kickoff).
3. **Hosts:** where builds run and the [Host limits](#host-limits).
4. **Proof:**
   - Demonstrate each outcome on real input.
   - Include regression checks and required review on the exact revision.
   - Fix in-scope findings and report missing checks.
   - Keep reviewer identity, selection and host details in private briefs.
5. **Delivery:** `ship` for every change request.
   Before merge, fix each AI review bot finding on the final head or reject it with evidence on its thread.
6. **Ledger:**
   - When authorized, assign each issue to yourself and keep the epic's lane checklist current.
   - The board shows an open issue with no assignee, branch, or change request as queued.
7. **Report:** show the lead the first usable result, what changed and how to try it.
   Flag blockers early.
8. **Decisions:**
   - Send the lead one [question](formats.md#interview) for any unsettled design choice, then take the next independent issue.
   - Use `needs-user` only where the tracker allows it.

## Host limits

- Honor existing limits.
- Reduce parallel work when resources are constrained.
- Changing a standing limit requires approval.

- A load ceiling per build host; check load before each heavy run.
- A device or emulator count per lane per host.
- One lock for what only one lane can use at a time, such as sign-ins on a shared test account: a lane takes it, acts and releases it.
  Build load needs no lock, only the ceiling.
- Worktrees, branches, simulators, emulators, and scratch carry the lane prefix; a lane touches only its own.
