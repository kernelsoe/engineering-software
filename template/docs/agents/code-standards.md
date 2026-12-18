# Code standards

<!-- engineering-software v0.1.0 | template/docs/agents/code-standards.md -->

Language-neutral standards for code that both humans and agents will read, change, and debug.
Rules are labelled **[Required]** (see AGENTS.md) or **[Default]** (adapt under Local decisions).

**Match the surrounding code first.** Where this guide and the existing codebase disagree, follow the codebase and note the gap. Consistency beats local perfection.

## Clarity

- **[Default]** Prefer boring, explicit code over clever code. The next reader may be a model with no memory of why you did it.
- **[Default]** Names say what a thing is or does, in the project's domain vocabulary. Use one name per concept across the codebase.
- **[Default]** Keep functions short enough to read whole. Use early returns instead of deep nesting.
- **[Default]** Avoid hidden magic (implicit registration, heavy metaprogramming, action at a distance) where a plain call works. Code that can be found with search is code that agents and humans can change safely.

## Scope and abstraction

- **[Default]** Write the simplest code that solves the current task. No speculative options, flags, layers, or "for later" hooks.
- **[Default]** Wait until the third repetition before abstracting. A little duplication is cheaper than the wrong abstraction.
- **[Default]** Keep related logic together. Do not spread one feature across many files without a reason.
- **[Default]** Prefer deleting code to adding it. Remove dead code instead of commenting it out; version control remembers.

## Correctness

- **[Default]** Never call an API, flag, or option you have not confirmed exists in the version this repo uses. Check the installed source, types, or the docs for that version.
- **[Default]** Use the type system where the language has one. Do not silence it with casts, `any`, or ignore comments; fix the type.
- **[Default]** Validate data at the boundaries (user input, network, files, environment). Trust internal, already-validated types.
- **[Default]** Handle errors on purpose. Never swallow them silently. Fail loudly at the boundary with a message that tells the reader what to do.
- **[Default]** Do not wrap everything in try/catch "to be safe". Catch only what you can handle.

## Comments and docs

- **[Default]** Comments explain *why*: constraints, trade-offs, links to issues or ADRs. The code already says *what*.
- **[Default]** No comments that narrate the change ("added X", "fixed per review", "new implementation"). That belongs in the commit message.
- **[Default]** When you change behavior, update the docs and comments that describe it in the same change.

## Dependencies

- **[Required]** Vet a dependency before adding it (R3). See [security](security.md).
- **[Default]** Prefer the standard library and dependencies already in the repo. A few lines of code often beat a new package.

## Performance

- **[Default]** Do not optimize without a measurement. Do avoid the obvious traps: queries in loops, unbounded memory growth, work repeated on every request.

## Logging

- **[Required]** Never log secrets (R1).
- **[Default]** Keep personal data out of logs. Log enough context (IDs, operation, outcome) to debug without a debugger.
