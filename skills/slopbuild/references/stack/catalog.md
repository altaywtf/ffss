# Stack choices, skills and lint plugins

- Match each row against repository evidence and the task.
- Read the official guidance for the stack in use before choosing an API or pattern.

## Blood

- Look for `.blood` sources, `package.blood` or `workspace.blood`.
- Run `blood --version` in the project to identify its toolchain.
- Follow the compiler’s bundled `share/skill/SKILL.md` when present.
- Otherwise read the [official Blood skill](https://github.com/anomalyco/blood/blob/HEAD/skills/blood/SKILL.md) at the matching release tag or compiler revision.
- Use `blood guide style` for idioms and `blood guide list` to find the relevant language and library guides.
- Make ownership transfers visible and express required services and failures with `needs` and `fails`.
- For example, borrow a value for a lookup and clone it when the caller needs an independent copy.
- Follow the skill’s test and build workflow alongside the repository’s checks.

## React and Web UI

| Skill | Install source | Evidence and use |
| --- | --- | --- |
| `react-ban-use-effect` | [uinaf/agent-skills](https://github.com/uinaf/agent-skills) | React code; effect implementation, refactoring, or effect policy. |
| `react-doctor` | [millionco/react-doctor](https://github.com/millionco/react-doctor) | React code; feature or bug verification and React diagnostics. |
| `shadcn` | [shadcn/ui](https://github.com/shadcn-ui/ui) | A `components.json` configuration, existing shadcn components, or an explicit shadcn setup task; component composition, registries, presets, or styling. React alone does not qualify. |
| `react-router` | `@tanstack/react-router` via [TanStack Intent](https://tanstack.com/intent) | A TanStack Router dependency; routes, params, search params, loaders, or navigation. |
| `react-start` | `@tanstack/react-start` via [TanStack Intent](https://tanstack.com/intent) | A TanStack Start dependency or configuration; server functions, server routes, middleware, SSR, or deployment. Router alone does not imply Start. |

- Match the actual TanStack package.
- Report any TanStack package missing its expected skill.

## Swift

| Skill | Install source | Evidence and use |
| --- | --- | --- |
| `swiftui-expert-skill` | [AvdLee/SwiftUI-Agent-Skill](https://github.com/AvdLee/SwiftUI-Agent-Skill) | SwiftUI imports or an explicit SwiftUI UI task; skip headless Swift and UIKit-only targets. |
| `swift-testing-expert` | [AvdLee/Swift-Testing-Agent-Skill](https://github.com/AvdLee/Swift-Testing-Agent-Skill) | Swift test targets or planned tests; Swift Testing, test architecture, or requested XCTest migration. Installation does not authorize migration. |
| `swift-concurrency` | [AvdLee/Swift-Concurrency-Agent-Skill](https://github.com/AvdLee/Swift-Concurrency-Agent-Skill) | Swift code; async/await, actors, isolation, Sendable, or concurrency migration. |
| Xcode build skills | [AvdLee/Xcode-Build-Optimization-Agent-Skill](https://github.com/AvdLee/Xcode-Build-Optimization-Agent-Skill) | Xcode projects/build workflows; build timing, diagnostics, or optimization. Use the SPM specialist alone for a matching SwiftPM task. |

`xcode-build-orchestrator` needs every specialist the source lists; specialists can be installed alone.

Benchmarks and build-setting changes stay within the original task.

## Android

| Skill | Install source | Evidence and use |
| --- | --- | --- |
| Skills picked by name | [android/skills](https://github.com/android/skills) | Android, Kotlin, or Jetpack Compose apps. Pick each skill from stack evidence: `r8-analyzer` when minify is on, `media3-cast-integration` for Cast, `leanback-to-compose-tv-migration` only for Leanback apps. |

Run one-off audits such as `play-policy-insights`, `android-intent-security`, and `android-permissions-security`; don't vendor them.

## Effect

- Match the TypeScript `effect` package in the affected workspace’s dependencies or imports.
- Follow the official `AGENTS.md` shipped with that resolved package, usually `node_modules/effect/AGENTS.md`.
- If the guide is absent or leaves a question open, consult the official documentation and source for that exact version.
- Follow its patterns for composing effects, providing services, handling typed failures and releasing resources.
- For example, use the runtime’s scoped resource management when it covers the cleanup a caller needs.
- Check [Effect and lifetimes](../effect.md) for failure and recovery cases.

When `node_modules/effect/AGENTS.md` exists, add this pointer during [installation](installation.md):

```md
- For Effect code, follow `node_modules/effect/AGENTS.md` and check uncovered APIs in `node_modules/effect/src`.
```

- Use the installed `effect` package directly, without adding a separate skill or changing versions.
- Preserve local guidance.
- Remove a redundant skill only when removal is authorized and its callers are covered.

## Lint plugins

Each plugin's README has the setup.

| Plugin | Install source | Evidence and use |
| --- | --- | --- |
| `@uinaf/oxlint-plugin-no-comments` | [uinaf/oxlint-plugin-no-comments](https://github.com/uinaf/oxlint-plugin-no-comments#install) | JS or TS linted by Oxlint or Vite+; enforces the comment rule. With another comment-marker plugin enabled, set `safetyMarkers` to match its markers. |

- Skip it where the repo's guide or skills reject comment lint.
- Try the rule before enabling it.
- If existing violations remain, report them and defer new enforcement.
- Clean up comments only within the agreed scope and preserve the [comment exceptions](../../../slopclean/references/code.md).
