///|
fn ascii_lower(s : String) -> String {
  let buf = StringBuilder::StringBuilder()
  for ch in s {
    let code = ch.to_int()
    if code >= 65 && code <= 90 {
      buf.write_char((code + 32).unsafe_to_char())
    } else {
      buf.write_char(ch)
    }
  }
  buf.to_string()
}

///|
fn match_text(
  haystack : String,
  pattern : String,
  op : MatchOp,
  case_insensitive : Bool,
) -> Bool {
  if pattern.length() == 0 {
    return false
  }
  let h = if case_insensitive { ascii_lower(haystack) } else { haystack }
  let p = if case_insensitive { ascii_lower(pattern) } else { pattern }
  match op {
    Contains => h.contains(p)
    StartsWith => h.has_prefix(p)
    EndsWith => h.has_suffix(p)
    Equals => h == p
  }
}

///|
fn rule_matches_case(
  rule : AttributionRule,
  case_id : String,
  output : String,
  error_text : String,
) -> Bool {
  match rule.exclude_case_id {
    Some(excluded) if excluded == case_id => return false
    _ => ()
  }
  match rule.field {
    Output => match_text(output, rule.pattern, rule.op, rule.case_insensitive)
    ErrorText =>
      match_text(error_text, rule.pattern, rule.op, rule.case_insensitive)
    CaseId => match_text(case_id, rule.pattern, rule.op, rule.case_insensitive)
    AnyText =>
      match_text(output, rule.pattern, rule.op, rule.case_insensitive) ||
      match_text(error_text, rule.pattern, rule.op, rule.case_insensitive)
  }
}

///|
/// Creates a custom deterministic attribution rule.
pub fn AttributionRule::new(
  name : String,
  category : FailureCategory,
  field : RuleField,
  op : MatchOp,
  pattern : String,
  case_insensitive~ : Bool = true,
  priority~ : Int32 = 100,
  exclude_case_id~ : String? = None,
) -> AttributionRule {
  {
    name,
    category,
    field,
    op,
    pattern,
    case_insensitive,
    priority,
    exclude_case_id,
  }
}

///|
/// Creates an empty `RuleSet` with no built-in rules or fixture hints.
/// Useful when building a fully custom domain-specific attribution ruleset.
pub fn RuleSet::empty() -> RuleSet {
  {
    rules: [],
    fixture_hints: [],
    path_failure_hints: [],
    detect_peer_overfit: false,
  }
}

