---
name: grill-with-docs
description: Interview the user to sharpen a plan or design while maintaining the project's glossary and decision records. In student mode, guide one visible creative decision at a time with choices, examples, and honest feasibility limits.
disable-model-invocation: true
---

Run a `/grilling` session, using the `/domain-modeling` skill.

Read the working project and existing docs before asking. Update `CONTEXT.md` when shared vocabulary changes and create an ADR when a hard-to-reverse technical or product decision crystallises. Record the feature-level choices needed by the current plan; glossary and ADRs alone are not a complete plan.

If `.studio/PROJECT.md` exists, invoke `/student-creative-mode` and:

- work one decision at a time, starting with the choice that unlocks the most later choices;
- offer two or three concrete options with a recommendation and visible trade-off;
- turn “不知道” into a small example or `/prototype`, not a guessed answer;
- separate `本次要完成` from `以后再做` and keep the former to at most three observable outcomes;
- update `.studio/PROJECT.md` as choices settle.

This skill discusses and records. Stop with an agreed plan and route back to `/ask-matt`; do not begin implementation without an explicit switch to `/implement`.
