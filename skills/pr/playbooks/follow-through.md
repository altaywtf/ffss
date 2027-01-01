# After merge, push or workflow dispatch

## Find the right run

- Use the actual merge commit, pushed revision or dispatch ID.
- Where supported, `git ship watch <url> --json` takes a merged PR URL or commit URL.
- Otherwise use `gh run list --commit <full sha>`, or `glab ci list --sha <full sha>` on GitLab. Check once when the run should be done, then at most every two minutes.
- Check for downstream runs again a minute later within the task deadline.

## Act on the result

| Outcome | Next action |
| --- | --- |
| `no_runs_observed` | No verification established. Check triggers, delays and missing expected runs. |
| `timeout` | Read current state. Report pending work, owner and resume point. |
| `runs_passed` | Identify what ran. Check for superseded or skipped publication. |
| `runs_failed` | Read the failed job's log. Report the run link, impact and likely cause. If this change caused it and shipping is authorized, fix it in a follow-up PR. |

### If a rollback may be needed

- If production is broken or people are blocked, report at once.
- Give the applicable revert command (`gh pr revert <number>`, a GitLab revert branch and `glab mr create`, or `git revert <sha>` with `-m 1` for a merge where direct pushes are allowed).
- Wait for explicit approval before running the revert.

## Verify delivery

- For promised delivery verify the [destination](../../verify/SKILL.md#verify).
- Check that a newer delivery contains this change.
- Inspect existing artifacts before retrying any ambiguous publication.
- Keep critical integrations open until authenticated use is confirmed.
- Report the last established outcome, blocker, owner and next step if the journey cannot finish.

## Finish the watch

- Stop your watches.
- Once complete, check branches and worktrees, including git-ship's `leftovers`.
- Remove only authorized, task-owned resources after checking for uncommitted or unpushed work.
- Report the commit, run outcomes, what you removed and why you kept anything outstanding.
