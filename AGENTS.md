# Agent Guide

`altaywtf/ffss` ships the ffss agent skills and the shared agent rules.

## Boundaries

- `rules/` holds one plain Markdown file per topic. Skills must work without the rules.

## Gates

| Change | Gate |
|---|---|
| `skills/`, `rules/`, `tools/skill-evals/`, manifests | `npm ci && npm run lint && npm run audit` in `tools/skill-evals` |
| `skills/slopcourier/scripts/bodycheck/`, `skills/slopswarm/scripts/board/` | `gofmt -l .`, `go vet ./...`, and `go test ./...` in each |
| Root docs | none |

The specimen test needs Google Chrome installed on the host.
Installing the plugin copies this whole repo, so eval scenarios, results and scorecards stay out.
The owner runs evals from a separate repo.
