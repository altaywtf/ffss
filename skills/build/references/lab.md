# Labs and benchmarks

## Lab

A lab runs the real product on one machine, breaks it and shows what happened.
Build one when the product keeps people's data or depends on services that fail. Skip it when ordinary tests cover the risk.

- One command starts it from a clean checkout, without accounts, keys or Docker.
- Run the shipped code. Replace only the network, clock, credentials and paid services, where the program starts.
- Fakes remember: after a rename, the next list shows the new name. They refuse calls the test didn't expect.
- Check each fake against the real service with a test account before saying the integration works.
- Generate failures from a seed, and replay any of them with one command.
- Work out the expected result without the product's own code.
- For each promise, plant a bug that breaks it and see the lab catch it.
- Check what the user saw, what was sent and what was saved.
- "Couldn't run" is not a pass. Give it its own exit code.
- End with what was tested, what was faked and what wasn't tested.

| Risk | Test |
| --- | --- |
| A user can't finish a task | Drive the real app |
| Failures come in an unexpected order | Random runs with kills and restarts |
| Two events race | A model of the states, replayed on real code |
| A screen breaks in a rare state | Every state on one page |
| A platform behaves differently | The packaged app on the real system |
| A model answers worse | Fixed scenarios, every try saved, rated blind |

Examples: [git-ship](https://github.com/uinaf/git-ship/tree/main/tests/lab) and [puterminator](https://github.com/altaywtf/puterminator).

## Benchmark

- Start from what people feel: first run, a run with nothing to do, restart, the largest input you support.
- Check the results are correct before comparing speed.
- Before you trust a number, find what limits it. It may measure something other than your work.
- Count work in CI: requests, bytes, writes. Fail on any change, and accept a new number with one command. Skip counts that differ between two runs of the same build.
- Measure time on a quiet, named machine. Alternate old and new, and report the median and the range.
- Compare a build with itself first. Then plant a slowdown and see it caught.
- Against an alternative, use the same input, machine and guarantees. Include the results you lose.
