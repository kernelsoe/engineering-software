---
name: cold-review
description: Loop a change against its contract with a cold reviewer until the findings are settled, before calling it ready or asking for human review. Use when a change is built and needs review ("/cold-review"), after pushing fixes from one, or to review someone else's pull request in a fresh session.
---

# /cold-review

A **cold** reviewer reads the change with none of your reasoning, and you loop the change toward its **contract** until every finding is settled. The reviewer learns the contract and the person's decisions only from the record, never from you, so what steers it is exactly what the human reviewer will read. A trade-off that lives only in this conversation reaches nobody.

The record is the change's `/change` page, `.changes/<id>.html`. Without that skill, write the same parts to `.changes/<id>.md`, or to the pull request's description if the repo's guide keeps them there, and add `.changes/` to the repo's exclude file (`git rev-parse --git-path info/exclude`), not `.gitignore`, so the reports in it are never committed. Take the guide as it is at the base: a change can't widen its own authority. Writing to the pull request, its description or a comment, is outward-facing: show the person the text and wait for their yes, unless the guide makes it standing policy.

Reviewing someone else's pull request? Skip to [Reviewer mode](#reviewer-mode).

## 1. Put the contract and the decisions in the record

- **Contract:** what the change does, the checks that decide success, and the **bound**: what it doesn't promise, so the reviewer knows where good enough ends. A claim no code can fully keep (a guard over command text, a parser over open input) gets its bound here, or the review never converges. If an issue or ticket asked for the change, the contract covers all it asks, or a decision says what was dropped.
- **Decisions:** every trade-off the person accepted, especially each concern you raised that they waved through, with their reason in their words and who decided. Ask for any reason you don't have; a decision is theirs to make and yours to record.
- **The changes:** every changed file accounted for, so the reviewer sees all of them. With `/change`, built and passing `changes.mjs --check`. Without it, a list of every file in the diff, untracked ones included, each with a line on what it does.

From here the change's **scope is frozen**: only fixes to findings land in it. New work, however small, is a new change.

## 2. Dispatch the cold reviewer

Start one subagent with exactly this brief and nothing of yours:

> Read `<this skill's folder>/reviewer.md` and follow it for `<the record's path>`, round <n>. <From round 2: "Review what changed after <sha>. The previous report is `.changes/<id>/review-<n-1>.md`.">

It writes its report to `.changes/<id>/review-<n>.md`. Then run, cold and on the same diff, each other review pass the repo's agent guide requires for this kind of change: a code review command, or a second model, ideally from another vendor, which has different blind spots. A change that touches a trust boundary (auth, secrets, permissions, untrusted input, running someone else's code) also gets a security pass: the one the guide names, or ask the person which to use. Save each pass's report beside the reviewer's.

## 3. Settle every finding

Add each must-fix finding, from every pass, to the record as a finding. A pass with severities of its own maps onto ours: a finding that meets [`reviewer.md`](reviewer.md)'s definition of must-fix is must-fix. An unfixed security finding is the exception: the record names it in one line with no details, the details stay in the local reports in `.changes/<id>/`, and you tell the person directly. Its details go in nothing shared (the record, the pull request, comments, artifacts, the report step 5 publishes) until it is fixed, whatever the policy. Give each exactly one outcome:

| Outcome | When | What you do |
| --- | --- | --- |
| **Fixed** | A real defect | Repair it with a test that fails on the code before the repair, recorded as evidence. A finding that is a pattern gets every instance fixed. Where the code falls short of what a comment or doc claims, settle which is the contract: a guarantee others rely on stays and the code is fixed, and only the owner can lower it. |
| **Decided** | A real trade-off: cost, scope, timing, taste | Ask the person. If they accept it, add a decision. |
| **Discarded** | The finding is wrong | Only with the file and line that disproves it. "Probably fine" is a trade-off, so it goes to the person. |
| **Open** | Unsettled at the round cap, or the person wants a human view | It stays in the record for the human reviewer. |

Minor findings and pre-existing problems go in the record as one list and start no new round.

A decision that trades away auth, secrets, data isolation, a safety claim or a destructive operation stays open until the code owner for that path agrees (`CODEOWNERS` at the base, or ask). So does one that weakens or removes a check, or edits a CI workflow, an agent rule file (`AGENTS.md`, `CLAUDE.md`, hooks, permissions) or `CODEOWNERS`: those judge every later change.

A lesson about the codebase rather than this change belongs in the repo once it has come up in two changes and can be seen in a diff: propose a comment at the site or a line in the nearest `AGENTS.md`, for the person to approve. The first time, it stays in this record.

## 4. Converge

Dispatch the next round. From round 2 the reviewer verifies the fixed findings and reviews only what changed since its last round.

Stop after three rounds. Stop sooner when two rounds in a row find must-fix findings in the same component: the contract there is likely one the code can't keep. Take it to the person with that question (narrow the claim, set a bound, or change the approach) instead of patching again.

Done when the contract's checks pass with evidence and no must-fix finding is unsettled, or the round cap is reached with the rest marked open.

## 5. Report

Update the record: the rounds run, what the reviewer read in full and what it skimmed, each decision's verdict (holds, mismatch, challenged, needs owner), and what it could not check, as open items in the 30-second part. If the repo's guide says where review reports go (a pull request comment, a folder its tools read), put the final report there too, in the form the guide gives and under the same rules for the pull request. Then tell the person it is ready for their read; they decide whether it goes to human review.

## Reviewer mode

Reviewing someone else's pull request in a fresh session: follow [`reviewer.md`](reviewer.md) yourself, with no subagent. Its contract is the pull request's description and linked issue; say the contract was inferred if they don't state one. Report the findings to the person you are working with, and leave repairs and posting to them.
