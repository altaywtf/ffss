# Code

Clean only what the diff added, unless asked for more.

## Comments and retired names

- Remove comments that repeat the code.
- Keep tool directives, license headers, published API docs and comments required by lint.
- Preserve `SAFETY:` comments for invariants the code and tests cannot enforce.
- Keep one short line near a surprising constraint, such as a security boundary or a filename an outside service depends on.
- Check compatibility, diagnostics and recovery before dropping obsolete names or messages.
- Remove duplicate TODOs only after verifying that the work is complete or tracked.
- Preserve unresolved constraints and flag unowned work.

## Branches and interfaces

- Establish which states the type system or caller already rules out.
- Remove branches, null checks, defensive casts and fallback chains that handle only those states.
- Explain the removal in the commit message.
- Inline a new single-use wrapper when it merely forwards a call.
- Keep helpers that hide complexity or protect a boundary.
- Preserve exported options and accepted inputs, even when ignored locally.
- Report proposed public removals separately.
- Rename misleading internal names and flag misleading public names.
- Report real defects such as a swallowed error on a reachable path.
