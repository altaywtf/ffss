# Code

Clean only what the diff added, unless asked for more.

- **Comments:** remove restatements. Keep surprising constraints near the change,
  tool directives, license headers, published API docs, comments a lint rule
  requires, `SAFETY:` comments for invariants no code or test enforces, and
  one short line for a constraint the code can't show, such as a security
  boundary or a file name an outside service depends on.
- **Tombstones:** drop obsolete names and messages only after checking
  compatibility, diagnostics and recovery.
- **TODOs:** verify the work is complete or tracked before cutting a duplicate.
  Preserve unresolved constraints and flag unowned work.
- **Unreachable branches and speculative guards:** delete branches added "for
  completeness", redundant null checks, defensive casts, and fallback chains
  for states the type system or caller already rules out; explain in the
  commit message.
- **Single-use pass-throughs:** inline a helper or wrapper the diff added for
  one call site when it hides no complexity and establishes no boundary.
- **Exported options and accepted inputs** are public contracts even when
  ignored here: keep them and report removal as separate scope. Rename lying
  internal names; report lying public names.
- **A pattern hiding a real defect** (a swallow masking a reachable failure)
  is a finding to report.
