# Code standards

<!-- engineering-software v0.1.0 | template/docs/agents/code-standards.md -->

## Defaults

- When a solution depends on a version-sensitive API, check the installed types, source or matching documentation. A plausible API can belong to another release.
- Before simplifying unusual code, look for a regression test or decision record explaining the constraint. Preserve the behavior unless changing it is part of the task.
- Keep historical explanations in version control. Use comments for enduring constraints a future maintainer could accidentally break.
- For performance claims, compare equivalent workloads and report the metric that matters to users. Record conditions that limit the comparison.

## Local preferences

<!-- Add only deliberate choices that affect implementation. Include the reason and scope. -->
