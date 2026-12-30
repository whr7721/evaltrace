import {
  evaltrace_run_json,
  evaltrace_sample_coding_jsonl,
  evaltrace_version,
} from "./evaltrace-engine.mjs";

const DEFAULT_RULES_JSON = JSON.stringify(
  {
    extends_default: true,
    rules: [],
  },
  null,
  2,
);

const MAX_EDITABLE_JSONL_CHARS = 400000;

const CATEGORIES = [
  { code: "E1_PATH_OR_INPUT", label: "E1 Path", color: "#2563eb" },
  { code: "E2_FIXTURE_OVERFIT", label: "E2 Overfit", color: "#b45309" },
  { code: "E3_LOGIC_OR_BOUNDARY", label: "E3 Logic", color: "#7c3aed" },
  { code: "E4_RUNTIME_OR_SYNTAX", label: "E4 Runtime", color: "#dc2626" },
  { code: "E5_TOOL_OR_TIMEOUT", label: "E5 Tool/Timeout", color: "#0e7490" },
  { code: "E6_CHECKER_OR_HARNESS", label: "E6 Harness", color: "#475569" },
];

const MIXED_FRAMEWORK_PRESET_JSONL = [
  '{"instance_id":"django__django-11099","model":"agent_v1","resolved":false,"latency_ms":18400,"usage":{"prompt_tokens":4100,"completion_tokens":820,"cost_usd":0.015},"error":"FileNotFoundError: No such file or directory: \'fixture_patch.diff\'"}',
  '{"instance_id":"django__django-11099","model":"agent_v2","resolved":true,"latency_ms":11200,"usage":{"prompt_tokens":3400,"completion_tokens":610,"cost_usd":0.012},"output":"All 4 pytest assertions passed"}',
  '{"id":101,"model":"agent_v1","correct":false,"latency_ms":2450,"usage":{"total_tokens":1450,"total_cost":0.004},"output":"Expected JSON array, got malformed trailing comma"}',
  '{"id":101,"model":"agent_v2","correct":true,"latency_ms":1890,"usage":{"total_tokens":1280,"total_cost":0.0035},"output":"[1, 2, 3]"}',
  '{"sample_id":204,"model":"agent_v1","outcome":"timeout","duration_ms":30012,"usage":{"total_tokens":6200,"cost":0.021},"error":"HTTP 429 Too Many Requests: upstream rate limit"}',
  '{"sample_id":204,"model":"agent_v2","outcome":"passed","duration_ms":4320,"usage":{"total_tokens":2100,"cost":0.007},"output":"retried with backoff and succeeded"}',
  '{corrupted_jsonl_chunk_truncated_by_worker_crash',
  '{"instance_id":"sympy__sympy-18057","model":"agent_v1","resolved":false,"latency_ms":9500,"usage":{"total_tokens":2900,"cost_usd":0.009},"error":"TypeError: cannot unpack non-iterable NoneType object"}',
  '{"instance_id":"sympy__sympy-18057","model":"agent_v2","resolved":false,"latency_ms":8900,"usage":{"total_tokens":2750,"cost_usd":0.0085},"output":"AssertionError: simplify(expr) != 0 on boundary x=0"}',
].join("\n");

const FORMAT_META = {
  html: { ext: "html", mime: "text/html;charset=utf-8", filename: "evaltrace-report.html" },
  md: { ext: "md", mime: "text/markdown;charset=utf-8", filename: "evaltrace-report.md" },
  text: { ext: "txt", mime: "text/plain;charset=utf-8", filename: "evaltrace-report.txt" },
  json: { ext: "json", mime: "application/json;charset=utf-8", filename: "evaltrace-report.json" },
  csv: { ext: "csv", mime: "text/csv;charset=utf-8", filename: "evaltrace-arms.csv" },
  comparison_csv: { ext: "csv", mime: "text/csv;charset=utf-8", filename: "evaltrace-diff.csv" },
  samples_csv: { ext: "csv", mime: "text/csv;charset=utf-8", filename: "evaltrace-samples.csv" },
  junit: { ext: "xml", mime: "application/xml;charset=utf-8", filename: "evaltrace-junit.xml" },
};

