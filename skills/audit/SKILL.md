---
name: audit
description: "Review an artifact or investigate agent behavior, skills, repositories, CI, delivery and operations. Stop at findings."
disable-model-invocation: true
---

# Audit

For recurring friction, [review papercuts](../../playbooks/papercuts.md#review).
Stay read-only during the audit.

For a specific design, text, task or diff, follow [artifact review](references/artifact.md)
and stop. Use the wider audit below only when requested.

For a wider investigation, name the outcome, suspected cause and evidence
that could disprove it. Keep investigated systems unchanged. Replay or
reproduce only within existing authorization, safely isolated and when it
could settle a finding. A review alone stays observational. An audit grants
no permission to dispatch workflows, run model trials or change production.

## Start

1. **Pick areas.** An ask that names an area or a lane runs only that.
   Otherwise ask which areas to audit, with the harness's question tool when
   it has one:

   | Area | Answers | Reference |
   |---|---|---|
   | **Agents** | Where agents struggle and why | [Agent behavior](references/agent-behavior.md) |
   | **Skills** | Discovery, boundaries, evidence and context cost | [Quality](references/skills.md); [ablation](references/ablation.md) only if requested |
   | **Repos** | What shipped, what reviewers keep catching, and what a repo still carries | [repos.md](references/repos.md) |
   | **CI** | What delays actionable feedback and safe merge, and what consumes runners | [CI](references/ci.md) |
   | **Delivery and operations** | Which changes or incidents stalled and who still owns them | [Trace outcomes](playbooks/outcomes.md) |

2. **Set scope.** Use the named owners, repositories, hosts and period
   (default 30 days unless the area says otherwise). Keep data within its
   approved context. Ask only for consequential gaps.
3. **Collect evidence.** Open only relevant material. State the population,
   sampling method, baseline, exclusions and missing records. Compare similar
   workloads. Check selection bias, confounders and alternative explanations.
   Delegate only when authorized. Keep scratch outside repositories.

Done when every claim cites a file and line, a count with its query, or a
link.

## Validate

Check each finding against the current source yourself. Drop or narrow what
doesn't hold. Separate observations, inference and preference. State how to
check an intervention against the same outcome. If nothing material surfaced,
say so.

## Report

Lead with a one- or two-sentence diagnosis, then ranked findings: evidence,
smallest fix, owner. Keep each owner's private repos in that owner's section.
If a decision is needed and the user wants one, name it. For findings only,
stop with the evidence and recommendation.

**Owner ladder.** Each rule or lesson gets one owner, the strongest that fits:

1. Remove the opportunity or express the constraint in the interface.
2. Use an existing check, tool or diagnostic that catches the actual mistake.
3. Improve project guidance or the relevant specialist skill.
4. Consider a global principle only for durable, cross-project judgment.

Prefer deleting instructions and wiring existing checks over adding new ones.

Delete raw log excerpts from scratch. Save a report or file follow-ups only
when the user explicitly requests it.

Stop at findings. Agreement with a finding grants no permission to edit.
Only an explicit implementation request starts a separate change under
the owning repo's gates. Prove a new check fails on a real past mistake.
