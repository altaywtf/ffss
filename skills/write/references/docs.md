# Docs

Keep what people can't see in the code: why, limits, traps, and steps a person must do, including recovery.

- Link to the file that owns a fact instead of copying it.
- Point out rules a machine could check.
- Draw flows and states instead of describing them, as Mermaid or as plain text in a code block.
- Leave out history, directory tours and what CI or bots already do.
- Keep private hosts, accounts and links out of public repos.
- Try the commands that are safe to run.

| File | Holds |
| --- | --- |
| `README.md` | What it is, install, first use, links |
| `CONTRIBUTING.md` | How to land a change |
| `AGENTS.md` | Hazards, where code goes, exact commands, which check covers which change |
| `CLAUDE.md` | Only `@AGENTS.md`, if the repo has one |
| `docs/architecture.md` | One sentence, then diagrams |
| `docs/releasing.md` | Only release steps a person must do |

If an edit can break something the file doesn't show, say so in a comment right there.
