# The bench

- Measure the product that [the lab](lab.md) runs, or the real hot path in a smaller project.
- Establish a baseline before changing behavior that carries a performance objective.

- Choose measures that would change a decision: work counts, speed, scale, long runs or model quality.
- Use separate baselines where they answer different questions.

## Choose the work

- Start from what a user feels: a first run, a run with nothing to do, a restart, an idle hour, the largest input we claim to support.
  Fix the size and seed of each workload.
- Split a workload into steps and charge work to each one, so a regression names the step that caused it.
- Verify correctness before comparing speed.

## Choosing gates

- These are possible designs.
- Add a standing gate only with explicit approval.

| | Work | Speed |
| --- | --- | --- |
| Measures | requests, bytes, disk syncs, file opens, database writes, allocations | time, CPU, peak memory |
| Compares with | a budget saved in the repository | another revision, built with the same toolchain |
| Fails when | a count differs, up or down | the new build loses most paired rounds **and** the median is worse by a set margin |
| Runs | in CI, on every change | on a quiet machine, before a risky change merges |

- Tighten the budget after a saving so the next regression is visible.
- One explicit command accepts a new budget.
  Run it in the change that causes the cost and give the reason.
- If a count differs between two runs of one build, find the race or drop the count.
  A wider margin only hides it.
- Alternate the two builds and swap which goes first.
  Report the median, the range and the rounds lost.
- A target in milliseconds or frames needs a named machine.
  On a shared CI runner it measures the runner.

For example, a sync benchmark can cap requests per file and time the same workload on both revisions.

## Trust it

- Compare a build with itself.
  It must pass.
- Plant one extra request, disk sync and allocation per item, then a slowdown and a leak.
  Each must fail the gate that owns it.
- Write down the smallest slowdown the bench can see and what it never measures.

## Compare with an alternative

- Use the same input, machine and guarantees.
- For example, require the same disk sync on both sides of a durability comparison.
- Publish the command and versions so anyone can rerun it, and include the results we lose.
