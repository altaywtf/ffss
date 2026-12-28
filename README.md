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

Agents pick up `grilling` and `slopcourier` from your request. Call the others by name.

| Skill | When to use it |
| --- | --- |
| [grilling](skills/grilling/SKILL.md) | Stress-test an idea before committing to it. |
| [slopflow](skills/slopflow/SKILL.md) | Plan a project, prototype choices or split work across agents. |
| [slopcouncil](skills/slopcouncil/SKILL.md) | Get independent opinions from several models and check their claims. |
| [slopcourier](skills/slopcourier/SKILL.md) | Open a PR, handle feedback and follow it through CI. |
| [slopclean](skills/slopclean/SKILL.md) | Edit prose, code, tests or agent instructions. |
| [slopaudit](skills/slopaudit/SKILL.md) | Find repeated mistakes in agent sessions, repositories or CI. |
| [slopskills](skills/slopskills/SKILL.md) | Choose and install skills for a repository’s stack. |
| [sync-verify-skill](skills/sync-verify-skill/SKILL.md) | Teach an agent how to verify a change in a particular project. |
| [sync-fleet-skill](skills/sync-fleet-skill/SKILL.md) | Create or update a private machine maintenance guide. |
| [sync-howdy-skill](skills/sync-howdy-skill/SKILL.md) | Set up personal briefings from mail, calendars and project trackers. |

## Install

Choose your client. The marketplace ID is still `uinaf` for existing installs.

**Claude Code**

```text
/plugin marketplace add altaywtf/ffss
/plugin install ffss@uinaf
```

**Codex CLI**

```sh
codex plugin marketplace add altaywtf/ffss
codex plugin add ffss@uinaf
```

**Grok CLI**

```sh
grok plugin install altaywtf/ffss --trust
```

Installed as `ffss@ffss`? Follow [the steps to switch](https://github.com/altaywtf/ffss/pull/398).

## License

MIT; see [LICENSE](LICENSE).

Matt Pocock wrote the original [grilling skill](https://github.com/mattpocock/skills/tree/349eb107553f051004ac8fb48323ba4e0e804193/skills/productivity/grilling).
We maintain [our copy](skills/grilling/) under [his MIT license](skills/grilling/LICENSE).
