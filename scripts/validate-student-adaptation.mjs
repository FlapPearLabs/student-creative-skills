import fs from "node:fs";
import path from "node:path";
import process from "node:process";

const root = process.cwd();

const upstreamSkills = [
  "ask-matt",
  "code-review",
  "codebase-design",
  "diagnosing-bugs",
  "domain-modeling",
  "grill-with-docs",
  "implement",
  "improve-codebase-architecture",
  "prototype",
  "research",
  "resolving-merge-conflicts",
  "setup-matt-pocock-skills",
  "tdd",
  "to-spec",
  "to-tickets",
  "triage",
  "wayfinder",
  "wizard",
  "grill-me",
  "grilling",
  "handoff",
  "teach",
  "to-questionnaire",
  "wait-what",
  "writing-for-agents",
];

const creativeSkills = [
  "student-creative-mode",
  "playtest-and-improve",
  "prepare-showcase",
];

const failures = [];

function fail(message) {
  failures.push(message);
}

function findSkillDir(name) {
  for (const group of ["engineering", "productivity", "creative"]) {
    const dir = path.join(root, "skills", group, name);
    if (fs.existsSync(dir)) return dir;
  }
  return null;
}

function readSkill(name) {
  const dir = findSkillDir(name);
  if (!dir) {
    fail(`missing skill: ${name}`);
    return { dir: null, body: "" };
  }
  const skillPath = path.join(dir, "SKILL.md");
  const metadataPath = path.join(dir, "agents", "openai.yaml");
  if (!fs.existsSync(skillPath)) fail(`missing SKILL.md: ${name}`);
  if (!fs.existsSync(metadataPath)) fail(`missing agents/openai.yaml: ${name}`);
  const body = fs.existsSync(skillPath) ? fs.readFileSync(skillPath, "utf8") : "";
  const match = body.match(/^---\n([\s\S]*?)\n---/);
  if (!match) fail(`invalid frontmatter: ${name}`);
  if (!new RegExp(`^name: ${name}$`, "m").test(match?.[1] ?? "")) {
    fail(`frontmatter name does not match directory: ${name}`);
  }
  return { dir, body };
}

const allSkills = [...upstreamSkills, ...creativeSkills];
const bodies = Object.fromEntries(allSkills.map((name) => [name, readSkill(name).body]));

for (const name of creativeSkills) {
  const metadata = fs.readFileSync(
    path.join(findSkillDir(name), "agents", "openai.yaml"),
    "utf8",
  );
  if (!metadata.includes("default_prompt:")) fail(`new skill lacks default_prompt: ${name}`);
}

for (const name of upstreamSkills) {
  const body = bodies[name];
  if (!body.includes(".studio/PROJECT.md")) {
    fail(`upstream skill lacks student-mode entry: ${name}`);
  }
}

const router = bodies["ask-matt"];
for (const name of allSkills.filter((name) => name !== "ask-matt")) {
  if (!router.includes(`/${name}`)) fail(`Ask Matt does not route to ${name}`);
}

const implement = bodies.implement;
for (const required of ["/tdd", "typechecking", "full test suite", "/code-review", "Commit your work"]) {
  if (!implement.includes(required)) fail(`implement contract lost: ${required}`);
}

const tdd = bodies.tdd;
for (const required of ["Red before green", "One slice at a time", "pre-agreed seams"]) {
  if (!tdd.includes(required)) fail(`TDD contract lost: ${required}`);
}

const grill = bodies["grill-with-docs"];
for (const required of ["/grilling", "/domain-modeling", "CONTEXT.md", "do not begin implementation"]) {
  if (!grill.includes(required)) fail(`grill-with-docs contract lost: ${required}`);
}

const projectFormat = fs.readFileSync(
  path.join(root, "skills", "creative", "student-creative-mode", "PROJECT-FORMAT.md"),
  "utf8",
);
for (const heading of [
  "我在做什么",
  "现在到哪一步",
  "已经完成",
  "本次要完成",
  "关键决定",
  "还没解决",
  "以后再做",
  "下一步",
]) {
  if (!projectFormat.includes(`## ${heading}`)) fail(`project state missing heading: ${heading}`);
}

const combined = Object.values(bodies).join("\n");
if (/Girl with dogs/i.test(combined)) fail("speech-recognition error remains in skills");
if (!bodies["student-creative-mode"].includes("at most three observable outcomes")) {
  fail("student mode lacks the three-outcome session limit");
}

const flowCases = JSON.parse(
  fs.readFileSync(path.join(root, "evals", "student-flow-cases.json"), "utf8"),
);
if (!Array.isArray(flowCases) || flowCases.length < 6) fail("student flow eval coverage is incomplete");
const caseIds = new Set();
for (const flowCase of flowCases) {
  if (!flowCase.id || caseIds.has(flowCase.id)) fail(`invalid or duplicate eval id: ${flowCase.id}`);
  caseIds.add(flowCase.id);
  if (!allSkills.includes(flowCase.expected_skill)) {
    fail(`eval routes to unknown skill: ${flowCase.id} -> ${flowCase.expected_skill}`);
  }
  if (!Array.isArray(flowCase.acceptance) || flowCase.acceptance.length < 3) {
    fail(`eval lacks acceptance criteria: ${flowCase.id}`);
  }
}

if (failures.length) {
  console.error(`Validation failed with ${failures.length} issue(s):`);
  for (const failure of failures) console.error(`- ${failure}`);
  process.exit(1);
}

console.log(`Validated ${allSkills.length} skills and ${flowCases.length} student-flow cases.`);
