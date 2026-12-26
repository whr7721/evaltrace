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
/// Default deterministic rule set covering common bilingual (EN + ZH) AI Agent
/// benchmark failure modes: checker errors, timeouts/sandbox blocks, runtime/syntax
/// crashes, fixture overfitting, and path/argument extraction failures.
pub fn RuleSet::default() -> RuleSet {
  let rules : Array[AttributionRule] = [
    // Priority 10: Harness / checker internal errors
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
    // Priority 20: Tool / timeout / sandbox / rate-limit errors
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
      "rate_limit",
      E5ToolOrTimeout,
      ErrorText,
      Contains,
      "rate limit",
      priority=22,
    ),
    AttributionRule::new(
      "sandbox_blocked",
      E5ToolOrTimeout,
      AnyText,
      Contains,
      "sandbox",
      priority=23,
    ),
    AttributionRule::new(
      "tool_schema_error",
      E5ToolOrTimeout,
      ErrorText,
      Contains,
      "tool call",
      priority=24,
    ),
    // Priority 30: Runtime / syntax exceptions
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
    // Priority 50: Input / path extraction failures (EN + ZH)
    AttributionRule::new(
      "zh_unrecognized_filename",
      E1PathOrInput,
      Output,
      Contains,
      "未识别到文件名",
      priority=50,
    ),
    AttributionRule::new(
      "zh_file_missing_verb",
      E1PathOrInput,
      Output,
      Contains,
      "文件不存在：把",
      priority=51,
    ),
    AttributionRule::new(
      "zh_cannot_read_empty",
      E1PathOrInput,
      Output,
      Contains,
      "无法读取文件 的",
      priority=52,
    ),
    AttributionRule::new(
      "zh_please_provide_path",
      E1PathOrInput,
      Output,
      Contains,
      "请在任务中提供",
      priority=53,
    ),
    AttributionRule::new(
      "zh_not_found_named",
      E1PathOrInput,
      Output,
      Contains,
      "未找到名为",
      priority=54,
    ),
    AttributionRule::new(
      "zh_check_path",
      E1PathOrInput,
      Output,
      Contains,
      "请检查路径：",
      priority=55,
    ),
    AttributionRule::new(
      "zh_only_supports_ext",
      E1PathOrInput,
      Output,
      Contains,
      "只支持 .log 或 .txt",
      priority=56,
    ),
    AttributionRule::new(
      "en_no_such_file",
      E1PathOrInput,
      Output,
      Contains,
      "no such file or directory",
      priority=57,
      exclude_case_id=Some("missing_file"),
    ),
    AttributionRule::new(
      "en_file_not_found",
      E1PathOrInput,
      Output,
      Contains,
      "file not found",
      priority=58,
      exclude_case_id=Some("missing_file"),
    ),
    AttributionRule::new(
      "zh_file_not_exist_non_missing",
      E1PathOrInput,
      Output,
      Contains,
      "文件不存在",
      priority=59,
      exclude_case_id=Some("missing_file"),
    ),
    AttributionRule::new(
      "zh_cannot_find_non_missing",
      E1PathOrInput,
      Output,
      Contains,
      "找不到",
      priority=60,
      exclude_case_id=Some("missing_file"),
    ),
  ]
  let fixture_hints : Array[String] = [
    "single_phone", "sales_data", "ten_emails", "sample_", "demo_", "fixture_",
  ]
  let path_failure_hints : Array[String] = [
    "未识别到文件名", "文件不存在：把", "无法读取文件 的", "no such file or directory",
    "file not found", "请检查路径：", "请在任务中提供", "未找到名为",
    "只支持 .log 或 .txt",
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
/// Classifies a single failed case and returns `(FailureCategory, matched_rule_name)`.
///
/// Attribution order:
/// 1. Explicit high-priority rules (`priority < 40`, e.g., checker, timeout/tool, syntax/runtime).
/// 2. Any remaining uncategorized record/case error defaults to `E4RuntimeOrSyntax`.
/// 3. Self-fixture overfit detection (`E2FixtureOverfit`) when the arm has iterative
///    `self_rounds` or lags a peer baseline arm while leaking synthetic fixture names
///    or failing path extraction.
/// 4. Remaining priority-ordered rules (including custom user rules and `E1PathOrInput`).
/// 5. Fallback to `E3LogicOrBoundary`.
pub fn explain_classification(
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

  let sorted = rules.rules.copy()
  sorted.sort_by(fn(a, b) { a.priority.compare(b.priority) })

  // Pass 1: high-priority rules (< 40)
  for rule in sorted {
    if rule.priority >= 40 {
      break
    }
    if rule_matches_case(rule, outcome.case_id, outcome.output, err_text) {
      return (rule.category, rule.name)
    }
  }

  // Pass 2: generic unhandled error field
  if err_text.length() > 0 {
    return (E4RuntimeOrSyntax, "unhandled_error")
  }

  // Pass 3: deterministic self-fixture overfit check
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

  // Pass 4: remaining rules (>= 40)
  for rule in sorted {
    if rule.priority < 40 {
      continue
    }
    if rule_matches_case(rule, outcome.case_id, outcome.output, err_text) {
      return (rule.category, rule.name)
    }
  }

  // Pass 5: fallback logic / boundary mismatch
  (E3LogicOrBoundary, "default_logic_or_boundary")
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
