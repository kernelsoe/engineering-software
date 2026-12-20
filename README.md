# engineering-software

Building softwares with coding agents.

> A handoff is complete when the next person can explain what changed, check the evidence and decide what to do next without reconstructing the conversation.

| Path | What it is |
| --- | --- |
| [`docs/engineering.md`](docs/engineering.md) | The practice: briefs, verification, review, measurement and fixing mistakes |
| [`skills/change/`](skills/change/SKILL.md) | `/change`: one short, evidence-labelled record per change, kept as a standalone HTML page built from the branch, the pull request and fresh runs |
| [`AGENTS.md`](AGENTS.md) | This repo's own agent guide, and the shape to copy |

## Install `/change`

```bash
npx skills add https://github.com/kernelsoe/engineering-software --skill change
```

Then start a change with `/change <what you intend>`, or pick up where you left off with `/change`.

`/change share` publishes a record as a [pull request artifact](https://blog.github.com/changelog/2026-12-15-pull-request-artifacts-public-preview/), in public preview since 2026-12-15. It needs the `gh pr-artifact` extension, and each viewer turns the Artifacts tab on under Feature preview.

[MIT license](LICENSE)
