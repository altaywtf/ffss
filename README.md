<p align="center">
  <img src="assets/banner.png" width="100%" alt="" />
</p>

<h1 align="center">ffss</h1>

<p align="center">
  The flipflopslopstack. Eleven skills for coding agents.
  <br />
  <a href="#skills"><b>Skills</b></a> · <a href="#install">Install</a>
</p>

## Skills

`build`, `clean`, `design`, `write`, `audit`, `verify` and `pull-request` load when they fit the task. Call the others by name.

| Skill | When to use it |
| --- | --- |
| **Disciplines** | |
| [think](skills/think/SKILL.md) | Challenge an idea or plan a project. |
| [build](skills/build/SKILL.md) | Build a feature, fix a bug or compare options. |
| [design](skills/design/SKILL.md) | Design or critique a screen, flow or diagram. |
| [write](skills/write/SKILL.md) | Write or edit copy, docs and prompts. |
| [clean](skills/clean/SKILL.md) | Simplify code, tests, configuration and agent instructions. |
| **Workflows** | |
| [audit](skills/audit/SKILL.md) | Review work or investigate recurring failures. |
| [verify](skills/verify/SKILL.md) | Check that a change works end to end. |
| [swarm](skills/swarm/SKILL.md) | Split research or implementation across agents. |
| [council](skills/council/SKILL.md) | Get independent takes on the same question or change. |
| [pull-request](skills/pull-request/SKILL.md) | Open, watch and merge pull requests on GitHub or merge requests on GitLab. |
| [papercut](skills/papercut/SKILL.md) | Record tool failures, stale guides or flaky checks privately. |

In OpenCode, try `@clean simplify this diff`.

## Works well with

The skills work without these, but use them when they're installed:

- [git-ship](https://github.com/uinaf/git-ship) waits for reviews and CI, and tells the agent when something needs attention.
- [recall](https://github.com/uinaf/recall) finds earlier conversations with your coding agents.

## Install

Choose your client. Other clients that support [Agent Plugins](https://agent-plugins.org/)
can use this repository’s [plugin.json](plugin.json).

<details>
<summary>OpenCode</summary>

OpenCode [scans skill directories](https://opencode.ai/docs/skills#discovery)
including `~/.claude/skills`, but skips Claude Code’s plugin cache.

```sh
git clone https://github.com/altaywtf/ffss.git ~/.config/opencode/skills/ffss
```

</details>

<details>
<summary>Claude Code</summary>

```text
/plugin marketplace add altaywtf/ffss
/plugin install ffss@altaywtf-ffss
```

</details>

<details>
<summary>Codex CLI</summary>

```sh
codex plugin marketplace add altaywtf/ffss
codex plugin add ffss@altaywtf-ffss
```

</details>

<details>
<summary>Grok CLI</summary>

```sh
grok plugin install altaywtf/ffss --trust
```

</details>

## License

MIT; see [LICENSE](LICENSE).

[Interview](skills/think/SKILL.md#interview) based on work © Matt Pocock
([MIT](skills/think/playbooks/grilling.LICENSE)).
