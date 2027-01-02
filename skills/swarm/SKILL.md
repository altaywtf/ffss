---
name: swarm
description: "Split big work across several agents, run attempts side by side, work through a backlog, or pause and take over work."
disable-model-invocation: true
---

# Swarm

You lead: you split the work, check it and put it together. Workers don't start workers. Keep small tasks to yourself.

| Way | Use it when |
| --- | --- |
| Split | The parts don't depend on each other |
| Race | The first answer that passes the check wins |
| Compare | You want the best of several attempts, judged without knowing whose is whose |
| Lanes | Each worker brings one useful result all the way to done |
| Search | Many cheap workers can each look somewhere different: code, docs, papers, other projects |

For several opinions on one question, use [council](../council/SKILL.md).

## Kickoff

A search needs no plan. Give each worker a different place to look, then check the best finds yourself.

For a backlog, read [backlog](references/backlog.md) first.
For big work, show the [kickoff](references/kickoff.md) before dispatch. If the user already said go, start in the same turn.

## Brief

Give each worker:

- the result people will notice, and what was already decided
- the files it owns, and what to leave alone
- the rules and skills it won't get by itself
- how to prove it on real input, and where to stop
- when to report: first usable result, blocked, done

## Run

- Each writer gets its own worktree, ports and data. One editor per shared file.
- One heavy build at a time on a shared machine.
- Check which model each worker really got.
- Read what comes back and try it yourself. "Done" from a worker isn't proof.
- Try a new approach on one lane before the others copy it.
- In a race or comparison, only you publish, and only the winner.
- Show the user something that works early.

## Pause or take over

On pause, workers stop their own processes and keep branches and notes until the user lifts the pause.
Follow [handover](references/handover.md) on pause or takeover. Verify the previous worker stopped and check delivery before retrying anything.

## Finish

Try the whole thing together. Stop your watches, and remove your temporary files and your worktrees that are clean and merged. Say what is left and who has it.
