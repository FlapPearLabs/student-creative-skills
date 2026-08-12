---
name: implement
description: "Implement a piece of work based on a spec or set of tickets."
disable-model-invocation: true
---

Implement the work described by the user in the spec or tickets.

If `.studio/PROJECT.md` exists, invoke `/student-creative-mode`. Read the recorded next action and success check. Keep technical decisions autonomous unless they change the learner-visible result; ask the learner only for unresolved creative choices. Explain TDD once in plain language if it is new, then do the engineering work without turning implementation into a quiz.

Use /tdd where possible, at pre-agreed seams.

Run typechecking regularly, single test files regularly, and the full test suite once at the end.

Once done, use /code-review to review the work.

Run or open the artifact in its actual presentation environment. Update `.studio/PROJECT.md` only with verified results, then route to `/playtest-and-improve` when a first version exists or `/prepare-showcase` when its success checks and playtest already pass.

Commit your work to the current branch.
