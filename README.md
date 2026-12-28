<p align="center">
  <img src="assets/icon.png" width="160" alt="A skeleton in flip-flops working on a laptop">
</p>

<h1 align="center">ffss</h1>

<p align="center">
  The flipflopslopstack. My rules and skills for coding agents.
  <br>
  <a href="rules/"><b>Rules</b></a> · <a href="#skills">Skills</a> · <a href="#installation">Install</a>
</p>

I use these skills to plan work, get independent reviews from different
models and follow a change through CI. Pick the parts that work for you.

## Installation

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

## Skills

Install the plugin once. `slopcourier` and `grilling` activate by description.
Invoke the others by name.

| Category | Skills |
| --- | --- |
| Engineering | [slopclean](skills/slopclean/) |
| Thinking | [grilling](skills/grilling/), [slopcouncil](skills/slopcouncil/) |
| Execution | [slopflow](skills/slopflow/), [slopcourier](skills/slopcourier/) |
| Agent development | [slopskills](skills/slopskills/), [slopaudit](skills/slopaudit/) |
| Maintenance | [sync-howdy-skill](skills/sync-howdy-skill/), [sync-fleet-skill](skills/sync-fleet-skill/), [sync-verify-skill](skills/sync-verify-skill/) |

Edit each skill directly in [skills](skills/).

## License

MIT; see [LICENSE](LICENSE).

Matt Pocock wrote the original [grilling skill](https://github.com/mattpocock/skills/tree/349eb107553f051004ac8fb48323ba4e0e804193/skills/productivity/grilling).
We maintain [our copy](skills/grilling/) under [his MIT license](skills/grilling/LICENSE).
