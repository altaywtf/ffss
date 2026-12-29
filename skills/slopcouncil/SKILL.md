---
name: slopcouncil
description: "Compare independent model reviews or research via native subagents or CLIs."
disable-model-invocation: true
---

# Slopcouncil

Convene independent models on one topic, verify
their claims against real evidence, and synthesize consensus and dissent.

Keep each invocation scoped to its question. A saved roster selects seats
for an authorized review. It creates no recurring obligation. Routine PRs
and follow-up commits need a council only when requested or required by
an existing gate.

| Decision | Ask every reviewer |
| --- | --- |
| Review | Trace the intended outcome and the most consequential failure through the exact artifact. |
| Challenge | Find the strongest counterexample. Distinguish demonstrated failures from plausible risks. |
| Deliberate | Recommend an option independently and say what evidence would reverse the choice. |
| Compare | Use the same inputs and criteria set before review. Hide authorship and randomize labels where practical. |

## Steps

1. **Resolve the roster.**
   Read the [saved roster and routing rules](references/harnesses.md#config).
   Resolve [project overrides](references/scopes.md) before choosing seats.
   For “show routing”, explain the match and stop before dispatch.
   Check the host's live model list and subagent capabilities first. For each
   seat, honor a required harness or try its preferred route first. By default,
   use a fresh native subagent with the exact model and effort, then a
   matching read-only CLI if native dispatch is unavailable. Verify
   provider IDs and variants; never silently substitute a model or effort.
   - Use the seats the user named, otherwise use the saved roster. When all
     seats resolve and the run is authorized, proceed without reconfirming.
     If the user asked to choose or preview seats first, stop for their pick.
   - With no roster or named seats, propose distinct available models. Show
     each model, effort, provider and route. Ask once and offer to save the pick.
   - Use configured accounts without checking remaining usage or asking
     about prices, allowances, budgets or reset windows unless requested.
     Catalog prices alone never block a seat. Honor explicit caps. If a
     provider has already refused a seat, report the blocker without asking
     for quota or substituting a route. Before dispatch hold the affected
     roster; after dispatch continue with surviving seats.
   - For an invalid roster, missing tool or access problem, pause before
     launch and ask only for the missing decision. Save changes only on request.
2. **Frame a neutral brief.**
   Validate every referenced file, git ref, or diff before spawning so bad
   targets fail up front. Include evidence against your own preference.
   Give everyone the same full question and evidence. Add complementary
   areas of emphasis only when useful; every reviewer may challenge any
   part. Write one shared private scratch brief containing:
   - The question, plan, research topic, or exact git diff command and base.
   - For any seat without checkout access, include the relevant
     diff and source excerpts in the brief. Check [seat access](references/harnesses.md#native-subagents)
     before launch. A command alone gives these seats nothing to inspect.
   - Objective, constraints, and non-goals, stated neutrally without your own
     conclusion or preferred answer.
   - For design and code reviews, first ask which assumptions the evidence
     challenges. For shared code, ask what a different caller would have
     to edit and whether the tests would catch misplaced policy.
   - Seat rules: read-only, edit no files, spawn no nested subagents, cite
     concrete file/line or primary-source evidence, and report every suspected
     issue or tradeoff regardless of severity (leave filtering to the host).
     For code or PR reviews, ask seats to compare changed verification
     (tests, thresholds, checks, skips, suppressions) against the base.

   Freeze the working tree while seats inspect the same checkout.
3. **Convene in parallel.**
   Launch all seats concurrently with the same brief and read-only scope.
   Keep each native reply in its own session and each [CLI](references/harnesses.md#detection)
   response in its own scratch file. Each provider receives the brief and
   any files its seat reads under the user's login.

   Check the actual seat, completion status and answer. A successful spawn
   or zero exit code alone proves nothing. Record mismatches, empty replies,
   timeouts and auth, quota or API errors as dropouts with the exact reason.
   Continue with the surviving seats. Using a backup requires explicit
   authorization for that substitution, even if the roster lists one.
4. **Verify and synthesize.**
   Read every surviving response and verify concrete repo or source claims
   against the real tree before endorsing them. Present one compact report
   without raw dumps. Rank by demonstrated consequence, evidence, relevance,
   exposure and cost to address. One verified counterexample can overturn
   unanimous advice. Keep unverified risks labeled. Never chase a score.
   - **Roster:** table of seat (harness, model, effort) and status (`ok` or
     dropout reason).
   - **Consensus:** points multiple seats agree on, backed by verified
     evidence.
   - **Disagreements & unique catches:** attributed per seat so genuine
     dissent stays visible.
   - **Host take:** what you recommend accepting, rejecting (with evidence),
     or deciding next.
5. **Follow-up rounds (only when asked).**
   Default to one round. End with a verdict and how to verify a correction.
   A finding or dropout creates no requirement to reconvene. When asked to
   reconvene, rerun the same seats with a short ledger of changes, rejections
   with evidence, and open questions. Cap follow-up rounds at 3; after the
   third, stop and reconsider the approach with the user.

## Done

Every chosen seat completed or is reported as a dropout, every endorsed claim
is verified against evidence, the working tree is untouched by council seats,
and consensus, attributed disagreements, and the host recommendation are
reported.
