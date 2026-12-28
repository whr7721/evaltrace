///|
fn count_substring(haystack : String, needle : String) -> Int32 {
  if needle.length() == 0 || haystack.length() < needle.length() {
    return 0
  }
  let mut count = 0
  let mut i = 0
  let limit = haystack.length() - needle.length()
  while i <= limit {
    let slice = haystack[i:i + needle.length()]
    if slice == needle {
      count = count + 1
      i = i + needle.length()
    } else {
      i = i + 1
    }
  }
  count
}

///|
test "render_csv, render_comparison_csv, and render_samples_csv follow RFC 4180" {
  let sample = @evaltrace.sample_ablation_jsonl()
  let policy = @evaltrace.GatePolicy::recommended(
    target_arm=Some("self_repair"),
  )
  let (report, verdict) = @evaltrace.gate_jsonl(
    sample,
    policy,
    baseline_arm=Some("plan_act"),
    candidate_arm=Some("self_repair"),
  )

  let csv = @evaltrace.render_csv(report, verdict=Some(verdict))
  assert_true(csv.has_prefix("arm,record_count,total_tasks,full_pass_tasks,"))
  assert_true(csv.contains(",e6_checker_or_harness,gate_status\n"))
  assert_true(csv.contains("baseline_direct,4,4,0,0.0000,"))
  assert_true(csv.contains("self_repair,4,4,3,0.7500,"))
  assert_true(csv.contains(",PASS\n"))

  guard report.comparison is Some(cmp) else {
    abort("expected pairwise comparison")
  }
  let cmp_csv = @evaltrace.render_comparison_csv(cmp)
  assert_true(
    cmp_csv.has_prefix(
      "baseline_arm,candidate_arm,task_id,baseline_pass,candidate_pass,total_cases,delta,status\n",
    ),
  )
  assert_true(
    cmp_csv.contains(
      "plan_act,self_repair,SWE-01_config_loader,5,2,5,-3,regressed\n",
    ),
  )
  assert_true(
    cmp_csv.contains(
      "plan_act,self_repair,SWE-04_auth_middleware,3,5,5,2,improved\n",
    ),
  )

  let samples_csv = @evaltrace.render_samples_csv(report)
  assert_true(
    samples_csv.has_prefix(
      "line,arm,task_id,case_id,category,matched_rule,excerpt\n",
    ),
  )
  assert_true(samples_csv.contains("E2_FIXTURE_OVERFIT"))

  // RFC 4180 quoting for commas, double quotes, and real embedded newlines (in arm name)
  let tricky = "{\"task_id\":\"T,1\",\"arm\":\"arm \\\"A\\\",\\nline2\",\"pass\":false,\"out\":\"hello, \\\"world\\\"\"}"
  let tricky_report = @evaltrace.audit_jsonl(tricky)
  let tricky_csv = @evaltrace.render_csv(tricky_report)
  assert_true(tricky_csv.contains("\"arm \"\"A\"\",\nline2\",1,1,0,"))
  let tricky_samples = @evaltrace.render_samples_csv(tricky_report)
  assert_true(tricky_samples.contains("\"T,1\""))
  assert_true(tricky_samples.contains("\"hello, \"\"world\"\"\""))
}