///|
/// Default deterministic rule set covering generic, benchmark-agnostic AI Agent
/// failure modes: harness/checker faults, tool/timeout/quota/sandbox limits,
/// runtime/syntax/compile crashes, synthetic fixture overfitting, and standard
/// OS/CLI path or argument failures.
///
/// Benchmark-specific phrases should be supplied via external JSON rules
/// (`parse_ruleset_json` / `--rules`) or `RuleSet::with_rule`.
pub fn RuleSet::default() -> RuleSet {
  let rules : Array[AttributionRule] = [
    // Priority 10-19: Evaluation harness / verifier / checker infrastructure faults
    AttributionRule::new(
      "checker_error",
      E6CheckerOrHarness,
      ErrorText,
      Contains,
      "checker error",
      priority=10,
    ),
    AttributionRule::new(
      "harness_error",
      E6CheckerOrHarness,
      ErrorText,
      Contains,
      "harness error",
      priority=11,
    ),
    AttributionRule::new(
      "verifier_error",
      E6CheckerOrHarness,
      ErrorText,
      Contains,
      "verifier error",
      priority=12,
    ),
    AttributionRule::new(
      "oracle_error",
      E6CheckerOrHarness,
      ErrorText,
      Contains,
      "oracle error",
      priority=13,
    ),
    AttributionRule::new(
      "grader_error",
      E6CheckerOrHarness,
      ErrorText,
      Contains,
      "grader error",
      priority=14,
    ),
    // Priority 20-29: Tool invocation, timeout, rate-limit, context-limit & sandbox errors
    AttributionRule::new(
      "timeout",
      E5ToolOrTimeout,
      ErrorText,
      Contains,
      "timeout",
      priority=20,
    ),
    AttributionRule::new(
      "timed_out",
      E5ToolOrTimeout,
      ErrorText,
      Contains,
      "timed out",
      priority=21,
    ),
    AttributionRule::new(
      "deadline_exceeded",
      E5ToolOrTimeout,
      ErrorText,
      Contains,
      "deadline exceeded",
      priority=22,
    ),
    AttributionRule::new(
      "rate_limit",
      E5ToolOrTimeout,
      ErrorText,
      Contains,
      "rate limit",
      priority=23,
    ),
    AttributionRule::new(
      "http_429",
      E5ToolOrTimeout,
      AnyText,
      Contains,
      "http 429",
      priority=24,
    ),
    AttributionRule::new(
      "too_many_requests",
      E5ToolOrTimeout,
      ErrorText,
      Contains,
      "too many requests",
      priority=24,
    ),
    AttributionRule::new(
      "context_length_exceeded",
      E5ToolOrTimeout,
      ErrorText,
      Contains,
      "context length",
      priority=25,
    ),
    AttributionRule::new(
      "sandbox_blocked",
      E5ToolOrTimeout,
      AnyText,
      Contains,
      "sandbox",
      priority=26,
    ),
    AttributionRule::new(
      "permission_denied",
      E5ToolOrTimeout,
      ErrorText,
      Contains,
      "permission denied",
      priority=27,
    ),
    AttributionRule::new(
      "tool_schema_error",
      E5ToolOrTimeout,
      ErrorText,
      Contains,
      "tool call",
      priority=28,
    ),
    AttributionRule::new(
      "max_steps_exceeded",
      E5ToolOrTimeout,
      ErrorText,
      Contains,
      "max steps",
      priority=29,
    ),
    AttributionRule::new(
      "max_iterations_exceeded",
      E5ToolOrTimeout,
      ErrorText,
      Contains,
      "max iterations",
      priority=29,
    ),
    // Priority 30-39: Syntax, compile, and uncaught runtime crashes
    AttributionRule::new(
      "syntax_error",
      E4RuntimeOrSyntax,
      ErrorText,
      Contains,
      "syntax",
      priority=30,
    ),
    AttributionRule::new(
      "traceback",
      E4RuntimeOrSyntax,
      AnyText,
      Contains,
      "traceback (most recent call last)",
      priority=31,
    ),
    AttributionRule::new(
      "type_error",
      E4RuntimeOrSyntax,
      ErrorText,
      Contains,
      "typeerror",
      priority=32,
    ),
    AttributionRule::new(
      "key_error",
      E4RuntimeOrSyntax,
      ErrorText,
      Contains,
      "keyerror",
      priority=33,
    ),
    AttributionRule::new(
      "attribute_error",
      E4RuntimeOrSyntax,
      ErrorText,
      Contains,
      "attributeerror",
      priority=34,
    ),
    AttributionRule::new(
      "index_error",
      E4RuntimeOrSyntax,
      ErrorText,
      Contains,
      "indexerror",
      priority=35,
    ),
    AttributionRule::new(
      "import_error",
      E4RuntimeOrSyntax,
      ErrorText,
      Contains,
      "importerror",
      priority=36,
    ),
    AttributionRule::new(
      "module_not_found",
      E4RuntimeOrSyntax,
      ErrorText,
      Contains,
      "modulenotfounderror",
      priority=36,
    ),
    AttributionRule::new(
      "compile_error",
      E4RuntimeOrSyntax,
      ErrorText,
      Contains,
      "compile error",
      priority=37,
    ),
    AttributionRule::new(
      "runtime_panic",
      E4RuntimeOrSyntax,
      ErrorText,
      Contains,
      "panic:",
      priority=38,
    ),
    AttributionRule::new(
      "out_of_memory",
      E4RuntimeOrSyntax,
      ErrorText,
      Contains,
      "out of memory",
      priority=39,
    ),
    // Priority 50-65: Generic OS / CLI path & required-argument extraction failures
    AttributionRule::new(
      "en_enoent",
      E1PathOrInput,
      AnyText,
      Contains,
      "enoent",
      priority=50,
      exclude_case_id=Some("missing_file"),
    ),
    AttributionRule::new(
      "en_no_such_file",
      E1PathOrInput,
      AnyText,
      Contains,
      "no such file or directory",
      priority=51,
      exclude_case_id=Some("missing_file"),
    ),
    AttributionRule::new(
      "en_file_not_found",
      E1PathOrInput,
      AnyText,
      Contains,
      "file not found",
      priority=52,
      exclude_case_id=Some("missing_file"),
    ),
    AttributionRule::new(
      "en_file_not_found_error",
      E1PathOrInput,
      AnyText,
      Contains,
      "filenotfounderror",
      priority=53,
      exclude_case_id=Some("missing_file"),
    ),
    AttributionRule::new(
      "en_path_does_not_exist",
      E1PathOrInput,
      Output,
      Contains,
      "path does not exist",
      priority=54,
      exclude_case_id=Some("missing_file"),
    ),
    AttributionRule::new(
      "en_missing_required_arg",
      E1PathOrInput,
      AnyText,
      Contains,
      "missing required argument",
      priority=55,
    ),
    AttributionRule::new(
      "en_unrecognized_args",
      E1PathOrInput,
      AnyText,
      Contains,
      "unrecognized arguments",
      priority=56,
    ),
    AttributionRule::new(
      "en_cannot_open_file",
      E1PathOrInput,
      Output,
      Contains,
      "cannot open file",
      priority=57,
      exclude_case_id=Some("missing_file"),
    ),
    AttributionRule::new(
      "zh_file_not_exist",
      E1PathOrInput,
      Output,
      Contains,
      "文件不存在",
      priority=58,
      exclude_case_id=Some("missing_file"),
    ),
    AttributionRule::new(
      "zh_cannot_find_file",
      E1PathOrInput,
      Output,
      Contains,
      "找不到指定文件",
      priority=59,
      exclude_case_id=Some("missing_file"),
    ),
    AttributionRule::new(
      "zh_missing_arg",
      E1PathOrInput,
      Output,
      Contains,
      "缺少必需参数",
      priority=60,
    ),
  ]
  let fixture_hints : Array[String] = [
    "sample_", "demo_", "fixture_", "mock_", "dummy_", "stub_", "synthetic_", "self_test_",
  ]
  let path_failure_hints : Array[String] = [
    "enoent", "no such file or directory", "file not found", "filenotfounderror",
    "path does not exist", "missing required argument", "cannot open file", "文件不存在",
    "找不到指定文件",
  ]
  { rules, fixture_hints, path_failure_hints, detect_peer_overfit: true, }
}

