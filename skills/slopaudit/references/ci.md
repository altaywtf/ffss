# CI

- Recover the project's objective.
- By default measure elapsed time from push to first actionable failure and to safe merge.
- Include queues, setup, retries, reviews and planning.
- Trace the jobs and dependencies that actually delayed the outcome.
- Report compute separately.
- Keep the audit read-only through the forge API and `git`, including workflow runs.

## Scope and window

- Review one repository per pass.
- For many repos, sweep first: per owner, list workflows and recent runs, group repos with similar shapes and prioritize the largest observed delays or risks.
- Cover the last 14 days or 100 merges, whichever window is larger.

## Lanes

1. **Inventory.**
   - Workflows, triggers, lanes, runner labels, concurrency groups, rulesets and required checks, and the dependency-bot config with every preset it extends.
   - List what only the default-branch run does: cache writes, release and delivery gates that read its result.
2. **Collect records.**
   - Include every PR with a run in the window and its changed files, regardless of merge status.
   - Record event, head, base, tree and actor for each CI run.
   - Record start, end and conclusion for each job.
3. **Bucket.** Place every heavy-runner minute in one bucket:
   - PR runs on a head a later push or rebase replaced, by actor: person, agent, dependency bot;
   - PR runs on the head that merged;
   - PR runs on the latest head of a PR that is open or closed unmerged;
   - default-branch runs, split by a tree that already passed on its PR and a tree that did not.

   Cross-cut, counted apart: runs whose changed paths no lane input covers, classified with the repo's own filter.
4. **Rank causes by impact on the chosen outcome.**
   - Name the file or setting behind each: bot rebase and grouping policy, duplicate trigger, filter gap, a file that mixes inputs of several lanes, merges before checks finish.
   - A filter gap overlaps the buckets, so rank it by the minutes that the larger fixes leave.
   - Call a replaced head a rebase only when its base moved and its change did not; otherwise report the cause as unconfirmed.
5. **Check the unsafe direction.**
   - For each path a filter excludes, confirm no lane's entry script reads it, and that a test bound to one OS still runs on that OS when edited alone.
   - The workflow file that defines a lane is an input of that lane.

**Baseline:** report elapsed distributions, separate confirmed regressions from flakes, infrastructure and pre-existing failures, and count incomplete observations.
For compute include heavy-runner minutes per merge, the share of each bucket and runs per merged PR.

## Fix ladder

Choose the smallest change that removes the cause:

1. A config option of the tool that starts the runs, such as `"rebaseWhen": "conflicted"` for Renovate.
   Check the branch rules first: where they require an up-to-date branch, automerge would then wait.
2. A forge feature the repo already uses: concurrency cancellation or job conditions that preserve required checks.
3. The repo's existing change filter.
   Run each lane unless the filter excludes every changed path.
   Fail a test if an unclassified tracked path reaches a heavy lane.
4. A skip for default-branch jobs whose tree already passed on the merged PR.
   Use [`actions/passed`](https://github.com/uinaf/.github#skip-jobs-that-already-passed) or borrow its idea.
   Keep the jobs that save caches, release, or deploy.
5. New code, last, with a test and the minutes it saves.

- A paid service or a hosted server needs a saving that dwarfs its upkeep.
- State what each fix keeps: the default-branch result, cache writes, required checks, and every gate that reads a run.

## Validate

- When authorized, replay proposed rules offline over the same PRs and runs.
- Report estimated wait and compute separately.
- Include real failures, a change that must run every lane and missing observations.
- A replay cannot establish safety on changes without independent full results.

Done when every bucket has minutes, a count, its query, and two or three example runs, and the buckets sum to the total.
