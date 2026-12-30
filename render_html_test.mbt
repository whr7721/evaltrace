///|
test "render_html prevents XSS, script breakout, and strips illegal control characters" {
  let payload =
    #|{"task_id":"T<1>\"><svg onload=alert(1)>","arm":"arm</script><img src=x onerror=alert(1)>","pass":false,"error":"\u001b[31m<script>alert(1)</script>\u0000\u007f & 'q' \"d\"\u2028\u2029_SAFE_TAIL"}
    #|{broken <script>bad</script>
  let report = @evaltrace.audit_jsonl(payload)
  // Verify the JSON parser truly decoded real control characters into the sample excerpt
  assert_true(report.arms[0].samples[0].excerpt.contains("\u{001b}"))
  assert_true(report.arms[0].samples[0].excerpt.contains("\u{0000}"))
  assert_true(report.arms[0].samples[0].excerpt.contains("\u{2028}"))
  assert_true(report.arms[0].samples[0].excerpt.contains("\u{2029}"))
  let verdict = @evaltrace.evaluate_gate(report, {
    ..@evaltrace.GatePolicy::empty(),
    target_arm: Some("missing<script>x</script>"),
    max_parse_errors: Some(0),
  })
  let html = @evaltrace.render_html(
    report,
    verdict=Some(verdict),
    title="Audit </script><script>alert(1)</script>",
  )

  // Must never contain raw injected tags or unescaped breakout sequences
  assert_false(html.contains("<script>alert(1)</script>"))
  assert_false(html.contains("<img src=x onerror=alert(1)>"))
  assert_false(html.contains("<svg onload=alert(1)>"))
  assert_false(html.contains("<script>bad</script>"))
  assert_false(html.contains("<script>x</script>"))
  // Must strip real NUL, ANSI ESC, DEL (0x7F), U+2028, and U+2029 while preserving valid text
  assert_false(html.contains("\u{0000}"))
  assert_false(html.contains("\u{001b}"))
  assert_false(html.contains("\u{007f}"))
  assert_false(html.contains("\u{2028}"))
  assert_false(html.contains("\u{2029}"))
  assert_true(html.contains("_SAFE_TAIL"))
  // Exactly one static inline <script> block and zero innerHTML usage
  assert_eq(count_substring(html, "<script>"), 1)
  assert_eq(count_substring(html, "</script>"), 1)
  assert_false(html.contains("innerHTML"))
  assert_false(html.contains("outerHTML"))
  assert_false(html.contains("document.write"))
  // Escaped content is safely preserved
  assert_true(html.contains("&lt;script&gt;alert(1)&lt;/script&gt;"))
  assert_true(html.contains("&amp; &#39;q&#39; &quot;d&quot;"))
}

///|
test "render_html handles empty datasets and all-zero records without NaN or div-by-zero" {
  let empty_report = @evaltrace.audit_jsonl("")
  let empty_html = @evaltrace.render_html(empty_report, title="   ")
  assert_true(empty_html.has_prefix("<!DOCTYPE html>\n"))
  assert_true(empty_html.contains("<title>EvalTrace Audit Report</title>"))
  assert_true(empty_html.contains("No arm records available to chart."))
  assert_true(empty_html.contains("No failure samples captured."))
  assert_false(empty_html.contains("NaN"))
  assert_false(empty_html.contains("Infinity"))
  assert_false(empty_html.contains("-0.0"))

  let zero_rec = "{\"task_id\":\"Z1\",\"arm\":\"zero\",\"hidden_pass\":0,\"hidden_total\":0,\"elapsed_sec\":0.0,\"cost_usd\":0.0}"
  let zero_report = @evaltrace.audit_jsonl(zero_rec)
  let zero_html = @evaltrace.render_html(zero_report)
  assert_true(zero_html.contains("0 failures (no cases)"))
  assert_false(zero_html.contains("NaN"))
  assert_false(zero_html.contains("Infinity"))
}

