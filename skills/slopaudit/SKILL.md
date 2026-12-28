---
name: slopaudit
description: "Review an artifact or diff, or audit agent friction, repository maintenance and CI waste. Read-only."
disable-model-invocation: true
---

# Slopaudit

For a specific design, text, task or diff, follow [artifact review](references/artifact.md)
and stop. Use the wider audit below only when requested.

Find what to prune, fix, or add so the user can tell agents less and trust
them more. The audit changes nothing in what it reads and ends in a
discussion.

## Start

1. **Pick areas.** An ask that names an area or a lane runs only that.
   Otherwise ask which areas to audit, with the harness's question tool when
   it has one:

   | Area | Answers | Reference |
   |---|---|---|
   | **Agents** | Where agents struggle and which rules, skills, and tools to prune | [agents.md](references/agents.md) |
   | **Repos** | What shipped, what reviewers keep catching, and what a repo still carries | [repos.md](references/repos.md) |
   | **CI** | Where runner minutes went and which runs a change could not affect | [ci.md](references/ci.md) |

2. **Set scope.** Ask only what the ask left open: machines and harnesses,
   owners and repos, the window (default: the last 30 days), and contexts to
   keep out (employer or client work).
3. **Run the picked areas.** Read each picked area's reference and no other.
   Run independent lanes in parallel, or in turn when the harness has no
   subagents. Each lane writes a report with evidence to a scratch directory
   outside every repo and returns a short summary.

Done when every claim cites a file and line, a count with its query, or a
link.

## Validate

Check each finding against the current source yourself. Drop or narrow what
doesn't hold, and drop what the user set on purpose.

## Report

Lead with a one- or two-sentence diagnosis, then ranked findings: evidence,
smallest fix, owner. Keep each owner's private repos in that owner's section.
End with the user's decisions as a short numbered list.

**Owner ladder.** Each rule or lesson gets one owner, the strongest that fits:

1. Remove the wrong way to do it.
2. A check that fails on that exact mistake (type, lint rule, schema, test,
   local gate, then CI or a hook), with an error naming the right way.
3. The skill or playbook for that kind of work.
4. A global rule.

Prefer deleting instructions and wiring existing checks over adding new ones.

Delete raw log excerpts from scratch. Save a report or file follow-ups only
when the user explicitly requests it.

Stop at findings. Agreement with a finding grants no permission to edit.
Only an explicit implementation request starts a separate change under
the owning repo's gates. Prove a new check fails on a real past mistake.
