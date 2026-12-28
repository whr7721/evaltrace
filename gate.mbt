///|
/// Creates an empty `GatePolicy` with no active constraints.
/// Populate only the thresholds you want enforced in CI.
pub fn GatePolicy::empty() -> GatePolicy {
  {
    target_arm: None,
    min_pass_rate: None,
    min_task_pass_rate: None,
    max_regressions: None,
    max_overfit_tasks: None,
    max_runtime_error_rate: None,
    max_p95_latency_sec: None,
    max_parse_errors: None,
    min_net_case_delta: None,
  }
}

///|
/// Creates a sensible production default `GatePolicy`:
/// - `max_parse_errors = 0`
/// - `min_pass_rate = 0.80`
/// - `max_runtime_error_rate = 0.05`
/// - `max_regressions = 2`
pub fn GatePolicy::recommended(target_arm~ : String? = None) -> GatePolicy {
  {
    target_arm,
    min_pass_rate: Some(0.8),
    min_task_pass_rate: None,
    max_regressions: Some(2),
    max_overfit_tasks: None,
    max_runtime_error_rate: Some(0.05),
    max_p95_latency_sec: None,
    max_parse_errors: Some(0),
    min_net_case_delta: None,
  }
}

///|
fn select_arm_for_gate(
  report : AuditReport,
  requested : String?,
) -> ArmSummary? {
  match requested {
    Some(name) => {
      for arm in report.arms {
        if arm.arm == name {
          return Some(arm)
        }
      }
      None
    }
    None =>
      match report.comparison {
        Some(cmp) => {
          for arm in report.arms {
            if arm.arm == cmp.candidate_arm {
              return Some(arm)
            }
          }
          if report.arms.length() > 0 {
            Some(report.arms[report.arms.length() - 1])
          } else {
            None
          }
        }
        None =>
          if report.arms.length() > 0 {
            Some(report.arms[report.arms.length() - 1])
          } else {
            None
          }
      }
  }
}

