# engineering-software

Compact, opinionated-but-adaptable engineering standards for working with coding agents in the age of frontier LLMs.

Drop them into a new or existing repository, let your agent fit them to the codebase, and get one shared set of rules that both the agent and the humans follow. Built for **Claude Code** and **Codex**; plain markdown, so any agent that reads `AGENTS.md` can use it.

> Part of a planned family: `engineering-software` now, `engineering-hardware` later.

## What's inside

```
template/                 Copied into your repo
  AGENTS.md               Entry point: repo facts, Required rules, links (<150 lines)
  CLAUDE.md               Imports AGENTS.md for Claude Code
  docs/agents/
    workflow.md           Explore → plan → implement → verify; scope; when to ask
    verification.md       What "done" means; honest results
    code-standards.md     Language-neutral code standards for humans and agents
    security.md           Secrets, untrusted input, supply chain, irreversible actions
    git-and-review.md     Commits, PRs, reviewing agent-written code
    decisions.md          Local decisions vs ADRs, with a template
    task-briefs.md        For humans: how to write a task for an agent
skills/
  self-review-loop/       Bounded verify-review-fix loop before human review
SETUP.md                  Run once: agent installs and fits the guides to your repo
UPDATE.md                 Run occasionally: agent merges a newer version, keeping your changes
```

## Quick start

1. Clone this repo **at a pinned tag**, next to your project:

   ```sh
   git clone --depth 1 --branch v0.1.0 https://github.com/kernelsoe/engineering-software ../engineering-software
   ```

2. In your project, ask your agent:

   > Read `../engineering-software/SETUP.md` and follow it to set up this repository.

3. Review what it proposes, decide on the defaults, and commit.

Pinning a tag means the instructions your agent follows cannot change under you, the same reason you pin dependencies.

## How the rules work

Every rule carries one of two labels.

- **[Required]**: a short safety floor (secrets, untrusted input, dependency vetting, irreversible actions, honest verification, security controls, human review). The agent never relaxes these on its own; only a human can record an exception, with a reason.
- **[Default]**: recommended practice. During setup, the agent compares each default with how your repo actually works, and you choose to adopt, adapt, or skip it. Choices are recorded under **Local decisions** in `AGENTS.md`.

Precedence: **Required rules → Local decisions → existing code conventions → guide defaults.**

## Principles

1. **Short entry point.** Agents load `AGENTS.md` on every session, so it stays small and links out to detail.
2. **Only rules that change behavior.** No generic advice the model already follows. Each rule is an instruction plus a reason.
3. **The codebase wins on style.** In brownfield repos the agent follows the existing conventions instead of reshaping them.
4. **Skills only for recurring workflows.** One-off jobs (setup, update) are prompt files. Skills never duplicate what agents already have built in (`/init`, `/code-review`, `/review`); they put those tools into a workflow.
5. **Versioned.** Every file carries a version marker, so updates can be merged without losing local changes.

## Roadmap

- **0.1:** the guides, `SETUP.md`, `UPDATE.md`, and the `self-review-loop` skill.
- **0.2:** more recurring-workflow skills, such as `vet-dependency`.
- **0.3:** distribution as a Claude Code plugin marketplace and Codex skill install instructions.
- **Later:** example hooks (secret scan, dependency checks) and a CI lint for `AGENTS.md` size and broken links.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

[MIT](LICENSE)
