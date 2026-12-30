///|
fn escape_html(s : String) -> String {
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
      buf.write_string("&#39;")
    } else if (code < 0x20 && code != 0x09 && code != 0x0A && code != 0x0D) ||
      code == 0x7F ||
      code == 0x2028 ||
      code == 0x2029 ||
      code == 0xFFFE ||
      code == 0xFFFF {
      ()
    } else {
      buf.write_char(ch)
    }
  }
  buf.to_string()
}

///|
fn clamp_rate(v : Double) -> Double {
  if !is_finite_double(v) || v < 0.0 {
    0.0
  } else if v > 1.0 {
    1.0
  } else {
    v
  }
}

///|
fn char_display_width(ch : Char) -> Int32 {
  let code = ch.to_int()
  if code >= 0x1100 {
    2
  } else {
    1
  }
}

///|
fn truncate_label(s : String, max_cols : Int32) -> String {
  let budget = if max_cols < 4 { 4 } else { max_cols }
  let clean = StringBuilder::StringBuilder()
  let mut total_cols = 0
  for ch in s {
    let norm = if ch == '\n' || ch == '\r' || ch == '\t' { ' ' } else { ch }
    clean.write_char(norm)
    total_cols = total_cols + char_display_width(norm)
  }
  let normalized = clean.to_string()
  if total_cols <= budget {
    return normalized
  }
  let keep_cols = budget - 3
  let out = StringBuilder::StringBuilder()
  let mut used = 0
  for ch in normalized {
    let w = char_display_width(ch)
    if used + w > keep_cols {
      break
    }
    out.write_char(ch)
    used = used + w
  }
  out.write_string("...")
  out.to_string()
}

///|
fn slice_rule_pattern(s : String, max_chars : Int32) -> String {
  let trimmed = s.trim().to_owned()
  let base = if trimmed.has_suffix("...") && trimmed.length() > 3 {
    trimmed[:trimmed.length() - 3].to_owned()
  } else {
    trimmed
  }
  let buf = StringBuilder::StringBuilder()
  let mut count = 0
  for ch in base {
    if count >= max_chars {
      break
    }
    if ch == '\n' || ch == '\r' || ch == '\t' {
      buf.write_char(' ')
    } else {
      buf.write_char(ch)
    }
    count = count + 1
  }
  buf.to_string().trim().to_owned()
}

///|
fn category_color(cat : FailureCategory) -> String {
  match cat {
    E1PathOrInput => "#2563eb"
    E2FixtureOverfit => "#b45309"
    E3LogicOrBoundary => "#7c3aed"
    E4RuntimeOrSyntax => "#dc2626"
    E5ToolOrTimeout => "#0e7490"
    E6CheckerOrHarness => "#475569"
  }
}

///|
fn category_short_name(cat : FailureCategory) -> String {
  match cat {
    E1PathOrInput => "E1 Path/Input"
    E2FixtureOverfit => "E2 Overfit"
    E3LogicOrBoundary => "E3 Logic"
    E4RuntimeOrSyntax => "E4 Runtime"
    E5ToolOrTimeout => "E5 Tool/Timeout"
    E6CheckerOrHarness => "E6 Harness"
  }
}

///|
fn sample_to_copy_json(s : FailureSample) -> String {
  let m : Map[String, Json] = Map([])
  m["line"] = Json::number(s.line.to_double())
  m["arm"] = Json::string(s.arm)
  m["task_id"] = Json::string(s.task_id)
  m["case_id"] = Json::string(s.case_id)
  m["category"] = Json::string(s.category.code())
  m["matched_rule"] = Json::string(s.matched_rule)
  m["excerpt"] = Json::string(s.excerpt)
  Json::object(m).stringify()
}

///|
fn sample_to_rule_snippet_json(s : FailureSample) -> String {
  let excerpt_pat = slice_rule_pattern(s.excerpt, 48)
  let (field, pattern) = if excerpt_pat.length() > 0 {
    ("any", excerpt_pat)
  } else if s.case_id.trim().length() > 0 {
    ("case_id", s.case_id.trim().to_owned())
  } else {
    ("any", s.matched_rule)
  }
  let m : Map[String, Json] = Map([])
  m["name"] = Json::string("custom_\{s.case_id}")
  m["category"] = Json::string(s.category.code())
  m["field"] = Json::string(field)
  m["op"] = Json::string("contains")
  m["pattern"] = Json::string(pattern)
  m["priority"] = Json::number(18.0)
  Json::object(m).stringify(indent=2)
}

///|
fn render_svg_pass_rates(arms : Array[ArmSummary]) -> String {
  if arms.length() == 0 {
    return "<div class=\"empty-state\">No arm records available to chart.</div>\n"
  }
  let width = 840.0
  let left_pad = 190.0
  let right_pad = 256.0
  let plot_w = width - left_pad - right_pad
  let top_pad = 26.0
  let row_h = 44.0
  let bottom_pad = 30.0
  let height = top_pad + arms.length().to_double() * row_h + bottom_pad

  let buf = StringBuilder::StringBuilder()
  buf.write_string(
    "<svg class=\"chart-svg\" viewBox=\"0 0 \{format_fixed(width, 2)} \{format_fixed(height, 2)}\" role=\"img\" aria-label=\"Per-arm pass rate with 95 percent Wilson confidence intervals\">\n",
  )

  // Gridlines at 0%, 25%, 50%, 75%, 100%
  let ticks = [0, 25, 50, 75, 100]
  let axis_bottom = height - bottom_pad
  for t in ticks {
    let gx = left_pad + plot_w * t.to_double() / 100.0
    let gx_s = format_fixed(gx, 2)
    buf.write_string(
      "  <line class=\"grid-line\" x1=\"\{gx_s}\" y1=\"\{format_fixed(top_pad - 6.0, 2)}\" x2=\"\{gx_s}\" y2=\"\{format_fixed(axis_bottom, 2)}\"/>\n",
    )
    buf.write_string(
      "  <text class=\"axis-label\" x=\"\{gx_s}\" y=\"\{format_fixed(axis_bottom + 16.0, 2)}\" text-anchor=\"middle\">\{t}%</text>\n",
    )
  }

  for idx, arm in arms {
    let cy = top_pad + idx.to_double() * row_h + row_h / 2.0
    let bar_h = 18.0
    let bar_y = cy - bar_h / 2.0
    let rate = clamp_rate(arm.pass_rate)
    let ci_lo = clamp_rate(arm.pass_rate_ci95.lower)
    let raw_hi = clamp_rate(arm.pass_rate_ci95.upper)
    let ci_hi = if raw_hi < ci_lo { ci_lo } else { raw_hi }

    let bar_w = plot_w * rate
    let x_lo = left_pad + plot_w * ci_lo
    let x_hi = left_pad + plot_w * ci_hi
    let x_pt = left_pad + bar_w

    let label = escape_html(truncate_label(arm.arm, 22))
    let full_arm = escape_html(arm.arm)
    let bar_fill = if rate >= 0.8 {
      "#16a34a"
    } else if rate >= 0.5 {
      "#2563eb"
    } else {
      "#dc2626"
    }

    // Arm label with full tooltip
    buf.write_string(
      "  <text class=\"row-label\" x=\"\{format_fixed(left_pad - 12.0, 2)}\" y=\"\{format_fixed(cy + 4.0, 2)}\" text-anchor=\"end\">\{label}<title>\{full_arm}</title></text>\n",
    )
    // Background track
    buf.write_string(
      "  <rect class=\"bar-track\" x=\"\{format_fixed(left_pad, 2)}\" y=\"\{format_fixed(bar_y, 2)}\" width=\"\{format_fixed(plot_w, 2)}\" height=\"\{format_fixed(bar_h, 2)}\" rx=\"4\"/>\n",
    )
    // Pass-rate bar
    if bar_w > 0.0 {
      buf.write_string(
        "  <rect x=\"\{format_fixed(left_pad, 2)}\" y=\"\{format_fixed(bar_y, 2)}\" width=\"\{format_fixed(bar_w, 2)}\" height=\"\{format_fixed(bar_h, 2)}\" rx=\"4\" fill=\"\{bar_fill}\" opacity=\"0.85\"><title>\{full_arm}: \{format_pct(rate)} (\{arm.passed_cases}/\{arm.total_cases}), 95% Wilson CI [\{format_pct(ci_lo)}, \{format_pct(ci_hi)}]</title></rect>\n",
      )
    }
    // Wilson 95% CI whisker + end caps + center marker
    let cap_top = format_fixed(cy - 6.0, 2)
    let cap_bot = format_fixed(cy + 6.0, 2)
    let cy_s = format_fixed(cy, 2)
    let x_lo_s = format_fixed(x_lo, 2)
    let x_hi_s = format_fixed(x_hi, 2)
    buf.write_string(
      "  <line class=\"ci-whisker\" x1=\"\{x_lo_s}\" y1=\"\{cy_s}\" x2=\"\{x_hi_s}\" y2=\"\{cy_s}\"/>\n",
    )
    buf.write_string(
      "  <line class=\"ci-whisker\" x1=\"\{x_lo_s}\" y1=\"\{cap_top}\" x2=\"\{x_lo_s}\" y2=\"\{cap_bot}\"/>\n",
    )
    buf.write_string(
      "  <line class=\"ci-whisker\" x1=\"\{x_hi_s}\" y1=\"\{cap_top}\" x2=\"\{x_hi_s}\" y2=\"\{cap_bot}\"/>\n",
    )
    buf.write_string(
      "  <circle class=\"ci-dot\" cx=\"\{format_fixed(x_pt, 2)}\" cy=\"\{cy_s}\" r=\"3.5\"/>\n",
    )
    // Value readout
    let readout = "\{format_pct(rate)} [\{format_pct(ci_lo)}, \{format_pct(ci_hi)}] (\{arm.passed_cases}/\{arm.total_cases})"
    buf.write_string(
      "  <text class=\"val-label\" x=\"\{format_fixed(left_pad + plot_w + 10.0, 2)}\" y=\"\{format_fixed(cy + 4.0, 2)}\">\{readout}</text>\n",
    )
  }
  buf.write_string("</svg>\n")
  buf.to_string()
}

