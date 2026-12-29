# Agent guides, rules, skills and prompts

Use this guide for new instructions and edits.
Write for the people maintaining the file and the least capable model that will load it.
Use [the documentation guide](docs.md#where-it-goes) to decide where a line belongs.

## What goes in

- Keep what the reader cannot see or would get wrong: an unwritten convention, the reason for a choice, a trap, an exact command, which check proves which change.
- Leave out what the code, config or `--help` shows, and general process such as "test your work".
- Put a limit that must hold every time in a permission, hook, linter or CI check.
  Keep one sentence in the file so the reader knows it.
- Put a rule that every task needs in the file that always loads.
  Put the rest in a skill or a linked file.
  Paste the lines a subagent needs into its brief.

## Make each instruction easy to review

- Give each short section a heading that names the task or decision.
- Put one instruction on each source line so a reviewer can accept or change it independently.
- Use bullets for independent actions.
- Number steps when their order matters.
- Keep a condition beside the action it governs.
- State the preferred action once.
  Cut a negative restatement if removing it leaves the same choices.
- Keep an explicit stop, approval requirement or costly mistake beside the safe action.

For example, “Use only `scan` for inspection. Do not use anything other than `scan` for inspection. Never run `repair` without the owner’s approval.” becomes:

> - Inspect with `scan` only.
> - Get the owner’s approval before running `repair`.

## What a rule must say

- State the action with the exact name, path or value: “Run `pnpm test:unit` for one file.”
- Name a likely wrong choice when it helps the reader avoid it.
- Use "if" for a real branch.
  Tie a link to a moment: "Before the first migration, read `docs/db.md`."
- Add the reason when it shows where the rule stops.
- Name the actions that need the user's yes, and the routine ones that do not.
- Use normal words and plain sentences.
  Leave out capitals for emphasis, "try to", "be thorough", "be concise" and terms you made up.
- Give the goal, the check that proves it and where to stop.
- Ask for failed checks, deleted tests, skipped steps and assumptions in the report, whatever its length.

## With the other files

- State each rule once.
  Search the files that load together for a rule that disagrees.
  Fix one, or say which wins.
- Put the most important lines first.
  Some tools cut long files from the end.
- Move text that only some tasks need into a linked file, one link away.

## Skills

Make a skill manual by default: it loads only when the user names it.
An automatic skill adds its description to every session, and agents load it for work that does not need it.
Make it automatic only when all three hold:

- The user will not think of naming it.
- Missing it causes a real mistake.
- Its trigger is one exact event, such as "before opening a pull request".
  "When something fails" matches ordinary work.

| | Manual | Automatic |
| --- | --- | --- |
| `SKILL.md` | `disable-model-invocation: true` | leave the field out |
| Codex, `agents/openai.yaml` | `policy.allow_implicit_invocation: false` | leave the policy out |

- **Name:** the job.
  `write-release-notes` says more than `release`.
- **Description, manual:** one line that helps a person choose it.
- **Description, automatic:** what it does, "Use when" with the exact event, then the nearest request it should skip.
  Stay under 500 characters.
- **Body:** give the skill one job and include the facts, formats, scripts and traps the model lacks.
  Put the shared limits and a map from requests to instructions on the first screen of `SKILL.md`.
  Link to ordered procedures in `playbooks/` and lookup material in `references/` when the skill needs them.
  Keep simple skills in one file.
- **From elsewhere:** an agent may be unable to load a manual skill.
  Link the file another skill needs.
  In a generated file, write "ask the user to run it".

## Prove the edit

- Before deleting a line, explain which behavior it protected and why the line is redundant or obsolete.
- Read the revision beside the source.
  Check who can act, what needs approval, what proves success and where to stop.
- Check that each path, command and link works.
- For a rule that matters, propose the same real task with and without it.
  For a skill include a matching request, a near miss and an explicit invocation.
  Only run authorized trials.
  Check what loaded and what the agent did.
  Report missing evidence separately from structural validation.
