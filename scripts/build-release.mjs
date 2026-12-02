import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const distDir = path.join(rootDir, "dist");
const nsisDir = path.join(rootDir, "src-tauri", "target", "release", "bundle", "nsis");
const tauriBin = path.join(
  rootDir,
  "node_modules",
  ".bin",
  process.platform === "win32" ? "tauri.cmd" : "tauri"
);

const res = spawnSync(`"${tauriBin}" build --bundles nsis`, {
  cwd: rootDir,
  stdio: "inherit",
  shell: true,
});

if (res.status !== 0) {
  process.exit(res.status ?? 1);
}

if (!fs.existsSync(nsisDir)) {
  console.error(`NSIS bundle directory not found: ${nsisDir}`);
  process.exit(1);
}

const installers = fs
  .readdirSync(nsisDir)
  .filter((name) => name.toLowerCase().endsWith("-setup.exe"))
  .map((name) => {
    const full = path.join(nsisDir, name);
    return { name, full, mtimeMs: fs.statSync(full).mtimeMs };
  })
  .sort((a, b) => b.mtimeMs - a.mtimeMs);

if (installers.length === 0) {
  console.error(`No *-setup.exe found in ${nsisDir}`);
  process.exit(1);
}

fs.mkdirSync(distDir, { recursive: true });
const pkg = JSON.parse(fs.readFileSync(path.join(rootDir, "package.json"), "utf8"));
const outName = `KM-VPN-${pkg.version}-setup.exe`;
const outPath = path.join(distDir, outName);

fs.copyFileSync(installers[0].full, outPath);
const sizeMb = (fs.statSync(outPath).size / (1024 * 1024)).toFixed(2);
console.log(`\nSetup installer ready in dist: ${outPath} (${sizeMb} MB)`);
