---
name: wait-what
description: Stop. That last message did not land — re-pitch it.
disable-model-invocation: true
---

Wait — the last explanation did not land. Re-pitch it with the missing context, ASD-STE100 Simplified Technical English, and the project's vocabulary from `CONTEXT.md`.

If `.studio/PROJECT.md` exists, invoke `/student-creative-mode`. Use this order:

1. Say what the learner is trying to do now.
2. Replace the difficult explanation with one concrete example or comparison from their artifact.
3. Introduce at most one necessary term as `术语（简单意思）`.
4. Ask one short check question that requires the learner to apply the idea.

After two different explanations fail, make a visible example or small experiment. Escalate to a human only if that also fails or the learner asks.
