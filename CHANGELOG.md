# Changelog

All notable changes to `whr7721/evaltrace` are documented in this file.

## [0.2.0] - 2026-12-30

### Added
- **Offline Interactive HTML5 + Inline SVG Report Renderer** (`render_html.mbt`, CLI `--format html`): zero-CDN, zero-`innerHTML` self-contained report with 3 inline SVG charts (per-arm pass rate + 95% Wilson CI, E1-E6 failure stacked bar, pairwise delta + McNemar χ²), light/dark theme toggle, `@media print` styling, sample filters, and copyable `+Rule` JSON snippets.
- **Zero-Backend Browser Playground (`js_api/` + `docs/`)**: pure MoonBit JS ESM foreign library (`js_api/api.mbt`) compiled into `docs/evaltrace-engine.mjs` and published via GitHub Pages (`https://whr7721.github.io/evaltrace/`), with 3 built-in presets (Coding Agent, Event-Driven Agent, Multi-Framework + Dirty Log), 1-click `+Rule` closed-loop injection from report rows, click-to-filter `E1`–`E6` legends, `Copy CLI` / `Open / Print` tools, and 8-format export.
- **CSV & JUnit XML Exporters + CLI Hardening** (`export.mbt`, `cmd/main/main.mbt`): RFC 4180 CSV (`csv`, `diff-csv`, `samples-csv`) and XML 1.0 JUnit XML (`junit`), plus `--flag=value` parsing, subcommand `--help`, `--title` / `--suite-name`, misplaced gate-flag rejection, and unknown-arm diagnostics.
- **Mainstream Eval Schema Aliases** (`parser.mbt`): native integer `id` / `sample_id` / `case_id` normalization plus SWE-bench (`instance_id`, `resolved`) and `correct` / `agent` field aliases.
- **Cross-Domain Event-Agent Ablation Fixture** (`fixtures/event_agent_ablation.jsonl`, `fixtures/event_agent_rules.json`): sanitized 60-record, 3-arm, 372-case benchmark demonstrating benchmark-agnostic custom JSON rule attribution.
- **Packaging & CI Hardening**: `.moonignore` for lean `mooncakes.io` archives, explicit cross-backend `moon build --deny-warn --target all --release`, CLI E2E smoke tests, `moon doc` & package manifest verification, and dedicated macOS compatibility workflow (`.github/workflows/macos_compat.yml`).

### Fixed
- Multi-record `(arm, task_id)` aggregation bounds (`task_pass_rate <= 1.0`) and rate-consistent cross-product comparison in `analyzer.mbt`.
- Silent CI false-green edge cases in `gate.mbt` for empty datasets and comparison gates with zero shared tasks.
- Nested `usage` token/cost extraction, string `status`/`outcome`/`result` parsing in `parser.mbt`, and `NaN`/`Inf`/`-0.0` numeric hardening in `stats.mbt`.
- Opaque-origin sandbox clipboard fallback (`fallbackCopy`) and `postMessage` theme synchronization in `render_html.mbt`.

## [0.1.0] - 2026-12-27

### Added
- Initial pure MoonBit 1.0 core library (`whr7721/evaltrace`) with zero third-party runtime dependencies (`moonbitlang/core/json` only).
- Tolerant and strict JSONL trace parser, 6-class deterministic failure attribution (`E1`-`E6`) with JSON-configurable rule engine, 95% Wilson CI / P50 / P95 / McNemar χ² statistics, self-test fixture overfit & self-repair regression detection, declarative CI gate engine, Markdown/JSON/Text renderers, and standalone CLI (`cmd/main`).
