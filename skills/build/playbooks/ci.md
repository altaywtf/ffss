# Engineering feedback and CI

Start with a common edit and a failure the project cannot afford to miss.
Find out how soon the author can see the failure, reproduce it and try a fix.
Keep existing requirements in force. Get approval before changing gates or release policy.

## Decide when each check matters

| When | What to prove |
| --- | --- |
| Editing | Give the author a repeatable command for the affected behavior. Reuse the build between edits. Keep a clean start working. |
| Before merge | Answer in under two minutes. Run required checks, lint, types and quick tests for what changed. |
| After merge | Run nothing by default. Add a check only if someone needs its answer before the next release. |
| Before publication | Run the slow checks. Require successful evidence for the exact build being promoted. A newer green run cannot clear an older artifact. |

For example, a shared parser edit needs feedback from its callers.
A platform-specific keychain change needs proof on that platform even if every portable test passes.

### Fast and slow suites

Aim for a PR answer in under two minutes, from push to the last check, queueing included.

- Keep lint, types, quick tests and any flow the owner marked critical on the PR. Move the rest.
- Run a PR's quick checks side by side in one `verify` job. Add a job only for another operating system, or when measured runs show one machine is too slow.
- Run each slow check once, as late as is safe:
  - **Ships on demand:** just before the release, on the commit being released.
  - **Ships on merge:** before the deploy. Merges that land meanwhile share the next run: in GitHub Actions, use one concurrency group with `cancel-in-progress: false`.
  - **Ships nothing:** by hand.
- Make the release start the slow checks itself, or reuse a pass for the same commit. Never rely on someone remembering them.
- A quick PR pass never counts as the full suite. Test everything since the last release, including merges that shared a run.
- Before removing a run on main, check whether a deploy, release or cache needs it.
- Add a schedule only when results can change without a commit.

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
