# Workflow

<!-- engineering-software v0.1.0 | template/docs/agents/workflow.md -->

How to go from a task to a change a human can review and merge.
Rules are labelled **[Required]** (see AGENTS.md) or **[Default]** (adapt under Local decisions).

## 1. Explore before editing

- **[Default]** Read the code you will change, its tests, and its callers before editing. Check the AGENTS.md map first.
- **[Default]** Look for an existing pattern or helper before writing a new one. Reusing it beats a cleaner new version that duplicates it.
- **[Default]** Read any decision record (ADR) that covers the area. See [decisions](decisions.md).

*Why:* most bad agent changes are confident edits based on a guess about code the agent never opened.

## 2. Size the task, then plan accordingly

| Size | Example | What to do |
|---|---|---|
| Trivial | typo, rename in one file, one-line fix with an obvious test | Just do it, then verify. |
| Normal | a feature or fix touching a few files | Write a short plan (below), then implement. |
| Large or unclear | cross-cutting change, new subsystem, vague request | Plan, show it to the human, and wait for a go-ahead. |

- **[Default]** A plan is short: goal, files to touch, approach, how you will verify, risks or open questions.
- **[Default]** If the plan changes a lot during implementation, say so instead of drifting quietly.

## 3. Ask or assume

- **[Default]** Ask when the request is ambiguous **and** the readings lead to meaningfully different code.
- **[Required]** Ask before irreversible actions (R4).
- **[Default]** Otherwise pick the sensible option, state the assumption in your report, and continue. Do not stall on questions you can answer by reading the repo.

## 4. Stay in scope

- **[Default]** Change only what the task needs. No drive-by refactors, renames, reformatting, or dependency bumps.
- **[Default]** When you spot an unrelated problem, list it in your report. Do not fix it in this change.
- **[Default]** If the task cannot be done well without a wider change, stop and propose it.

*Why:* unrelated edits make review slower and hide the real change.

## 5. Work in small, green steps

- **[Default]** Make progress in increments that build and pass tests. Run the fast checks often, not only at the end.
- **[Default]** For long tasks, keep a short progress note (done, next, open questions) so work survives a context reset or a handoff.

## 6. When stuck

- **[Default]** After two or three failed attempts with the same approach, stop. Re-read the error and the code, form a new hypothesis, or change approach.
- **[Default]** If still stuck, report what you tried, what you observed, and what you suspect. A clear "blocked" beats a hidden workaround.
- **[Required]** Never "unstick" yourself by weakening tests (R5) or disabling a control (R6).

## 7. Delegation and parallel work

- **[Default]** Use subagents or parallel sessions for independent exploration or independent sub-tasks.
- **[Default]** Do not delegate work you cannot check. You stay responsible for the result.

## 8. Finish with a report

- **[Default]** End every task with:
  - **Changed:** what and where, in a few lines.
  - **Verified:** the commands you ran and their results (see [verification](verification.md)).
  - **Assumptions:** what you decided without asking.
  - **Open:** what is left, unrelated issues you noticed, and any risks.
- **[Default]** Before handing a non-trivial change to a human, run a self-review. The `self-review-loop` skill does this in bounded rounds.
