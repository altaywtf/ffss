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

## Install

This includes my former `taste` skills. Remove `taste@altaywtf` and
`ffss@uinaf` if installed, then choose your client.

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
