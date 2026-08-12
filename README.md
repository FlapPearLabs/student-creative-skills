# Student Creative Skills

A Work Buddy skill set for creators aged roughly 8–16. It keeps the engineering discipline of [Matt Pocock's skills](https://github.com/mattpocock/skills) while changing how a young learner is questioned, informed, and guided through a project.

The learner sees one virtual studio teacher: `/ask-matt`. It reads the real project, explains what exists, identifies what is still missing, chooses one next action, and routes to the specialist skill. The learner does not need to memorize the full skill list.

## Design principles

- **A real artifact first.** Build something playable, viewable, readable, or demonstrable. Single-file HTML is preferred for portable interaction, but slides, PDF, images, audio, video, or a small project folder are valid when they fit better.
- **Student owns creative decisions.** The learner chooses visible behaviour, story, rules, audience, and expression. The agent owns routine technical decisions.
- **One useful question at a time.** Questions have concrete options, a recommendation, and an honest trade-off. “I don't know” triggers an example or small prototype.
- **Evidence, not progress theatre.** A file existing is not proof that it works. Project state records the command, artifact, test, or playtest that verified each claim.
- **Small current scope.** Each session holds at most three observable outcomes. Other ideas go to `以后再做` rather than silently expanding the build.
- **Human teacher as a real escalation path.** A trusted adult is needed for credentials, payment, personal data, public publishing, permissions, or a blocker that survives bounded diagnosis—not for ordinary technical decisions.

## Student project flow

1. Run `/setup-matt-pocock-skills` once. Choose student mode; it creates `.studio/PROJECT.md` and continues into a short first studio visit. The learner chooses one direction and leaves with one small next action; setup does not need to generate the project itself.
2. Run `/ask-matt` later whenever the learner is unsure what exists or what to do next. It also completes the first studio visit if setup was interrupted.
3. Use `/grill-with-docs` while the idea still contains unresolved choices.
4. Use `/implement` to make a keepable first version or a planned change.
5. Use `/playtest-and-improve` to test one observable question and improve one thing.
6. Use `/prepare-showcase` to verify and package the artifact with a short presentation card.

`/prototype` remains a throwaway experiment for answering one design question. It is not the default way to make the learner's first keepable artifact.

## The skills

The 25 promoted upstream skills remain present and keep their core contracts:

- Engineering flow: [`ask-matt`](./skills/engineering/ask-matt/SKILL.md), [`grill-with-docs`](./skills/engineering/grill-with-docs/SKILL.md), [`to-spec`](./skills/engineering/to-spec/SKILL.md), [`to-tickets`](./skills/engineering/to-tickets/SKILL.md), [`implement`](./skills/engineering/implement/SKILL.md), [`tdd`](./skills/engineering/tdd/SKILL.md), [`code-review`](./skills/engineering/code-review/SKILL.md), [`prototype`](./skills/engineering/prototype/SKILL.md), [`diagnosing-bugs`](./skills/engineering/diagnosing-bugs/SKILL.md), [`research`](./skills/engineering/research/SKILL.md), [`triage`](./skills/engineering/triage/SKILL.md), [`wayfinder`](./skills/engineering/wayfinder/SKILL.md), [`resolving-merge-conflicts`](./skills/engineering/resolving-merge-conflicts/SKILL.md), [`wizard`](./skills/engineering/wizard/SKILL.md), [`setup-matt-pocock-skills`](./skills/engineering/setup-matt-pocock-skills/SKILL.md), [`domain-modeling`](./skills/engineering/domain-modeling/SKILL.md), [`codebase-design`](./skills/engineering/codebase-design/SKILL.md), [`improve-codebase-architecture`](./skills/engineering/improve-codebase-architecture/SKILL.md).
- General flow: [`grill-me`](./skills/productivity/grill-me/SKILL.md), [`grilling`](./skills/productivity/grilling/SKILL.md), [`handoff`](./skills/productivity/handoff/SKILL.md), [`teach`](./skills/productivity/teach/SKILL.md), [`to-questionnaire`](./skills/productivity/to-questionnaire/SKILL.md), [`wait-what`](./skills/productivity/wait-what/SKILL.md), [`writing-for-agents`](./skills/productivity/writing-for-agents/SKILL.md).

Three skills complete the student creation loop:

- [`student-creative-mode`](./skills/creative/student-creative-mode/SKILL.md) — shared interaction, state, autonomy, and escalation contract;
- [`playtest-and-improve`](./skills/creative/playtest-and-improve/SKILL.md) — one test question, observed evidence, one improvement, re-test;
- [`prepare-showcase`](./skills/creative/prepare-showcase/SKILL.md) — final verification, portable packaging, and a truthful presentation card.

## Install

Import this repository's skills into Work Buddy as one set. Install all 28 promoted and creative skills so cross-skill routing remains intact. Run `/setup-matt-pocock-skills` inside each new student project.

For other agents that support the open Skills layout:

```bash
npx skills@latest add FlapPearLabs/student-creative-skills
```

## Validate changes

```bash
npm test
```

The deterministic contract tests check skill inventory, frontmatter names, UI metadata, student-mode coverage, Ask Matt routing, project-state fields, first-visit guidance, and preservation of the `implement`, TDD, review, and `grill-with-docs` contracts. They do not execute a language model; host-level Work Buddy behaviour still needs separate evaluation.

## Attribution

This repository is an adaptation of source files from [mattpocock/skills](https://github.com/mattpocock/skills), used under the MIT License. This repository's Git history begins with the adaptation import; consult upstream for the original source history. The student studio mode, routing changes, playtest loop, and showcase loop are adaptations for project-based youth learning.