///|
fn render_svg_attribution(
  arms : Array[ArmSummary],
  overall_categories : Array[CategoryCount],
) -> String {
  if arms.length() == 0 {
    return "<div class=\"empty-state\">No failure attribution data available.</div>\n"
  }
  let width = 760.0
  let left_pad = 178.0
  let right_pad = 92.0
  let plot_w = width - left_pad - right_pad
  let top_pad = 16.0
  let row_h = 40.0
  let bottom_pad = 18.0
  let height = top_pad + arms.length().to_double() * row_h + bottom_pad

  let buf = StringBuilder::StringBuilder()
  // Global legend above SVG
  buf.write_string("<div class=\"legend-row\">\n")
  for item in overall_categories {
    let color = category_color(item.category)
    let code = item.category.code()
    let short_name = category_short_name(item.category)
    let pct = format_fixed(
      if is_finite_double(item.share_pct) && item.share_pct >= 0.0 {
        item.share_pct
      } else {
        0.0
      },
      1,
    )
    buf.write_string(
      "  <span class=\"legend-item\" role=\"button\" tabindex=\"0\" data-filter-cat=\"\{code}\" title=\"Click to filter failure samples by \{code}\"><span class=\"swatch\" style=\"background:\{color}\"></span>\{short_name}: <strong>\{item.count}</strong> (\{pct}%)</span>\n",
    )
  }
  buf.write_string("</div>\n")

  buf.write_string(
    "<svg class=\"chart-svg\" viewBox=\"0 0 \{format_fixed(width, 2)} \{format_fixed(height, 2)}\" role=\"img\" aria-label=\"Failure attribution 100 percent stacked distribution by arm\">\n",
  )
  for idx, arm in arms {
    let cy = top_pad + idx.to_double() * row_h + row_h / 2.0
    let bar_h = 20.0
    let bar_y = cy - bar_h / 2.0
    let label = escape_html(truncate_label(arm.arm, 22))
    let full_arm = escape_html(arm.arm)

    buf.write_string(
      "  <text class=\"row-label\" x=\"\{format_fixed(left_pad - 12.0, 2)}\" y=\"\{format_fixed(cy + 4.0, 2)}\" text-anchor=\"end\">\{label}<title>\{full_arm}</title></text>\n",
    )

    if arm.failed_cases <= 0 {
      let empty_label = if arm.total_cases > 0 {
        "0 failures (100% pass)"
      } else {
        "0 failures (no cases)"
      }
      buf.write_string(
        "  <rect class=\"zero-fail-bar\" x=\"\{format_fixed(left_pad, 2)}\" y=\"\{format_fixed(bar_y, 2)}\" width=\"\{format_fixed(plot_w, 2)}\" height=\"\{format_fixed(bar_h, 2)}\" rx=\"4\"/>\n",
      )
      buf.write_string(
        "  <text class=\"zero-fail-text\" x=\"\{format_fixed(left_pad + plot_w / 2.0, 2)}\" y=\"\{format_fixed(cy + 4.0, 2)}\" text-anchor=\"middle\">\{empty_label}</text>\n",
      )
    } else {
      // Compute sum of positive counts safely to prevent division by zero even on crafted reports
      let mut total_cat = 0
      for item in arm.category_counts {
        if item.count > 0 {
          total_cat = total_cat + item.count
        }
      }
      let denom = if total_cat > 0 { total_cat } else { arm.failed_cases }
      let mut cursor_x = left_pad
      for item in arm.category_counts {
        if item.count <= 0 {
          continue
        }
        let seg_w = plot_w * item.count.to_double() / denom.to_double()
        let pct = item.count.to_double() * 100.0 / denom.to_double()
        let color = category_color(item.category)
        buf.write_string(
          "  <rect x=\"\{format_fixed(cursor_x, 2)}\" y=\"\{format_fixed(bar_y, 2)}\" width=\"\{format_fixed(seg_w, 2)}\" height=\"\{format_fixed(bar_h, 2)}\" fill=\"\{color}\"><title>\{full_arm} — \{item.category.code()}: \{item.count} (\{format_fixed(pct, 1)}%)</title></rect>\n",
        )
        if seg_w >= 40.0 {
          buf.write_string(
            "  <text class=\"seg-label\" x=\"\{format_fixed(cursor_x + seg_w / 2.0, 2)}\" y=\"\{format_fixed(cy + 4.0, 2)}\" text-anchor=\"middle\">\{format_fixed(pct, 0)}%</text>\n",
          )
        }
        cursor_x = cursor_x + seg_w
      }
    }
    buf.write_string(
      "  <text class=\"val-label\" x=\"\{format_fixed(left_pad + plot_w + 10.0, 2)}\" y=\"\{format_fixed(cy + 4.0, 2)}\">\{arm.failed_cases} fail</text>\n",
    )
  }
  buf.write_string("</svg>\n")
  buf.to_string()
}

