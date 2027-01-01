# How I build

## Start with the outcome

- Identify the agreed result and what must stay true.
- Trace the behavior to the code that owns it.
- Extend that code before adding another layer.
- Absorb complexity yourself. Protect the time of everyone who uses, reads or maintains the result.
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
- Before adding complexity for an unlikely failure, explain its likelihood and cost and get agreement.
- Before calling code reusable, show a materially different caller using it.

## Handle data and failures

- Name the concepts people use.
- Make impossible states hard to express.
- Validate external data at each trust boundary.
- Prefer validated types over casts, ignores and non-null assertions.
- Preserve the cause of a failure and report what succeeded.
- Retry only transient failures of idempotent operations.
- Support cancellation and limit retries.

## Make changes reproducible

- Turn recurring mistakes into checks near the code.
- For tool errors, stale guidance or flaky checks, follow [Record](https://github.com/altaywtf/ffss/blob/main/skills/papercut/SKILL.md#record) in the installed `papercut` skill when configured and authorized.
- Edit the source and regenerate outputs.
- Keep setup reproducible from a clean checkout.
- Build, deploy and recover from CI on a clean clone, never from one machine or checkout.
- If something is tied to one, report it and propose the fix before working around it.
- Declare each tool, runtime and dependency version once, in a file its tool reads and enforces. Never repeat or assert that number in prose, skills, scripts, source or tests.
- Use shell for short command sequences. Put parsing, policy, retries and state in the project’s typed language.
- Write helper scripts to run on later versions. If one needs a minimum, enforce it in its manifest with a clear error.
- Comment only on constraints the code can’t show.
- Preserve directives, safety notes, API docs and required notices.
- Show only current behavior in code, tests, copy and docs. Git keeps the history.
- Keep docs to what readers must do or not break. Link the code, config or check that owns the rest.
- Keep specs, decision records and hand-written changelogs out of Git unless the repository already has them.

## Prove the behavior

- Without a repository guide, run the cheapest check that fails if the change is wrong.
- Run focused checks while working and the required ones once, when the PR is ready.
- Keep PR checks under two minutes, queueing included.
- Run slow checks once, before the release or deploy they protect.
- Don’t add a check to a PR or to main without saying what it catches there.
- Exercise the user’s path.
- Trace shared changes through their consumers.
- Derive expected results independently.
- When timing matters, vary the event order with a controlled clock or bounded waits.
- Show that the check fails when the behavior breaks.
- If you lack that control, report what you observed.
- Save a redacted reproduction of a production incident before fixing it. Add the test where it was missed.

## Change tests carefully

- Fix the code when a test fails, unless the contract changed intentionally or the test pins an implementation detail.
- Explain changes to tests.
- Before removing or merging tests, break each required behavior and boundary case.
- Show which remaining test catches each break.
- Keep the original test where that proof is missing.
- Name every removed or skipped test and explain why.

## Protect secrets

- Store secrets encrypted. Only the key that unlocks them may sit in a plain file, readable by its owner alone.
- Keep values out of logs, commits and global exports.
- Give credentials only to the command that needs them.
- In new release pipelines, build without secrets.
- Sign and publish in a separate job that runs no repository code.
