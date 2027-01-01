# CI

Measure from push to the first useful failure, and from push to safe to merge. Include queues, setup and reruns. Report machine time separately.

1. Take 14 days or 100 merges, whichever is more, instead of the usual 30 days. Include requests that never merged.
2. Split the runs: main, pull request commits replaced by a newer push, and last commits, merged or not. For main, note what already passed as a pull request.
3. Check the other direction too: what did a filter skip that it should have run?
4. For each repo that ships, find when the full checks last passed, and whether the release path has run since it last changed.

Suggest the first that works:

1. A setting in the tool that starts the runs, such as `"rebaseWhen": "conflicted"` in Renovate. That one stalls automerge if branches must be up to date.
2. Cancelling replaced runs.
3. The repo's own change filter. Anything it doesn't know runs everything.
4. Skipping work on main that already passed on the same files, with [`actions/passed`](https://github.com/uinaf/.github#skip-jobs-that-already-passed). Keep jobs that save caches, release, deploy or build what those need.
5. New code.

Try a new rule on past runs first, including real failures. Say which numbers are estimates.