///|
/// Evaluates an `AuditReport` against a declarative `GatePolicy` for CI/CD gating.
pub fn evaluate_gate(report : AuditReport, policy : GatePolicy) -> GateVerdict {
  let violations : Array[GateViolation] = []
  let mut checked_rules = 0

  // 1. Parse error threshold (global)
  match policy.max_parse_errors {
    Some(max_err) => {
      checked_rules = checked_rules + 1
      if report.parse_error_count > max_err {
        violations.push({
          rule: "max_parse_errors",
          actual: report.parse_error_count.to_string(),
          threshold: "<= \{max_err}",
          message: "JSONL parse error count (\{report.parse_error_count}) exceeded limit (\{max_err})",
        })
      }
    }
    None => ()
  }

  let selected_arm = select_arm_for_gate(report, policy.target_arm)
  let evaluated_arm : String? = match selected_arm {
    Some(a) => Some(a.arm)
    None => policy.target_arm
  }

  // If a specific target arm was explicitly requested but not found, fail clearly.
  match (policy.target_arm, selected_arm) {
    (Some(name), None) => {
      checked_rules = checked_rules + 1
      violations.push({
        rule: "target_arm_exists",
        actual: "missing",
        threshold: name,
        message: "requested target arm `\{name}` was not found in trace dataset",
      })
    }
    _ => ()
  }

  // 2. Arm-level metric thresholds
  match selected_arm {
    Some(arm) => {
      match policy.min_pass_rate {
        Some(min_pr) => {
          checked_rules = checked_rules + 1
          if arm.pass_rate + 0.0000001 < min_pr {
            violations.push({
              rule: "min_pass_rate",
              actual: format_pct(arm.pass_rate),
              threshold: ">= \{format_pct(min_pr)}",
              message: "arm `\{arm.arm}` pass rate \{format_pct(arm.pass_rate)} is below \{format_pct(min_pr)}",
            })
          }
        }
        None => ()
      }
      match policy.min_task_pass_rate {
        Some(min_tpr) => {
          checked_rules = checked_rules + 1
          if arm.task_pass_rate + 0.0000001 < min_tpr {
            violations.push({
              rule: "min_task_pass_rate",
              actual: format_pct(arm.task_pass_rate),
              threshold: ">= \{format_pct(min_tpr)}",
              message: "arm `\{arm.arm}` full-task pass rate \{format_pct(arm.task_pass_rate)} is below \{format_pct(min_tpr)}",
            })
          }
        }
        None => ()
      }
      match policy.max_runtime_error_rate {
        Some(max_err_rate) => {
          checked_rules = checked_rules + 1
          if arm.runtime_error_rate > max_err_rate + 0.0000001 {
            violations.push({
              rule: "max_runtime_error_rate",
              actual: format_pct(arm.runtime_error_rate),
              threshold: "<= \{format_pct(max_err_rate)}",
              message: "arm `\{arm.arm}` runtime/tool error rate \{format_pct(arm.runtime_error_rate)} exceeded \{format_pct(max_err_rate)}",
            })
          }
        }
        None => ()
      }
      match policy.max_p95_latency_sec {
        Some(max_p95) => {
          checked_rules = checked_rules + 1
          if arm.p95_latency_sec > max_p95 + 0.0000001 {
            violations.push({
              rule: "max_p95_latency_sec",
              actual: "\{format_fixed(arm.p95_latency_sec, 2)}s",
              threshold: "<= \{format_fixed(max_p95, 2)}s",
              message: "arm `\{arm.arm}` P95 latency \{format_fixed(arm.p95_latency_sec, 2)}s exceeded \{format_fixed(max_p95, 2)}s",
            })
          }
        }
        None => ()
      }
    }
    None => {
      let has_arm_rule = policy.min_pass_rate is Some(_) ||
        policy.min_task_pass_rate is Some(_) ||
        policy.max_runtime_error_rate is Some(_) ||
        policy.max_p95_latency_sec is Some(_)
      if has_arm_rule && policy.target_arm is None {
        checked_rules = checked_rules + 1
        violations.push({
          rule: "dataset_non_empty",
          actual: "0 arms",
          threshold: ">= 1 arm",
          message: "cannot verify arm-level gate thresholds on an empty trace dataset",
        })
      }
    }
  }

  // 3. Pairwise ablation / overfit thresholds
  match policy.max_regressions {
    Some(max_reg) => {
      checked_rules = checked_rules + 1
      match report.comparison {
        Some(cmp) if cmp.shared_tasks > 0 =>
          if cmp.regressed_tasks > max_reg {
            violations.push({
              rule: "max_regressions",
              actual: cmp.regressed_tasks.to_string(),
              threshold: "<= \{max_reg}",
              message: "regressed tasks (\{cmp.regressed_tasks}) vs baseline `\{cmp.baseline_arm}` exceeded limit (\{max_reg})",
            })
          }
        Some(cmp) =>
          violations.push({
            rule: "max_regressions",
            actual: "no_shared_tasks",
            threshold: "<= \{max_reg}",
            message: "cannot verify max_regressions: no shared tasks between `\{cmp.baseline_arm}` and `\{cmp.candidate_arm}`",
          })
        None =>
          violations.push({
            rule: "max_regressions",
            actual: "no_comparison",
            threshold: "<= \{max_reg}",
            message: "cannot verify max_regressions: pairwise comparison requires at least two arms",
          })
      }
    }
    None => ()
  }

  match policy.max_overfit_tasks {
    Some(max_ov) => {
      checked_rules = checked_rules + 1
      match report.comparison {
        Some(cmp) if cmp.shared_tasks > 0 => {
          let count = report.overfit_tasks.length()
          if count > max_ov {
            violations.push({
              rule: "max_overfit_tasks",
              actual: count.to_string(),
              threshold: "<= \{max_ov}",
              message: "overfit / drop-vs-baseline tasks (\{count}) exceeded limit (\{max_ov})",
            })
          }
        }
        Some(cmp) =>
          violations.push({
            rule: "max_overfit_tasks",
            actual: "no_shared_tasks",
            threshold: "<= \{max_ov}",
            message: "cannot verify max_overfit_tasks: no shared tasks between `\{cmp.baseline_arm}` and `\{cmp.candidate_arm}`",
          })
        None =>
          violations.push({
            rule: "max_overfit_tasks",
            actual: "no_comparison",
            threshold: "<= \{max_ov}",
            message: "cannot verify max_overfit_tasks: pairwise comparison requires at least two arms",
          })
      }
    }
    None => ()
  }

  match policy.min_net_case_delta {
    Some(min_delta) => {
      checked_rules = checked_rules + 1
      match report.comparison {
        Some(cmp) if cmp.shared_tasks > 0 =>
          if cmp.net_case_delta < min_delta {
            violations.push({
              rule: "min_net_case_delta",
              actual: cmp.net_case_delta.to_string(),
              threshold: ">= \{min_delta}",
              message: "net case delta (\{cmp.net_case_delta}) vs baseline `\{cmp.baseline_arm}` is below \{min_delta}",
            })
          }
        Some(cmp) =>
          violations.push({
            rule: "min_net_case_delta",
            actual: "no_shared_tasks",
            threshold: ">= \{min_delta}",
            message: "cannot verify min_net_case_delta: no shared tasks between `\{cmp.baseline_arm}` and `\{cmp.candidate_arm}`",
          })
        None =>
          violations.push({
            rule: "min_net_case_delta",
            actual: "no_comparison",
            threshold: ">= \{min_delta}",
            message: "cannot verify min_net_case_delta: pairwise comparison requires at least two arms",
          })
      }
    }
    None => ()
  }

  {
    passed: violations.length() == 0,
    evaluated_arm,
    checked_rules,
    violations,
  }
}
