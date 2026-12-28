///|
test "wilson_ci95 edge cases and accuracy" {
  let empty = @evaltrace.wilson_ci95(0, 0)
  assert_eq(empty.lower, 0.0)
  assert_eq(empty.upper, 0.0)

  let zero = @evaltrace.wilson_ci95(0, 10)
  assert_eq(zero.lower, 0.0)
  assert_true(zero.upper > 0.25 && zero.upper < 0.30)

  let full = @evaltrace.wilson_ci95(10, 10)
  assert_true(full.lower > 0.70 && full.lower < 0.75)
  assert_eq(full.upper, 1.0)

  // Real benchmark point: 42/50 = 84.0% -> ~[71.5%, 91.7%]
  let bench = @evaltrace.wilson_ci95(42, 50)
  assert_true(bench.lower > 0.71 && bench.lower < 0.72)
  assert_true(bench.upper > 0.91 && bench.upper < 0.92)

  // Clamping out-of-range inputs
  let clamped_hi = @evaltrace.wilson_ci95(20, 10)
  assert_eq(clamped_hi, full)
  let clamped_lo = @evaltrace.wilson_ci95(-3, 10)
  assert_eq(clamped_lo, zero)
}

///|
test "percentile linear interpolation and immutability" {
  assert_eq(@evaltrace.percentile([], 50.0), 0.0)
  assert_eq(@evaltrace.percentile([7.5], 95.0), 7.5)

  let data = [40.0, 10.0, 30.0, 20.0]
  assert_eq(@evaltrace.percentile(data, 0.0), 10.0)
  assert_eq(@evaltrace.percentile(data, 50.0), 25.0)
  assert_eq(@evaltrace.percentile(data, 100.0), 40.0)
  // Clamping
  assert_eq(@evaltrace.percentile(data, -10.0), 10.0)
  assert_eq(@evaltrace.percentile(data, 120.0), 40.0)
  // Original array not mutated
  assert_eq(data[0], 40.0)
}

///|
test "mcnemar_chi2_cc continuity correction" {
  assert_eq(@evaltrace.mcnemar_chi2_cc(0, 0), 0.0)
  assert_eq(@evaltrace.mcnemar_chi2_cc(3, 3), 0.0)
  assert_eq(@evaltrace.mcnemar_chi2_cc(3, 4), 0.0)
  // (|1 - 9| - 1)^2 / (1 + 9) = 49 / 10 = 4.9
  assert_eq(
    @evaltrace.format_fixed(@evaltrace.mcnemar_chi2_cc(1, 9), 2),
    "4.90",
  )
}

///|
test "format_fixed, format_pct, round_to, safe_ratio" {
  assert_eq(@evaltrace.format_fixed(0.0, 2), "0.00")
  assert_eq(@evaltrace.format_fixed(-0.0001, 2), "0.00")
  assert_eq(@evaltrace.format_fixed(-12.345, 2), "-12.35")
  assert_eq(@evaltrace.format_fixed(0.999, 2), "1.00")
  assert_eq(@evaltrace.format_fixed(3.7, 0), "4")
  assert_eq(@evaltrace.format_pct(0.84), "84.0%")
  assert_eq(@evaltrace.round_to(0.12346, 4), 0.1235)
  assert_eq(@evaltrace.round_to(-1.236, 2), -1.24)
  assert_eq(@evaltrace.round_to(-0.00001, 2).to_string(), "0")
  assert_eq(@evaltrace.round_to(0.0 / 0.0, 2), 0.0)
  assert_eq(@evaltrace.format_fixed(0.0 / 0.0, 2), "0.00")
  assert_eq(@evaltrace.format_fixed(1.0 / 0.0, 2), "0.00")
  assert_eq(@evaltrace.percentile([0.0 / 0.0, 10.0, 20.0], 50.0), 15.0)
  assert_eq(@evaltrace.percentile([10.0, 20.0], 1.0 / 0.0), 20.0)
  assert_eq(@evaltrace.safe_ratio(3, 0), 0.0)
  assert_eq(@evaltrace.safe_ratio(3, 4), 0.75)
}
