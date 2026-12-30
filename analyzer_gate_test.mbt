///|
test "full 3-arm sample ablation audit, Best-of-N rescue, and overfit detection" {
  let report = @evaltrace.audit_jsonl(@evaltrace.sample_ablation_jsonl())
  assert_eq(report.total_records, 12)
  assert_eq(report.parse_error_count, 0)
  assert_eq(report.overall_cases, 60)
  assert_eq(report.overall_passed, 44)
  assert_eq(report.overall_failed, 16)
  assert_eq(report.arms.length(), 3)

  // Verify per-arm totals
  assert_eq(report.arms[0].arm, "baseline_direct")
  assert_eq(report.arms[0].passed_cases, 12)
  assert_eq(report.arms[0].total_cases, 20)
  assert_eq(report.arms[0].full_pass_tasks, 0)
  assert_true(report.arms[0].total_tokens > 0)
  assert_true(report.arms[0].total_cost_usd > 0.0)

  assert_eq(report.arms[1].arm, "plan_act")
  assert_eq(report.arms[1].passed_cases, 15)
  assert_eq(report.arms[1].full_pass_tasks, 1)

  assert_eq(report.arms[2].arm, "self_repair")
  assert_eq(report.arms[2].passed_cases, 17)
  assert_eq(report.arms[2].full_pass_tasks, 3)

  // Default comparison: penultimate (plan_act) vs final (self_repair)
  guard report.comparison is Some(cmp) else {
    abort("expected pairwise comparison")
  }
  assert_eq(cmp.baseline_arm, "plan_act")
  assert_eq(cmp.candidate_arm, "self_repair")
  assert_eq(cmp.shared_tasks, 4)
  assert_eq(cmp.improved_tasks, 3)
  assert_eq(cmp.regressed_tasks, 1)
  assert_eq(cmp.net_case_delta, 2)
  assert_eq(cmp.paired_cases, 20)
  assert_eq(cmp.only_baseline_pass, 3)
  assert_eq(cmp.only_candidate_pass, 5)

  // Self-repair regression rescued by Best-of-N on SWE-02_csv_streaming
  assert_eq(report.self_repair_regressions.length(), 1)
  let ev = report.self_repair_regressions[0]
  assert_eq(ev.task_id, "SWE-02_csv_streaming")
  assert_eq(ev.from_round, 1)
  assert_eq(ev.from_pass, 5)
  assert_eq(ev.to_round, 2)
  assert_eq(ev.to_pass, 3)
  assert_eq(ev.rescued_by_best_of_n, true)

  // Overfit task detected on SWE-01_config_loader
  assert_eq(report.overfit_tasks.length(), 1)
  assert_eq(report.overfit_tasks[0].task_id, "SWE-01_config_loader")
  assert_eq(report.overfit_tasks[0].baseline_pass, 5)
  assert_eq(report.overfit_tasks[0].candidate_pass, 2)
}

///|
test "CI gate passes recommended policy and catches all strict violations" {
  let sample = @evaltrace.sample_ablation_jsonl()
  let ok_policy = @evaltrace.GatePolicy::recommended(
    target_arm=Some("self_repair"),
  )
  let (report, ok_verdict) = @evaltrace.gate_jsonl(
    sample,
    ok_policy,
    baseline_arm=Some("plan_act"),
    candidate_arm=Some("self_repair"),
  )
  assert_true(ok_verdict.passed)
  assert_eq(ok_verdict.checked_rules, 4)
  assert_eq(ok_verdict.violations.length(), 0)

  // Strict policy that triggers multiple violations at once
  let strict_policy : @evaltrace.GatePolicy = {
    ..@evaltrace.GatePolicy::empty(),
    target_arm: Some("self_repair"),
    min_pass_rate: Some(0.95),
    min_task_pass_rate: Some(0.9),
    max_regressions: Some(0),
    max_overfit_tasks: Some(0),
    max_p95_latency_sec: Some(20.0),
    min_net_case_delta: Some(5),
  }
  let fail_verdict = @evaltrace.evaluate_gate(report, strict_policy)
  assert_false(fail_verdict.passed)
  assert_eq(fail_verdict.checked_rules, 6)
  assert_eq(fail_verdict.violations.length(), 6)

  // Missing target arm check + parse error limit
  let bad_jsonl = "\{sample}\n{corrupted"
  let bad_policy : @evaltrace.GatePolicy = {
    ..@evaltrace.GatePolicy::empty(),
    target_arm: Some("nonexistent_arm"),
    max_parse_errors: Some(0),
  }
  let (_, bad_verdict) = @evaltrace.gate_jsonl(bad_jsonl, bad_policy)
  assert_false(bad_verdict.passed)
  assert_eq(bad_verdict.violations.length(), 2)
}