const el = {
  engineBadge: document.getElementById("engine-badge"),
  perfBadge: document.getElementById("perf-badge"),
  gateStatusPill: document.getElementById("gate-status-pill"),
  themeToggle: document.getElementById("theme-toggle"),
  globalWarning: document.getElementById("global-warning"),
  globalError: document.getElementById("global-error"),
  presetCoding: document.getElementById("preset-coding"),
  presetEvent: document.getElementById("preset-event"),
  presetMixed: document.getElementById("preset-mixed"),
  applyRulesToggle: document.getElementById("apply-rules-toggle"),
  categoryStrip: document.getElementById("category-strip"),
  dropzone: document.getElementById("dropzone"),
  fileInput: document.getElementById("file-input"),
  pickFileBtn: document.getElementById("pick-file-btn"),
  datasetLabel: document.getElementById("dataset-label"),
  datasetStats: document.getElementById("dataset-stats"),
  jsonlTruncNote: document.getElementById("jsonl-trunc-note"),
  jsonlInput: document.getElementById("jsonl-input"),
  rulesInput: document.getElementById("rules-input"),
  rulesError: document.getElementById("rules-error"),
  formatRulesBtn: document.getElementById("format-rules-btn"),
  resetRulesBtn: document.getElementById("reset-rules-btn"),
  baselineSelect: document.getElementById("baseline-select"),
  candidateSelect: document.getElementById("candidate-select"),
  targetArmSelect: document.getElementById("target-arm-select"),
  gateEnabled: document.getElementById("gate-enabled"),
  gateControls: document.getElementById("gate-controls"),
  useMinPass: document.getElementById("use-min-pass"),
  minPassRate: document.getElementById("min-pass-rate"),
  minPassVal: document.getElementById("min-pass-val"),
  useMaxReg: document.getElementById("use-max-reg"),
  maxRegressions: document.getElementById("max-regressions"),
  useMaxErr: document.getElementById("use-max-err"),
  maxRuntimeErr: document.getElementById("max-runtime-err"),
  maxErrVal: document.getElementById("max-err-val"),
  useMaxParse: document.getElementById("use-max-parse"),
  maxParseErrors: document.getElementById("max-parse-errors"),
  useMinTask: document.getElementById("use-min-task"),
  minTaskPass: document.getElementById("min-task-pass"),
  minTaskVal: document.getElementById("min-task-val"),
  useMaxOverfit: document.getElementById("use-max-overfit"),
  maxOverfit: document.getElementById("max-overfit"),
  useMaxP95: document.getElementById("use-max-p95"),
  maxP95: document.getElementById("max-p95"),
  useMinDelta: document.getElementById("use-min-delta"),
  minNetDelta: document.getElementById("min-net-delta"),
  maxSamples: document.getElementById("max-samples"),
  policyError: document.getElementById("policy-error"),
  copyCliBtn: document.getElementById("copy-cli-btn"),
  copyPolicyBtn: document.getElementById("copy-policy-btn"),
  formatTabs: document.getElementById("format-tabs"),
  openHtmlBtn: document.getElementById("open-html-btn"),
  copyOutputBtn: document.getElementById("copy-output-btn"),
  downloadOutputBtn: document.getElementById("download-output-btn"),
  htmlPreview: document.getElementById("html-preview"),
  codePreview: document.getElementById("code-preview"),
  codePreviewText: document.getElementById("code-preview-text"),
};

const state = {
  activePreset: "coding",
  activeFormat: "html",
  jsonl: "",
  jsonlPreviewTruncated: false,
  rulesBackup: DEFAULT_RULES_JSON,
  knownArms: [],
  cacheFingerprint: "",
  renderCache: new Map(),
  lastRenderedText: "",
  lastPerfText: "Ready",
  debounceMs: 200,
  timerId: null,
  loadToken: 0,
  eventPresetCache: null,
  reportTitle: "EvalTrace Audit Report — Coding Agent",
};

function getEffectiveTheme() {
  const cur = document.documentElement.getAttribute("data-theme");
  if (cur === "dark" || cur === "light") return cur;
  const prefersDark =
    window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  return prefersDark ? "dark" : "light";
}

function syncIframeTheme(theme) {
  try {
    if (el.htmlPreview && el.htmlPreview.contentWindow) {
      el.htmlPreview.contentWindow.postMessage(
        { type: "evaltrace-set-theme", theme },
        "*",
      );
    }
  } catch (_) {}
}

function injectThemeIntoHtml(html, theme) {
  if (!html || !theme) return html;
  return html.replace('<html lang="en">', `<html lang="en" data-theme="${theme}">`);
}

function setupTheme() {
  const root = document.documentElement;
  try {
    const saved = localStorage.getItem("evaltrace-playground-theme");
    if (saved === "dark" || saved === "light") {
      root.setAttribute("data-theme", saved);
    }
  } catch (_) {}

  const syncAria = () => {
    const isDark = getEffectiveTheme() === "dark";
    el.themeToggle.setAttribute("aria-pressed", isDark ? "true" : "false");
  };
  syncAria();

  el.themeToggle.addEventListener("click", () => {
    const next = getEffectiveTheme() === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try {
      localStorage.setItem("evaltrace-playground-theme", next);
    } catch (_) {}
    syncAria();
    syncIframeTheme(next);
  });

  el.htmlPreview.addEventListener("load", () => {
    syncIframeTheme(getEffectiveTheme());
  });
}

function fallbackCopy(text, done) {
  try {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(ta);
    done(ok);
  } catch (_) {
    done(false);
  }
}

function copyWithFeedback(text, btn) {
  const orig = btn.getAttribute("data-label") || "Copy";
  if (btn._copyTimer) {
    window.clearTimeout(btn._copyTimer);
  }
  const done = (ok) => {
    btn.textContent = ok ? "Copied" : "Failed";
    btn._copyTimer = window.setTimeout(() => {
      btn.textContent = orig;
      btn._copyTimer = null;
    }, 1200);
  };
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(
      () => done(true),
      () => fallbackCopy(text, done),
    );
    return;
  }
  fallbackCopy(text, done);
}

