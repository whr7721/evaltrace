///|
fn truncate_excerpt(s : String, max_chars : Int32) -> String {
  let buf = StringBuilder::StringBuilder()
  let mut count = 0
  for ch in s {
    if count >= max_chars {
      buf.write_string("...")
      break
    }
    if ch == '\n' || ch == '\r' || ch == '\t' {
      buf.write_char(' ')
    } else {
      buf.write_char(ch)
    }
    count = count + 1
  }
  buf.to_string()
}

///|
fn split_lines(input : String) -> Array[String] {
  let lines : Array[String] = []
  let buf = StringBuilder::StringBuilder()
  let mut prev_cr = false
  for ch in input {
    if ch == '\r' {
      lines.push(buf.to_string())
      buf.reset()
      prev_cr = true
    } else if ch == '\n' {
      if prev_cr {
        prev_cr = false
      } else {
        lines.push(buf.to_string())
        buf.reset()
      }
    } else {
      prev_cr = false
      buf.write_char(ch)
    }
  }
  let tail = buf.to_string()
  if tail.length() > 0 || lines.length() == 0 {
    lines.push(tail)
  }
  lines
}

///|
fn json_get_string(obj : Map[String, Json], keys : Array[String]) -> String? {
  for key in keys {
    match obj.get(key) {
      Some(Json::String(s)) => return Some(s)
      _ => ()
    }
  }
  None
}

///|
fn json_get_id_string(obj : Map[String, Json], keys : Array[String]) -> String? {
  for key in keys {
    match obj.get(key) {
      Some(Json::String(s)) =>
        if s.trim().length() > 0 {
          return Some(s.trim().to_owned())
        }
      Some(Json::Number(n, ..)) =>
        if is_finite_double(n) {
          if n.floor() == n &&
            n >= -9007199254740991.0 &&
            n <= 9007199254740991.0 {
            return Some(n.to_int64().to_string())
          } else {
            return Some(n.to_string())
          }
        }
      _ => ()
    }
  }
  None
}

///|
fn json_get_optional_string(
  obj : Map[String, Json],
  keys : Array[String],
) -> String? {
  for key in keys {
    match obj.get(key) {
      Some(Json::String(s)) => if s.trim().length() > 0 { return Some(s) }
      Some(Json::Null) => ()
      Some(other) => return Some(other.stringify())
      None => ()
    }
  }
  None
}

///|
fn json_get_int(obj : Map[String, Json], keys : Array[String]) -> Int32? {
  for key in keys {
    match obj.get(key) {
      Some(Json::Number(n, ..)) => return Some(n.to_int())
      _ => ()
    }
  }
  None
}

///|
fn json_get_double(obj : Map[String, Json], keys : Array[String]) -> Double? {
  for key in keys {
    match obj.get(key) {
      Some(Json::Number(n, ..)) => return Some(n)
      _ => ()
    }
  }
  None
}

///|
fn json_get_bool(obj : Map[String, Json], keys : Array[String]) -> Bool? {
  for key in keys {
    match obj.get(key) {
      Some(Json::True) => return Some(true)
      Some(Json::False) => return Some(false)
      _ => ()
    }
  }
  None
}

///|
fn saturating_nonneg_int32(n : Int64) -> Int32 {
  if n <= 0L {
    0
  } else if n >= 2147483647L {
    2147483647
  } else {
    n.to_int()
  }
}

///|
fn saturating_add_int32(a : Int32, b : Int32) -> Int32 {
  saturating_nonneg_int32(a.to_int64() + b.to_int64())
}

///|
fn json_get_nonneg_int64(
  obj : Map[String, Json],
  keys : Array[String],
) -> Int64? {
  for key in keys {
    match obj.get(key) {
      Some(Json::Number(n, ..)) =>
        if !is_finite_double(n) || n <= 0.0 {
          return Some(0L)
        } else if n >= 2147483647.0 {
          return Some(2147483647L)
        } else {
          return Some(n.to_int64())
        }
      _ => ()
    }
  }
  None
}

///|
fn json_extract_tokens(obj : Map[String, Json]) -> Int32? {
  match json_get_nonneg_int64(obj, ["total_tokens", "tokens"]) {
    Some(t) => Some(saturating_nonneg_int32(t))
    None => {
      let pt = json_get_nonneg_int64(obj, ["prompt_tokens", "input_tokens"])
      let ct = json_get_nonneg_int64(obj, ["completion_tokens", "output_tokens"])
      match (pt, ct) {
        (Some(p), Some(c)) => Some(saturating_nonneg_int32(p + c))
        (Some(p), None) => Some(saturating_nonneg_int32(p))
        (None, Some(c)) => Some(saturating_nonneg_int32(c))
        (None, None) => None
      }
    }
  }
}

