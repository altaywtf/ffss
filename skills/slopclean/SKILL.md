---
name: slopclean
description: "Simplify code, dependencies, configuration or agent instructions. Retire obsolete code or consolidate tests while preserving coverage."
disable-model-invocation: true
---

# Slopclean

“What can go?” stops at findings. Edit only the diff or the named scope.
Preserve behavior and public contracts. Ask before redesigns, uncertain
removals or requirement changes.

Trace a caller and a future change. Can the existing owner absorb this
work? Keep abstractions that hide complexity or protect a boundary.

| Target | Before cutting |
| --- | --- |
| Implementation | Apply [code checks](references/code.md). Preserve failure, cancellation and release semantics. |
| Dependencies | Trace build and runtime consumers, compare upkeep, regenerate outputs and test a clean install. |
| Configuration | Derive repeated data from its owner. Keep independent policy separate. Check consumers. |
| Agent instructions | Trace the rule from its source to the tasks it affects. Check [scope](#instruction-scope) before changing it. |
| Retired paths | Check dynamic loading, external clients, saved data, platform builds, migration and rollback. |
| Tests | Apply [test integrity and pruning](references/tests.md). Without execution, consolidate setup and keep every input and assertion independently runnable. Mixed diffs need both code and test checks. |

Run repository gates. Report proof, skips, maintenance saved and uncertain
cuts kept. Flag defects separately.

## Instruction scope

For rules, skills and guides in scope, identify what each requirement
protects and who owns it. Look for one-off workarounds, examples read as
commands and checks repeated across layers. Compare a task that needs the
rule with a nearby task that doesn't. What would each be asked to do?

Keep shared guidance general. Put project checks in the owning command or
contributor guide and reporting prompts in the PR template. Link to the
owner and update stale references. Preserve permissions, safety limits,
required checks and reviews. Ask before changing guide scope or policy.

Recheck both cases through the instructions people actually load. Confirm
the relevant task still gets its check and the unrelated task can proceed.
Distinguish traced examples from executed tests.
