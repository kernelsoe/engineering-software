# Git and review

<!-- engineering-software v0.1.0 | template/docs/agents/git-and-review.md -->

Follow the repository’s branch, generated-file, commit and merge policies. By default, request human review before merging. Record a different standing policy under Local decisions.

Review the complete change against the original goal. Check for unrelated edits, assumptions about dependency versions, tests that pass despite incorrect behavior and changes to trust boundaries.

Validate review findings against the code before accepting them. Explain dismissed findings when they affect a decision. The optional self-review-loop skill provides a bounded process.

In a pull request, explain the behavior change, evidence, remaining risks and any rollout or rollback constraints.
