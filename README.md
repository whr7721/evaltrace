# evaltrace

[![License: Apache-2.0](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)
[![MoonBit](https://img.shields.io/badge/MoonBit-1.0--rc-purple.svg)](https://www.moonbitlang.com/)

**Deterministic AI Agent JSONL Trace Attribution, Multi-Arm Ablation Diff, and CI Regression Gate in Pure MoonBit.**

`evaltrace` is a zero-LLM, cross-target (`wasm`, `wasm-gc`, `js`, `native`) MoonBit library and CLI for offline AI Agent evaluation analytics.

## Problem Statement

Evaluating tool-use and coding Agents across prompt variants, harnesses, and self-repair rounds produces large JSONL trace logs where:
- LLM-as-a-Judge is slow, non-deterministic, and expensive for CI regression triage.
- Aggregate pass rates mask silent per-task regressions and self-test fixture overfitting.

## Roadmap

- [x] **Milestone 1**: Core domain types & tolerant/strict JSONL trace parser with 1-based line diagnostics (#1)
- [ ] **Milestone 2**: Statistical primitives (Wilson 95% CI, P50/P95 latency, McNemar $\chi^2$) & extensible E1–E6 attribution rule engine (#2)
- [ ] **Milestone 3**: Multi-arm ablation comparator, self-repair Best-of-N/overfit audit, and declarative CI `GatePolicy` (#3)
- [ ] **Milestone 4**: Markdown/JSON/Text renderers, cross-target CLI (`demo`/`audit`/`compare`/`gate`), bilingual README & runnable doc-tests (#4)

## Development

```bash
moon fmt
moon info
moon check --deny-warn --target all
moon test --deny-warn --target wasm
moon test --deny-warn --target js
```

## License

Licensed under the [Apache License, Version 2.0](LICENSE).
