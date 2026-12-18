# 001. Keep only gaps and safeguards

- Date: 2026-12-18
- Status: Accepted
- Owner: Repository maintainer

## Context

The first draft repeated familiar engineering advice across several guides. That made it harder to spot the few instructions that would change a decision. As the collection grows, individual projects will need different subsets of it.

## Decision

Keep guidance for two reasons.

- **Gaps** include local facts, deliberate preferences and practices agents miss in real work. Keep project facts in the project.
- **Safeguards** address failures costly enough to warrant an explicit rule even when agents usually comply. Number them so a human can record a scoped exception and its rationale.

Let the library grow with experience. Install only the safeguards and guidance a project needs, preserving the shared R1–R6 requirements. Keep a short rationale beside an instruction when it changes how to apply it. Put longer explanations in decision records.

## Alternatives considered

A comprehensive handbook would repeat familiar advice in every installation. Independent project guides would make it harder to share lessons and propagate improvements while preserving local decisions.

## Consequences and review

- Retire behavioural guidance when comparable tasks succeed reliably without it. Restore it when repeated misses show the gap persists. Frequent restorations warrant revisiting our assumptions about agent capabilities.
- Revisit facts and preferences when the project or its owners change direction.
- Prefer reliable automated checks for recurring failures. Remove duplicate prose while preserving useful rationale.
- Retire a numbered safeguard only after human review establishes that the risk has disappeared or an equivalent control covers it across supported projects. Routine compliance alone is insufficient.