///|
fn json_get_pass_status(obj : Map[String, Json]) -> Bool? {
  match
    json_get_bool(obj, [
      "pass", "passed", "ok", "success", "resolved", "correct",
    ]) {
    Some(b) => Some(b)
    None =>
      match json_get_string(obj, ["status", "outcome", "result"]) {
        Some(raw) => {
          let key = ascii_lower(raw.trim().to_owned())
          if key == "pass" ||
            key == "passed" ||
            key == "ok" ||
            key == "success" ||
            key == "succeeded" ||
            key == "resolved" ||
            key == "correct" {
            Some(true)
          } else if key == "fail" ||
            key == "failed" ||
            key == "error" ||
            key == "timeout" ||
            key == "timed_out" ||
            key == "unresolved" ||
            key == "incorrect" {
            Some(false)
          } else {
            None
          }
        }
        None => None
      }
  }
}

///|
fn parse_case_outcome(item : Json, idx : Int32) -> CaseOutcome? {
  match item {
    Json::Object(obj) => {
      let case_id = match
        json_get_id_string(obj, ["case", "case_id", "name", "id"]) {
        Some(s) => s
        None => "case_\{idx + 1}"
      }
      let passed = json_get_pass_status(obj).unwrap_or(false)
      let output = match
        json_get_optional_string(obj, ["out", "output", "response", "actual"]) {
        Some(s) => s
        None => ""
      }
      let error = json_get_optional_string(obj, ["error", "err", "exception"])
      Some({ case_id, passed, output, error, })
    }
    _ => None
  }
}

///|
fn parse_self_rounds(obj : Map[String, Json]) -> Array[RoundScore] {
  let rounds : Array[RoundScore] = []
  match obj.get("self_rounds") {
    Some(Json::Array(items)) =>
      for idx, item in items {
        match item {
          Json::Array([Json::Number(r, ..), Json::Number(p, ..)]) =>
            rounds.push({ round: r.to_int(), passed: p.to_int(), })
          Json::Object(ro) => {
            let round = json_get_int(ro, ["round", "step", "index"]).unwrap_or(
              idx + 1,
            )
            let passed = json_get_int(ro, ["pass", "passed", "score"]).unwrap_or(
              0,
            )
            rounds.push({ round, passed, })
          }
          _ => ()
        }
      }
    _ => ()
  }
  rounds
}

