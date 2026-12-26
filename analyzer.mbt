///|
fn category_index(cat : FailureCategory) -> Int32 {
  match cat {
    E1PathOrInput => 0
    E2FixtureOverfit => 1
    E3LogicOrBoundary => 2
    E4RuntimeOrSyntax => 3
    E5ToolOrTimeout => 4
    E6CheckerOrHarness => 5
  }
}

///|
fn build_category_counts(
  counts : Array[Int32],
  total_failed : Int32,
) -> Array[CategoryCount] {
  let cats = FailureCategory::all()
  let out : Array[CategoryCount] = []
  for idx, cat in cats {
    let cnt = counts[idx]
    let share_pct = if total_failed > 0 {
      cnt.to_double() * 100.0 / total_failed.to_double()
    } else {
      0.0
    }
    out.push({ category: cat, count: cnt, share_pct, })
  }
  out
}

///|
fn detect_default_arm_pair(arm_order : Array[String]) -> (String, String)? {
  let n = arm_order.length()
  if n < 2 {
    return None
  }
  // When 3+ arms exist (e.g., A_direct, B_elicit_only, C_full_harness),
  // compare the penultimate arm (strong baseline) against the final arm (candidate)
  // if the final arm uses iterative self-repair, otherwise compare first vs last.
  Some((arm_order[n - 2], arm_order[n - 1]))
}

///|
/// Compares two arms (`baseline_arm` vs `candidate_arm`) across shared tasks and paired cases.
pub fn compare_arms(
  records : Array[TraceRecord],
  baseline_arm : String,
  candidate_arm : String,
) -> ArmComparison {
  let base_by_task : Map[String, TraceRecord] = Map([])
  let cand_by_task : Map[String, TraceRecord] = Map([])
  let task_order : Array[String] = []
  let seen_task : Map[String, Bool] = Map([])

  for rec in records {
    if !seen_task.contains(rec.task_id) {
      seen_task[rec.task_id] = true
      task_order.push(rec.task_id)
    }
    if rec.arm == baseline_arm {
      base_by_task[rec.task_id] = rec
    } else if rec.arm == candidate_arm {
      cand_by_task[rec.task_id] = rec
    }
  }

  let mut shared_tasks = 0
  let mut improved_tasks = 0
  let mut regressed_tasks = 0
  let mut unchanged_tasks = 0
  let mut baseline_cases_passed = 0
  let mut candidate_cases_passed = 0
  let mut shared_total_cases = 0
  let mut paired_cases = 0
  let mut both_pass = 0
  let mut only_baseline_pass = 0
  let mut only_candidate_pass = 0
  let mut both_fail = 0
  let task_deltas : Array[TaskDelta] = []

  for tid in task_order {
    match (base_by_task.get(tid), cand_by_task.get(tid)) {
      (Some(b), Some(c)) => {
        shared_tasks = shared_tasks + 1
        let total = if c.total_cases >= b.total_cases {
          c.total_cases
        } else {
          b.total_cases
        }
        let delta = c.passed_cases - b.passed_cases
        let status = if delta > 0 {
          improved_tasks = improved_tasks + 1
          Improved
        } else if delta < 0 {
          regressed_tasks = regressed_tasks + 1
          Regressed
        } else {
          unchanged_tasks = unchanged_tasks + 1
          Unchanged
        }
        baseline_cases_passed = baseline_cases_passed + b.passed_cases
        candidate_cases_passed = candidate_cases_passed + c.passed_cases
        shared_total_cases = shared_total_cases + total
        task_deltas.push({
          task_id: tid,
          baseline_pass: b.passed_cases,
          candidate_pass: c.passed_cases,
          total_cases: total,
          delta,
          status,
        })

        // Pair individual cases by case_id for McNemar contingency counts.
        let b_cases : Map[String, Bool] = Map([])
        for d in b.details {
          b_cases[d.case_id] = d.passed
        }
        for d in c.details {
          match b_cases.get(d.case_id) {
            Some(bp) => {
              paired_cases = paired_cases + 1
              match (bp, d.passed) {
                (true, true) => both_pass = both_pass + 1
                (true, false) => only_baseline_pass = only_baseline_pass + 1
                (false, true) => only_candidate_pass = only_candidate_pass + 1
                (false, false) => both_fail = both_fail + 1
              }
            }
            None => ()
          }
        }
      }
      _ => ()
    }
  }

  let net_case_delta = candidate_cases_passed - baseline_cases_passed
  let pass_rate_delta_pct = if shared_total_cases > 0 {
    net_case_delta.to_double() * 100.0 / shared_total_cases.to_double()
  } else {
    0.0
  }
  let chi2 = mcnemar_chi2_cc(only_baseline_pass, only_candidate_pass)

  {
    baseline_arm,
    candidate_arm,
    shared_tasks,
    improved_tasks,
    regressed_tasks,
    unchanged_tasks,
    baseline_cases_passed,
    candidate_cases_passed,
    shared_total_cases,
    net_case_delta,
    pass_rate_delta_pct,
    paired_cases,
    both_pass,
    only_baseline_pass,
    only_candidate_pass,
    both_fail,
    mcnemar_chi2_cc: chi2,
    task_deltas,
  }
}

