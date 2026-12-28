<p align="center">
  <img src="assets/banner.png" width="100%" alt="" />
</p>

<h1 align="center">ffss</h1>

<p align="center">
  The flipflopslopstack. My rules and skills for coding agents.
  <br />
  <a href="rules/"><b>Rules</b></a> · <a href="#skills">Skills</a> · <a href="#install">Install</a>
</p>

## Skills

Agents pick up `slopcourier` for pull requests. Call the others by name.

| Skill | When to use it |
| --- | --- |
| [slopflow](skills/slopflow/SKILL.md) | Stress-test an idea, plan a project or split work across agents. |
| [slopbuild](skills/slopbuild/SKILL.md) | Design APIs, choose a stack or set up tests and benchmarks. |
| [slopdesign](skills/slopdesign/SKILL.md) | Design or critique a screen, flow or diagram. |
| [slopclean](skills/slopclean/SKILL.md) | Write or edit copy, docs, code, tests and agent instructions. |
| [slopaudit](skills/slopaudit/SKILL.md) | Review an artifact or find repeated mistakes in agent sessions, repositories and CI. |
| [slopverify](skills/slopverify/SKILL.md) | Verify a user journey or maintain a project’s verification guide. |
| [slopcouncil](skills/slopcouncil/SKILL.md) | Get independent opinions from several models and check their claims. |
| [slopcourier](skills/slopcourier/SKILL.md) | Open a PR, handle feedback and follow it through CI. |

## Project routing

Ask either skill to “show routing” for a directory before dispatch.
Keep [council rosters](skills/slopcouncil/references/harnesses.md#config)
and [flow workers](skills/slopflow/references/setup.md#workers) in separate
user files. Both use the same [directory lookup](skills/slopcouncil/references/scopes.md).

## Install

This includes my former `taste` skills. For a fresh install, choose your client.

**Upgrading:** check `claude plugin marketplace list` or `codex plugin marketplace list`
and the client’s plugin list. Run only matching lines below. Remove a marketplace
only if it belongs to the old plugin and nothing else uses it. Removal can erase
plugin data. For older `ffss@ffss` installs use `ffss` as the old marketplace ID.

```sh
claude plugin uninstall taste@altaywtf
claude plugin uninstall ffss@uinaf
claude plugin marketplace remove altaywtf
claude plugin marketplace remove uinaf
codex plugin remove taste@altaywtf
codex plugin remove ffss@uinaf
codex plugin marketplace remove altaywtf
codex plugin marketplace remove uinaf
```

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

**OpenCode**

With [dotfiles](https://github.com/altaywtf/dotfiles/blob/main/docs/agents.md),
run `mise run agents:sync` from the checkout. Otherwise clone this repo and
append its absolute `skills` directory to `skills` and its `rules/*.md` glob
to `instructions` in `~/.config/opencode/opencode.jsonc`. Preserve existing
entries. Run `opencode reload` and check for `slopflow` in the skill picker.

**Grok CLI**

```sh
grok plugin install altaywtf/ffss --trust
```

For my defaults, include the [rules](rules/) in your client’s instructions
if your setup doesn’t already load them.

## License

MIT; see [LICENSE](LICENSE).

Matt Pocock wrote the original [grilling skill](https://github.com/mattpocock/skills/tree/349eb107553f051004ac8fb48323ba4e0e804193/skills/productivity/grilling).
I maintain [the interview](skills/slopflow/references/grilling.md) under
[his MIT license](skills/slopflow/references/grilling.LICENSE).
