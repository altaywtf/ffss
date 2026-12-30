# Pause, take over and finish

## Pause work

- A global hold covers exactly the workers assigned to this run.
- Leave independent sessions alone.
- For a changed decision hold affected workers and dependents.
- Stop new dispatch, publication and merging.
- Ask workers to stop only their own processes and release resources at a safe boundary.
- Preserve branches, worktrees, evidence and outstanding obligations.
- Report unacknowledged holds as unconfirmed.
- Check already scheduled work at the service that will execute it.
- Verify any authorized suspension there.
- Restarting workers leaves separate limits on contact, publication and spending in force.

## Take over a task

- Confirm the user authorized this transfer and identify the current owner.
- An idle session may still own a live process.
- Read the original goal, corrections, current tracker, commits, uncommitted work and outstanding effects.
- Check whether the problem still exists.
- Preserve authorship and credit.
- Reconcile ownership before replacing a writer.
- Never redirect an independently owned session just because it appears related.

## Resume work

Wait for both conditions:

1. Every affected lane is accounted for.
   Confirm the current owner has stopped, check processes, worktrees, devices and locks, and identify unresolved writes.
2. The decision maker has lifted the hold or a preauthorized release condition has been met.
   Even unanimous stop acknowledgements leave the hold in force.

## Separate worker and write decisions

Lead with what can proceed, what stays blocked and who can clear it.
Give the next owner a short handoff.
Omit settled history and unrelated contingencies.

1. **Worker.**
   - Confirm the worker has an assignment.
   - Restart eligible work promptly once authorized, the hold permits it and the previous worker has stopped.
   - Give the new owner a fresh attempt number, next step, branch, revision and brief excluding disputed writes.
   - Accept reports only under the new number.
2. **Write.**
   - Carry the original permissions and limits through a restart.
   - Match the original writer and request ID at the destination.
   - Check the original attempt even if a later one has stopped.
   - Use authoritative facts already supplied; investigate only what remains open.

| Outcome | Action |
| --- | --- |
| Confirmed | Count it against the original allowance. Adopt it only if it still meets the approved goal. |
| Confirmed absent | Once the original writer has stopped and its request can no longer complete, state what permission remains. Proceed within it without asking again. |
| Unknown | Block the write and its dependents. Rule out both a late completion and an already accepted result missing from the listing. If unresolved, escalate to the decision maker. |

## Handle superseded changes

Flag the need for immediate containment to the user, even while the change's status is unknown.
Contact the service owner only with authority to do so.
Require a terminal outcome and verified state before clearing dependent work.
Include the release condition in the handoff:

- If the result violates a binding constraint, keep it contained until an authorized repair is complete and verified.
  Local approval cannot waive an external restriction.
- If the result is permissible but differs from the goal, require the decision maker's acceptance or a verified, authorized repair.
  Honor an existing acceptance without a redundant repair or retry.

For a failed premise, use the agreed fallback or hold dependent work for a decision.

- Close the superseded attempt under the agreed ownership rule.
- Ask the current owner to verify late defect reports safely.
- For claimed external actions inspect the destination without replaying the action.
- Preserve the resume point in the existing authorized project home.

## Close the assignment

- Inspect each required result or explicit waiver and the integrated evidence.
- A worker's summary alone cannot close an epic.
- Keep blocked work with a named next step and preserve failed attempts as branches or patches.
- With tracker authority, update the epic and link follow-ups.
- Stop assignment watches.
- Have workers account for their worktrees and temporary files.
- Before closing, compare their paths with the harness and `git worktree list`.
- Check for active use, unpublished commits, local changes and ignored evidence.
- Remove only authorized, run-owned temporary files and clean, merged worktrees.
- Use the harness to remove its worktrees, then verify the paths and registrations are gone.
- Report what remains and why.
- Archive workers only when authorized and the handoff is complete.