///|
/// Runs full deterministic attribution, per-arm aggregation, self-repair regression
/// detection, overfit auditing, and optional pairwise ablation comparison.
pub fn analyze_records(
  records : Array[TraceRecord],
  diagnostics~ : Array[ParseDiagnostic] = [],
  total_lines~ : Int32 = 0,
  rules~ : RuleSet = RuleSet::default(),
  baseline_arm~ : String? = None,
  candidate_arm~ : String? = None,
  max_samples_per_arm~ : Int32 = 8,
) -> AuditReport {
  let arm_order : Array[String] = []
  let arm_seen : Map[String, Bool] = Map([])
  for rec in records {
    if !arm_seen.contains(rec.arm) {
      arm_seen[rec.arm] = true
      arm_order.push(rec.arm)
    }
  }

  // Resolve baseline/candidate pair for overfit attribution & pairwise ablation diff.
  let resolved_pair : (String, String)? = match (baseline_arm, candidate_arm) {
    (Some(b), Some(c)) => Some((b, c))
    (Some(b), None) => {
      let mut picked : String? = None
      for a in arm_order {
        if a != b {
          picked = Some(a)
        }
      }
      match picked {
        Some(c) => Some((b, c))
        None => None
      }
    }
    (None, Some(c)) => {
      let mut picked : String? = None
      for a in arm_order {
        if a != c {
          picked = Some(a)
          break
        }
      }
      match picked {
        Some(b) => Some((b, c))
        None => None
      }
    }
    (None, None) => detect_default_arm_pair(arm_order)
  }

  // Index baseline arm task scores so peer-overfit attribution works deterministically.
  let peer_baseline_scores : Map[String, Int32] = Map([])
  let peer_baseline_name : String? = match resolved_pair {
    Some((b, _)) => Some(b)
    None => None
  }
  let peer_candidate_name : String? = match resolved_pair {
    Some((_, c)) => Some(c)
    None => None
  }
  match peer_baseline_name {
    Some(bname) =>
      for rec in records {
        if rec.arm == bname {
          peer_baseline_scores[rec.task_id] = rec.passed_cases
        }
      }
    None => ()
  }

  let overall_cat_counts = [0, 0, 0, 0, 0, 0]
  let mut overall_cases = 0
  let mut overall_passed = 0
  let mut overall_failed = 0
  let self_repair_regressions : Array[RegressionEvent] = []
  let overfit_tasks : Array[OverfitTask] = []
  let arms : Array[ArmSummary] = []

  for arm_name in arm_order {
    let mut record_count = 0
    let mut full_pass_tasks = 0
    let mut total_cases = 0
    let mut passed_cases = 0
    let mut failed_cases = 0
    let mut error_records = 0
    let mut total_llm_calls = 0
    let mut total_tokens = 0
    let mut total_cost_usd = 0.0
    let mut total_latency = 0.0
    let latencies : Array[Double] = []
    let cat_counts = [0, 0, 0, 0, 0, 0]
    let samples : Array[FailureSample] = []
    let unique_tasks : Map[String, Bool] = Map([])

    for rec in records {
      if rec.arm != arm_name {
        continue
      }
      record_count = record_count + 1
      unique_tasks[rec.task_id] = true
      total_cases = total_cases + rec.total_cases
      passed_cases = passed_cases + rec.passed_cases
      if rec.total_cases > 0 && rec.passed_cases >= rec.total_cases {
        full_pass_tasks = full_pass_tasks + 1
      }
      total_llm_calls = total_llm_calls + rec.llm_calls
      total_tokens = total_tokens + rec.total_tokens
      total_cost_usd = total_cost_usd + rec.cost_usd
      total_latency = total_latency + rec.elapsed_sec
      latencies.push(rec.elapsed_sec)

      // Multi-round self-repair regression & Best-of-N rescue tracking
      if rec.self_rounds.length() >= 2 {
        let mut max_round_pass = rec.self_rounds[0].passed
        for i in 1..<rec.self_rounds.length() {
          let prev = rec.self_rounds[i - 1]
          let curr = rec.self_rounds[i]
          if curr.passed < prev.passed {
            let rescued = match rec.chosen_round {
              Some(cr) => {
                let mut chosen_score = curr.passed
                for rs in rec.self_rounds {
                  if rs.round == cr {
                    chosen_score = rs.passed
                  }
                }
                chosen_score > curr.passed && chosen_score >= max_round_pass
              }
              None => false
            }
            self_repair_regressions.push({
              arm: arm_name,
              task_id: rec.task_id,
              from_round: prev.round,
              from_pass: prev.passed,
              to_round: curr.round,
              to_pass: curr.passed,
              chosen_round: rec.chosen_round,
              rescued_by_best_of_n: rescued,
              final_pass: rec.passed_cases,
              final_total: rec.total_cases,
            })
          }
          if curr.passed > max_round_pass {
            max_round_pass = curr.passed
          }
        }
      }

      // Candidate-vs-baseline overfit / regression detection
      match (peer_baseline_name, peer_candidate_name) {
        (Some(bname), Some(cname)) if arm_name == cname =>
          match peer_baseline_scores.get(rec.task_id) {
            Some(bp) if rec.passed_cases < bp =>
              overfit_tasks.push({
                task_id: rec.task_id,
                baseline_arm: bname,
                candidate_arm: cname,
                baseline_pass: bp,
                candidate_pass: rec.passed_cases,
                total_cases: rec.total_cases,
                self_rounds: rec.self_rounds,
              })
            _ => ()
          }
        _ => ()
      }

      let peer_bp : Int32? = match peer_candidate_name {
        Some(cname) if arm_name == cname =>
          peer_baseline_scores.get(rec.task_id)
        _ => None
      }

      // Case-level failure attribution
      if rec.error is Some(_) && rec.details.length() == 0 {
        error_records = error_records + 1
        let n_fail = if rec.total_cases > rec.passed_cases {
          rec.total_cases - rec.passed_cases
        } else {
          1
        }
        let synthetic : CaseOutcome = {
          case_id: "record_error",
          passed: false,
          output: "",
          error: rec.error,
        }
        let (cat, rule_name) = explain_classification(
          rules,
          rec,
          synthetic,
          peer_baseline_pass=peer_bp,
        )
        let ci = category_index(cat)
        cat_counts[ci] = cat_counts[ci] + n_fail
        overall_cat_counts[ci] = overall_cat_counts[ci] + n_fail
        failed_cases = failed_cases + n_fail
        if samples.length() < max_samples_per_arm {
          samples.push({
            line: rec.line,
            task_id: rec.task_id,
            arm: arm_name,
            case_id: "record_error",
            category: cat,
            matched_rule: rule_name,
            excerpt: truncate_excerpt(rec.error.unwrap_or(""), 100),
          })
        }
      } else {
        let mut had_runtime_err = rec.error is Some(_)
        let mut recorded_failures = 0
        for d in rec.details {
          if d.passed {
            continue
          }
          recorded_failures = recorded_failures + 1
          let (cat, rule_name) = explain_classification(
            rules,
            rec,
            d,
            peer_baseline_pass=peer_bp,
          )
          if cat == E4RuntimeOrSyntax || cat == E5ToolOrTimeout {
            had_runtime_err = true
          }
          let ci = category_index(cat)
          cat_counts[ci] = cat_counts[ci] + 1
          overall_cat_counts[ci] = overall_cat_counts[ci] + 1
          failed_cases = failed_cases + 1
          if samples.length() < max_samples_per_arm {
            let raw_text = match d.error {
              Some(e) => e
              None => d.output
            }
            samples.push({
              line: rec.line,
              task_id: rec.task_id,
              arm: arm_name,
              case_id: d.case_id,
              category: cat,
              matched_rule: rule_name,
              excerpt: truncate_excerpt(raw_text, 100),
            })
          }
        }
        if had_runtime_err {
          error_records = error_records + 1
        }
        // Account for any count-only failures not listed in `details`
        let missing_fail = rec.total_cases -
          rec.passed_cases -
          recorded_failures
        if missing_fail > 0 {
          let ci = category_index(E3LogicOrBoundary)
          cat_counts[ci] = cat_counts[ci] + missing_fail
          overall_cat_counts[ci] = overall_cat_counts[ci] + missing_fail
          failed_cases = failed_cases + missing_fail
        }
      }
    }

    let total_tasks = unique_tasks.length()
    let pass_rate = safe_ratio(passed_cases, total_cases)
    let task_pass_rate = safe_ratio(full_pass_tasks, total_tasks)
    let runtime_failures = cat_counts[category_index(E4RuntimeOrSyntax)] +
      cat_counts[category_index(E5ToolOrTimeout)]
    let runtime_error_rate = safe_ratio(runtime_failures, total_cases)
    let avg_llm_calls = safe_ratio(total_llm_calls, record_count)
    let avg_latency_sec = if record_count > 0 {
      total_latency / record_count.to_double()
    } else {
      0.0
    }
    let p50_latency_sec = percentile(latencies, 50.0)
    let p95_latency_sec = percentile(latencies, 95.0)
    let pass_rate_ci95 = wilson_ci95(passed_cases, total_cases)

    arms.push({
      arm: arm_name,
      record_count,
      total_tasks,
      full_pass_tasks,
      task_pass_rate,
      total_cases,
      passed_cases,
      failed_cases,
      pass_rate,
      pass_rate_ci95,
      error_records,
      runtime_error_rate,
      total_llm_calls,
      avg_llm_calls,
      total_tokens,
      total_cost_usd,
      avg_latency_sec,
      p50_latency_sec,
      p95_latency_sec,
      category_counts: build_category_counts(cat_counts, failed_cases),
      samples,
    })

    overall_cases = overall_cases + total_cases
    overall_passed = overall_passed + passed_cases
    overall_failed = overall_failed + failed_cases
  }

  let comparison : ArmComparison? = match resolved_pair {
    Some((b, c)) => Some(compare_arms(records, b, c))
    None => None
  }

  let effective_lines = if total_lines > 0 {
    total_lines
  } else {
    records.length() + diagnostics.length()
  }

  {
    total_lines: effective_lines,
    total_records: records.length(),
    parse_error_count: diagnostics.length(),
    diagnostics,
    overall_cases,
    overall_passed,
    overall_failed,
    overall_pass_rate: safe_ratio(overall_passed, overall_cases),
    overall_categories: build_category_counts(
      overall_cat_counts, overall_failed,
    ),
    arms,
    comparison,
    self_repair_regressions,
    overfit_tasks,
  }
}

///|
/// Convenience pipeline: parses a JSONL trace string and produces a full `AuditReport`.
pub fn analyze_jsonl(
  input : String,
  rules~ : RuleSet = RuleSet::default(),
  baseline_arm~ : String? = None,
  candidate_arm~ : String? = None,
  max_samples_per_arm~ : Int32 = 8,
) -> AuditReport {
  let parsed = parse_jsonl(input)
  analyze_records(
    parsed.records,
    diagnostics=parsed.diagnostics,
    total_lines=parsed.total_lines,
    rules~,
    baseline_arm~,
    candidate_arm~,
    max_samples_per_arm~,
  )
}
