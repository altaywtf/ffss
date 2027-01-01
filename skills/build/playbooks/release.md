# Release

Keep existing release policy in force. Get approval before changing how a repository ships.

## How careful to be

Nothing is critical by default.
Only the owner can mark something critical, and the repository's agent guide names the exact flow, such as "checkout".
Don't add to that list or treat unlisted work as critical.

| Level | Do this |
| --- | --- |
| Personal | Quick checks, ship, fix forward |
| Normal, the default for anything with users | Pass the full suite before release, smoke test after, know the way back |
| Critical, named by the owner | Also run that flow's checks on every PR |

## When to ship

- **On demand** for packages, CLIs, apps and anything with a slow suite. Batch the changes, so the slow checks run once per release.
- **On merge** if the merge itself is the release, or for a site or service that should always match main.

For personal projects, quick checks can replace the full suite below.

| Project | Usually ships | Before release | If it goes wrong |
| --- | --- | --- | --- |
| Small package | On demand; on merge if everything runs in under two minutes | Full suite, install the packed package | Publish a fix, deprecate the bad version |
| Big package or monorepo | On demand, changes batched | Every supported version, a prerelease tried in a real project | Same, for every affected package |
| CLI | On demand | Install and run the built binary on each platform | Point installers to the last good version, then fix |
| Plugin installed from main | On merge; the merge is the release | Full suite on the PR, a clean install in the host app; if the suite is slow, install from a release instead | Revert or fix main |
| Store plugin or extension | On demand | Test the packaged build in the host app | Stop the rollout if possible, submit a fix |
| Web app or API | On merge | Full suite, staging and smoke test; old code must work with the new database | Redeploy the last good version |
| Mobile or desktop app | On demand | Full suite, signed build, upgrade from the previous version | Stop the rollout, ship a new build |
| Infrastructure | On merge | Full suite, validate and review the plan | Stop, inspect the real state, repair |

## How to release

1. Pick a commit that passed the checks for its level.
2. Build once. Test and ship that same build.
3. Know the way back before you start.
4. Release, then check the live version as a user would.
5. If publishing stops halfway, check what went out before retrying.

## When main is red

- Whoever merged last owns it.
- Try one focused fix, then revert or bisect.
- Get approval before reverting, as in [follow-through](../../pr/playbooks/follow-through.md).
- If users are affected, restore service first.
- A fix that removes, skips or loosens a test needs a second look.
