# Contributing

Thanks for helping. The value of this collection is that it stays **short** and **useful**, so every addition has to earn its place.

## Adding or changing a rule

- It must change what an agent or a human actually does. Skip advice a frontier model already follows.
- Write it as an instruction with a one-line reason, and label it **[Required]** or **[Default]**.
- **[Required]** is for the safety floor only. Proposing a new Required rule needs a strong case: a real failure it prevents and why it must not be adaptable.
- Keep each guide under about 150 lines and `template/AGENTS.md` under 150 lines.
- Stay language- and tool-neutral. Mention a specific tool only as an example.

## Adding a skill

- It must be a **recurring** workflow. One-off jobs belong in a prompt file like `SETUP.md`.
- It must not duplicate a built-in command of Claude Code or Codex. Build on top of those instead.
- It needs clear inputs, stopping rules, and a report format. See `skills/self-review-loop/` as the model.

## Releasing

- Bump the version markers in every changed file and add a `CHANGELOG.md` entry that explains *why* things changed, because `UPDATE.md` relies on it.
- Tag releases (`vX.Y.Z`) so users can pin them.