///|
/// Returns a new `RuleSet` with an additional custom rule appended.
pub fn RuleSet::with_rule(self : RuleSet, rule : AttributionRule) -> RuleSet {
  let next = self.rules.copy()
  next.push(rule)
  { ..self, rules: next, }
}

///|
/// Returns a new `RuleSet` with an additional self-test fixture hint substring.
pub fn RuleSet::with_fixture_hint(self : RuleSet, hint : String) -> RuleSet {
  let next = self.fixture_hints.copy()
  next.push(hint)
  { ..self, fixture_hints: next, }
}

///|
/// Returns a new `RuleSet` with an additional path-failure hint substring
/// used by peer-baseline overfit detection.
pub fn RuleSet::with_path_failure_hint(
  self : RuleSet,
  hint : String,
) -> RuleSet {
  let next = self.path_failure_hints.copy()
  next.push(hint)
  { ..self, path_failure_hints: next, }
}

///|
/// Returns a new `RuleSet` with peer-baseline overfit detection toggled.
pub fn RuleSet::with_peer_overfit(self : RuleSet, enabled : Bool) -> RuleSet {
  { ..self, detect_peer_overfit: enabled, }
}

///|
fn has_any_ci(text : String, hints : Array[String]) -> String? {
  let low = ascii_lower(text)
  for h in hints {
    if h.length() > 0 && low.contains(ascii_lower(h)) {
      return Some(h)
    }
  }
  None
}

