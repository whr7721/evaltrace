# evaltrace

[![CI](https://github.com/whr7721/evaltrace/actions/workflows/stable_check.yml/badge.svg)](https://github.com/whr7721/evaltrace/actions/workflows/stable_check.yml)
[![mooncakes.io](https://img.shields.io/badge/mooncakes.io-whr7721%2Fevaltrace-orange.svg)](https://mooncakes.io/docs/whr7721/evaltrace)
[![License: Apache-2.0](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](https://github.com/whr7721/evaltrace/blob/main/LICENSE)
[![MoonBit](https://img.shields.io/badge/MoonBit-1.0--rc3-purple.svg)](https://www.moonbitlang.com/)

[中文文档 (Chinese README)](https://github.com/whr7721/evaltrace/blob/main/README.zh-CN.md) | [**Live Offline Playground**](https://whr7721.github.io/evaltrace/) | [**Package Docs (mooncakes.io)**](https://mooncakes.io/docs/whr7721/evaltrace)

**Deterministic AI Agent JSONL Trace Attribution, Multi-Arm Ablation Diff, and CI Regression Gate in Pure MoonBit.**

`evaltrace` is a zero-LLM, benchmark-agnostic, cross-target (`wasm`, `wasm-gc`, `js`, `native`) MoonBit library and CLI for offline AI Agent evaluation analytics. Given JSONL benchmark or session evaluation traces, it deterministically classifies failure root causes using generic + JSON-configurable rules, detects self-test fixture overfitting and multi-round self-repair regressions, computes statistical confidence bounds (95% Wilson CI, P50/P95 latency, continuity-corrected McNemar χ²), and enforces declarative CI quality gates.

---

## Why `evaltrace`?

Evaluating coding and tool-use AI Agents produces hundreds of JSONL trace records across prompt variants, harnesses, and self-repair rounds. Existing workflows suffer from three practical pain points:

1. **LLM-as-a-Judge is slow, non-deterministic, and expensive** when you need deterministic engineering root-cause triage in CI.
2. **Aggregate pass-rate hides silent regressions and self-test overfitting**: a self-repair harness can score higher on synthetic self-tests while memorizing fixture filenames and regressing on hidden evaluations.
3. **Ad-hoc scripts hardcode benchmark-specific strings**: `evaltrace` separates a clean, benchmark-agnostic default ruleset from external JSON rule and gate-policy configs (`--rules`, `--policy`), packaged as a zero-dependency pure MoonBit core library + standalone CLI.

---

## Key Features

- **Tolerant & Strict JSONL Trace Parser**: Parses both multi-case ablation benchmarks (`details`/`cases`, `self_rounds`, `chosen_round`, `llm_calls`, `elapsed_sec`/`latency_ms`, top-level or nested `usage` token/cost metrics) and flat single-case Agent trace records (boolean `pass`/`success` or string `status`/`outcome`/`result`), with 1-based line diagnostics for malformed lines.
- **Deterministic 6-Class Failure Attribution + JSON-Driven Rule Engine**:
  - `E1_PATH_OR_INPUT` — Standard OS/CLI path, filename, or required-argument failure
  - `E2_FIXTURE_OVERFIT` — Synthetic self-test fixture leak or candidate drop vs. baseline with path failure
  - `E3_LOGIC_OR_BOUNDARY` — Core logic, formatting, or edge-case boundary mismatch
  - `E4_RUNTIME_OR_SYNTAX` — Syntax/compile error, uncaught exception, or crash
  - `E5_TOOL_OR_TIMEOUT` — Tool invocation failure, sandbox block, rate/context limit, or timeout
  - `E6_CHECKER_OR_HARNESS` — Evaluation harness, verifier, grader, or oracle error
  - Extend or replace rules in code (`RuleSet::default()`, `RuleSet::empty()`, `RuleSet::with_rule`) or via declarative JSON files (`parse_ruleset_json` / `--rules`).
- **Statistical Rigor (Pure MoonBit)**:
  - Exact **95% Wilson Score Confidence Intervals** for binomial pass rates
  - Linear-interpolated **P50 / P95 latency** percentiles + token/cost rollups
  - **Pairwise Ablation Diff** (`Improved` / `Regressed` / `Unchanged`) with paired-case **continuity-corrected McNemar χ²**
- **Self-Repair Loop & Overfit Auditor**: Detects multi-round score degradation (`round[k+1] < round[k]`), verifies whether **Best-of-N** selection rescued the final score, and flags tasks where the candidate arm dropped below the baseline arm.
- **Declarative CI Quality Gate (`GatePolicy`)**: Load policies from JSON (`parse_gate_policy_json` / `--policy`) and optionally override thresholds via CLI flags (`min_pass_rate`, `min_task_pass_rate`, `max_regressions`, `max_overfit_tasks`, `max_runtime_error_rate`, `max_p95_latency_sec`, `max_parse_errors`, `min_net_case_delta`), with standard exit codes (`0` = PASS, `2` = FAIL, `1` = usage/config/IO/strict parse error).
- **Multi-Format Renderers**: Publication-ready **Markdown** (with Token/Cost and failure triage samples), canonical **JSON**, compact **Terminal Text**, RFC 4180 **CSV** (`render_csv`, `render_comparison_csv`, `render_samples_csv`), XML 1.0 **JUnit XML** (`render_junit_xml`) for CI test reporters, and **Offline Interactive HTML + Inline SVG** (`render_html`) with light/dark theme, print styles, 95% Wilson CI bar charts, E1–E6 stacked bars, diverging ablation diffs, and client-side sample filtering (zero external CDN/JS/CSS).
- **100% Offline Browser Playground (`js_api/` + `docs/`)**: Compiles the core library directly to a zero-Node-dependency ES module via `moon build --target js --release` (thin `js_api/` bridge, zero npm/bundler) powering the static GitHub Pages workbench with dual presets, drag-and-drop local JSONL analysis, live `--rules` JSON editing, interactive CI gate sliders, and 7-format export.

---

## Architecture

```text
                +----------------------------+
                |    JSONL Trace Stream      |
                +-------------+--------------+
                              |
                              v
                 [ parser.mbt ]  Tolerant / Strict JSONL Parser
                              |  (multi-case + flat schema, line diagnostics)
                              v
     [ config.mbt ] ---> [ rules.mbt ]  Priority Rule Engine + Overfit Heuristics
     (--rules /          (E1..E6 taxonomy + JSON-configurable rules)
      --policy)               |
                              v
                 [ analyzer.mbt + stats.mbt ]
                   - Per-arm metrics & 95% Wilson CI
                   - P50 / P95 latency & token/cost rollups
                   - Pairwise ablation diff & McNemar chi2
                   - Multi-round Best-of-N & overfit audit
                              |
                +-------------+--------------+
                |                            |
                v                            v
         [ gate.mbt ]        [ render.mbt + export.mbt + render_html.mbt ]
       CI Quality Gate        Markdown / JSON / Text / CSV / JUnit / HTML+SVG
                |                            |
                +-------------+--------------+
                              v
                   [ cmd/main/main.mbt ]
                CLI: demo | audit | compare | gate
```

---

## Quick Start (Library)

Add `whr7721/evaltrace` to your MoonBit project:

```bash
moon add whr7721/evaltrace
```

Run an end-to-end deterministic audit and CI quality gate directly in MoonBit (checked automatically by `moon test`):

```mbt check
///|
test "quickstart audit and CI gate" {
  let trace = @evaltrace.sample_ablation_jsonl()
  let policy = @evaltrace.GatePolicy::recommended(
    target_arm=Some("self_repair"),
  )
  let (report, verdict) = @evaltrace.gate_jsonl(
    trace,
    policy,
    baseline_arm=Some("plan_act"),
    candidate_arm=Some("self_repair"),
  )
  assert_eq(report.total_records, 12)
  assert_eq(report.overall_cases, 60)
  assert_eq(report.overall_passed, 44)
  assert_true(verdict.passed)
  assert_eq(report.overfit_tasks.length(), 1)
  assert_eq(report.self_repair_regressions.length(), 1)
  let csv = @evaltrace.render_csv(report, verdict=Some(verdict))
  assert_true(csv.contains(",PASS\n"))
  let junit = @evaltrace.render_junit_xml(report, verdict=Some(verdict))
  assert_true(junit.contains("<testsuites "))
  let html = @evaltrace.render_html(report, verdict=Some(verdict))
  assert_true(html.contains("<!DOCTYPE html>"))
  assert_true(html.contains("<svg "))
}
```

Load custom organization-specific attribution rules and CI gate policies from JSON:

```mbt check
///|
test "declarative JSON rules and gate policy" {
  let rules_json =
    #|{
    #|  "extends_default": true,
    #|  "rules": [
    #|    {
    #|      "name": "http_503_upstream",
    #|      "category": "E5_TOOL_OR_TIMEOUT",
    #|      "field": "error",
    #|      "op": "contains",
    #|      "pattern": "HTTP 503",
    #|      "priority": 18
    #|    }
    #|  ]
    #|}
  guard @evaltrace.parse_ruleset_json(rules_json) is Ok(rules) else {
    abort("invalid rules JSON")
  }
  let line = "{\"task_id\":\"SWE-99\",\"arm\":\"prod\",\"pass\":false,\"error\":\"HTTP 503 Service Unavailable\"}"
  let report = @evaltrace.audit_jsonl(line, rules~)
  assert_eq(report.overall_failed, 1)
  assert_eq(report.arms[0].samples[0].category, @evaltrace.E5ToolOrTimeout)
  assert_eq(report.arms[0].samples[0].matched_rule, "http_503_upstream")
}
```

---

## Quick Start (CLI)

Run the built-in multi-arm ablation demo immediately (no external files required):

```bash
moon run cmd/main -- demo --format md
moon run cmd/main -- demo --format text
moon run cmd/main -- demo --format json
moon run cmd/main -- demo --format csv
moon run cmd/main -- demo --format junit
moon run cmd/main -- demo --format html --out demo_report.html
```

Audit a JSONL file from disk with optional external `--rules` and `--policy` JSON configs:

```bash
# Audit included sample fixture with custom JSON rules (limit captured samples with --max-samples N, default 8)
moon run cmd/main -- audit fixtures/sample_ablation.jsonl \
  --rules fixtures/custom_rules.json --max-samples 12 --format md

# Cross-domain Case Study: Event-Driven Agent 3-arm ablation (60 records, 372 cases) -> offline HTML+SVG report
# Note: elapsed_sec in policy_shift_2h scenarios reflects the 2-hour simulated replay window.
moon run cmd/main -- audit fixtures/event_agent_ablation.jsonl \
  --rules fixtures/event_agent_rules.json \
  --baseline direct_push --candidate dual_lane_router \
  --format html --out event_agent_report.html

# Pairwise ablation comparison (use --format csv for task-level diff CSV)
moon run cmd/main -- compare fixtures/sample_ablation.jsonl \
  --baseline plan_act --candidate self_repair --format text

# CI regression gate from JSON policy & export JUnit XML for GitHub Actions / GitLab CI
moon run cmd/main -- gate fixtures/sample_ablation.jsonl \
  --rules fixtures/custom_rules.json \
  --policy fixtures/ci_policy.json \
  --baseline plan_act --candidate self_repair \
  --format junit --out evaltrace-junit.xml

# Override a policy threshold on the fly from CLI
moon run cmd/main -- gate fixtures/sample_ablation.jsonl \
  --policy fixtures/ci_policy.json --max-regressions 0 --format text

# Write JSON report to a file (works with --target js or wasm)
moon run --target js cmd/main -- audit fixtures/sample_ablation.jsonl \
  --format json --out audit_report.json
```

---

## Supported JSONL Schemas

`evaltrace` accepts two common JSONL evaluation trace shapes out of the box (and tolerates blank lines or malformed entries unless `--strict` is passed):

### 1. Multi-Case Ablation Benchmark Record

```json
{
  "task_id": "SWE-01_config_loader",
  "arm": "self_repair",
  "llm_calls": 5,
  "elapsed_sec": 42.8,
  "prompt_tokens": 5200,
  "completion_tokens": 1850,
  "cost_usd": 0.0168,
  "self_rounds": [[1, 5], [2, 6]],
  "chosen_round": 2,
  "hidden_pass": 2,
  "hidden_total": 5,
  "details": [
    {"case": "nested_yaml", "pass": false, "out": "cannot open file: fixture_config.yaml"}
  ]
}
```

### 2. Flat Single-Case Agent Eval Record

```json
{"id": "Q01", "model": "agent-v2", "success": false, "error": "Execution timed out after 20s", "latency_ms": 20015}
```

---

## Offline Interactive Playground (Browser / GitHub Pages)

Try `evaltrace` directly in your browser with zero installation and zero data upload (100% executed locally by the MoonBit-compiled JS engine `docs/evaltrace-engine.mjs`):

- **Online**: https://whr7721.github.io/evaltrace/
- **Run locally**:

```bash
# Rebuild and sync docs/evaltrace-engine.mjs + presets from MoonBit source
node scripts/sync_docs.mjs

# Verify zero-Node browser purity, dual presets, and engine parity
node scripts/smoke_js_api.mjs

# Serve locally (ES modules require HTTP rather than file://)
python3 -m http.server -d docs 8000
```

---

## Development & Verification

```bash
# Format & interface snapshot
moon fmt
moon info

# Zero-warning static check & release build across all backends
moon check --deny-warn --target all
moon build --deny-warn --target all --release

# Run unit tests + README doc-tests
moon test --deny-warn --target wasm
moon test --deny-warn --target wasm-gc
moon test --deny-warn --target js
moon test --deny-warn --target wasm --release

# Documentation & coverage analysis
moon doc
moon test --target wasm --enable-coverage
moon coverage report -f summary
```

> Note: On Windows, compiling the `native` target requires MSVC (`cl.exe`). The `wasm`, `wasm-gc`, and `js` targets work out of the box on Windows, macOS, and Linux. GitHub Actions `.github/workflows/stable_check.yml` verifies `check`, `build`, `test`, `doc`, and package preflight across all backends on Linux & Windows for every push and PR, with a dedicated `.github/workflows/macos_compat.yml` workflow for macOS compatibility checks.

---

## License

Licensed under the [Apache License, Version 2.0](https://github.com/whr7721/evaltrace/blob/main/LICENSE).
