---
name: slopclean
description: "Draft or edit messages, copy, docs and agent instructions. Clean code and prune redundant tests."
disable-model-invocation: true
---

# Slopclean

For a new draft or a rewrite, start with [writing](references/writing.md).
Identify who will read it and what they need to do. Return a draft unless
the user requested an edit. Writing never authorizes sending.

For requested edits, clean the artifact in place. Prose and code take one pass; a suite prune
follows [its steps](references/tests.md#pruning-a-suite). Keep meaning, facts, behavior, and
public API; house style wins.

Read the matching reference (source-and-test diffs need both):
[prose](references/prose.md), [code](references/code.md),
[tests](references/tests.md), [docs](references/docs.md),
[agent files](references/agent-files.md): guides, rules, skills and prompts, new
ones too. An agent guide needs docs and agent files.

Every contract keeps at least one automated proof the gate runs, which fails
when the contract breaks: a test at its strongest boundary, or a type,
schema, or lint check. Run the repository's gate after code or test edits.
Report real defects and contract changes separately.
