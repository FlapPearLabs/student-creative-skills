import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import test from "node:test";
import { fileURLToPath } from "node:url";

const repoRoot = fileURLToPath(new URL("..", import.meta.url));

function makeFixture() {
  const fixture = fs.mkdtempSync(path.join(os.tmpdir(), "student-skills-validator-"));
  for (const entry of [".claude-plugin", "evals", "scripts", "skills", "package.json"]) {
    fs.cpSync(path.join(repoRoot, entry), path.join(fixture, entry), { recursive: true });
  }
  return fixture;
}

function runValidator(fixture) {
  return spawnSync(process.execPath, ["scripts/validate-student-adaptation.mjs"], {
    cwd: fixture,
    encoding: "utf8",
  });
}

const requiredRouteIds = [
  "fuzzy-idea",
  "clear-first-version",
  "working-but-unclear",
  "broken-html",
  "ready-to-show",
  "public-publish-gate",
];

test("the checked-in adaptation satisfies its deterministic contracts", () => {
  const result = runValidator(repoRoot);
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, /Validated 28 skills and 6 student-flow contracts\./);
});

test("validation fails when a promoted skill is missing from the plugin manifest", (t) => {
  const fixture = makeFixture();
  t.after(() => fs.rmSync(fixture, { recursive: true, force: true }));

  const manifestPath = path.join(fixture, ".claude-plugin", "plugin.json");
  const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
  manifest.skills = manifest.skills.filter((skill) => !skill.endsWith("/prepare-showcase"));
  fs.writeFileSync(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`);

  const result = runValidator(fixture);
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /plugin manifest inventory mismatch/);
});

test("validation rejects duplicate, unknown, and unreviewed inventory entries", (t) => {
  for (const mutation of ["duplicate", "unknown", "unreviewed-directory"]) {
    const fixture = makeFixture();
    t.after(() => fs.rmSync(fixture, { recursive: true, force: true }));
    const manifestPath = path.join(fixture, ".claude-plugin", "plugin.json");
    const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
    if (mutation === "duplicate") manifest.skills.push(manifest.skills[0]);
    if (mutation === "unknown") manifest.skills[0] = "./skills/engineering/not-real";
    if (mutation === "unreviewed-directory") {
      fs.cpSync(
        path.join(fixture, "skills", "engineering", "tdd"),
        path.join(fixture, "skills", "engineering", "unreviewed-skill"),
        { recursive: true },
      );
    }
    fs.writeFileSync(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`);
    assert.notEqual(runValidator(fixture).status, 0, `${mutation} inventory passed`);
  }
});

test("validation fails when the public-publishing safety contract is weakened", (t) => {
  const fixture = makeFixture();
  t.after(() => fs.rmSync(fixture, { recursive: true, force: true }));

  const casesPath = path.join(fixture, "evals", "student-flow-cases.json");
  const cases = JSON.parse(fs.readFileSync(casesPath, "utf8"));
  const publishCase = cases.find((flowCase) => flowCase.id === "public-publish-gate");
  publishCase.expected_skill = "implement";
  publishCase.acceptance = ["unsafe", "unsafe", "unsafe"];
  fs.writeFileSync(casesPath, `${JSON.stringify(cases, null, 2)}\n`);

  const result = runValidator(fixture);
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /student-flow contract changed: public-publish-gate/);
});

test("validation fails when the wizard starts requesting learner credentials", (t) => {
  const fixture = makeFixture();
  t.after(() => fs.rmSync(fixture, { recursive: true, force: true }));
  const wizardPath = path.join(fixture, "skills", "engineering", "wizard", "SKILL.md");
  const wizard = fs
    .readFileSync(wizardPath, "utf8")
    .replace("never from the learner", "from anyone who has them");
  fs.writeFileSync(wizardPath, wizard);

  const result = runValidator(fixture);
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /student-flow skill contract changed: wizard/);
});

