import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const read = (relativePath) => fs.readFileSync(path.join(root, relativePath), "utf8");

test("student mode owns the complete first-studio-visit contract", () => {
  const studentMode = read("skills/creative/student-creative-mode/SKILL.md");
  for (const required of [
    "## First studio visit",
    "missing the `首次引导` field",
    "preserve its recorded choices and verified progress",
    "Explain the partnership",
    "what is already known and what is still unknown",
    "never present setup as project progress",
    "two or three concrete starting directions",
    "without reopening settled choices",
    "Ask one question and record the answer",
    "update `我在做什么`, `关键决定`",
    "one 15–30 minute next action",
    "`/grill-with-docs`",
    "`/implement`",
    "not ordinary uncertainty or “不知道”",
    "technical failure",
    "repeated misunderstanding",
    "without requiring an adult",
    "首次引导",
    "does not require generating the artifact",
  ]) {
    assert.ok(studentMode.includes(required), `missing first-visit contract: ${required}`);
  }
});

test("setup and Ask Matt both route incomplete onboarding to the first visit", () => {
  const setup = read("skills/engineering/setup-matt-pocock-skills/SKILL.md");
  const askMatt = read("skills/engineering/ask-matt/SKILL.md");
  const projectFormat = read("skills/creative/student-creative-mode/PROJECT-FORMAT.md");

  assert.match(setup, /First studio visit/);
  assert.match(askMatt, /首次引导.*missing or.*待完成/);
  assert.match(projectFormat, /\*\*首次引导：\*\* 待完成 \/ 已完成/);
});

test("a local family showcase does not trigger the public-publishing gate", () => {
  const showcase = read("skills/creative/prepare-showcase/SKILL.md");
  assert.match(showcase, /family, classmates, or a teacher is a showcase, not public publishing/);
});
