---
name: slopclean
description: "Simplify code, dependencies, configuration or agent instructions. Retire obsolete code or consolidate tests while preserving coverage."
disable-model-invocation: true
---

# Slopclean

## Set the scope

- “What can go?” stops at findings.
- Edit only the diff or the named scope.
- Preserve behavior and public contracts.
- Ask before redesigns, uncertain removals or requirement changes.

- Trace one caller and one likely future change.
- Check whether the existing owner can handle both.
- Keep abstractions that hide complexity or protect a boundary.

## Choose the checks

| Target | Before cutting |
| --- | --- |
| Implementation | Apply [code checks](references/code.md). Preserve failure, cancellation and release semantics. |
| Dependencies | Trace build and runtime consumers, compare upkeep, regenerate outputs and test a clean install. |
| Configuration | Derive repeated data from its owner. Keep independent policy separate. Check consumers. |
| Agent instructions | Trace the rule from its source to the tasks it affects. Check [scope](#instruction-scope) before changing it. |
| Retired paths | Check dynamic loading, external clients, saved data, platform builds, migration and rollback. |
| Tests | Apply [test integrity and pruning](references/tests.md). Without execution, consolidate setup and keep every input and assertion independently runnable. Mixed diffs need both code and test checks. |

## Verify the result

- Run repository gates.
- State what you verified, what you skipped and which maintenance work disappeared.
- Identify anything you kept because removal was uncertain.
- Flag defects separately.

## Instruction scope

- For rules, skills and guides in scope, identify what each requirement protects and who owns it.
- Look for one-off workarounds, examples read as commands and checks repeated across layers.
- Compare two similar tasks, one inside the rule’s scope and one outside it.

### Put each instruction with its owner

- Keep shared guidance general.
- Put project checks in the owning command or contributor guide and reporting prompts in the PR template.
- Link to the owner and update stale references.
- Preserve permissions, safety limits, required checks and reviews.
- Ask before changing guide scope or policy.

### Check both tasks

- Recheck both cases using the instructions people actually load.
- Confirm the relevant task still gets its check and the unrelated task can proceed.
- Distinguish traced examples from executed tests.