function setBanner(node, msg) {
  if (!msg) {
    node.hidden = true;
    node.textContent = "";
  } else {
    node.hidden = false;
    node.textContent = msg;
  }
}

function cancelPendingAnalysis() {
  if (state.timerId !== null) {
    window.clearTimeout(state.timerId);
    state.timerId = null;
  }
}

function setJsonlContent(text, label) {
  state.jsonl = text;
  const truncated = text.length > MAX_EDITABLE_JSONL_CHARS;
  state.jsonlPreviewTruncated = truncated;
  el.jsonlInput.readOnly = truncated;
  el.jsonlTruncNote.hidden = !truncated;
  el.jsonlInput.value = truncated ? text.slice(0, MAX_EDITABLE_JSONL_CHARS) : text;
  updateDatasetMeta(label, text);
}

function updateDatasetMeta(label, text) {
  el.datasetLabel.textContent = label;
  const lines = text.length === 0 ? 0 : text.split(/\r?\n/).filter((l) => l.trim().length > 0).length;
  const kb = (new Blob([text]).size / 1024).toFixed(1);
  el.datasetStats.textContent = `${lines} lines · ${kb} KB`;
}

function clampInt(val, min, max, fallback) {
  const n = Number.parseInt(String(val), 10);
  if (!Number.isFinite(n)) return fallback;
  return Math.max(min, Math.min(max, n));
}

function clampFloat(val, min, fallback) {
  const n = Number.parseFloat(String(val));
  if (!Number.isFinite(n)) return fallback;
  return Math.max(min, n);
}

function buildPolicyObject() {
  if (!el.gateEnabled.checked) {
    return null;
  }
  const policy = { base: "empty" };
  const targetArm = el.targetArmSelect.value;
  if (targetArm) {
    policy.target_arm = targetArm;
  }
  if (el.useMinPass.checked) {
    policy.min_pass_rate = Number((Number(el.minPassRate.value) / 100).toFixed(2));
  }
  if (el.useMaxReg.checked) {
    policy.max_regressions = clampInt(el.maxRegressions.value, 0, 1000, 0);
  }
  if (el.useMaxErr.checked) {
    policy.max_runtime_error_rate = Number((Number(el.maxRuntimeErr.value) / 100).toFixed(2));
  }
  if (el.useMaxParse.checked) {
    policy.max_parse_errors = clampInt(el.maxParseErrors.value, 0, 1000, 0);
  }
  if (el.useMinTask.checked) {
    policy.min_task_pass_rate = Number((Number(el.minTaskPass.value) / 100).toFixed(2));
  }
  if (el.useMaxOverfit.checked) {
    policy.max_overfit_tasks = clampInt(el.maxOverfit.value, 0, 1000, 0);
  }
  if (el.useMaxP95.checked) {
    policy.max_p95_latency_sec = clampFloat(el.maxP95.value, 0, 0);
  }
  if (el.useMinDelta.checked) {
    const d = Number.parseInt(el.minNetDelta.value, 10);
    policy.min_net_case_delta = Number.isFinite(d) ? d : 0;
  }
  return policy;
}

function populateArmSelect(selectNode, arms, autoLabel, preserveValue) {
  const current = preserveValue !== undefined ? preserveValue : selectNode.value;
  while (selectNode.firstChild) {
    selectNode.removeChild(selectNode.firstChild);
  }
  const autoOpt = document.createElement("option");
  autoOpt.value = "";
  autoOpt.textContent = autoLabel;
  selectNode.appendChild(autoOpt);

  for (const arm of arms) {
    const opt = document.createElement("option");
    opt.value = arm;
    opt.textContent = arm;
    selectNode.appendChild(opt);
  }
  if (current && arms.includes(current)) {
    selectNode.value = current;
  } else {
    selectNode.value = "";
  }
}

function clearArmSelections() {
  populateArmSelect(el.baselineSelect, [], "Auto (penultimate)", "");
  populateArmSelect(el.candidateSelect, [], "Auto (final)", "");
  populateArmSelect(el.targetArmSelect, [], "Auto (candidate/last)", "");
  state.knownArms = [];
}

function renderCategoryStrip(categories) {
  while (el.categoryStrip.firstChild) {
    el.categoryStrip.removeChild(el.categoryStrip.firstChild);
  }
  for (const c of CATEGORIES) {
    const count = categories && typeof categories[c.code] === "number" ? categories[c.code] : 0;
    const pill = document.createElement("span");
    pill.className = count > 0 ? "cat-pill" : "cat-pill cat-pill-dim";
    pill.style.background = c.color;
    pill.textContent = `${c.label}: ${count}`;
    el.categoryStrip.appendChild(pill);
  }
}

function updateGatePill(summary) {
  if (!summary || !summary.gate_evaluated) {
    el.gateStatusPill.hidden = true;
    return;
  }
  el.gateStatusPill.hidden = false;
  if (summary.gate_passed) {
    el.gateStatusPill.className = "pill pill-good";
    el.gateStatusPill.textContent = `GATE PASS (${summary.gate_checked_rules} checks)`;
  } else {
    el.gateStatusPill.className = "pill pill-bad";
    el.gateStatusPill.textContent = `GATE FAIL (${summary.gate_violations} violation${summary.gate_violations === 1 ? "" : "s"})`;
  }
}

