# Installation

## Check the project

1. Read the guide, manifests and imports for the affected package.
   Match [catalog entries](catalog.md) to the task.
   Report gaps; search elsewhere only on request.
2. Check installed names, sources, pins and local edits.
   Reuse matching skills.
   Respect an existing global choice unless the user wants a self-contained checkout.
   Stop on conflicts before overwriting anything.

## Install and verify

3. List the source first.
   For advice, show the proposed commands and stop.
   For an authorized install, use the repo's installer and pin from its root.
   Name each skill and harness explicitly.
   Stay at project scope; never use `--global` or `--all`.
   Register lint plugins as dev dependencies in the repo's lint config.
4. Keep guide changes within the agreed scope.
   Link tasks to installed skills without editing their bodies.
   Follow the project's test policy; module tracking can miss templates, file reads and spawned binaries.
5. Verify source records, paths and companion files.
   Check one matching and one nonmatching task per skill.
   For each new lint gate, start from a passing baseline, verify a temporary violation fails and restore the passing state.
   Report what was reused, installed, deferred or unverified.

## Project setup

- TanStack skills: follow Intent's [consumer quick start](https://tanstack.com/intent/latest/docs/getting-started/quick-start-consumers) with the repo's package manager.
- Install hooks only when authorized.
- Intent's `intent-skills` block in the agent guide replaces manual pointers for those skills.

- Keep installer-managed links for each harness.
- Use portable paths that work outside your home directory and plugin cache.
- Keep installed files and lockfiles per repo policy.
  Check that references and companion skills came along.

### Move a global skill into the project on request

1. Remove it from the owning install manifest so sync leaves it out.
2. Remove the global copy.
3. Install it locally and verify both scopes.
