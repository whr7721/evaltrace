///|
fn parse_category_str(raw : String) -> Result[FailureCategory, String] {
  let key = ascii_lower(raw.trim().to_owned())
  if key == "e1_path_or_input" || key == "e1" || key == "path_or_input" {
    Ok(E1PathOrInput)
  } else if key == "e2_fixture_overfit" ||
    key == "e2" ||
    key == "fixture_overfit" {
    Ok(E2FixtureOverfit)
  } else if key == "e3_logic_or_boundary" ||
    key == "e3" ||
    key == "logic_or_boundary" {
    Ok(E3LogicOrBoundary)
  } else if key == "e4_runtime_or_syntax" ||
    key == "e4" ||
    key == "runtime_or_syntax" {
    Ok(E4RuntimeOrSyntax)
  } else if key == "e5_tool_or_timeout" ||
    key == "e5" ||
    key == "tool_or_timeout" {
    Ok(E5ToolOrTimeout)
  } else if key == "e6_checker_or_harness" ||
    key == "e6" ||
    key == "checker_or_harness" {
    Ok(E6CheckerOrHarness)
  } else {
    Err(
      "unknown failure category `\{raw}` (expected E1_PATH_OR_INPUT..E6_CHECKER_OR_HARNESS)",
    )
  }
}

///|
fn parse_rule_field_str(raw : String) -> Result[RuleField, String] {
  let key = ascii_lower(raw.trim().to_owned())
  if key == "output" {
    Ok(Output)
  } else if key == "error" || key == "error_text" || key == "errortext" {
    Ok(ErrorText)
  } else if key == "case_id" || key == "caseid" || key == "case" {
    Ok(CaseId)
  } else if key == "any" || key == "any_text" || key == "anytext" {
    Ok(AnyText)
  } else {
    Err("unknown rule field `\{raw}` (expected output, error, case_id, or any)")
  }
}

///|
fn parse_match_op_str(raw : String) -> Result[MatchOp, String] {
  let key = ascii_lower(raw.trim().to_owned())
  if key == "contains" {
    Ok(Contains)
  } else if key == "starts_with" || key == "startswith" {
    Ok(StartsWith)
  } else if key == "ends_with" || key == "endswith" {
    Ok(EndsWith)
  } else if key == "equals" || key == "eq" {
    Ok(Equals)
  } else {
    Err(
      "unknown match operator `\{raw}` (expected contains, starts_with, ends_with, or equals)",
    )
  }
}

///|
fn parse_json_int_strict(
  val : Json,
  field_name : String,
) -> Result[Int32, String] {
  match val {
    Json::Number(n, ..) =>
      if n.floor() != n {
        Err("field `\{field_name}` must be an integer")
      } else {
        Ok(n.to_int())
      }
    _ => Err("field `\{field_name}` must be an integer")
  }
}

///|
fn parse_json_double_strict(
  val : Json,
  field_name : String,
) -> Result[Double, String] {
  match val {
    Json::Number(n, ..) => Ok(n)
    _ => Err("field `\{field_name}` must be a number")
  }
}

///|
fn parse_string_array(
  val : Json,
  field_name : String,
) -> Result[Array[String], String] {
  match val {
    Json::Array(items) => {
      let out : Array[String] = []
      for idx, item in items {
        match item {
          Json::String(s) if s.length() > 0 => out.push(s)
          Json::String(_) =>
            return Err("`\{field_name}[\{idx}]` must be a non-empty string")
          _ => return Err("`\{field_name}[\{idx}]` must be a string")
        }
      }
      Ok(out)
    }
    _ => Err("field `\{field_name}` must be an array of strings")
  }
}

