# Verification

<!-- engineering-software v0.1.0 | template/docs/agents/verification.md -->

"Done" is a claim about evidence. This guide says what evidence is enough.
Rules are labelled **[Required]** (see AGENTS.md) or **[Default]** (adapt under Local decisions).

## Definition of done

- **[Default]** The project's relevant checks ran and passed: format, lint, typecheck, and tests for the affected area. AGENTS.md lists the commands.
- **[Default]** New behavior has a test. A bug fix has a regression test that fails without the fix.
- **[Default]** When behavior is user-facing (UI, CLI, API), exercise it for real once: run the command, hit the endpoint, or load the page.
- **[Default]** Scale the effort to the risk. A copy change needs less than a change to billing or auth.

## Honest results

- **[Required]** Never weaken, skip, or delete a test or check to make it pass (R5). This includes:
  - loosening assertions, or changing expected values to match wrong output;
  - adding skip, ignore, or `xfail` markers;
  - mocking out the very code under test;
  - catching and swallowing errors so a test stops failing;
  - updating snapshots without reading the diff;
  - special-casing test inputs in production code.
- **[Required]** Never say checks passed if they did not run. If you could not run something, say so and say why.
- **[Default]** If a test is actually wrong (it encodes outdated behavior), change it as a visible, explained part of the change, never as a quiet fix.

## Tests as specification

- **[Default]** When requirements are clear, write or update the test first, watch it fail, then make it pass. Test-first is recommended, not mandatory. Adapt under Local decisions.
- **[Default]** Test behavior, not implementation details. A test should fail when the feature breaks and survive a refactor.
- **[Default]** Ask of every new test: "Would this fail if the code were wrong?" If not, it is not a test.

## When checks cannot run

- **[Default]** If a check needs a service, a credential, or hardware you do not have, say so. Give the exact command a human should run, and what result to expect.
- **[Default]** Before calling a failure "pre-existing" or "unrelated", confirm it also fails on the base branch.
- **[Default]** For a flaky test, report it. Do not rerun it until it happens to pass and then call it green.

## Reporting

Report verification like this:

```
Verified:
- `npm test -- src/billing` → 42 passed
- `npm run lint` → clean
- `npm run typecheck` → 1 error in src/legacy/x.ts (also fails on main; not touched)
Not verified:
- Stripe webhook path (needs live test keys); run `npm run test:stripe` with keys set
```
