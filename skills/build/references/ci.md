# CI and releases

Ask before adding a required check or changing how a repo ships.

## When checks run

| When | What |
| --- | --- |
| Pull request | Lint, types and quick tests. Under two minutes from push to the last check, queueing included. |
| After merge | Nothing, unless a deploy, release or cache needs it. |
| Before a release or deploy | The slow checks, once, on the exact commit that ships. |
| On a schedule | Only if results can change without a commit. |

- Put quick checks in one job, side by side. Split only for another system, or when measured runs show one machine is too slow.
- The release starts the slow checks itself.
- When a pull request and a deploy run the same check, give it the same command, arguments and folder.
- After moving a check's settings, plant something the old settings rejected, warnings included. A check that got weaker stays green.
- A green PR isn't the full suite. Before shipping, test everything since the last release.
- When a deploy runs on merge, let waiting merges share the next run. Don't cancel the running one.
- When checks run only for some changes, run everything if unsure. Plant a failure and see the right job catch it.

## Make it faster

- Measure from push to answer, and find the step people wait for.
- Split slow suites by measured time, and check that every test still runs.

## Shipping

- **On demand:** packages, CLIs, apps and anything with a slow suite. Batch the changes.
- **On merge:** sites, services, infrastructure and plugins installed from main. For those plugins the merge is the release, so run the full suite on the PR.

Nothing is critical unless the owner says so in the repo's guide. Critical flows are tested on every PR. Personal projects need only the quick checks.

1. Build once. Test and ship that same build. Jobs that deploy, sign or hold secrets restore no shared cache.
2. Test it the way people get it: install the package, run the binary, upgrade the app, read the infrastructure plan.
3. Know the way back before you start. Old code must work with the new database.
4. Check the live version as a user would.
5. If publishing stops halfway, check what went out before retrying.

If main is red, whoever merged last owns it: try one focused fix, then find the change that broke it and revert that. If users are affected, restore service first.
