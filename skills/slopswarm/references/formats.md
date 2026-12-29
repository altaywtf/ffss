# Project kickoff, board, interview and ledger

## Project kickoff

Open in bold with who leads and which workers will implement or investigate.
Give the verified model names, effort and expected concurrency. Label proposals.

### Milestone: \<outcome\>

Number the objectives. State what must keep working.

### Wave 1 — \<first usable result\>

| Lane | Assignment | Acceptance criteria |
|---|---|---|
| **01** | Link the issue and name the change. | Give an observable pass condition. |

Number lanes continuously across waves. Name shared owners and dependencies
below each table. When a delivery lifecycle matters, show it in Mermaid,
including failure paths. Give later waves their own headings and tables.
For investigations, use **Lane | Question** and state what requires approval.
Start later work as soon as its dependencies clear.

### Final wave — Integration and proof

The lead owns combined verification. Where measurements exist, use
**Measure | Baseline | Desired outcome**. Distinguish observations from targets.

### Orchestration rules

Summarize worker placement, isolation, integration order, tracker, approvals
and safety constraints in bullets. Include relevant decisions in every brief.
For planning only, recommend the first wave and state what hasn't started.
For execution, follow the kickoff with actual starts, blocked lanes and tracker
changes. Keep lane numbers stable in updates and report changes since kickoff.

## Board

Generate from the issue tree. Lanes are `working`, `waiting on the user`,
`stopped` or `stalled` (no commit, report or stage change for 2 hours).
Show a cap only if the user set one:

`WIP 8 · landed, not live: #14 40m · oldest in flight 2h · last proven 35m ago`

Link the board from the [artifact](../../slopbrain/references/artifact.md). Keep status in one place.
To export a GitHub snapshot:

```bash
go run <this skill's dir>/scripts/board/main.go github [-cap <N>] [-stall 2h] <owner/repo> <root issue> <snapshot.json>
```

For other trackers, `go doc` in `scripts/board/` prints the JSON contract.
For a standalone static snapshot, use `render <board.json> <out.html>`.
For a text board, use one row per issue (lane, issue, status, change
request, head, proof, unverified). Include heads, proof and gaps beside HTML.
For a check-in, lead with what to try and the choice it informs. Link
the board for details. A demo grants no new publication or merge authority.

## Interview

Every question has options and a recommendation. Count the open decisions; an
OK on what you propose, such as an epic map, isn't one.

- **Default:** ask only the most important one and name what comes next.
  Keep all open choices visible in the artifact.
- **Requested round:** group independent choices in the artifact. Without
  an artifact, use the board script's `decide` command for one script-free
  page. Ask for one reply.

Pass decisions to affected owners. Record only approved project decisions in
the existing plan or tracker when authorized.

## Ledger

The epic issue. Each lane keeps a `## Lane <name>` checklist, one line per
issue, updated in place, with stage (`landed`, `deployed`, `proven`, or
`waived` when nothing deploys) and evidence:

```markdown
- [x] #12 proven: smoke 4411 passes in production
- [ ] #14 landed: #20 merged, promote pending
- [ ] #31 needs-user: conflict banner or silent merge?
```