///|
test "record-level error without details and count-only missing failures" {
  let input =
    #|{"task_id":"T1","arm":"A","error":"SyntaxError: bad indent","hidden_pass":0,"hidden_total":5}
    #|{"task_id":"T2","arm":"A","hidden_pass":2,"hidden_total":5,"details":[{"case":"c1","pass":true,"out":"ok"},{"case":"c2","pass":true,"out":"ok"},{"case":"c3","pass":false,"out":"wrong"}]}
  let report = @evaltrace.audit_jsonl(input)
  assert_eq(report.overall_cases, 10)
  assert_eq(report.overall_passed, 2)
  assert_eq(report.overall_failed, 8)
  assert_eq(report.arms[0].error_records, 1)
  // 5 from record-level syntax error + 3 from T2 (1 detailed + 2 count-only)
  let arm = report.arms[0]
  assert_eq(arm.runtime_error_rate, 0.5)
}

///|
test "renderers produce valid JSON, structured Markdown, and compact Text" {
  let sample = @evaltrace.sample_ablation_jsonl()
  let policy = @evaltrace.GatePolicy::recommended(
    target_arm=Some("self_repair"),
  )
  let (report, verdict) = @evaltrace.gate_jsonl(sample, policy)

  let json_out = @evaltrace.render_json(report, verdict=Some(verdict))
  assert_true(@json.valid(json_out))
  assert_true(json_out.contains("\"E2_FIXTURE_OVERFIT\""))
  assert_true(json_out.contains("\"mcnemar_chi2_cc\""))
  assert_true(json_out.contains("\"gate\""))

  let md_out = @evaltrace.render_markdown(report, verdict=Some(verdict))
  assert_true(md_out.contains("# EvalTrace Audit Report"))
  assert_true(md_out.contains("## 1. Arm Summary"))
  assert_true(md_out.contains("Tokens / Cost"))
  assert_true(md_out.contains("## 2. Deterministic Failure Attribution"))
  assert_true(md_out.contains("### Failure Triage Samples"))
  assert_true(md_out.contains("## 3. Pairwise Ablation Diff"))
  assert_true(md_out.contains("## 4. Self-Repair Regression & Overfit Audit"))
  assert_true(md_out.contains("## 5. CI Quality Gate Verdict"))
  assert_true(md_out.contains("PASS"))

  let text_out = @evaltrace.render_text(report, verdict=Some(verdict))
  assert_true(text_out.contains("EvalTrace Summary:"))
  assert_true(text_out.contains("tokens "))
  assert_true(text_out.contains("Failure Samples:"))
  assert_true(text_out.contains("CI Gate: PASS"))
}