function syncFormatTabs(activeFmt) {
  const tabButtons = Array.from(el.formatTabs.querySelectorAll(".tab-btn"));
  for (const b of tabButtons) {
    const active = b.getAttribute("data-format") === activeFmt;
    b.classList.toggle("active", active);
    b.setAttribute("aria-selected", active ? "true" : "false");
  }
}

function computeBasePayload() {
  const rulesText = el.applyRulesToggle.checked ? el.rulesInput.value.trim() : "";
  const policyObj = buildPolicyObject();
  const maxSamples = clampInt(el.maxSamples.value, 0, 200, 8);
  return {
    jsonl: state.jsonl,
    rules_json: rulesText.length > 0 ? rulesText : null,
    policy_json: policyObj ? JSON.stringify(policyObj) : null,
    baseline_arm: el.baselineSelect.value || null,
    candidate_arm: el.candidateSelect.value || null,
    max_samples: maxSamples,
    title: state.reportTitle,
    suite_name: "evaltrace",
  };
}

function runAnalysis(forceResetArms = false, didRetry = false) {
  // Always clear stale arm selections BEFORE computing payload on dataset switch.
  if (forceResetArms) {
    clearArmSelections();
  }

  const sentBaseline = el.baselineSelect.value;
  const sentCandidate = el.candidateSelect.value;
  const sentTarget = el.targetArmSelect.value;

  const basePayload = computeBasePayload();
  const fingerprint = JSON.stringify(basePayload);
  if (fingerprint !== state.cacheFingerprint) {
    state.cacheFingerprint = fingerprint;
    state.renderCache.clear();
  }

  const fmt = state.activeFormat;
  const cached = state.renderCache.get(fmt);
  if (cached) {
    displayResult(cached, 0, true);
    return true;
  }

  const requestStr = JSON.stringify({ ...basePayload, format: fmt });
  const t0 = performance.now();
  const rawResp = evaltrace_run_json(requestStr);
  const elapsedMs = performance.now() - t0;
  const resp = JSON.parse(rawResp);

  el.rulesInput.classList.remove("has-error");
  setBanner(el.rulesError, "");
  setBanner(el.policyError, "");
  setBanner(el.globalError, "");

  if (!resp.ok) {
    if (resp.error_stage === "rules") {
      el.rulesInput.classList.add("has-error");
      setBanner(el.rulesError, `Rules error: ${resp.error}`);
    } else if (resp.error_stage === "policy") {
      setBanner(el.policyError, `Policy error: ${resp.error}`);
    } else {
      setBanner(el.globalError, `Engine error: ${resp.error}`);
    }
    return false;
  }

  // Reconcile dropdowns with actual arms present in the parsed dataset.
  const armsKey = JSON.stringify(resp.arms);
  const prevArmsKey = JSON.stringify(state.knownArms);
  if (armsKey !== prevArmsKey) {
    state.knownArms = resp.arms;
    populateArmSelect(el.baselineSelect, resp.arms, "Auto (penultimate)", sentBaseline);
    populateArmSelect(el.candidateSelect, resp.arms, "Auto (final)", sentCandidate);
    populateArmSelect(el.targetArmSelect, resp.arms, "Auto (candidate/last)", sentTarget);

    // If any arm sent in this request no longer exists in the new dataset, re-run cleanly before caching/displaying.
    const armsChangedFromSent =
      el.baselineSelect.value !== sentBaseline ||
      el.candidateSelect.value !== sentCandidate ||
      el.targetArmSelect.value !== sentTarget;
    if (armsChangedFromSent && !didRetry) {
      return runAnalysis(false, true);
    }
  }

  state.renderCache.set(fmt, resp);
  displayResult(resp, elapsedMs, false);
  return true;
}

function displayResult(resp, elapsedMs, fromCache) {
  const s = resp.summary;
  const timing = fromCache ? "cached" : `${elapsedMs.toFixed(1)} ms`;
  state.lastPerfText = `${timing} · ${s.total_records} records · ${s.overall_cases} cases`;
  el.perfBadge.textContent = state.lastPerfText;
  renderCategoryStrip(s.overall_categories);
  updateGatePill(s);

  const fmt = state.activeFormat;
  syncFormatTabs(fmt);
  state.lastRenderedText = resp.rendered || "";
  el.downloadOutputBtn.disabled = state.lastRenderedText.length === 0;
  el.copyOutputBtn.disabled = state.lastRenderedText.length === 0;
  if (el.openHtmlBtn) {
    el.openHtmlBtn.hidden = fmt !== "html";
    el.openHtmlBtn.disabled = fmt !== "html" || state.lastRenderedText.length === 0;
  }

  if (fmt === "html") {
    el.htmlPreview.hidden = false;
    el.codePreview.hidden = true;
    el.htmlPreview.srcdoc = injectThemeIntoHtml(
      state.lastRenderedText,
      getEffectiveTheme(),
    );
  } else {
    el.htmlPreview.hidden = true;
    el.codePreview.hidden = false;
    if (fmt === "comparison_csv" && !resp.has_comparison) {
      el.codePreviewText.textContent =
        "# Single-arm dataset: pairwise comparison CSV requires at least two arms.";
    } else {
      el.codePreviewText.textContent = state.lastRenderedText;
    }
  }
}