///|
fn parse_attribution_rule_obj(
  val : Json,
  idx : Int32,
) -> Result[AttributionRule, String] {
  guard val is Json::Object(obj) else {
    return Err("`rules[\{idx}]` must be a JSON object")
  }
  let name = match obj.get("name") {
    Some(Json::String(s)) if s.trim().length() > 0 => s.trim().to_owned()
    _ => return Err("`rules[\{idx}].name` must be a non-empty string")
  }
  let category = match obj.get("category") {
    Some(Json::String(s)) =>
      match parse_category_str(s) {
        Ok(c) => c
        Err(msg) => return Err("`rules[\{idx}].category`: \{msg}")
      }
    _ => return Err("`rules[\{idx}].category` must be a string")
  }
  let field = match obj.get("field") {
    Some(Json::String(s)) =>
      match parse_rule_field_str(s) {
        Ok(f) => f
        Err(msg) => return Err("`rules[\{idx}].field`: \{msg}")
      }
    None => AnyText
    _ => return Err("`rules[\{idx}].field` must be a string")
  }
  let op = match obj.get("op") {
    Some(Json::String(s)) =>
      match parse_match_op_str(s) {
        Ok(o) => o
        Err(msg) => return Err("`rules[\{idx}].op`: \{msg}")
      }
    None => Contains
    _ => return Err("`rules[\{idx}].op` must be a string")
  }
  let pattern = match obj.get("pattern") {
    Some(Json::String(s)) if s.length() > 0 => s
    _ => return Err("`rules[\{idx}].pattern` must be a non-empty string")
  }
  let case_insensitive = match obj.get("case_insensitive") {
    Some(Json::True) => true
    Some(Json::False) => false
    None => true
    _ => return Err("`rules[\{idx}].case_insensitive` must be a boolean")
  }
  let priority = match obj.get("priority") {
    Some(v) =>
      match parse_json_int_strict(v, "rules[\{idx}].priority") {
        Ok(p) => p
        Err(msg) => return Err(msg)
      }
    None => 100
  }
  let exclude_case_id : String? = match obj.get("exclude_case_id") {
    Some(Json::String(s)) if s.length() > 0 => Some(s)
    Some(Json::Null) | None => None
    _ =>
      return Err(
        "`rules[\{idx}].exclude_case_id` must be a non-empty string or null",
      )
  }
  Ok({
    name,
    category,
    field,
    op,
    pattern,
    case_insensitive,
    priority,
    exclude_case_id,
  })
}

///|
/// Parses a declarative JSON ruleset configuration into a `RuleSet`.
///
/// Supported top-level fields:
/// - `extends_default` (bool, default `true`): start from `RuleSet::default()` or `RuleSet::empty()`.
/// - `detect_peer_overfit` (bool, optional): override peer-baseline overfit detection.
/// - `fixture_hints` (array of non-empty strings, optional): appended to the base hints.
/// - `path_failure_hints` (array of non-empty strings, optional): appended to the base hints.
/// - `rules` (array of rule objects, optional): appended to the base rules.
pub fn parse_ruleset_json(input : String) -> Result[RuleSet, String] {
  let parsed : Result[Json, String] = Ok(@json.parse(input)) catch {
    err => Err(err.to_string())
  }
  let root = match parsed {
    Ok(Json::Object(obj)) => obj
    Ok(_) => return Err("rules config root must be a JSON object")
    Err(msg) => return Err("invalid rules JSON: \{msg}")
  }

  for k, _ in root {
    if k != "extends_default" &&
      k != "detect_peer_overfit" &&
      k != "fixture_hints" &&
      k != "path_failure_hints" &&
      k != "rules" {
      return Err("unknown rules config field `\{k}`")
    }
  }

  let extends_default = match root.get("extends_default") {
    Some(Json::True) | None => true
    Some(Json::False) => false
    _ => return Err("field `extends_default` must be a boolean")
  }
  let mut ruleset = if extends_default {
    RuleSet::default()
  } else {
    RuleSet::empty()
  }

  match root.get("detect_peer_overfit") {
    Some(Json::True) => ruleset = ruleset.with_peer_overfit(true)
    Some(Json::False) => ruleset = ruleset.with_peer_overfit(false)
    None => ()
    _ => return Err("field `detect_peer_overfit` must be a boolean")
  }

  match root.get("fixture_hints") {
    Some(v) =>
      match parse_string_array(v, "fixture_hints") {
        Ok(hints) =>
          for h in hints {
            ruleset = ruleset.with_fixture_hint(h)
          }
        Err(msg) => return Err(msg)
      }
    None => ()
  }

  match root.get("path_failure_hints") {
    Some(v) =>
      match parse_string_array(v, "path_failure_hints") {
        Ok(hints) =>
          for h in hints {
            ruleset = ruleset.with_path_failure_hint(h)
          }
        Err(msg) => return Err(msg)
      }
    None => ()
  }

  match root.get("rules") {
    Some(Json::Array(items)) =>
      for idx, item in items {
        match parse_attribution_rule_obj(item, idx) {
          Ok(rule) => ruleset = ruleset.with_rule(rule)
          Err(msg) => return Err(msg)
        }
      }
    None => ()
    _ => return Err("field `rules` must be an array of rule objects")
  }

  Ok(ruleset)
}

