# evaltrace

[![License: Apache-2.0](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)
[![MoonBit](https://img.shields.io/badge/MoonBit-1.0--rc-purple.svg)](https://www.moonbitlang.com/)

[English README](README.md)

**纯 MoonBit 实现的 AI Agent JSONL 评测轨迹确定性失败归因、多臂消融回归对比与 CI 质量门禁引擎。**

`evaltrace` 是一个**零 LLM 依赖、完全确定性、跨全后端（`wasm` / `wasm-gc` / `js` / `native`）**的纯 MoonBit 开源工具库与命令行工具。核心库仅依赖 `moonbitlang/core` 标准库（零第三方依赖），可离线、毫秒级分析 AI Agent / LLM 评测产出的 JSONL 轨迹文件，完成失败根因归因、自测过拟合与多轮回灌退化检测、统计置信区间与配对检验、以及自动化 CI 质量门禁。

---

## 项目背景与解决的真实痛点

本项目提炼自我们在 AI Agent 自动化开发与评测基准中的真实工程痛点（在多组消融实验 `A_direct` / `B_elicit` / `C_harness` 上运行隐藏测试集时）：

1. **LLM-as-a-Judge 成本高且不可复现**：在 CI 回归阶段，用大模型做失败归因不仅耗时耗费 Token，还会因采样抖动导致门禁误报；大量工程根因（路径提取失败、超时/沙箱拦截、语法异常、测试夹具过拟合）完全可以通过确定性规则与统计指标精准定位。
2. **总通过率掩盖“自测过拟合”与“局部退化”**：在引入多轮失败回灌（Self-Repair）后，Agent 可能在自测集上越改越高，却因为硬编码了自测样本文件名而在隐藏集上反而低于基线组；或者第 2 轮回灌写坏了第 1 轮已通过的逻辑，需要追踪 Best-of-N 是否成功保底。
3. **填补 MoonBit 生态空白**：当前 `mooncakes.io` 已有底层 JSONL 解析与运行时 Span 采集库，但尚无面向 **AI Agent 离线评测归因、多臂消融统计对比与 CI 回归门禁** 的纯 MoonBit 开源组件。

---

## 核心特性

### 1. 容错 & 严格双模式 JSONL 轨迹解析器（`parser.mbt`）
- 同时兼容**多断言评测基准轨迹**（`details`/`cases`、`hidden_pass`/`hidden_total`、`self_rounds`、`chosen_round`、`llm_calls`、`elapsed_sec`/`latency_ms`、Token 与成本字段）以及**单条扁平 Agent 评测轨迹**（`id`、`model`、`success`、`output`、`error`）。
- 默认容错模式下自动跳过空行、按 1-based 行号收集所有格式错误与缺字段诊断（`ParseDiagnostic`），不因单行脏数据中断整份日志审计；支持 `parse_jsonl_strict` / `--strict` 严格失败模式。

### 2. 确定性 6 类失败归因 + 可扩展自定义规则引擎（`rules.mbt`）
内置中英文双语高频 Agent 工程失败规则，覆盖 6 类根因枚举（`FailureCategory`）：
- `E1_PATH_OR_INPUT`：自然语言指令中的目标文件名 / 路径 / 参数提取失败
- `E2_FIXTURE_OVERFIT`：自测夹具过拟合（泄露自测样本名，或候选组在隐藏集掉分于基线组且伴随路径解析失败）
- `E3_LOGIC_OR_BOUNDARY`：核心逻辑、输出格式或边界条件漏判
- `E4_RUNTIME_OR_SYNTAX`：语法错误、未捕获运行时异常或崩溃
- `E5_TOOL_OR_TIMEOUT`：工具调用错误、沙箱拦截、限流或执行超时
- `E6_CHECKER_OR_HARNESS`：评测框架或断言检查器内部异常

每条归因均返回 `(FailureCategory, matched_rule)` 解释依据；支持通过 `RuleSet::with_rule` 与 `RuleSet::with_fixture_hint` 按优先级扩展团队自定义规则（支持 `Contains` / `StartsWith` / `EndsWith` / `Equals` 四种算子、字段作用域与大小写开关）。

### 3. 统计严谨的多臂消融与回归审计（`stats.mbt` & `analyzer.mbt`）
- **95% Wilson Score 置信区间**：避免小样本基准（如 50–100 条用例）只看点估计导致误判。
- **线性插值延迟分位数**：自动计算各实验组平均耗时与 `P50` / `P95` 耗时、平均 LLM 调用次数、总 Token 与费用。
- **双臂配对差异矩阵（`compare_arms`）**：输出逐任务 `improved` / `regressed` / `unchanged`、净增用例数、通过率变化，以及基于配对用例 `(task_id, case_id)` 的 **连续性校正 McNemar $\chi^2$ 检验统计量**。
- **多轮自修复退化与 Best-of-N 追踪**：自动识别 `round[k+1] < round[k]` 的回灌退化事件，并判断 `chosen_round` 是否成功通过 Best-of-N 策略保底，同时列出候选组低于基线组的过拟合/回退任务。

### 4. 声明式 CI 质量门禁（`gate.mbt`）
支持通过 `GatePolicy` 组合任意门禁规则：
- `min_pass_rate` / `min_task_pass_rate`（最低用例/全过任务通过率）
- `max_regressions` / `max_overfit_tasks`（最大允许退化/过拟合任务数）
- `max_runtime_error_rate`（最大运行/超时异常占比）
- `max_p95_latency_sec`（P95 延迟上限）
- `max_parse_errors`（JSONL 解析错误上限）
- `min_net_case_delta`（相对基线的最小净增用例数）

CLI 门禁命令自动返回标准退出码：`0`（通过）、`2`（门禁失败）、`1`（参数/文件/严格解析错误），可直接接入 GitHub Actions / GitLab CI。

### 5. 多格式确定性报告渲染（`render.mbt`）
- **Markdown**：可直接贴入 PR 评论或实验报告的多维度审计表格
- **JSON**：结构化可机读输出（通过 `@json.valid` 严格校验）
- **Text**：适合终端快速浏览的紧凑摘要

---

## 快速体验（CLI）

内置真实多臂消融示例数据，零配置一键体验：

```bash
# 运行内置示例（支持 md / text / json）
moon run cmd/main -- demo --format md
moon run cmd/main -- demo --format text

# 审计本地 JSONL 轨迹文件
moon run cmd/main -- audit fixtures/sample_ablation.jsonl --format md

# 指定基线臂与候选臂做消融对比
moon run cmd/main -- compare fixtures/sample_ablation.jsonl \
  --baseline B_elicit --candidate C_harness --format text

# CI 质量门禁（通过返回退出码 0，未通过返回退出码 2）
moon run cmd/main -- gate fixtures/sample_ablation.jsonl \
  --arm C_harness --baseline B_elicit --candidate C_harness \
  --min-pass-rate 0.80 --max-regressions 1 --max-parse-errors 0 \
  --format text

# 使用 JS 后端导出 JSON 报告到文件
moon run --target js cmd/main -- audit fixtures/sample_ablation.jsonl \
  --format json --out report.json
```

---

## 作为 MoonBit 库使用

```moonbit
let trace = @evaltrace.sample_ablation_jsonl()
let policy = @evaltrace.GatePolicy::recommended(target_arm=Some("C_harness"))
let (report, verdict) = @evaltrace.gate_jsonl(
  trace,
  policy,
  baseline_arm=Some("B_elicit"),
  candidate_arm=Some("C_harness"),
)
let markdown = @evaltrace.render_markdown(report, verdict=Some(verdict))
```

完整可运行文档测试见 [README.mbt.md](README.mbt.md)。

---

## 工程验证与测试覆盖

项目在 MoonBit `v1.0.0-rc3` 工具链下完成严格门禁校验：

```bash
moon fmt
moon info
moon check --deny-warn --target all
moon test --deny-warn --target wasm
moon test --deny-warn --target wasm-gc
moon test --deny-warn --target js
moon test --deny-warn --target wasm --release
moon test --target wasm --enable-coverage
moon coverage report -f summary
```

> 说明：Windows 本地编译 `native` 后端需 MSVC (`cl.exe`) 环境；`wasm`、`wasm-gc` 与 `js` 后端在 Windows / macOS / Linux 上均可开箱运行，GitHub Actions 工作流 `.github/workflows/stable_check.yml` 会在三平台执行全后端测试。

---

## 目录结构

```text
evaltrace/
├── moon.mod                      # MoonBit 1.0 模块元数据
├── moon.pkg                      # 核心库依赖（仅 moonbitlang/core/json）
├── types.mbt                     # 领域代数数据类型与门禁结构定义
├── stats.mbt                     # Wilson 95% CI、分位数、McNemar 检验与数值格式化
├── parser.mbt                    # 容错/严格 JSONL 轨迹解析器
├── rules.mbt                     # 6 类确定性失败归因与可扩展规则引擎
├── analyzer.mbt                  # 多臂聚合、双臂配对对比、回灌退化与过拟合审计
├── gate.mbt                      # 声明式 CI 质量门禁评估器
├── render.mbt                    # Markdown / JSON / Text 报告渲染器
├── sample.mbt                    # 内置可复现多臂消融示例数据集
├── evaltrace.mbt                 # 顶层门面 API
├── *_test.mbt / *_wbtest.mbt     # 黑盒与白盒高覆盖单元测试套件
├── cmd/main/                     # 独立可执行 CLI 工具
├── fixtures/sample_ablation.jsonl# 示例 JSONL 评测轨迹文件
├── docs/                         # 项目申报书与分天迭代计划
└── .github/workflows/            # 跨平台自动化 CI 校验
```

---

## 开源协议与说明

本项目采用 [Apache-2.0](LICENSE) 开源协议。核心算法设计与工程需求源自作者团队在 AI Agent 自动化评测基准中的真实实践，并完全采用纯 MoonBit 从零重新设计与扩展实现。
