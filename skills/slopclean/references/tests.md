# Tests

Clean the diff's tests; the whole suite only when asked. A good test fails
when a contract breaks and survives refactors
([Change-Detector Tests Considered Harmful](https://testing.googleblog.com/2015/01/testing-on-toilet-change-detector-tests.html)).

- **Preserve exact public values.** Keep direct assertions on exported
  constants, including their types and values. A caller can read the export
  directly. Show one concrete change that the derived examples miss: give
  the altered value, the unchanged output and the assertion that catches it.
- **Contract look-alikes stay,** even when exact, static, or slow: strings,
  snapshots, interaction checks, and source checks that guard a public API,
  protocol, config, migration, storage, security, platform, release, legal
  copy, or audit event. So does the only proof of an auth expiry, rotation,
  or lease timeout that injects a clock. Assert the fields that matter.
- **Source-shape policy** goes in a linter, type, or build check.
- **Mocks** sit at process, network, clock, or randomness boundaries.
- **Expected values** come from a spec, fixture, captured real I/O, or a
  property. Values copied from the subject's output, or snapshots accepted on
  first run, assert nothing.
- **Unknown values** (a generated ID, a token) match by shape, such as a UUID
  pattern. `expect.any(String)` and `toBeDefined()` also pass an empty
  string or the wrong field.
- **Waits** assert on the thing waited for. Fixed sleeps, `waitForTimeout`,
  and `networkidle` go. A retry that hides a flaky test is a race to report.
- **Existing skips** keep an owned reason, or get reported. Never silence
  a newly discovered defect with a skip.
- **Negative cases** fail for the reason they name.
- **Tombstones:** absence can be a contract. Check why the feature was
  retired. Keep the test if you cannot demonstrate surviving proof.
- **A test that breaks after a code change:** fix the code, unless the
  contract changed on purpose or the test pins implementation; then update
  it and say so.
- **New tests** name the contract and the regression that turns them red. One
  per contract, at the highest layer the gate can afford: real surface, owned
  boundary, property, then unit for pure logic. A regression test fails on the
  pre-fix code.

## Pruning a suite

1. **Target.** Name the owners in scope and the maintenance burden to remove.
   Missing proof means keep the original.
2. **Baseline** at a pinned revision: counts, test and support lines,
   coverage from the repo's command, per-file results, and suite CPU time
   (`user` plus `sys`; elapsed time hides work on many cores). Report failing
   assertions as defect candidates. Preserve their expected results. When
   the implementation is frozen and green CI is requested, use an executing
   expected failure if supported and permitted. Check the same assertion
   fails on the defect and passes on a scratch repair. Otherwise leave it red
   and explain the conflict. Name any intentional contract change.
3. **Read by owner.** Split along production owners; read each test with its
   owner.
4. **Keep each distinct input and expected result.** Consolidate repeated
   code into named rows. Only identical cases are duplicates. Different
   values can follow the same calculation and still regress independently.
   Check the rows against the original cases before finishing. Explain
   which fault one row catches that another misses. Include empty,
   single-item and multiple-item boundaries where applicable.
   Mark each test retain, fix, consolidate or delete. Name the keeper or
   remaining proof for each cut. Move pure decisions to unit tests where
   useful and keep a real surface case.
5. **Prove keepers before removal:** in a scratch copy, break each behavior
   and boundary separately. Target the particular input at risk; a change
   that breaks every example cannot prove a specific one survived. For an
   exact export, vary it while keeping the sampled behavior unchanged.
   Confirm the surviving check runs in the gate and
   fails for that reason, then passes after restoration. Name each removed,
    merged or skipped test and why. Use extra model reviews only when requested
    or required. Send code to another provider only with user approval. A human
   reviews every cut that touches auth, permissions, or credentials before
   merge.
6. **Remove proven duplicates.** Run kept files shuffled and individually
   where supported. Check for dead test-only exports, flags and support
   files and run the repo's dead-code check. Report published symbols.

Report baseline and final counts, lines (production and test apart),
coverage, and CPU time; what was removed; look-alikes kept and why; seams
removed; mutations caught; defects found; steps skipped and why.

Without execution, give a short proposed case list showing where each
input and assertion survives. Illustrate a lost check with a specific
counterexample. Say what remains untested. Defer actual cuts until verified.
