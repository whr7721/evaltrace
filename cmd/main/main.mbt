///|
#cfg(not(target="js"))
fn cli_args() -> Array[String] {
  let raw = @env.args()
  if raw.length() <= 1 {
    []
  } else {
    let out : Array[String] = []
    for i in 1..<raw.length() {
      out.push(raw[i])
    }
    out
  }
}

///|
#cfg(target="js")
fn cli_args() -> Array[String] {
  let raw = @env.args()
  if raw.length() <= 2 {
    []
  } else {
    let out : Array[String] = []
    for i in 2..<raw.length() {
      out.push(raw[i])
    }
    out
  }
}

///|
fn expand_eq_args(raw : Array[String]) -> Array[String] {
  let out : Array[String] = []
  for idx, arg in raw {
    if idx > 0 && arg.has_prefix("--") && arg != "--" {
      match arg.find("=") {
        Some(eq_pos) if eq_pos > 2 => {
          out.push(arg[:eq_pos].to_owned())
          out.push(arg[eq_pos + 1:].to_owned())
        }
        _ => out.push(arg)
      }
    } else {
      out.push(arg)
    }
  }
  out
}

///|
fn print_usage() -> Unit {
  let help =
    $|evaltrace v\{@lib.version()} - Deterministic AI Agent JSONL Trace Auditor & CI Gate
    $|
    $|Usage:
    $|  evaltrace demo [--format FMT] [--max-samples N] [--title TEXT] [--suite-name NAME] [--out PATH]
    $|  evaltrace audit <trace.jsonl> [--rules RULES.json] [--format FMT] [--baseline ARM] [--candidate ARM] [--max-samples N] [--strict] [--out PATH]
    $|  evaltrace compare <trace.jsonl> --baseline ARM --candidate ARM [--rules RULES.json] [--format FMT] [--max-samples N] [--strict] [--out PATH]
    $|  evaltrace gate <trace.jsonl> [--rules RULES.json] [--policy POLICY.json] [--strict] [gate options]
    $|  evaltrace version | help
    $|
    $|Configuration & output options:
    $|  --rules, -r PATH             Load custom attribution rules from JSON file
    $|  --format, -f FMT             md | json | text | csv | diff-csv | samples-csv | junit | html (default: md)
    $|                               (Note: `compare --format csv` automatically outputs task-level diff CSV)
    $|  --max-samples INT            Max failure triage samples captured per arm (default: 8, >= 0)
    $|  --title TEXT                 Custom report title for `--format html`
    $|  --suite-name NAME            Custom testsuites name for `--format junit`
    $|  --strict                     Abort with exit code 1 if any JSONL line is malformed
    $|  --out, -o PATH               Write report to file instead of stdout
    $|  --help, -h                   Show this help message
    $|
    $|Gate options (`gate` subcommand only):
    $|  --policy, -p PATH            Load declarative CI gate policy from JSON file (CLI flags override)
    $|  --arm ARM                    Target arm to evaluate (defaults to candidate or last arm)
    $|  --baseline, -b ARM           Baseline arm for pairwise regression/overfit checks
    $|  --candidate, -c ARM          Candidate arm for pairwise regression/overfit checks
    $|  --min-pass-rate FLOAT        Minimum case pass rate in [0.0, 1.0] (e.g. 0.80)
    $|  --min-task-pass-rate FLOAT   Minimum full-task pass rate in [0.0, 1.0]
    $|  --max-regressions INT        Maximum allowed regressed tasks vs baseline (>= 0)
    $|  --max-overfit INT            Maximum allowed overfit/drop tasks vs baseline (>= 0)
    $|  --max-runtime-error-rate F   Maximum runtime/tool error rate in [0.0, 1.0]
    $|  --max-p95-latency FLOAT      Maximum P95 latency in seconds (>= 0.0)
    $|  --max-parse-errors INT       Maximum malformed JSONL lines (>= 0)
    $|  --min-net-delta INT          Minimum net case delta vs baseline
    $|
    $|Exit codes:
    $|  0  Success / CI Gate PASS
    $|  1  CLI usage, config validation, file I/O, or strict parse error
    $|  2  CI Gate FAIL
  println(help)
}

