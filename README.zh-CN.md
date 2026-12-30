# evaltrace

[![CI](https://github.com/whr7721/evaltrace/actions/workflows/stable_check.yml/badge.svg)](https://github.com/whr7721/evaltrace/actions/workflows/stable_check.yml)
[![mooncakes.io](https://img.shields.io/badge/mooncakes.io-whr7721%2Fevaltrace-orange.svg)](https://mooncakes.io/docs/whr7721/evaltrace)
[![License: Apache-2.0](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](https://github.com/whr7721/evaltrace/blob/main/LICENSE)
[![MoonBit](https://img.shields.io/badge/MoonBit-1.0--rc3-purple.svg)](https://www.moonbitlang.com/)

[English README](https://github.com/whr7721/evaltrace/blob/main/README.md) | [**在线体验（纯浏览器离线工作台）**](https://whr7721.github.io/evaltrace/) | [**mooncakes.io 包文档**](https://mooncakes.io/docs/whr7721/evaltrace)

**纯 MoonBit 实现的 AI Agent JSONL 评测轨迹确定性失败归因、多臂消融回归对比与 CI 质量门禁引擎。**

`evaltrace` 是一个**零 LLM 依赖、基准无关（benchmark-agnostic）、跨全后端（`wasm` / `wasm-gc` / `js` / `native`）**的纯 MoonBit 开源工具库、命令行工具与浏览器离线工作台。**核心根包 `whr7721/evaltrace` 零外部依赖（仅依赖标准库 `moonbitlang/core/json`，仅 `cmd/main` CLI 子包使用官方 `moonbitlang/x/fs` 读写本地文件）**，可离线毫秒级分析 AI Agent / LLM 评测产出的 JSONL 轨迹文件，通过通用默认规则 + 外部 JSON 配置完成失败根因归因、自测过拟合与多轮回灌退化检测、统计置信区间与配对检验，以及自动化 CI 质量门禁。

![EvalTrace 浏览器离线交互工作台](https://raw.githubusercontent.com/whr7721/evaltrace/main/docs/assets/playground-overview.png)

![EvalTrace 离线交互 HTML5 + 内联 SVG 报告](https://raw.githubusercontent.com/whr7721/evaltrace/main/docs/assets/html-report-charts.png)

---

## 解决的真实工程痛点

1. **LLM-as-a-Judge 成本高且不可复现**：在 CI 回归阶段，用大模型做失败归因既耗时耗费 Token，又容易因采样抖动导致门禁误报；大量工程根因（路径/参数缺失、超时/限流/沙箱拦截、语法或编译崩溃、测试夹具过拟合）完全可以通过确定性规则与统计指标精准定位。
2. **总通过率掩盖“自测过拟合”与“局部退化”**：在引入多轮自修复（Self-Repair）后，Agent 可能在自测集上越改越高，却因为硬编码了合成测试文件名而在隐藏集上反而低于基线组；或者第 2 轮改坏了第 1 轮已通过的逻辑，需要追踪 Best-of-N 是否成功保底。
3. **一次性分析脚本高度硬编码、难以复用**：`evaltrace` 将基准无关的通用归因引擎与外部 JSON 规则/门禁配置（`--rules` / `--policy`）彻底解耦，不同评测基准无需改动源码即可复用同一套离线分析与 CI 门禁工具。

---

## 核心特性

### 1. 容错 & 严格双模式 JSONL 轨迹解析器（`parser.mbt`）
- 开箱免适配兼容主流评测日志：**SWE-bench**（`instance_id`、`resolved`）、**OpenAI Evals / GSM8K**（字符串或整数型 `id`/`sample_id`、`correct`、嵌套 `usage` Token/Cost）、**Inspect AI**（`outcome`/`result` 字符串状态）以及**多轮自修复消融轨迹**（`details`/`cases`、`hidden_pass`/`hidden_total`、`self_rounds`、`chosen_round`、`llm_calls`、`elapsed_sec`/`latency_ms`）。
- 默认容错模式下自动跳过空行、按 1-based 行号收集所有格式错误与缺字段诊断（`ParseDiagnostic`），不因单行脏数据中断整份日志审计；支持 `parse_jsonl_strict` / `--strict` 严格失败模式。

### 2. 确定性 6 类失败归因 + JSON 数据驱动规则引擎（`rules.mbt` & `config.mbt`）
内置基准无关的通用 Agent 工程失败规则，覆盖 6 类根因枚举（`FailureCategory`）：
- `E1_PATH_OR_INPUT`：标准操作系统/命令行路径、文件名或必需参数缺失错误
- `E2_FIXTURE_OVERFIT`：合成自测夹具泄露，或候选组在隐藏集掉分于基线组且伴随路径失败
- `E3_LOGIC_OR_BOUNDARY`：核心逻辑、输出格式或边界条件漏判
- `E4_RUNTIME_OR_SYNTAX`：语法/编译错误、未捕获运行时异常或崩溃
- `E5_TOOL_OR_TIMEOUT`：工具调用错误、沙箱拦截、限流/上下文超限或执行超时
- `E6_CHECKER_OR_HARNESS`：评测框架、校验器或打分器内部异常

每条归因均返回 `(FailureCategory, matched_rule)` 解释依据；支持通过 `RuleSet::default()` / `RuleSet::empty()` 编程扩展，或直接通过外部 JSON 配置文件（`parse_ruleset_json` / `--rules`）按优先级注入或替换业务专属规则。

### 3. 统计严谨的多臂消融与回归审计（`stats.mbt` & `analyzer.mbt`）
- **95% Wilson Score 置信区间**：避免小样本基准只看点估计导致误判。
- **线性插值延迟分位数与成本汇总**：自动计算各实验组平均耗时、`P50` / `P95` 耗时、平均 LLM 调用次数、总 Token 与费用。
- **双臂配对差异矩阵（`compare_arms`）**：输出逐任务 `improved` / `regressed` / `unchanged`、净增用例数、通过率变化，以及基于配对用例 `(task_id, case_id)` 的 **连续性校正 McNemar χ² 检验统计量**。
- **多轮自修复退化与 Best-of-N 追踪**：自动识别 `round[k+1] < round[k]` 的回灌退化事件，判断 `chosen_round` 是否成功通过 Best-of-N 策略保底，并列出候选组低于基线组的过拟合/回退任务。

### 4. 声明式 CI 质量门禁（`gate.mbt` & `config.mbt`）
支持通过 JSON 策略文件（`parse_gate_policy_json` / `--policy`）声明门禁门槛，并允许通过命令行参数临时覆盖个别阈值：
- `min_pass_rate` / `min_task_pass_rate`（最低用例/全过任务通过率）
- `max_regressions` / `max_overfit_tasks`（最大允许退化/过拟合任务数）
- `max_runtime_error_rate`（最大运行/超时异常占比）
- `max_p95_latency_sec`（P95 延迟上限）
- `max_parse_errors`（JSONL 解析错误上限）
- `min_net_case_delta`（相对基线的最小净增用例数）

CLI 门禁命令返回标准退出码：`0`（通过）、`2`（门禁失败）、`1`（参数/配置校验/文件/严格解析错误），可直接接入 GitHub Actions / GitLab CI。

### 5. 多格式确定性报告渲染与 CI 导出（`render.mbt`、`export.mbt` & `render_html.mbt`）
- **Markdown**：含 Token/Cost 汇总与失败样本排错表，可直接贴入 PR 评论或实验报告
- **JSON**：结构化可机读输出（通过 `@json.valid` 严格校验）
- **Text**：适合终端快速浏览的紧凑摘要与失败样本明细
- **CSV（RFC 4180）**：支持实验臂汇总（`render_csv`）、逐任务消融对比（`render_comparison_csv`）与失败样本表（`render_samples_csv`）
- **JUnit XML（XML 1.0）**：标准 `<testsuites>` / `<testsuite>` / `<testcase>` / `<properties>` 输出（`render_junit_xml`），自动过滤非法控制字符，可直接接入 GitHub Actions / GitLab CI / Jenkins 测试面板
- **离线交互 HTML + 内联 SVG（`render_html.mbt`）**：零外部 CDN/JS/CSS 依赖、支持明/暗主题切换与打印导出，内置 95% Wilson CI 误差棒条形图、E1–E6 错因堆叠图、双臂发散 Delta 图、门禁红绿灯与零 `innerHTML` 失败样本交互筛选表
- **纯浏览器离线交互工作台（`js_api/` + `docs/`）**：通过薄桥接包 `js_api/` 直接 `moon build --target js --release` 编译为零 `node:*` 依赖的纯浏览器 ESM 引擎，零 `npm` 构建即可在 GitHub Pages 上离线拖拽分析 JSONL、实时开关领域规则看 `E4` 归零、点击失败样本 `+Rule` 一键回传规则重算图表、拖动门禁滑块并一键导出 8 种格式报告

---

## 实测性能与工程指标

基于 MoonBit `v1.0.0-rc3`（`moon build --target js --release`，Node.js 20 预热后中位耗时）：

| 测试负载 / 工程指标 | 数据规模 | 输出目标 | 实测结果 |
| :--- | :--- | :--- | :--- |
| **Coding Agent 3 臂消融** | 12 条记录 / 60 用例 | 完整交互 HTML + 3 张内联 SVG | **2.5 ms** |
| **Event-Driven Agent + 7 条 JSON 规则** | 60 条记录 / 372 用例 | 完整交互 HTML + 3 张内联 SVG | **4.5 ms** |
| **中等规模回归批次** | 1,000 条记录 / 6,200 用例 | 结构化 JSON 审计报告 | **75.5 ms** |
| **万级流式压力测试** | 10,000 条记录 / 62,000 用例 | 终端紧凑 Text 报告 | **730.6 ms**（约 8.48 万用例/秒） |
| **纯浏览器 JS ESM 引擎体积** | 零 `node:*` / 零 npm 依赖 | Raw / Gzip 产物体积 | **794.1 KB** raw / **111.3 KB** gzip |
| **核心库测试与行覆盖率** | Wasm 39 项 / JS 43 项测试 | 核心 `.mbt` 模块行覆盖率 | **94.9%**（`2141 / 2255` 行） |

---

## 浏览器离线交互工作台（GitHub Pages）

无需安装任何环境，所有 JSONL 轨迹解析、归因、统计检验与门禁判定 100% 在本地浏览器内存由 MoonBit 编译产物执行（零数据上传）：

- **在线体验**：https://whr7721.github.io/evaltrace/
- **本地构建与启动**：

```bash
# 重新编译 MoonBit js_api 产物并同步到 docs/
node scripts/sync_docs.mjs

# 运行纯浏览器 ESM 端到端冒烟与防漂移校验
node scripts/smoke_js_api.mjs

# 启动本地静态服务（浏览器 ES Module 需通过 HTTP 访问，不支持直接双击 file://）
python3 -m http.server -d docs 8000
```

---

## 快速体验（CLI）

内置多臂消融示例数据与 JSON 配置样例，零配置即可运行：

```bash
# 运行内置示例（支持 md / text / json / csv / junit / html）
moon run cmd/main -- demo --format md
moon run cmd/main -- demo --format csv
moon run cmd/main -- demo --format junit
moon run cmd/main -- demo --format html --out demo_report.html

# 加载自定义 JSON 归因规则审计本地轨迹文件（可通过 --max-samples N 控制每臂样本上限，默认 8）
moon run cmd/main -- audit fixtures/sample_ablation.jsonl \
  --rules fixtures/custom_rules.json --max-samples 12 --format md

# 跨领域案例：60 条事件驱动 Agent 3 臂消融轨迹（372 用例），不改一行代码换 --rules 直出离线 HTML+SVG 报告
# 说明：policy_shift_2h 场景中的 elapsed_sec 为 2 小时仿真回放窗口时长。
moon run cmd/main -- audit fixtures/event_agent_ablation.jsonl \
  --rules fixtures/event_agent_rules.json \
  --baseline direct_push --candidate dual_lane_router \
  --format html --out event_agent_report.html

# 指定基线臂与候选臂做消融对比（--format csv 可导出逐任务对比表）
moon run cmd/main -- compare fixtures/sample_ablation.jsonl \
  --baseline plan_act --candidate self_repair --format text

# 使用外部 JSON 策略文件执行 CI 质量门禁并导出 JUnit XML（通过返回 0，未通过返回 2）
moon run cmd/main -- gate fixtures/sample_ablation.jsonl \
  --rules fixtures/custom_rules.json \
  --policy fixtures/ci_policy.json \
  --baseline plan_act --candidate self_repair \
  --format junit --out evaltrace-junit.xml

# 基于 JSON 策略文件并由 CLI 临时覆盖更严阈值
moon run cmd/main -- gate fixtures/sample_ablation.jsonl \
  --policy fixtures/ci_policy.json --max-regressions 0 --format text

# 使用 JS 后端导出 JSON 报告到文件
moon run --target js cmd/main -- audit fixtures/sample_ablation.jsonl \
  --format json --out report.json
```

---

## 作为 MoonBit 库使用

```moonbit
let trace = @evaltrace.sample_ablation_jsonl()
let policy = @evaltrace.GatePolicy::recommended(target_arm=Some("self_repair"))
let (report, verdict) = @evaltrace.gate_jsonl(
  trace,
  policy,
  baseline_arm=Some("plan_act"),
  candidate_arm=Some("self_repair"),
)
let markdown = @evaltrace.render_markdown(report, verdict=Some(verdict))
```

完整可运行文档测试见 [README.mbt.md](https://github.com/whr7721/evaltrace/blob/main/README.mbt.md)。

---

## 工程验证与测试覆盖

项目在 MoonBit `v1.0.0-rc3` 工具链下完成严格门禁校验：

```bash
moon fmt
moon info
moon check --deny-warn --target all
moon build --deny-warn --target all --release
moon test --deny-warn --target wasm
moon test --deny-warn --target wasm-gc
moon test --deny-warn --target js
moon test --deny-warn --target wasm --release
moon doc
moon test --target wasm --enable-coverage
moon coverage report -f summary
```

> 说明：Windows 本地编译 `native` 后端需 MSVC (`cl.exe`) 环境；`wasm`、`wasm-gc` 与 `js` 后端在 Windows / macOS / Linux 上均可开箱运行。GitHub Actions 主门禁 `.github/workflows/stable_check.yml` 会在每次 Push / PR 上覆盖 Linux 与 Windows 的全后端 `check` / `build` / `test` / `doc` 与打包预检，另配有独立 `.github/workflows/macos_compat.yml` 用于 macOS 兼容性校验。

---

## 目录结构

```text
evaltrace/
├── moon.mod                       # MoonBit 1.0 模块元数据
├── moon.pkg                       # 核心库依赖（仅 moonbitlang/core/json）
├── types.mbt                      # 领域代数数据类型与门禁结构定义
├── stats.mbt                      # Wilson 95% CI、分位数、McNemar 检验与数值格式化
├── parser.mbt                     # 容错/严格 JSONL 轨迹解析器
├── rules.mbt                      # 通用 6 类确定性失败归因与可扩展规则引擎
├── config.mbt                     # 外部 JSON 规则集与 CI 门禁策略加载校验器
├── analyzer.mbt                   # 多臂聚合、双臂配对对比、回灌退化与过拟合审计
├── gate.mbt                       # 声明式 CI 质量门禁评估器
├── render.mbt                     # Markdown / JSON / Text 报告渲染器
├── export.mbt                     # RFC 4180 CSV 与 XML 1.0 JUnit XML 导出器
├── render_html.mbt                # 零外链离线交互 HTML5 + 内联 SVG 可视化报告渲染器
├── sample.mbt                     # 内置可复现多臂消融示例数据集
├── evaltrace.mbt                  # 顶层门面 API
├── *_test.mbt / *_wbtest.mbt      # 黑盒与白盒高覆盖单元测试套件
├── cmd/main/                      # 独立可执行 CLI 工具
├── js_api/                        # 纯浏览器 JS ESM 薄桥接包（零 @x/fs 依赖）
├── docs/                          # GitHub Pages 零构建离线交互工作台
├── scripts/                       # JS 引擎同步（sync_docs.mjs）与端到端冒烟校验（smoke_js_api.mjs）
├── fixtures/                      # 示例 JSONL 轨迹与自定义规则/门禁 JSON 配置
└── .github/workflows/             # 跨平台自动化 CI 校验
```

---

## 开源协议

本项目采用 [Apache-2.0](https://github.com/whr7721/evaltrace/blob/main/LICENSE) 开源协议，全部代码使用纯 MoonBit 原创设计与实现。