function scheduleAnalysis(forceResetArms = false) {
  cancelPendingAnalysis();
  state.timerId = window.setTimeout(() => {
    state.timerId = null;
    runAnalysis(forceResetArms);
  }, state.debounceMs);
}

function setPresetButtonActive(name) {
  state.activePreset = name;
  el.presetCoding.classList.toggle("active", name === "coding");
  el.presetEvent.classList.toggle("active", name === "event");
  if (el.presetMixed) {
    el.presetMixed.classList.toggle("active", name === "mixed");
  }
}

function loadMixedPreset() {
  cancelPendingAnalysis();
  state.loadToken += 1;
  setPresetButtonActive("mixed");
  setBanner(el.globalWarning, "");
  setBanner(el.globalError, "");
  state.debounceMs = 200;
  state.reportTitle = "EvalTrace Audit Report — Multi-Framework & Fault-Tolerant";
  setJsonlContent(
    MIXED_FRAMEWORK_PRESET_JSONL,
    "Preset: SWE-bench + OpenAI/GSM8K + Inspect + 1 dirty line",
  );

  state.rulesBackup = DEFAULT_RULES_JSON;
  el.rulesInput.value = DEFAULT_RULES_JSON;
  el.applyRulesToggle.checked = true;

  el.gateEnabled.checked = true;
  el.gateControls.hidden = false;
  el.useMinPass.checked = true;
  el.minPassRate.value = "70";
  el.minPassVal.textContent = "70%";
  el.useMaxReg.checked = true;
  el.maxRegressions.value = "0";
  el.useMaxErr.checked = false;
  el.useMaxParse.checked = true;
  el.maxParseErrors.value = "1";
  el.useMinTask.checked = false;
  el.useMaxOverfit.checked = false;
  el.useMaxP95.checked = false;
  el.useMinDelta.checked = false;

  state.knownArms = ["agent_v1", "agent_v2"];
  populateArmSelect(el.baselineSelect, state.knownArms, "Auto (penultimate)", "agent_v1");
  populateArmSelect(el.candidateSelect, state.knownArms, "Auto (final)", "agent_v2");
  populateArmSelect(el.targetArmSelect, state.knownArms, "Auto (candidate/last)", "agent_v2");

  runAnalysis(false);
}

