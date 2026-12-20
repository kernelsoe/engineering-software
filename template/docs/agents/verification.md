# Verification

<!-- engineering-software v0.1.0 | template/docs/agents/verification.md -->

## Choose evidence

Distinguish the project’s standing quality requirements from the task’s acceptance criteria. Meeting one does not establish the other.

Derive expected behavior from the original request, accepted decisions or an independent reference. Flag assumptions introduced by the implementation. Identify plausible failures and their cost. Ask what the existing suite could miss.

Consider property-based or differential testing, mutation testing, fuzzing, concurrency testing, model checking or formal verification when they would close a meaningful gap. Choose according to the system and the risk. Explain the limits of any model or assumptions that affect the conclusion.

Where practical, show that the check detects the original defect, a counterexample or a deliberately broken variant. A model or mock establishes behavior within its assumptions. Check separately whether the implementation satisfies them.

For user-facing changes, exercise the actual interaction when available.

For behavior-preserving rewrites and migrations, compare both implementations on representative and generated inputs where practical. Account for known defects and intentional differences before treating existing behavior as correct.

When several causes fit the evidence, improve instrumentation or run an experiment that distinguishes them before choosing a fix.

## Report what the evidence supports

- **R5** Never hide failures through weaker assertions, skips, blind snapshot updates or mocks that bypass the behavior under test. Explain any changed expectation independently of the new output.
- Call out any lowered threshold, removed assertion, new suppression or expanded exception. Explain the reason and what protection remains. Disclosure alone cannot justify weakening a check to pass.
- Separate direct observations from inferences. Treat inconclusive results as unresolved.
- Verify the final edited state. Identify checks that ran only before later edits.
- Call a failure pre-existing only with comparable baseline evidence. Otherwise report its origin as unknown. Disclose intermittent failures even after a passing retry.
- If execution requires unavailable hardware, credentials or isolation, describe the gap and the most useful remaining check.