///|
fn render_svg_comparison(cmp : ArmComparison) -> String {
  if cmp.task_deltas.length() == 0 {
    return "<div class=\"empty-state\">No shared tasks between baseline and candidate arms.</div>\n"
  }
  // Cap SVG rows at 30, prioritizing regressed/improved tasks so large suites never blow up height.
  let max_rows = 30
  let display : Array[TaskDelta] = []
  if cmp.task_deltas.length() <= max_rows {
    for td in cmp.task_deltas {
      display.push(td)
    }
  } else {
    for td in cmp.task_deltas {
      if td.delta < 0 && display.length() < max_rows {
        display.push(td)
      }
    }
    for td in cmp.task_deltas {
      if td.delta > 0 && display.length() < max_rows {
        display.push(td)
      }
    }
    for td in cmp.task_deltas {
      if td.delta == 0 && display.length() < max_rows {
        display.push(td)
      }
    }
  }

  let mut max_abs = 1.0
  for td in display {
    let a = td.delta.to_double().abs()
    if a > max_abs {
      max_abs = a
    }
  }
  let max_abs_label = format_fixed(max_abs, 0)

  let width = 780.0
  let left_pad = 216.0
  let right_pad = 122.0
  let plot_w = width - left_pad - right_pad
  let half_w = plot_w / 2.0
  let center_x = left_pad + half_w
  let top_pad = 24.0
  let row_h = 30.0
  let bottom_pad = 26.0
  let height = top_pad + display.length().to_double() * row_h + bottom_pad

  let buf = StringBuilder::StringBuilder()
  if cmp.task_deltas.length() > max_rows {
    buf.write_string(
      "<p class=\"hint-note\">Showing top \{display.length()} of \{cmp.task_deltas.length()} shared tasks (prioritizing regressed and improved tasks). See the complete pairwise table below.</p>\n",
    )
  }
  buf.write_string(
    "<svg class=\"chart-svg\" viewBox=\"0 0 \{format_fixed(width, 2)} \{format_fixed(height, 2)}\" role=\"img\" aria-label=\"Pairwise task delta diverging bar chart\">\n",
  )

  let axis_bottom = height - bottom_pad
  let cx_s = format_fixed(center_x, 2)
  buf.write_string(
    "  <line class=\"grid-line\" x1=\"\{format_fixed(left_pad, 2)}\" y1=\"\{format_fixed(top_pad - 4.0, 2)}\" x2=\"\{format_fixed(left_pad, 2)}\" y2=\"\{format_fixed(axis_bottom, 2)}\"/>\n",
  )
  buf.write_string(
    "  <line class=\"zero-axis\" x1=\"\{cx_s}\" y1=\"\{format_fixed(top_pad - 6.0, 2)}\" x2=\"\{cx_s}\" y2=\"\{format_fixed(axis_bottom, 2)}\"/>\n",
  )
  buf.write_string(
    "  <line class=\"grid-line\" x1=\"\{format_fixed(left_pad + plot_w, 2)}\" y1=\"\{format_fixed(top_pad - 4.0, 2)}\" x2=\"\{format_fixed(left_pad + plot_w, 2)}\" y2=\"\{format_fixed(axis_bottom, 2)}\"/>\n",
  )
  buf.write_string(
    "  <text class=\"axis-label\" x=\"\{format_fixed(left_pad, 2)}\" y=\"\{format_fixed(axis_bottom + 15.0, 2)}\" text-anchor=\"middle\">-\{max_abs_label}</text>\n",
  )
  buf.write_string(
    "  <text class=\"axis-label\" x=\"\{cx_s}\" y=\"\{format_fixed(axis_bottom + 15.0, 2)}\" text-anchor=\"middle\">0</text>\n",
  )
  buf.write_string(
    "  <text class=\"axis-label\" x=\"\{format_fixed(left_pad + plot_w, 2)}\" y=\"\{format_fixed(axis_bottom + 15.0, 2)}\" text-anchor=\"middle\">+\{max_abs_label}</text>\n",
  )

  for idx, td in display {
    let cy = top_pad + idx.to_double() * row_h + row_h / 2.0
    let bar_h = 16.0
    let bar_y = cy - bar_h / 2.0
    let label = escape_html(truncate_label(td.task_id, 26))
    let full_tid = escape_html(td.task_id)

    buf.write_string(
      "  <text class=\"row-label\" x=\"\{format_fixed(left_pad - 12.0, 2)}\" y=\"\{format_fixed(cy + 4.0, 2)}\" text-anchor=\"end\">\{label}<title>\{full_tid}: \{td.baseline_pass}/\{td.total_cases} &rarr; \{td.candidate_pass}/\{td.total_cases} (\{format_signed_int(td.delta)})</title></text>\n",
    )

    if td.delta > 0 {
      let bw = half_w * td.delta.to_double() / max_abs
      buf.write_string(
        "  <rect x=\"\{cx_s}\" y=\"\{format_fixed(bar_y, 2)}\" width=\"\{format_fixed(bw, 2)}\" height=\"\{format_fixed(bar_h, 2)}\" rx=\"3\" fill=\"#16a34a\" opacity=\"0.88\"><title>\{full_tid}: \{format_signed_int(td.delta)}</title></rect>\n",
      )
    } else if td.delta < 0 {
      let bw = half_w * td.delta.to_double().abs() / max_abs
      let bx = center_x - bw
      buf.write_string(
        "  <rect x=\"\{format_fixed(bx, 2)}\" y=\"\{format_fixed(bar_y, 2)}\" width=\"\{format_fixed(bw, 2)}\" height=\"\{format_fixed(bar_h, 2)}\" rx=\"3\" fill=\"#dc2626\" opacity=\"0.88\"><title>\{full_tid}: \{format_signed_int(td.delta)}</title></rect>\n",
      )
    } else {
      buf.write_string(
        "  <circle cx=\"\{cx_s}\" cy=\"\{format_fixed(cy, 2)}\" r=\"3.5\" fill=\"#94a3b8\"><title>\{full_tid}: unchanged (0)</title></circle>\n",
      )
    }
    buf.write_string(
      "  <text class=\"val-label\" x=\"\{format_fixed(left_pad + plot_w + 10.0, 2)}\" y=\"\{format_fixed(cy + 4.0, 2)}\">\{format_signed_int(td.delta)} (\{td.baseline_pass}&rarr;\{td.candidate_pass})</text>\n",
    )
  }
  buf.write_string("</svg>\n")
  buf.to_string()
}

