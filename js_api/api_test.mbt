///|
fn parse_obj(raw : String) -> Map[String, Json] {
  let parsed : Result[Json, String] = Ok(@json.parse(raw)) catch {
    err => Err(err.to_string())
  }
  match parsed {
    Ok(Json::Object(obj)) => obj
    _ => abort("expected JSON object response")
  }
}

///|
fn req_json(fields : Map[String, Json]) -> String {
  Json::object(fields).stringify()
}

///|
test "js_api version and built-in sample match core library" {
  assert_eq(@js_api.evaltrace_version(), @lib.version())
  assert_eq(
    @js_api.evaltrace_sample_coding_jsonl(),
    @lib.sample_ablation_jsonl(),
  )
}

///|
test "js_api default run and all output formats succeed" {
  let sample = @js_api.evaltrace_sample_coding_jsonl()
  let formats = [
    "html", "md", "json", "text", "csv", "comparison_csv", "samples_csv", "junit",
    "none",
  ]
  for fmt in formats {
    let m : Map[String, Json] = Map([])
    m["jsonl"] = Json::string(sample)
    m["format"] = Json::string(fmt)
    let resp = parse_obj(@js_api.evaltrace_run_json(req_json(m)))
    assert_eq(resp.get("ok"), Some(Json::boolean(true)))
    assert_eq(resp.get("has_comparison"), Some(Json::boolean(true)))
    guard resp.get("rendered") is Some(Json::String(rendered)) else {
      abort("missing rendered string")
    }
    if fmt == "html" {
      assert_true(rendered.has_prefix("<!DOCTYPE html>\n"))
      assert_true(rendered.contains("<svg "))
    } else if fmt == "md" {
      assert_true(rendered.contains("# EvalTrace Audit Report"))
    } else if fmt == "json" {
      assert_true(@json.valid(rendered))
    } else if fmt == "text" {
      assert_true(rendered.contains("EvalTrace Summary:"))
    } else if fmt == "csv" {
      assert_true(rendered.has_prefix("arm,record_count,"))
    } else if fmt == "comparison_csv" {
      assert_true(rendered.has_prefix("baseline_arm,candidate_arm,"))
    } else if fmt == "samples_csv" {
      assert_true(rendered.has_prefix("line,arm,task_id,"))
    } else if fmt == "junit" {
      assert_true(rendered.contains("<testsuites "))
    } else if fmt == "none" {
      assert_eq(rendered, "")
    }
  }
}

///|
test "js_api enforces CI gate PASS/FAIL and domain rules toggle" {
  let sample = @js_api.evaltrace_sample_coding_jsonl()
  // PASS policy
  let pass_req : Map[String, Json] = Map([])
  pass_req["jsonl"] = Json::string(sample)
  pass_req["policy_json"] = Json::string(
    "{\"base\":\"recommended\",\"target_arm\":\"self_repair\"}",
  )
  pass_req["baseline_arm"] = Json::string("plan_act")
  pass_req["candidate_arm"] = Json::string("self_repair")
  let pass_resp = parse_obj(@js_api.evaltrace_run_json(req_json(pass_req)))
  assert_eq(pass_resp.get("ok"), Some(Json::boolean(true)))
  guard pass_resp.get("summary") is Some(Json::Object(ps)) else {
    abort("expected summary")
  }
  assert_eq(ps.get("gate_evaluated"), Some(Json::boolean(true)))
  assert_eq(ps.get("gate_passed"), Some(Json::boolean(true)))
  guard pass_resp.get("rendered") is Some(Json::String(pass_html)) else {
    abort("expected html")
  }
  assert_true(pass_html.contains("CI GATE PASS"))

  // FAIL policy
  let fail_req : Map[String, Json] = Map([])
  fail_req["jsonl"] = Json::string(sample)
  fail_req["policy_json"] = Json::string(
    "{\"target_arm\":\"self_repair\",\"min_pass_rate\":0.99,\"max_regressions\":0}",
  )
  let fail_resp = parse_obj(@js_api.evaltrace_run_json(req_json(fail_req)))
  guard fail_resp.get("summary") is Some(Json::Object(fs)) else {
    abort("expected summary")
  }
  assert_eq(fs.get("gate_passed"), Some(Json::boolean(false)))
  guard fail_resp.get("rendered") is Some(Json::String(fail_html)) else {
    abort("expected html")
  }
  assert_true(fail_html.contains("CI GATE FAIL"))

  // Domain rules toggle: E4 drops to 0 when domain rules applied
  let ev_trace = "{\"task_id\":\"storm_1\",\"arm\":\"a\",\"pass\":false,\"error\":\"urgent_p95_exceeded\"}"
  let off_req : Map[String, Json] = Map([])
  off_req["jsonl"] = Json::string(ev_trace)
  off_req["format"] = Json::string("none")
  let off_resp = parse_obj(@js_api.evaltrace_run_json(req_json(off_req)))
  guard off_resp.get("summary") is Some(Json::Object(off_sum)) else {
    abort("expected summary")
  }
  guard off_sum.get("overall_categories") is Some(Json::Object(off_cats)) else {
    abort("expected categories")
  }
  assert_eq(off_cats.get("E4_RUNTIME_OR_SYNTAX"), Some(Json::number(1.0)))

  let on_req : Map[String, Json] = Map([])
  on_req["jsonl"] = Json::string(ev_trace)
  on_req["rules_json"] = Json::string(
    "{\"extends_default\":true,\"rules\":[{\"name\":\"urgent_sla\",\"category\":\"E5_TOOL_OR_TIMEOUT\",\"field\":\"error\",\"op\":\"contains\",\"pattern\":\"urgent_p95_exceeded\",\"priority\":15}]}",
  )
  on_req["format"] = Json::string("none")
  let on_resp = parse_obj(@js_api.evaltrace_run_json(req_json(on_req)))
  guard on_resp.get("summary") is Some(Json::Object(on_sum)) else {
    abort("expected summary")
  }
  guard on_sum.get("overall_categories") is Some(Json::Object(on_cats)) else {
    abort("expected categories")
  }
  assert_eq(on_cats.get("E4_RUNTIME_OR_SYNTAX"), Some(Json::number(0.0)))
  assert_eq(on_cats.get("E5_TOOL_OR_TIMEOUT"), Some(Json::number(1.0)))
}

