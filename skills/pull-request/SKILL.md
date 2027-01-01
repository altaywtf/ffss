---
name: pull-request
description: "Open, edit, review, watch and merge pull requests on GitHub or merge requests on GitLab, and wait for CI. Use before pushing a branch, touching a pull or merge request, or waiting for a check or pipeline that runs remotely, even as one step of other work. Skip other Git questions, local tests and reviews of local code."
---

# Pull request

Do only the part that was asked: a review or a watch only reports, and "open" stops when it's ready to merge.
Merge only when asked to merge or ship.

Use `gh` on GitHub and `glab` on GitLab. The rest is the same on both:

| Do | GitHub | GitLab |
| --- | --- | --- |
| Find the one for this branch | `gh pr list --head <branch>` | `glab mr list --source-branch <branch>` |
| Open | `gh pr create --title <title> --body-file <file>` | `glab mr create --title <title> --description-file <file>` |
| Edit | `gh pr edit <number> --body-file <file>` | `glab mr update <number> --description-file <file>` |
| Add a picture | `--attach <file>` on create or edit | `--attach <file>` on create or update |
| Read a failed check | `gh run view <run> --log-failed` | `glab ci trace <job>` |
| Resolve a thread | `gh api graphql` with `resolveReviewThread` | `glab mr note resolve <number> <discussion>` |
| Merge | `gh pr merge <number> --match-head-commit <sha>` | `glab mr merge <number> --sha <sha> --auto-merge=false --yes` |

## Open

- One branch per task. If it already has a pull request, update that one.
- Run the repo's checks first. Open it ready for review, unless asked for a draft.
- **Title:** what people can do now, or what stopped failing. Not how.
- **Text:** start with the problem, the way the user told it. Then what is different now, and any risk. Stay under about 75 words, not counting tables and code. Use the repo's template and keep its headings.
- Check that every commit belongs to this change.
- Leave out file lists, test counts, commit hashes and the story of how you got there.
- Write `Fixes #12` only if merging really finishes that issue. Otherwise write `Related: #12`.
- For a visible change, show before and after side by side. Use a short video for motion, and a diagram for a flow: Mermaid, or plain text in a code block.
- Attach images and videos, never commit them. Then look at the published page.
- If the change grows into something else, rewrite the title and text.

## Wait

Run one watch in the background, and never your own loop, `gh run watch` or `glab ci status --wait`:

```sh
git ship watch <url> --json
```

Right after a push, add `--head <commit>`. Run `git ship skill` once to learn what the answers mean.
If it times out twice, say what is blocking and who can clear it.
Without `git ship`, check every two minutes at most.

## Fix

- Read every review comment, including older ones and those outside threads, even when the summary says all is fine. Check each one against the code, because reviewers can be wrong.
- Fix the same mistake everywhere in the change, in one push.
- Reply in the thread with the fix, or with one line of proof that the comment is wrong. Then resolve it.
- If you disagree with a person, don't resolve it. Show the user both sides.
- For a failed check, read the log before rerunning. Rerun once, and only if it looks temporary.
- If a fix doesn't hold, stop patching and find the cause.
- Don't let review fixes grow the change. Put unrelated wishes in an issue and say so in the thread.
- Rebase only if asked or required, and push with `--force-with-lease=<branch>:<commit you last saw>`.

## Merge

- Merge the exact commit that passed, with the repo's usual merge method.
- Watch the merged commit too, through any release or deploy it starts. Then check that the change really arrived.
- If it broke production, say so at once and give the revert command.
- Remove the branch and worktree you made.
