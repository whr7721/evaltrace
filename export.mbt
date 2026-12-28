///|
fn escape_csv_cell(s : String) -> String {
  let mut needs_quote = false
  for ch in s {
    if ch == ',' || ch == '"' || ch == '\n' || ch == '\r' {
      needs_quote = true
      break
    }
  }
  if !needs_quote {
    return s
  }
  let buf = StringBuilder::StringBuilder()
  buf.write_char('"')
  for ch in s {
    if ch == '"' {
      buf.write_string("\"\"")
    } else {
      buf.write_char(ch)
    }
  }
  buf.write_char('"')
  buf.to_string()
}

///|
fn write_csv_row(buf : StringBuilder, cells : Array[String]) -> Unit {
  for i, cell in cells {
    if i > 0 {
      buf.write_char(',')
    }
    buf.write_string(escape_csv_cell(cell))
  }
  buf.write_char('\n')
}

///|
fn escape_xml(s : String) -> String {
  let buf = StringBuilder::StringBuilder()
  for ch in s {
    let code = ch.to_int()
    if code == 38 {
      buf.write_string("&amp;")
    } else if code == 60 {
      buf.write_string("&lt;")
    } else if code == 62 {
      buf.write_string("&gt;")
    } else if code == 34 {
      buf.write_string("&quot;")
    } else if code == 39 {
      buf.write_string("&apos;")
    } else if (code < 0x20 && code != 0x09 && code != 0x0A && code != 0x0D) ||
      code == 0x7F ||
      code == 0xFFFE ||
      code == 0xFFFF {
      // Strip illegal XML 1.0 control/non-character scalar values (e.g., NUL, ANSI ESC)
      ()
    } else {
      buf.write_char(ch)
    }
  }
  buf.to_string()
}

///|
/// Renders arm-level summary metrics and failure category counts as RFC 4180 CSV.
///
/// Columns:
/// `arm,record_count,total_tasks,full_pass_tasks,task_pass_rate,total_cases,passed_cases,failed_cases,pass_rate,ci95_lower,ci95_upper,runtime_error_rate,total_llm_calls,avg_llm_calls,total_tokens,total_cost_usd,avg_latency_sec,p50_latency_sec,p95_latency_sec,e1_path_or_input,e2_fixture_overfit,e3_logic_or_boundary,e4_runtime_or_syntax,e5_tool_or_timeout,e6_checker_or_harness,gate_status`
pub fn render_csv(
  report : AuditReport,
  verdict~ : GateVerdict? = None,
) -> String {
  let buf = StringBuilder::StringBuilder()
  write_csv_row(buf, [
    "arm", "record_count", "total_tasks", "full_pass_tasks", "task_pass_rate", "total_cases",
    "passed_cases", "failed_cases", "pass_rate", "ci95_lower", "ci95_upper", "runtime_error_rate",
    "total_llm_calls", "avg_llm_calls", "total_tokens", "total_cost_usd", "avg_latency_sec",
    "p50_latency_sec", "p95_latency_sec", "e1_path_or_input", "e2_fixture_overfit",
    "e3_logic_or_boundary", "e4_runtime_or_syntax", "e5_tool_or_timeout", "e6_checker_or_harness",
    "gate_status",
  ])
  for arm in report.arms {
    let gate_status = match verdict {
      Some(v) =>
        match v.evaluated_arm {
          Some(eval_arm) if eval_arm == arm.arm =>
            if v.passed {
              "PASS"
            } else {
              "FAIL"
            }
          _ => ""
        }
      None => ""
    }
    write_csv_row(buf, [
      arm.arm,
      arm.record_count.to_string(),
      arm.total_tasks.to_string(),
      arm.full_pass_tasks.to_string(),
      format_fixed(arm.task_pass_rate, 4),
      arm.total_cases.to_string(),
      arm.passed_cases.to_string(),
      arm.failed_cases.to_string(),
      format_fixed(arm.pass_rate, 4),
      format_fixed(arm.pass_rate_ci95.lower, 4),
      format_fixed(arm.pass_rate_ci95.upper, 4),
      format_fixed(arm.runtime_error_rate, 4),
      arm.total_llm_calls.to_string(),
      format_fixed(arm.avg_llm_calls, 2),
      arm.total_tokens.to_string(),
      format_fixed(arm.total_cost_usd, 4),
      format_fixed(arm.avg_latency_sec, 3),
      format_fixed(arm.p50_latency_sec, 3),
      format_fixed(arm.p95_latency_sec, 3),
      category_count_of(arm.category_counts, E1PathOrInput).to_string(),
      category_count_of(arm.category_counts, E2FixtureOverfit).to_string(),
      category_count_of(arm.category_counts, E3LogicOrBoundary).to_string(),
      category_count_of(arm.category_counts, E4RuntimeOrSyntax).to_string(),
      category_count_of(arm.category_counts, E5ToolOrTimeout).to_string(),
      category_count_of(arm.category_counts, E6CheckerOrHarness).to_string(),
      gate_status,
    ])
  }
  buf.to_string()
}

