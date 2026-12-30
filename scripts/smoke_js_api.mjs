#!/usr/bin/env node
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { gzipSync } from "node:zlib";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const freshPath = resolve(root, "_build/js/release/build/js_api/js_api.js");
const docsEnginePath = resolve(root, "docs/evaltrace-engine.mjs");

function normalizeLf(s) {
  return s.replace(/\r\n/g, "\n");
}

// 1. Static browser purity + bundle size guard
const engineSrc = readFileSync(docsEnginePath, "utf8");
const rawKb = Buffer.byteLength(engineSrc, "utf8") / 1024;
const gzKb = gzipSync(Buffer.from(engineSrc, "utf8")).length / 1024;
console.log(
  `[smoke] docs/evaltrace-engine.mjs: ${rawKb.toFixed(1)} KB raw, ${gzKb.toFixed(1)} KB gzip`,
);
assert.ok(rawKb < 1200, `Unexpected bundle bloat: ${rawKb.toFixed(1)} KB`);
assert.ok(!/from\s+["']node:/i.test(engineSrc), "Found node: import in browser bundle");
assert.ok(!/\brequire\s*\(/.test(engineSrc), "Found require() in browser bundle");
assert.ok(!/\bprocess\.argv\b/.test(engineSrc), "Found process.argv in browser bundle");
assert.ok(!/\bfs\.readFile/.test(engineSrc), "Found fs.readFile in browser bundle");

// 2. Dynamic ESM import of both fresh build & committed docs engine
const freshMod = await import(pathToFileURL(freshPath).href);
const docsMod = await import(pathToFileURL(docsEnginePath).href);
for (const [label, mod] of [
  ["fresh", freshMod],
  ["docs", docsMod],
]) {
  assert.equal(typeof mod.evaltrace_version, "function", `${label}: missing evaltrace_version`);
  assert.equal(
    typeof mod.evaltrace_sample_coding_jsonl,
    "function",
    `${label}: missing evaltrace_sample_coding_jsonl`,
  );
  assert.equal(typeof mod.evaltrace_run_json, "function", `${label}: missing evaltrace_run_json`);
}
assert.equal(freshMod.evaltrace_version(), docsMod.evaltrace_version());
assert.equal(
  freshMod.evaltrace_sample_coding_jsonl(),
  docsMod.evaltrace_sample_coding_jsonl(),
);

// 3. Preset LF-normalized parity with fixtures/
const presetNames = [
  "event_agent_ablation.jsonl",
  "event_agent_rules.json",
];
for (const name of presetNames) {
  const fixText = normalizeLf(readFileSync(resolve(root, "fixtures", name), "utf8"));
  const docText = normalizeLf(readFileSync(resolve(root, "docs/presets", name), "utf8"));
  assert.equal(
    fixText,
    docText,
    `docs/presets/${name} is out of sync with fixtures/${name}; run: node scripts/sync_docs.mjs`,
  );
}

// 4. Dual-preset end-to-end checks + fresh vs docs output parity
const codingJsonl = docsMod.evaltrace_sample_coding_jsonl();
const ciPolicyJson = readFileSync(resolve(root, "fixtures/ci_policy.json"), "utf8");
const formats = ["html", "md", "json", "text", "csv", "comparison_csv", "samples_csv", "junit"];

for (const fmt of formats) {
  const req = JSON.stringify({
    jsonl: codingJsonl,
    policy_json: ciPolicyJson,
    baseline_arm: "plan_act",
    candidate_arm: "self_repair",
    format: fmt,
  });
  const freshOut = freshMod.evaltrace_run_json(req);
  const docsOut = docsMod.evaltrace_run_json(req);
  assert.equal(
    freshOut,
    docsOut,
    `docs/evaltrace-engine.mjs output diverged from fresh build on format=${fmt}; run: node scripts/sync_docs.mjs`,
  );
  const resp = JSON.parse(docsOut);
  assert.equal(resp.ok, true);
  assert.equal(resp.summary.overall_cases, 60);
  assert.equal(resp.summary.gate_passed, true);
  assert.ok(resp.rendered.length > 0, `empty rendered output for format=${fmt}`);
}

const eventJsonl = readFileSync(resolve(root, "docs/presets/event_agent_ablation.jsonl"), "utf8");
const eventRules = readFileSync(resolve(root, "docs/presets/event_agent_rules.json"), "utf8");

const evOffReq = JSON.stringify({
  jsonl: eventJsonl,
  baseline_arm: "direct_push",
  candidate_arm: "dual_lane_router",
  format: "html",
});
const evOnReq = JSON.stringify({
  jsonl: eventJsonl,
  rules_json: eventRules,
  baseline_arm: "direct_push",
  candidate_arm: "dual_lane_router",
  format: "html",
});

const evOffFresh = freshMod.evaltrace_run_json(evOffReq);
const evOffDocs = docsMod.evaltrace_run_json(evOffReq);
assert.equal(evOffFresh, evOffDocs, "Event preset (rules off) diverged from fresh build");

const evOnFresh = freshMod.evaltrace_run_json(evOnReq);
const evOnDocs = docsMod.evaltrace_run_json(evOnReq);
assert.equal(evOnFresh, evOnDocs, "Event preset (rules on) diverged from fresh build");

const evOff = JSON.parse(evOffDocs);
const evOn = JSON.parse(evOnDocs);
assert.equal(evOff.ok, true);
assert.equal(evOn.ok, true);
assert.equal(evOn.summary.overall_cases, 372);
assert.ok(evOff.summary.overall_categories.E4_RUNTIME_OR_SYNTAX > 0);
assert.equal(evOn.summary.overall_categories.E4_RUNTIME_OR_SYNTAX, 0);
assert.equal(
  evOn.summary.overall_categories.E5_TOOL_OR_TIMEOUT +
    evOn.summary.overall_categories.E3_LOGIC_OR_BOUNDARY,
  evOn.summary.overall_failed,
);

// 5. Error-stage parity between fresh build and committed docs bundle
const errorCases = [
  JSON.stringify({ jsonl: "", unknown_key: 1 }),
  JSON.stringify({ jsonl: "", format: "pdf", rules_json: "{bad" }),
  JSON.stringify({ jsonl: "", rules_json: "{bad" }),
  JSON.stringify({ jsonl: "", policy_json: '{"min_pass_rate":1.5}' }),
];
for (const errReq of errorCases) {
  const fErr = freshMod.evaltrace_run_json(errReq);
  const dErr = docsMod.evaltrace_run_json(errReq);
  assert.equal(fErr, dErr, `Error-path output diverged on ${errReq}`);
  const parsed = JSON.parse(dErr);
  assert.equal(parsed.ok, false);
}

// 6. Verify numeric ID + SWE-bench field aliases via JS engine
const mixedReq = JSON.stringify({
  jsonl:
    '{"instance_id":"swe-1","model":"base","resolved":false,"error":"SyntaxError"}\n{"id":42,"model":"cand","correct":true}',
  format: "text",
});
const mixedResp = JSON.parse(docsMod.evaltrace_run_json(mixedReq));
assert.equal(mixedResp.ok, true, "Mixed framework JSONL failed in JS engine");
assert.equal(mixedResp.summary.total_records, 2);
assert.equal(mixedResp.summary.overall_passed, 1);

// 7. Host playground security & zero-CDN scan
for (const rel of ["docs/index.html", "docs/app.js", "docs/style.css"]) {
  const text = readFileSync(resolve(root, rel), "utf8");
  assert.ok(!/\binnerHTML\b/.test(text), `Forbidden innerHTML found in ${rel}`);
  assert.ok(!/\bouterHTML\b/.test(text), `Forbidden outerHTML found in ${rel}`);
  assert.ok(!/\binsertAdjacentHTML\b/.test(text), `Forbidden insertAdjacentHTML found in ${rel}`);
  assert.ok(!/\bdocument\.write\b/.test(text), `Forbidden document.write found in ${rel}`);
  assert.ok(!/<script[^>]+src=["']https?:\/\//i.test(text), `External script CDN found in ${rel}`);
  assert.ok(!/<link[^>]+href=["']https?:\/\//i.test(text), `External stylesheet CDN found in ${rel}`);
}

console.log("[smoke] All JS engine, dual-preset, error-stage parity, and host security checks PASSED.");
