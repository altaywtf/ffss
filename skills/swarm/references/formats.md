# Board, interview, and ledger

## Board

Generate from the issue tree.
Lanes are `working`, `waiting on the user`, `stopped` or `stalled` (no commit, report or stage change for 2 hours).
Show a cap only if the user set one:

`WIP 8 · landed, not live: #14 40m · oldest in flight 2h · last proven 35m ago`

Link the board from the [artifact](../../think/references/artifact.md).
Keep status in one place.
Set `skill_dir` to the absolute path of the `swarm` skill.
To export a GitHub snapshot with Blood 0.0.27, use absolute output paths:

```bash
cd "$skill_dir/scripts/board"
blood pkg fetch
blood run -- github [-cap <N>] [-stall 2h] <owner/repo> <root issue> <snapshot.json>
```

- On Windows, Blood needs `gh.exe` on `PATH`.
  If mise provides only a `gh.cmd` shim, use `mise exec -- blood run -- github …` to expose the executable.
- For other trackers, see the [JSON contract](../scripts/board/README.md).
- For a standalone static snapshot, use `render <board.json> <out.html>`.
- For a text board, use one row per issue (lane, issue, status, change request, head, proof, unverified).
- Include heads, proof and gaps beside HTML.
- For a check-in, lead with what to try and the choice it informs.
- Link the board for details.
- Keep publication and merge decisions separate from a demo.

## Interview

- Every question has options and a recommendation.
- Count the open decisions; an OK on what you propose, such as an epic map, isn't one.

- **Default:** ask only the most important one and name what comes next.
  Keep all open choices visible in the artifact.
- **Requested round:** group independent choices in the artifact.
  Without an artifact, use the board script's `decide` command for one script-free page.
  Ask for one reply.

- Pass decisions to affected owners.
- Record only approved project decisions in the existing plan or tracker when authorized.

## Ledger

With write authority, the lead updates each `## Lane <name>` checklist in the epic as workers report progress.
Mark an issue `running` when work starts. On the same line, replace `running` with the delivery stage and evidence: `landed`, `deployed`, `proven`, or `waived` when nothing deploys.

```markdown
- [ ] #11 running
- [x] #12 proven: smoke 4411 passes in production
- [ ] #14 landed: #20 merged, promote pending
- [ ] #31 needs-user: conflict banner or silent merge?
```
