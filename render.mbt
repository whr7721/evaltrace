///|
fn category_count_of(
  counts : Array[CategoryCount],
  cat : FailureCategory,
) -> Int32 {
  for item in counts {
    if item.category == cat {
      return item.count
    }
  }
  0
}

///|
fn format_signed_int(n : Int32) -> String {
  if n > 0 {
    "+\{n}"
  } else {
    n.to_string()
  }
}

///|
fn format_signed_pct(pct : Double) -> String {
  if pct > 0.0 {
    "+\{format_fixed(pct, 1)}%"
  } else {
    "\{format_fixed(pct, 1)}%"
  }
}

///|
fn escape_md_cell(s : String) -> String {
  let buf = StringBuilder::StringBuilder()
  for ch in s {
    let code = ch.to_int()
    if ch == '|' {
      buf.write_string("\\|")
    } else if ch == '`' {
      buf.write_char('\'')
    } else if ch == '\n' || ch == '\r' || ch == '\t' {
      buf.write_char(' ')
    } else if code < 0x20 || code == 0x7F {
      ()
    } else {
      buf.write_char(ch)
    }
  }
  buf.to_string()
}

///|
/// Renders an `AuditReport` (and optional `GateVerdict`) as a publication-ready Markdown report.
pub fn render_markdown(
  report : AuditReport,
  verdict~ : GateVerdict? = None,
) -> String {
  let buf = StringBuilder::StringBuilder()
  buf.write_string("# EvalTrace Audit Report\n\n")
  buf.write_string(
    "- **Records parsed**: \{report.total_records} (non-empty lines: \{report.total_lines}, parse errors: \{report.parse_error_count})\n",
  )
  buf.write_string(
    "- **Overall cases**: \{report.overall_passed}/\{report.overall_cases} passed (\{format_pct(report.overall_pass_rate)}), **\{report.overall_failed}** failed\n",
  )
  match verdict {
    Some(v) => {
      let badge = if v.passed { "PASS" } else { "FAIL" }
      let arm_txt = match v.evaluated_arm {
        Some(a) => " on arm `\{a}`"
        None => ""
      }
      buf.write_string(
        "- **CI Gate Verdict**: **\{badge}**\{arm_txt} (\{v.checked_rules} rules checked, \{v.violations.length()} violations)\n",
      )
    }
    None => ()
  }
  buf.write_string("\n")

  // Section 1: Per-arm leaderboard, latency & cost
  buf.write_string("## 1. Arm Summary\n\n")
  buf.write_string(
    "| Arm | Cases Passed | Pass Rate (95% Wilson CI) | Full-Pass Tasks | Avg Calls | Tokens / Cost | Avg / P50 / P95 Latency |\n",
  )
  buf.write_string("|---|---|---|---|---|---|---|\n")
  for arm in report.arms {
    let ci_lo = format_pct(arm.pass_rate_ci95.lower)
    let ci_hi = format_pct(arm.pass_rate_ci95.upper)
    let avg_l = format_fixed(arm.avg_latency_sec, 1)
    let p50_l = format_fixed(arm.p50_latency_sec, 1)
    let p95_l = format_fixed(arm.p95_latency_sec, 1)
    let cost_col = if arm.total_tokens > 0 || arm.total_cost_usd > 0.0 {
      "\{arm.total_tokens} / $\{format_fixed(arm.total_cost_usd, 4)}"
    } else {
      "—"
    }
    buf.write_string(
      "| `\{escape_md_cell(arm.arm)}` | \{arm.passed_cases}/\{arm.total_cases} | **\{format_pct(arm.pass_rate)}** [\{ci_lo}, \{ci_hi}] | \{arm.full_pass_tasks}/\{arm.total_tasks} (\{format_pct(arm.task_pass_rate)}) | \{format_fixed(arm.avg_llm_calls, 1)} | \{cost_col} | \{avg_l}s / \{p50_l}s / \{p95_l}s |\n",
    )
  }
  buf.write_string("\n")

  // Section 2: Failure attribution matrix
  buf.write_string("## 2. Deterministic Failure Attribution\n\n")
  buf.write_string(
    "| Arm | Failed | E1 Path/Input | E2 Overfit | E3 Logic/Boundary | E4 Runtime/Syntax | E5 Tool/Timeout | E6 Harness |\n",
  )
  buf.write_string("|---|---|---|---|---|---|---|---|\n")
  for arm in report.arms {
    buf.write_string(
      "| `\{escape_md_cell(arm.arm)}` | \{arm.failed_cases} | \{category_count_of(arm.category_counts, E1PathOrInput)} | \{category_count_of(arm.category_counts, E2FixtureOverfit)} | \{category_count_of(arm.category_counts, E3LogicOrBoundary)} | \{category_count_of(arm.category_counts, E4RuntimeOrSyntax)} | \{category_count_of(arm.category_counts, E5ToolOrTimeout)} | \{category_count_of(arm.category_counts, E6CheckerOrHarness)} |\n",
    )
  }
  buf.write_string("\n")

  buf.write_string("### Global Failure Share\n\n")
  buf.write_string("| Category | Description | Count | Share |\n")
  buf.write_string("|---|---|---|---|\n")
  for item in report.overall_categories {
    if item.count > 0 {
      buf.write_string(
        "| `\{item.category.code()}` | \{item.category.label()} | \{item.count} | \{format_fixed(item.share_pct, 1)}% |\n",
      )
    }
  }
  if report.overall_failed == 0 {
    buf.write_string("| — | No failures observed | 0 | 0.0% |\n")
  }
  buf.write_string("\n")

  let mut has_samples = false
  for arm in report.arms {
    if arm.samples.length() > 0 {
      has_samples = true
      break
    }
  }
  if has_samples {
    buf.write_string("### Failure Triage Samples\n\n")
    buf.write_string(
      "| Line | Arm | Task | Case | Category | Matched Rule | Excerpt |\n",
    )
    buf.write_string("|---|---|---|---|---|---|---|\n")
    for arm in report.arms {
      for s in arm.samples {
        buf.write_string(
          "| \{s.line} | `\{escape_md_cell(s.arm)}` | `\{escape_md_cell(s.task_id)}` | `\{escape_md_cell(s.case_id)}` | `\{s.category.code()}` | `\{escape_md_cell(s.matched_rule)}` | \{escape_md_cell(s.excerpt)} |\n",
        )
      }
    }
    buf.write_string("\n")
  }

  // Section 3: Pairwise ablation diff
  match report.comparison {
    Some(cmp) => {
      buf.write_string(
        "## 3. Pairwise Ablation Diff (`\{cmp.baseline_arm}` -> `\{cmp.candidate_arm}`)\n\n",
      )
      buf.write_string(
        "- **Shared tasks**: \{cmp.shared_tasks} (Improved: **\{cmp.improved_tasks}**, Regressed: **\{cmp.regressed_tasks}**, Unchanged: \{cmp.unchanged_tasks})\n",
      )
      buf.write_string(
        "- **Net case delta**: **\{format_signed_int(cmp.net_case_delta)}** (\{cmp.baseline_cases_passed} -> \{cmp.candidate_cases_passed} / \{cmp.shared_total_cases}, \{format_signed_pct(cmp.pass_rate_delta_pct)})\n",
      )
      if cmp.paired_cases > 0 {
        buf.write_string(
          "- **Paired-case McNemar contingency**: both_pass=\{cmp.both_pass}, only_baseline=\{cmp.only_baseline_pass}, only_candidate=\{cmp.only_candidate_pass}, both_fail=\{cmp.both_fail}, chi2_cc=\{format_fixed(cmp.mcnemar_chi2_cc, 2)}\n",
        )
      }
      buf.write_string("\n")
      buf.write_string(
        "| Task | Baseline | Candidate | Delta | Status |\n|---|---|---|---|---|\n",
      )
      for td in cmp.task_deltas {
        buf.write_string(
          "| `\{escape_md_cell(td.task_id)}` | \{td.baseline_pass}/\{td.total_cases} | \{td.candidate_pass}/\{td.total_cases} | \{format_signed_int(td.delta)} | \{td.status.as_str()} |\n",
        )
      }
      buf.write_string("\n")
    }
    None => ()
  }

  // Section 4: Self-repair regressions & overfit tasks
  if report.self_repair_regressions.length() > 0 ||
    report.overfit_tasks.length() > 0 {
    buf.write_string("## 4. Self-Repair Regression & Overfit Audit\n\n")
    if report.self_repair_regressions.length() > 0 {
      buf.write_string(
        "### Multi-Round Self-Repair Degradations (\{report.self_repair_regressions.length()})\n\n",
      )
      buf.write_string(
        "| Arm | Task | Degradation | Chosen Round | Rescued by Best-of-N | Final Hidden |\n|---|---|---|---|---|---|\n",
      )
      for ev in report.self_repair_regressions {
        let cr = match ev.chosen_round {
          Some(r) => "R\{r}"
          None => "—"
        }
        let rescued = if ev.rescued_by_best_of_n { "Yes" } else { "No" }
        buf.write_string(
          "| `\{escape_md_cell(ev.arm)}` | `\{escape_md_cell(ev.task_id)}` | R\{ev.from_round}(\{ev.from_pass}) -> R\{ev.to_round}(\{ev.to_pass}) | \{cr} | \{rescued} | \{ev.final_pass}/\{ev.final_total} |\n",
        )
      }
      buf.write_string("\n")
    }
    if report.overfit_tasks.length() > 0 {
      buf.write_string(
        "### Candidate Drops vs Baseline (\{report.overfit_tasks.length()})\n\n",
      )
      for ov in report.overfit_tasks {
        buf.write_string(
          "- `\{ov.task_id}`: `\{ov.baseline_arm}` \{ov.baseline_pass}/\{ov.total_cases} -> `\{ov.candidate_arm}` \{ov.candidate_pass}/\{ov.total_cases}\n",
        )
      }
      buf.write_string("\n")
    }
  }

  // Section 5: Gate Violations (if any)
  match verdict {
    Some(v) => {
      buf.write_string("## 5. CI Quality Gate Verdict\n\n")
      if v.passed {
        buf.write_string(
          "All **\{v.checked_rules}** configured gate checks passed.\n\n",
        )
      } else {
        buf.write_string(
          "| Rule | Actual | Threshold | Detail |\n|---|---|---|---|\n",
        )
        for vio in v.violations {
          buf.write_string(
            "| `\{vio.rule}` | \{escape_md_cell(vio.actual)} | \{escape_md_cell(vio.threshold)} | \{escape_md_cell(vio.message)} |\n",
          )
        }
        buf.write_string("\n")
      }
    }
    None => ()
  }

  // Section 6: Parse Diagnostics (if any)
  if report.diagnostics.length() > 0 {
    buf.write_string("## Parse Diagnostics\n\n")
    for d in report.diagnostics {
      buf.write_string("- Line \{d.line}: \{d.message} (`\{d.raw_excerpt}`)\n")
    }
    buf.write_string("\n")
  }

  buf.to_string()
}

