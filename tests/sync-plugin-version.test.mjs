import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import test from "node:test";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const script = path.join(root, "scripts", "sync-plugin-version.mjs");

function makeFixture(pluginVersion = "0.1.0") {
  const fixture = fs.mkdtempSync(path.join(os.tmpdir(), "student-skills-version-"));
  fs.mkdirSync(path.join(fixture, ".claude-plugin"));
  fs.writeFileSync(path.join(fixture, "package.json"), '{"version":"0.2.0"}\n');
  fs.writeFileSync(
    path.join(fixture, ".claude-plugin", "plugin.json"),
    `${JSON.stringify({ name: "student-creative-skills", version: pluginVersion }, null, 2)}\n`,
  );
  return fixture;
}

function run(fixture, ...args) {
  return spawnSync(process.execPath, [script, ...args], { cwd: fixture, encoding: "utf8" });
}

function runCommand(command, args, cwd) {
  return spawnSync(command, args, { cwd, encoding: "utf8" });
}

test("version check rejects package and plugin drift", (t) => {
  const fixture = makeFixture();
  t.after(() => fs.rmSync(fixture, { recursive: true, force: true }));

  const result = run(fixture, "--check");
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /plugin version 0\.1\.0 does not match package version 0\.2\.0/);
});

test("version sync updates the plugin manifest", (t) => {
  const fixture = makeFixture();
  t.after(() => fs.rmSync(fixture, { recursive: true, force: true }));

  const result = run(fixture);
  assert.equal(result.status, 0, result.stderr);
  const manifest = JSON.parse(
    fs.readFileSync(path.join(fixture, ".claude-plugin", "plugin.json"), "utf8"),
  );
  assert.equal(manifest.version, "0.2.0");
});

test("the checked-in package and plugin versions match", () => {
  const result = run(root, "--check");
  assert.equal(result.status, 0, result.stderr);
});

test("Changesets is configured to version the private plugin package", () => {
  const config = JSON.parse(
    fs.readFileSync(path.join(root, ".changeset", "config.json"), "utf8"),
  );
  assert.deepEqual(config.privatePackages, { version: true, tag: false });
  assert.equal(config.baseBranch, "main");
});

test("a patch changeset keeps package, lockfile, and plugin versions aligned", (t) => {
  const fixture = fs.mkdtempSync(path.join(os.tmpdir(), "student-skills-changeset-"));
  t.after(() => fs.rmSync(fixture, { recursive: true, force: true }));
  for (const entry of ["package.json", "package-lock.json", ".changeset", ".claude-plugin"]) {
    fs.cpSync(path.join(root, entry), path.join(fixture, entry), { recursive: true });
  }
  fs.writeFileSync(
    path.join(fixture, ".changeset", "test-patch.md"),
    '---\n"student-creative-skills": patch\n---\n\nTest release.\n',
  );

  for (const args of [
    ["init", "-q"],
    ["config", "user.name", "Contract Test"],
    ["config", "user.email", "contract@example.invalid"],
    ["add", "."],
    ["commit", "-qm", "fixture"],
  ]) {
    const result = runCommand("git", args, fixture);
    assert.equal(result.status, 0, result.stderr);
  }

  const changeset = runCommand(
    path.join(root, "node_modules", ".bin", "changeset"),
    ["version"],
    fixture,
  );
  assert.equal(changeset.status, 0, changeset.stderr);
  const sync = run(fixture);
  assert.equal(sync.status, 0, sync.stderr);

  const packageJson = JSON.parse(fs.readFileSync(path.join(fixture, "package.json"), "utf8"));
  const lockfile = JSON.parse(fs.readFileSync(path.join(fixture, "package-lock.json"), "utf8"));
  const plugin = JSON.parse(
    fs.readFileSync(path.join(fixture, ".claude-plugin", "plugin.json"), "utf8"),
  );
  assert.equal(packageJson.version, "0.1.1");
  assert.equal(lockfile.packages[""].version, "0.1.1");
  assert.equal(plugin.version, "0.1.1");
  assert.equal(fs.existsSync(path.join(fixture, ".changeset", "test-patch.md")), false);
});
