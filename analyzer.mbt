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
/// Compares two pass/total fractions cleanly without float precision drift.
/// Returns > 0 if candidate improved over baseline, < 0 if regressed, 0 if tied.
fn compare_pass_rates(
  b_pass : Int32,
  b_total : Int32,
  c_pass : Int32,
  c_total : Int32,
) -> Int32 {
  if b_total == c_total || b_total <= 0 || c_total <= 0 {
    c_pass.compare(b_pass)
  } else {
    let lhs = c_pass.to_int64() * b_total.to_int64()
    let rhs = b_pass.to_int64() * c_total.to_int64()
    lhs.compare(rhs)
  }
}

///|
/// Compares two arms (`baseline_arm` vs `candidate_arm`) across shared tasks and paired cases.
/// When an `(arm, task_id)` has multiple records (e.g., repeated runs/seeds), records are
/// aggregated instead of silently overwriting earlier entries.
pub fn compare_arms(
  records : Array[TraceRecord],
  baseline_arm : String,
  candidate_arm : String,
) -> ArmComparison {
  let base_by_task : Map[String, Array[TraceRecord]] = Map([])
  let cand_by_task : Map[String, Array[TraceRecord]] = Map([])
  let task_order : Array[String] = []
  let seen_task : Map[String, Bool] = Map([])

  for rec in records {
    if !seen_task.contains(rec.task_id) {
      seen_task[rec.task_id] = true
      task_order.push(rec.task_id)
    }
    if rec.arm == baseline_arm {
      match base_by_task.get(rec.task_id) {
        Some(arr) => arr.push(rec)
        None => base_by_task[rec.task_id] = [rec]
      }
    }
    if rec.arm == candidate_arm {
      match cand_by_task.get(rec.task_id) {
        Some(arr) => arr.push(rec)
        None => cand_by_task[rec.task_id] = [rec]
      }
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
      (Some(b_recs), Some(c_recs)) => {
        shared_tasks = shared_tasks + 1
        let mut b_pass = 0
        let mut b_total = 0
        for b in b_recs {
          b_pass = b_pass + b.passed_cases
          b_total = b_total + b.total_cases
        }
        let mut c_pass = 0
        let mut c_total = 0
        for c in c_recs {
          c_pass = c_pass + c.passed_cases
          c_total = c_total + c.total_cases
        }
        let total = if c_total >= b_total { c_total } else { b_total }
        let delta = c_pass - b_pass
        let rate_cmp = compare_pass_rates(b_pass, b_total, c_pass, c_total)
        let status = if rate_cmp > 0 {
          improved_tasks = improved_tasks + 1
          Improved
        } else if rate_cmp < 0 {
          regressed_tasks = regressed_tasks + 1
          Regressed
        } else {
          unchanged_tasks = unchanged_tasks + 1
          Unchanged
        }
        baseline_cases_passed = baseline_cases_passed + b_pass
        candidate_cases_passed = candidate_cases_passed + c_pass
        shared_total_cases = shared_total_cases + total
        task_deltas.push({
          task_id: tid,
          baseline_pass: b_pass,
          candidate_pass: c_pass,
          total_cases: total,
          delta,
          status,
        })

        // Pair individual cases run-by-run and by case_id for McNemar contingency counts.
        let paired_runs = if b_recs.length() < c_recs.length() {
          b_recs.length()
        } else {
          c_recs.length()
        }
        for run_idx in 0..<paired_runs {
          let b = b_recs[run_idx]
          let c = c_recs[run_idx]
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

  // Pre-sort rules once for O(R log R + N * R) attribution instead of sorting per case.
  let sorted_rules = sort_rules(rules.rules)

  // Index baseline arm task scores (aggregated across repeated runs if present)
  // so peer-overfit attribution works deterministically without silent overwrites.
  let peer_baseline_sum : Map[String, Int32] = Map([])
  let peer_baseline_total : Map[String, Int32] = Map([])
  let peer_baseline_cnt : Map[String, Int32] = Map([])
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
    Some(bname) => {
      for rec in records {
        if rec.arm == bname {
          let prev_sum = peer_baseline_sum.get(rec.task_id).unwrap_or(0)
          let prev_total = peer_baseline_total.get(rec.task_id).unwrap_or(0)
          let prev_cnt = peer_baseline_cnt.get(rec.task_id).unwrap_or(0)
          peer_baseline_sum[rec.task_id] = prev_sum + rec.passed_cases
          peer_baseline_total[rec.task_id] = prev_total + rec.total_cases
          peer_baseline_cnt[rec.task_id] = prev_cnt + 1
        }
      }
      for tid, sum in peer_baseline_sum {
        let cnt = peer_baseline_cnt.get(tid).unwrap_or(1)
        peer_baseline_scores[tid] = if cnt > 0 {
          (sum + cnt / 2) / cnt
        } else {
          sum
        }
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
  let cand_task_order : Array[String] = []
  let cand_task_pass : Map[String, Int32] = Map([])
  let cand_task_total : Map[String, Int32] = Map([])
  let cand_task_rounds : Map[String, Array[RoundScore]] = Map([])
  let arms : Array[ArmSummary] = []

  for arm_name in arm_order {
    let mut record_count = 0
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
    let task_all_passed : Map[String, Bool] = Map([])

    for rec in records {
      if rec.arm != arm_name {
        continue
      }
      record_count = record_count + 1
      let rec_full_pass = rec.total_cases > 0 &&
        rec.passed_cases >= rec.total_cases
      match task_all_passed.get(rec.task_id) {
        Some(prev) => task_all_passed[rec.task_id] = prev && rec_full_pass
        None => task_all_passed[rec.task_id] = rec_full_pass
      }
      total_cases = total_cases + rec.total_cases
      passed_cases = passed_cases + rec.passed_cases
      total_llm_calls = total_llm_calls + rec.llm_calls
      total_tokens = saturating_add_int32(total_tokens, rec.total_tokens)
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

      // Accumulate candidate task totals for deduplicated overfit/drop auditing
      match peer_candidate_name {
        Some(cname) if arm_name == cname =>
          if !cand_task_pass.contains(rec.task_id) {
            cand_task_order.push(rec.task_id)
            cand_task_pass[rec.task_id] = rec.passed_cases
            cand_task_total[rec.task_id] = rec.total_cases
            cand_task_rounds[rec.task_id] = rec.self_rounds
          } else {
            cand_task_pass[rec.task_id] = cand_task_pass
              .get(rec.task_id)
              .unwrap_or(0) +
              rec.passed_cases
            cand_task_total[rec.task_id] = cand_task_total
              .get(rec.task_id)
              .unwrap_or(0) +
              rec.total_cases
            if rec.self_rounds.length() > 0 {
              cand_task_rounds[rec.task_id] = rec.self_rounds
            }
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
        let (cat, rule_name) = explain_classification_sorted(
          sorted_rules,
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
          let (cat, rule_name) = explain_classification_sorted(
            sorted_rules,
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

    let total_tasks = task_all_passed.length()
    let mut full_pass_tasks = 0
    for _, all_ok in task_all_passed {
      if all_ok {
        full_pass_tasks = full_pass_tasks + 1
      }
    }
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

  // Emit deduplicated candidate-vs-baseline drop / overfit tasks using rate-consistent
  // comparison and unified `max(base_total, cand_total)` denominator (matching `compare_arms`).
  match (peer_baseline_name, peer_candidate_name) {
    (Some(bname), Some(cname)) =>
      for tid in cand_task_order {
        match (peer_baseline_sum.get(tid), cand_task_pass.get(tid)) {
          (Some(bp), Some(cp)) => {
            let bt = peer_baseline_total.get(tid).unwrap_or(0)
            let ct = cand_task_total.get(tid).unwrap_or(0)
            if compare_pass_rates(bp, bt, cp, ct) < 0 {
              let unified_total = if ct >= bt { ct } else { bt }
              overfit_tasks.push({
                task_id: tid,
                baseline_arm: bname,
                candidate_arm: cname,
                baseline_pass: bp,
                candidate_pass: cp,
                total_cases: unified_total,
                self_rounds: cand_task_rounds.get(tid).unwrap_or([]),
              })
            }
          }
          _ => ()
        }
      }
    _ => ()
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
