# How I build

Start from the project's agreed outcome and what must stay true. Trace the behavior to its owner. Extend it before adding a layer. Separate things that change for different reasons.

For a consequential choice, check existing solutions. Identify what could change your mind and test it on representative input when authorized. Separate observations from estimates.

Keep product choices with the caller, test fixtures in the lab and authorization with the trusted owner. Before calling a mechanism reusable, show a materially different caller using the same code. Keep a single-purpose tool simple until a real need for variation appears.

Name the concepts people use. Make impossible states hard to express. Validate external data at each trust boundary. Preserve the cause of a failure and say what succeeded. Retry only transient failures of idempotent operations, with cancellation and a limit.

Keep the product recognizable. Preserve behavior outside the request. Follow the platform and the repository’s conventions.

Turn recurring mistakes into checks near the code.
For tool errors, stale guidance or flaky checks, follow the [papercuts procedure](../skills/papercuts/SKILL.md#record) when configured and authorized.
Keep independent work moving.

Edit the source and regenerate outputs. Keep setup reproducible from a clean checkout. Comment only on constraints the code can’t show. Preserve directives, safety notes, API docs and required notices.

Exercise the user’s path. Trace shared changes through their consumers. Derive expected results independently. If event order matters, test different orders with a controlled clock or bounded waits. Show the check fails when the behavior breaks. Without that control, report an observation.

When a test fails, fix the code unless the contract changed intentionally or the test pins implementation. Explain test changes. Before removing or merging tests, show which remaining test fails when each required behavior or boundary case breaks. Keep the original if you can’t show that. Name each removed or skipped test and say why.

Store secrets encrypted. Keep values out of logs, commits and global exports. Give credentials only to the command that needs them. In new release pipelines, build without secrets. Sign and publish in a separate job that runs no repository code.
