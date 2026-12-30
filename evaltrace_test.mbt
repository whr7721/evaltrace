///|
test "facade end-to-end audit, gate, and all output renderers" {
  let trace = @evaltrace.sample_ablation_jsonl()
  let policy = @evaltrace.GatePolicy::recommended(
    target_arm=Some("self_repair"),
  )
  let (report, verdict) = @evaltrace.gate_jsonl(
    trace,
    policy,
    baseline_arm=Some("plan_act"),
    candidate_arm=Some("self_repair"),
  )
  assert_eq(@evaltrace.version(), "0.2.0")
  assert_true(verdict.passed)
  assert_true(
    @evaltrace.render_markdown(report, verdict=Some(verdict)).contains(
      "# EvalTrace Audit Report",
    ),
  )
  assert_true(
    @evaltrace.render_text(report, verdict=Some(verdict)).contains("PASS"),
  )
  let json = @evaltrace.render_json(report, verdict=Some(verdict))
  assert_true(json.contains("\"overall_categories\""))
  assert_true(json.contains("\"gate\""))
  assert_true(
    @evaltrace.render_csv(report, verdict=Some(verdict)).contains(",PASS\n"),
  )
  assert_true(
    @evaltrace.render_junit_xml(report, verdict=Some(verdict)).contains(
      "<testsuites ",
    ),
  )
  assert_true(
    @evaltrace.render_html(report, verdict=Some(verdict)).contains(
      "<!DOCTYPE html>",
    ),
  )
}
