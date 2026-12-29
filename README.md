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
| [slopbuild](skills/slopbuild/SKILL.md) | Choose an approach, build a feature or fix a bug. |
| [slopdesign](skills/slopdesign/SKILL.md) | Design or critique a screen, flow or diagram. |
| [slopwrite](skills/slopwrite/SKILL.md) | Write or edit copy, docs and prompts. |
| [slopclean](skills/slopclean/SKILL.md) | Simplify code, tests, configuration and agent instructions. |
| [slopaudit](skills/slopaudit/SKILL.md) | Review work or investigate recurring failures. |
| [slopverify](skills/slopverify/SKILL.md) | Check that a change works end to end. |
| [slopswarm](skills/slopswarm/SKILL.md) | Coordinate work across agents. |
| [slopcouncil](skills/slopcouncil/SKILL.md) | Compare independent reviews from several models. |
| [slopcourier](skills/slopcourier/SKILL.md) | Handle pull requests, reviews, merges and CI. |

## Project routing

I keep one lead session per project. Each worker delivers a change I can
try. The lead tests the whole workflow and flags decisions for me.

Use `@slopswarm` in OpenCode, `/ffss:slopswarm` in Claude Code or
`$ffss:slopswarm` in Codex. Name workers in the request, for example
`@slopswarm use Opus and DeepSeek workers to fix the open regressions`.

Set [swarm workers](skills/slopswarm/references/setup.md#workers) and
[council reviewers](skills/slopcouncil/references/harnesses.md#config)
[by project](skills/slopcouncil/references/scopes.md). Ask either skill to
`show routing` to preview the selection.

## Install

**OpenCode** · Clone this repo. In `~/.config/opencode/opencode.jsonc`,
append `/absolute/path/to/ffss/skills` to `skills` and optionally
`/absolute/path/to/ffss/rules/*.md` to `instructions`. Run `opencode reload`.
With [my dotfiles](https://github.com/altaywtf/dotfiles/blob/main/docs/agents.md),
run `mise run agents:sync` from the dotfiles checkout instead.

**Claude Code**

```text
/plugin marketplace add altaywtf/ffss
/plugin install ffss@altaywtf-ffss
```

**Codex CLI**

```sh
codex plugin marketplace add altaywtf/ffss
codex plugin add ffss@altaywtf-ffss
```

**Grok CLI** · `grok plugin install altaywtf/ffss --trust`

**Upgrading?** `taste` is included. `slopbrain` and `slopswarm` replace
`slopflow`. If you saved `slopflow.yaml`, [migrate it to
`slopswarm.yaml`](skills/slopswarm/references/setup.md#upgrading).
Check installed plugins before removing an old marketplace. Removal can
erase data. Keep any marketplace still in use.

## License

MIT; see [LICENSE](LICENSE).

Matt Pocock wrote the original [grilling skill](https://github.com/mattpocock/skills/tree/349eb107553f051004ac8fb48323ba4e0e804193/skills/productivity/grilling).
I maintain [the interview](skills/slopbrain/playbooks/grilling.md) under
[his MIT license](skills/slopbrain/playbooks/grilling.LICENSE).
