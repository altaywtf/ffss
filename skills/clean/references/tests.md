# Tests

- Clean the diff's tests; the whole suite only when asked.
- A good test fails when a contract breaks and survives refactors ([Change-Detector Tests Considered Harmful](https://testing.googleblog.com/2015/01/testing-on-toilet-change-detector-tests.html)).

## Protect coverage

- **Preserve exact public values.**
  - Keep direct assertions on exported constants, including their types and values.
  - A caller can read the export directly.
  - Show one concrete change that the derived examples miss: give the altered value, the unchanged output and the assertion that catches it.
- **Keep checks that protect a contract.**
  - This includes exact strings, snapshots, interactions and source checks, even slow or static ones.
  - Check for public APIs, protocols, configuration, migrations, storage, security, platform behavior, releases, legal copy and audit events.
  - Retain a clock-based test if it alone proves auth expiry, rotation or lease timeout.
  - Assert the fields that matter.

### Choose reliable assertions

- **Source-shape policy** goes in a linter, type, or build check.
- **Mocks** sit at process, network, clock, or randomness boundaries.
- **Expected values** come from a spec, fixture, captured real I/O, or a property.
  Values copied from the subject's output, or snapshots accepted on first run, assert nothing.
- **Unknown values** (a generated ID, a token) match by shape, such as a UUID pattern.
  `expect.any(String)` and `toBeDefined()` also pass an empty string or the wrong field.
- **Waits** assert on the thing waited for.
  Fixed sleeps, `waitForTimeout`, and `networkidle` go.
  A retry that hides a flaky test is a race to report.

### Handle failures and omissions

- **Existing skips** keep an owned reason, or get reported.
  Never silence a newly discovered defect with a skip.
- **Negative cases** fail for the reason they name.
- **Tombstones:** absence can be a contract.
  Check why the feature was retired.
  Keep the test if you cannot demonstrate surviving proof.
- **A test that breaks after a code change:** fix the code, unless the contract changed on purpose or the test pins implementation; then update it and say so.
- **New tests**
  - Name the contract and the regression that turns them red.
  - One per contract, at the highest layer the gate can afford: real surface, owned boundary, property, then unit for pure logic.
  - A regression test fails on the pre-fix code.

## Pruning a suite

1. **Target.** Name the owners in scope and the maintenance burden to remove.
   Missing proof means keep the original.
2. **Baseline**
   - Pin the revision and record test counts, test and support lines, repository coverage and per-file results.
   - Record suite CPU time (`user` plus `sys`) to include work across cores.
   - Report failing assertions as defect candidates.
   - Preserve their expected results.
   - When the implementation is frozen and green CI is requested, use an executing expected failure if supported and permitted.
   - Check the same assertion fails on the defect and passes on a scratch repair.
   - Otherwise leave it red and explain the conflict.
   - Name any intentional contract change.

### Compare cases

3. **Read by owner.** Read each test alongside the production code it covers.
4. **Keep each distinct input and expected result.**
   - Consolidate repeated code into named rows.
   - Only identical cases are duplicates.
   - Different values can follow the same calculation and still regress independently.
   - Check the rows against the original cases before finishing.
   - Explain which fault one row catches that another misses.
   - Include empty, single-item and multiple-item boundaries where applicable.
   - Mark each test retain, fix, consolidate or delete.
   - Name the keeper or remaining proof for each cut.
   - Move pure decisions to unit tests where useful and keep a real surface case.

### Verify each removal

5. **Prove keepers before removal:**
   - In a scratch copy, break each behavior and boundary separately.
   - Target the particular input at risk; a change that breaks every example cannot prove a specific one survived.
   - For an exact export, vary it while keeping the sampled behavior unchanged.
   - Confirm the surviving check runs in the gate and fails for that reason, then passes after restoration.
   - Name each removed, merged or skipped test and explain why.
   - Use extra model reviews only when requested or required.
   - Send code to another provider only with user approval.
   - Require human review before merging any cut that touches auth, permissions or credentials.
6. **Remove proven duplicates.**
   - Run kept files shuffled and individually where supported.
   - Check for dead test-only exports, flags and support files and run the repo's dead-code check.
   - Report published symbols.

## Report the evidence

- Compare baseline and final counts, production and test lines separately, coverage and CPU time.
- List removed tests and seams, similar cases retained and the reasons for each decision.
- Report mutations caught, defects found and any skipped steps with reasons.

- Without execution, give a short proposed case list showing where each input and assertion survives.
- Illustrate a lost check with a specific counterexample.
- Say what remains untested.
- Defer actual cuts until verified.
