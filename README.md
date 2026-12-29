<p align="center">
  <img src="assets/banner.png" width="100%" alt="" />
</p>

<h1 align="center">ffss</h1>

<p align="center">
  The flipflopslopstack. Ten skills and optional rules for coding agents.
  <br />
  <a href="rules/"><b>Rules</b></a> · <a href="#skills">Skills</a> · <a href="#install">Install</a>
</p>

## Skills

Only `slopcourier` loads automatically. Call the others by name.

| Skill | When to use it |
| --- | --- |
| [slopbrain](skills/slopbrain/SKILL.md) | Challenge an idea or plan a project. |
| [slopbuild](skills/slopbuild/SKILL.md) | [Compare approaches](skills/slopbuild/playbooks/research.md), build a feature or fix a bug. |
| [slopdesign](skills/slopdesign/SKILL.md) | Design or critique a screen, flow or diagram. |
| [slopwrite](skills/slopwrite/SKILL.md) | Write or edit copy, docs and prompts. |
| [slopclean](skills/slopclean/SKILL.md) | Simplify code, tests, configuration and agent instructions. |
| [slopaudit](skills/slopaudit/SKILL.md) | Review work or investigate recurring failures. |
| [slopverify](skills/slopverify/SKILL.md) | Check that a change works end to end. |
| [slopswarm](skills/slopswarm/SKILL.md) | Split research or implementation across agents. |
| [slopcouncil](skills/slopcouncil/SKILL.md) | Get independent takes on the same question or change. |
| [slopcourier](skills/slopcourier/SKILL.md) | Handle pull requests, reviews, merges and CI. |

## Using multiple agents

Use `@slopswarm` in OpenCode, `/ffss:slopswarm` in Claude Code or
`$ffss:slopswarm` in Codex. You can name the models in your request:

```text
@slopswarm use Opus and DeepSeek workers to fix the open regressions
```

One lead session coordinates the project and tests the combined result.
Set [slopswarm workers](skills/slopswarm/references/setup.md#workers) and
[slopcouncil reviewers](skills/slopcouncil/references/harnesses.md#config)
[per project](skills/slopcouncil/references/scopes.md). Ask either skill
to `show routing` to preview the selection.

## Install

Choose your client below. Other clients that support [Agent Plugins](https://agent-plugins.org/)
can use this repository’s [plugin.json](plugin.json).

### OpenCode

OpenCode [scans skill directories](https://opencode.ai/docs/skills#discovery)
including `~/.claude/skills`, but skips Claude Code’s plugin cache.

```sh
git clone https://github.com/altaywtf/ffss.git ~/.config/opencode/skills/ffss
```

<details>
<summary>Optional: load the rules in every project</summary>

Add this entry to `instructions` in `~/.config/opencode/opencode.jsonc`.
Keep any entries you already have.

```jsonc
{
  "$schema": "https://opencode.ai/config.json",
  "instructions": ["~/.config/opencode/skills/ffss/rules/*.md"]
}
```

</details>

### Claude Code

```text
/plugin marketplace add altaywtf/ffss
/plugin install ffss@altaywtf-ffss
```

### Codex CLI

```sh
codex plugin marketplace add altaywtf/ffss
codex plugin add ffss@altaywtf-ffss
```

### Grok CLI

```sh
grok plugin install altaywtf/ffss --trust
```

## License

MIT; see [LICENSE](LICENSE).

[Grilling interview](skills/slopbrain/playbooks/grilling.md) © Matt Pocock
([MIT](skills/slopbrain/playbooks/grilling.LICENSE)).
