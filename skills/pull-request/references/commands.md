# Commands

| Do | GitHub | GitLab |
| --- | --- | --- |
| Find the one for this branch | `gh pr list --head <branch>` | `glab mr list --source-branch <branch>` |
| Open | `gh pr create --title <title> --body-file <file>` | `glab mr create --title <title> --description-file <file>` |
| Edit | `gh pr edit <number> --body-file <file>` | `glab mr update <number> --description-file <file>` |
| Add a picture | `--attach <file>` on create or edit | `--attach <file>` on create or update |
| Read a failed check | `gh run view <run> --log-failed` | `glab ci trace <job>` |
| Resolve a thread | `gh api graphql` with `resolveReviewThread` | `glab mr note resolve <number> <discussion>` |
| Merge | `gh pr merge <number> --match-head-commit <sha>` | `glab mr merge <number> --sha <sha> --auto-merge=false --yes` |