///|
fn render_html_body(
  report : AuditReport,
  verdict : GateVerdict?,
  effective_title : String,
) -> String {
  let buf = StringBuilder::StringBuilder()

  // Top Header + Theme Toggle
  buf.write_string("<header class=\"topbar\">\n")
  buf.write_string("  <div class=\"topbar-left\">\n")
  buf.write_string(
    "    <span class=\"brand-pill\">evaltrace v\{escape_html(version())}</span>\n",
  )
  buf.write_string("    <h1>\{escape_html(effective_title)}</h1>\n")
  buf.write_string("  </div>\n")
  buf.write_string("  <div class=\"topbar-actions no-print\">\n")
  buf.write_string(
    "    <button type=\"button\" id=\"theme-toggle\" class=\"btn\" aria-pressed=\"false\">Toggle Theme</button>\n",
  )
  buf.write_string("  </div>\n")
  buf.write_string("</header>\n\n")
  let mut sec_no = 0

  // CI Gate Banner (or neutral audit banner)
  match verdict {
    Some(v) => {
      let banner_cls = if v.passed {
        "gate-banner gate-pass"
      } else {
        "gate-banner gate-fail"
      }
      let badge = if v.passed { "CI GATE PASS" } else { "CI GATE FAIL" }
      let arm_txt = match v.evaluated_arm {
        Some(a) => " on arm <code>\{escape_html(a)}</code>"
        None => ""
      }
      buf.write_string("<section class=\"\{banner_cls}\">\n")
      buf.write_string("  <div class=\"gate-head\">\n")
      buf.write_string("    <span class=\"gate-badge\">\{badge}</span>\n")
      buf.write_string(
        "    <span class=\"gate-meta\">Evaluated\{arm_txt} &middot; \{v.checked_rules} rule(s) checked &middot; \{v.violations.length()} violation(s)</span>\n",
      )
      buf.write_string("  </div>\n")
      if !v.passed {
        if v.violations.length() > 0 {
          buf.write_string("  <div class=\"table-wrap\">\n")
          buf.write_string(
            "    <table class=\"data-table\"><thead><tr><th>Rule</th><th>Actual</th><th>Threshold</th><th>Detail</th></tr></thead><tbody>\n",
          )
          for vio in v.violations {
            buf.write_string(
              "      <tr><td><code>\{escape_html(vio.rule)}</code></td><td>\{escape_html(vio.actual)}</td><td>\{escape_html(vio.threshold)}</td><td>\{escape_html(vio.message)}</td></tr>\n",
            )
          }
          buf.write_string("    </tbody></table>\n")
          buf.write_string("  </div>\n")
        } else {
          buf.write_string(
            "  <p class=\"gate-note\">CI gate reported failure with no itemized violations.</p>\n",
          )
        }
      }
      buf.write_string("</section>\n\n")
    }
    None => ()
  }

  // KPI Summary Strip
  let overall_rate = clamp_rate(report.overall_pass_rate)
  buf.write_string("<section class=\"kpi-grid\">\n")
  buf.write_string(
    "  <div class=\"kpi-card\"><div class=\"kpi-label\">Records Parsed</div><div class=\"kpi-value\">\{report.total_records}</div><div class=\"kpi-sub\">\{report.total_lines} non-empty lines &middot; \{report.arms.length()} arm(s)</div></div>\n",
  )
  buf.write_string(
    "  <div class=\"kpi-card\"><div class=\"kpi-label\">Overall Pass Rate</div><div class=\"kpi-value\">\{format_pct(overall_rate)}</div><div class=\"kpi-sub\">\{report.overall_passed} / \{report.overall_cases} cases passed</div></div>\n",
  )
  buf.write_string(
    "  <div class=\"kpi-card\"><div class=\"kpi-label\">Failed Cases</div><div class=\"kpi-value\">\{report.overall_failed}</div><div class=\"kpi-sub\">Deterministic E1–E6 attributed</div></div>\n",
  )
  match (report.parse_error_count == 0, report.comparison) {
    (true, Some(cmp)) => {
      let delta_val_cls = if cmp.net_case_delta > 0 {
        "kpi-value text-good"
      } else if cmp.net_case_delta < 0 {
        "kpi-value text-danger"
      } else {
        "kpi-value"
      }
      let base_lbl = escape_html(truncate_label(cmp.baseline_arm, 14))
      let cand_lbl = escape_html(truncate_label(cmp.candidate_arm, 14))
      buf.write_string(
        "  <div class=\"kpi-card\"><div class=\"kpi-label\">Ablation Net Delta</div><div class=\"\{delta_val_cls}\">\{format_signed_int(cmp.net_case_delta)}</div><div class=\"kpi-sub\">\{format_signed_pct(cmp.pass_rate_delta_pct)} (\{base_lbl} &rarr; \{cand_lbl})</div></div>\n",
      )
    }
    _ => {
      let err_cls = if report.parse_error_count > 0 {
        "kpi-value text-danger"
      } else {
        "kpi-value"
      }
      buf.write_string(
        "  <div class=\"kpi-card\"><div class=\"kpi-label\">Parse Errors</div><div class=\"\{err_cls}\">\{report.parse_error_count}</div><div class=\"kpi-sub\">Malformed JSONL lines</div></div>\n",
      )
    }
  }
  buf.write_string("</section>\n\n")

  // Section 1: Arm Summary Chart + Table
  sec_no = sec_no + 1
  buf.write_string("<section class=\"card\">\n")
  buf.write_string("  <h2>\{sec_no}. Arm Pass Rate &amp; 95% Wilson CI</h2>\n")
  buf.write_string(render_svg_pass_rates(report.arms))
  if report.arms.length() > 0 {
    buf.write_string("  <div class=\"table-wrap\">\n")
    buf.write_string(
      "    <table class=\"data-table\"><thead><tr><th>Arm</th><th>Cases</th><th>Pass Rate (95% CI)</th><th>Full-Pass Tasks</th><th>Avg Calls</th><th>Tokens / Cost</th><th>Avg / P50 / P95 Latency</th></tr></thead><tbody>\n",
    )
    for arm in report.arms {
      let rate = clamp_rate(arm.pass_rate)
      let ci_lo = clamp_rate(arm.pass_rate_ci95.lower)
      let raw_hi = clamp_rate(arm.pass_rate_ci95.upper)
      let ci_hi = if raw_hi < ci_lo { ci_lo } else { raw_hi }
      let task_rate = clamp_rate(arm.task_pass_rate)
      let cost_col = if arm.total_tokens > 0 ||
        (is_finite_double(arm.total_cost_usd) && arm.total_cost_usd > 0.0) {
        "\{arm.total_tokens} / $\{format_fixed(arm.total_cost_usd, 4)}"
      } else {
        "&mdash;"
      }
      buf.write_string(
        "      <tr><td><code>\{escape_html(arm.arm)}</code></td><td>\{arm.passed_cases}/\{arm.total_cases}</td><td><strong>\{format_pct(rate)}</strong> [\{format_pct(ci_lo)}, \{format_pct(ci_hi)}]</td><td>\{arm.full_pass_tasks}/\{arm.total_tasks} (\{format_pct(task_rate)})</td><td>\{format_fixed(arm.avg_llm_calls, 1)}</td><td>\{cost_col}</td><td>\{format_fixed(arm.avg_latency_sec, 1)}s / \{format_fixed(arm.p50_latency_sec, 1)}s / \{format_fixed(arm.p95_latency_sec, 1)}s</td></tr>\n",
      )
    }
    buf.write_string("    </tbody></table>\n")
    buf.write_string("  </div>\n")
  }
  buf.write_string("</section>\n\n")

  // Section 2: Failure Attribution Stacked Chart + Matrix
  sec_no = sec_no + 1
  buf.write_string("<section class=\"card\">\n")
  buf.write_string(
    "  <h2>\{sec_no}. Deterministic Failure Attribution (E1–E6)</h2>\n",
  )
  buf.write_string(
    render_svg_attribution(report.arms, report.overall_categories),
  )
  if report.arms.length() > 0 {
    buf.write_string("  <div class=\"table-wrap\">\n")
    buf.write_string(
      "    <table class=\"data-table\"><thead><tr><th>Arm</th><th>Failed</th><th>E1 Path/Input</th><th>E2 Overfit</th><th>E3 Logic</th><th>E4 Runtime</th><th>E5 Tool/Timeout</th><th>E6 Harness</th></tr></thead><tbody>\n",
    )
    for arm in report.arms {
      buf.write_string(
        "      <tr><td><code>\{escape_html(arm.arm)}</code></td><td>\{arm.failed_cases}</td><td>\{category_count_of(arm.category_counts, E1PathOrInput)}</td><td>\{category_count_of(arm.category_counts, E2FixtureOverfit)}</td><td>\{category_count_of(arm.category_counts, E3LogicOrBoundary)}</td><td>\{category_count_of(arm.category_counts, E4RuntimeOrSyntax)}</td><td>\{category_count_of(arm.category_counts, E5ToolOrTimeout)}</td><td>\{category_count_of(arm.category_counts, E6CheckerOrHarness)}</td></tr>\n",
      )
    }
    buf.write_string("    </tbody></table>\n")
    buf.write_string("  </div>\n")
  }
  buf.write_string("</section>\n\n")

  // Section: Pairwise Ablation Comparison (conditional)
  match report.comparison {
    Some(cmp) => {
      sec_no = sec_no + 1
      buf.write_string("<section class=\"card\">\n")
      buf.write_string(
        "  <h2>\{sec_no}. Pairwise Ablation Diff (<code>\{escape_html(cmp.baseline_arm)}</code> &rarr; <code>\{escape_html(cmp.candidate_arm)}</code>)</h2>\n",
      )
      let delta_cls = if cmp.net_case_delta > 0 {
        "pill pill-good"
      } else if cmp.net_case_delta < 0 {
        "pill pill-bad"
      } else {
        "pill"
      }
      let chi2_val = if is_finite_double(cmp.mcnemar_chi2_cc) &&
        cmp.mcnemar_chi2_cc >= 0.0 {
        cmp.mcnemar_chi2_cc
      } else {
        0.0
      }
      let chi2_hint = if chi2_val >= 6.63 {
        " (p &lt; 0.01)"
      } else if chi2_val >= 3.84 {
        " (p &lt; 0.05)"
      } else {
        " (ns)"
      }
      buf.write_string("  <div class=\"stat-pills\">\n")
      buf.write_string(
        "    <span class=\"\{delta_cls}\">Net Delta: \{format_signed_int(cmp.net_case_delta)} (\{format_signed_pct(cmp.pass_rate_delta_pct)})</span>\n",
      )
      buf.write_string(
        "    <span class=\"pill pill-good\">Improved: \{cmp.improved_tasks}</span>\n",
      )
      buf.write_string(
        "    <span class=\"pill pill-bad\">Regressed: \{cmp.regressed_tasks}</span>\n",
      )
      buf.write_string(
        "    <span class=\"pill\">Unchanged: \{cmp.unchanged_tasks}</span>\n",
      )
      if cmp.paired_cases > 0 {
        buf.write_string(
          "    <span class=\"pill\">McNemar &chi;&sup2;<sub>cc</sub> = \{format_fixed(chi2_val, 2)}\{chi2_hint} (cand-only \{cmp.only_candidate_pass} vs base-only \{cmp.only_baseline_pass})</span>\n",
        )
      }
      buf.write_string("  </div>\n")
      buf.write_string(render_svg_comparison(cmp))
      if cmp.task_deltas.length() > 0 {
        buf.write_string("  <div class=\"table-wrap\">\n")
        buf.write_string(
          "    <table class=\"data-table\"><thead><tr><th>Task</th><th>Baseline</th><th>Candidate</th><th>Delta</th><th>Status</th></tr></thead><tbody>\n",
        )
        for td in cmp.task_deltas {
          let st_cls = match td.status {
            Improved => "pill pill-good"
            Regressed => "pill pill-bad"
            Unchanged => "pill"
          }
          buf.write_string(
            "      <tr><td><code>\{escape_html(td.task_id)}</code></td><td>\{td.baseline_pass}/\{td.total_cases}</td><td>\{td.candidate_pass}/\{td.total_cases}</td><td>\{format_signed_int(td.delta)}</td><td><span class=\"\{st_cls}\">\{td.status.as_str()}</span></td></tr>\n",
          )
        }
        buf.write_string("    </tbody></table>\n")
        buf.write_string("  </div>\n")
      }
      buf.write_string("</section>\n\n")
    }
    None => ()
  }

  // Section: Self-Repair Regression & Overfit Audit (conditional)
  if report.self_repair_regressions.length() > 0 ||
    report.overfit_tasks.length() > 0 {
    sec_no = sec_no + 1
    buf.write_string("<section class=\"card\">\n")
    buf.write_string(
      "  <h2>\{sec_no}. Self-Repair Regression &amp; Overfit Audit</h2>\n",
    )
    if report.self_repair_regressions.length() > 0 {
      buf.write_string(
        "  <h3>Multi-Round Self-Repair Degradations (\{report.self_repair_regressions.length()})</h3>\n",
      )
      buf.write_string("  <div class=\"table-wrap\">\n")
      buf.write_string(
        "    <table class=\"data-table\"><thead><tr><th>Arm</th><th>Task</th><th>Degradation</th><th>Chosen Round</th><th>Best-of-N Rescue</th><th>Final</th></tr></thead><tbody>\n",
      )
      for ev in report.self_repair_regressions {
        let cr = match ev.chosen_round {
          Some(r) => "R\{r}"
          None => "&mdash;"
        }
        let rescue_html = if ev.rescued_by_best_of_n {
          "<span class=\"pill pill-good\">Rescued</span>"
        } else {
          "<span class=\"pill pill-bad\">Unrescued</span>"
        }
        buf.write_string(
          "      <tr><td><code>\{escape_html(ev.arm)}</code></td><td><code>\{escape_html(ev.task_id)}</code></td><td>R\{ev.from_round}(\{ev.from_pass}) &rarr; R\{ev.to_round}(\{ev.to_pass})</td><td>\{cr}</td><td>\{rescue_html}</td><td>\{ev.final_pass}/\{ev.final_total}</td></tr>\n",
        )
      }
      buf.write_string("    </tbody></table>\n")
      buf.write_string("  </div>\n")
    }
    if report.overfit_tasks.length() > 0 {
      buf.write_string(
        "  <h3>Candidate Drops vs Baseline (\{report.overfit_tasks.length()})</h3>\n",
      )
      buf.write_string("  <ul class=\"diag-list\">\n")
      for ov in report.overfit_tasks {
        buf.write_string(
          "    <li><code>\{escape_html(ov.task_id)}</code>: <code>\{escape_html(ov.baseline_arm)}</code> \{ov.baseline_pass}/\{ov.total_cases} &rarr; <code>\{escape_html(ov.candidate_arm)}</code> \{ov.candidate_pass}/\{ov.total_cases}</li>\n",
        )
      }
      buf.write_string("  </ul>\n")
    }
    buf.write_string("</section>\n\n")
  }

  // Section 5: Interactive Failure Triage Samples (Zero innerHTML)
  let mut total_samples = 0
  let mut total_omitted = 0
  for arm in report.arms {
    total_samples = total_samples + arm.samples.length()
    if arm.failed_cases > arm.samples.length() {
      total_omitted = total_omitted + (arm.failed_cases - arm.samples.length())
    }
  }
  sec_no = sec_no + 1
  buf.write_string("<section class=\"card\">\n")
  buf.write_string("  <h2>\{sec_no}. Failure Triage Samples</h2>\n")
  if total_omitted > 0 {
    buf.write_string(
      "  <div class=\"notice-banner\">Showing \{total_samples} representative failure sample(s); \{total_omitted} additional failure(s) were omitted by <code>max_samples_per_arm</code>. Pass <code>--max-samples</code> to adjust.</div>\n",
    )
  }
  if total_samples == 0 {
    buf.write_string(
      "  <div class=\"empty-state\">No failure samples captured.</div>\n",
    )
  } else {
    buf.write_string("  <div class=\"filter-bar no-print\">\n")
    buf.write_string("    <label>Arm <select id=\"filter-arm\">\n")
    buf.write_string("      <option value=\"\">All arms</option>\n")
    for arm in report.arms {
      if arm.samples.length() > 0 {
        let a_esc = escape_html(arm.arm)
        buf.write_string("      <option value=\"\{a_esc}\">\{a_esc}</option>\n")
      }
    }
    buf.write_string("    </select></label>\n")
    buf.write_string("    <label>Category <select id=\"filter-cat\">\n")
    buf.write_string("      <option value=\"\">All categories</option>\n")
    for cat in FailureCategory::all() {
      let code = cat.code()
      buf.write_string(
        "      <option value=\"\{code}\">\{category_short_name(cat)}</option>\n",
      )
    }
    buf.write_string("    </select></label>\n")
    buf.write_string(
      "    <label class=\"grow\">Search <input id=\"filter-q\" type=\"search\" placeholder=\"Filter by task, case, rule, or excerpt...\"/></label>\n",
    )
    buf.write_string(
      "    <span id=\"sample-counter\" class=\"counter\" aria-live=\"polite\">Showing \{total_samples} / \{total_samples}</span>\n",
    )
    buf.write_string("  </div>\n")

    buf.write_string("  <div class=\"table-wrap\">\n")
    buf.write_string(
      "    <table class=\"data-table\" id=\"samples-table\"><thead><tr><th>Line</th><th>Arm</th><th>Task / Case</th><th>Category</th><th>Matched Rule</th><th>Excerpt</th><th class=\"no-print\">Actions</th></tr></thead><tbody>\n",
    )
    for arm in report.arms {
      for s in arm.samples {
        let search_raw = ascii_lower(
          "\{s.arm} \{s.task_id} \{s.case_id} \{s.category.code()} \{s.matched_rule} \{s.excerpt}",
        )
        let copy_json = escape_html(sample_to_copy_json(s))
        let rule_json = escape_html(sample_to_rule_snippet_json(s))
        let cat_code = s.category.code()
        let color = category_color(s.category)
        buf.write_string(
          "      <tr data-arm=\"\{escape_html(s.arm)}\" data-category=\"\{cat_code}\" data-search=\"\{escape_html(search_raw)}\">",
        )
        buf.write_string("<td>L\{s.line}</td>")
        buf.write_string("<td><code>\{escape_html(s.arm)}</code></td>")
        buf.write_string(
          "<td><code>\{escape_html(s.task_id)}</code><br/><span class=\"muted\">\{escape_html(s.case_id)}</span></td>",
        )
        buf.write_string(
          "<td><span class=\"cat-badge\" style=\"background:\{color}\">\{cat_code}</span></td>",
        )
        buf.write_string("<td><code>\{escape_html(s.matched_rule)}</code></td>")
        buf.write_string(
          "<td class=\"excerpt-cell\">\{escape_html(s.excerpt)}</td>",
        )
        buf.write_string(
          "<td class=\"no-print actions-cell\"><button type=\"button\" class=\"btn-sm copy-btn\" data-label=\"Copy\" data-copy=\"\{copy_json}\" title=\"Copy failure sample JSON\" aria-label=\"Copy failure sample JSON\">Copy</button> <button type=\"button\" class=\"btn-sm copy-btn\" data-action=\"add-rule\" data-label=\"+Rule\" data-copy=\"\{rule_json}\" title=\"Copy or inject custom --rules JSON snippet\" aria-label=\"Copy or inject custom rules JSON snippet\">+Rule</button></td>",
        )
        buf.write_string("</tr>\n")
      }
    }
    buf.write_string("    </tbody></table>\n")
    buf.write_string("  </div>\n")
  }
  buf.write_string("</section>\n\n")

  // Section: Parse Diagnostics (conditional)
  if report.diagnostics.length() > 0 {
    sec_no = sec_no + 1
    buf.write_string("<section class=\"card card-warn\">\n")
    buf.write_string(
      "  <h2>\{sec_no}. Parse Diagnostics (\{report.diagnostics.length()})</h2>\n",
    )
    buf.write_string("  <ul class=\"diag-list\">\n")
    for d in report.diagnostics {
      buf.write_string(
        "    <li><strong>Line \{d.line}</strong>: \{escape_html(d.message)} &mdash; <code>\{escape_html(d.raw_excerpt)}</code></li>\n",
      )
    }
    buf.write_string("  </ul>\n")
    buf.write_string("</section>\n\n")
  }

  buf.write_string(
    "<footer class=\"footer\">Generated offline by <strong>evaltrace v\{escape_html(version())}</strong> (pure MoonBit, zero external dependencies).</footer>\n",
  )
  buf.to_string()
}

