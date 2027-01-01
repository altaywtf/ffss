---
name: council
description: "Ask several different models the same question, check their answers and get one recommendation."
disable-model-invocation: true
---

# Council

## Who

Use the models the user names, or else the `roster` in `~/.config/ffss/council.yaml`, with the model and effort it says. If there is neither, suggest some and ask once.
Don't swap a model without asking. If one can't run, go on with the others and say so.

Start each as a fresh subagent, and check which model it really got.

## Ask

- Everyone gets the same brief: the question, the goal, the limits and the evidence, including what speaks against your favorite.
- Don't tell them what you think or what others said.
- Paste the diff and files for anyone who can't open them.
- They only read, and start no other agents.
- Ask for every problem they suspect, with the file and line or a source.
- For a design, ask first which assumptions the evidence speaks against.
- For code, ask whether any test, limit or check got weaker.
- Start them all at once, and don't change the files while they read.

## Decide

Check every claim yourself. One proven problem beats everyone agreeing.

Report:

- who answered, and who didn't and why
- what they agree on
- where they differ, and who said what
- what to do, and what to reject and why

One round, unless asked for more.
