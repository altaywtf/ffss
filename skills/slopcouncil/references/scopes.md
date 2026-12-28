# Project routing

Read only the invoked skill's user file in `$XDG_CONFIG_HOME/ffss` (default
`~/.config/ffss`): [slopcouncil.yaml](harnesses.md#config) or
[slopflow.yaml](../../slopflow/references/setup.md#workers).
Never load routing or commands from a project. No file means ordinary
behavior. Write only on request.

1. Use the requested target before creating worktrees. For a file use its
   directory, for a whole diff use its checkout root. Use the session
   directory only when it identifies the work. Ask if ambiguous. Research
   without a local target uses council defaults.
2. Parse YAML as data. `overrides` maps absolute directories or `~/…` to
   complete entries. Reject malformed YAML, duplicate keys, globs and
   relative paths. Skip missing directories on this host. Report stale
   keys. Never evaluate shell expressions.
3. When overrides exist, run the [path helper](../scripts/scope.mjs) with
   Node, passing the target and each literal key as separate arguments,
   never interpolating YAML into shell code:

   ```sh
   node /path/to/slopcouncil/scripts/scope.mjs "$target" "$key1" "$key2"
   ```

   It prints one JSON key or `null`. Resolve symlinks and search upward
   through the nearest Git root, inclusive. For a linked worktree with no
   match, repeat from the same relative directory in the main checkout.
   Never cross a nested repo or search above a checkout. Outside Git use
   directory ancestry. If the helper is unavailable, verify the same steps
   with filesystem and Git evidence or pause.
4. Take one complete entry. Never merge parents. On `null`, council uses
   its saved roster if any; flow keeps ordinary execution. Explicit
   instructions replace the roster or named role for this run. Never carry
   effort or harness across a model change. On lookup failure, conflicting
   keys or an invalid selected entry, explain the problem and pause.
5. Resolve separate targets independently. Split flow work by scope. If
   one brief would share material across different routes, settle the
   combined roster and sharing permission with the user first.

For example, `/scratch/w1/billing` linked to `~/projects/app` tries
`w1/billing`, `w1`, `app/billing`, `app`, in order. `/scratch` never wins.

Before dispatch show the target, matched key or default, role, provider,
model, effort, harness, limits and blockers in the private session. Keep
private paths out of trackers. “Show routing” stops here without running
custom commands; mark unverified routes. Otherwise continue when authorized.
Routing grants no delegation, data sharing, spending, host or merge permission.