///|
fn html_stylesheet() -> String {
  let css =
    #|:root {
    #|  --bg: #f8fafc;
    #|  --surface: #ffffff;
    #|  --surface-alt: #f1f5f9;
    #|  --text: #0f172a;
    #|  --muted: #475569;
    #|  --border: #e2e8f0;
    #|  --accent: #2563eb;
    #|  --good-bg: #dcfce7;
    #|  --good-fg: #166534;
    #|  --bad-bg: #fee2e2;
    #|  --bad-fg: #991b1b;
    #|  --warn-bg: #fef3c7;
    #|  --warn-fg: #92400e;
    #|  --track: #e2e8f0;
    #|  --grid: #cbd5e1;
    #|  --whisker: #0f172a;
    #|}
    #|@media screen and (prefers-color-scheme: dark) {
    #|  :root:not([data-theme="light"]) {
    #|    --bg: #0b1120;
    #|    --surface: #111827;
    #|    --surface-alt: #1e293b;
    #|    --text: #f1f5f9;
    #|    --muted: #94a3b8;
    #|    --border: #334155;
    #|    --accent: #60a5fa;
    #|    --good-bg: #052e16;
    #|    --good-fg: #86efac;
    #|    --bad-bg: #450a0a;
    #|    --bad-fg: #fca5a5;
    #|    --warn-bg: #451a03;
    #|    --warn-fg: #fcd34d;
    #|    --track: #1e293b;
    #|    --grid: #334155;
    #|    --whisker: #e2e8f0;
    #|  }
    #|}
    #|[data-theme="dark"] {
    #|  --bg: #0b1120;
    #|  --surface: #111827;
    #|  --surface-alt: #1e293b;
    #|  --text: #f1f5f9;
    #|  --muted: #94a3b8;
    #|  --border: #334155;
    #|  --accent: #60a5fa;
    #|  --good-bg: #052e16;
    #|  --good-fg: #86efac;
    #|  --bad-bg: #450a0a;
    #|  --bad-fg: #fca5a5;
    #|  --warn-bg: #451a03;
    #|  --warn-fg: #fcd34d;
    #|  --track: #1e293b;
    #|  --grid: #334155;
    #|  --whisker: #e2e8f0;
    #|}
    #|* { box-sizing: border-box; }
    #|body {
    #|  margin: 0;
    #|  padding: 24px 16px 48px;
    #|  background: var(--bg);
    #|  color: var(--text);
    #|  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
    #|  line-height: 1.5;
    #|}
    #|.container { max-width: 1120px; margin: 0 auto; }
    #|code {
    #|  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
    #|  font-size: 0.9em;
    #|  background: var(--surface-alt);
    #|  padding: 1px 5px;
    #|  border-radius: 4px;
    #|}
    #|.topbar {
    #|  display: flex;
    #|  justify-content: space-between;
    #|  align-items: center;
    #|  gap: 12px;
    #|  flex-wrap: wrap;
    #|  margin-bottom: 20px;
    #|}
    #|.topbar-left { display: flex; align-items: center; gap: 12px; flex-wrap: wrap; }
    #|.topbar h1 { margin: 0; font-size: 1.5rem; }
    #|.brand-pill {
    #|  background: var(--accent);
    #|  color: #ffffff;
    #|  font-size: 0.78rem;
    #|  font-weight: 700;
    #|  padding: 3px 10px;
    #|  border-radius: 999px;
    #|}
    #|.btn, .btn-sm {
    #|  background: var(--surface);
    #|  color: var(--text);
    #|  border: 1px solid var(--border);
    #|  border-radius: 6px;
    #|  cursor: pointer;
    #|  font-size: 0.85rem;
    #|  padding: 6px 12px;
    #|}
    #|.btn-sm { font-size: 0.76rem; padding: 3px 8px; }
    #|.btn:hover, .btn-sm:hover { border-color: var(--accent); color: var(--accent); }
    #|.gate-banner {
    #|  border-radius: 10px;
    #|  padding: 14px 18px;
    #|  margin-bottom: 18px;
    #|  border: 1px solid var(--border);
    #|}
    #|.gate-pass { background: var(--good-bg); color: var(--good-fg); border-color: #22c55e; }
    #|.gate-fail { background: var(--bad-bg); color: var(--bad-fg); border-color: #ef4444; }
    #|.gate-head { display: flex; align-items: center; gap: 12px; flex-wrap: wrap; }
    #|.gate-badge { font-weight: 800; letter-spacing: 0.04em; font-size: 0.95rem; }
    #|.gate-meta { font-size: 0.9rem; }
    #|.gate-note { margin: 8px 0 0; font-size: 0.9rem; }
    #|.kpi-grid {
    #|  display: grid;
    #|  grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
    #|  gap: 12px;
    #|  margin-bottom: 20px;
    #|}
    #|.kpi-card {
    #|  background: var(--surface);
    #|  border: 1px solid var(--border);
    #|  border-radius: 10px;
    #|  padding: 14px 16px;
    #|}
    #|.kpi-label { font-size: 0.8rem; color: var(--muted); text-transform: uppercase; letter-spacing: 0.04em; }
    #|.kpi-value { font-size: 1.65rem; font-weight: 700; margin: 4px 0; }
    #|.kpi-sub { font-size: 0.82rem; color: var(--muted); }
    #|.text-danger { color: #dc2626; }
    #|.text-good { color: var(--good-fg); }
    #|.card {
    #|  background: var(--surface);
    #|  border: 1px solid var(--border);
    #|  border-radius: 10px;
    #|  padding: 18px 20px;
    #|  margin-bottom: 18px;
    #|}
    #|.card-warn { border-color: #f59e0b; }
    #|.card h2 { margin: 0 0 14px; font-size: 1.15rem; }
    #|.card h3 { margin: 16px 0 10px; font-size: 0.98rem; color: var(--muted); }
    #|.chart-svg { width: 100%; height: auto; display: block; margin-bottom: 14px; }
    #|.grid-line { stroke: var(--grid); stroke-width: 1; stroke-dasharray: 3 3; }
    #|.zero-axis { stroke: var(--whisker); stroke-width: 1.5; }
    #|.axis-label { fill: var(--muted); font-size: 11px; }
    #|.row-label { fill: var(--text); font-size: 12px; font-weight: 600; }
    #|.val-label { fill: var(--text); font-size: 11.5px; font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; }
    #|.bar-track { fill: var(--track); }
    #|.ci-whisker { stroke: var(--whisker); stroke-width: 1.8; }
    #|.ci-dot { fill: var(--surface); stroke: var(--whisker); stroke-width: 1.8; }
    #|.zero-fail-bar { fill: var(--good-bg); stroke: #22c55e; stroke-width: 1; }
    #|.zero-fail-text { fill: var(--good-fg); font-size: 11.5px; font-weight: 600; }
    #|.seg-label { fill: #ffffff; font-size: 11px; font-weight: 700; }
    #|.legend-row { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 10px; font-size: 0.82rem; color: var(--muted); }
    #|.legend-item { display: inline-flex; align-items: center; gap: 5px; cursor: pointer; padding: 2px 7px; border-radius: 5px; border: 1px solid transparent; user-select: none; }
    #|.legend-item:hover, .legend-item.is-active { border-color: var(--accent); color: var(--text); background: var(--surface-alt); }
    #|.swatch { width: 10px; height: 10px; border-radius: 2px; display: inline-block; }
    #|.stat-pills { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 12px; }
    #|.pill {
    #|  display: inline-block;
    #|  padding: 3px 9px;
    #|  border-radius: 999px;
    #|  font-size: 0.8rem;
    #|  font-weight: 600;
    #|  background: var(--surface-alt);
    #|  color: var(--text);
    #|}
    #|.pill-good { background: var(--good-bg); color: var(--good-fg); }
    #|.pill-bad { background: var(--bad-bg); color: var(--bad-fg); }
    #|.cat-badge {
    #|  display: inline-block;
    #|  color: #ffffff;
    #|  font-size: 0.72rem;
    #|  font-weight: 700;
    #|  padding: 2px 7px;
    #|  border-radius: 4px;
    #|  white-space: nowrap;
    #|}
    #|.table-wrap { overflow-x: auto; }
    #|.data-table { width: 100%; border-collapse: collapse; font-size: 0.86rem; }
    #|.data-table th, .data-table td {
    #|  text-align: left;
    #|  padding: 8px 10px;
    #|  border-bottom: 1px solid var(--border);
    #|  vertical-align: top;
    #|}
    #|.data-table th { background: var(--surface-alt); font-weight: 600; white-space: nowrap; }
    #|.excerpt-cell { max-width: 340px; word-break: break-word; font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; font-size: 0.8rem; }
    #|.actions-cell { white-space: nowrap; }
    #|.muted { color: var(--muted); font-size: 0.82rem; }
    #|.filter-bar { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; margin-bottom: 12px; }
    #|.filter-bar label { display: flex; align-items: center; gap: 6px; font-size: 0.84rem; color: var(--muted); }
    #|.filter-bar label.grow { flex: 1 1 220px; }
    #|.filter-bar select, .filter-bar input {
    #|  background: var(--surface);
    #|  color: var(--text);
    #|  border: 1px solid var(--border);
    #|  border-radius: 6px;
    #|  padding: 5px 8px;
    #|  font-size: 0.84rem;
    #|}
    #|.filter-bar input { width: 100%; }
    #|.counter { font-size: 0.82rem; color: var(--muted); margin-left: auto; }
    #|.notice-banner {
    #|  background: var(--warn-bg);
    #|  color: var(--warn-fg);
    #|  border-radius: 8px;
    #|  padding: 10px 14px;
    #|  margin-bottom: 12px;
    #|  font-size: 0.86rem;
    #|}
    #|.hint-note { font-size: 0.84rem; color: var(--muted); margin: 0 0 8px; }
    #|.empty-state { padding: 18px; text-align: center; color: var(--muted); background: var(--surface-alt); border-radius: 8px; }
    #|.diag-list { margin: 8px 0 0; padding-left: 20px; font-size: 0.88rem; }
    #|.diag-list li { margin-bottom: 4px; }
    #|.footer { text-align: center; font-size: 0.82rem; color: var(--muted); margin-top: 24px; }
    #|@media print {
    #|  :root, :root[data-theme="dark"], :root:not([data-theme="light"]) {
    #|    --bg: #ffffff;
    #|    --surface: #ffffff;
    #|    --surface-alt: #f8fafc;
    #|    --text: #0f172a;
    #|    --muted: #475569;
    #|    --border: #cbd5e1;
    #|    --accent: #2563eb;
    #|    --good-bg: #dcfce7;
    #|    --good-fg: #166534;
    #|    --bad-bg: #fee2e2;
    #|    --bad-fg: #991b1b;
    #|    --warn-bg: #fef3c7;
    #|    --warn-fg: #92400e;
    #|    --track: #e2e8f0;
    #|    --grid: #cbd5e1;
    #|    --whisker: #0f172a;
    #|  }
    #|  body { padding: 0; background: #ffffff; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
    #|  .no-print { display: none !important; }
    #|  .kpi-card, .gate-banner, .chart-svg, tr { break-inside: avoid; }
    #|}
  css
}

