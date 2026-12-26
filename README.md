# evaltrace

[![License: Apache-2.0](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)
[![MoonBit](https://img.shields.io/badge/MoonBit-1.0--rc-purple.svg)](https://www.moonbitlang.com/)

[中文文档 (Chinese README)](README.zh-CN.md)

**Deterministic AI Agent JSONL Trace Attribution, Multi-Arm Ablation Diff, and CI Regression Gate in Pure MoonBit.**

`evaltrace` is a zero-LLM, fast, cross-target (`wasm`, `wasm-gc`, `js`, `native`) MoonBit library and CLI for offline AI Agent evaluation analytics. Given JSONL benchmark or session evaluation traces, it deterministically classifies failure root causes, detects self-test fixture overfitting and multi-round self-repair regressions, computes statistical confidence bounds (95% Wilson CI, P50/P95 latency, continuity-corrected McNemar $\chi^2$), and enforces declarative CI quality gates.

---

## Why `evaltrace`?

Evaluating coding and tool-use AI Agents produces hundreds of JSONL trace records across prompt variants, harnesses, and self-repair rounds. Existing workflows suffer from three practical pain points:

1. **LLM-as-a-Judge is slow, non-deterministic, and expensive** when you simply need deterministic engineering root-cause triage in CI.
2. **Aggregate pass-rate hides silent regressions and self-test overfitting**: a self-repair harness can score higher on synthetic self-tests while memorizing fixture filenames and regressing on hidden evaluations.
3. **No dedicated offline Agent evaluation & CI regression gate exists on `mooncakes.io`** — `evaltrace` fills this gap with a pure MoonBit core library (zero external dependencies beyond `moonbitlang/core`) plus a standalone CLI.

---

## Key Features

- **Tolerant & Strict JSONL Trace Parser**: Parses both multi-case ablation benchmarks (`details`/`cases`, `self_rounds`, `chosen_round`, `llm_calls`, `elapsed_sec`/`latency_ms`, token/cost metrics) and flat single-case Agent trace records, with 1-based line diagnostics for malformed lines.
- **Deterministic 6-Class Failure Attribution + Custom Rule Engine**:
  - `E1_PATH_OR_INPUT` — Natural-language filename / path / argument extraction failure
  - `E2_FIXTURE_OVERFIT` — Self-test fixture memorization or candidate drop vs. baseline with path failure
  - `E3_LOGIC_OR_BOUNDARY` — Core logic, formatting, or edge-case boundary mismatch
  - `E4_RUNTIME_OR_SYNTAX` — Syntax error, uncaught exception, or crash
  - `E5_TOOL_OR_TIMEOUT` — Tool invocation failure, sandbox block, rate limit, or timeout
  - `E6_CHECKER_OR_HARNESS` — Evaluation harness or oracle checker error
  - Extendable via priority-ordered `AttributionRule` (`Contains` / `StartsWith` / `EndsWith` / `Equals`, field-scoped, case-sensitive or insensitive) and `RuleSet::with_fixture_hint`.
- **Statistical Rigor (Pure MoonBit)**:
  - Exact **95% Wilson Score Confidence Intervals** for binomial pass rates
  - Linear-interpolated **P50 / P95 latency** percentiles
  - **Pairwise Ablation Diff** (`Improved` / `Regressed` / `Unchanged`) with paired-case **continuity-corrected McNemar $\chi^2$**
- **Self-Repair Loop & Overfit Auditor**: Detects multi-round score degradation (`round[k+1] < round[k]`), verifies whether **Best-of-N** selection rescued the final score, and flags tasks where the candidate arm dropped below the baseline arm.
- **Declarative CI Quality Gate (`GatePolicy`)**: Enforce `min_pass_rate`, `min_task_pass_rate`, `max_regressions`, `max_overfit_tasks`, `max_runtime_error_rate`, `max_p95_latency_sec`, `max_parse_errors`, and `min_net_case_delta` with structured exit codes (`0` = PASS, `2` = FAIL, `1` = usage/IO/strict parse error).
- **Multi-Format Renderers**: Publication-ready **Markdown**, canonical **JSON**, and compact **Terminal Text**.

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
                 [ rules.mbt  ]  Priority Rule Engine + Overfit Heuristics
                              |  (E1..E6 taxonomy + explainable rule match)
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
         [ gate.mbt ]                 [ render.mbt ]
       CI Quality Gate              Markdown / JSON / Text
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
    target_arm=Some("C_harness"),
  )
  let (report, verdict) = @evaltrace.gate_jsonl(
    trace,
    policy,
    baseline_arm=Some("B_elicit"),
    candidate_arm=Some("C_harness"),
  )
  assert_eq(report.total_records, 12)
  assert_eq(report.overall_cases, 60)
  assert_eq(report.overall_passed, 44)
  assert_true(verdict.passed)
  assert_eq(report.overfit_tasks.length(), 1)
  assert_eq(report.self_repair_regressions.length(), 1)
}
```

Add custom organization-specific attribution rules:

```mbt check
///|
test "custom attribution rule" {
  let rules = @evaltrace.RuleSet::default().with_rule(
    @evaltrace.AttributionRule::new(
      "http_429_throttle",
      @evaltrace.E5ToolOrTimeout,
      @evaltrace.AnyText,
      @evaltrace.Contains,
      "HTTP 429",
      priority=5,
    ),
  )
  let line = "{\"task_id\":\"T99\",\"arm\":\"prod\",\"pass\":false,\"error\":\"HTTP 429 Too Many Requests\"}"
  let report = @evaltrace.audit_jsonl(line, rules~)
  assert_eq(report.overall_failed, 1)
  assert_eq(report.arms[0].samples[0].category, @evaltrace.E5ToolOrTimeout)
  assert_eq(report.arms[0].samples[0].matched_rule, "http_429_throttle")
}
```

---

## Quick Start (CLI)

Run the built-in multi-arm ablation demo immediately (no external files required):

```bash
moon run cmd/main -- demo --format md
moon run cmd/main -- demo --format text
moon run cmd/main -- demo --format json
```

Audit a JSONL file from disk (works on `wasm` via `moonrun`, `js` via Node.js, or `native`):

```bash
# Audit included sample fixture
moon run cmd/main -- audit fixtures/sample_ablation.jsonl --format md

# Pairwise ablation comparison
moon run cmd/main -- compare fixtures/sample_ablation.jsonl \
  --baseline B_elicit --candidate C_harness --format text

# CI regression gate (exits 0 on PASS, 2 on FAIL)
moon run cmd/main -- gate fixtures/sample_ablation.jsonl \
  --arm C_harness --baseline B_elicit --candidate C_harness \
  --min-pass-rate 0.80 --max-regressions 1 --max-parse-errors 0 \
  --format text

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
  "task_id": "T01_phone_mask",
  "arm": "C_harness",
  "llm_calls": 5,
  "elapsed_sec": 42.8,
  "prompt_tokens": 2400,
  "completion_tokens": 1620,
  "cost_usd": 0.0121,
  "self_rounds": [[1, 5], [2, 6]],
  "chosen_round": 2,
  "hidden_pass": 2,
  "hidden_total": 5,
  "details": [
    {"case": "normal", "pass": false, "out": "file not found: single_phone.txt"}
  ]
}
```

### 2. Flat Single-Case Agent Eval Record

```json
{"id": "Q01", "model": "agent-v2", "success": false, "error": "Execution timed out after 20s", "latency_ms": 20015}
```

---

## Development & Verification

```bash
# Format & interface snapshot
moon fmt
moon info

# Zero-warning static check across all backends
moon check --deny-warn --target all

# Run unit tests + README doc-tests
moon test --deny-warn --target wasm
moon test --deny-warn --target wasm-gc
moon test --deny-warn --target js
moon test --deny-warn --target wasm --release

# Coverage analysis
moon test --target wasm --enable-coverage
moon coverage report -f summary
```

> Note: On Windows, compiling the `native` target requires MSVC (`cl.exe`). The `wasm`, `wasm-gc`, and `js` targets work out of the box on Windows, macOS, and Linux, and CI verifies `--target all` across all three operating systems.

---

## License

Licensed under the [Apache License, Version 2.0](LICENSE).
