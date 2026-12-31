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

## Upgrading

Replace `ship` with `pr` and `papercuts` with `papercut` in saved prompts and permissions.
For older installs, drop `slop` from each skill name, with two exceptions:
`slopbrain` becomes `think` and `slopcourier` becomes `pr`.

`swarm` no longer reads `swarm.yaml`, `slopswarm.yaml` or `slopflow.yaml`.
Before your next run, move any worker choices, concurrency limits and review
requirements you rely on into the request or your harness settings.
Council settings now use `council.yaml`; existing
[`slopcouncil.yaml` settings](skills/council/references/scopes.md) still work.

Use `@pr` in OpenCode, `/ffss:pr` in Claude Code and `$ffss:pr` in Codex.
For example, `@pr watch` is read-only. `@pr address feedback` follows fixes
through review and CI and stops when the PR is ready.
Claude Code has its own `/design` and `/verify`.
In clients that select by name alone, check the source before using `swarm`
or `council` alongside other skill packs with those names.

## Papercuts

Use `@papercut`, `/ffss:papercut` or `$ffss:papercut` to
[configure private reporting](skills/papercut/SKILL.md#configure).
Choose one private tracker for all checkouts or opt in project by project.

## Using multiple agents

Use `@swarm` in OpenCode, `/ffss:swarm` in Claude Code or
`$ffss:swarm` in Codex. You can name the models in your request:

```text
@swarm use Opus and DeepSeek workers to fix the open regressions
```

One lead session coordinates the project and tests the combined result.
Without a model request, [swarm](skills/swarm/references/setup.md#workers)
uses your harness’s default worker.
You can save a [council roster](skills/council/references/harnesses.md#config)
and [override it per project](skills/council/references/scopes.md).
Ask either skill to `show routing` to preview the selection.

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

[Grilling interview](skills/think/playbooks/grilling.md) © Matt Pocock
([MIT](skills/think/playbooks/grilling.LICENSE)).