///|
test "render_junit_xml emits valid XML 1.0 with exact counts, truncation, parse errors, and escaping" {
  // 1. Sample ablation with gate PASS
  let sample = @evaltrace.sample_ablation_jsonl()
  let policy = @evaltrace.GatePolicy::recommended(
    target_arm=Some("self_repair"),
  )
  let (report, verdict) = @evaltrace.gate_jsonl(
    sample,
    policy,
    baseline_arm=Some("plan_act"),
    candidate_arm=Some("self_repair"),
  )
  let xml = @evaltrace.render_junit_xml(report, verdict=Some(verdict))
  assert_true(xml.has_prefix("<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n"))
  assert_true(xml.contains("<testsuites name=\"evaltrace\""))
  assert_true(xml.contains("name=\"evaltrace.arm.self_repair\""))
  assert_true(
    xml.contains(
      "name=\"evaltrace.gate\" tests=\"1\" failures=\"0\" errors=\"0\"",
    ),
  )
  assert_true(
    xml.contains(
      "<testcase classname=\"evaltrace.gate\" name=\"ci_gate_verdict\"/>",
    ),
  )
  assert_true(xml.contains("<property name=\"pass_rate\" value=\"0.8500\"/>"))

  // Verify total <testcase> and <failure> tags match root attributes
  // 16 failed samples + 3 passed_cases_summary + 1 gate verdict = 20 testcases, 16 failures, 0 errors
  assert_eq(count_substring(xml, "<testcase "), 20)
  assert_eq(count_substring(xml, "<failure "), 16)
  assert_eq(count_substring(xml, "<error "), 0)
  assert_true(xml.contains("tests=\"20\" failures=\"16\" errors=\"0\""))

  // 2. Truncated samples + parse error + gate FAIL + XML special chars & illegal control chars
  let dirty_line = "{\"task_id\":\"T<1>&\\\"a'\",\"arm\":\"a&b\",\"hidden_pass\":0,\"hidden_total\":3,\"details\":[{\"case\":\"c1\",\"pass\":false,\"error\":\"\\u001b[31mboom\\u0000 <tag> & 'q'\"},{\"case\":\"c2\",\"pass\":false,\"out\":\"bad2\"},{\"case\":\"c3\",\"pass\":false,\"out\":\"bad3\"}]}\n{malformed_line"
  let dirty_report = @evaltrace.analyze_jsonl(dirty_line, max_samples_per_arm=1)
  let fail_verdict = @evaltrace.evaluate_gate(dirty_report, {
    ..@evaltrace.GatePolicy::empty(),
    min_pass_rate: Some(0.9),
    max_parse_errors: Some(0),
  })
  assert_false(fail_verdict.passed)
  let dirty_xml = @evaltrace.render_junit_xml(
    dirty_report,
    verdict=Some(fail_verdict),
    suite_name="ci<suite>",
  )
  // Illegal XML 1.0 control characters (\x1b ESC and \x00 NUL) must be stripped
  assert_false(dirty_xml.contains("\u{001b}"))
  assert_false(dirty_xml.contains("\u{0000}"))
  // Special XML entities must be escaped
  assert_true(dirty_xml.contains("ci&lt;suite&gt;"))
  assert_true(dirty_xml.contains("&lt;tag&gt; &amp; &apos;q&apos;"))
  assert_true(dirty_xml.contains("T&lt;1&gt;&amp;&quot;a&apos;"))
  // Truncated failures notice emitted and counted accurately
  assert_true(dirty_xml.contains("name=\"truncated_failures_summary\""))
  assert_true(dirty_xml.contains("2 additional failure(s) omitted"))
  // Parse error suite emitted with <error>
  assert_true(
    dirty_xml.contains(
      "name=\"ci&lt;suite&gt;.parse\" tests=\"1\" failures=\"0\" errors=\"1\"",
    ),
  )
  // Gate failure suite emitted with 2 violations
  assert_true(
    dirty_xml.contains(
      "name=\"ci&lt;suite&gt;.gate\" tests=\"2\" failures=\"2\" errors=\"0\"",
    ),
  )
  // Exact total tag correspondence: 1 sample + 1 truncated + 1 parse + 2 gate = 5 tests, 4 failures, 1 error
  assert_eq(count_substring(dirty_xml, "<testcase "), 5)
  assert_eq(count_substring(dirty_xml, "<failure "), 4)
  assert_eq(count_substring(dirty_xml, "<error "), 1)
  assert_true(dirty_xml.contains("tests=\"5\" failures=\"4\" errors=\"1\""))

  // 3. Duplicate (task_id, case_id) failures across repeated runs get disambiguated,
  //    and a manually constructed failed GateVerdict with empty violations still emits 1 failure.
  let dup_runs =
    #|{"task_id":"T1","arm":"a","pass":false,"out":"fail1"}
    #|{"task_id":"T1","arm":"a","pass":false,"out":"fail2"}
  let dup_report = @evaltrace.audit_jsonl(dup_runs)
  let empty_fail_verdict : @evaltrace.GateVerdict = {
    passed: false,
    evaluated_arm: Some("a"),
    checked_rules: 1,
    violations: [],
  }
  let dup_xml = @evaltrace.render_junit_xml(
    dup_report,
    verdict=Some(empty_fail_verdict),
  )
  assert_true(dup_xml.contains("name=\"default\""))
  assert_true(dup_xml.contains("name=\"default#L2\""))
  assert_true(
    dup_xml.contains(
      "name=\"evaltrace.gate\" tests=\"1\" failures=\"1\" errors=\"0\"",
    ),
  )
  assert_eq(count_substring(dup_xml, "<testcase "), 3)
  assert_eq(count_substring(dup_xml, "<failure "), 3)
}