///|
test "js_api isolates request, rules, and policy error stages and handles empty/single-arm/XSS" {
  // Invalid JSON -> request stage
  let bad_json = parse_obj(@js_api.evaltrace_run_json("{not json"))
  assert_eq(bad_json.get("ok"), Some(Json::boolean(false)))
  assert_eq(bad_json.get("error_stage"), Some(Json::string("request")))

  // Unknown top-level field -> request stage
  let unknown_req : Map[String, Json] = Map([])
  unknown_req["jsonl"] = Json::string("")
  unknown_req["rules"] = Json::string("{}")
  let unknown_resp = parse_obj(
    @js_api.evaltrace_run_json(req_json(unknown_req)),
  )
  assert_eq(unknown_resp.get("ok"), Some(Json::boolean(false)))
  assert_eq(unknown_resp.get("error_stage"), Some(Json::string("request")))

  // Non-string jsonl -> request stage
  let non_str_req : Map[String, Json] = Map([])
  non_str_req["jsonl"] = Json::number(123.0)
  let non_str_resp = parse_obj(
    @js_api.evaltrace_run_json(req_json(non_str_req)),
  )
  assert_eq(non_str_resp.get("error_stage"), Some(Json::string("request")))

  // Invalid format checked BEFORE rules_json -> request stage (not rules!)
  let bad_fmt_req : Map[String, Json] = Map([])
  bad_fmt_req["jsonl"] = Json::string("")
  bad_fmt_req["format"] = Json::string("pdf")
  bad_fmt_req["rules_json"] = Json::string("{bad")
  let bad_fmt_resp = parse_obj(
    @js_api.evaltrace_run_json(req_json(bad_fmt_req)),
  )
  assert_eq(bad_fmt_resp.get("error_stage"), Some(Json::string("request")))

  // Invalid max_samples (negative, float, > 1000) -> request stage
  for bad_ms in [-1.0, 1.5, 1001.0] {
    let ms_req : Map[String, Json] = Map([])
    ms_req["jsonl"] = Json::string("")
    ms_req["max_samples"] = Json::number(bad_ms)
    let ms_resp = parse_obj(@js_api.evaltrace_run_json(req_json(ms_req)))
    assert_eq(ms_resp.get("error_stage"), Some(Json::string("request")))
  }

  // Same baseline & candidate -> request stage
  let same_arm : Map[String, Json] = Map([])
  same_arm["jsonl"] = Json::string("")
  same_arm["baseline_arm"] = Json::string("a")
  same_arm["candidate_arm"] = Json::string("a")
  let same_resp = parse_obj(@js_api.evaltrace_run_json(req_json(same_arm)))
  assert_eq(same_resp.get("error_stage"), Some(Json::string("request")))

  // Invalid rules JSON -> rules stage
  let bad_rules : Map[String, Json] = Map([])
  bad_rules["jsonl"] = Json::string("")
  bad_rules["rules_json"] = Json::string("{\"unknown_key\":true}")
  let rules_resp = parse_obj(@js_api.evaltrace_run_json(req_json(bad_rules)))
  assert_eq(rules_resp.get("error_stage"), Some(Json::string("rules")))

  // Invalid policy JSON -> policy stage
  let bad_pol : Map[String, Json] = Map([])
  bad_pol["jsonl"] = Json::string("")
  bad_pol["policy_json"] = Json::string("{\"min_pass_rate\":1.5}")
  let pol_resp = parse_obj(@js_api.evaltrace_run_json(req_json(bad_pol)))
  assert_eq(pol_resp.get("error_stage"), Some(Json::string("policy")))

  // Empty dataset + single-arm comparison_csv + XSS payload
  let solo_xss : Map[String, Json] = Map([])
  solo_xss["jsonl"] = Json::string(
    "{\"task_id\":\"<script>alert(1)</script>\",\"arm\":\"solo\",\"pass\":false,\"error\":\"\\u001b[31mboom\\u0000\"}",
  )
  solo_xss["format"] = Json::string("comparison_csv")
  let cmp_resp = parse_obj(@js_api.evaltrace_run_json(req_json(solo_xss)))
  assert_eq(cmp_resp.get("ok"), Some(Json::boolean(true)))
  assert_eq(cmp_resp.get("has_comparison"), Some(Json::boolean(false)))
  assert_eq(cmp_resp.get("rendered"), Some(Json::string("")))

  solo_xss["format"] = Json::string("html")
  let html_resp = parse_obj(@js_api.evaltrace_run_json(req_json(solo_xss)))
  guard html_resp.get("rendered") is Some(Json::String(rendered_html)) else {
    abort("expected html")
  }
  assert_false(rendered_html.contains("<script>alert(1)</script>"))
  assert_false(rendered_html.contains("\u{001b}"))
  assert_false(rendered_html.contains("\u{0000}"))
  assert_false(rendered_html.contains("innerHTML"))
}
