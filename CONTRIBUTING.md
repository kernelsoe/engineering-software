# Contributing

Keep guidance that supplies missing context, expresses a deliberate preference, corrects an observed gap or protects against a costly failure. See [decision 001](docs/decisions/001-keep-only-gaps-and-safeguards.md) for when to retire each kind.

## Editing guidance

Start with a decision that would change in a future task. Describe the experience behind it and propose the smallest useful instruction. State when it applies and what success looks like. Leave the method open when several approaches work.

Keep project facts local and distinguish preferences from transferable practices. Reserve numbered safeguards for risks that justify a shared requirement. For recurring failures, prefer reliable automated checks and retire redundant prose once enforcement is in place.

Keep the entry point short. Include a reason when it changes how to apply an instruction. Record consequential choices a future maintainer might reasonably reverse in docs/decisions/.

Use a skill for a recurring workflow with clear inputs, stopping rules and evidence. Keep occasional tasks as prompts.

Assess skills by defects caught or missed, false positives, execution cost and reviewer effort. Revisit instructions and skills after model or harness changes.

## Versioning

Choose the highest applicable impact on an adopting repository.

- **Patch** clarifies wording or fixes errors without changing intended behaviour.
- **Minor** adds, refines or retires guidance compatibly with existing installations.
- **Major** requires adopters to reconsider policies, safeguards or installation structure. Before 1.0, use a minor release for these changes and flag migration steps prominently.

## Readiness for 1.0

Look for evidence of adoption in both new and existing projects across different software domains. Demonstrate an upstream update that preserves local customizations. Real work should have led to additions, revisions and removals, with the installation structure and safeguards stable enough for adopters to rely on.

## Release

Review the template in a new and an existing project. Check links, imports, local customizations and update conflicts. Refresh version markers in changed template and skill files.

In CHANGELOG.md, cover removals as well as additions. Explain consequential changes, their motivation and any action adopters need. Record observed environments when known, including harness and version, model, project type and relevant observations. Use “used with” for ordinary experience. Reserve “evaluated against” for deliberate comparisons with and without the guidance, describing the task and outcome.

Tag the reviewed commit. Record exact source commits in installations so later updates have a reproducible baseline.
