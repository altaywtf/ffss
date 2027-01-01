# Verification guides

The check is a command. Add a `verify-<area>` skill only for what a command can't explain.

## New

- Start with one user flow or one promise.
- Give each run its own data, wait for the app to be ready, and clean up after. Keep proof out of Git.
- For races, test the real code with Tear (`tear skill`). For designs across systems, use everystate (its `formal-verification` skill). If a model fails, replay it on the real code before calling it a bug.
- An everystate pass counts only with the expected number of states. Checking nothing also exits `0`.
- The guide names the command, what a pass looks like, how to break it, and what it doesn't cover.
- It works without this plugin.

## Update

- Run the old check before changing anything.
- Read what changed since it last passed, and look for new promises nobody checks.
- When a check fails, try the real thing. If it works, fix the check. If it doesn't, you found a bug: keep the check as strict as it was.
- Add a case for each incident.
