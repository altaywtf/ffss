# How I build

## Start with the outcome

- Identify the agreed result and what must stay true.
- Trace the behavior to the code that owns it.
- Extend that code before adding another layer.
- Separate things that change for different reasons.
- Preserve behavior outside the request.
- Keep the product recognizable and follow platform and repository conventions.

## Make design choices with evidence

- Check existing solutions before a consequential choice.
- Name the evidence that could change your mind.
- When authorized, test the choice on representative input.
- Distinguish observations from estimates.
- Keep product decisions with the caller, fixtures in the lab and authorization with the trusted owner.
- Keep single-purpose tools simple until someone needs a variation.
- Before calling code reusable, show a materially different caller using it.

## Handle data and failures

- Name the concepts people use.
- Make impossible states hard to express.
- Validate external data at each trust boundary.
- Preserve the cause of a failure and report what succeeded.
- Retry only transient failures of idempotent operations.
- Support cancellation and limit retries.

## Make changes reproducible

- Turn recurring mistakes into checks near the code.
- For tool errors, stale guidance or flaky checks, follow [Record](https://github.com/altaywtf/ffss/blob/main/skills/papercut/SKILL.md#record) in the installed `papercut` skill when configured and authorized.
- Keep independent work moving.
- Edit the source and regenerate outputs.
- Keep setup reproducible from a clean checkout.
- Declare each tool, runtime and dependency version once, in a file its tool reads and enforces. Never repeat or assert that number in prose, skills, scripts, source or tests.
- Write helper scripts to run on later versions. If one needs a minimum, enforce it in its manifest with a clear error.
- Comment only on constraints the code can’t show.
- Preserve directives, safety notes, API docs and required notices.

## Prove the behavior

- Exercise the user’s path.
- Trace shared changes through their consumers.
- Derive expected results independently.
- When timing matters, vary the event order with a controlled clock or bounded waits.
- Show that the check fails when the behavior breaks.
- If you lack that control, report what you observed.

## Change tests carefully

- Fix the code when a test fails, unless the contract changed intentionally or the test pins an implementation detail.
- Explain changes to tests.
- Before removing or merging tests, break each required behavior and boundary case.
- Show which remaining test catches each break.
- Keep the original test where that proof is missing.
- Name every removed or skipped test and explain why.

## Protect secrets

- Store secrets encrypted.
- Keep values out of logs, commits and global exports.
- Give credentials only to the command that needs them.
- In new release pipelines, build without secrets.
- Sign and publish in a separate job that runs no repository code.
