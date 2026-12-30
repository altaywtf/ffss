---
name: council
description: "Compare independent model reviews or research via native subagents or CLIs."
disable-model-invocation: true
---

# Council

## Decide what needs review

Ask independent reviewers the same question and verify their answers.
For routine PRs and follow-up commits, convene a council only on request or when an existing gate requires it.

| Decision | Ask every reviewer |
| --- | --- |
| Review | Trace the intended outcome and the most consequential failure through the exact artifact. |
| Challenge | Find the strongest counterexample. Distinguish demonstrated failures from plausible risks. |
| Deliberate | Recommend an option independently and say what evidence would reverse the choice. |
| Compare | Use the same inputs and criteria set before review. Hide authorship and randomize labels where practical. |

## Choose reviewers

1. Read the [saved roster and routing rules](references/harnesses.md#config) and resolve [project overrides](references/scopes.md).
2. Use the reviewers the user named, falling back to the roster for this authorized review.
3. Check the host’s live model list and subagent capabilities.
4. If the user named nobody and there is no roster, propose distinct available models with effort, provider and route.
   Ask once for a choice and offer to save it.

For “show routing”, explain the match and stop.
For a requested preview or selection, wait for the user’s pick.
Otherwise proceed as soon as the run is authorized and every seat resolves.

### Confirm each route

- Honor a required harness or try the preferred route first.
- By default, use a fresh native subagent, then a matching read-only CLI if native dispatch is unavailable.
- Verify the exact provider ID, model and effort.
- Get explicit approval for any substitution, including a listed backup.
- For invalid settings, missing tools or access problems, pause before launch and ask only for the missing decision.
- Save changes only on request.

### Handle account limits

- Use configured accounts and respect explicit caps.
- Check usage or ask about prices, allowances, budgets or reset windows only on request.
- Catalog prices alone leave a seat eligible.
- If a provider refuses a seat, report the blocker without asking for quota or changing routes.
  If the refusal comes before dispatch, hold the affected roster.
  If it comes after dispatch, continue with the remaining reviewers.

## Prepare one private brief

- Give everyone the same question, objective, constraints, exclusions and evidence.
- Include evidence against your preference and keep your conclusion private.
- Supply the plan, research topic or exact Git diff command and base.
- Validate each file, ref and diff before launch.
- Check [seat access](references/harnesses.md#native-subagents) and include the diff and source excerpts for anyone without checkout access.
- Assign complementary areas of emphasis when useful, keeping the whole question open to every reviewer.

### What to ask

- Require read-only work with no nested delegation.
- Ask for every suspected issue or tradeoff, with file and line numbers or primary sources.
- Leave severity filtering to the lead.
- For designs and code, ask first which assumptions the evidence challenges.
- For shared code, ask what another caller must edit and whether tests catch misplaced policy.
- For code and PRs, compare tests, thresholds, checks, skips and suppressions against the base.

## Run the review

- Freeze the working tree while reviewers share a checkout.
- Launch all seats in parallel with the same brief and read-only scope.
- Each provider receives the brief and files its reviewer reads under the user’s login.
- Keep each native reply in its own session and each [CLI](references/harnesses.md#detection) reply in its own scratch file.
- Verify the actual reviewer, completion status and answer for each seat.
- Record mismatches, empty replies, timeouts and auth, quota or API errors as dropouts with the exact reason.
- Continue with the remaining reviewers and confirm they left the tree untouched.

## Report a verdict

Read every answer and verify claims against the repository or primary source before endorsing them.
One verified counterexample can overturn unanimous advice.
Rank findings by demonstrated consequence, evidence, relevance, exposure and cost to address.
Label unverified risks.

Give one short report:

- **Roster:** table of harness, model, effort and status (`ok` or dropout reason).
- **Consensus:** shared findings supported by evidence.
- **Disagreements and individual findings:** attribute each to its reviewer.
- **Recommendation:** say what to accept, reject or decide next, with reasons and a way to verify the correction.

## Follow-up rounds

- Stop after one round unless the user requests another.
- Reconvene the same reviewers with changes, reasons for rejections and open questions.
- After three follow-up rounds, stop and reconsider the approach with the user.
