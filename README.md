# engineering-software

Engineering software with increasingly autonomous coding agents.

These practices evolve alongside what agents can reliably do. The first three skills help you adopt engineering standards, keep evidence for each change, and review it independently.

> A handoff is complete when the next person can explain what changed, check the evidence and decide what to do next without reconstructing the conversation.

## How the skills work together

| Skill | When | What it does |
| --- | --- | --- |
| [`/adopt`](skills/adopt/SKILL.md) | Once per repo, and after each upgrade | Compares your standards with [the guide](skills/adopt/engineering.md) and decides with you, one practice at a time, what to take. A run that adds nothing is fine. |
| [`/change`](skills/change/SKILL.md) | Every change | Keeps one evidence-labelled record, from intent to landing, as a standalone HTML page that accounts for every changed file |
| [`/cold-review`](skills/cold-review/SKILL.md) | Before calling a change ready | Loops a reviewer with none of your reasoning against the change's contract until every finding is settled, for at most three rounds |

They share one record: `/adopt` writes its decisions there, and `/cold-review` writes its findings there.

## Install

A skill is instructions your agent follows with your permissions, so read each `SKILL.md` first. Then install, pinning both the installer and the release (Node 22.20 or later):

```bash
npx skills@1.11.0 add kernelsoe/engineering-software@v0.1.0
```

Add `--skill change` (or `adopt`, `cold-review`) to install one. Commit the `skills-lock.json` this writes. After a clone, `npx skills@1.11.0 install` restores exactly that commit, and `npx skills@1.11.0 check` exits non-zero in CI when the installed copy drifts.

Then run `/adopt` in your repo, and `/change <what you intend>` to start a change.

`/change share` publishes a record as a [pull request artifact](https://blog.github.com/changelog/2026-12-15-pull-request-artifacts-public-preview/), in public preview since 2026-12-15. It needs the `gh pr-artifact` extension, and each viewer turns the Artifacts tab on under Feature preview.

[MIT license](LICENSE)
