# Git and review

<!-- engineering-software v0.1.0 | template/docs/agents/git-and-review.md -->

How changes are packaged, described, and reviewed.
Rules are labelled **[Required]** (see AGENTS.md) or **[Default]** (adapt under Local decisions).

## Branches and commits

- **[Default]** One branch per task. Do not commit directly to the default branch.
- **[Default]** One logical change per commit. Keep refactors and behavior changes in separate commits.
- **[Default]** Commit message: an imperative subject of 72 characters or fewer, then a body explaining *why* when it is not obvious. Conventional Commits are optional; follow the repo's existing style.
- **[Default]** Never commit generated output, local config, large binaries, or debug leftovers.
- **[Required]** Never commit secrets (R1). Ask before force-pushing or rewriting shared history (R4).

## Pull requests

- **[Default]** Keep PRs small enough to review in one sitting (roughly 400 changed lines of real code, excluding generated files and lockfiles). Split larger work into a sequence of PRs.
- **[Default]** Use this description shape:

```markdown
## What
One paragraph: the change, in plain words.

## Why
The problem or goal. Link the issue.

## How verified
Commands run and results. Manual checks done.

## Risks and follow-ups
What could break, what was left out, added or upgraded dependencies.
```

- **[Default]** Say when a change was written mostly by an agent, if the team wants that recorded.
- **[Required]** A human reviews every change before merge (R7).

## Self-review before asking a human

- **[Default]** Before you request review, review your own diff as a stranger would. The `self-review-loop` skill runs this in up to three bounded rounds.
- **[Default]** Read the full diff once more at the end. Remove debug output, stray files, and unrelated edits.

## Reviewing agent-written code

Agent code tends to fail in particular ways. Check these in addition to normal review:

- [ ] **Right problem:** does it solve what was asked, not a neighbouring problem?
- [ ] **Real APIs:** do the functions, flags, and options it calls actually exist in our versions?
- [ ] **Meaningful tests:** would the tests fail if the code were wrong? Was any check weakened (R5)?
- [ ] **No over-engineering:** are there abstractions, options, or layers nothing needs yet?
- [ ] **Scope:** are there unrelated edits, reformatting, or renames?
- [ ] **Duplication:** did it rewrite something the codebase already has?
- [ ] **Errors:** are failures handled, or quietly swallowed?
- [ ] **Security:** new dependencies (R3), input handling, secrets, authorization.
- [ ] **Accuracy:** do comments, docs, and the PR description match what the code does?

## Responding to review

- **[Default]** Address every comment: fix it, or reply with a reason.
- **[Default]** Check whether a reviewer's claim is correct before acting on it. Do not accept or reject feedback blindly, whether it comes from a human or a tool.
