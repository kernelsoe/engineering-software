# Task briefs

<!-- engineering-software v0.1.0 | task-briefs.md -->

**For humans.** How to hand a task to a coding agent so you get back a change you can merge.
The agent can only use what you give it plus what it finds in the repo. Most bad results start with a vague brief.

## Template

```markdown
## Goal
What should be true when this is done, and for whom. One or two sentences.

## Context
Relevant files, issues, logs, screenshots, prior attempts. Why this matters now.

## Constraints
Must use / must not touch / performance, compatibility, or deadline limits.

## Done when
- Describe each outcome in observable terms. File hints belong in Context unless the location itself is a requirement.
- How to verify (commands, a page to load, an expected output)

## Out of scope
Related things the agent should not change.

## Ask me if
Decisions you want to make yourself.
```

## Tips

- **One task per brief.** Size it to one reviewable PR. Split big work into a sequence.
- **Describe the outcome, not the steps,** unless the steps matter (for example, a migration order).
- **Give it a way to check its own work.** A failing test, a reproduction command, or an expected output is worth more than a paragraph of description.
- **Share what you already know.** Your hypothesis, what you tried, and where you think the problem is all save the agent from guessing.
- **Ask for a plan first on large or risky tasks.** Review the plan, then let it implement.
- **Say how much autonomy it has:**
  - *Plan only:* explore and propose, change nothing.
  - *Check in:* implement, but stop at decision points.
  - *Autonomous to PR:* implement, verify, self-review, and open a draft PR.

## Example

**Weak:**

> Fix the login bug.

**Strong:**

> **Goal:** Users with a `+` in their email can log in.
> **Context:** Issue #482. Signup accepts `a+b@x.com`, but login returns 401. I suspect email normalization in `auth/normalize.ts`.
> **Done when:** A regression test covers `+` addresses, the existing auth tests pass, and `npm test -- auth` is green.
> **Out of scope:** Do not change the signup flow or the users table.
> **Ask me if:** the fix would require a data migration.
