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
