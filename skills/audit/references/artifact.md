# Audit taste

- Keep the review read-only.
- Use the user's named task, artifact or diff.
- Infer the target from context when clear.
- If missing, ask for the target.
- Respect any narrower focus.

## Choose the criteria

- Read the applicable sibling files directly, relative to this file.
- Follow relevant nested links relative to the file containing each link.
- Treat build, research, capture and cleanup steps as questions about existing evidence.

- [Engineering](../../build/SKILL.md): implementation, architecture, systems, operational behavior, verification.
- [Design](../../design/SKILL.md): whether a feature earns its place, how the flow works and how it looks.
- [Writing](../../write/SKILL.md#choose-a-guide): choose the guide for the text under review.
  For instructions, check [agent files](../../write/references/agent-files.md).
  For guides and runbooks, also check [documentation](../../write/references/docs.md).
  For a skill, check [skill quality](skills.md) within the requested scope.

- If a sibling is unavailable, name the missing coverage.
- Follow one real task across the available guides.

## Review the artifact

Use the following brief.
For requested delegation, include the target, selected guidance, relevant nested references and read-only limits.

> Establish the intended outcome and local constraints.
> Inspect the artifact.
> Trace the most consequential path and one plausible failure.
> Compare the result with the selected preferences.
> Identify the smallest change that would improve the experience.
> Look for a reason the existing tradeoff might be right.
> Distinguish observed behavior, inference and personal preference.

- Use existing evidence or safe read-only checks.
- Prototypes, launches, recordings, edits, migrations, dependencies, tickets and publication need a separate request.
- Use screenshots for appearance and recordings for timing.
- Verify behavior directly or from evidence of the interaction.

## Report the result

- Lead with the finding that would most change the decision.
- For each actionable issue, link the exact location, show what happens, explain who pays and suggest a correction with a way to check it.
- Merge duplicate symptoms.
- Mention choices worth preserving when a change could lose them.
- Say what you couldn't verify.
- If nothing material surfaced, say so.
- Omit scores and finding quotas.
