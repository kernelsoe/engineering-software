# engineering-software

An evolving collection of software engineering practices and personal preferences for working with coding agents. Each project keeps its own constraints, commands and decisions.

The collection captures [gaps and safeguards](docs/decisions/001-keep-only-gaps-and-safeguards.md) that capable agents cannot reliably infer or that protect against costly failures. Let the library grow with experience while keeping each installation as small as its project allows.

## Start locally

Use a reviewed local copy of this repository. The first release is still in draft. For reproducible setup, use a clean checkout at a reviewed commit and retain that revision for updates.

From the target project, give your agent this prompt, adjusting the path as needed.

> Read ../engineering-software/SETUP.md and use it to adapt the guides to this project. Leave the changes for review.

[Setup](SETUP.md) adapts [AGENTS.md](template/AGENTS.md), the Claude import and six short guides for new or existing projects. The [task brief examples](task-briefs.md) stay here. The [self-review skill](skills/self-review-loop/SKILL.md) is optional.

## How the collection evolves

- After a useful correction, use [LEARN.md](LEARN.md) to decide what deserves to survive the session.
- To bring changes into an existing project, use [UPDATE.md](UPDATE.md) with the original and proposed source revisions.
- See [CONTRIBUTING.md](CONTRIBUTING.md) for the editorial standard and [CHANGELOG.md](CHANGELOG.md) for release history.

R1–R6 are required safeguards. Other guidance is adaptable. Record deliberate preferences and review policies locally. Let the task determine how independently the agent works.

[MIT license](LICENSE)