///|
/// Renders an `AuditReport` (and optional `GateVerdict`) as a compact terminal text summary.
pub fn render_text(
  report : AuditReport,
  verdict~ : GateVerdict? = None,
) -> String {
  let buf = StringBuilder::StringBuilder()
  buf.write_string(
    "EvalTrace Summary: \{report.total_records} records, \{report.overall_passed}/\{report.overall_cases} cases passed (\{format_pct(report.overall_pass_rate)}), \{report.parse_error_count} parse errors\n",
  )
  for arm in report.arms {
    let cost_suffix = if arm.total_tokens > 0 || arm.total_cost_usd > 0.0 {
      ", tokens \{arm.total_tokens}, cost $\{format_fixed(arm.total_cost_usd, 4)}"
    } else {
      ""
    }
    buf.write_string(
      "  - \{arm.arm}: \{arm.passed_cases}/\{arm.total_cases} (\{format_pct(arm.pass_rate)}, 95%CI [\{format_pct(arm.pass_rate_ci95.lower)}, \{format_pct(arm.pass_rate_ci95.upper)}]), tasks \{arm.full_pass_tasks}/\{arm.total_tasks}, p95 \{format_fixed(arm.p95_latency_sec, 1)}s\{cost_suffix}\n",
    )
  }
  match report.comparison {
    Some(cmp) =>
      buf.write_string(
        "Diff (\{cmp.baseline_arm} -> \{cmp.candidate_arm}): delta \{format_signed_int(cmp.net_case_delta)} (\{format_signed_pct(cmp.pass_rate_delta_pct)}), improved \{cmp.improved_tasks}, regressed \{cmp.regressed_tasks}, McNemar chi2=\{format_fixed(cmp.mcnemar_chi2_cc, 2)}\n",
      )
    None => ()
  }
  if report.overall_failed > 0 {
    buf.write_string("Failure Attribution:")
    for item in report.overall_categories {
      if item.count > 0 {
        buf.write_string(
          " \{item.category.code()}=\{item.count}(\{format_fixed(item.share_pct, 1)}%)",
        )
      }
    }
    buf.write_string("\n")
  }
  let mut has_samples = false
  for arm in report.arms {
    if arm.samples.length() > 0 {
      has_samples = true
      break
    }
  }
  if has_samples {
    buf.write_string("Failure Samples:\n")
    for arm in report.arms {
      for s in arm.samples {
        buf.write_string(
          "  - L\{s.line} [\{s.arm}] \{s.task_id}/\{s.case_id} -> \{s.category.code()} (\{s.matched_rule}): \{s.excerpt}\n",
        )
      }
    }
  }
  match verdict {
    Some(v) => {
      let status = if v.passed { "PASS" } else { "FAIL" }
      buf.write_string(
        "CI Gate: \{status} (\{v.checked_rules} rules checked, \{v.violations.length()} violations)\n",
      )
      for vio in v.violations {
        buf.write_string("  [FAIL] \{vio.rule}: \{vio.message}\n")
      }
    }
    None => ()
  }
  buf.to_string()
}

