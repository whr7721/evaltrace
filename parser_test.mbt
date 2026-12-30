///|
test "parse multi-case benchmark records with self_rounds and costs" {
  let input =
    #|{"task_id":"T01","arm":"C_harness","llm_calls":5,"elapsed_sec":12.5,"prompt_tokens":1200,"completion_tokens":350,"cost_usd":0.042,"self_rounds":[[1,5],[2,3]],"chosen_round":1,"hidden_pass":4,"hidden_total":5,"details":[{"case":"c1","pass":true,"out":"ok"},{"case":"c2","pass":false,"out":"bad","error":"RuntimeError: boom"}]}
    #|
    #|{"task_id":"T02","arm":"B_elicit","calls":2,"latency_ms":2500,"total_tokens":500,"self_rounds":[{"round":1,"passed":4}],"cases":[{"name":"only","ok":true,"output":"done"}]}
  let res = @evaltrace.parse_jsonl(input)
  assert_eq(res.total_lines, 2)
  assert_eq(res.diagnostics.length(), 0)
  assert_eq(res.records.length(), 2)

  let r0 = res.records[0]
  assert_eq(r0.line, 1)
  assert_eq(r0.task_id, "T01")
  assert_eq(r0.arm, "C_harness")
  assert_eq(r0.llm_calls, 5)
  assert_eq(r0.elapsed_sec, 12.5)
  assert_eq(r0.total_tokens, 1550)
  assert_eq(r0.cost_usd, 0.042)
  assert_eq(r0.chosen_round, Some(1))
  assert_eq(r0.self_rounds.length(), 2)
  assert_eq(r0.self_rounds[0], { round: 1, passed: 5, })
  assert_eq(r0.self_rounds[1], { round: 2, passed: 3, })
  assert_eq(r0.passed_cases, 4)
  assert_eq(r0.total_cases, 5)
  assert_eq(r0.details.length(), 2)
  assert_eq(r0.details[1].error, Some("RuntimeError: boom"))

  let r1 = res.records[1]
  assert_eq(r1.line, 3)
  assert_eq(r1.elapsed_sec, 2.5)
  assert_eq(r1.total_tokens, 500)
  assert_eq(r1.passed_cases, 1)
  assert_eq(r1.total_cases, 1)
  assert_eq(r1.details[0].case_id, "only")
}

///|
test "parse flat single-case agent trace lines" {
  let input =
    #|{"id":"Q1","model":"gpt-mini","success":true,"response":"42","duration_ms":850}
    #|{"id":"Q2","model":"gpt-mini","success":false,"error":"Timeout after 30s"}
  let res = @evaltrace.parse_jsonl(input)
  assert_eq(res.diagnostics.length(), 0)
  assert_eq(res.records.length(), 2)
  assert_eq(res.records[0].arm, "gpt-mini")
  assert_eq(res.records[0].passed_cases, 1)
  assert_eq(res.records[0].total_cases, 1)
  assert_eq(res.records[0].details.length(), 1)
  assert_eq(res.records[0].details[0].output, "42")
  assert_eq(res.records[1].passed_cases, 0)
  assert_eq(res.records[1].total_cases, 1)
  assert_eq(res.records[1].details[0].error, Some("Timeout after 30s"))
}

///|
test "tolerant parser records diagnostics and continues" {
  let input =
    #|{"task_id":"OK1","arm":"A","pass":true}
    #|{bad json line
    #|[1, 2, 3]
    #|{"arm":"A","pass":true}
    #|{"task_id":"OK2","arm":"A","pass":false,"out":"wrong"}
  let res = @evaltrace.parse_jsonl(input)
  assert_eq(res.total_lines, 5)
  assert_eq(res.records.length(), 2)
  assert_eq(res.diagnostics.length(), 3)
  assert_eq(res.diagnostics[0].line, 2)
  assert_eq(res.diagnostics[1].line, 3)
  assert_eq(res.diagnostics[2].line, 4)
  assert_eq(res.records[0].task_id, "OK1")
  assert_eq(res.records[1].task_id, "OK2")
}

