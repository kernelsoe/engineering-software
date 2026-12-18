---
name: self-review-loop
description: Run a bounded verify-review-fix loop on your own changes before handing them to a human. Up to 3 rounds by default, stopping early when no blocker or major findings remain. Use after implementing a non-trivial change and before requesting human review or opening a PR.
---

# Self-review loop

<!-- engineering-software v0.1.0 | skills/self-review-loop/SKILL.md -->

This skill reviews your own diff the way a careful stranger would, fixes what matters, and stops. It does not replace the review tools built into your agent; it calls them in a loop with clear stopping rules.

## Inputs

- **Goal:** the task or brief the change was meant to satisfy.
- **Diff:** your changes against the base branch.
- **Round limit:** 3 unless the repo's AGENTS.md Local decisions set another number.

## Each round

1. **Verify.** Run the checks for the affected area, as listed in AGENTS.md and described in `docs/agents/verification.md`. Each failing check is a **blocker** finding.

2. **Review with fresh eyes.** Use the first of these that is available:
   - the agent's built-in reviewer (for example `/code-review` in Claude Code, or `/review` in Codex);
   - a subagent or new session given **only the goal and the diff**, not your reasoning, so it is not anchored on your intent;
   - otherwise, re-read the full diff yourself against the "Reviewing agent-written code" checklist in `docs/agents/git-and-review.md`.

3. **Triage.** Give each finding a severity:
   - **Blocker:** wrong behavior, failing check, security issue, broken Required rule.
   - **Major:** a likely bug, a missing test for new behavior, a clear scope violation.
   - **Minor:** clarity or maintainability with a real cost.
   - **Nit:** taste.

   Confirm each finding before acting on it: reproduce it, or trace it in the code. Dismiss false positives and write down why.

4. **Fix.** Fix every blocker and major. Fix a minor only when it is cheap and inside the task's scope. Skip nits.

## Stop when

- a round ends with no blocker or major findings left; or
- the round limit is reached; or
- a finding needs a human decision (ambiguous requirement, design trade-off, scope change): stop and ask; or
- fixes start to oscillate, with a round reintroducing something an earlier round removed: stop and report.

## Do not

- widen the scope to satisfy a reviewer;
- rewrite working code to match a reviewer's taste;
- weaken, skip, or delete tests or checks to clear a finding (R5);
- keep looping past the limit "just to be sure".

## Report

End with:

```
Self-review: <N> round(s), stopped because <reason>.
Fixed: <finding> (<severity>), ...
Dismissed: <finding>: <why it is not a problem>, ...
Open for human: <finding or question>, ...
Verified: <commands and results from the final round>
```