///|
fn category_counts_to_json(counts : Array[CategoryCount]) -> Json {
  let m : Map[String, Json] = Map([])
  for item in counts {
    m[item.category.code()] = Json::number(item.count.to_double())
  }
  Json::object(m)
}

///|
fn arm_summary_to_json(arm : ArmSummary) -> Json {
  let ci : Map[String, Json] = Map([])
  ci["lower"] = Json::number(round_to(arm.pass_rate_ci95.lower, 4))
  ci["upper"] = Json::number(round_to(arm.pass_rate_ci95.upper, 4))

  let sample_arr : Array[Json] = []
  for s in arm.samples {
    let sm : Map[String, Json] = Map([])
    sm["line"] = Json::number(s.line.to_double())
    sm["task_id"] = Json::string(s.task_id)
    sm["case_id"] = Json::string(s.case_id)
    sm["category"] = Json::string(s.category.code())
    sm["matched_rule"] = Json::string(s.matched_rule)
    sm["excerpt"] = Json::string(s.excerpt)
    sample_arr.push(Json::object(sm))
  }

  let m : Map[String, Json] = Map([])
  m["arm"] = Json::string(arm.arm)
  m["record_count"] = Json::number(arm.record_count.to_double())
  m["total_tasks"] = Json::number(arm.total_tasks.to_double())
  m["full_pass_tasks"] = Json::number(arm.full_pass_tasks.to_double())
  m["task_pass_rate"] = Json::number(round_to(arm.task_pass_rate, 4))
  m["total_cases"] = Json::number(arm.total_cases.to_double())
  m["passed_cases"] = Json::number(arm.passed_cases.to_double())
  m["failed_cases"] = Json::number(arm.failed_cases.to_double())
  m["pass_rate"] = Json::number(round_to(arm.pass_rate, 4))
  m["pass_rate_ci95"] = Json::object(ci)
  m["runtime_error_rate"] = Json::number(round_to(arm.runtime_error_rate, 4))
  m["total_llm_calls"] = Json::number(arm.total_llm_calls.to_double())
  m["avg_llm_calls"] = Json::number(round_to(arm.avg_llm_calls, 2))
  m["total_tokens"] = Json::number(arm.total_tokens.to_double())
  m["total_cost_usd"] = Json::number(round_to(arm.total_cost_usd, 4))
  m["avg_latency_sec"] = Json::number(round_to(arm.avg_latency_sec, 3))
  m["p50_latency_sec"] = Json::number(round_to(arm.p50_latency_sec, 3))
  m["p95_latency_sec"] = Json::number(round_to(arm.p95_latency_sec, 3))
  m["categories"] = category_counts_to_json(arm.category_counts)
  m["samples"] = Json::array(sample_arr)
  Json::object(m)
}

