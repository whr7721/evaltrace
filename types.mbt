///|
/// Failure root-cause categories for deterministic Agent evaluation attribution.
#derive(Eq, Debug)
pub(all) enum FailureCategory {
  /// Natural-language input / file path / target argument extraction failure.
  E1PathOrInput
  /// Self-test fixture memorization or overfitting relative to a baseline arm.
  E2FixtureOverfit
  /// Core logic, formatting, or edge-case boundary mismatch.
  E3LogicOrBoundary
  /// Syntax error, uncaught runtime exception, or crash.
  E4RuntimeOrSyntax
  /// Tool invocation error, sandbox block, rate limit, or execution timeout.
  E5ToolOrTimeout
  /// Evaluation harness, verifier, or checker infrastructure error.
  E6CheckerOrHarness
}

///|
/// Stable machine-readable code for a failure category.
pub fn FailureCategory::code(self : FailureCategory) -> String {
  match self {
    E1PathOrInput => "E1_PATH_OR_INPUT"
    E2FixtureOverfit => "E2_FIXTURE_OVERFIT"
    E3LogicOrBoundary => "E3_LOGIC_OR_BOUNDARY"
    E4RuntimeOrSyntax => "E4_RUNTIME_OR_SYNTAX"
    E5ToolOrTimeout => "E5_TOOL_OR_TIMEOUT"
    E6CheckerOrHarness => "E6_CHECKER_OR_HARNESS"
  }
}

///|
/// Short human-readable label for reports.
pub fn FailureCategory::label(self : FailureCategory) -> String {
  match self {
    E1PathOrInput => "Path / Input Extraction Failure"
    E2FixtureOverfit => "Self-Fixture Overfitting"
    E3LogicOrBoundary => "Logic or Boundary Mismatch"
    E4RuntimeOrSyntax => "Runtime or Syntax Error"
    E5ToolOrTimeout => "Tool / Sandbox / Timeout Failure"
    E6CheckerOrHarness => "Harness or Checker Error"
  }
}

///|
/// All failure categories in canonical reporting order.
pub fn FailureCategory::all() -> Array[FailureCategory] {
  [
    E1PathOrInput,
    E2FixtureOverfit,
    E3LogicOrBoundary,
    E4RuntimeOrSyntax,
    E5ToolOrTimeout,
    E6CheckerOrHarness,
  ]
}

///|
pub impl Show for FailureCategory with fn output(self, logger) {
  logger.write_string(self.code())
}

///|
pub impl ToJson for FailureCategory with fn to_json(self) {
  Json::string(self.code())
}

///|
/// Target text field inspected by a custom attribution rule.
#derive(Eq, Debug)
pub(all) enum RuleField {
  /// Match against case output (`CaseOutcome::output`).
  Output
  /// Match against error text (case error or record error).
  ErrorText
  /// Match against case identifier (`CaseOutcome::case_id`).
  CaseId
  /// Match against either output or error text.
  AnyText
}

///|
/// String matching operator supported by deterministic rules.
#derive(Eq, Debug)
pub(all) enum MatchOp {
  Contains
  StartsWith
  EndsWith
  Equals
}

///|
/// A single deterministic attribution rule evaluated in priority order.
#derive(Eq, Debug)
pub(all) struct AttributionRule {
  name : String
  category : FailureCategory
  field : RuleField
  op : MatchOp
  pattern : String
  case_insensitive : Bool
  /// Lower numbers are evaluated first.
  priority : Int32
  /// Optional case_id that should be excluded from this rule (e.g., "missing_file").
  exclude_case_id : String?
}

///|
/// Collection of attribution rules plus optional overfit-detection settings.
#derive(Eq, Debug)
pub(all) struct RuleSet {
  rules : Array[AttributionRule]
  /// Substrings indicating leaked self-test / synthetic fixture names.
  fixture_hints : Array[String]
  /// Path-extraction failure phrases also used for peer-baseline overfit checks.
  path_failure_hints : Array[String]
  /// Whether to classify candidate drops vs baseline with path failures as E2.
  detect_peer_overfit : Bool
}

///|
/// Result of a single assertion or test case inside a task run.
#derive(Eq, Debug)
pub(all) struct CaseOutcome {
  case_id : String
  passed : Bool
  output : String
  error : String?
}

///|
/// Score recorded during one self-repair / iterative refinement round.
#derive(Eq, Debug)
pub(all) struct RoundScore {
  round : Int32
  passed : Int32
}

///|
/// Normalized representation of one JSONL evaluation trace record.
#derive(Eq, Debug)
pub(all) struct TraceRecord {
  /// 1-based line number in the source JSONL stream.
  line : Int32
  task_id : String
  arm : String
  passed_cases : Int32
  total_cases : Int32
  llm_calls : Int32
  elapsed_sec : Double
  total_tokens : Int32
  cost_usd : Double
  error : String?
  chosen_round : Int32?
  self_rounds : Array[RoundScore]
  details : Array[CaseOutcome]
}

///|
/// Non-fatal diagnostic recorded when parsing malformed or incomplete JSONL lines.
#derive(Eq, Debug)
pub(all) struct ParseDiagnostic {
  line : Int32
  message : String
  raw_excerpt : String
}

///|
/// Result of parsing a JSONL trace document.
#derive(Eq, Debug)
pub(all) struct ParseResult {
  records : Array[TraceRecord]
  diagnostics : Array[ParseDiagnostic]
  total_lines : Int32
}

///|
/// Error raised by strict parsing entrypoints when any line fails validation.
#derive(Eq, Debug)
pub(all) suberror TraceParseError {
  InvalidLines(Array[ParseDiagnostic])
}

///|
/// Wilson score 95% confidence interval for a binomial proportion.
#derive(Eq, Debug)
pub(all) struct WilsonInterval {
  lower : Double
  upper : Double
}

