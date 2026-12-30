# Swarm board

Run `blood pkg fetch` in this directory with Blood 0.0.27 first.
The `render` command draws one HTML page with a
flow line, the nodes that need the user, and the issue graph below, grouped
by epic. decide draws the open questions as one page to answer in a reply.

    blood run -- github [-cap N] [-stall 2h] <owner/repo> <root issue> <out.html | out.json>
    blood run -- render <board.json | -> <out.html>
    blood run -- decide <board.json | -> <out.html>

github reads the root issue's sub-issues in any repository through `gh`. A
sub-issue with sub-issues of its own is an epic; the other sub-issues group
under the root. Each issue brings its "blocked by" dependencies, the
needs-user label with when it was added (an epic with that label is a node
of its own epic), the last question in its comments with the list items
after it as options ("(recommended)" marks one), and the pull requests
linked to it. A pull request whose review is requested from the signed-in
user needs them too. An epic's checklist line `#12 proven: <evidence>` sets
that issue's delivery, since the edit that wrote the stage. An epic is
active at its latest issue, pull request, or stage change. Write out.json
to get the board in the render contract.

render takes the same board from any tracker:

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

kind is issue or pr. state is running, needs-you, blocked, review, queued,
or done; queued is open work nobody has picked up yet.
A needs-you node carries need, and only it: need.kind is blocked (work is
stopped on it), approval (a merge, deploy, or destructive step waits on a
yes), or decision (a design or scope question); need.since is an RFC 3339
time. The needs-you strip ranks by that kind, then oldest first. options
answer the question, and recommend is one of them. delivery.stage is
landed, deployed, proven, or waived; an issue with a delivery is done
exactly when it is proven or waived. An epic with a node neither done nor
queued is in flight; one in flight and inactive for stall (default 2h) is stalled. cap,
stall, an epic's url and active, a node's repo, need.question and its
options, an issue's merged refs and delivery, and a pull request's issue
are optional. A blocked-by edge points from the blocker to the node it
blocks; a stacked edge from a base pull request to the one stacked on it.
Edges must not form a cycle.
