<p align="center">
  <img src="assets/banner.png" width="100%" alt="" />
</p>

<h1 align="center">ffss</h1>

<p align="center">
  The flipflopslopstack. Eleven skills and optional rules for coding agents.
  <br />
  <a href="rules/"><b>Rules</b></a> · <a href="#skills">Skills</a> · <a href="#install">Install</a>
</p>

## Skills

Only `pr` loads automatically. Call the others by name.
The request determines where to stop. Asking for a review never authorizes a merge.

| Skill | When to use it |
| --- | --- |
| **Disciplines** | |
| [think](skills/think/SKILL.md) | Challenge an idea or plan a project. |
| [build](skills/build/SKILL.md) | [Compare approaches](skills/build/playbooks/research.md), build a feature or fix a bug. |
| [design](skills/design/SKILL.md) | Design or critique a screen, flow or diagram. |
| [write](skills/write/SKILL.md) | Write or edit copy, docs and prompts. |
| [clean](skills/clean/SKILL.md) | Simplify code, tests, configuration and agent instructions. |
| **Workflows** | |
| [audit](skills/audit/SKILL.md) | Review work or investigate recurring failures. |
| [verify](skills/verify/SKILL.md) | Check that a change works end to end. |
| [swarm](skills/swarm/SKILL.md) | Split research or implementation across agents. |
| [council](skills/council/SKILL.md) | Get independent takes on the same question or change. |
| [pr](skills/pr/SKILL.md) | Open a PR or MR, follow review rounds and CI, or merge when authorized. |
| [papercut](skills/papercut/SKILL.md) | Record tool failures, stale guides or flaky checks privately. |

For example, in OpenCode:

```text
@swarm use Opus and DeepSeek workers to fix the open regressions
```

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

Optional: load the rules in every project by adding this entry to `instructions`
in `~/.config/opencode/opencode.jsonc`. Keep any entries you already have.

```jsonc
{
  "$schema": "https://opencode.ai/config.json",
  "instructions": ["~/.config/opencode/skills/ffss/rules/*.md"]
}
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

[Grilling interview](skills/think/playbooks/grilling.md) © Matt Pocock
([MIT](skills/think/playbooks/grilling.LICENSE)).
