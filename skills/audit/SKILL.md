---
name: audit
description: "Find out how a project, its CI, releases, incidents, agents or skills are really doing, or audit a design, text or diff in depth. Use for recurring problems and when asked for an audit. Reports only. Skip fixes, pull request reviews and ordinary feedback."
---

# Audit

Change nothing. Report what you find and stop.

- Say what you looked at, from when, and what was missing. For history, use the last 30 days unless told otherwise.
- Back every claim with a file and line, a link, or a count and how you counted it.
- Check each finding against the current version, and try to prove it wrong, before you report it.
- Look for a similar case that went fine. If both had the supposed cause, it can't explain the difference alone.
- Keep what you saw, what you conclude and what you'd prefer apart.
- Keep each owner's private work in its own section. Remove secrets from quotes.

| Audit | Look at |
| --- | --- |
| A design, text or diff | Judge it by the matching skill, without its building steps: [build](../build/SKILL.md), [design](../design/SKILL.md) or [write](../write/SKILL.md). Follow one real task through it, and one failure. |
| Agents | Repeated requests, corrections, wrong turns and huge outputs. See [chats](references/chats.md). |
| Skills and rules | Lines that change nothing, repeats, contradictions, and skills that never load or load too often. See [agent files](../write/references/agent-files.md). |
| A repo | Reverts, repeated review comments, unused files, and names of things that are gone. |
| CI | What people wait for, and what runs for nothing. See [CI](references/ci.md). |
| Releases and incidents | One change from merge to users, or one incident from first sign to real recovery. Find where it got stuck. Check whether a later release already shipped it. |

## Report

Start with the answer in one or two sentences. Then list findings, worst first: what happens, who it hurts, the proof and the smallest fix.

Prefer fixes in this order: remove the cause, use a check that already exists, improve a guide, add a rule.

Say what you couldn't check.
