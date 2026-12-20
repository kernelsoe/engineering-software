---
name: self-review-loop
description: Run a bounded verify-review-fix loop on your own changes before handing them to a human. Up to 3 rounds by default, stopping early when no blocker or major findings remain. Use after implementing a non-trivial change and before requesting human review or opening a PR.
---

# Self-review loop

<!-- engineering-software v0.1.0 | skills/self-review-loop/SKILL.md -->

Review the requested change against its goal and applicable repository guidance. Include pending and newly created files. Respect the requested scope and execution permissions.

For independent review, ask the reviewer to assess the original intent and complete change before reading the author’s conclusions or prior findings. Resolve disagreements against evidence.

Focus later rounds on open findings, changes since the last review and regressions from fixes. Keep acceptance criteria stable. Report newly discovered consequential defects with evidence, even in unchanged code.

## Each round

1. Review the current diff using an available reviewer, an authorized independent review or your own fresh reading. First check the result against the requested behavior. Separately assess implementation risks, test sensitivity, scope and security boundaries.
2. Support each material finding with a reproduction, a failing check or a specific code location and execution path. Explain the expected behavior, actual behavior and consequence. Prioritize defects, missing evidence and safeguard violations. Dismiss unsupported findings with a reason. Leave unrelated problems and matters of taste alone.
3. Fix confirmed material issues within scope. Escalate decisions that would materially change the task.
4. Verify the resulting state using the repository’s verification guide. Compare failures with baseline evidence where safe. Report known unrelated failures separately. Treat unexplained failures as unresolved.

## Stop

Zero findings is a valid outcome. Finish successfully when the relevant checks support the result, no material issues remain and the review required no further edits. Speculation and style preferences alone never trigger another round. Otherwise repeat up to three rounds unless a local limit applies. Stop earlier for oscillating fixes, unavailable prerequisites or a required human decision.

Always verify after the last edit, including in the final round. If blocked, report the gap. At the round limit, explain what prevented convergence. Identify any final changes that did not receive another review. Never weaken checks to finish.

Report rounds, stopping reason, material fixes, dismissed or unresolved findings and final verification evidence. Follow the project’s merge policy.
