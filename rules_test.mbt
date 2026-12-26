///|
fn dummy_record(
  arm : String,
  passed : Int32,
  total : Int32,
  self_rounds~ : Array[@evaltrace.RoundScore] = [],
  error~ : String? = None,
) -> @evaltrace.TraceRecord {
  {
    line: 1,
    task_id: "T01",
    arm,
    passed_cases: passed,
    total_cases: total,
    llm_calls: 1,
    elapsed_sec: 1.0,
    total_tokens: 0,
    cost_usd: 0.0,
    error,
    chosen_round: None,
    self_rounds,
    details: [],
  }
}

///|
test "default rules classify all six failure categories accurately" {
  let rules = @evaltrace.RuleSet::default()
  let base_rec = dummy_record("A_direct", 2, 5)

  // E6 Checker / Harness
  let (c6, r6) = @evaltrace.explain_classification(rules, base_rec, {
    case_id: "normal",
    passed: false,
    output: "",
    error: Some("checker error: KeyError in oracle"),
  })
  assert_eq(c6, @evaltrace.E6CheckerOrHarness)
  assert_eq(r6, "checker_error")

  // E5 Tool / Timeout / Sandbox
  let (c5, _) = @evaltrace.explain_classification(rules, base_rec, {
    case_id: "normal",
    passed: false,
    output: "",
    error: Some("Subprocess timed out after 20s"),
  })
  assert_eq(c5, @evaltrace.E5ToolOrTimeout)

  // E4 Runtime / Syntax
  let (c4, _) = @evaltrace.explain_classification(rules, base_rec, {
    case_id: "normal",
    passed: false,
    output: "",
    error: Some("SyntaxError: invalid token"),
  })
  assert_eq(c4, @evaltrace.E4RuntimeOrSyntax)

  // E4 generic unhandled error
  let (c4b, r4b) = @evaltrace.explain_classification(rules, base_rec, {
    case_id: "normal",
    passed: false,
    output: "",
    error: Some("ZeroDivisionError"),
  })
  assert_eq(c4b, @evaltrace.E4RuntimeOrSyntax)
  assert_eq(r4b, "unhandled_error")

  // E1 Path / Input extraction
  let (c1, _) = @evaltrace.explain_classification(rules, base_rec, {
    case_id: "normal",
    passed: false,
    output: "文件不存在：把，请检查路径后重试",
    error: None,
  })
  assert_eq(c1, @evaltrace.E1PathOrInput)

  // E3 Logic / Boundary fallback (including missing_file exclusion!)
  let (c3_missing, _) = @evaltrace.explain_classification(rules, base_rec, {
    case_id: "missing_file",
    passed: false,
    output: "文件不存在，请重试",
    error: None,
  })
  assert_eq(c3_missing, @evaltrace.E3LogicOrBoundary)

  let (c3_logic, _) = @evaltrace.explain_classification(rules, base_rec, {
    case_id: "normal",
    passed: false,
    output: "expected 42 got 41",
    error: None,
  })
  assert_eq(c3_logic, @evaltrace.E3LogicOrBoundary)
}

///|
test "E2 fixture overfit detection via fixture hints and peer drop" {
  let rules = @evaltrace.RuleSet::default()
  let iter_rec = dummy_record("C_harness", 2, 5, self_rounds=[
    { round: 1, passed: 5, },
    { round: 2, passed: 6, },
  ])

  // Hardcoded fixture name leak
  let (cat_hint, rule_hint) = @evaltrace.explain_classification(
    rules,
    iter_rec,
    {
      case_id: "normal",
      passed: false,
      output: "未识别到文件名，例如 single_phone.txt",
      error: None,
    },
    peer_baseline_pass=Some(5),
  )
  assert_eq(cat_hint, @evaltrace.E2FixtureOverfit)
  assert_eq(rule_hint, "fixture_hint:single_phone")

  // Peer drop + path failure without explicit fixture name
  let (cat_peer, rule_peer) = @evaltrace.explain_classification(
    rules,
    iter_rec,
    {
      case_id: "normal",
      passed: false,
      output: "No such file or directory: target.csv",
      error: None,
    },
    peer_baseline_pass=Some(5),
  )
  assert_eq(cat_peer, @evaltrace.E2FixtureOverfit)
  assert_eq(rule_peer, "peer_drop_path_overfit")

  // Custom fixture hint extension
  let custom = rules.with_fixture_hint("secret_dev_seed")
  let cat_custom = @evaltrace.classify_case(custom, iter_rec, {
    case_id: "normal",
    passed: false,
    output: "cannot open SECRET_DEV_SEED.json",
    error: None,
  })
  assert_eq(cat_custom, @evaltrace.E2FixtureOverfit)
}

///|
test "custom attribution rules support all operators, fields, and priority" {
  let rules = @evaltrace.RuleSet::default()
    .with_rule(
      @evaltrace.AttributionRule::new(
        "custom_quota",
        @evaltrace.E5ToolOrTimeout,
        @evaltrace.AnyText,
        @evaltrace.StartsWith,
        "HTTP 429",
        case_insensitive=false,
        priority=5,
      ),
    )
    .with_rule(
      @evaltrace.AttributionRule::new(
        "custom_case_id",
        @evaltrace.E6CheckerOrHarness,
        @evaltrace.CaseId,
        @evaltrace.Equals,
        "oracle_crash",
        priority=15,
      ),
    )
    .with_rule(
      @evaltrace.AttributionRule::new(
        "custom_suffix",
        @evaltrace.E1PathOrInput,
        @evaltrace.Output,
        @evaltrace.EndsWith,
        "missing arg",
        priority=45,
      ),
    )
  let rec = dummy_record("A", 0, 1)

  // Case-sensitive StartsWith match vs mismatch
  let (c_hit, r_hit) = @evaltrace.explain_classification(rules, rec, {
    case_id: "c1",
    passed: false,
    output: "HTTP 429 Too Many Requests",
    error: None,
  })
  assert_eq(c_hit, @evaltrace.E5ToolOrTimeout)
  assert_eq(r_hit, "custom_quota")

  let (c_miss, _) = @evaltrace.explain_classification(rules, rec, {
    case_id: "c1",
    passed: false,
    output: "http 429 lowercase",
    error: None,
  })
  assert_eq(c_miss, @evaltrace.E3LogicOrBoundary)

  // CaseId Equals
  let (c_id, r_id) = @evaltrace.explain_classification(rules, rec, {
    case_id: "oracle_crash",
    passed: false,
    output: "anything",
    error: None,
  })
  assert_eq(c_id, @evaltrace.E6CheckerOrHarness)
  assert_eq(r_id, "custom_case_id")

  // Output EndsWith
  let (c_suf, r_suf) = @evaltrace.explain_classification(rules, rec, {
    case_id: "c2",
    passed: false,
    output: "Error: MISSING ARG",
    error: None,
  })
  assert_eq(c_suf, @evaltrace.E1PathOrInput)
  assert_eq(r_suf, "custom_suffix")
}

///|
test "failure category metadata, Show, and ToJson" {
  let all = @evaltrace.FailureCategory::all()
  assert_eq(all.length(), 6)
  assert_eq(Show::to_string(@evaltrace.E1PathOrInput), "E1_PATH_OR_INPUT")
  assert_eq(@evaltrace.E2FixtureOverfit.label(), "Self-Fixture Overfitting")
  assert_eq(
    @json.to_json(@evaltrace.E5ToolOrTimeout).stringify(),
    "\"E5_TOOL_OR_TIMEOUT\"",
  )
}