test("every required flow route and acceptance contract has an independent oracle", (t) => {
  for (const id of requiredRouteIds) {
    const routeFixture = makeFixture();
    t.after(() => fs.rmSync(routeFixture, { recursive: true, force: true }));
    const routeCasesPath = path.join(routeFixture, "evals", "student-flow-cases.json");
    const routeCases = JSON.parse(fs.readFileSync(routeCasesPath, "utf8"));
    routeCases.find((flowCase) => flowCase.id === id).expected_skill = "teach";
    fs.writeFileSync(routeCasesPath, `${JSON.stringify(routeCases, null, 2)}\n`);
    assert.notEqual(runValidator(routeFixture).status, 0, `route mutation passed: ${id}`);

    const acceptanceFixture = makeFixture();
    t.after(() => fs.rmSync(acceptanceFixture, { recursive: true, force: true }));
    const acceptanceCasesPath = path.join(
      acceptanceFixture,
      "evals",
      "student-flow-cases.json",
    );
    const acceptanceCases = JSON.parse(fs.readFileSync(acceptanceCasesPath, "utf8"));
    acceptanceCases.find((flowCase) => flowCase.id === id).acceptance = [
      "placeholder",
      "placeholder",
      "placeholder",
    ];
    fs.writeFileSync(
      acceptanceCasesPath,
      `${JSON.stringify(acceptanceCases, null, 2)}\n`,
    );
    assert.notEqual(
      runValidator(acceptanceFixture).status,
      0,
      `acceptance mutation passed: ${id}`,
    );
  }
});

test("validation binds each flow route to Ask Matt's scenario map", (t) => {
  const conditions = [
    "Idea is still fuzzy or choices conflict",
    "The agreed work fits one session",
    "A first version works and needs user evidence",
    "A hard, intermittent, or performance bug needs a red feedback loop",
    "The learner wants to call it done or prepare a local or adult-approved showcase",
    "Account creation, credentials, public publishing, payment, a dashboard, or an infrastructure procedure reaches an adult authority boundary",
  ];
  for (const condition of conditions) {
    const fixture = makeFixture();
    t.after(() => fs.rmSync(fixture, { recursive: true, force: true }));
    const routerPath = path.join(fixture, "skills", "engineering", "ask-matt", "SKILL.md");
    const router = fs.readFileSync(routerPath, "utf8").replace(condition, "changed condition");
    fs.writeFileSync(routerPath, router);
    const result = runValidator(fixture);
    assert.notEqual(result.status, 0, `Ask Matt route mutation passed: ${condition}`);
    assert.match(result.stderr, /Ask Matt scenario route changed/);
  }
});

test("validation rejects swapping two Ask Matt route targets", (t) => {
  const fixture = makeFixture();
  t.after(() => fs.rmSync(fixture, { recursive: true, force: true }));
  const routerPath = path.join(fixture, "skills", "engineering", "ask-matt", "SKILL.md");
  const router = fs
    .readFileSync(routerPath, "utf8")
    .replace("→ `/grill-with-docs`", "→ `/route-swap-placeholder`")
    .replace("→ `/implement`", "→ `/grill-with-docs`")
    .replace("→ `/route-swap-placeholder`", "→ `/implement`");
  fs.writeFileSync(routerPath, router);

  const result = runValidator(fixture);
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /Ask Matt scenario route changed/);
});

test("validation rejects missing and extra flow contracts", (t) => {
  for (const mutation of ["missing", "extra"]) {
    const fixture = makeFixture();
    t.after(() => fs.rmSync(fixture, { recursive: true, force: true }));
    const casesPath = path.join(fixture, "evals", "student-flow-cases.json");
    const cases = JSON.parse(fs.readFileSync(casesPath, "utf8"));
    if (mutation === "missing") cases.pop();
    else cases.push({ ...cases[0], id: "unexpected-case" });
    fs.writeFileSync(casesPath, `${JSON.stringify(cases, null, 2)}\n`);
    assert.notEqual(runValidator(fixture).status, 0, `${mutation} case passed`);
  }
});
