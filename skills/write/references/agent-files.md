# Agent files

- Keep a line only if an agent would do something different without it.
- One instruction per line, with the exact command, path or name.
- Say what to do. Say what not to do only when agents really get it wrong.
- If a limit must never be broken, enforce it with a permission, hook or check too. Before you cut a rule because a check covers it, see that check fail.
- Rules every task needs go in the file that always loads. The rest goes in a skill or a linked file.
- Say when to open a link: "Before a migration, read `docs/db.md`."
- Look for other loaded files that say the same thing or disagree.
- List approvals and safety limits that could go. Don't cut them yourself.

## Skills

- One job per skill, in one file unless parts are rarely needed.
- Let agents load it themselves if it helps with everyday work. Keep it manual if it starts many agents, costs a lot or changes how the chat works.
- The description decides when it loads: what it does, "Use when", then what to skip. Keep it short, because it is in every chat.
- Manual needs `disable-model-invocation: true` in `SKILL.md` and `policy.allow_implicit_invocation: false` in `agents/openai.yaml`.
- An agent may not be able to load a manual skill. Link the file instead.

Try it in a fresh chat: once where it should load, once where it shouldn't. See what the agent does differently.