function quoteCliArg(val) {
  const s = String(val);
  return /[\s"'\\]/.test(s) ? `"${s.replace(/(["\\])/g, "\\$1")}"` : s;
}

function buildCliCommandString() {
  const cliFmtMap = {
    html: "html",
    md: "md",
    text: "text",
    json: "json",
    csv: "csv",
    comparison_csv: "diff-csv",
    samples_csv: "samples-csv",
    junit: "junit",
  };
  const traceArg =
    state.activePreset === "event"
      ? "fixtures/event_agent_ablation.jsonl"
      : state.activePreset === "coding"
        ? "fixtures/sample_ablation.jsonl"
        : "traces.jsonl";
  const subcmd = el.gateEnabled.checked ? "gate" : "audit";
  const parts = ["moon run cmd/main --", subcmd, traceArg];
  if (el.applyRulesToggle.checked && el.rulesInput.value.trim().length > 0) {
    try {
      const parsed = JSON.parse(el.rulesInput.value);
      if (Array.isArray(parsed.rules) && parsed.rules.length > 0) {
        parts.push(
          "--rules",
          state.activePreset === "event"
            ? "fixtures/event_agent_rules.json"
            : "custom_rules.json",
        );
      }
    } catch (_) {}
  }
  if (el.baselineSelect.value) {
    parts.push("--baseline", quoteCliArg(el.baselineSelect.value));
  }
  if (el.candidateSelect.value) {
    parts.push("--candidate", quoteCliArg(el.candidateSelect.value));
  }
  if (el.gateEnabled.checked) {
    if (el.targetArmSelect.value) parts.push("--arm", quoteCliArg(el.targetArmSelect.value));
    if (el.useMinPass.checked) {
      parts.push("--min-pass-rate", (Number(el.minPassRate.value) / 100).toFixed(2));
    }
    if (el.useMaxReg.checked) {
      parts.push("--max-regressions", String(clampInt(el.maxRegressions.value, 0, 1000, 0)));
    }
    if (el.useMaxErr.checked) {
      parts.push("--max-runtime-error-rate", (Number(el.maxRuntimeErr.value) / 100).toFixed(2));
    }
    if (el.useMaxParse.checked) {
      parts.push("--max-parse-errors", String(clampInt(el.maxParseErrors.value, 0, 1000, 0)));
    }
    if (el.useMinTask.checked) {
      parts.push("--min-task-pass-rate", (Number(el.minTaskPass.value) / 100).toFixed(2));
    }
    if (el.useMaxOverfit.checked) {
      parts.push("--max-overfit", String(clampInt(el.maxOverfit.value, 0, 1000, 0)));
    }
    if (el.useMaxP95.checked) {
      parts.push("--max-p95-latency", String(clampFloat(el.maxP95.value, 0, 0)));
    }
    if (el.useMinDelta.checked) {
      parts.push("--min-net-delta", String(clampInt(el.minNetDelta.value, -1000000, 1000000, 0)));
    }
  }
  const maxSamples = clampInt(el.maxSamples.value, 0, 200, 8);
  if (maxSamples !== 8) {
    parts.push("--max-samples", String(maxSamples));
  }
  parts.push("--format", cliFmtMap[state.activeFormat] || "html");
  return parts.join(" ");
}

function handleIframeRuleInjection(ruleJsonStr) {
  let newRule;
  try {
    newRule = JSON.parse(ruleJsonStr);
  } catch (_) {
    return;
  }
  if (!newRule || typeof newRule !== "object" || typeof newRule.pattern !== "string") {
    return;
  }
  let doc;
  try {
    doc = JSON.parse(el.rulesInput.value);
    if (!doc || typeof doc !== "object" || !Array.isArray(doc.rules)) {
      doc = { extends_default: true, rules: [] };
    }
  } catch (_) {
    doc = { extends_default: true, rules: [] };
  }
  const existingIdx = doc.rules.findIndex(
    (r) =>
      r &&
      r.pattern === newRule.pattern &&
      r.field === newRule.field &&
      r.op === newRule.op,
  );
  if (existingIdx >= 0) {
    newRule.name = doc.rules[existingIdx].name || newRule.name;
    doc.rules[existingIdx] = newRule;
  } else {
    if (doc.rules.some((r) => r && r.name === newRule.name)) {
      newRule.name = `${newRule.name}_${doc.rules.length + 1}`;
    }
    doc.rules.push(newRule);
  }
  el.rulesInput.value = JSON.stringify(doc, null, 2);
  el.applyRulesToggle.checked = true;
  el.rulesInput.classList.remove("has-error");
  setBanner(el.rulesError, "");
  setBanner(
    el.globalWarning,
    `Injected custom rule "${newRule.name}" (${newRule.category}) into --rules and re-evaluated report.`,
  );
  runAnalysis(false);
}

function loadCodingPreset() {
  cancelPendingAnalysis();
  state.loadToken += 1;
  setPresetButtonActive("coding");
  setBanner(el.globalWarning, "");
  setBanner(el.globalError, "");
  state.debounceMs = 200;
  state.reportTitle = "EvalTrace Audit Report — Coding Agent";
  setJsonlContent(evaltrace_sample_coding_jsonl(), "Preset: Coding Agent (3 arms)");

  state.rulesBackup = DEFAULT_RULES_JSON;
  el.rulesInput.value = DEFAULT_RULES_JSON;
  el.applyRulesToggle.checked = true;

  // Recommended coding preset defaults
  el.gateEnabled.checked = true;
  el.gateControls.hidden = false;
  el.useMinPass.checked = true;
  el.minPassRate.value = "80";
  el.minPassVal.textContent = "80%";
  el.useMaxReg.checked = true;
  el.maxRegressions.value = "2";
  el.useMaxErr.checked = true;
  el.maxRuntimeErr.value = "5";
  el.maxErrVal.textContent = "5%";
  el.useMaxParse.checked = true;
  el.maxParseErrors.value = "0";
  el.useMinTask.checked = false;
  el.useMaxOverfit.checked = false;
  el.useMaxP95.checked = false;
  el.useMinDelta.checked = false;

  state.knownArms = ["baseline_direct", "plan_act", "self_repair"];
  populateArmSelect(el.baselineSelect, state.knownArms, "Auto (penultimate)", "plan_act");
  populateArmSelect(el.candidateSelect, state.knownArms, "Auto (final)", "self_repair");
  populateArmSelect(el.targetArmSelect, state.knownArms, "Auto (candidate/last)", "self_repair");

  runAnalysis(false);
}

async function loadEventPreset() {
  cancelPendingAnalysis();
  const token = ++state.loadToken;
  setBanner(el.globalError, "");

  try {
    if (!state.eventPresetCache) {
      el.perfBadge.textContent = "Loading preset...";
      const [traceResp, rulesResp] = await Promise.all([
        fetch("./presets/event_agent_ablation.jsonl"),
        fetch("./presets/event_agent_rules.json"),
      ]);
      if (!traceResp.ok || !rulesResp.ok) {
        throw new Error(`HTTP ${traceResp.status}/${rulesResp.status} while loading preset files`);
      }
      const [jsonlText, rulesText] = await Promise.all([
        traceResp.text(),
        rulesResp.text(),
      ]);
      state.eventPresetCache = { jsonl: jsonlText, rules: rulesText };
    }

    // Abort commit if user switched preset or dropped a local file while fetching
    if (token !== state.loadToken) return;

    setPresetButtonActive("event");
    setBanner(el.globalWarning, "");
    state.debounceMs = 200;
    state.reportTitle = "EvalTrace Audit Report — Event-Driven Agent";
    setJsonlContent(
      state.eventPresetCache.jsonl,
      "Preset: Event-Driven Agent (60 records)",
    );

    state.rulesBackup = state.eventPresetCache.rules;
    el.rulesInput.value = state.eventPresetCache.rules;
    el.applyRulesToggle.checked = true;

    // Event-Driven preset defaults (avoid tight P95 latency due to 2h simulated replay windows)
    el.gateEnabled.checked = true;
    el.gateControls.hidden = false;
    el.useMinPass.checked = true;
    el.minPassRate.value = "75";
    el.minPassVal.textContent = "75%";
    el.useMaxReg.checked = true;
    el.maxRegressions.value = "0";
    el.useMaxErr.checked = false;
    el.useMaxParse.checked = true;
    el.maxParseErrors.value = "0";
    el.useMinTask.checked = false;
    el.useMaxOverfit.checked = false;
    el.useMaxP95.checked = false;
    el.useMinDelta.checked = false;

    state.knownArms = ["direct_push", "rule_filtered", "dual_lane_router"];
    populateArmSelect(el.baselineSelect, state.knownArms, "Auto (penultimate)", "direct_push");
    populateArmSelect(el.candidateSelect, state.knownArms, "Auto (final)", "dual_lane_router");
    populateArmSelect(el.targetArmSelect, state.knownArms, "Auto (candidate/last)", "dual_lane_router");

    runAnalysis(false);
  } catch (err) {
    if (token !== state.loadToken) return;
    el.perfBadge.textContent = state.lastPerfText;
    setPresetButtonActive(state.activePreset);
    setBanner(el.globalError, `Failed to load Event-Driven preset: ${String(err)}`);
  }
}

async function handleLocalFile(file) {
  if (!file) return;
  const sizeMb = file.size / (1024 * 1024);
  if (sizeMb > 25) {
    const proceed = window.confirm(
      `This file is ${sizeMb.toFixed(1)} MB. Parsing very large JSONL files in the browser tab may take several seconds. Continue?`,
    );
    if (!proceed) return;
  }

  cancelPendingAnalysis();
  const token = ++state.loadToken;
  const text = await file.text();
  if (token !== state.loadToken) return;

  if (sizeMb > 5) {
    state.debounceMs = 500;
    setBanner(
      el.globalWarning,
      `Large trace loaded (${sizeMb.toFixed(1)} MB): interactive debounce extended to 500 ms for smooth editing.`,
    );
  } else {
    state.debounceMs = 200;
    setBanner(el.globalWarning, "");
  }

  setPresetButtonActive("custom");
  state.reportTitle = "EvalTrace Audit Report";
  setJsonlContent(text, `Local file: ${file.name}`);
  runAnalysis(true);
}

function wireEvents() {
  el.presetCoding.addEventListener("click", loadCodingPreset);
  el.presetEvent.addEventListener("click", () => {
    void loadEventPreset();
  });
  if (el.presetMixed) {
    el.presetMixed.addEventListener("click", loadMixedPreset);
  }

  window.addEventListener("message", (ev) => {
    if (!el.htmlPreview || ev.source !== el.htmlPreview.contentWindow) return;
    const data = ev.data;
    if (data && data.type === "evaltrace-add-rule" && typeof data.ruleJson === "string") {
      handleIframeRuleInjection(data.ruleJson);
    }
  });

  el.applyRulesToggle.addEventListener("change", () => runAnalysis(false));

  el.pickFileBtn.addEventListener("click", () => el.fileInput.click());
  el.dropzone.addEventListener("click", () => el.fileInput.click());
  el.dropzone.addEventListener("keydown", (ev) => {
    if (ev.key === "Enter" || ev.key === " ") {
      ev.preventDefault();
      el.fileInput.click();
    }
  });
  el.fileInput.addEventListener("change", () => {
    const f = el.fileInput.files && el.fileInput.files[0];
    void handleLocalFile(f);
    el.fileInput.value = "";
  });

  el.dropzone.addEventListener("dragover", (ev) => {
    ev.preventDefault();
    el.dropzone.classList.add("dragover");
  });
  el.dropzone.addEventListener("dragleave", () => {
    el.dropzone.classList.remove("dragover");
  });
  el.dropzone.addEventListener("drop", (ev) => {
    ev.preventDefault();
    el.dropzone.classList.remove("dragover");
    const f = ev.dataTransfer && ev.dataTransfer.files && ev.dataTransfer.files[0];
    void handleLocalFile(f);
  });

  el.jsonlInput.addEventListener("input", () => {
    if (state.jsonlPreviewTruncated) return;
    state.loadToken += 1;
    setPresetButtonActive("custom");
    state.jsonl = el.jsonlInput.value;
    updateDatasetMeta("Custom edited JSONL", state.jsonl);
    scheduleAnalysis(false);
  });

  el.rulesInput.addEventListener("input", () => {
    if (el.applyRulesToggle.checked) {
      scheduleAnalysis(false);
    }
  });

  el.formatRulesBtn.addEventListener("click", () => {
    try {
      const parsed = JSON.parse(el.rulesInput.value);
      el.rulesInput.value = JSON.stringify(parsed, null, 2);
      el.rulesInput.classList.remove("has-error");
      setBanner(el.rulesError, "");
      if (el.applyRulesToggle.checked) runAnalysis(false);
    } catch (err) {
      el.rulesInput.classList.add("has-error");
      setBanner(el.rulesError, `JSON syntax error: ${String(err.message || err)}`);
    }
  });

  el.resetRulesBtn.addEventListener("click", () => {
    el.rulesInput.value = state.rulesBackup;
    el.rulesInput.classList.remove("has-error");
    setBanner(el.rulesError, "");
    if (el.applyRulesToggle.checked) runAnalysis(false);
  });

  el.gateEnabled.addEventListener("change", () => {
    el.gateControls.hidden = !el.gateEnabled.checked;
    runAnalysis(false);
  });

  const syncSliderLabels = () => {
    el.minPassVal.textContent = `${el.minPassRate.value}%`;
    el.maxErrVal.textContent = `${el.maxRuntimeErr.value}%`;
    el.minTaskVal.textContent = `${el.minTaskPass.value}%`;
  };
  el.minPassRate.addEventListener("input", () => {
    syncSliderLabels();
    scheduleAnalysis(false);
  });
  el.maxRuntimeErr.addEventListener("input", () => {
    syncSliderLabels();
    scheduleAnalysis(false);
  });
  el.minTaskPass.addEventListener("input", () => {
    syncSliderLabels();
    scheduleAnalysis(false);
  });

  const instantControls = [
    el.baselineSelect,
    el.candidateSelect,
    el.targetArmSelect,
    el.useMinPass,
    el.useMaxReg,
    el.useMaxErr,
    el.useMaxParse,
    el.useMinTask,
    el.useMaxOverfit,
    el.useMaxP95,
    el.useMinDelta,
  ];
  for (const ctrl of instantControls) {
    ctrl.addEventListener("change", () => runAnalysis(false));
  }

  // Clamp and reflect valid bounds back to numeric inputs on change
  const numericClamps = [
    [el.maxRegressions, (v) => String(clampInt(v, 0, 1000, 0))],
    [el.maxParseErrors, (v) => String(clampInt(v, 0, 1000, 0))],
    [el.maxOverfit, (v) => String(clampInt(v, 0, 1000, 0))],
    [el.maxP95, (v) => String(clampFloat(v, 0, 0))],
    [el.minNetDelta, (v) => String(clampInt(v, -1000000, 1000000, 0))],
    [el.maxSamples, (v) => String(clampInt(v, 0, 200, 8))],
  ];
  for (const [ctrl, normalize] of numericClamps) {
    ctrl.addEventListener("input", () => scheduleAnalysis(false));
    ctrl.addEventListener("change", () => {
      ctrl.value = normalize(ctrl.value);
      runAnalysis(false);
    });
  }

  if (el.copyCliBtn) {
    el.copyCliBtn.addEventListener("click", () => {
      copyWithFeedback(buildCliCommandString(), el.copyCliBtn);
    });
  }

  el.copyPolicyBtn.addEventListener("click", () => {
    const pol = buildPolicyObject() || { base: "empty" };
    copyWithFeedback(JSON.stringify(pol, null, 2), el.copyPolicyBtn);
  });

  if (el.openHtmlBtn) {
    el.openHtmlBtn.addEventListener("click", () => {
      if (state.activeFormat !== "html" || !state.lastRenderedText) return;
      const themed = injectThemeIntoHtml(state.lastRenderedText, getEffectiveTheme());
      const blob = new Blob([themed], { type: "text/html;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      window.open(url, "_blank", "noopener");
      window.setTimeout(() => URL.revokeObjectURL(url), 60000);
    });
  }

  const tabButtons = Array.from(el.formatTabs.querySelectorAll(".tab-btn"));
  for (const btn of tabButtons) {
    btn.addEventListener("click", () => {
      const nextFmt = btn.getAttribute("data-format");
      if (!nextFmt || nextFmt === state.activeFormat) return;
      const prevFmt = state.activeFormat;
      state.activeFormat = nextFmt;
      const ok = runAnalysis(false);
      if (!ok) {
        state.activeFormat = prevFmt;
        syncFormatTabs(prevFmt);
      }
    });
  }

  el.copyOutputBtn.addEventListener("click", () => {
    if (!state.lastRenderedText) return;
    copyWithFeedback(state.lastRenderedText, el.copyOutputBtn);
  });

  el.downloadOutputBtn.addEventListener("click", () => {
    if (!state.lastRenderedText) return;
    const meta = FORMAT_META[state.activeFormat] || FORMAT_META.html;
    const blob = new Blob([state.lastRenderedText], { type: meta.mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = meta.filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  });
}

function init() {
  setupTheme();
  const ver = evaltrace_version();
  el.engineBadge.textContent = `100% Offline · Pure MoonBit Engine v${ver}`;
  wireEvents();
  loadCodingPreset();
}

init();
