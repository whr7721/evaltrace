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
fn normalize_format(raw : String) -> String? {
  let key = ascii_lower(raw)
  if key == "html" || key == "htm" {
    Some("html")
  } else if key == "md" || key == "markdown" {
    Some("md")
  } else if key == "json" {
    Some("json")
  } else if key == "text" || key == "txt" {
    Some("text")
  } else if key == "csv" {
    Some("csv")
  } else if key == "comparison_csv" {
    Some("comparison_csv")
  } else if key == "samples_csv" {
    Some("samples_csv")
  } else if key == "junit" || key == "junit-xml" || key == "xml" {
    Some("junit")
  } else if key == "none" {
    Some("none")
  } else {
    None
  }
}

///|
fn is_known_request_key(k : String) -> Bool {
  k == "jsonl" ||
  k == "rules_json" ||
  k == "policy_json" ||
  k == "baseline_arm" ||
  k == "candidate_arm" ||
  k == "max_samples" ||
  k == "title" ||
  k == "suite_name" ||
  k == "format"
}

///|
fn make_error_json(stage : String, message : String) -> String {
  let root : Map[String, Json] = Map([])
  root["ok"] = Json::boolean(false)
  root["error_stage"] = Json::string(stage)
  root["error"] = Json::string(message)
  root["version"] = Json::string(@lib.version())
  Json::object(root).stringify()
}

///|
fn get_opt_trimmed_string(
  obj : Map[String, Json],
  key : String,
) -> Result[String?, String] {
  match obj.get(key) {
    None | Some(Json::Null) => Ok(None)
    Some(Json::String(s)) => {
      let t = s.trim().to_owned()
      if t.length() == 0 {
        Ok(None)
      } else {
        Ok(Some(t))
      }
    }
    _ => Err("field `\{key}` must be a string or null")
  }
}

///|
fn get_opt_raw_string(
  obj : Map[String, Json],
  key : String,
) -> Result[String?, String] {
  match obj.get(key) {
    None | Some(Json::Null) => Ok(None)
    Some(Json::String(s)) =>
      if s.trim().length() == 0 {
        Ok(None)
      } else {
        Ok(Some(s))
      }
    _ => Err("field `\{key}` must be a string or null")
  }
}

///|
fn get_opt_max_samples(obj : Map[String, Json]) -> Result[Int32, String] {
  match obj.get("max_samples") {
    None | Some(Json::Null) => Ok(8)
    Some(Json::Number(n, ..)) =>
      if n.is_nan() || n.is_inf() || n.floor() != n {
        Err("field `max_samples` must be an integer")
      } else if n < 0.0 || n > 1000.0 {
        Err("field `max_samples` must be in [0, 1000]")
      } else {
        Ok(n.to_int())
      }
    _ => Err("field `max_samples` must be an integer")
  }
}

///|
/// Returns the semantic version of `evaltrace`.
#export_name("evaltrace_version")
pub fn evaltrace_version() -> String {
  @lib.version()
}

///|
/// Returns the built-in Coding Agent 3-arm ablation JSONL dataset.
#export_name("evaltrace_sample_coding_jsonl")
pub fn evaltrace_sample_coding_jsonl() -> String {
  @lib.sample_ablation_jsonl()
}