///|
fn parse_rate_opt(
  obj : Map[String, Json],
  key : String,
  current : Double?,
) -> Result[Double?, String] {
  match obj.get(key) {
    None => Ok(current)
    Some(Json::Null) => Ok(None)
    Some(v) =>
      match parse_json_double_strict(v, key) {
        Ok(r) if r >= 0.0 && r <= 1.0 => Ok(Some(r))
        Ok(_) => Err("field `\{key}` must be in [0.0, 1.0]")
        Err(msg) => Err(msg)
      }
  }
}

///|
fn parse_nonneg_int_opt(
  obj : Map[String, Json],
  key : String,
  current : Int32?,
) -> Result[Int32?, String] {
  match obj.get(key) {
    None => Ok(current)
    Some(Json::Null) => Ok(None)
    Some(v) =>
      match parse_json_int_strict(v, key) {
        Ok(n) if n >= 0 => Ok(Some(n))
        Ok(_) => Err("field `\{key}` must be >= 0")
        Err(msg) => Err(msg)
      }
  }
}

///|
/// Parses a declarative JSON CI gate policy into a `GatePolicy`.
///
/// Supported top-level fields:
/// - `base` (`"empty"` or `"recommended"`, default `"empty"`)
/// - `target_arm` (string or null)
/// - `min_pass_rate`, `min_task_pass_rate`, `max_runtime_error_rate` (number in [0.0, 1.0] or null)
/// - `max_regressions`, `max_overfit_tasks`, `max_parse_errors` (non-negative int or null)
/// - `max_p95_latency_sec` (non-negative number or null)
/// - `min_net_case_delta` (int or null)
pub fn parse_gate_policy_json(input : String) -> Result[GatePolicy, String] {
  let parsed : Result[Json, String] = Ok(@json.parse(input)) catch {
    err => Err(err.to_string())
  }
  let root = match parsed {
    Ok(Json::Object(obj)) => obj
    Ok(_) => return Err("gate policy config root must be a JSON object")
    Err(msg) => return Err("invalid gate policy JSON: \{msg}")
  }

  for k, _ in root {
    if k != "base" &&
      k != "target_arm" &&
      k != "min_pass_rate" &&
      k != "min_task_pass_rate" &&
      k != "max_regressions" &&
      k != "max_overfit_tasks" &&
      k != "max_runtime_error_rate" &&
      k != "max_p95_latency_sec" &&
      k != "max_parse_errors" &&
      k != "min_net_case_delta" {
      return Err("unknown gate policy field `\{k}`")
    }
  }

  let base_policy = match root.get("base") {
    None => GatePolicy::empty()
    Some(Json::String(s)) => {
      let key = ascii_lower(s.trim().to_owned())
      if key == "empty" {
        GatePolicy::empty()
      } else if key == "recommended" {
        GatePolicy::recommended()
      } else {
        return Err(
          "field `base` must be \"empty\" or \"recommended\" (got `\{s}`)",
        )
      }
    }
    _ => return Err("field `base` must be a string")
  }

  let target_arm : String? = match root.get("target_arm") {
    None => base_policy.target_arm
    Some(Json::Null) => None
    Some(Json::String(s)) if s.trim().length() > 0 => Some(s.trim().to_owned())
    _ => return Err("field `target_arm` must be a non-empty string or null")
  }

  let min_pass_rate = match
    parse_rate_opt(root, "min_pass_rate", base_policy.min_pass_rate) {
    Ok(v) => v
    Err(msg) => return Err(msg)
  }
  let min_task_pass_rate = match
    parse_rate_opt(root, "min_task_pass_rate", base_policy.min_task_pass_rate) {
    Ok(v) => v
    Err(msg) => return Err(msg)
  }
  let max_runtime_error_rate = match
    parse_rate_opt(
      root,
      "max_runtime_error_rate",
      base_policy.max_runtime_error_rate,
    ) {
    Ok(v) => v
    Err(msg) => return Err(msg)
  }
  let max_regressions = match
    parse_nonneg_int_opt(root, "max_regressions", base_policy.max_regressions) {
    Ok(v) => v
    Err(msg) => return Err(msg)
  }
  let max_overfit_tasks = match
    parse_nonneg_int_opt(
      root,
      "max_overfit_tasks",
      base_policy.max_overfit_tasks,
    ) {
    Ok(v) => v
    Err(msg) => return Err(msg)
  }
  let max_parse_errors = match
    parse_nonneg_int_opt(root, "max_parse_errors", base_policy.max_parse_errors) {
    Ok(v) => v
    Err(msg) => return Err(msg)
  }
  let max_p95_latency_sec : Double? = match root.get("max_p95_latency_sec") {
    None => base_policy.max_p95_latency_sec
    Some(Json::Null) => None
    Some(v) =>
      match parse_json_double_strict(v, "max_p95_latency_sec") {
        Ok(d) if d >= 0.0 => Some(d)
        Ok(_) => return Err("field `max_p95_latency_sec` must be >= 0.0")
        Err(msg) => return Err(msg)
      }
  }
  let min_net_case_delta : Int32? = match root.get("min_net_case_delta") {
    None => base_policy.min_net_case_delta
    Some(Json::Null) => None
    Some(v) =>
      match parse_json_int_strict(v, "min_net_case_delta") {
        Ok(n) => Some(n)
        Err(msg) => return Err(msg)
      }
  }

  Ok({
    target_arm,
    min_pass_rate,
    min_task_pass_rate,
    max_regressions,
    max_overfit_tasks,
    max_runtime_error_rate,
    max_p95_latency_sec,
    max_parse_errors,
    min_net_case_delta,
  })
}

