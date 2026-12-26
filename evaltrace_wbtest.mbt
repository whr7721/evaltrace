///|
test "internal split_lines handles LF, CRLF, CR, and empty strings" {
  assert_eq(split_lines(""), [""])
  assert_eq(split_lines("a\nb\nc"), ["a", "b", "c"])
  assert_eq(split_lines("a\r\nb\r\n"), ["a", "b"])
  assert_eq(split_lines("a\rb"), ["a", "b"])
}

///|
test "internal ascii_lower and match_text helpers" {
  assert_eq(ascii_lower("AbC-123_中文"), "abc-123_中文")
  assert_false(match_text("hello", "", Contains, true))
  assert_true(match_text("Hello World", "hello", StartsWith, true))
  assert_true(match_text("Hello World", "WORLD", EndsWith, true))
  assert_true(match_text("Exact", "exact", Equals, true))
  assert_false(match_text("Exact", "exact", Equals, false))
}

///|
test "internal markdown escaping and excerpt truncation" {
  assert_eq(escape_md_cell("a|b\nc"), "a\\|b c")
  assert_eq(truncate_excerpt("abcdef", 4), "abcd...")
  assert_eq(truncate_excerpt("ab\ncd", 10), "ab cd")
  assert_eq(format_signed_int(3), "+3")
  assert_eq(format_signed_int(-2), "-2")
  assert_eq(format_signed_int(0), "0")
  assert_eq(format_signed_pct(5.5), "+5.5%")
  assert_eq(format_signed_pct(-2.5), "-2.5%")
}
