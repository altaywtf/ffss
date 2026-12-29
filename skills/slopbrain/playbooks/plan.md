# Plan and hand off

Show the smallest complete path from a real input to a result someone can
check. Start from the existing backlog or spec. Show a diagram when the
decision depends on handoffs, lifecycle or event order.

1. **Set the finish line.** Name the observable result, the protected
   behavior and what's outside scope. For a shared system identify which
   caller owns each policy and how another caller can vary it.
2. **Test the riskiest assumption.** Identify the observation that would
   end this approach and the fallback. Preserve uncertainty when the
   experiment isn't authorized or feasible.
3. **Order the work.** Start with one usable slice and its proof. Put a
   harness first when the defining risk, such as recovery after a crash,
   cannot be observed without it. Block only work that depends on it.
   For each step give a result, prerequisite, check and relevant workload.
4. **Challenge the plan.** Walk a failure and a later change through it.
   Check whether a simpler path meets the goal. Use independent reviewers
   only when requested or already required. If successive rounds keep
   changing direction, show the unresolved trade-off and recommend what to cut.

For an unattended handoff include approved scope, limits, fallback conditions,
dependencies and where to find evidence after interruption. Keep private
review arrangements, host details and permissions in the lead's brief.
Leave execution choices open until needed. A plan alone authorizes no dispatch.
