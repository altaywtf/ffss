---
name: slopcourier
description: "Everything about a pull request (PR, MR): open it, write or tighten its title or description, answer review or CI feedback, merge it, and watch runs after a merge, push or dispatch. Load before the first step, even for \"just merge it\" or when you only write the commands."
---

# Slopcourier

For a draft description, use [Open](playbooks/open.md) steps 3–6 and return
the proposed text. For review alone, report findings. Neither starts a watch
or authorizes edits. For commands only, stop before acting.
For forge work find the host from the PR link, else from
`git remote get-url origin`. GitHub, Enterprise included, uses `gh`. GitLab uses
`glab`. On any other host, stop: report that host as unsupported, leave the
branch as it is, and give no commands for another CLI or API. Then check auth
with `gh auth status --hostname <host>` or `glab auth status --hostname <host>`.

Start where the request starts, stop where it stops:

| Request | Lanes |
|---|---|
| edit only the title, description or other metadata | [Edit](#edit), read back the change and stop. |
| open a PR, update its code or ship it | [Open](playbooks/open.md), [Babysit](playbooks/babysit.md) until `ready`, [Merge](#merge) when authorized, [After merge](#after-merge) |
| watch or address feedback | [Babysit](playbooks/babysit.md). Observation alone grants no change authority. |
| merge an existing PR | Check [readiness](playbooks/babysit.md#ready), then [merge](#merge) and follow the resulting runs. |
| a merged PR, direct push, or dispatched workflow | [After merge](#after-merge) |

## Edit

Read the current fields. Change only the ones requested. For a title alone
use [Open](playbooks/open.md) step 3 and submit only the title. For a body
edit use steps 4–7 with the resulting title. Preserve unrelated text, links
and attribution. Verify the published fields. A metadata edit alone starts
no branch work, watch or review.

Visual aids follow
[visual-evidence.md](references/visual-evidence.md), including when posting
media in issue and review comments. Verify the published embeds after upload.

## Merge

Recover merge authority from the request, project policy and applicable
standing permissions. Respect narrower limits on build, fix or ship requests.
Use existing authorization to queue or merge without asking again.
An open, update or babysit request alone does not authorize merging.

Stop at `ready` without merge authority.
When a fix requires another push, end the plan with verification on the
resulting revision. All required checks must pass there. Recheck applicable
approvals and the actual fix before merging that exact revision.
Merge only when [ready](playbooks/babysit.md#ready) on the latest head,
with authorization and the repo's merge method (e.g.
`gh pr merge --match-head-commit <sha>`). For squash merges, check the
proposed commit subject against the commit rules. Set it explicitly if the
forge default breaks the format.
A merge queue only queues the PR:
wait until it shows merged, and investigate any drop. After a timeout or
lost acknowledgement, inspect the PR and exact remote revision before retrying.
Once merged, continue to [After merge](#after-merge).

## After merge

Follow [the resulting runs](playbooks/follow-through.md) through the
requested outcome. Check delivery at its destination when promised.
Deployment, publication and rollback need their own authority.