///|
fn parse_record_object(
  obj : Map[String, Json],
  line_no : Int32,
) -> Result[TraceRecord, String] {
  let task_id = match
    json_get_id_string(obj, [
      "task_id", "instance_id", "sample_id", "task", "id", "name",
    ]) {
    Some(s) => s
    None =>
      return Err(
        "missing required identifier field `task_id` (or `instance_id` / `id`)",
      )
  }
  let arm = match
    json_get_string(obj, [
      "arm", "variant", "model", "config", "system", "agent",
    ]) {
    Some(s) if s.trim().length() > 0 => s.trim().to_owned()
    _ => "default"
  }
  let error = json_get_optional_string(obj, ["error", "err", "exception"])
  let raw_calls = json_get_int(obj, ["llm_calls", "calls", "steps"]).unwrap_or(
    0,
  )
  let llm_calls = if raw_calls < 0 { 0 } else { raw_calls }
  let elapsed_sec = match
    json_get_double(obj, ["elapsed_sec", "latency_sec", "duration_sec"]) {
    Some(s) => if !is_finite_double(s) || s < 0.0 { 0.0 } else { s }
    None =>
      match json_get_double(obj, ["elapsed_ms", "latency_ms", "duration_ms"]) {
        Some(ms) =>
          if !is_finite_double(ms) || ms < 0.0 {
            0.0
          } else {
            ms / 1000.0
          }
        None => 0.0
      }
  }
  let total_tokens = match json_extract_tokens(obj) {
    Some(t) => t
    None =>
      match obj.get("usage") {
        Some(Json::Object(usage)) => json_extract_tokens(usage).unwrap_or(0)
        _ => 0
      }
  }
  let cost_usd = match
    json_get_double(obj, ["cost_usd", "cost", "total_cost"]) {
    Some(c) => if !is_finite_double(c) || c < 0.0 { 0.0 } else { c }
    None =>
      match obj.get("usage") {
        Some(Json::Object(usage)) =>
          match json_get_double(usage, ["cost_usd", "cost", "total_cost"]) {
            Some(c) => if !is_finite_double(c) || c < 0.0 { 0.0 } else { c }
            None => 0.0
          }
        _ => 0.0
      }
  }
  let chosen_round = json_get_int(obj, ["chosen_round", "selected_round"])
  let self_rounds = parse_self_rounds(obj)

  let details : Array[CaseOutcome] = []
  let details_field = match obj.get("details") {
    Some(v) => Some(v)
    None => obj.get("cases")
  }
  match details_field {
    Some(Json::Array(arr)) =>
      for idx, item in arr {
        match parse_case_outcome(item, idx) {
          Some(c) => details.push(c)
          None => ()
        }
      }
    _ => ()
  }

  // Support both multi-case benchmark records and flat single-case agent trace lines.
  let mut passed_cases = 0
  let mut total_cases = 0
  if details.length() > 0 {
    let mut counted_pass = 0
    for c in details {
      if c.passed {
        counted_pass = counted_pass + 1
      }
    }
    passed_cases = json_get_int(obj, ["hidden_pass", "passed", "pass_count"]).unwrap_or(
      counted_pass,
    )
    total_cases = json_get_int(obj, ["hidden_total", "total", "total_cases"]).unwrap_or(
      details.length(),
    )
  } else {
    match json_get_pass_status(obj) {
      Some(ok) => {
        let out = json_get_optional_string(obj, ["out", "output", "response"]).unwrap_or(
          "",
        )
        details.push({ case_id: "default", passed: ok, output: out, error, })
        passed_cases = if ok { 1 } else { 0 }
        total_cases = 1
      }
      None => {
        passed_cases = json_get_int(obj, ["hidden_pass", "passed", "pass_count"]).unwrap_or(
          0,
        )
        total_cases = json_get_int(obj, ["hidden_total", "total", "total_cases"]).unwrap_or(
          if error is Some(_) {
            1
          } else {
            0
          },
        )
      }
    }
  }

  if total_cases < passed_cases {
    total_cases = passed_cases
  }
  Ok({
    line: line_no,
    task_id,
    arm,
    passed_cases,
    total_cases,
    llm_calls,
    elapsed_sec,
    total_tokens,
    cost_usd,
    error,
    chosen_round,
    self_rounds,
    details,
  })
}

///|
/// Tolerantly parses a JSONL evaluation trace stream.
/// Blank lines are skipped; malformed or invalid lines are captured in `diagnostics`
/// without aborting the remaining records.
pub fn parse_jsonl(input : String) -> ParseResult {
  let raw_lines = split_lines(input)
  let records : Array[TraceRecord] = []
  let diagnostics : Array[ParseDiagnostic] = []
  let mut total_lines = 0
  for idx, raw_line in raw_lines {
    let line_no = idx + 1
    let trimmed = raw_line.trim()
    if trimmed.length() == 0 {
      continue
    }
    total_lines = total_lines + 1
    let parsed : Result[Json, String] = Ok(@json.parse(trimmed)) catch {
      err => Err(err.to_string())
    }
    match parsed {
      Err(msg) =>
        diagnostics.push({
          line: line_no,
          message: "JSON syntax error: \{msg}",
          raw_excerpt: truncate_excerpt(trimmed.to_owned(), 90),
        })
      Ok(Json::Object(obj)) =>
        match parse_record_object(obj, line_no) {
          Ok(rec) => records.push(rec)
          Err(msg) =>
            diagnostics.push({
              line: line_no,
              message: msg,
              raw_excerpt: truncate_excerpt(trimmed.to_owned(), 90),
            })
        }
      Ok(_) =>
        diagnostics.push({
          line: line_no,
          message: "expected JSON object per JSONL line",
          raw_excerpt: truncate_excerpt(trimmed.to_owned(), 90),
        })
    }
  }
  { records, diagnostics, total_lines, }
}

///|
/// Strictly parses a JSONL evaluation trace stream, raising `TraceParseError::InvalidLines`
/// if any non-empty line fails JSON or schema validation.
pub fn parse_jsonl_strict(
  input : String,
) -> Array[TraceRecord] raise TraceParseError {
  let res = parse_jsonl(input)
  if res.diagnostics.length() > 0 {
    raise InvalidLines(res.diagnostics)
  }
  res.records
}
