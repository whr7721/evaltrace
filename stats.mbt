///|
/// Computes a Wilson score 95% confidence interval (z = 1.959963984540054)
/// for `passed` successes out of `total` trials.
pub fn wilson_ci95(passed : Int32, total : Int32) -> WilsonInterval {
  if total <= 0 {
    return { lower: 0.0, upper: 0.0, }
  }
  let clamped = if passed < 0 {
    0
  } else if passed > total {
    total
  } else {
    passed
  }
  let n = total.to_double()
  let p = clamped.to_double() / n
  let z = 1.959963984540054
  let z2 = z * z
  let denom = 1.0 + z2 / n
  let center = (p + z2 / (2.0 * n)) / denom
  let inside = (p * (1.0 - p) + z2 / (4.0 * n)) / n
  let margin = z * (if inside < 0.0 { 0.0 } else { inside }).sqrt() / denom
  let lower = if clamped == 0 || center - margin < 0.0 {
    0.0
  } else {
    center - margin
  }
  let upper = if clamped == total || center + margin > 1.0 {
    1.0
  } else {
    center + margin
  }
  { lower, upper, }
}

///|
fn is_finite_double(v : Double) -> Bool {
  !v.is_nan() && !v.is_inf()
}

///|
/// Computes a linear-interpolated percentile in [0.0, 100.0] over an array of values.
/// Returns `0.0` for empty inputs. Does not mutate the caller's array.
pub fn percentile(values : Array[Double], p : Double) -> Double {
  let sorted : Array[Double] = []
  for v in values {
    if is_finite_double(v) {
      sorted.push(v)
    }
  }
  let n = sorted.length()
  if n == 0 {
    return 0.0
  }
  sorted.sort()
  if n == 1 {
    return sorted[0]
  }
  let p_safe = if p.is_nan() { 0.0 } else { p }
  let clamped_p = if p_safe < 0.0 {
    0.0
  } else if p_safe > 100.0 {
    100.0
  } else {
    p_safe
  }
  let rank = clamped_p / 100.0 * (n - 1).to_double()
  let lo = rank.to_int()
  let hi = if lo + 1 < n { lo + 1 } else { n - 1 }
  let frac = rank - lo.to_double()
  sorted[lo] + frac * (sorted[hi] - sorted[lo])
}

///|
/// Computes the continuity-corrected McNemar chi-squared statistic from discordant counts:
/// `(|b - c| - 1)^2 / (b + c)` when `|b - c| > 1`, otherwise `0.0`.
pub fn mcnemar_chi2_cc(only_baseline : Int32, only_candidate : Int32) -> Double {
  let total_disc = only_baseline + only_candidate
  if total_disc <= 0 {
    return 0.0
  }
  let diff = (only_baseline - only_candidate).abs().to_double() - 1.0
  if diff <= 0.0 {
    0.0
  } else {
    diff * diff / total_disc.to_double()
  }
}

///|
/// Safe ratio helper returning `0.0` when denominator is non-positive.
pub fn safe_ratio(numerator : Int32, denominator : Int32) -> Double {
  if denominator <= 0 {
    0.0
  } else {
    numerator.to_double() / denominator.to_double()
  }
}

///|
/// Formats a floating-point number with a fixed number of decimal places (0..=4).
pub fn format_fixed(value : Double, decimals : Int32) -> String {
  let d = if decimals < 0 { 0 } else if decimals > 4 { 4 } else { decimals }
  let mut factor = 1
  for _ in 0..<d {
    factor = factor * 10
  }
  let safe_val = if is_finite_double(value) { value } else { 0.0 }
  let negative = safe_val < 0.0
  let abs_val = if negative { -safe_val } else { safe_val }
  let max_safe = 1000000000000.0
  let clamped_abs = if abs_val > max_safe { max_safe } else { abs_val }
  let scaled = (clamped_abs * factor.to_double() + 0.5).to_int64()
  let int_part = scaled / factor.to_int64()
  let frac_part = scaled % factor.to_int64()
  let buf = StringBuilder::StringBuilder()
  if negative && scaled > 0L {
    buf.write_char('-')
  }
  buf.write_string(int_part.to_string())
  if d > 0 {
    buf.write_char('.')
    let frac_str = frac_part.to_string()
    let pad = d - frac_str.length()
    for _ in 0..<pad {
      buf.write_char('0')
    }
    buf.write_string(frac_str)
  }
  buf.to_string()
}

///|
/// Formats a proportion in `[0.0, 1.0]` as a percentage string like `"84.0%"`.
pub fn format_pct(rate : Double) -> String {
  "\{format_fixed(rate * 100.0, 1)}%"
}

///|
/// Rounds a floating-point value to `decimals` digits (0..=4) for clean JSON output.
pub fn round_to(value : Double, decimals : Int32) -> Double {
  if !is_finite_double(value) {
    return 0.0
  }
  let d = if decimals < 0 { 0 } else if decimals > 4 { 4 } else { decimals }
  let mut factor = 1.0
  for _ in 0..<d {
    factor = factor * 10.0
  }
  let negative = value < 0.0
  let abs_val = if negative { -value } else { value }
  let max_safe = 1000000000000.0
  let clamped_abs = if abs_val > max_safe { max_safe } else { abs_val }
  let scaled = (clamped_abs * factor + 0.5).to_int64()
  if scaled == 0L {
    return 0.0
  }
  let rounded = scaled.to_double() / factor
  if negative {
    -rounded
  } else {
    rounded
  }
}
