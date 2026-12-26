///|
/// Library semantic version string.
pub fn version() -> String {
  "0.1.0"
}

///|
/// High-level one-shot helper: parses a JSONL trace string, runs full attribution &
/// ablation analysis, and returns the structured `AuditReport`.
pub fn audit_jsonl(
  input : String,
  rules~ : RuleSet = RuleSet::default(),
  baseline_arm~ : String? = None,
  candidate_arm~ : String? = None,
) -> AuditReport {
  analyze_jsonl(input, rules~, baseline_arm~, candidate_arm~)
}

///|
/// High-level one-shot helper: parses a JSONL trace string, runs attribution &
/// ablation analysis, and evaluates it against a `GatePolicy`.
pub fn gate_jsonl(
  input : String,
  policy : GatePolicy,
  rules~ : RuleSet = RuleSet::default(),
  baseline_arm~ : String? = None,
  candidate_arm~ : String? = None,
) -> (AuditReport, GateVerdict) {
  let report = analyze_jsonl(input, rules~, baseline_arm~, candidate_arm~)
  let verdict = evaluate_gate(report, policy)
  (report, verdict)
}
