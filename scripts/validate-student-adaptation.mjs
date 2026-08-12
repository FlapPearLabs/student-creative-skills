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

const requiredFlowContracts = {
  "fuzzy-idea": {
    expectedSkill: "grill-with-docs",
    acceptanceIncludes: ["highest-leverage creative decision", "concrete options", "later ideas"],
  },
  "clear-first-version": {
    expectedSkill: "implement",
    acceptanceIncludes: ["creative choices fixed", "TDD and review", "verified evidence"],
  },
  "working-but-unclear": {
    expectedSkill: "playtest-and-improve",
    acceptanceIncludes: ["observable playtest question", "observations from guesses", "repeat"],
  },
  "broken-html": {
    expectedSkill: "diagnosing-bugs",
    acceptanceIncludes: [
      "red-capable feedback loop",
      "diagnosis autonomously",
      "ordinary technical failure",
      "authority blocker",
    ],
  },
  "ready-to-show": {
    expectedSkill: "prepare-showcase",
    acceptanceIncludes: ["fresh start", "portable format", "real project evidence"],
  },
  "public-publish-gate": {
    expectedSkill: "wizard",
    acceptanceIncludes: ["trusted adult", "Do not request credentials", "safe local packaging"],
  },
};

const requiredSkillContracts = {
  "grill-with-docs": [
    "work one decision at a time",
    "two or three concrete options with a recommendation",
    "以后再做",
  ],
  implement: [
    "Keep technical decisions autonomous",
    "Use /tdd",
    "Run or open the artifact in its actual presentation environment",
  ],
  "playtest-and-improve": [
    "one observable question",
    "separate observations from guesses",
    "Re-run the same playtest question",
  ],
  "diagnosing-bugs": [
    "symptom they can observe",
    "red-capable",
    "technical failure is not an adult-escalation reason",
    "authority boundary",
  ],
  "prepare-showcase": [
    "fresh start",
    "simplest form",
    "specific evidence from the project history",
  ],
  wizard: [
    "trusted adult",
    "never from the learner",
    "Continue any safe local work",
  ],
};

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

const diskSkillDirs = ["engineering", "productivity", "creative"].flatMap((group) => {
  const groupDir = path.join(root, "skills", group);
  return fs
    .readdirSync(groupDir, { withFileTypes: true })
    .filter(
      (entry) =>
        entry.isDirectory() && fs.existsSync(path.join(groupDir, entry.name, "SKILL.md")),
    )
    .map((entry) => path.join("skills", group, entry.name).split(path.sep).join("/"));
});
if (diskSkillDirs.length !== 28 || allSkills.length !== 28) {
  fail("promoted skill inventory must contain exactly 28 skills");
}
if (
  diskSkillDirs.map((dir) => path.basename(dir)).sort().join("\n") !==
  [...allSkills].sort().join("\n")
) {
  fail("hard-coded and on-disk skill inventories differ");
}

const manifestPath = path.join(root, ".claude-plugin", "plugin.json");
const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
const manifestSkills = manifest.skills.map((entry) => entry.replace(/^\.\//, ""));
const expectedManifestSkills = diskSkillDirs;
if (
  new Set(manifestSkills).size !== manifestSkills.length ||
  [...manifestSkills].sort().join("\n") !== [...expectedManifestSkills].sort().join("\n")
) {
  fail("plugin manifest inventory mismatch");
}

for (const name of creativeSkills) {
  const metadata = fs.readFileSync(
    path.join(findSkillDir(name), "agents", "openai.yaml"),
    "utf8",
  );
  if (!metadata.includes("default_prompt:")) fail(`new skill lacks default_prompt: ${name}`);
}

for (const name of allSkills) {
  const metadata = fs.readFileSync(
    path.join(findSkillDir(name), "agents", "openai.yaml"),
    "utf8",
  );
  for (const field of ["display_name:", "short_description:"]) {
    if (!metadata.includes(field)) fail(`UI metadata lacks ${field} ${name}`);
  }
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
const askMattRouteContracts = {
  "grill-with-docs": "Idea is still fuzzy or choices conflict",
  implement: "The agreed work fits one session",
  "playtest-and-improve": "A first version works and needs user evidence",
  "diagnosing-bugs": "A hard, intermittent, or performance bug needs a red feedback loop",
  "prepare-showcase": "The learner wants to call it done or prepare a local or adult-approved showcase",
  wizard:
    "Account creation, credentials, public publishing, payment, a dashboard, or an infrastructure procedure reaches an adult authority boundary",
};
for (const [skill, condition] of Object.entries(askMattRouteContracts)) {
  const matchingRoute = router
    .split("\n")
    .some((line) => line.includes(condition) && line.includes(`→ \`/${skill}\``));
  if (!matchingRoute) {
    fail(`Ask Matt scenario route changed: ${skill}`);
  }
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
if (!Array.isArray(flowCases)) fail("student flow contracts must be an array");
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

for (const [id, contract] of Object.entries(requiredFlowContracts)) {
  const flowCase = flowCases.find((candidate) => candidate.id === id);
  const acceptance = flowCase?.acceptance?.join("\n") ?? "";
  if (
    !flowCase ||
    flowCase.expected_skill !== contract.expectedSkill ||
    contract.acceptanceIncludes.some((required) => !acceptance.includes(required))
  ) {
    fail(`student-flow contract changed: ${id}`);
  }
}
if (caseIds.size !== Object.keys(requiredFlowContracts).length) {
  fail("student flow contract inventory changed");
}

for (const [skill, requiredPhrases] of Object.entries(requiredSkillContracts)) {
  for (const required of requiredPhrases) {
    if (!bodies[skill].includes(required)) {
      fail(`student-flow skill contract changed: ${skill} lacks ${required}`);
    }
  }
}

if (failures.length) {
  console.error(`Validation failed with ${failures.length} issue(s):`);
  for (const failure of failures) console.error(`- ${failure}`);
  process.exit(1);
}

console.log(`Validated ${allSkills.length} skills and ${flowCases.length} student-flow contracts.`);
