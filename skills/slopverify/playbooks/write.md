# Write a verify skill

- Apply the [verification standard](../SKILL.md#verify) to the check itself.
- Start with one journey or property.
- Use the project's driver and keep the procedure runnable without this plugin.
- Put fixtures and failure injection outside the product.
- Preserve a redacted failing input; name secrets by environment variable or file only.
- Keep proof files outside Git.

## Steps

1. **Locate.**
   - Find the repository's executable check first.
   - Where a guide adds necessary judgment, use the project skills directory its agent guide names or fall back to the harness directory (`.claude/skills/` for Claude Code, `.agents/skills/` for Codex).
   - Target `<skills>/verify-<area>/`.
2. **Pick the kind.**
   - Use an app journey to establish user behavior.
   - Use generated event orders (Tear) on real code, or a formal model (TLA+ with everystate) for a design spanning systems.
   - Prefer project tools.
   - Pair the journey and model when order determines the result.
   - Map each atomic step to a real transition and name the bounds and exclusions.
3. **Read the repo.** Answer from code and docs before asking the user:
   - **App:** the main journey; local start command, ports, env, seed data, and auth; existing drivers (Playwright, simulators, CLI harnesses, HTTP).
   - **App that calls another service:** also trace identity, configuration, the external protocol, persistence and recovery, and compare each with the harness.
   - **Model:** the promise where a break harms users and tests rarely reach the case, the code keeping it, and the events that interleave.
   Ask only what the repo cannot show, one question at a time with a recommendation.

### Implement the check

4. **Make it run.**
   - When authorized and the checkout fails to start, fix setup only (env, dependencies, seed data) and report any product-code fault.
   - When it still cannot run here, mark the procedure **unverified**, leave the proven revision unset and list the missing steps.
5. **Write** the executable check first.
   For a model:
   - **Tear:** follow `tear skill`.
     Keep the test beside the project's tests.
   - **everystate:** load its `formal-verification` skill.
     Store spec files under `model/` unless the repo has a place for them.
   - **Another tool:** follow the project's setup and the tool's own guide.

### Verify and report

6. **Prove it.** Write the guide below if needed.
   Follow the command and any guide once as the next agent would.
   A draft skips this step.
   - **App:** confirm a scratch break turns the check red, revert the scratch edit, confirm green or record findings, then run cleanup and confirm evidence survives.
   - **Model (Tear):** plant a bug in scratch and confirm the test fails on the promised invariant.
     Replay its token, revert, and confirm it passes.
   - **Model (everystate):** confirm the broken config exits with its property's violation code, and the real config passes or yields findings to report.
   - **Model (another tool):** plant a bug in the code or the model, confirm the tool reports the promised property, revert, and confirm it passes.
7. **Point to it.** Only when authorized, link the procedure from existing guidance.
   Keep changes to verification separate from product fixes.
8. **Report:** path, kind, what is proven, bounds, findings, the red-first proof, and what stays unverified.
   A draft says so first, with its owed steps.

## Size

The first version proves one journey, or one promise for a model, and stops there.

- Extend the existing task.
  Keep any accompanying guide short enough to find the command and interpret a failure at a glance.
- Use the driver the repo has.
  Without one, use what the platform ships, and ask before adding a dependency.
- Keep required cases and controls.
  Name any deferred cases under **Scope**.

Later cases come from incidents and changes, in [Update](update.md) mode.

## Generated skill

- When a skill is warranted, use `SKILL.md` with frontmatter `name: verify-<area>` and a `description` naming the area, kind and changes it covers.
- Link runnable tasks.
- Explain how to select and interpret them without copying their steps.

### Both kinds

- **Run:** one command with a pinned tool version and the pass result.
- **Red:** broken variant command and the expected red result.
- **Covers:** promise and executable entry point.
  Link existing evidence for the last proven revision; retain `synced-at` for guides that use it.
- **Scope:** what a pass covers, what is substituted, and one line for each critical boundary left untested.

### App kind adds

Check the executable procedure covers all four:

- **Launch:** the repo's own start and seed commands, with data of its own.
  Pick another port only when the app reads one.
  Wait for the ready signal.
- **Drive:** the repo's driver as installed, with its real selectors, commands, and routes.
- **Evidence:** the visible result and its side effect, such as stored data, kept out of Git.
- **Cleanup:** stop what the run started; keep evidence.

Add a part below only when the repo meets its condition:

| Part | When |
| --- | --- |
| **Doctor:** one read-only check of the build under test and its seed data | a run can hit a wrong build or stale data |
| **Features:** link runnable scenarios and describe any judgment needed to choose one | several journeys require different setup |
| **Integration:** realistic responses, delays, cancellation and missing acknowledgements; durable effects and their count after a restart | the app calls another service, or an incident happened at such a boundary |
| **After deployment:** an authenticated journey on the deployed revision, with a dedicated identity, bounded cost, a fresh marker, and a stop on ambiguity; a paid action runs once | a critical integration is deployed |

### Model kind adds

- **Promise:** the property and the harm, one plain sentence each.
- **Files:**
  - For Tear, the test, the planted bug as a recorded patch, and the replay command.
  - For everystate, the spec, config, and broken config.
  - For another tool, the check, its broken variant and how to rerun a failure.
- **Results:**
  - How the tool reports a pass, each kind of violation and a broken run.
  - Red means the violation of the property under test. everystate exits `12` on a violated invariant and `13` on a violated liveness property.
  - Exit `0` is a pass only with the expected number of distinct states, so record that number: a config without `INIT` and `NEXT` checks 0 states and exits `0`.
  - Any other code is a broken run.
- **Conform** (optional): trace log location and the `everystate conform` command.
- **Bridge to code:**
  - Name the concrete test or journey for each critical transition.
  - Cover interrupted and duplicate delivery, delayed evidence and recovery when relevant.
  - Report assumptions the real runtime must satisfy.

### Ending sections (both kinds)

- **On red:** apply the base-branch check, report the finding in the code's words, and keep the check at full strength.
- **Upkeep:** when coverage drifts, explain the gap and how to reproduce it.
  Offer `slopverify` in Update mode if installed.
  Keep the verification procedure runnable without it.