///|
fn parse_int_arg(flag : String, raw : String) -> Int32? {
  if raw.contains(".") || raw.contains("e") || raw.contains("E") {
    println("Error: invalid integer for \{flag}: `\{raw}`")
    return None
  }
  let res : Result[Json, @json.ParseError] = Ok(@json.parse(raw)) catch {
    err => Err(err)
  }
  match res {
    Ok(Json::Number(v, ..)) =>
      if !v.is_nan() &&
        !v.is_inf() &&
        v.floor() == v &&
        v >= -2147483648.0 &&
        v <= 2147483647.0 {
        Some(v.to_int())
      } else {
        println("Error: integer out of 32-bit range for \{flag}: `\{raw}`")
        None
      }
    _ => {
      println("Error: invalid integer for \{flag}: `\{raw}`")
      None
    }
  }
}

///|
fn parse_nonneg_int_arg(flag : String, raw : String) -> Int32? {
  match parse_int_arg(flag, raw) {
    Some(v) if v >= 0 => Some(v)
    Some(_) => {
      println("Error: \{flag} must be >= 0 (got `\{raw}`)")
      None
    }
    None => None
  }
}

///|
fn parse_double_arg(flag : String, raw : String) -> Double? {
  let res : Result[Json, @json.ParseError] = Ok(@json.parse(raw)) catch {
    err => Err(err)
  }
  match res {
    Ok(Json::Number(v, ..)) if !v.is_nan() && !v.is_inf() => Some(v)
    _ => {
      println("Error: invalid float for \{flag}: `\{raw}`")
      None
    }
  }
}

///|
fn parse_rate_arg(flag : String, raw : String) -> Double? {
  match parse_double_arg(flag, raw) {
    Some(v) if v >= 0.0 && v <= 1.0 => Some(v)
    Some(_) => {
      println("Error: \{flag} must be in [0.0, 1.0] (got `\{raw}`)")
      None
    }
    None => None
  }
}

///|
fn parse_nonneg_double_arg(flag : String, raw : String) -> Double? {
  match parse_double_arg(flag, raw) {
    Some(v) if v >= 0.0 => Some(v)
    Some(_) => {
      println("Error: \{flag} must be >= 0.0 (got `\{raw}`)")
      None
    }
    None => None
  }
}

///|
fn render_with_format(
  cmd : String,
  fmt : String,
  report : @lib.AuditReport,
  verdict : @lib.GateVerdict?,
  title : String,
  suite_name : String,
) -> String? {
  if fmt == "md" || fmt == "markdown" {
    Some(@lib.render_markdown(report, verdict~))
  } else if fmt == "json" {
    Some(@lib.render_json(report, verdict~))
  } else if fmt == "text" || fmt == "txt" {
    Some(@lib.render_text(report, verdict~))
  } else if fmt == "csv" {
    if cmd == "compare" {
      match report.comparison {
        Some(cmp) => Some(@lib.render_comparison_csv(cmp))
        None => Some(@lib.render_csv(report, verdict~))
      }
    } else {
      Some(@lib.render_csv(report, verdict~))
    }
  } else if fmt == "diff-csv" ||
    fmt == "diff_csv" ||
    fmt == "comparison-csv" ||
    fmt == "comparison_csv" {
    match report.comparison {
      Some(cmp) => Some(@lib.render_comparison_csv(cmp))
      None => {
        println(
          "Error: --format \{fmt} requires pairwise arm comparison (need >= 2 arms or --baseline/--candidate)",
        )
        None
      }
    }
  } else if fmt == "samples-csv" || fmt == "samples_csv" {
    Some(@lib.render_samples_csv(report))
  } else if fmt == "junit" || fmt == "junit-xml" || fmt == "xml" {
    Some(@lib.render_junit_xml(report, verdict~, suite_name~))
  } else if fmt == "html" || fmt == "htm" {
    Some(@lib.render_html(report, verdict~, title~))
  } else {
    println(
      "Error: unsupported --format `\{fmt}` (expected md, json, text, csv, diff-csv, samples-csv, junit, or html)",
    )
    None
  }
}

///|
fn emit_output(content : String, out_path : String?) -> Bool {
  match out_path {
    Some(path) => {
      let res : Result[Unit, @fs.IOError] = Ok(
        @fs.write_string_to_file(path, content),
      ) catch {
        err => Err(err)
      }
      match res {
        Ok(_) => {
          println("Wrote report to \{path}")
          true
        }
        Err(@fs.IOError(msg)) => {
          println("Error writing output file `\{path}`: \{msg}")
          false
        }
      }
    }
    None => {
      if content.has_suffix("\n") {
        println(content[:content.length() - 1])
      } else {
        println(content)
      }
      true
    }
  }
}

