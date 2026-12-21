# Changelog

## v0.2.0 (2026-12-21)

- `/cold-review`: an agent can start it on its own, so a guide can make review before asking for review its standing rule.
- `/cold-review`: the reviewer reads the linked issue or ticket, and a requirement the contract drops without a decision is must-fix.
- `/cold-review`: without `/change`, the record can be the pull request's description, and the final report also goes where the repo's guide says review reports go.
- `/cold-review`: writing to a pull request waits for the person's yes unless the guide, read at the base, makes it standing policy. An unfixed security finding's details stay in local reports, which are kept out of commits.

## v0.1.0 (2026-12-20)

- `/adopt`: audit a repo's standards against the guide and decide, one practice at a time, what to take.
- `/change`: one evidence-labelled record per change, with chapters that account for every changed file.
- `/cold-review`: a reviewer with none of the author's reasoning loops a change against its contract, for at most three rounds. It runs the other review passes the repo requires for the kind of change, adds a security pass at trust boundaries, and settles every pass's findings the same way.
