# Open

## Prepare the branch

1. **Gates.** Pass the repo's pre-submission checks on this revision.
   Commit only project-owned media.
   Keep other people’s avatars out of Git because pushed commits remain accessible by SHA.
2. **Branch.**
   - Use one branch per task.
   - Run `gh pr list --head <branch>` (`glab mr list --source-branch <branch>`).
   - If it shows a PR, update that one.
   - Open ready for review unless asked for a draft.

## Write the title and body

3. **Title.**
   - One user-visible outcome, 72 characters at most: what a user can do now or what stopped failing.
   - A commit subject often names the mechanism, so write the title fresh.
   - Follow explicit repository requirements, then the user's title convention.
   - Use recent merged titles only as a fallback.
4. **Body.**
   - Use a private scratch `body.md` outside the checkout.
   - On edits, read the existing body and preserve its facts, attribution and scope.
   - Use the repo's template.
   - If it has none, look for the owner's default: `gh api repos/<owner>/.github/contents/.github`, or the root or `docs/` there.
   - With neither template, omit headings and open with the outcome.
   - Include a visual when useful and up to five short bullets for relevant risks.
   - Describe the change as it stands.
   - Put a closing keyword (`fix:`, `fixes`, `closes`, `resolves`) only before an issue this change resolves; use `Related:` for other links and when live proof is still owed, because merging closes the issue.
   - With semantic-release, the `BREAKING CHANGE:` footer holds the complete caller migration list.
   - Omit file lists, test counts, command logs, review history, finding counts, fix hashes, reviewer names, and iteration narrative.
   - Add proof only where CI cannot show it.
5. **Visual aid.**
   - Screenshot or short recording for UI, Mermaid for a flow, table for numbers, before/after code for an API.
   - Capture and upload rules: [visual evidence](../references/visual-evidence.md).
   - Skip an optional aid that adds nothing.
   - Only attach with publication authority.
   - Check the configured disclosure and its placement, including on edits.

## Check and publish

6. **Bodycheck.**
   - Cuts keep every fact: the bug, its cause, and each risk.
   - Apply the [prose checks](../../write/references/prose.md) to `body.md`.
   - Set `skill_dir` to the absolute path of this skill and `scratch` to the absolute path of the private directory containing `body.md`.
   - Set `title` to the proposed title.
   - Build [bodycheck](../scripts/bodycheck/main.blood) with Blood 0.0.26 in the private scratch directory.
   - Run it from the target repo so it finds that repo's template:

     ```sh
     (cd "$skill_dir/scripts/bodycheck" && blood pkg fetch && blood build -o "$scratch/bodycheck")
     "$scratch/bodycheck" -title "$title" "$scratch/body.md"
     ```

   - Add `-require-visual` before the path if required by policy or template.
   - See `bodycheck -h` for `-before`, `-template`, and `-footer` flags.
   - Fix what it flags and rerun until it exits 0, or explain why a flag is wrong.
   - If Blood is unavailable, report `bodycheck` as unrun.
7. **Submit the checked file.**
   - On GitHub, use `gh pr create --body-file "$scratch/body.md"` or `gh pr edit --body-file "$scratch/body.md"`.
   - On GitLab, use `glab mr create --description-file "$scratch/body.md"` or `glab mr update --description-file "$scratch/body.md"`.
   - Read back the published title, body, links and disclosure.
   - Remove only your scratch file.

## What happens next

- For a metadata-only edit, report the verified change and stop.
- When opening or pushing code, report the PR URL and head commit and continue to [Babysit](babysit.md).
