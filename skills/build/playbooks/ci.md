# Engineering feedback and CI

Start with a common edit and a failure the project cannot afford to miss.
Find out how soon the author can see the failure, reproduce it and try a fix.
Keep existing requirements in force. Get approval before changing gates or release policy.

## Decide when each check matters

| When | What to prove |
| --- | --- |
| Editing | Give the author a repeatable command for the affected behavior. Reuse the build between edits. Keep a clean start working. |
| Before merge | Run required checks and the fastest checks that catch the risks of this change. Keep failures that would be unsafe to discover later here. |
| After merge | Check the integrated revision. Move slower checks here only if someone owns failed, missing and canceled runs and can recover a broken branch. |
| Before publication | Require successful evidence for the exact build being promoted. A newer green run cannot clear an older artifact. |

For example, a shared parser edit needs feedback from its callers.
A platform-specific keychain change needs proof on that platform even if every portable test passes.

### Fast and slow suites

- If the full suite takes about five minutes or less, run it on every PR. Run it on main too if commits land there without a PR, or a release reads the result.
- If it's slower and the project ships on demand, run quick and affected checks on the PR, plus any the owner marked critical. Then run the full suite on main, one run at a time.
- Let a run on main finish. Merges that land meanwhile share the next run: in GitHub Actions, use one concurrency group for main with `cancel-in-progress: false`.
- Before removing a run on main, check whether a deploy or release reads its result.
- Add a schedule only when results can change without a commit, or when shared runs still cost too much.

See [Release](release.md) for when each kind of project ships and what to do when main is red.

## Shorten the wait

- Measure a clean build and repeated edits separately. Time push to actionable failure, push to safe merge and merge to verified release.
- Include queueing, setup, review, retries and packaging. Find the step delaying the next decision. Report runner time separately.
- Remove duplicate compilation and obsolete runs first. Reuse outputs only when inputs, toolchain, platform and trust boundary match.
- Split slow suites by observed duration. Check that every case still runs and that queueing and repeated setup don't erase the gain.
- For a historical baseline or a replay, use the [CI audit](../../audit/references/ci.md).

## Prove coverage before narrowing checks

Trace inputs through shared code, fixtures, generators, scripts and workflow definitions.
When selection is uncertain, run the broader checks.
Compare proposed selections with independent full runs on the same changes before relying on them.

Try a common edit, a shared change, a platform-only change and a change the selector cannot classify.
Plant a relevant failure and check that the selected job catches it.
If a check moves later, demonstrate in isolation that failed or missing evidence blocks promotion.
Repeat the [measurements](../references/bench.md) and report any untested paths.
