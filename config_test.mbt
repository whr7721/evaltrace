///|
test "parse_ruleset_json extends default and standalone custom modes" {
  let ext_json =
    #|{
    #|  "extends_default": true,
    #|  "detect_peer_overfit": true,
    #|  "fixture_hints": ["custom_seed_"],
    #|  "path_failure_hints": ["cannot resolve target"],
    #|  "rules": [
    #|    {
    #|      "name": "http_503_upstream",
    #|      "category": "E5_TOOL_OR_TIMEOUT",
    #|      "field": "error",
    #|      "op": "contains",
    #|      "pattern": "HTTP 503",
    #|      "case_insensitive": false,
    #|      "priority": 18
    #|    },
    #|    {
    #|      "name": "custom_domain_input",
    #|      "category": "E1",
    #|      "field": "output",
    #|      "op": "starts_with",
    #|      "pattern": "ERR_INPUT:",
    #|      "priority": 48,
    #|      "exclude_case_id": "missing_file"
    #|    }
    #|  ]
    #|}
  guard @evaltrace.parse_ruleset_json(ext_json) is Ok(rs) else {
    abort("expected valid ruleset JSON")
  }
  assert_true(rs.rules.length() > 2)
  assert_true(rs.fixture_hints.contains("custom_seed_"))
  assert_true(rs.path_failure_hints.contains("cannot resolve target"))

  // Verify custom rule hits at priority 18 and default rules still work
  let report = @evaltrace.audit_jsonl(
    "{\"task_id\":\"T1\",\"arm\":\"prod\",\"pass\":false,\"error\":\"HTTP 503 Service Unavailable\"}\n{\"task_id\":\"T2\",\"arm\":\"prod\",\"pass\":false,\"out\":\"ERR_INPUT: missing config\"}",
    rules=rs,
  )
  assert_eq(report.arms[0].samples[0].category, @evaltrace.E5ToolOrTimeout)
  assert_eq(report.arms[0].samples[0].matched_rule, "http_503_upstream")
  assert_eq(report.arms[0].samples[1].category, @evaltrace.E1PathOrInput)
  assert_eq(report.arms[0].samples[1].matched_rule, "custom_domain_input")

  // Standalone (extends_default = false) uses ONLY declared rules
  let standalone_json =
    #|{
    #|  "extends_default": false,
    #|  "rules": [
    #|    {
    #|      "name": "only_custom_oracle",
    #|      "category": "checker_or_harness",
    #|      "field": "case_id",
    #|      "op": "equals",
    #|      "pattern": "oracle_check"
    #|    }
    #|  ]
    #|}
  guard @evaltrace.parse_ruleset_json(standalone_json) is Ok(standalone) else {
    abort("expected standalone ruleset")
  }
  assert_eq(standalone.rules.length(), 1)
  assert_false(standalone.detect_peer_overfit)
  let r2 = @evaltrace.audit_jsonl(
    "{\"task_id\":\"T1\",\"arm\":\"prod\",\"details\":[{\"case\":\"oracle_check\",\"pass\":false,\"out\":\"fail\"},{\"case\":\"c2\",\"pass\":false,\"error\":\"timeout\"}]}",
    rules=standalone,
  )
  assert_eq(r2.arms[0].samples[0].category, @evaltrace.E6CheckerOrHarness)
  // Without default rules, generic timeout error falls through to unhandled_error (E4)
  assert_eq(r2.arms[0].samples[1].category, @evaltrace.E4RuntimeOrSyntax)
  assert_eq(r2.arms[0].samples[1].matched_rule, "unhandled_error")
}