///|
test "render_html clamps corrupted floats, truncates long Unicode labels, and caps 30+ pairwise rows" {
  let long_arm = "超长实验臂名称_very_long_arm_identifier_with_中文_and_ascii_0123456789_suffix"
  let nan = 0.0 / 0.0
  let inf = 1.0 / 0.0
  let crafted_arm : @evaltrace.ArmSummary = {
    arm: long_arm,
    record_count: 1,
    total_tasks: 1,
    full_pass_tasks: 1,
    task_pass_rate: 1.5,
    total_cases: 10,
    passed_cases: 15,
    failed_cases: 0,
    pass_rate: 1.5,
    pass_rate_ci95: { lower: 0.9, upper: 0.4, },
    error_records: 0,
    runtime_error_rate: nan,
    total_llm_calls: 2,
    avg_llm_calls: nan,
    total_tokens: 100,
    total_cost_usd: inf,
    avg_latency_sec: -5.0,
    p50_latency_sec: nan,
    p95_latency_sec: inf,
    category_counts: [],
    samples: [],
  }
  let deltas : Array[@evaltrace.TaskDelta] = []
  for i in 0..<35 {
    let d = if i == 0 { -2 } else if i == 1 { 3 } else { 0 }
    let st : @evaltrace.DeltaStatus = if d > 0 {
      Improved
    } else if d < 0 {
      Regressed
    } else {
      Unchanged
    }
    deltas.push({
      task_id: "task_\{i}",
      baseline_pass: 3,
      candidate_pass: 3 + d,
      total_cases: 5,
      delta: d,
      status: st,
    })
  }
  let cmp : @evaltrace.ArmComparison = {
    baseline_arm: "base",
    candidate_arm: long_arm,
    shared_tasks: 35,
    improved_tasks: 1,
    regressed_tasks: 1,
    unchanged_tasks: 33,
    baseline_cases_passed: 105,
    candidate_cases_passed: 106,
    shared_total_cases: 175,
    net_case_delta: 1,
    pass_rate_delta_pct: 0.57,
    paired_cases: 10,
    both_pass: 5,
    only_baseline_pass: 1,
    only_candidate_pass: 2,
    both_fail: 2,
    mcnemar_chi2_cc: nan,
    task_deltas: deltas,
  }
  let report : @evaltrace.AuditReport = {
    total_lines: 1,
    total_records: 1,
    parse_error_count: 0,
    diagnostics: [],
    overall_cases: 10,
    overall_passed: 10,
    overall_failed: 0,
    overall_pass_rate: 2.0,
    overall_categories: [],
    arms: [crafted_arm],
    comparison: Some(cmp),
    self_repair_regressions: [],
    overfit_tasks: [],
  }
  let html = @evaltrace.render_html(report)
  assert_false(html.contains("NaN"))
  assert_false(html.contains("Infinity"))
  // Clamped to 100.0% and CI upper clamped >= lower
  assert_true(html.contains("100.0% [90.0%, 90.0%]"))
  // Full arm name preserved inside tooltip <title> while visible label truncated with ...
  assert_true(html.contains("<title>\{long_arm}</title>"))
  assert_true(html.contains("...<title>"))
  // Large pairwise comparison capped at 30 SVG rows with note
  assert_true(html.contains("Showing top 30 of 35 shared tasks"))
}

