import fs from "node:fs";
import path from "node:path";
import process from "node:process";

const checkOnly = process.argv.slice(2).includes("--check");
const unknownArgs = process.argv.slice(2).filter((arg) => arg !== "--check");
if (unknownArgs.length) {
  console.error(`Unknown argument(s): ${unknownArgs.join(", ")}`);
  process.exit(2);
}

const root = process.cwd();
const packagePath = path.join(root, "package.json");
const manifestPath = path.join(root, ".claude-plugin", "plugin.json");
const lockfilePath = path.join(root, "package-lock.json");
const packageJson = JSON.parse(fs.readFileSync(packagePath, "utf8"));
const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
const lockfileText = fs.existsSync(lockfilePath) ? fs.readFileSync(lockfilePath, "utf8") : null;
const lockfile = lockfileText ? JSON.parse(lockfileText) : null;
const lockfileIndent = lockfileText?.includes('\n  "') ? 2 : 0;

if (checkOnly) {
  if (manifest.version !== packageJson.version) {
    console.error(
      `plugin version ${manifest.version} does not match package version ${packageJson.version}`,
    );
    process.exit(1);
  }
  if (
    lockfile &&
    (lockfile.version !== packageJson.version ||
      lockfile.packages?.[""]?.version !== packageJson.version)
  ) {
    console.error(`package-lock version does not match package version ${packageJson.version}`);
    process.exit(1);
  }
  console.log(`Plugin version ${manifest.version} matches package version.`);
  process.exit(0);
}

manifest.version = packageJson.version;
fs.writeFileSync(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`);
if (lockfile) {
  lockfile.version = packageJson.version;
  if (lockfile.packages?.[""]) lockfile.packages[""].version = packageJson.version;
  fs.writeFileSync(lockfilePath, `${JSON.stringify(lockfile, null, lockfileIndent)}\n`);
}
console.log(`Synced plugin and lockfile versions to ${packageJson.version}.`);