///|
fn read_text_file(label : String, path : String) -> String? {
  let res : Result[String, @fs.IOError] = Ok(@fs.read_file_to_string(path)) catch {
    err => Err(err)
  }
  match res {
    Ok(text) => Some(text)
    Err(@fs.IOError(msg)) => {
      println("Error reading \{label} `\{path}`: \{msg}")
      None
    }
  }
}

///|
fn load_rules(rules_path : String?) -> @lib.RuleSet? {
  match rules_path {
    None => Some(@lib.RuleSet::default())
    Some(path) =>
      match read_text_file("rules file", path) {
        None => None
        Some(text) =>
          match @lib.parse_ruleset_json(text) {
            Ok(rs) => Some(rs)
            Err(msg) => {
              println("Error in rules config `\{path}`: \{msg}")
              None
            }
          }
      }
  }
}

///|
fn load_policy(policy_path : String?) -> @lib.GatePolicy? {
  match policy_path {
    None => None
    Some(path) =>
      match read_text_file("policy file", path) {
        None => {
          @env.exit(1)
          None
        }
        Some(text) =>
          match @lib.parse_gate_policy_json(text) {
            Ok(pol) => Some(pol)
            Err(msg) => {
              println("Error in gate policy config `\{path}`: \{msg}")
              @env.exit(1)
              None
            }
          }
      }
  }
}

///|
fn arm_exists(report : @lib.AuditReport, name : String) -> Bool {
  for a in report.arms {
    if a.arm == name {
      return true
    }
  }
  false
}

///|
fn available_arms_str(report : @lib.AuditReport) -> String {
  if report.arms.length() == 0 {
    "(none)"
  } else {
    let buf = StringBuilder::StringBuilder()
    for idx, a in report.arms {
      if idx > 0 {
        buf.write_string(", ")
      }
      buf.write_string(a.arm)
    }
    buf.to_string()
  }
}