///|
test "render_html covers single-arm, zero-delta, truncation banner, gate states, and SVG/offline invariants" {
  // 1. Full 3-arm sample with gate PASS + self-repair rescue + overfit
  let sample = @evaltrace.sample_ablation_jsonl()
  let policy = @evaltrace.GatePolicy::recommended(
    target_arm=Some("self_repair"),
  )
  let (report, pass_verdict) = @evaltrace.gate_jsonl(
    sample,
    policy,
    baseline_arm=Some("plan_act"),
    candidate_arm=Some("self_repair"),
  )
  let pass_html = @evaltrace.render_html(report, verdict=Some(pass_verdict))
  assert_true(pass_html.contains("CI GATE PASS"))
  assert_true(pass_html.contains("Ablation Net Delta"))
  assert_true(pass_html.contains("data-filter-cat=\"E1_PATH_OR_INPUT\""))
  assert_true(pass_html.contains("evaltrace-add-rule"))
  assert_true(pass_html.contains("3. Pairwise Ablation Diff"))
  assert_true(
    pass_html.contains("4. Self-Repair Regression &amp; Overfit Audit"),
  )
  assert_true(pass_html.contains("5. Failure Triage Samples"))
  assert_true(pass_html.contains("Rescued"))
  assert_true(pass_html.contains("@media print"))
  assert_true(
    pass_html.contains("@media screen and (prefers-color-scheme: dark)"),
  )
  assert_true(pass_html.contains("[data-theme=\"dark\"]"))
  // Offline guarantee: zero external URLs
  assert_false(pass_html.contains("http://"))
  assert_false(pass_html.contains("https://"))
  // Every <svg> tag is balanced and carries viewBox=
  let svg_open = count_substring(pass_html, "<svg ")
  let svg_close = count_substring(pass_html, "</svg>")
  assert_eq(svg_open, 3)
  assert_eq(svg_open, svg_close)
  assert_eq(count_substring(pass_html, "viewBox="), svg_open)

  // +Rule button snippet must not append literal "..." on long excerpts and must switch to case_id when excerpt is empty
  let rule_edge_input =
    #|{"task_id":"R1","arm":"a","hidden_pass":0,"hidden_total":2,"details":[{"case":"long_err","pass":false,"out":"reduction=0.0% (tokens=323187, baseline=self, target>=80%) extra details beyond 48 chars"},{"case":"empty_out_case","pass":false,"out":""}]}
  let rule_edge_report = @evaltrace.audit_jsonl(rule_edge_input)
  let rule_edge_html = @evaltrace.render_html(rule_edge_report)
  assert_true(
    rule_edge_html.contains(
      "&quot;pattern&quot;: &quot;reduction=0.0% (tokens=323187, baseline=self, ta&quot;",
    ),
  )
  assert_false(rule_edge_html.contains("baseline=self, ta..."))
  assert_true(rule_edge_html.contains("&quot;field&quot;: &quot;case_id&quot;"))
  assert_true(
    rule_edge_html.contains("&quot;pattern&quot;: &quot;empty_out_case&quot;"),
  )

  // 2. Single-arm + truncated samples + manual empty-violations FAIL verdict
  let trunc_input =
    #|{"task_id":"T1","arm":"solo","hidden_pass":0,"hidden_total":3,"details":[{"case":"c1","pass":false,"out":"bad1"},{"case":"c2","pass":false,"out":"bad2"},{"case":"c3","pass":false,"out":"bad3"}]}
  let trunc_report = @evaltrace.analyze_jsonl(
    trunc_input,
    max_samples_per_arm=1,
  )
  let empty_fail : @evaltrace.GateVerdict = {
    passed: false,
    evaluated_arm: Some("solo"),
    checked_rules: 1,
    violations: [],
  }
  let trunc_html = @evaltrace.render_html(
    trunc_report,
    verdict=Some(empty_fail),
  )
  assert_true(trunc_html.contains("CI GATE FAIL"))
  assert_true(
    trunc_html.contains("CI gate reported failure with no itemized violations."),
  )
  assert_true(trunc_html.contains("2 additional failure(s) were omitted"))
  assert_false(trunc_html.contains("3. Pairwise Ablation Diff"))
  assert_eq(count_substring(trunc_html, "<svg "), 2)

  // 3. Pairwise all-unchanged (all delta == 0) must not divide by zero
  let tied_input =
    #|{"task_id":"T1","arm":"a","pass":true}
    #|{"task_id":"T1","arm":"b","pass":true}
  let tied_report = @evaltrace.audit_jsonl(
    tied_input,
    baseline_arm=Some("a"),
    candidate_arm=Some("b"),
  )
  let tied_html = @evaltrace.render_html(tied_report)
  assert_true(tied_html.contains("unchanged (0)"))
  assert_true(tied_html.contains("0 failures (100% pass)"))
  assert_false(tied_html.contains("NaN"))
}

