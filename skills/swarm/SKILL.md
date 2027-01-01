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

For big work, show this first. If the user already said go, start in the same turn.

- **`## Milestone: <result>`**: numbered goals, and what must keep working.
- **`## Wave 1: <result>`**: a table with **Lane | Work | Done when**. Keep lane numbers the same to the end.
- More waves the same way. Start a lane as soon as it can start, not when the wave does.
- **`## Last wave: put together and prove`**: yours.
- **`## Rules`**: who works where, what needs a yes, and what really started.

For a backlog, read [backlog](references/backlog.md) first.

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

- On a pause, workers stop their own processes and keep their branches and notes. Look for releases or jobs that are already on their way too. It lasts until the user lifts it.
- Before taking over, make sure the old worker really stopped. An idle chat can still have something running.
- If you don't know whether a push, release or message went out, look where it would have landed. Don't send it again until you know.
- Check that the work is still needed and still fits what's on main now.
- Give the new worker the original goal, every correction since and the next step.

## Finish

Try the whole thing together. Stop your watches, and remove your temporary files and your worktrees that are clean and merged. Say what is left and who has it.
