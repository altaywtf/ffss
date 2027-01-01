---
name: pr
description: "Handle pull requests (PRs, MRs) and wait for CI. Load before you push a branch, open, edit, review, watch or merge a PR, handle feedback, or wait for any check or workflow run, even when that is one step of other work and the brief does not name this skill. Includes commands-only requests. Skip general Git questions and local code reviews unrelated to a PR."
---

# Pull requests

## Choose the procedure

Follow the user's request. Loading this skill grants no merge authority.

| Request | What to do |
| --- | --- |
| Draft a description | Follow [Open](playbooks/open.md) steps 3–6 and return the draft without editing or watching the PR. |
| Review | Report findings and stop. |
| Write commands | Return the commands unexecuted. |
| Edit metadata | [Edit](#edit) the requested fields, verify and stop. |
| Open or update | [Open](playbooks/open.md) and [watch](playbooks/babysit.md) through review and CI. Stop at `ready`. |
| Watch | [Watch](playbooks/babysit.md#watch) read-only. Report blockers or the ready revision. |
| Address feedback | [Check existing reviews](playbooks/babysit.md), validate findings, push authorized fixes and follow each review round and CI on the new head. Stop at `ready`. |
| Ship | [Open](playbooks/open.md) and [watch](playbooks/babysit.md) until `ready`. [Merge](#merge) only when authorized. |
| Merge | Check [readiness](playbooks/babysit.md#ready), then [merge](#merge) and follow the resulting runs. |
| Follow a merge, push or workflow dispatch | Start at [After merge](#after-merge). |

Wait for CI with one `git ship watch <PR or commit URL> --json`, never with your own loop or `gh run watch`. [Watch](playbooks/babysit.md#watch) explains its outcomes.

## Connect to the forge

Use the host in the PR link, falling back to `git remote get-url origin`.

- GitHub, including Enterprise: use `gh`.
- GitLab: use `glab`.
- Other hosts: report the unsupported host and stop with the branch untouched.
- Keep commands specific to the supported host and CLI.

## Edit

- Read the current fields.
- Change only the ones requested.
- For a title alone use [Open](playbooks/open.md) step 3 and submit only the title.
- For a body edit use steps 4–7 with the resulting title.
- Preserve unrelated text, links and attribution.
- For media, including issue and review comments, follow [visual evidence](references/visual-evidence.md).
- Read back the published fields and embeds.
- For a metadata-only request, stop here.

## Merge

### Check authority

- Check the request, project policy and standing permissions.
- Preserve narrower limits on build, fix and ship requests.
- For open, update, watch or feedback requests alone, stop at `ready`.
- Use existing merge or queue approval without asking again.
- Without merge authority, stop at `ready`.

### Verify the final revision

1. After each push, verify the fix and recheck required checks and approvals on the new head.
2. Confirm [readiness](playbooks/babysit.md#ready) on that exact revision.
3. For a squash merge, set the subject explicitly if the default would break commit rules.
4. Use the repository’s merge method and match the verified head, for example `gh pr merge --match-head-commit <sha>`.
5. If queued, wait for the forge to confirm the merge and investigate any drop.
6. After a timeout or lost acknowledgement, inspect the PR and remote revision before retrying.
7. Once the merge is confirmed, follow [After merge](#after-merge).

## After merge

- Follow [the resulting runs](playbooks/follow-through.md) through the requested outcome, including releases and deployments the authorized merge triggers automatically.
- Check delivery at its destination when promised.
