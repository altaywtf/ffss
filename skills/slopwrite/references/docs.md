# Docs

Check every claim against its owning source. Keep what changes a reader's
decisions.

## What stays

- **Keep:** owners, non-obvious prerequisites, boundaries, repo conventions,
  verification scope, and recovery that a person must do and that needs
  explaining.
- **Cut:** generic advice, directory tours, and duplicates.
- **No mirrors:** a mirror restates what code, CI, or config already says:
  how a release, deploy, workflow, or tool works, which keys or tasks exist,
  what a job touches. Verify the source and replace duplicates with a link
  to the file and key. Retain the user promise, examples and judgment that
  readers can't recover from that source.
  Exception: README and `AGENTS.md` carry the exact install, setup, run, and
  verify commands, and executable runbooks under project skills directories
  and the manual steps in `docs/releasing.md` stay.
- **Enforceable rules:** prose in `AGENTS.md`, skills, or docs that states a
  checkable code, config, or architecture constraint belongs in a type, linter,
  schema, or test. Convert only when authorized. Demonstrate enforcement
  before cutting prose. Keep a warning when it prevents a costly mistake.
  Otherwise keep the rule and report it as a follow-up. When phasing
  in a check, list existing violations one by one and fail on new ones.
- **Diagrams over walls of text:** a doc that grows with every feature change
  is a mirror. Cut it to what changes only with the architecture: module
  boundaries, main flows, lifecycles, and state machines. Draw each as
  Mermaid (`flowchart`, `sequenceDiagram`, `stateDiagram-v2`) in place of the
  prose it covers, from the code. Name only modules,
  states, and events the code has. Screen and per-change detail stays in
  code, tests, and design boards. No exported images: they can't be diffed.
- **Automated work:** cut from agent guides and repo skills what CI/CD,
  hooks, Renovate, or bots do on their own: deploy and release steps,
  upgrade runbooks, what a hook or job runs, recovery for automated deploys.
  Keep the gates an agent runs, actions that need a user decision,
  never-rules that stop an agent breaking the automation, and steps an agent
  performs that nothing automates. Release rules follow "Releases" below.
- **Decisions:** what mistake could a competent maintainer make without this
  explanation? Preserve constraints, trade-offs, recovery knowledge and the
  reasons for enduring choices in their existing home. Link the decision
  where a future change could break it. Leave implementation history in Git.
- **Repo-owned only:** private workspaces, local helpers, accounts, hosts,
  internal URLs, and one-off observations stay out unless the owner adopts
  them. Describe what you left out by category, without the values, and note
  that promoting it needs the maintainer. Public repositories stay
  self-contained: never move their docs to a private wiki or link one,
  unless the repo states that exception.
- **After shipping:** retire obsolete instructions within scope. Check what
  still owns a contract, baseline or rationale before removing anything.
- **One mode per doc:** tutorial, how-to, reference, or explanation
  ([Diátaxis](https://diataxis.fr/)). Move reference tables out of a
  tutorial, background out of a how-to, and argument out of reference into
  the doc that owns that mode, and link it.

## Where it goes

- **`AGENTS.md`:** purpose, shared hazards, where code goes, exact lifecycle
  commands, which check proves which kind of change, and actions that need a
  user decision. Link deeper docs, saying when to open each. No mandatory
  reading lists, test-after-every-edit reminders, review checkpoints, or
  commit caps.
- **`CONTRIBUTING.md`:** what someone needs to land a change: setup, checks,
  commit and pull request rules.
- **Releases:** automate them and make reruns safe. When one fails, the error
  says what to do next. Add `docs/releasing.md` only for steps a person must
  do or recovery that needs explaining. Keep all of this out of
  `CONTRIBUTING.md` and `AGENTS.md`.
- **Hidden constraints:** if an edit can break something the file doesn't
  show, such as npm publishing tied to a file name or a job that must never
  run repository code, say so in one short comment there.
- **`CLAUDE.md`:** when the repo uses `AGENTS.md`, a regular file containing
  only `@AGENTS.md`.
- **`docs/architecture.md`,** or a README section in a small repo: one
  sentence on what the system does, then its diagrams. It changes only when
  a boundary, flow, or state changes.
- **README:** purpose, install and start, first use, links. Contributor setup
  goes in CONTRIBUTING, private reporting in SECURITY. Don't invent contacts
  or promises.