///|
/// Renders pairwise task-level ablation deltas as RFC 4180 CSV.
///
/// Columns:
/// `baseline_arm,candidate_arm,task_id,baseline_pass,candidate_pass,total_cases,delta,status`
pub fn render_comparison_csv(comparison : ArmComparison) -> String {
  let buf = StringBuilder::StringBuilder()
  write_csv_row(buf, [
    "baseline_arm", "candidate_arm", "task_id", "baseline_pass", "candidate_pass",
    "total_cases", "delta", "status",
  ])
  for td in comparison.task_deltas {
    write_csv_row(buf, [
      comparison.baseline_arm,
      comparison.candidate_arm,
      td.task_id,
      td.baseline_pass.to_string(),
      td.candidate_pass.to_string(),
      td.total_cases.to_string(),
      td.delta.to_string(),
      td.status.as_str(),
    ])
  }
  buf.to_string()
}

///|
/// Renders captured failure triage samples across all arms as RFC 4180 CSV.
///
/// Columns:
/// `line,arm,task_id,case_id,category,matched_rule,excerpt`
pub fn render_samples_csv(report : AuditReport) -> String {
  let buf = StringBuilder::StringBuilder()
  write_csv_row(buf, [
    "line", "arm", "task_id", "case_id", "category", "matched_rule", "excerpt",
  ])
  for arm in report.arms {
    for s in arm.samples {
      write_csv_row(buf, [
        s.line.to_string(),
        s.arm,
        s.task_id,
        s.case_id,
        s.category.code(),
        s.matched_rule,
        s.excerpt,
      ])
    }
  }
  buf.to_string()
}

///|
fn write_xml_property(
  buf : StringBuilder,
  name : String,
  value : String,
) -> Unit {
  buf.write_string(
    "      <property name=\"\{escape_xml(name)}\" value=\"\{escape_xml(value)}\"/>\n",
  )
}