///|
test "strict parser succeeds on valid input and raises on malformed lines" {
  let good = "{\"task_id\":\"T1\",\"arm\":\"A\",\"pass\":true}\r\n{\"task_id\":\"T2\",\"arm\":\"A\",\"pass\":false}"
  let recs = @evaltrace.parse_jsonl_strict(good)
  assert_eq(recs.length(), 2)

  let bad = "{\"task_id\":\"T1\"}\nnot-json"
  let mut caught = false
  try {
    let _ = @evaltrace.parse_jsonl_strict(bad)
  } catch {
    @evaltrace.InvalidLines(diags) => {
      caught = true
      assert_eq(diags.length(), 1)
      assert_eq(diags[0].line, 2)
    }
  }
  assert_true(caught)
}

///|
test "parser clamps negative metrics and normalizes default arm" {
  let input = "{\"task_id\":\"T1\",\"elapsed_sec\":-3.0,\"total_tokens\":-10,\"cost_usd\":-1.5,\"hidden_pass\":5,\"hidden_total\":2,\"details\":[{\"pass\":true}]}"
  let res = @evaltrace.parse_jsonl(input)
  assert_eq(res.records.length(), 1)
  let r = res.records[0]
  assert_eq(r.arm, "default")
  assert_eq(r.elapsed_sec, 0.0)
  assert_eq(r.total_tokens, 0)
  assert_eq(r.cost_usd, 0.0)
  assert_eq(r.total_cases, 5)
  assert_eq(r.details[0].case_id, "case_1")
}

///|
test "parser supports nested usage tokens and string status fields from external frameworks" {
  let input =
    #|{"id":"EVAL-1","model":"openai-evals","status":"passed","usage":{"prompt_tokens":400,"completion_tokens":150,"cost_usd":0.0125},"output":"42"}
    #|{"id":"EVAL-2","model":"inspect-ai","outcome":"timeout","usage":{"total_tokens":900,"total_cost":0.008},"error":"Execution timed out"}
    #|{"id":"EVAL-3","model":"swe-bench","usage":{"input_tokens":300,"output_tokens":200},"cases":[{"name":"t1","result":"resolved"},{"name":"t2","status":"failed","output":"mismatch"}]}
  let res = @evaltrace.parse_jsonl(input)
  assert_eq(res.diagnostics.length(), 0)
  assert_eq(res.records.length(), 3)

  assert_eq(res.records[0].total_tokens, 550)
  assert_eq(res.records[0].cost_usd, 0.0125)
  assert_eq(res.records[0].passed_cases, 1)
  assert_eq(res.records[0].total_cases, 1)

  assert_eq(res.records[1].total_tokens, 900)
  assert_eq(res.records[1].cost_usd, 0.008)
  assert_eq(res.records[1].passed_cases, 0)
  assert_eq(res.records[1].total_cases, 1)

  assert_eq(res.records[2].total_tokens, 500)
  assert_eq(res.records[2].passed_cases, 1)
  assert_eq(res.records[2].total_cases, 2)
  assert_true(res.records[2].details[0].passed)
  assert_false(res.records[2].details[1].passed)
}

///|
test "parser supports numeric IDs and SWE-bench / GSM8K framework field aliases" {
  let input =
    #|{"id":1,"agent":"qwen-coder","correct":true,"latency_ms":420,"output":"42"}
    #|{"instance_id":"django__django-11099","model":"claude-code","resolved":false,"error":"SyntaxError: invalid syntax"}
    #|{"sample_id":102,"variant":"v2","details":[{"id":1,"correct":true},{"id":2,"status":"incorrect","out":"wrong"}]}
  let res = @evaltrace.parse_jsonl(input)
  assert_eq(res.diagnostics.length(), 0)
  assert_eq(res.records.length(), 3)

  assert_eq(res.records[0].task_id, "1")
  assert_eq(res.records[0].arm, "qwen-coder")
  assert_eq(res.records[0].passed_cases, 1)

  assert_eq(res.records[1].task_id, "django__django-11099")
  assert_eq(res.records[1].arm, "claude-code")
  assert_eq(res.records[1].passed_cases, 0)

  assert_eq(res.records[2].task_id, "102")
  assert_eq(res.records[2].details[0].case_id, "1")
  assert_eq(res.records[2].details[1].case_id, "2")
  assert_eq(res.records[2].passed_cases, 1)
  assert_eq(res.records[2].total_cases, 2)
}