///|
fn sort_rules(rules : Array[AttributionRule]) -> Array[AttributionRule] {
  let sorted = rules.copy()
  sorted.sort_by(fn(a, b) { a.priority.compare(b.priority) })
  sorted
}

///|
fn explain_classification_sorted(
  sorted : Array[AttributionRule],
  rules : RuleSet,
  record : TraceRecord,
  outcome : CaseOutcome,
  peer_baseline_pass~ : Int32? = None,
) -> (FailureCategory, String) {
  let err_text = match outcome.error {
    Some(e) => e
    None =>
      match record.error {
        Some(e) => e
        None => ""
      }
  }

  // Pass 1: high-priority rules (< 40)
  for rule in sorted {
    if rule.priority >= 40 {
      break
    }
    if rule_matches_case(rule, outcome.case_id, outcome.output, err_text) {
      return (rule.category, rule.name)
    }
  }

  // Pass 2: deterministic self-fixture overfit check (only when no explicit error text)
  if err_text.length() == 0 {
    let is_iterative_or_dropped = record.self_rounds.length() > 0 ||
      (match peer_baseline_pass {
        Some(bp) => record.passed_cases < bp
        None => false
      })
    if is_iterative_or_dropped {
      match has_any_ci(outcome.output, rules.fixture_hints) {
        Some(hint) => return (E2FixtureOverfit, "fixture_hint:\{hint}")
        None => ()
      }
      if rules.detect_peer_overfit {
        match peer_baseline_pass {
          Some(bp) if record.passed_cases < bp =>
            match has_any_ci(outcome.output, rules.path_failure_hints) {
              Some(_) => return (E2FixtureOverfit, "peer_drop_path_overfit")
              None => ()
            }
          _ => ()
        }
      }
    }
  }

  // Pass 3: remaining priority-ordered rules (>= 40)
  for rule in sorted {
    if rule.priority < 40 {
      continue
    }
    if rule_matches_case(rule, outcome.case_id, outcome.output, err_text) {
      return (rule.category, rule.name)
    }
  }

  // Pass 4: generic unhandled error field
  if err_text.length() > 0 {
    return (E4RuntimeOrSyntax, "unhandled_error")
  }

  // Pass 5: fallback logic / boundary mismatch
  (E3LogicOrBoundary, "default_logic_or_boundary")
}

///|
/// Classifies a single failed case and returns `(FailureCategory, matched_rule_name)`.
///
/// Attribution order:
/// 1. High-priority rules (`priority < 40`, e.g., checker, tool/timeout, syntax/runtime,
///    or high-priority user overrides).
/// 2. Self-fixture overfit detection (`E2FixtureOverfit`) when there is no uncaught
///    error and the arm uses iterative `self_rounds` or lags a peer baseline arm
///    while leaking synthetic fixture names or failing path extraction.
/// 3. Remaining priority-ordered rules (`priority >= 40`, including standard path/input
///    rules and default-priority user rules).
/// 4. Any remaining uncategorized record/case error defaults to `E4RuntimeOrSyntax`.
/// 5. Fallback to `E3LogicOrBoundary`.
pub fn explain_classification(
  rules : RuleSet,
  record : TraceRecord,
  outcome : CaseOutcome,
  peer_baseline_pass~ : Int32? = None,
) -> (FailureCategory, String) {
  let sorted = sort_rules(rules.rules)
  explain_classification_sorted(
    sorted,
    rules,
    record,
    outcome,
    peer_baseline_pass~,
  )
}

///|
/// Classifies a single failed case into a `FailureCategory`.
pub fn classify_case(
  rules : RuleSet,
  record : TraceRecord,
  outcome : CaseOutcome,
  peer_baseline_pass~ : Int32? = None,
) -> FailureCategory {
  let (cat, _) = explain_classification(
    rules,
    record,
    outcome,
    peer_baseline_pass~,
  )
  cat
}