///|
test "parse_ruleset_json rejects invalid schemas with clear diagnostics" {
  assert_true(@evaltrace.parse_ruleset_json("not json") is Err(_))
  assert_true(@evaltrace.parse_ruleset_json("[]") is Err(_))
  assert_true(@evaltrace.parse_ruleset_json("{\"unknown_key\":true}") is Err(_))
  assert_true(
    @evaltrace.parse_ruleset_json("{\"extends_default\":\"yes\"}") is Err(_),
  )
  assert_true(
    @evaltrace.parse_ruleset_json("{\"fixture_hints\":[\"\"]}") is Err(_),
  )
  assert_true(
    @evaltrace.parse_ruleset_json(
      "{\"rules\":[{\"name\":\"r1\",\"category\":\"E99\",\"pattern\":\"x\"}]}",
    )
    is Err(_),
  )
  assert_true(
    @evaltrace.parse_ruleset_json(
      "{\"rules\":[{\"name\":\"r1\",\"category\":\"E1\",\"field\":\"bad\",\"pattern\":\"x\"}]}",
    )
    is Err(_),
  )
  assert_true(
    @evaltrace.parse_ruleset_json(
      "{\"rules\":[{\"name\":\"r1\",\"category\":\"E1\",\"op\":\"regex\",\"pattern\":\"x\"}]}",
    )
    is Err(_),
  )
  assert_true(
    @evaltrace.parse_ruleset_json(
      "{\"rules\":[{\"name\":\"r1\",\"category\":\"E1\",\"pattern\":\"x\",\"priority\":1.5}]}",
    )
    is Err(_),
  )
}

///|
test "parse_gate_policy_json supports base presets, null unsets, merge, and validation" {
  let json_cfg =
    #|{
    #|  "base": "recommended",
    #|  "target_arm": "C_harness",
    #|  "min_pass_rate": 0.85,
    #|  "min_task_pass_rate": 0.6,
    #|  "max_regressions": 1,
    #|  "max_overfit_tasks": 1,
    #|  "max_runtime_error_rate": null,
    #|  "max_p95_latency_sec": 55.0,
    #|  "max_parse_errors": 0,
    #|  "min_net_case_delta": 2
    #|}
  guard @evaltrace.parse_gate_policy_json(json_cfg) is Ok(pol) else {
    abort("expected valid policy JSON")
  }
  assert_eq(pol.target_arm, Some("C_harness"))
  assert_eq(pol.min_pass_rate, Some(0.85))
  assert_eq(pol.min_task_pass_rate, Some(0.6))
  assert_eq(pol.max_regressions, Some(1))
  assert_eq(pol.max_overfit_tasks, Some(1))
  assert_eq(pol.max_runtime_error_rate, None)
  assert_eq(pol.max_p95_latency_sec, Some(55.0))
  assert_eq(pol.max_parse_errors, Some(0))
  assert_eq(pol.min_net_case_delta, Some(2))

  // Merge CLI-style overrides on top of parsed policy
  let merged = @evaltrace.merge_gate_policy(pol, {
    ..@evaltrace.GatePolicy::empty(),
    min_pass_rate: Some(0.9),
    max_regressions: Some(0),
  })
  assert_eq(merged.min_pass_rate, Some(0.9))
  assert_eq(merged.max_regressions, Some(0))
  assert_eq(merged.target_arm, Some("C_harness"))
  assert_eq(merged.max_p95_latency_sec, Some(55.0))

  // Validation errors
  assert_true(@evaltrace.parse_gate_policy_json("{bad") is Err(_))
  assert_true(@evaltrace.parse_gate_policy_json("123") is Err(_))
  assert_true(
    @evaltrace.parse_gate_policy_json("{\"min_passrate\":0.8}") is Err(_),
  )
  assert_true(
    @evaltrace.parse_gate_policy_json("{\"base\":\"strict\"}") is Err(_),
  )
  assert_true(
    @evaltrace.parse_gate_policy_json("{\"min_pass_rate\":1.5}") is Err(_),
  )
  assert_true(
    @evaltrace.parse_gate_policy_json("{\"max_regressions\":-1}") is Err(_),
  )
  assert_true(
    @evaltrace.parse_gate_policy_json("{\"max_regressions\":1.5}") is Err(_),
  )
  assert_true(
    @evaltrace.parse_gate_policy_json("{\"max_p95_latency_sec\":-2.0}")
    is Err(_),
  )
}
