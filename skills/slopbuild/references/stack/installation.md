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
4. Keep guide changes within the agreed scope. Link tasks to installed
   skills without editing their bodies. Follow the project's test policy;
   module tracking can miss templates, file reads and spawned binaries.
5. Verify source records, paths and companion files. Check one matching and
   one nonmatching task per skill. For each new lint gate, start from a
   passing baseline, verify a temporary violation fails and restore the
   passing state. Report what was reused, installed, deferred or unverified.

## Example

```sh
npx skills add AvdLee/SwiftUI-Agent-Skill --list
npx skills add AvdLee/SwiftUI-Agent-Skill --skill swiftui-expert-skill --agent codex --yes
```

TanStack skills: follow Intent's
[consumer quick start](https://tanstack.com/intent/latest/docs/getting-started/quick-start-consumers)
with the repo's package manager. Install hooks only when authorized.
Intent's `intent-skills` block
in the agent guide replaces manual pointers for those skills.

- The installer places skills where each harness finds them; keep its
  managed links. No absolute links into a home directory or plugin cache.
- Keep installed files and lockfiles per repo policy. Check that references
  and companion skills came along.
- **Moving a global skill local** (when asked): remove it from the owning
  install manifest so sync doesn't bring it back, remove the global copy,
  install locally, then check both scopes.