///|
fn html_script() -> String {
  let js =
    #|(function () {
    #|  var root = document.documentElement;
    #|  try {
    #|    var saved = localStorage.getItem("evaltrace-theme");
    #|    if (saved === "dark" || saved === "light") {
    #|      root.setAttribute("data-theme", saved);
    #|    }
    #|  } catch (_) {}
    #|  var toggle = document.getElementById("theme-toggle");
    #|  var isEmbedded = false;
    #|  try { isEmbedded = window.self !== window.top; } catch (_) { isEmbedded = true; }
    #|  if (isEmbedded && toggle) { toggle.hidden = true; }
    #|  var syncToggle = function () {
    #|    if (!toggle) return;
    #|    var current = root.getAttribute("data-theme");
    #|    var prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    #|    var isDark = current ? current === "dark" : prefersDark;
    #|    toggle.setAttribute("aria-pressed", isDark ? "true" : "false");
    #|  };
    #|  syncToggle();
    #|  window.addEventListener("message", function (ev) {
    #|    var data = ev && ev.data;
    #|    if (data && data.type === "evaltrace-set-theme" && (data.theme === "light" || data.theme === "dark")) {
    #|      root.setAttribute("data-theme", data.theme);
    #|      syncToggle();
    #|    }
    #|  });
    #|  if (toggle) {
    #|    toggle.addEventListener("click", function () {
    #|      var current = root.getAttribute("data-theme");
    #|      var prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    #|      var isDark = current ? current === "dark" : prefersDark;
    #|      var next = isDark ? "light" : "dark";
    #|      root.setAttribute("data-theme", next);
    #|      try { localStorage.setItem("evaltrace-theme", next); } catch (_) {}
    #|      syncToggle();
    #|    });
    #|  }
    #|  var armSel = document.getElementById("filter-arm");
    #|  var catSel = document.getElementById("filter-cat");
    #|  var qInput = document.getElementById("filter-q");
    #|  var counter = document.getElementById("sample-counter");
    #|  var table = document.getElementById("samples-table");
    #|  if (table && armSel && catSel && qInput) {
    #|    var rows = Array.prototype.slice.call(table.querySelectorAll("tbody tr"));
    #|    var applyFilter = function () {
    #|      var a = armSel.value;
    #|      var c = catSel.value;
    #|      var q = qInput.value.trim().toLowerCase();
    #|      var shown = 0;
    #|      for (var i = 0; i < rows.length; i++) {
    #|        var tr = rows[i];
    #|        var okA = !a || tr.getAttribute("data-arm") === a;
    #|        var okC = !c || tr.getAttribute("data-category") === c;
    #|        var okQ = !q || (tr.getAttribute("data-search") || "").toLowerCase().indexOf(q) !== -1;
    #|        var visible = okA && okC && okQ;
    #|        tr.hidden = !visible;
    #|        if (visible) shown++;
    #|      }
    #|      if (counter) counter.textContent = "Showing " + shown + " / " + rows.length;
    #|    };
    #|    var syncLegendActive = function () {
    #|      var legends = document.querySelectorAll(".legend-item[data-filter-cat]");
    #|      for (var k = 0; k < legends.length; k++) {
    #|        var code = legends[k].getAttribute("data-filter-cat");
    #|        if (catSel.value && catSel.value === code) {
    #|          legends[k].classList.add("is-active");
    #|        } else {
    #|          legends[k].classList.remove("is-active");
    #|        }
    #|      }
    #|    };
    #|    var origApply = applyFilter;
    #|    applyFilter = function () {
    #|      origApply();
    #|      syncLegendActive();
    #|    };
    #|    armSel.addEventListener("change", applyFilter);
    #|    catSel.addEventListener("change", applyFilter);
    #|    qInput.addEventListener("input", applyFilter);
    #|    var legends = document.querySelectorAll(".legend-item[data-filter-cat]");
    #|    for (var m = 0; m < legends.length; m++) {
    #|      (function (item) {
    #|        var activate = function () {
    #|          var code = item.getAttribute("data-filter-cat") || "";
    #|          catSel.value = (catSel.value === code) ? "" : code;
    #|          applyFilter();
    #|          table.scrollIntoView({ behavior: "smooth", block: "nearest" });
    #|        };
    #|        item.addEventListener("click", activate);
    #|        item.addEventListener("keydown", function (ev) {
    #|          if (ev.key === "Enter" || ev.key === " ") {
    #|            ev.preventDefault();
    #|            activate();
    #|          }
    #|        });
    #|      })(legends[m]);
    #|    }
    #|  }
    #|  function fallbackCopy(text, done) {
    #|    try {
    #|      var ta = document.createElement("textarea");
    #|      ta.value = text;
    #|      ta.style.position = "fixed";
    #|      ta.style.opacity = "0";
    #|      document.body.appendChild(ta);
    #|      ta.select();
    #|      var ok = document.execCommand("copy");
    #|      document.body.removeChild(ta);
    #|      done(ok);
    #|    } catch (_) {
    #|      done(false);
    #|    }
    #|  }
    #|  function copyText(text, btn) {
    #|    var orig = btn.getAttribute("data-label") || "Copy";
    #|    if (btn._copyTimer) {
    #|      window.clearTimeout(btn._copyTimer);
    #|    }
    #|    var done = function (ok) {
    #|      btn.textContent = ok ? "Copied" : "Failed";
    #|      btn._copyTimer = window.setTimeout(function () {
    #|        btn.textContent = orig;
    #|        btn._copyTimer = null;
    #|      }, 1200);
    #|    };
    #|    if (navigator.clipboard && navigator.clipboard.writeText) {
    #|      navigator.clipboard.writeText(text).then(function () { done(true); }, function () { fallbackCopy(text, done); });
    #|      return;
    #|    }
    #|    fallbackCopy(text, done);
    #|  }
    #|  var buttons = document.querySelectorAll(".copy-btn");
    #|  for (var j = 0; j < buttons.length; j++) {
    #|    buttons[j].addEventListener("click", function () {
    #|      var payload = this.getAttribute("data-copy") || "";
    #|      var isAddRule = this.getAttribute("data-action") === "add-rule";
    #|      if (isEmbedded && isAddRule) {
    #|        try {
    #|          window.parent.postMessage({ type: "evaltrace-add-rule", ruleJson: payload }, "*");
    #|        } catch (_) {}
    #|      }
    #|      copyText(payload, this);
    #|    });
    #|  }
    #|})();
  js
}

///|
/// Renders an `AuditReport` (and optional `GateVerdict`) as a self-contained,
/// offline-ready interactive HTML5 + inline SVG report (zero external CDN/JS/CSS).
pub fn render_html(
  report : AuditReport,
  verdict~ : GateVerdict? = None,
  title~ : String = "EvalTrace Audit Report",
) -> String {
  let effective_title = if title.trim().length() > 0 {
    title.trim().to_owned()
  } else {
    "EvalTrace Audit Report"
  }
  let buf = StringBuilder::StringBuilder()
  buf.write_string("<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n")
  buf.write_string("  <meta charset=\"UTF-8\"/>\n")
  buf.write_string(
    "  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"/>\n",
  )
  buf.write_string("  <title>\{escape_html(effective_title)}</title>\n")
  buf.write_string("  <style>\n")
  buf.write_string(html_stylesheet())
  buf.write_string(
    "\n  </style>\n</head>\n<body>\n<main class=\"container\">\n",
  )
  buf.write_string(render_html_body(report, verdict, effective_title))
  buf.write_string("</main>\n<script>\n")
  buf.write_string(html_script())
  buf.write_string("\n</script>\n</body>\n</html>\n")
  buf.to_string()
}
