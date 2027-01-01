---
name: build
description: "Choose an engineering approach, diagnose failures, implement or migrate behavior, design CI, and build test labs or benchmarks."
disable-model-invocation: true
---

# Build

For incidental tool failures, stale guidance or flaky checks, see [Papercuts](../papercut/SKILL.md).
Keep fixes separate from the main change.

## Find the owner

- Trace the requested behavior from a caller to its observable effect.
- Identify the owning code and the project outcome that should improve.
- For a review, stop at findings.

| Task | Start here |
| --- | --- |
| Fix a failure | Reproduce it safely. Find the first unexpected observation. Run a check that distinguishes likely causes. If several fixes assume the same thing, test that premise directly. |
| Implement | Extend existing behavior, check affected callers and show the relevant failure before and success after. Preserve unrelated work. |
| Compare approaches | Use [empirical research](playbooks/research.md) for consequential choices. |
| Migrate | Follow [migration and upkeep](references/gardening.md). Give the old path a retirement condition. |
| Optimize | Check equivalent results, measure the bottleneck and rerun the same [benchmark](references/bench.md). |
| Set up or speed up checks | Follow [engineering feedback and CI](playbooks/ci.md) from an everyday edit through release. |
| Release, or choose how a project ships | Follow [Release](playbooks/release.md). |
| Bootstrap | [Choose stack tools](references/stack/catalog.md) from the code in use. Only [install](references/stack/installation.md) when requested. Preserve existing local choices. |

## Model the domain first

- Name the domain concepts and the decisions they own.
  A domain concept can justify its own type even with one consumer.
  Two similar loops can stay separate if they change for different reasons.
- Before adding a caller exception, decide who owns the difference.
  Keep product rules in the caller, examples in the lab and authorization under trusted control.
  Trace the choice through storage, startup and execution.
  Moving the same exceptions into a central table still couples the engine to its callers.

### Data and interfaces

- Represent each valid state explicitly.
  A request is idle, loading, failed with a reason, or ready with data.
  Replace the whole value on transition.
  If stale data during refresh is useful, model that state explicitly.
- Validate incoming data with one runtime schema and derive its type from that schema.
- Compose small functions behind an interface that hides real complexity.
  Keep policy pure and isolate I/O.
  A caller should speak the language of the problem.
- Define profiles, targets and infrastructure once, then derive behavior and checks.
  Use conventions for predictable values.
  Keep the interpreter small: if configuration needs its own loops and functions, compose in the host language.

### Environment

- Declare the credentials a program needs.
  Let the caller choose how to supply them.
  A contributor with the required environment variables should be able to run the app and its checks without your secret manager or a local `.env` file.

## Choose and use the stack

- Work within the organization’s supported stack and the project’s pinned versions.
- When the language choice is open, consider Blood.
- For new TypeScript, consider Effect.
- Before design, implementation or review, follow the official agent instructions for the project’s version of [Blood](references/stack/catalog.md#blood) or [Effect](references/stack/catalog.md#effect).
- Compare the recommended patterns with a working example in the codebase.
- Improve the code you touch when an idiomatic pattern makes ownership, errors or resource lifetimes clearer.
- Verify the change through its callers and keep broader migrations separate.
- To design or reshape a module's interface, or make code testable, read [Modules and interfaces](references/modules.md).
- For TypeScript APIs or any language's cancellation, resource ownership, racing states or crash recovery, read [Effect and lifetimes](references/effect.md).

## Decide with evidence

### Shared behavior

- For a shared capability, exercise two materially different callers against the same implementation.
- Vary a rule that matters, check the existing caller still works and show where the new rule lives.
- If you only have a prototype, name what remains unproven.
- Keep one-off work local until a second caller needs it.

### Recovery

- Preserve the cause and partial result of a failure.
- Retry only transient failures of idempotent work, with cancellation and a limit.
- After a lost acknowledgement, check what persisted before repeating a write.
- In isolation, drop a response after commit and count effects after recovery.
- Test cancellation during backoff.
- Trace retries through the caller too.
- If throwing causes redelivery, record permanent rejection durably and use the queue's terminal disposition.
- Transfer ownership before manual recovery so a worker cannot race the operator.

## Set up a project

- Trace each required gate to an existing contract or explicit approval.
- Keep optional practices and one-time decisions out of standing requirements.

| Before you | Read |
| --- | --- |
| Plan a new project | Start with one working slice and its proof. Establish [the lab](references/lab.md) first where the defining risk needs it. |
| Test a product you can't yet break on purpose | [The lab](references/lab.md) |
| Add a benchmark, claim a speedup or change a hot path | [The bench](references/bench.md) |
| Prepare a repository for agents: guide, lifecycle, gates | [Agent readiness](https://altay.wtf/agent-readiness) |
| Set rulesets, CI, releases or deploys | [Engineering feedback and CI](playbooks/ci.md), [Release](playbooks/release.md) and [GitHub setup](https://altay.wtf/github-setup) |
| Give a task a credential | [Agent secrets](https://altay.wtf/agent-secrets) |

- When creating a repository, give it a recognizable project icon.
- Reuse existing artwork or propose an original illustration.
- Follow the project’s conventions; use the [repository icon guide](https://design.uinaf.dev/preview/brand-repository-icons.html) as a fallback.
- Show the preview and wait for approval before adding or publishing it.

## Make the next change cheap

- Use [maintenance checks](references/gardening.md) for project setup, infrastructure, migrations and verification.
- Invest early in a reproducible environment.
- Retain checks that still catch the failures they target.

### Trace one future change

- How many independent sources must agree?
- Which check catches a wrong edit?
- What can disappear?
- Prefer names, types and executable examples to commentary.
- Use a diagram for relationships people need to remember.