///|
test "arm selection overrides, empty datasets, and single-arm gates" {
  // Empty input: passes empty policy, but fails recommended policy (no silent CI false-green)
  let empty_report = @evaltrace.audit_jsonl("")
  assert_eq(empty_report.total_records, 0)
  assert_eq(empty_report.overall_failed, 0)
  let empty_ok = @evaltrace.evaluate_gate(
    empty_report,
    @evaltrace.GatePolicy::empty(),
  )
  assert_true(empty_ok.passed)
  let empty_rec = @evaltrace.evaluate_gate(
    empty_report,
    @evaltrace.GatePolicy::recommended(),
  )
  assert_false(empty_rec.passed)
  let empty_md = @evaltrace.render_markdown(
    empty_report,
    verdict=Some(empty_ok),
  )
  assert_true(empty_md.contains("No failures observed"))

  // Single-arm dataset with target_arm = None and runtime error violation
  let single =
    #|{"task_id":"T1","arm":"solo","pass":true,"elapsed_sec":1.0}
    #|{"task_id":"T2","arm":"solo","pass":false,"error":"Timeout after 5s","elapsed_sec":5.0}
  let single_report = @evaltrace.audit_jsonl(single)
  assert_true(single_report.comparison is None)
  let single_verdict = @evaltrace.evaluate_gate(
    single_report,
    @evaltrace.GatePolicy::recommended(),
  )
  assert_false(single_verdict.passed)
  assert_eq(single_verdict.evaluated_arm, Some("solo"))
  let fail_md = @evaltrace.render_markdown(
    single_report,
    verdict=Some(single_verdict),
  )
  assert_true(fail_md.contains("FAIL"))
  assert_true(fail_md.contains("max_runtime_error_rate"))
  let fail_txt = @evaltrace.render_text(
    single_report,
    verdict=Some(single_verdict),
  )
  assert_true(fail_txt.contains("[FAIL]"))
  let fail_json = @evaltrace.render_json(
    single_report,
    verdict=Some(single_verdict),
  )
  assert_true(@json.valid(fail_json))

  // Only baseline_arm specified & only candidate_arm specified
  let sample = @evaltrace.sample_ablation_jsonl()
  let r_base_only = @evaltrace.audit_jsonl(
    sample,
    baseline_arm=Some("baseline_direct"),
  )
  guard r_base_only.comparison is Some(c1) else { abort("expected comparison") }
  assert_eq(c1.baseline_arm, "baseline_direct")
  assert_eq(c1.candidate_arm, "self_repair")

  let r_cand_only = @evaltrace.audit_jsonl(
    sample,
    candidate_arm=Some("plan_act"),
  )
  guard r_cand_only.comparison is Some(c2) else { abort("expected comparison") }
  assert_eq(c2.baseline_arm, "baseline_direct")
  assert_eq(c2.candidate_arm, "plan_act")

  // Multi-arm gate with target_arm = None picks candidate arm from comparison
  let auto_v = @evaltrace.evaluate_gate(
    r_base_only,
    @evaltrace.GatePolicy::recommended(),
  )
  assert_eq(auto_v.evaluated_arm, Some("self_repair"))
  assert_true(auto_v.passed)

  // Parse diagnostics rendered in Markdown and JSON
  let with_diag = @evaltrace.audit_jsonl("\{sample}\n{broken")
  let diag_md = @evaltrace.render_markdown(with_diag)
  assert_true(diag_md.contains("## Parse Diagnostics"))
  assert_true(@json.valid(@evaltrace.render_json(with_diag)))
}