///|
/// Pure JSON-in / JSON-out bridge for browser and Node.js ESM callers.
///
/// Request JSON fields:
/// - `jsonl` (required string)
/// - `rules_json` (optional string or null; defaults to `RuleSet::default()`)
/// - `policy_json` (optional string or null; skips gate when omitted/blank)
/// - `baseline_arm`, `candidate_arm` (optional string or null)
/// - `max_samples` (optional int in [0, 1000], default 8)
/// - `title` (optional string, default "EvalTrace Audit Report")
/// - `suite_name` (optional string, default "evaltrace")
/// - `format` (optional string: "html" | "md" | "json" | "text" | "csv" |
///             "comparison_csv" | "samples_csv" | "junit" | "none"; default "html")
#export_name("evaltrace_run_json")
pub fn evaltrace_run_json(request_json : String) -> String {
  let parsed : Result[Json, String] = Ok(@json.parse(request_json)) catch {
    err => Err(err.to_string())
  }
  let root = match parsed {
    Ok(Json::Object(obj)) => obj
    Ok(_) =>
      return make_error_json("request", "request root must be a JSON object")
    Err(msg) =>
      return make_error_json("request", "invalid request JSON: \{msg}")
  }

  for k, _ in root {
    if !is_known_request_key(k) {
      return make_error_json("request", "unknown request field `\{k}`")
    }
  }

  let jsonl = match root.get("jsonl") {
    Some(Json::String(s)) => s
    _ =>
      return make_error_json("request", "missing required string field `jsonl`")
  }

  let rules_raw = match get_opt_raw_string(root, "rules_json") {
    Ok(v) => v
    Err(msg) => return make_error_json("request", msg)
  }
  let policy_raw = match get_opt_raw_string(root, "policy_json") {
    Ok(v) => v
    Err(msg) => return make_error_json("request", msg)
  }
  let baseline_arm = match get_opt_trimmed_string(root, "baseline_arm") {
    Ok(v) => v
    Err(msg) => return make_error_json("request", msg)
  }
  let candidate_arm = match get_opt_trimmed_string(root, "candidate_arm") {
    Ok(v) => v
    Err(msg) => return make_error_json("request", msg)
  }
  match (baseline_arm, candidate_arm) {
    (Some(b), Some(c)) if b == c =>
      return make_error_json(
        "request", "baseline_arm and candidate_arm must be different arms",
      )
    _ => ()
  }

  let max_samples = match get_opt_max_samples(root) {
    Ok(v) => v
    Err(msg) => return make_error_json("request", msg)
  }
  let title = match get_opt_trimmed_string(root, "title") {
    Ok(Some(t)) => t
    Ok(None) => "EvalTrace Audit Report"
    Err(msg) => return make_error_json("request", msg)
  }
  let suite_name = match get_opt_trimmed_string(root, "suite_name") {
    Ok(Some(s)) => s
    Ok(None) => "evaltrace"
    Err(msg) => return make_error_json("request", msg)
  }
  let raw_fmt = match get_opt_trimmed_string(root, "format") {
    Ok(Some(f)) => f
    Ok(None) => "html"
    Err(msg) => return make_error_json("request", msg)
  }
  let fmt = match normalize_format(raw_fmt) {
    Some(norm) => norm
    None =>
      return make_error_json(
        "request",
        "unsupported format `\{raw_fmt}` (expected html, md, json, text, csv, comparison_csv, samples_csv, junit, or none)",
      )
  }

  let rules = match rules_raw {
    None => @lib.RuleSet::default()
    Some(text) =>
      match @lib.parse_ruleset_json(text) {
        Ok(rs) => rs
        Err(msg) => return make_error_json("rules", msg)
      }
  }

  let policy : @lib.GatePolicy? = match policy_raw {
    None => None
    Some(text) =>
      match @lib.parse_gate_policy_json(text) {
        Ok(pol) => Some(pol)
        Err(msg) => return make_error_json("policy", msg)
      }
  }

  let report = @lib.analyze_jsonl(
    jsonl,
    rules~,
    baseline_arm~,
    candidate_arm~,
    max_samples_per_arm=max_samples,
  )
  let verdict : @lib.GateVerdict? = match policy {
    Some(pol) => Some(@lib.evaluate_gate(report, pol))
    None => None
  }

  let rendered = if fmt == "html" {
    @lib.render_html(report, verdict~, title~)
  } else if fmt == "md" {
    @lib.render_markdown(report, verdict~)
  } else if fmt == "json" {
    @lib.render_json(report, verdict~)
  } else if fmt == "text" {
    @lib.render_text(report, verdict~)
  } else if fmt == "csv" {
    @lib.render_csv(report, verdict~)
  } else if fmt == "comparison_csv" {
    match report.comparison {
      Some(cmp) => @lib.render_comparison_csv(cmp)
      None => ""
    }
  } else if fmt == "samples_csv" {
    @lib.render_samples_csv(report)
  } else if fmt == "junit" {
    @lib.render_junit_xml(report, verdict~, suite_name~)
  } else {
    ""
  }

  let arm_names : Array[Json] = []
  for a in report.arms {
    arm_names.push(Json::string(a.arm))
  }

  let cat_map : Map[String, Json] = Map([])
  for item in report.overall_categories {
    cat_map[item.category.code()] = Json::number(item.count.to_double())
  }

  let summary : Map[String, Json] = Map([])
  summary["total_lines"] = Json::number(report.total_lines.to_double())
  summary["total_records"] = Json::number(report.total_records.to_double())
  summary["parse_error_count"] = Json::number(
    report.parse_error_count.to_double(),
  )
  summary["overall_cases"] = Json::number(report.overall_cases.to_double())
  summary["overall_passed"] = Json::number(report.overall_passed.to_double())
  summary["overall_failed"] = Json::number(report.overall_failed.to_double())
  summary["overall_pass_rate"] = Json::number(
    @lib.round_to(report.overall_pass_rate, 4),
  )
  summary["overall_categories"] = Json::object(cat_map)
  match verdict {
    Some(v) => {
      summary["gate_evaluated"] = Json::boolean(true)
      summary["gate_passed"] = Json::boolean(v.passed)
      summary["gate_checked_rules"] = Json::number(v.checked_rules.to_double())
      summary["gate_violations"] = Json::number(
        v.violations.length().to_double(),
      )
      summary["evaluated_arm"] = match v.evaluated_arm {
        Some(a) => Json::string(a)
        None => Json::null()
      }
    }
    None => {
      summary["gate_evaluated"] = Json::boolean(false)
      summary["gate_passed"] = Json::null()
      summary["gate_checked_rules"] = Json::number(0.0)
      summary["gate_violations"] = Json::number(0.0)
      summary["evaluated_arm"] = Json::null()
    }
  }

  let comp_pair : Json = match report.comparison {
    Some(cmp) => {
      let cm : Map[String, Json] = Map([])
      cm["baseline_arm"] = Json::string(cmp.baseline_arm)
      cm["candidate_arm"] = Json::string(cmp.candidate_arm)
      cm["shared_tasks"] = Json::number(cmp.shared_tasks.to_double())
      cm["net_case_delta"] = Json::number(cmp.net_case_delta.to_double())
      cm["mcnemar_chi2_cc"] = Json::number(
        @lib.round_to(cmp.mcnemar_chi2_cc, 4),
      )
      Json::object(cm)
    }
    None => Json::null()
  }

  let out : Map[String, Json] = Map([])
  out["ok"] = Json::boolean(true)
  out["version"] = Json::string(@lib.version())
  out["format"] = Json::string(fmt)
  out["arms"] = Json::array(arm_names)
  out["has_comparison"] = Json::boolean(report.comparison is Some(_))
  out["comparison_pair"] = comp_pair
  out["summary"] = Json::object(summary)
  out["rendered"] = Json::string(rendered)
  Json::object(out).stringify()
}
