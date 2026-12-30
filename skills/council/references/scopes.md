# Project routing

- Read only the invoked skill's user file in `$XDG_CONFIG_HOME/ffss` (default `~/.config/ffss`): [council.yaml](harnesses.md#config) or [swarm.yaml](../../swarm/references/setup.md#workers) for workers.
- If absent, use the corresponding `slopcouncil.yaml` or `slopswarm.yaml` in that directory.
- Never combine files.
- Follow the [worker upgrade steps](../../swarm/references/setup.md#upgrading) for older routing.
- Never load routing or commands from a project.
- Use the skill’s defaults when the file is missing.
- Write only on request.

## Resolve the project

1. Use the requested target before creating worktrees.
   For a file use its directory, for a whole diff use its checkout root.
   Use the session directory only when it identifies the work.
   Ask if ambiguous.
   Research without a local target uses the invoked skill's defaults.
2. Parse YAML as data.
   `overrides` maps absolute directories or `~/…` to complete entries.
   Reject malformed YAML, duplicate keys, globs and relative paths.
   Skip missing directories on this host.
   Report stale keys.
   Never evaluate shell expressions.
3. When overrides exist, run the [path helper](../scripts/scope.blood) with Blood 0.0.26.
   Pass the absolute target and each literal key as separate arguments.
   Never interpolate YAML into shell code.

   ```sh
   (cd /path/to/council/scripts && blood run -- "$target" "$key1" "$key2")
   ```

   It prints one JSON key or `null`.
   Resolve symlinks and search upward through the nearest Git root, inclusive.
   For a linked worktree with no match, repeat from the same relative directory in the main checkout.
   Never cross a nested repo or search above a checkout.
   Outside Git use directory ancestry.
   If the helper is unavailable, verify the same steps with filesystem and Git evidence or pause.

### Apply one complete entry

4. Use the winning entry as a whole.
   On `null`, council uses its saved roster if any; swarm uses the harness's default worker.
   Explicit instructions replace the roster or named role for this run.
   Never carry effort or harness across a model change.
   On lookup failure, conflicting keys or an invalid selected entry, explain the problem and pause.
5. Resolve separate targets independently.
   Split swarm work by scope.
   If one brief would share material across different routes, settle the combined roster and sharing permission with the user first.

## Check the result

- For example, `/scratch/w1/billing` linked to `~/projects/app` tries `w1/billing`, `w1`, `app/billing`, `app`, in order.
- The search stops at the checkout root, before `/scratch`.

- For “show routing”, show the target, matched key or default, role, provider, model, effort, harness and blockers in the private session.
- Mark unverified routes and stop without running custom commands.
- For authorized execution dispatch directly.
- Keep private paths out of trackers.
- Check authority separately for delegation, data sharing, purchases, host selection and merges.