///|
fn main {
  let args = expand_eq_args(cli_args())
  if args.length() == 0 {
    print_usage()
    return
  }
  let cmd = args[0]
  if cmd == "help" || cmd == "--help" || cmd == "-h" {
    print_usage()
    return
  }
  if cmd == "version" || cmd == "--version" || cmd == "-v" {
    println("evaltrace \{@lib.version()}")
    return
  }

  let mut input_path : String? = None
  let mut fmt = "md"
  let mut out_path : String? = None
  let mut rules_path : String? = None
  let mut policy_path : String? = None
  let mut baseline_arm : String? = None
  let mut candidate_arm : String? = None
  let mut target_arm : String? = None
  let mut strict = false
  let mut max_samples = 8
  let mut title = "EvalTrace Audit Report"
  let mut suite_name = "evaltrace"
  let mut min_pass_rate : Double? = None
  let mut min_task_pass_rate : Double? = None
  let mut max_regressions : Int32? = None
  let mut max_overfit_tasks : Int32? = None
  let mut max_runtime_error_rate : Double? = None
  let mut max_p95_latency_sec : Double? = None
  let mut max_parse_errors : Int32? = None
  let mut min_net_case_delta : Int32? = None

  let mut i = 1
  while i < args.length() {
    let a = args[i]
    if a == "--help" || a == "-h" {
      print_usage()
      return
    } else if a == "--strict" {
      strict = true
      i = i + 1
    } else if a == "--title" {
      if i + 1 >= args.length() {
        println("Error: missing value for \{a}")
        @env.exit(1)
      }
      title = args[i + 1]
      i = i + 2
    } else if a == "--suite-name" {
      if i + 1 >= args.length() {
        println("Error: missing value for \{a}")
        @env.exit(1)
      }
      suite_name = args[i + 1]
      i = i + 2
    } else if a == "--format" || a == "-f" {
      if i + 1 >= args.length() {
        println("Error: missing value for \{a}")
        @env.exit(1)
      }
      fmt = args[i + 1]
      i = i + 2
    } else if a == "--out" || a == "-o" {
      if i + 1 >= args.length() {
        println("Error: missing value for \{a}")
        @env.exit(1)
      }
      out_path = Some(args[i + 1])
      i = i + 2
    } else if a == "--rules" || a == "-r" {
      if i + 1 >= args.length() {
        println("Error: missing value for \{a}")
        @env.exit(1)
      }
      rules_path = Some(args[i + 1])
      i = i + 2
    } else if a == "--policy" || a == "-p" {
      if i + 1 >= args.length() {
        println("Error: missing value for \{a}")
        @env.exit(1)
      }
      policy_path = Some(args[i + 1])
      i = i + 2
    } else if a == "--baseline" || a == "-b" {
      if i + 1 >= args.length() {
        println("Error: missing value for \{a}")
        @env.exit(1)
      }
      baseline_arm = Some(args[i + 1])
      i = i + 2
    } else if a == "--candidate" || a == "-c" {
      if i + 1 >= args.length() {
        println("Error: missing value for \{a}")
        @env.exit(1)
      }
      candidate_arm = Some(args[i + 1])
      i = i + 2
    } else if a == "--arm" {
      if i + 1 >= args.length() {
        println("Error: missing value for \{a}")
        @env.exit(1)
      }
      target_arm = Some(args[i + 1])
      i = i + 2
    } else if a == "--max-samples" {
      if i + 1 >= args.length() {
        println("Error: missing value for \{a}")
        @env.exit(1)
      }
      match parse_nonneg_int_arg(a, args[i + 1]) {
        Some(v) => max_samples = v
        None => @env.exit(1)
      }
      i = i + 2
    } else if a == "--min-pass-rate" {
      if i + 1 >= args.length() {
        println("Error: missing value for \{a}")
        @env.exit(1)
      }
      match parse_rate_arg(a, args[i + 1]) {
        Some(v) => min_pass_rate = Some(v)
        None => @env.exit(1)
      }
      i = i + 2
    } else if a == "--min-task-pass-rate" {
      if i + 1 >= args.length() {
        println("Error: missing value for \{a}")
        @env.exit(1)
      }
      match parse_rate_arg(a, args[i + 1]) {
        Some(v) => min_task_pass_rate = Some(v)
        None => @env.exit(1)
      }
      i = i + 2
    } else if a == "--max-regressions" {
      if i + 1 >= args.length() {
        println("Error: missing value for \{a}")
        @env.exit(1)
      }
      match parse_nonneg_int_arg(a, args[i + 1]) {
        Some(v) => max_regressions = Some(v)
        None => @env.exit(1)
      }
      i = i + 2
    } else if a == "--max-overfit" {
      if i + 1 >= args.length() {
        println("Error: missing value for \{a}")
        @env.exit(1)
      }
      match parse_nonneg_int_arg(a, args[i + 1]) {
        Some(v) => max_overfit_tasks = Some(v)
        None => @env.exit(1)
      }
      i = i + 2
    } else if a == "--max-runtime-error-rate" {
      if i + 1 >= args.length() {
        println("Error: missing value for \{a}")
        @env.exit(1)
      }
      match parse_rate_arg(a, args[i + 1]) {
        Some(v) => max_runtime_error_rate = Some(v)
        None => @env.exit(1)
      }
      i = i + 2
    } else if a == "--max-p95-latency" {
      if i + 1 >= args.length() {
        println("Error: missing value for \{a}")
        @env.exit(1)
      }
      match parse_nonneg_double_arg(a, args[i + 1]) {
        Some(v) => max_p95_latency_sec = Some(v)
        None => @env.exit(1)
      }
      i = i + 2
    } else if a == "--max-parse-errors" {
      if i + 1 >= args.length() {
        println("Error: missing value for \{a}")
        @env.exit(1)
      }
      match parse_nonneg_int_arg(a, args[i + 1]) {
        Some(v) => max_parse_errors = Some(v)
        None => @env.exit(1)
      }
      i = i + 2
    } else if a == "--min-net-delta" {
      if i + 1 >= args.length() {
        println("Error: missing value for \{a}")
        @env.exit(1)
      }
      match parse_int_arg(a, args[i + 1]) {
        Some(v) => min_net_case_delta = Some(v)
        None => @env.exit(1)
      }
      i = i + 2
    } else if a.has_prefix("-") {
      println("Error: unknown option `\{a}`")
      @env.exit(1)
    } else if input_path is None {
      input_path = Some(a)
      i = i + 1
    } else {
      println("Error: unexpected positional argument `\{a}`")
      @env.exit(1)
    }
  }

  let any_cli_rule = min_pass_rate is Some(_) ||
    min_task_pass_rate is Some(_) ||
    max_regressions is Some(_) ||
    max_overfit_tasks is Some(_) ||
    max_runtime_error_rate is Some(_) ||
    max_p95_latency_sec is Some(_) ||
    max_parse_errors is Some(_) ||
    min_net_case_delta is Some(_)
  let any_gate_opt = policy_path is Some(_) ||
    target_arm is Some(_) ||
    any_cli_rule

  if cmd != "gate" && any_gate_opt {
    println(
      "Error: gate options (--policy, --arm, --min-pass-rate, --max-regressions, etc.) are only valid with the `gate` subcommand",
    )
    @env.exit(1)
  }

  if cmd == "demo" {
    let sample = @lib.sample_ablation_jsonl()
    let policy = @lib.GatePolicy::recommended(target_arm=Some("self_repair"))
    let report = @lib.analyze_jsonl(
      sample,
      baseline_arm=Some("plan_act"),
      candidate_arm=Some("self_repair"),
      max_samples_per_arm=max_samples,
    )
    let verdict = @lib.evaluate_gate(report, policy)
    match
      render_with_format(cmd, fmt, report, Some(verdict), title, suite_name) {
      Some(rendered) => if !emit_output(rendered, out_path) { @env.exit(1) }
      None => @env.exit(1)
    }
    return
  }

  if cmd != "audit" && cmd != "compare" && cmd != "gate" {
    println("Error: unknown subcommand `\{cmd}`")
    print_usage()
    @env.exit(1)
  }

  let path = match input_path {
    Some(p) => p
    None => {
      println("Error: missing <trace.jsonl> file path for `\{cmd}`")
      @env.exit(1)
      ""
    }
  }
  let content = match read_text_file("trace file", path) {
    Some(c) => c
    None => {
      @env.exit(1)
      ""
    }
  }
  let rules = match load_rules(rules_path) {
    Some(r) => r
    None => {
      @env.exit(1)
      @lib.RuleSet::default()
    }
  }

  if cmd == "compare" {
    match (baseline_arm, candidate_arm) {
      (Some(b), Some(c)) if b == c => {
        println(
          "Error: `compare` requires distinct --baseline and --candidate arms",
        )
        @env.exit(1)
      }
      (Some(_), Some(_)) => ()
      _ => {
        println(
          "Error: `compare` requires both --baseline ARM and --candidate ARM",
        )
        @env.exit(1)
      }
    }
  }

  let report = @lib.analyze_jsonl(
    content,
    rules~,
    baseline_arm~,
    candidate_arm~,
    max_samples_per_arm=max_samples,
  )
  if strict && report.parse_error_count > 0 {
    println(
      "Error: strict mode aborted due to \{report.parse_error_count} JSONL parse error(s)",
    )
    for d in report.diagnostics {
      println("  Line \{d.line}: \{d.message}")
    }
    @env.exit(1)
  }

  if report.arms.length() > 0 {
    match baseline_arm {
      Some(b) if !arm_exists(report, b) => {
        println(
          "Error: baseline arm `\{b}` not found in trace (available arms: \{available_arms_str(report)})",
        )
        @env.exit(1)
      }
      _ => ()
    }
    match candidate_arm {
      Some(c) if !arm_exists(report, c) => {
        println(
          "Error: candidate arm `\{c}` not found in trace (available arms: \{available_arms_str(report)})",
        )
        @env.exit(1)
      }
      _ => ()
    }
    match target_arm {
      Some(t) if !arm_exists(report, t) => {
        println(
          "Error: target arm `\{t}` not found in trace (available arms: \{available_arms_str(report)})",
        )
        @env.exit(1)
      }
      _ => ()
    }
  }

  if cmd == "gate" {
    let cli_overrides : @lib.GatePolicy = {
      target_arm,
      min_pass_rate,
      min_task_pass_rate,
      max_regressions,
      max_overfit_tasks,
      max_runtime_error_rate,
      max_p95_latency_sec,
      max_parse_errors,
      min_net_case_delta,
    }
    let policy : @lib.GatePolicy = match load_policy(policy_path) {
      Some(file_policy) => @lib.merge_gate_policy(file_policy, cli_overrides)
      None =>
        if any_cli_rule {
          cli_overrides
        } else {
          @lib.GatePolicy::recommended(target_arm~)
        }
    }
    let verdict = @lib.evaluate_gate(report, policy)
    match
      render_with_format(cmd, fmt, report, Some(verdict), title, suite_name) {
      Some(rendered) => if !emit_output(rendered, out_path) { @env.exit(1) }
      None => @env.exit(1)
    }
    if !verdict.passed {
      @env.exit(2)
    }
    return
  }

  match render_with_format(cmd, fmt, report, None, title, suite_name) {
    Some(rendered) => if !emit_output(rendered, out_path) { @env.exit(1) }
    None => @env.exit(1)
  }
}
