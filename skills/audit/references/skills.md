# Skill quality

Decide whether this skill helps enough to justify loading it.

- Prefer existing lint results for the revision.
- When authorized use the installed `skillcheck lint --root <dir>` on each dir holding `skills/`.
- Report missing tools and reserve installation for a separate request.

## Metadata and discovery

- Check [activation and descriptions](../../write/references/agent-files.md) against the project's policy.
- Compare the invocation settings in `SKILL.md` and `agents/openai.yaml` where both ship.
- For automatic skills, identify the exact trigger, why a user would miss it and what would go wrong.
  Trace a matching request and the nearest request to skip.
- `name` is concrete and easy to say out loud.
  `helper`, `tools`, and `utils` are discovery smells.
- For manual skills (`disable-model-invocation: true`), check that the description helps a person choose the skill.
  A one-line summary suffices.
- For automatic discovery, front-load the action or domain.
  Give each distinct branch one trigger and state the nearest overlap boundary.

## Body shape

- `SKILL.md` holds workflow, principles, boundaries, and routing.
  Lead with the task.
- Say what to do.
  Keep a prohibition only for a likely, costly mistake, beside the action that replaces it.
- Keep repository-specific judgment.
- Flag instructions that leave the model’s behavior unchanged.
- Match freedom to risk: high for contextual judgment, medium when a preferred pattern exists, low for fragile operations.
- Say what evidence to gather and what a complete result includes.
  End each step on an observable completion condition.

## Progressive disclosure

- Keep common judgment and stop conditions inline.
  Link distinct procedures in `playbooks/` and specialist knowledge in `references/` directly from `SKILL.md` where needed.
  A table can be enough for closely related paths.
- Repeated deterministic work routes to the target's existing framework, schema, task graph, or library; otherwise to a tested module in the project's primary language.
- Executable code another project maintains: link the exact public artifact and the contract it demonstrates.
- Follow cross-skill instructions from the installed layout.
  Invoke only discoverable skills.
  For manual skills, link to the needed file directly.
  Check that it ships with this plugin or a declared dependency.

## Grade

Grade each dimension strong, mixed, or weak:

| Dimension | Question |
| --- | --- |
| Discovery | Does metadata alone route a realistic request here? |
| Workflow | Does the body say how to begin, what evidence to gather, when to stop? |
| Progressive disclosure | Is detail in the right file? |
| Repo fit | Are links, commands, and conventions current? |
| Verification | Is the strongest mechanical check named, plus a real evidence loop? |
| Boundaries | Are limits and next steps stated without leaning on a skill outside the plugin and its dependencies? |

### Blockers

- The description fails to route a matching request.
- A command or path is stale.
- The workflow lacks a starting point, evidence check or completion condition.
- Instructions conflict with repository guidance.
- The workflow relies on a skill outside the plugin and its declared dependencies.

### Major issues

- A vague name or a description filled with synonyms.
- A long `SKILL.md` that obscures the task or its boundaries.
- Missing or ambiguous limits.
- Prose duplicating a deterministic tool.
- Examples too abstract to follow.

## When implementation is separately authorized

- Fix blockers first, then the highest-impact majors, each with the smallest change that improves activation, decision quality, or proof.
- When pruning, measure common-path context for representative requests.
- After edits, rerun `skillcheck lint` and the repo's gate.
- Propose behavioral checks for changed behavior and a blinded [comparison](ablation.md) for disputed rewrites.
