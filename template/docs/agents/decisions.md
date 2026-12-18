# Decisions

<!-- engineering-software v0.1.0 | template/docs/agents/decisions.md -->

Write down *why* the system is the way it is, so a future agent or human does not "fix" a deliberate choice.
Rules are labelled **[Required]** (see AGENTS.md) or **[Default]** (adapt under Local decisions).

## Two kinds of decision record

| Record | What it covers | Where |
|---|---|---|
| **Local decisions** | how agents and humans work here: adapted defaults, approved exceptions | the table in `AGENTS.md` |
| **ADRs** | how the system is built: architecture, technology, cross-cutting conventions | `docs/decisions/NNNN-short-title.md` |

## When to write an ADR

- **[Default]** Write one when a choice is:
  - expensive to reverse (a database, framework, API shape, data model);
  - likely to be "improved" by someone who lacks the context ("why don't we just use X?");
  - a convention that applies across the codebase.
- **[Default]** Skip it for choices that are local, cheap to change, or obvious from the code.

## Using ADRs

- **[Default]** Before changing an area, check `docs/decisions/` for ADRs that cover it.
- **[Default]** Do not contradict an accepted ADR quietly. If you think one is wrong, raise it and propose a new ADR that supersedes it.
- **[Default]** Where code exists *because* of an ADR, link the ADR in a short comment.

## Template

Keep it short; most ADRs fit on one screen.

```markdown
# NNNN. Short title

- Status: proposed | accepted | superseded by NNNN
- Date: YYYY-MM-DD
- Deciders: names or roles

## Context
The problem and the constraints that matter.

## Decision
What we chose, in one or two sentences.

## Options considered
- Option A: pros and cons
- Option B: pros and cons

## Consequences
What gets easier, what gets harder, and what we must now watch.
```

## Agents and ADRs

- **[Default]** An agent may draft an ADR. A human accepts it.
- **[Default]** When a task forces a significant choice, the agent writes a proposed ADR as part of the change instead of burying the reasoning in the PR thread.
