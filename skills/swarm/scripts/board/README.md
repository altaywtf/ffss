# Swarm board

Run `blood pkg fetch` in this directory with Blood 0.0.27 first.
Use `render` for an HTML page with the flow line, nodes that need the user and the issue graph grouped by epic.
Use `decide` for a page of open questions the user can answer in one reply.

    blood run -- github [-cap N] [-stall 2h] <owner/repo> <root issue> <out.html | out.json>
    blood run -- render <board.json | -> <out.html>
    blood run -- decide <board.json | -> <out.html>

## Read GitHub issues

`github` reads the root issue's sub-issues across repositories through `gh`.
A sub-issue with children becomes an epic; the rest group under the root.

- Each issue includes its "blocked by" dependencies and linked pull requests.
- The board records when the `needs-user` label was added.
  A labeled epic appears as a node in its own group.
- The last question in the comments supplies the question and the following list items supply its options.
  Mark the preferred option with `(recommended)`.
- A review request for the signed-in user also requires their attention.
- `- [ ] #12 running` shows work on an open issue before it has an assignee, linked branch or PR. Blockers and requests for a decision still take priority.
- An epic's checklist line `#12 proven: <evidence>` sets that issue's delivery from the edit that recorded the stage.
- The latest issue, pull request or stage change sets the epic's activity time.

## Render a board

Write `out.json` to export the board in the format `render` accepts from any tracker:

    {
      "title": "Lanes", "cap": 3, "stall": "2h",
      "epics": [{"id": "search", "title": "Search", "url": "https://…",
                 "active": "2026-11-20T11:00:00Z"}],
      "nodes": [{
        "id": "app#12", "epic": "search", "kind": "issue", "state": "needs-you",
        "title": "Index attachments", "ref": "#12", "repo": "acme/app",
        "url": "https://…", "merged": ["#20"],
        "need": {"kind": "decision", "since": "2026-11-20T09:30:00Z",
                 "question": "On device or on the server?",
                 "options": ["On device", "On the server"], "recommend": "On device"}
      }, {
        "id": "app#11", "epic": "search", "kind": "issue", "state": "running",
        "title": "Search ranking", "ref": "#11", "url": "https://…",
        "delivery": {"stage": "landed", "since": "2026-11-20T10:00:00Z", "evidence": "#19 merged"}
      }, {
        "id": "app#30", "epic": "search", "kind": "pr", "state": "review",
        "title": "Index on device", "ref": "#30", "url": "https://…", "issue": "app#12"
      }],
      "edges": [{"kind": "blocked-by", "from": "app#11", "to": "app#12"}]
    }

### Interpret the graph

- `kind` is `issue` or `pr`.
- `state` is `running`, `needs-you`, `blocked`, `review`, `queued` or `done`.
  `queued` means nobody has picked up the open work yet.
- Only `needs-you` nodes carry `need`, which they require.
  The strip orders `need.kind` by `blocked` (work stopped), `approval` (a merge, deploy or destructive step awaits consent), then `decision` (design or scope).
  Within each kind, the oldest RFC 3339 `need.since` comes first.
  `recommend` must be one of the answer `options`.
- `delivery.stage` is `landed`, `deployed`, `proven` or `waived`.
  An issue with a delivery is done exactly when proven or waived.
- An epic is in flight if any node is neither done nor queued.
  An in-flight epic stalls after `stall` without activity (default `2h`).
- Optional fields: `cap`, `stall`, epic `url` and `active`, node `repo`, `need.question` and `need.options`, issue `merged` and `delivery`, and pull request `issue`.
- Point `blocked-by` edges from the blocker to the node it blocks.
- Point `stacked` edges from the base pull request to the one stacked on it.
- Edges must not form a cycle.
