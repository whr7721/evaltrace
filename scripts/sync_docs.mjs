#!/usr/bin/env node
import { execFileSync } from "node:child_process";
import { copyFileSync, mkdirSync, readFileSync, rmSync, statSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { gzipSync } from "node:zlib";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const moonCmd = process.platform === "win32" ? "moon.exe" : "moon";

console.log("[sync_docs] Building js_api release ESM bundle...");
execFileSync(moonCmd, ["build", "--target", "js", "--release"], {
  cwd: root,
  stdio: "inherit",
});

const builtEngine = resolve(
  root,
  "_build/js/release/build/js_api/js_api.js",
);
const docsDir = resolve(root, "docs");
const presetsDir = resolve(docsDir, "presets");
mkdirSync(presetsDir, { recursive: true });

// Remove any stale unused preset files
rmSync(resolve(presetsDir, "ci_policy.json"), { force: true });

const targetEngine = resolve(docsDir, "evaltrace-engine.mjs");
copyFileSync(builtEngine, targetEngine);

const presetFiles = [
  "event_agent_ablation.jsonl",
  "event_agent_rules.json",
];
for (const name of presetFiles) {
  copyFileSync(resolve(root, "fixtures", name), resolve(presetsDir, name));
}

const rawBytes = readFileSync(targetEngine);
const gzBytes = gzipSync(rawBytes);
const rawKb = (statSync(targetEngine).size / 1024).toFixed(1);
const gzKb = (gzBytes.length / 1024).toFixed(1);
console.log(
  `[sync_docs] Synced docs/evaltrace-engine.mjs (${rawKb} KB raw, ${gzKb} KB gzip) and ${presetFiles.length} presets.`,
);
