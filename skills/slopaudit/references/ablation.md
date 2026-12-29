# Instruction ablation

Use after static triage and log checks leave a disputed or heavy set of
instructions, repo docs or skills. During an audit, inspect existing evidence
or propose a design. Running it requires separate authorization for the cases,
models and trial counts. Preserve frozen inputs, pins, results and grades.

## Pre-register

1. Pick 1–2 representative real tasks from the target repository, each with
   automated probe tests and an objective rubric.
2. Pre-register the prune rule before the first run (for example: drop the
   larger text set unless its median beats the smaller set by at least 2
   points).
3. Count runs (`tasks × conditions × replicates`, plus judge runs).
   Run replicates against clean commits in isolated worktrees or
   containers, leaving the working tree untouched.

## Conditions

Prepare clean commits that differ only in the text under test:

- **A (full):** current root instructions, repo docs, and skills.
- **B (domain-only):** repo domain rules and judgment calls only.
- **C (minimal):** minimal root instructions with zero skills or extra docs.

Run at least 3 fresh isolated replicates per condition. Use two conditions
(current versus candidate) when comparing a single disputed skill or rewrite.

## Audit transcripts

- Record which docs, rules, and skills each run opened versus what stayed
  unread on disk or sat in the system prompt.
- Flag context leaks such as hidden instructions, cached artifacts, or git
  metadata that reveal the condition.

## Blind grade

- Strip branch names, commit SHAs, notes, and condition labels; grade diffs and
  built artifacts only.
- Run the automated probe tests first, then have one separate judge model grade
  all outputs in one pass under anonymous labels against the rubric.

## Decide

- Report the scorecard (medians and spread per condition), docs or skills never
  opened, and where extra text helped or hurt.
- Report inconclusive outcomes, grading defects and missing evidence.
  Recommend cuts only under the agreed decision rule. Suggest where to
  encode recurring failures. Stop before edits.