///|
fn[T] pick_opt(override_val : T?, base_val : T?) -> T? {
  match override_val {
    Some(v) => Some(v)
    None => base_val
  }
}

///|
/// Merges `overrides` on top of `base`: any `Some(...)` field in `overrides`
/// replaces the corresponding field in `base`.
pub fn merge_gate_policy(
  base : GatePolicy,
  overrides : GatePolicy,
) -> GatePolicy {
  {
    target_arm: pick_opt(overrides.target_arm, base.target_arm),
    min_pass_rate: pick_opt(overrides.min_pass_rate, base.min_pass_rate),
    min_task_pass_rate: pick_opt(
      overrides.min_task_pass_rate,
      base.min_task_pass_rate,
    ),
    max_regressions: pick_opt(overrides.max_regressions, base.max_regressions),
    max_overfit_tasks: pick_opt(
      overrides.max_overfit_tasks,
      base.max_overfit_tasks,
    ),
    max_runtime_error_rate: pick_opt(
      overrides.max_runtime_error_rate,
      base.max_runtime_error_rate,
    ),
    max_p95_latency_sec: pick_opt(
      overrides.max_p95_latency_sec,
      base.max_p95_latency_sec,
    ),
    max_parse_errors: pick_opt(
      overrides.max_parse_errors,
      base.max_parse_errors,
    ),
    min_net_case_delta: pick_opt(
      overrides.min_net_case_delta,
      base.min_net_case_delta,
    ),
  }
}