///|
test "cross-domain event-driven agent trace reclassifies cleanly via JSON rules and renders HTML" {
  let event_trace =
    #|{"task_id":"mixed_storm_s42","arm":"direct_push","llm_calls":104,"elapsed_sec":153.86,"prompt_tokens":318391,"completion_tokens":4796,"cost_usd":0.1664,"hidden_pass":1,"hidden_total":6,"details":[{"case":"urgent_interrupt_latency","pass":false,"out":"p95=153.86s","error":"urgent_p95_exceeded"},{"case":"chat_non_blocking","pass":false,"out":"max_queue_wait=103.42s","error":"chat_head_of_line_blocked"},{"case":"token_reduction_vs_direct","pass":false,"out":"reduction=0.0%","error":"token_reduction_below_target"},{"case":"false_interrupt_rate","pass":false,"out":"rate=38.7%","error":"excessive_false_interrupts"},{"case":"urgent_recall","pass":false,"out":"missed=4/7","error":"missed_urgent_events"},{"case":"digest_fact_retention","pass":true,"out":"retained=7/7"}]}
    #|{"task_id":"mixed_storm_s42","arm":"rule_filtered","llm_calls":12,"elapsed_sec":14.2,"prompt_tokens":9800,"completion_tokens":420,"cost_usd":0.0052,"hidden_pass":3,"hidden_total":6,"details":[{"case":"urgent_interrupt_latency","pass":false,"out":"p95=4.1s","error":"urgent_p95_exceeded"},{"case":"chat_non_blocking","pass":false,"out":"max_queue_wait=3.2s","error":"chat_head_of_line_blocked"},{"case":"token_reduction_vs_direct","pass":true,"out":"reduction=96.8%"},{"case":"false_interrupt_rate","pass":false,"out":"rate=12.0%","error":"excessive_false_interrupts"},{"case":"urgent_recall","pass":true,"out":"missed=0/7"},{"case":"digest_fact_retention","pass":true,"out":"retained=7/7"}]}
    #|{"task_id":"mixed_storm_s42","arm":"dual_lane_router","llm_calls":10,"elapsed_sec":8.5,"prompt_tokens":7600,"completion_tokens":380,"cost_usd":0.0041,"hidden_pass":5,"hidden_total":6,"details":[{"case":"urgent_interrupt_latency","pass":true,"out":"p95=1.1s"},{"case":"chat_non_blocking","pass":true,"out":"max_queue_wait=0.2s"},{"case":"token_reduction_vs_direct","pass":true,"out":"reduction=97.5%"},{"case":"false_interrupt_rate","pass":false,"out":"rate=6.7%","error":"excessive_false_interrupts"},{"case":"urgent_recall","pass":true,"out":"missed=0/7"},{"case":"digest_fact_retention","pass":true,"out":"retained=7/7"}]}

  // Without domain rules, domain error codes fall back to E4 unhandled_error
  let default_report = @evaltrace.audit_jsonl(event_trace)
  assert_eq(default_report.overall_failed, 9)
  assert_eq(default_report.overall_categories[3].count, 9)

  // With domain JSON rules, zero MoonBit code changes reclassify 100% accurately into E5 & E3
  let rules_json =
    #|{
    #|  "extends_default": true,
    #|  "rules": [
    #|    {"name":"chat_hol_blocking","category":"E5_TOOL_OR_TIMEOUT","field":"error","op":"contains","pattern":"chat_head_of_line_blocked","priority":15},
    #|    {"name":"urgent_latency_sla","category":"E5_TOOL_OR_TIMEOUT","field":"error","op":"contains","pattern":"urgent_p95_exceeded","priority":16},
    #|    {"name":"token_budget_miss","category":"E5_TOOL_OR_TIMEOUT","field":"error","op":"contains","pattern":"token_reduction_below_target","priority":17},
    #|    {"name":"false_interrupt_overnotify","category":"E3_LOGIC_OR_BOUNDARY","field":"error","op":"contains","pattern":"excessive_false_interrupts","priority":18},
    #|    {"name":"missed_urgent_recall","category":"E3_LOGIC_OR_BOUNDARY","field":"error","op":"contains","pattern":"missed_urgent_events","priority":19}
    #|  ]
    #|}
  guard @evaltrace.parse_ruleset_json(rules_json) is Ok(domain_rules) else {
    abort("expected valid domain rules JSON")
  }
  let domain_report = @evaltrace.audit_jsonl(
    event_trace,
    rules=domain_rules,
    baseline_arm=Some("direct_push"),
    candidate_arm=Some("dual_lane_router"),
  )
  // E4 drops from 9 -> 0; E5 = 5, E3 = 4
  assert_eq(domain_report.overall_categories[3].count, 0)
  assert_eq(domain_report.overall_categories[4].count, 5)
  assert_eq(domain_report.overall_categories[2].count, 4)

  let html = @evaltrace.render_html(
    domain_report,
    title="Event-Driven Agent Ablation",
  )
  assert_true(html.contains("Event-Driven Agent Ablation"))
  assert_true(html.contains("dual_lane_router"))
  assert_true(html.contains("false_interrupt_overnotify"))
  assert_true(html.contains("McNemar"))
  assert_true(
    html.contains("(p &lt; 0.01)") ||
    html.contains("(p &lt; 0.05)") ||
    html.contains("(ns)"),
  )
  assert_eq(count_substring(html, "<svg "), 3)
}
