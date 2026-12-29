---
name: slopverify
description: "Verify a user journey, delivery, recovery, performance or state model. Create or update a project verification guide on request."
disable-model-invocation: true
---

# Slopverify

## Define the claim

- What exactly should work, on which revision and in which environment?
- Start with the project's existing checks and `verify-<area>` procedure.
- Compare the promised behavior with what those checks actually cover.
- Keep product code and standing requirements unchanged during verification.

## Verify

- Use a safe fixture and isolated resources.
- Stop the affected check when authority, identity, isolation or a required dependency is missing.
- Never inject faults into production.
- Use only authorized accounts and environments.

| Claim | Exercise | Check independently |
| --- | --- | --- |
| User journey | Drive the real entry point to the next usable action. | Reopen the result. Compare with the original input or intended outcome. |
| Integration | Trace configuration, identity, request, response and persistence. | Inspect what crossed the boundary and count durable effects. Label fakes and untested links. |
| Delivery | Identify the exact package, revision and destination. | Read back the artifact or serving revision. For critical integrations, exercise an authorized authenticated journey there. |
| Recovery | Interrupt before and after a durable write, lose the acknowledgement, restart and retry in isolation. | Check for lost or duplicate effects and remaining work. |
| Event order | Control time, reorder competing events and replay the failing order against real code. | Check the invariant after each transition and recovery. Use [model checks](playbooks/write.md#model-kind-adds) where direct testing can't cover the design. |
| Performance | Compare equivalent results and guarantees on the [same workload](../slopbuild/references/bench.md). | Check repeatability, work actually done, noise and the smallest detectable change. |

## Test the check

- Derive the expectation from a contract, known input or independent observation.
- Use the base procedure to judge a change.
- Run a safe negative control: a broken variant must fail for the expected reason, then the restored case must pass.
- Check that the failure comes from the behavior under test.
- If the control is missing or the fixture breaks, report an observation.

## Report what can proceed

- For a go/no-go decision, answer for the requested operation first.
- Separate what can be inspected safely from what can proceed.
- Identify unresolved effects, the evidence needed to settle them and who can authorize recovery.

### Record the result

- Report the revision, environment, command or action, outcome and evidence.
- Separate local, deployed and authenticated results.
- Distinguish a demonstrated failure from a blocked, skipped or inconclusive check; name substitutions, bounds and remaining gaps.
- Stop only what you started and keep the evidence.
- Stop at findings unless fixes were requested.

## Guides

- When explicitly asked, [create](playbooks/write.md) or [update](playbooks/update.md) a procedure.
- Put setup, assertions, replay and cleanup in existing executable tasks.
- Add a skill only for judgment, environment constraints or recovery a command cannot express.
- A working command may be enough.
