# Installation

1. Read the guide, manifests and imports for the affected package. Match
   [catalog entries](catalog.md) to the task. Report gaps; search elsewhere
   only on request.
2. Check installed names, sources, pins and local edits. Reuse matching
   skills. Respect an existing global choice unless the user wants a
   self-contained checkout. Stop on conflicts before overwriting anything.
3. List the source first. For advice, show the proposed commands and stop.
   For an authorized install, use the repo's installer and pin from its root.
   Name each skill and harness explicitly. Stay at project scope; never use
   `--global` or `--all`. Register lint plugins as dev dependencies in the
   repo's lint config.
4. Add short task-to-skill pointers to the agent guide without changing its
   scope or editing installed skill bodies. Check runner support before
   suggesting `--since-last-run`. Finish with the full suite: module tracking
   can miss templates, file reads and spawned binaries.
5. Verify source records, paths and companion files. Check one matching and
   one nonmatching task per skill. Prove the lint gate fails on a temporary
   violation and passes after removing it. Report what was reused, installed,
   tested or left unverified.

## Example

```sh
npx skills add AvdLee/SwiftUI-Agent-Skill --list
npx skills add AvdLee/SwiftUI-Agent-Skill --skill swiftui-expert-skill --agent codex --yes
```

TanStack skills: follow Intent's
[consumer quick start](https://tanstack.com/intent/latest/docs/getting-started/quick-start-consumers)
with the repo's package manager, hooks included. Intent's `intent-skills` block
in the agent guide replaces manual pointers for those skills.

- The installer places skills where each harness finds them; keep its
  managed links. No absolute links into a home directory or plugin cache.
- Keep installed files and lockfiles per repo policy. Check that references
  and companion skills came along.
- **Moving a global skill local** (when asked): remove it from the owning
  install manifest so sync doesn't bring it back, remove the global copy,
  install locally, then check both scopes.