///|
test "multi-record per (arm, task_id) keeps task_pass_rate <= 1.0 and aggregates comparison" {
  let multi_run =
    #|{"task_id":"T1","arm":"base","hidden_pass":2,"hidden_total":2,"details":[{"case":"c1","pass":true},{"case":"c2","pass":true}]}
    #|{"task_id":"T1","arm":"base","hidden_pass":2,"hidden_total":2,"details":[{"case":"c1","pass":true},{"case":"c2","pass":true}]}
    #|{"task_id":"T1","arm":"cand","hidden_pass":2,"hidden_total":2,"details":[{"case":"c1","pass":true},{"case":"c2","pass":true}]}
    #|{"task_id":"T1","arm":"cand","hidden_pass":1,"hidden_total":2,"details":[{"case":"c1","pass":true},{"case":"c2","pass":false,"out":"wrong"}]}
  let report = @evaltrace.audit_jsonl(
    multi_run,
    baseline_arm=Some("base"),
    candidate_arm=Some("cand"),
  )
  assert_eq(report.arms.length(), 2)
  // base: 2 records for 1 unique task, both full-pass -> full_pass_tasks = 1, task_pass_rate = 1.0 (never 2.0!)
  assert_eq(report.arms[0].record_count, 2)
  assert_eq(report.arms[0].total_tasks, 1)
  assert_eq(report.arms[0].full_pass_tasks, 1)
  assert_eq(report.arms[0].task_pass_rate, 1.0)
  // cand: 2 records for 1 unique task, 1 full-pass + 1 partial -> full_pass_tasks = 0, task_pass_rate = 0.0
  assert_eq(report.arms[1].record_count, 2)
  assert_eq(report.arms[1].total_tasks, 1)
  assert_eq(report.arms[1].full_pass_tasks, 0)
  assert_eq(report.arms[1].task_pass_rate, 0.0)

  // Pairwise comparison aggregates both runs (4 vs 3) instead of overwriting run 1
  guard report.comparison is Some(cmp) else { abort("expected comparison") }
  assert_eq(cmp.shared_tasks, 1)
  assert_eq(cmp.baseline_cases_passed, 4)
  assert_eq(cmp.candidate_cases_passed, 3)
  assert_eq(cmp.shared_total_cases, 4)
  assert_eq(cmp.net_case_delta, -1)
  assert_eq(cmp.regressed_tasks, 1)
  assert_eq(cmp.paired_cases, 4)
  assert_eq(cmp.only_baseline_pass, 1)
  // Deduplicated overfit task entry (1 per task, not 2)
  assert_eq(report.overfit_tasks.length(), 1)
  assert_eq(report.overfit_tasks[0].baseline_pass, 4)
  assert_eq(report.overfit_tasks[0].candidate_pass, 3)

  // Unequal run counts (base 6/10 = 60% vs cand 5/5 = 100%) must NOT misclassify cand as regressed/overfit
  let unequal =
    #|{"task_id":"T1","arm":"base","hidden_pass":3,"hidden_total":5}
    #|{"task_id":"T1","arm":"base","hidden_pass":3,"hidden_total":5}
    #|{"task_id":"T1","arm":"cand","hidden_pass":5,"hidden_total":5}
  let urep = @evaltrace.audit_jsonl(
    unequal,
    baseline_arm=Some("base"),
    candidate_arm=Some("cand"),
  )
  guard urep.comparison is Some(ucmp) else { abort("expected comparison") }
  assert_eq(ucmp.improved_tasks, 1)
  assert_eq(ucmp.regressed_tasks, 0)
  assert_eq(urep.overfit_tasks.length(), 0)

  // Candidate crash reporting 0/1 vs baseline 5/5 must use unified total_cases = 5 (never 5/1!)
  let crashed =
    #|{"task_id":"T1","arm":"base","hidden_pass":5,"hidden_total":5}
    #|{"task_id":"T1","arm":"cand","error":"Timeout"}
  let crep = @evaltrace.audit_jsonl(
    crashed,
    baseline_arm=Some("base"),
    candidate_arm=Some("cand"),
  )
  assert_eq(crep.overfit_tasks.length(), 1)
  assert_eq(crep.overfit_tasks[0].baseline_pass, 5)
  assert_eq(crep.overfit_tasks[0].candidate_pass, 0)
  assert_eq(crep.overfit_tasks[0].total_cases, 5)
}

///|
test "comparison-based CI gate fails cleanly when comparison or shared tasks are missing" {
  // Single-arm trace with explicit max_regressions / min_net_case_delta / max_overfit_tasks must FAIL
  let solo = "{\"task_id\":\"T1\",\"arm\":\"solo\",\"pass\":true}"
  let solo_policy : @evaltrace.GatePolicy = {
    ..@evaltrace.GatePolicy::empty(),
    max_regressions: Some(0),
    max_overfit_tasks: Some(0),
    min_net_case_delta: Some(0),
  }
  let (_, solo_v) = @evaltrace.gate_jsonl(solo, solo_policy)
  assert_false(solo_v.passed)
  assert_eq(solo_v.violations.length(), 3)

  // Two arms with disjoint tasks (shared_tasks == 0) must FAIL comparison gates
  let disjoint =
    #|{"task_id":"T1","arm":"base","pass":true}
    #|{"task_id":"T2","arm":"cand","pass":true}
  let (_, disjoint_v) = @evaltrace.gate_jsonl(
    disjoint,
    solo_policy,
    baseline_arm=Some("base"),
    candidate_arm=Some("cand"),
  )
  assert_false(disjoint_v.passed)
  assert_eq(disjoint_v.violations.length(), 3)
  assert_eq(disjoint_v.violations[0].actual, "no_shared_tasks")
}

///|
test "version string is non-empty semantic version" {
  assert_eq(@evaltrace.version(), "0.2.0")
}
