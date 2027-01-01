# Agents

Logs hold secrets and private messages. Read them with small scripts, open databases read-only, and quote little.

| Tool | Where its chats are |
| --- | --- |
| Claude Code | `~/.claude/projects/<folder>/<session>.jsonl`, workers under `<session>/subagents/` |
| Codex | `~/.codex/sessions/` and `archived_sessions/`, `rollout-*.jsonl` |
| OpenCode | `~/.local/share/opencode/opencode.db` |
| Grok Build | `~/.grok/sessions/<folder>/<session>/chat_history.jsonl` |
| Others | Look under `~` and `~/.local/share` before you call a tool empty |

- If `recall` is installed, use it to find chats by keyword. It returns only a few, so never count from it.
- Count only what the person typed. Leave out tool results, reminders, hooks, button clicks and tests.
- Count corrections only in main chats. Count skill use and wasted work in worker chats too.

Look for:

- What the person repeats, corrects or answers with just "yes".
- Long searches before the right file, files read again and again, and docs that were wrong.
- What loads in every chat, and what never gets used.

To learn why a worker failed, compare what it was really given with a similar one that worked.

To test if a rule or skill helps, run the same real tasks with and without it, at least three times each. Decide first what result would remove it. Let another model grade the results without knowing which is which. First give it one clearly good and one clearly bad result, to see that it can tell them apart. This costs model time, so ask first.
