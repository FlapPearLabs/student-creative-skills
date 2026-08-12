---
name: ask-matt
description: Explain the current project state, evaluate progress from evidence, and route to the right skill or workflow. In student mode, act as the learner's virtual studio teacher so they can usually decide the next step without asking a human teacher.
disable-model-invocation: true
---

# Ask Matt

Orient first, route second. Never recommend a skill from memory alone: read its current `SKILL.md` before claiming what it does.

## 1. Establish the real state

Inspect the working directory, recent changes, runnable artifacts, tests, specs, tickets, `CONTEXT.md`, ADRs, and any active failure. If `.studio/PROJECT.md` exists, invoke `/student-creative-mode` and read it, but verify its completion claims against the artifact. If `首次引导` is missing or `待完成`, run student mode's migration-safe **First studio visit** before the normal report and routing below.

If student mode is intended but `.studio/PROJECT.md` is missing, route first to `/setup-matt-pocock-skills`, which creates it. Do not make the learner inventory the repo for you.

## 2. Give the studio-teacher report

In student mode, answer in the learner's language with these fields:

- **你在做什么：** one sentence;
- **现在到哪一步：** idea discussion, first version, check/fix, playtest, showcase, or complete;
- **已经完成：** observable results and their evidence;
- **做得有效的地方：** specific decision or action plus evidence, never generic praise;
- **还不能算完成：** gap against the recorded success check;
- **下一步：** one 15–30 minute action;
- **我建议使用：** one skill and why;
- **需要真人老师吗：** no by default; if yes, the exact blocker and smallest question.

When no action is needed and the artifact is verified complete, say so. Do not invent work to keep the flow moving.

Outside student mode, give the same evidence-based orientation more compactly, then route through the flows below.

## 3. Route the next action

### Main flow: idea to showcase

1. **Idea is still fuzzy or choices conflict** → `/grill-with-docs`. It interviews while maintaining `CONTEXT.md` and ADRs through `/grilling` and `/domain-modeling`. With no working directory, use stateless `/grill-me`.
2. **A choice must be seen or played to answer** → `/handoff` to a clean prototype workspace, `/prototype` for one throwaway experiment, then `/handoff` the result back.
3. **The agreed work fits one session** → `/implement` in the current context.
4. **The agreed work spans sessions** → `/to-spec`, then `/to-tickets`, then a fresh `/implement` for each unblocked ticket.
5. **A first version works and needs user evidence** → `/playtest-and-improve`.
6. **The learner wants to call it done or prepare a local or adult-approved showcase** → `/prepare-showcase`.

`/implement` drives `/tdd` at useful seams and ends with `/code-review`. Use `/tdd` directly for one concrete behaviour and `/code-review` directly for a branch or diff.

### On-ramps and repairs

- A reported or incoming issue needs sorting → `/triage`.
- A hard, intermittent, or performance bug needs a red feedback loop → `/diagnosing-bugs`.
- Work is too large and foggy to hold in one session → `/wayfinder`; when decisions settle, return to `/to-spec`.
- A merge or rebase is already conflicted → `/resolving-merge-conflicts`.
- Account creation, credentials, public publishing, payment, a dashboard, or an infrastructure procedure reaches an adult authority boundary → `/wizard`. In student mode this is the human-escalation gate.
- Reading from primary sources is needed → `/research`; bring the cited result back into `/grill-with-docs` or `/to-spec`.
- Knowledge exists only in another person → `/to-questionnaire`.

### Design and maintenance

- Survey the project for architectural opportunities → `/improve-codebase-architecture`, then take one candidate to `/grill-with-docs`.
- Shape a deep module, interface, or test seam → `/codebase-design`.
- Sharpen project vocabulary or record a hard decision → `/domain-modeling`.

### Learning and communication

- Learn a concept over multiple sessions → `/teach`.
- The last explanation did not land → `/wait-what`.
- Move context to a new directory, harness, session, or collaborator → `/handoff`.
- Write a Skill, `AGENTS.md`, or another agent-facing document → `/writing-for-agents`.
- Run the bare interview primitive with no wrapper → `/grilling`.

### Project precondition

Run `/setup-matt-pocock-skills` once per project. It configures the working files that the other skills consume, including student studio state when student mode is selected.

## 4. Leave a trace

When `.studio/PROJECT.md` exists, update only evidence-based state and set `下一步`, `成功检查`, and `推荐技能` before finishing. Ask Matt may explain or route; it does not silently implement the routed work.

At a phase boundary, read [PHASE-BOUNDARIES.md](PHASE-BOUNDARIES.md) when deciding whether to continue, clear, hand off, delegate, or compact.
