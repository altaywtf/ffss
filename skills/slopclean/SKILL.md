---
name: slopclean
description: "Simplify an implementation, dependencies or configuration, retire obsolete code, or consolidate tests with surviving proof."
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
| Retired paths | Check dynamic loading, external clients, saved data, platform builds, migration and rollback. |
| Tests | Apply [test integrity and pruning](references/tests.md). Without execution, consolidate setup and keep every input and assertion independently runnable. Mixed diffs need both code and test checks. |

Run repository gates. Report proof, skips, maintenance saved and uncertain
cuts kept. Flag defects separately.
