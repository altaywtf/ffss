# Update a verify skill

- Follow the [verification standard](../SKILL.md#verify) throughout.
- Keep the base check available to judge the product.
- Update verification separately.

## Plan the read pass

- Steps 1 to 3 are the read pass.
- Delegate only when authorized.
- Within a check, start the step 2 run beside the step 3 reading.
- Runs that share an app instance, port, or seed data take turns.
- Steps 4 and 5 are the write pass: the lead agent takes one check at a time, because edits and scratch breaks share one checkout.

## Inspect the existing checks

1. **Find the checks and gaps.**
   - Read each `verify-*` skill, or the one the user named.
   - Independently trace current promises from entrypoints through deployment, dependency calls, persistence and recovery.
   - Compare that list with the checks.
   - Include incidents, new callers, configuration and dependencies outside the old file list.
   - Record a row even for a missing check.
   - Collect per check: property or features, covered code, bounds, command, and last proven revision (`synced-at` where used).
2. **Run as is.** Record each result before editing anything.
3. **Read every change to covered code** since the last proven revision.
   - Include renames, moves, new code reaching the guarded state and new user-facing surfaces.
   - When that revision is unknown or unreachable, read all covered code.

| Change | Action |
| --- | --- |
| No effect | Verify against the check and keep it. |
| Different shape | Adapt the check to the code. |
| Intentional change to the promise | Update the property or journey and cite the tests, docs or commit message. |
| Possible regression | Keep the check and rerun it when intent is unclear. |

## Update and rerun

4. **Update from the code**
   - Before rerunning: apply step 3 edits, add a case for each incident and changed promise without one, and use the [parts](write.md#generated-skill) of a new skill.
   - The [size](write.md#size) limits a first version only.
   - Apply the same change to the test files the check runs.
   - If this checkout lacks a file, record the pending edit by file and line.
   - Keep existing bounds unless invalidated.
   - Before merging or removing a check, break each behavior and boundary it protected in isolation.
   - Show a remaining check fails for that reason or keep the original.
   - Name removals and skips with reasons.
5. **Rerun and judge.** After fresh negative and positive controls, record the proven revision in its existing home.
   Judge failures against real code:
   - **Model:**
     - Replay the counterexample step by step.
     - Check the model's assumptions and property against the contract.
     - Distinguish an impossible transition from a real violation.
     - Mark unresolved mismatches inconclusive.
   - **App:** distinguish a stale selector from a missing public action by trying the actual journey.
     Preserve the assertion on a regression.

   Leave the last proven revision unchanged on failure.
   After three unsuccessful repair rounds, hand off the remaining gap.

### Report the outcome

6. **Report**
   - One row per check and missing promise, with commits read, red-first proof, revision, environment, substitutions and owed checks.
   - Rate local proof, deployment health and authenticated live use separately.

| Status | Meaning |
| --- | --- |
| In sync | The existing check passed again. |
| Updated | The revised check passes. |
| Bug | The code breaks the promise. |
| Blocked | The check cannot run here. Keep the last proven revision and list missing steps. |

## Record blocked work

Write the owed steps of all blocked checks as one plan in two passes:

1. **As-is runs of every check.** Name which ones take turns because they share a port or data, and which can start at once.
2. **One check at a time:** remaining edits, red-first proof, then record the revision.