///|
/// Representative failed case captured for human triage.
#derive(Eq, Debug)
pub(all) struct FailureSample {
  line : Int32
  task_id : String
  arm : String
  case_id : String
  category : FailureCategory
  matched_rule : String
  excerpt : String
}

///|
/// Category count pair for deterministic ordered serialization.
#derive(Eq, Debug)
pub(all) struct CategoryCount {
  category : FailureCategory
  count : Int32
  share_pct : Double
}

///|
/// Aggregated performance and failure breakdown for a single evaluation arm.
#derive(Eq, Debug)
pub(all) struct ArmSummary {
  arm : String
  record_count : Int32
  total_tasks : Int32
  full_pass_tasks : Int32
  task_pass_rate : Double
  total_cases : Int32
  passed_cases : Int32
  failed_cases : Int32
  pass_rate : Double
  pass_rate_ci95 : WilsonInterval
  error_records : Int32
  runtime_error_rate : Double
  total_llm_calls : Int32
  avg_llm_calls : Double
  total_tokens : Int32
  total_cost_usd : Double
  avg_latency_sec : Double
  p50_latency_sec : Double
  p95_latency_sec : Double
  category_counts : Array[CategoryCount]
  samples : Array[FailureSample]
}

///|
/// Multi-round self-repair degradation event (round k+1 scored worse than round k).
#derive(Eq, Debug)
pub(all) struct RegressionEvent {
  arm : String
  task_id : String
  from_round : Int32
  from_pass : Int32
  to_round : Int32
  to_pass : Int32
  chosen_round : Int32?
  rescued_by_best_of_n : Bool
  final_pass : Int32
  final_total : Int32
}

///|
/// Task where candidate arm regressed below baseline arm (potential overfit or drift).
#derive(Eq, Debug)
pub(all) struct OverfitTask {
  task_id : String
  baseline_arm : String
  candidate_arm : String
  baseline_pass : Int32
  candidate_pass : Int32
  total_cases : Int32
  self_rounds : Array[RoundScore]
}

///|
/// Per-task comparison status between baseline and candidate arms.
#derive(Eq, Debug)
pub(all) enum DeltaStatus {
  Improved
  Regressed
  Unchanged
}

///|
pub fn DeltaStatus::as_str(self : DeltaStatus) -> String {
  match self {
    Improved => "improved"
    Regressed => "regressed"
    Unchanged => "unchanged"
  }
}

///|
/// Task-level diff entry between two evaluation arms.
#derive(Eq, Debug)
pub(all) struct TaskDelta {
  task_id : String
  baseline_pass : Int32
  candidate_pass : Int32
  total_cases : Int32
  delta : Int32
  status : DeltaStatus
}

///|
/// Pairwise ablation comparison between a baseline arm and a candidate arm.
#derive(Eq, Debug)
pub(all) struct ArmComparison {
  baseline_arm : String
  candidate_arm : String
  shared_tasks : Int32
  improved_tasks : Int32
  regressed_tasks : Int32
  unchanged_tasks : Int32
  baseline_cases_passed : Int32
  candidate_cases_passed : Int32
  shared_total_cases : Int32
  net_case_delta : Int32
  pass_rate_delta_pct : Double
  /// Case-level contingency counts on paired cases (matching task_id + case_id).
  paired_cases : Int32
  both_pass : Int32
  only_baseline_pass : Int32
  only_candidate_pass : Int32
  both_fail : Int32
  /// Continuity-corrected McNemar chi-squared statistic on paired cases.
  mcnemar_chi2_cc : Double
  task_deltas : Array[TaskDelta]
}

///|
/// Complete deterministic audit report across all arms in a trace dataset.
#derive(Eq, Debug)
pub(all) struct AuditReport {
  total_lines : Int32
  total_records : Int32
  parse_error_count : Int32
  diagnostics : Array[ParseDiagnostic]
  overall_cases : Int32
  overall_passed : Int32
  overall_failed : Int32
  overall_pass_rate : Double
  overall_categories : Array[CategoryCount]
  arms : Array[ArmSummary]
  comparison : ArmComparison?
  self_repair_regressions : Array[RegressionEvent]
  overfit_tasks : Array[OverfitTask]
}

///|
/// Declarative quality thresholds enforced by the CI regression gate.
#derive(Eq, Debug)
pub(all) struct GatePolicy {
  /// Optional arm name to evaluate; defaults to candidate arm or last arm.
  target_arm : String?
  /// Minimum case pass rate in [0.0, 1.0].
  min_pass_rate : Double?
  /// Minimum full-task pass rate in [0.0, 1.0].
  min_task_pass_rate : Double?
  /// Maximum allowed regressed tasks relative to baseline arm.
  max_regressions : Int32?
  /// Maximum allowed overfit / drop-vs-baseline tasks.
  max_overfit_tasks : Int32?
  /// Maximum allowed runtime/syntax failure rate in [0.0, 1.0].
  max_runtime_error_rate : Double?
  /// Maximum allowed P95 latency in seconds.
  max_p95_latency_sec : Double?
  /// Maximum allowed malformed JSONL lines.
  max_parse_errors : Int32?
  /// Minimum required net case delta vs baseline arm.
  min_net_case_delta : Int32?
}

///|
/// Single failed CI gate rule with observed vs expected threshold.
#derive(Eq, Debug)
pub(all) struct GateViolation {
  rule : String
  actual : String
  threshold : String
  message : String
}

///|
/// Final verdict emitted by `evaluate_gate`.
#derive(Eq, Debug)
pub(all) struct GateVerdict {
  passed : Bool
  evaluated_arm : String?
  checked_rules : Int32
  violations : Array[GateViolation]
}