///|
fn comparison_to_json(cmp : ArmComparison) -> Json {
  let deltas : Array[Json] = []
  for td in cmp.task_deltas {
    let dm : Map[String, Json] = Map([])
    dm["task_id"] = Json::string(td.task_id)
    dm["baseline_pass"] = Json::number(td.baseline_pass.to_double())
    dm["candidate_pass"] = Json::number(td.candidate_pass.to_double())
    dm["total_cases"] = Json::number(td.total_cases.to_double())
    dm["delta"] = Json::number(td.delta.to_double())
    dm["status"] = Json::string(td.status.as_str())
    deltas.push(Json::object(dm))
  }
  let m : Map[String, Json] = Map([])
  m["baseline_arm"] = Json::string(cmp.baseline_arm)
  m["candidate_arm"] = Json::string(cmp.candidate_arm)
  m["shared_tasks"] = Json::number(cmp.shared_tasks.to_double())
  m["improved_tasks"] = Json::number(cmp.improved_tasks.to_double())
  m["regressed_tasks"] = Json::number(cmp.regressed_tasks.to_double())
  m["unchanged_tasks"] = Json::number(cmp.unchanged_tasks.to_double())
  m["net_case_delta"] = Json::number(cmp.net_case_delta.to_double())
  m["pass_rate_delta_pct"] = Json::number(round_to(cmp.pass_rate_delta_pct, 2))
  m["paired_cases"] = Json::number(cmp.paired_cases.to_double())
  m["both_pass"] = Json::number(cmp.both_pass.to_double())
  m["only_baseline_pass"] = Json::number(cmp.only_baseline_pass.to_double())
  m["only_candidate_pass"] = Json::number(cmp.only_candidate_pass.to_double())
  m["both_fail"] = Json::number(cmp.both_fail.to_double())
  m["mcnemar_chi2_cc"] = Json::number(round_to(cmp.mcnemar_chi2_cc, 4))
  m["task_deltas"] = Json::array(deltas)
  Json::object(m)
}

