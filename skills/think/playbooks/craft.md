# Refine a product

Start with a task someone would come back to do.
For a developer tool, use it from a caller's project.
Stay within the requested scope and [experiment limits](../SKILL.md#test-assumptions).
For a critique, stop at findings.

## Find the awkward moment

- Try the current path with realistic inputs, including what happens just after success.
- Compare it with a reference that handles the same task well.
  Identify the choice that helps and where it would get in the way here.
- Recover what the user already liked and why.
  Revisit a settled choice only when new evidence changes the trade-off.

## Make the choice tangible

- Try removing the step that causes trouble.
- If different approaches still look promising, compare them on the same task.
  Use the [simplest artifact](../references/artifact.md) that lets the user judge the difference.
- For a screen or interaction, follow the [design guide](../../design/SKILL.md).
- Recommend one approach and show what it costs.
  Wait for the user's pick before implementing a new direction.

## Try the result

When a working version is available, repeat the task through the real entry point.
Judge these separately:

| Question | Example: retrying an interrupted upload |
| --- | --- |
| Correctness: did it preserve the guarantees? | The destination contains one intact file. |
| Completeness: can the user finish the job? | The user can find the interrupted upload, resume it and open the file. |
| Craft: where does the user still have to guess or repeat work? | The command asks for the destination again even though it saved it. |

Within the approved direction, try the smallest improvement and compare it with the previous version.
If the friction remains, reconsider the approach before repeating it across the product.
If you couldn't try the result, say what remains unverified.
