---
name: playtest-and-improve
description: Run a small, evidence-based playtest of a student project and choose one improvement. Use when a playable, viewable, readable, or interactive first version exists and the learner wants feedback, iteration, user testing, or help deciding what to improve next.
---

# Playtest and Improve

Use `/student-creative-mode`. Read `.studio/PROJECT.md` and verify that a runnable or viewable first version exists. If not, route to `/implement`.

## 1. Choose one test question

Turn “你觉得怎么样” into one observable question, such as:

- Can a new player work out what to do without help?
- Can the player finish one round?
- Does the story communicate the intended feeling?
- Can the viewer read the important information quickly?

Write the question and a success signal to `.studio/PLAYTEST.md`.

## 2. Run the smallest useful playtest

Prefer one tester who did not build the project. Ask the learner to watch without teaching the tester. Record actions and exact short comments; separate observations from guesses about why they happened.

If no tester is available, run an agent inspection and clearly label it `代理检查`, not user evidence.

## 3. Sort findings

Put each finding under:

- `阻塞` — prevents the main experience;
- `困惑` — the tester continues but misunderstands;
- `偏好` — a taste, not a defect;
- `新点子` — future scope.

Choose one improvement with the highest effect on the test question and a size that fits the current session. Let the learner choose when two options have different visible outcomes.

## 4. Improve and re-test

Use `/implement` for the chosen change. Re-run the same playtest question. Update `.studio/PLAYTEST.md` and `.studio/PROJECT.md` with before/after evidence. Route to another playtest if the success signal still fails; otherwise route to `/prepare-showcase` or the next planned feature.