///|
fn verdict_to_json(v : GateVerdict) -> Json {
  let vios : Array[Json] = []
  for vio in v.violations {
    let vm : Map[String, Json] = Map([])
    vm["rule"] = Json::string(vio.rule)
    vm["actual"] = Json::string(vio.actual)
    vm["threshold"] = Json::string(vio.threshold)
    vm["message"] = Json::string(vio.message)
    vios.push(Json::object(vm))
  }
  let m : Map[String, Json] = Map([])
  m["passed"] = Json::boolean(v.passed)
  m["evaluated_arm"] = match v.evaluated_arm {
    Some(a) => Json::string(a)
    None => Json::null()
  }
  m["checked_rules"] = Json::number(v.checked_rules.to_double())
  m["violations"] = Json::array(vios)
  Json::object(m)
}

///|
/// Converts an `AuditReport` (and optional `GateVerdict`) to a structured `Json` value.
pub fn report_to_json(
  report : AuditReport,
  verdict~ : GateVerdict? = None,
) -> Json {
  let arm_arr : Array[Json] = []
  for a in report.arms {
    arm_arr.push(arm_summary_to_json(a))
  }
  let diag_arr : Array[Json] = []
  for d in report.diagnostics {
    let dm : Map[String, Json] = Map([])
    dm["line"] = Json::number(d.line.to_double())
    dm["message"] = Json::string(d.message)
    dm["raw_excerpt"] = Json::string(d.raw_excerpt)
    diag_arr.push(Json::object(dm))
  }
  let reg_arr : Array[Json] = []
  for ev in report.self_repair_regressions {
    let em : Map[String, Json] = Map([])
    em["arm"] = Json::string(ev.arm)
    em["task_id"] = Json::string(ev.task_id)
    em["from_round"] = Json::number(ev.from_round.to_double())
    em["from_pass"] = Json::number(ev.from_pass.to_double())
    em["to_round"] = Json::number(ev.to_round.to_double())
    em["to_pass"] = Json::number(ev.to_pass.to_double())
    em["chosen_round"] = match ev.chosen_round {
      Some(r) => Json::number(r.to_double())
      None => Json::null()
    }
    em["rescued_by_best_of_n"] = Json::boolean(ev.rescued_by_best_of_n)
    em["final_pass"] = Json::number(ev.final_pass.to_double())
    em["final_total"] = Json::number(ev.final_total.to_double())
    reg_arr.push(Json::object(em))
  }
  let ov_arr : Array[Json] = []
  for ov in report.overfit_tasks {
    let sr_arr : Array[Json] = []
    for rs in ov.self_rounds {
      let rm : Map[String, Json] = Map([])
      rm["round"] = Json::number(rs.round.to_double())
      rm["passed"] = Json::number(rs.passed.to_double())
      sr_arr.push(Json::object(rm))
    }
    let om : Map[String, Json] = Map([])
    om["task_id"] = Json::string(ov.task_id)
    om["baseline_arm"] = Json::string(ov.baseline_arm)
    om["candidate_arm"] = Json::string(ov.candidate_arm)
    om["baseline_pass"] = Json::number(ov.baseline_pass.to_double())
    om["candidate_pass"] = Json::number(ov.candidate_pass.to_double())
    om["total_cases"] = Json::number(ov.total_cases.to_double())
    om["self_rounds"] = Json::array(sr_arr)
    ov_arr.push(Json::object(om))
  }

  let root : Map[String, Json] = Map([])
  root["total_lines"] = Json::number(report.total_lines.to_double())
  root["total_records"] = Json::number(report.total_records.to_double())
  root["parse_error_count"] = Json::number(report.parse_error_count.to_double())
  root["overall_cases"] = Json::number(report.overall_cases.to_double())
  root["overall_passed"] = Json::number(report.overall_passed.to_double())
  root["overall_failed"] = Json::number(report.overall_failed.to_double())
  root["overall_pass_rate"] = Json::number(
    round_to(report.overall_pass_rate, 4),
  )
  root["overall_categories"] = category_counts_to_json(
    report.overall_categories,
  )
  root["arms"] = Json::array(arm_arr)
  root["comparison"] = match report.comparison {
    Some(cmp) => comparison_to_json(cmp)
    None => Json::null()
  }
  root["self_repair_regressions"] = Json::array(reg_arr)
  root["overfit_tasks"] = Json::array(ov_arr)
  root["diagnostics"] = Json::array(diag_arr)
  match verdict {
    Some(v) => root["gate"] = verdict_to_json(v)
    None => ()
  }
  Json::object(root)
}

///|
/// Renders an `AuditReport` (and optional `GateVerdict`) as pretty-printed JSON.
pub fn render_json(
  report : AuditReport,
  verdict~ : GateVerdict? = None,
) -> String {
  report_to_json(report, verdict~).stringify(indent=2)
}