///|
/// Renders an `AuditReport` (and optional `GateVerdict`) as XML 1.0 compliant JUnit XML
/// for GitHub Actions, GitLab CI, and Jenkins test reporters.
///
/// Guarantees exact correspondence between `tests`/`failures`/`errors` attributes and the
/// emitted `<testcase>`, `<failure>`, and `<error>` child elements:
/// - Per-arm suite (`<suite_name>.arm.<arm>`): failed samples (+ explicit truncation notice
///   if `failed_cases > samples.length()`) and passed/summary case, with arm metrics in `<properties>`.
/// - Parse diagnostics suite (`<suite_name>.parse`) when `parse_error_count > 0`.
/// - CI gate suite (`<suite_name>.gate`) when `verdict` is `Some(...)`.
pub fn render_junit_xml(
  report : AuditReport,
  verdict~ : GateVerdict? = None,
  suite_name~ : String = "evaltrace",
) -> String {
  let effective_suite = if suite_name.trim().length() > 0 {
    suite_name.trim().to_owned()
  } else {
    "evaltrace"
  }
  let suites_buf = StringBuilder::StringBuilder()
  let mut total_tests = 0
  let mut total_failures = 0
  let mut total_errors = 0
  let mut total_time = 0.0

  // 1. Per-arm testsuites
  for arm in report.arms {
    let mut suite_tests = 0
    let mut suite_failures = 0
    let arm_suite_name = "\{effective_suite}.arm.\{arm.arm}"
    let raw_arm_time = arm.avg_latency_sec * arm.record_count.to_double()
    let arm_time = if is_finite_double(raw_arm_time) && raw_arm_time > 0.0 {
      raw_arm_time
    } else {
      0.0
    }
    total_time = total_time + arm_time

    let cases_buf = StringBuilder::StringBuilder()
    let seen_case_keys : Map[String, Int32] = Map([])
    for s in arm.samples {
      suite_tests = suite_tests + 1
      suite_failures = suite_failures + 1
      let classname = "\{effective_suite}.\{arm.arm}.\{s.task_id}"
      let dedup_key = "\{classname}\u{0000}\{s.case_id}"
      let prev_cnt = seen_case_keys.get(dedup_key).unwrap_or(0)
      seen_case_keys[dedup_key] = prev_cnt + 1
      let case_name = if prev_cnt == 0 {
        s.case_id
      } else {
        "\{s.case_id}#L\{s.line}"
      }
      cases_buf.write_string(
        "    <testcase classname=\"\{escape_xml(classname)}\" name=\"\{escape_xml(case_name)}\">\n",
      )
      cases_buf.write_string(
        "      <failure type=\"\{escape_xml(s.category.code())}\" message=\"\{escape_xml(s.matched_rule)}\">Line \{s.line}: \{escape_xml(s.excerpt)}</failure>\n",
      )
      cases_buf.write_string("    </testcase>\n")
    }

    let remaining_failures = arm.failed_cases - arm.samples.length()
    if remaining_failures > 0 {
      suite_tests = suite_tests + 1
      suite_failures = suite_failures + 1
      let msg = "\{remaining_failures} additional failure(s) omitted by max_samples_per_arm"
      cases_buf.write_string(
        "    <testcase classname=\"\{escape_xml(arm_suite_name)}\" name=\"truncated_failures_summary\">\n",
      )
      cases_buf.write_string(
        "      <failure type=\"TRUNCATED_FAILURES\" message=\"\{escape_xml(msg)}\">arm=\{escape_xml(arm.arm)}, total_failed=\{arm.failed_cases}, shown_samples=\{arm.samples.length()}</failure>\n",
      )
      cases_buf.write_string("    </testcase>\n")
    }

    if arm.passed_cases > 0 || suite_tests == 0 {
      suite_tests = suite_tests + 1
      let summary_name = if arm.passed_cases > 0 {
        "passed_cases_summary"
      } else {
        "arm_summary"
      }
      cases_buf.write_string(
        "    <testcase classname=\"\{escape_xml(arm_suite_name)}\" name=\"\{summary_name}\" time=\"\{format_fixed(arm.avg_latency_sec, 3)}\"/>\n",
      )
    }

    total_tests = total_tests + suite_tests
    total_failures = total_failures + suite_failures

    suites_buf.write_string(
      "  <testsuite name=\"\{escape_xml(arm_suite_name)}\" tests=\"\{suite_tests}\" failures=\"\{suite_failures}\" errors=\"0\" time=\"\{format_fixed(arm_time, 3)}\">\n",
    )
    suites_buf.write_string("    <properties>\n")
    write_xml_property(suites_buf, "arm", arm.arm)
    write_xml_property(suites_buf, "pass_rate", format_fixed(arm.pass_rate, 4))
    write_xml_property(
      suites_buf,
      "ci95_lower",
      format_fixed(arm.pass_rate_ci95.lower, 4),
    )
    write_xml_property(
      suites_buf,
      "ci95_upper",
      format_fixed(arm.pass_rate_ci95.upper, 4),
    )
    write_xml_property(
      suites_buf,
      "full_pass_tasks",
      arm.full_pass_tasks.to_string(),
    )
    write_xml_property(suites_buf, "total_tasks", arm.total_tasks.to_string())
    write_xml_property(suites_buf, "passed_cases", arm.passed_cases.to_string())
    write_xml_property(suites_buf, "total_cases", arm.total_cases.to_string())
    write_xml_property(suites_buf, "failed_cases", arm.failed_cases.to_string())
    write_xml_property(
      suites_buf,
      "p50_latency_sec",
      format_fixed(arm.p50_latency_sec, 3),
    )
    write_xml_property(
      suites_buf,
      "p95_latency_sec",
      format_fixed(arm.p95_latency_sec, 3),
    )
    write_xml_property(suites_buf, "total_tokens", arm.total_tokens.to_string())
    write_xml_property(
      suites_buf,
      "total_cost_usd",
      format_fixed(arm.total_cost_usd, 4),
    )
    suites_buf.write_string("    </properties>\n")
    suites_buf.write_string(cases_buf.to_string())
    suites_buf.write_string("  </testsuite>\n")
  }

  // 2. Parse diagnostics suite (when malformed JSONL lines occurred)
  if report.diagnostics.length() > 0 {
    let parse_suite = "\{effective_suite}.parse"
    let parse_cnt = report.diagnostics.length()
    total_tests = total_tests + parse_cnt
    total_errors = total_errors + parse_cnt
    suites_buf.write_string(
      "  <testsuite name=\"\{escape_xml(parse_suite)}\" tests=\"\{parse_cnt}\" failures=\"0\" errors=\"\{parse_cnt}\">\n",
    )
    for d in report.diagnostics {
      suites_buf.write_string(
        "    <testcase classname=\"\{escape_xml(parse_suite)}\" name=\"line_\{d.line}\">\n",
      )
      suites_buf.write_string(
        "      <error type=\"PARSE_ERROR\" message=\"\{escape_xml(d.message)}\">Line \{d.line}: \{escape_xml(d.raw_excerpt)}</error>\n",
      )
      suites_buf.write_string("    </testcase>\n")
    }
    suites_buf.write_string("  </testsuite>\n")
  }

  // 3. CI Gate verdict suite
  match verdict {
    Some(v) => {
      let gate_suite = "\{effective_suite}.gate"
      if v.passed {
        total_tests = total_tests + 1
        suites_buf.write_string(
          "  <testsuite name=\"\{escape_xml(gate_suite)}\" tests=\"1\" failures=\"0\" errors=\"0\">\n",
        )
        suites_buf.write_string("    <properties>\n")
        write_xml_property(
          suites_buf,
          "checked_rules",
          v.checked_rules.to_string(),
        )
        match v.evaluated_arm {
          Some(a) => write_xml_property(suites_buf, "evaluated_arm", a)
          None => ()
        }
        suites_buf.write_string("    </properties>\n")
        suites_buf.write_string(
          "    <testcase classname=\"\{escape_xml(gate_suite)}\" name=\"ci_gate_verdict\"/>\n",
        )
        suites_buf.write_string("  </testsuite>\n")
      } else {
        let vio_cnt = v.violations.length()
        let effective_fails = if vio_cnt > 0 { vio_cnt } else { 1 }
        total_tests = total_tests + effective_fails
        total_failures = total_failures + effective_fails
        suites_buf.write_string(
          "  <testsuite name=\"\{escape_xml(gate_suite)}\" tests=\"\{effective_fails}\" failures=\"\{effective_fails}\" errors=\"0\">\n",
        )
        suites_buf.write_string("    <properties>\n")
        write_xml_property(
          suites_buf,
          "checked_rules",
          v.checked_rules.to_string(),
        )
        match v.evaluated_arm {
          Some(a) => write_xml_property(suites_buf, "evaluated_arm", a)
          None => ()
        }
        suites_buf.write_string("    </properties>\n")
        if vio_cnt > 0 {
          for vio in v.violations {
            suites_buf.write_string(
              "    <testcase classname=\"\{escape_xml(gate_suite)}\" name=\"\{escape_xml(vio.rule)}\">\n",
            )
            suites_buf.write_string(
              "      <failure type=\"GATE_VIOLATION\" message=\"\{escape_xml(vio.message)}\">actual=\{escape_xml(vio.actual)}, threshold=\{escape_xml(vio.threshold)}</failure>\n",
            )
            suites_buf.write_string("    </testcase>\n")
          }
        } else {
          suites_buf.write_string(
            "    <testcase classname=\"\{escape_xml(gate_suite)}\" name=\"ci_gate_verdict\">\n",
          )
          suites_buf.write_string(
            "      <failure type=\"GATE_VIOLATION\" message=\"CI gate failed\">passed=false</failure>\n",
          )
          suites_buf.write_string("    </testcase>\n")
        }
        suites_buf.write_string("  </testsuite>\n")
      }
    }
    None => ()
  }

  let out = StringBuilder::StringBuilder()
  out.write_string("<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n")
  out.write_string(
    "<testsuites name=\"\{escape_xml(effective_suite)}\" tests=\"\{total_tests}\" failures=\"\{total_failures}\" errors=\"\{total_errors}\" time=\"\{format_fixed(total_time, 3)}\">\n",
  )
  out.write_string(suites_buf.to_string())
  out.write_string("</testsuites>\n")
  out.to_string()
}
