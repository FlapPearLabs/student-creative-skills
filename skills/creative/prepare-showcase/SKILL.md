---
name: prepare-showcase
description: Verify and package a student project for demonstration or sharing. Use when the learner says the project is done, wants to show parents, classmates, or teachers, needs an introduction, or needs a portable deliverable such as HTML, slides, images, or a simple project folder.
---

# Prepare Showcase

Use `/student-creative-mode`. Read `.studio/PROJECT.md`. Treat “done” as a claim to verify.

## 1. Verify the experience

Open or run the artifact using the recorded method. Check:

- the main experience works from a fresh start;
- controls or navigation are understandable;
- no obvious broken text, missing asset, console error, or dead end remains;
- the artifact works in the environment in which it will be shown;
- the learner can explain what they chose and changed.

Use `/diagnosing-bugs` for a real failure and `/playtest-and-improve` for an experience that works but remains confusing.

## 2. Choose the portable form

Prefer the simplest form that preserves the experience:

- single HTML for browser interaction;
- a small self-contained folder when local assets are necessary;
- PDF or slides for a linear story or presentation;
- images, audio, or video when interaction is not the point.

Do not force HTML when another form communicates the work better. Remove secrets, personal information, absolute local paths, and unused files. Showing the local artifact to family, classmates, or a teacher is a showcase, not public publishing. Public publishing requires a trusted adult.

## 3. Make the showcase card

Create `SHOWCASE.md` with:

- title and one-sentence hook;
- who it is for;
- how to open and use it;
- three things the learner deliberately chose;
- one problem encountered and how it was solved;
- one idea saved for later;
- a 30-second spoken introduction.

Use specific evidence from the project history. Do not write fake reflection on the learner's behalf; ask one question for any missing personal choice.

## 4. Final handoff

Update `.studio/PROJECT.md` to `已完成` only after the checks pass. Record the exact showcase artifact and opening instructions. Leave the learner with the artifact and `SHOWCASE.md`, not merely a verbal summary.
