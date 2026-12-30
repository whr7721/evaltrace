var $reinterpret_view = new DataView(new ArrayBuffer(8));
function $i64_reinterpret_f64(a) {
  $reinterpret_view.setBigUint64(0, BigInt.asUintN(64, a), false);
  return $reinterpret_view.getFloat64(0, false);
}
function _M0TPC28internal7strconv9FloatInfo(param0, param1, param2) {
  this.mantissa_bits = param0;
  this.exponent_bits = param1;
  this.bias = param2;
}
function _M0DTPC14json4Json4Null() {}
_M0DTPC14json4Json4Null.prototype.$tag = 0;
var _M0DTPC14json4Json4Null__ = new _M0DTPC14json4Json4Null();
function _M0DTPC14json4Json4True() {}
_M0DTPC14json4Json4True.prototype.$tag = 1;
var _M0DTPC14json4Json4True__ = new _M0DTPC14json4Json4True();
function _M0DTPC14json4Json5False() {}
_M0DTPC14json4Json5False.prototype.$tag = 2;
var _M0DTPC14json4Json5False__ = new _M0DTPC14json4Json5False();
function _M0DTPC14json4Json6Number(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC14json4Json6Number.prototype.$tag = 3;
function _M0DTPC14json4Json6String(param0) {
  this._0 = param0;
}
_M0DTPC14json4Json6String.prototype.$tag = 4;
function _M0DTPC14json4Json5Array(param0) {
  this._0 = param0;
}
_M0DTPC14json4Json5Array.prototype.$tag = 5;
function _M0DTPC14json4Json6Object(param0) {
  this._0 = param0;
}
_M0DTPC14json4Json6Object.prototype.$tag = 6;
function _M0TP27whr77219evaltrace14WilsonInterval(param0, param1) {
  this.lower = param0;
  this.upper = param1;
}
function _M0DTPC16option6OptionGdE4None() {}
_M0DTPC16option6OptionGdE4None.prototype.$tag = 0;
var _M0DTPC16option6OptionGdE4None__ = new _M0DTPC16option6OptionGdE4None();
function _M0DTPC16option6OptionGdE4Some(param0) {
  this._0 = param0;
}
_M0DTPC16option6OptionGdE4Some.prototype.$tag = 1;
function _M0TPC16string10StringView(param0, param1, param2) {
  this.str = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TP27whr77219evaltrace13GateViolation(param0, param1, param2, param3) {
  this.rule = param0;
  this.actual = param1;
  this.threshold = param2;
  this.message = param3;
}
function _M0DTPB6ResultGRP27whr77219evaltrace9RuleFieldsE3Err(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGRP27whr77219evaltrace9RuleFieldsE3Err.prototype.$tag = 0;
function _M0DTPB6ResultGRP27whr77219evaltrace9RuleFieldsE2Ok(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGRP27whr77219evaltrace9RuleFieldsE2Ok.prototype.$tag = 1;
function _M0DTPB6ResultGRP27whr77219evaltrace7MatchOpsE3Err(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGRP27whr77219evaltrace7MatchOpsE3Err.prototype.$tag = 0;
function _M0DTPB6ResultGRP27whr77219evaltrace7MatchOpsE2Ok(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGRP27whr77219evaltrace7MatchOpsE2Ok.prototype.$tag = 1;
function _M0DTPB6ResultGRP27whr77219evaltrace15FailureCategorysE3Err(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGRP27whr77219evaltrace15FailureCategorysE3Err.prototype.$tag = 0;
function _M0DTPB6ResultGRP27whr77219evaltrace15FailureCategorysE2Ok(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGRP27whr77219evaltrace15FailureCategorysE2Ok.prototype.$tag = 1;
function _M0DTPB6ResultGRP27whr77219evaltrace7RuleSetsE3Err(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGRP27whr77219evaltrace7RuleSetsE3Err.prototype.$tag = 0;
function _M0DTPB6ResultGRP27whr77219evaltrace7RuleSetsE2Ok(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGRP27whr77219evaltrace7RuleSetsE2Ok.prototype.$tag = 1;
function _M0DTPB6ResultGisE3Err(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGisE3Err.prototype.$tag = 0;
function _M0DTPB6ResultGisE2Ok(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGisE2Ok.prototype.$tag = 1;
function _M0DTPB6ResultGRP27whr77219evaltrace11TraceRecordsE3Err(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGRP27whr77219evaltrace11TraceRecordsE3Err.prototype.$tag = 0;
function _M0DTPB6ResultGRP27whr77219evaltrace11TraceRecordsE2Ok(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGRP27whr77219evaltrace11TraceRecordsE2Ok.prototype.$tag = 1;
function _M0DTPB6ResultGRP27whr77219evaltrace10GatePolicysE3Err(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGRP27whr77219evaltrace10GatePolicysE3Err.prototype.$tag = 0;
function _M0DTPB6ResultGRP27whr77219evaltrace10GatePolicysE2Ok(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGRP27whr77219evaltrace10GatePolicysE2Ok.prototype.$tag = 1;
function $oob() {
  throw new Error("Index out of bounds");
}
class $PanicError extends Error {}
function $panic(message) {
  throw new $PanicError(message);
}
function _M0TPB13StringBuilder(param0) {
  this.val = param0;
}
var _M0FPB12random__seed = () => {
  const cryptoObj = globalThis.crypto;
  if (cryptoObj != null && typeof cryptoObj.getRandomValues === "function") {
    try {
      const array = new Uint32Array(1);
      cryptoObj.getRandomValues(array);
      return array[0] | 0; // Convert to signed 32
    } catch (_) {
      // The host refuses Web Crypto here, e.g. Workers at module load
    }
  }
  return Math.floor(Math.random() * 0x100000000) | 0; // Fallback to Math.random
};
var _M0FPB19int__to__string__js = (x, radix) => {
  return x.toString(radix);
};
var _M0FPB21int64__to__string__js = (num, radix) => BigInt.asIntN(64, num).toString(radix);
function _M0TPB4IterGUsiEE(param0, param1) {
  this.f = param0;
  this.size_hint = param1;
}
function $make_array_len_and_init(a, b) {
  const arr = new Array(a);
  arr.fill(b);
  return arr;
}
function _M0TPB9ArrayViewGkE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function $makebytes(a, b) {
  const arr = new Uint8Array(a);
  if (b !== 0) {
    arr.fill(b);
  }
  return arr;
}
var _M0FPB13js__index__of = (s, start, end, p) => {
  if (end - start < p.length) return -1;
  if (end === s.length) return s.indexOf(p, start);
  const i = s.substring(start, end).indexOf(p);
  return i < 0 ? i : start + i;
};
var _M0FPB13js__substring = (s, start, end) => start === 0 && end === s.length ? s : s.substring(start, end);
var _M0FPB22js__code__unit__string = (c) => String.fromCharCode(c);
function _M0TPB5ArrayGRP27whr77219evaltrace15AttributionRuleE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB3MapGsiE(param0, param1, param2, param3, param4, param5, param6) {
  this.entries = param0;
  this.size = param1;
  this.capacity = param2;
  this.capacity_mask = param3;
  this.grow_at = param4;
  this.head = param5;
  this.tail = param6;
}
function _M0TPB3MapGsRPC14json4JsonE(param0, param1, param2, param3, param4, param5, param6) {
  this.entries = param0;
  this.size = param1;
  this.capacity = param2;
  this.capacity_mask = param3;
  this.grow_at = param4;
  this.head = param5;
  this.tail = param6;
}
function _M0TPB3MapGsbE(param0, param1, param2, param3, param4, param5, param6) {
  this.entries = param0;
  this.size = param1;
  this.capacity = param2;
  this.capacity_mask = param3;
  this.grow_at = param4;
  this.head = param5;
  this.tail = param6;
}
function _M0TPB5EntryGsiE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB5EntryGsRPC14json4JsonE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB5EntryGsRPB5ArrayGRP27whr77219evaltrace10RoundScoreEE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB5EntryGsbE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB5EntryGsRPB5ArrayGRP27whr77219evaltrace11TraceRecordEE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB8MutLocalGORPB5EntryGsiEE(param0) {
  this.val = param0;
}
function _M0TPB8MutLocalGiE(param0) {
  this.val = param0;
}
function _M0TPB8MutLocalGORPB5EntryGsRPC14json4JsonEE(param0) {
  this.val = param0;
}
function _M0TPB8MutLocalGORPB5EntryGsbEE(param0) {
  this.val = param0;
}
function _M0TPB12MutArrayViewGRP27whr77219evaltrace15AttributionRuleE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB12MutArrayViewGdE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB9ArrayViewGsE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0DTPC16result6ResultGuRPB7FailureE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGuRPB7FailureE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGuRPB7FailureE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGuRPB7FailureE2Ok.prototype.$tag = 1;
function _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(param0) {
  this._0 = param0;
}
_M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure.prototype.$tag = 6;
function _M0DTPC15error5Error52moonbitlang_2fcore_2fjson_2eParseError_2eInvalidChar(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC15error5Error52moonbitlang_2fcore_2fjson_2eParseError_2eInvalidChar.prototype.$tag = 5;
function _M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof() {}
_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof.prototype.$tag = 4;
var _M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__ = new _M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof();
function _M0DTPC15error5Error54moonbitlang_2fcore_2fjson_2eParseError_2eInvalidNumber(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC15error5Error54moonbitlang_2fcore_2fjson_2eParseError_2eInvalidNumber.prototype.$tag = 3;
function _M0DTPC15error5Error59moonbitlang_2fcore_2fjson_2eParseError_2eInvalidIdentEscape(param0) {
  this._0 = param0;
}
_M0DTPC15error5Error59moonbitlang_2fcore_2fjson_2eParseError_2eInvalidIdentEscape.prototype.$tag = 2;
function _M0DTPC15error5Error53moonbitlang_2fcore_2fjson_2eParseError_2eDuplicateKey(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC15error5Error53moonbitlang_2fcore_2fjson_2eParseError_2eDuplicateKey.prototype.$tag = 1;
function _M0DTPC15error5Error59moonbitlang_2fcore_2fjson_2eParseError_2eDepthLimitExceeded() {}
_M0DTPC15error5Error59moonbitlang_2fcore_2fjson_2eParseError_2eDepthLimitExceeded.prototype.$tag = 0;
function _M0DTPC16result6ResultGRPC16string10StringViewRPB7FailureE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPC16string10StringViewRPB7FailureE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRPC16string10StringViewRPB7FailureE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPC16string10StringViewRPB7FailureE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPB7FailureE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORPC28internal7strconv6NumberRPB7FailureE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPB7FailureE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORPC28internal7strconv6NumberRPB7FailureE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGdRPB7FailureE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGdRPB7FailureE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGdRPB7FailureE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGdRPB7FailureE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok.prototype.$tag = 1;
function _M0TPC28internal7strconv6Number(param0, param1, param2, param3) {
  this.exponent = param0;
  this.mantissa = param1;
  this.negative = param2;
  this.many_digits = param3;
}
function _M0DTPC16result6ResultGdRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGdRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGdRPC15error5ErrorE2Ok.prototype.$tag = 1;
function $i64_clz(a) {
  a = BigInt.asUintN(64, a);
  if (a === 0n) return 64;
  const hi = Number(a >> 32n);
  if (hi !== 0) {
    return Math.clz32(hi);
  }
  return 32 + Math.clz32(Number(a & 0xffffffffn));
}
function _M0TPC28internal7strconv12EiselProduct(param0, param1) {
  this.lo = param0;
  this.hi = param1;
}
function _M0TPC28internal7strconv7Decimal(param0, param1, param2, param3, param4, param5) {
  this.digits = param0;
  this.digits_num = param1;
  this.decimal_point = param2;
  this.negative = param3;
  this.truncated = param4;
  this.overflowed = param5;
}
function _M0DTPC16result6ResultGRPC28internal7strconv7DecimalRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPC28internal7strconv7DecimalRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRPC28internal7strconv7DecimalRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPC28internal7strconv7DecimalRPC15error5ErrorE2Ok.prototype.$tag = 1;
function $f64_convert_i64_u(a) {
  return Number(a);
}
function _M0TPC14json8Position(param0, param1) {
  this.line = param0;
  this.column = param1;
}
function _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGcRPC14json10ParseErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGcRPC14json10ParseErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGcRPC14json10ParseErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGcRPC14json10ParseErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGiRPC14json10ParseErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGiRPC14json10ParseErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGiRPC14json10ParseErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGiRPC14json10ParseErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGsRPC14json10ParseErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGsRPC14json10ParseErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGsRPC14json10ParseErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGsRPC14json10ParseErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGuRPC14json10ParseErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGuRPC14json10ParseErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGuRPC14json10ParseErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGuRPC14json10ParseErrorE2Ok.prototype.$tag = 1;
function $f64_convert_i64(a) {
  return Number(BigInt.asIntN(64, a));
}
function _M0TPC14json11LexedNumber(param0, param1) {
  this.repr = param0;
  this.value = param1;
}
function _M0TPC14json14JsonNumberScan(param0, param1, param2, param3, param4) {
  this.negative = param0;
  this.is_integer = param1;
  this.mantissa = param2;
  this.exponent = param3;
  this.many_digits = param4;
}
function _M0TPC14json12ParseContext(param0, param1, param2, param3, param4) {
  this.offset = param0;
  this.input = param1;
  this.end_offset = param2;
  this.reject_duplicate_keys = param3;
  this.preserve_number_repr = param4;
}
function _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok.prototype.$tag = 1;
function _M0TPB9ArrayViewGUsRPC14json4JsonEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB5ArrayGRPC14json4JsonE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0DTPC14json11ParserStack9Outermost() {}
_M0DTPC14json11ParserStack9Outermost.prototype.$tag = 0;
var _M0DTPC14json11ParserStack9Outermost__ = new _M0DTPC14json11ParserStack9Outermost();
function _M0DTPC14json11ParserStack11InsideArray(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC14json11ParserStack11InsideArray.prototype.$tag = 1;
function _M0DTPC14json11ParserStack12InsideObject(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTPC14json11ParserStack12InsideObject.prototype.$tag = 2;
function _M0TPB5ArrayGsE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGRPC14json10WriteFrameE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0DTPC14json10WriteFrame5Array(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC14json10WriteFrame5Array.prototype.$tag = 0;
function _M0DTPC14json10WriteFrame6Object(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC14json10WriteFrame6Object.prototype.$tag = 1;
function _M0TPB5ArrayGRP27whr77219evaltrace15FailureCategoryE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGdE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function $i64_trunc_f64(a) {
  if (Number.isNaN(a)) return 0n;
  if (a >= 9223372036854775807) return 9223372036854775807n;
  if (a <= -9223372036854775808) return 9223372036854775808n;
  return BigInt.asUintN(64, BigInt(Math.trunc(a)));
}
function _M0TP27whr77219evaltrace15AttributionRule(param0, param1, param2, param3, param4, param5, param6, param7) {
  this.name = param0;
  this.category = param1;
  this.field = param2;
  this.op = param3;
  this.pattern = param4;
  this.case_insensitive = param5;
  this.priority = param6;
  this.exclude_case_id = param7;
}
function _M0TP27whr77219evaltrace7RuleSet(param0, param1, param2, param3) {
  this.rules = param0;
  this.fixture_hints = param1;
  this.path_failure_hints = param2;
  this.detect_peer_overfit = param3;
}
function _M0DTPC16option6OptionGOsE4None() {}
_M0DTPC16option6OptionGOsE4None.prototype.$tag = 0;
var _M0DTPC16option6OptionGOsE4None__ = new _M0DTPC16option6OptionGOsE4None();
function _M0DTPC16option6OptionGOsE4Some(param0) {
  this._0 = param0;
}
_M0DTPC16option6OptionGOsE4Some.prototype.$tag = 1;
function $compare_int(a, b) {
  return (a >= b) - (a <= b);
}
function _M0TPB5ArrayGRP27whr77219evaltrace9TaskDeltaE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP27whr77219evaltrace11CaseOutcome(param0, param1, param2, param3) {
  this.case_id = param0;
  this.passed = param1;
  this.output = param2;
  this.error = param3;
}
function _M0TPB5ArrayGRP27whr77219evaltrace10RoundScoreE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP27whr77219evaltrace10RoundScore(param0, param1) {
  this.round = param0;
  this.passed = param1;
}
function _M0TPB5ArrayGRP27whr77219evaltrace11CaseOutcomeE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP27whr77219evaltrace11TraceRecord(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12) {
  this.line = param0;
  this.task_id = param1;
  this.arm = param2;
  this.passed_cases = param3;
  this.total_cases = param4;
  this.llm_calls = param5;
  this.elapsed_sec = param6;
  this.total_tokens = param7;
  this.cost_usd = param8;
  this.error = param9;
  this.chosen_round = param10;
  this.self_rounds = param11;
  this.details = param12;
}
function _M0TPB5ArrayGRP27whr77219evaltrace11TraceRecordE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGRP27whr77219evaltrace15ParseDiagnosticE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0DTPB6ResultGRPC14json4JsonsE3Err(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGRPC14json4JsonsE3Err.prototype.$tag = 0;
function _M0DTPB6ResultGRPC14json4JsonsE2Ok(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGRPC14json4JsonsE2Ok.prototype.$tag = 1;
function _M0TP27whr77219evaltrace15ParseDiagnostic(param0, param1, param2) {
  this.line = param0;
  this.message = param1;
  this.raw_excerpt = param2;
}
function _M0TP27whr77219evaltrace11ParseResult(param0, param1, param2) {
  this.records = param0;
  this.diagnostics = param1;
  this.total_lines = param2;
}
function _M0TP27whr77219evaltrace10GatePolicy(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
  this.target_arm = param0;
  this.min_pass_rate = param1;
  this.min_task_pass_rate = param2;
  this.max_regressions = param3;
  this.max_overfit_tasks = param4;
  this.max_runtime_error_rate = param5;
  this.max_p95_latency_sec = param6;
  this.max_parse_errors = param7;
  this.min_net_case_delta = param8;
}
function _M0TPB5ArrayGRP27whr77219evaltrace13GateViolationE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP27whr77219evaltrace11GateVerdict(param0, param1, param2, param3) {
  this.passed = param0;
  this.evaluated_arm = param1;
  this.checked_rules = param2;
  this.violations = param3;
}
function _M0TPB9ArrayViewGUsiEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB5ArrayGRP27whr77219evaltrace13CategoryCountE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP27whr77219evaltrace13CategoryCount(param0, param1, param2) {
  this.category = param0;
  this.count = param1;
  this.share_pct = param2;
}
function $compare_int64(a, b) {
  const c = BigInt.asIntN(64, a);
  const d = BigInt.asIntN(64, b);
  if (c < d) return -1;
  if (c > d) return 1;
  return 0;
}
function _M0TPB9ArrayViewGUsRPB5ArrayGRP27whr77219evaltrace11TraceRecordEEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB9ArrayViewGUsbEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TP27whr77219evaltrace9TaskDelta(param0, param1, param2, param3, param4, param5) {
  this.task_id = param0;
  this.baseline_pass = param1;
  this.candidate_pass = param2;
  this.total_cases = param3;
  this.delta = param4;
  this.status = param5;
}
function _M0TP27whr77219evaltrace13ArmComparison(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17) {
  this.baseline_arm = param0;
  this.candidate_arm = param1;
  this.shared_tasks = param2;
  this.improved_tasks = param3;
  this.regressed_tasks = param4;
  this.unchanged_tasks = param5;
  this.baseline_cases_passed = param6;
  this.candidate_cases_passed = param7;
  this.shared_total_cases = param8;
  this.net_case_delta = param9;
  this.pass_rate_delta_pct = param10;
  this.paired_cases = param11;
  this.both_pass = param12;
  this.only_baseline_pass = param13;
  this.only_candidate_pass = param14;
  this.both_fail = param15;
  this.mcnemar_chi2_cc = param16;
  this.task_deltas = param17;
}
function _M0TPB5ArrayGiE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGRP27whr77219evaltrace15RegressionEventE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGRP27whr77219evaltrace11OverfitTaskE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB9ArrayViewGUsRPB5ArrayGRP27whr77219evaltrace10RoundScoreEEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB5ArrayGRP27whr77219evaltrace10ArmSummaryE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGRP27whr77219evaltrace13FailureSampleE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP27whr77219evaltrace15RegressionEvent(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
  this.arm = param0;
  this.task_id = param1;
  this.from_round = param2;
  this.from_pass = param3;
  this.to_round = param4;
  this.to_pass = param5;
  this.chosen_round = param6;
  this.rescued_by_best_of_n = param7;
  this.final_pass = param8;
  this.final_total = param9;
}
function _M0TP27whr77219evaltrace13FailureSample(param0, param1, param2, param3, param4, param5, param6) {
  this.line = param0;
  this.task_id = param1;
  this.arm = param2;
  this.case_id = param3;
  this.category = param4;
  this.matched_rule = param5;
  this.excerpt = param6;
}
function _M0TP27whr77219evaltrace10ArmSummary(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20) {
  this.arm = param0;
  this.record_count = param1;
  this.total_tasks = param2;
  this.full_pass_tasks = param3;
  this.task_pass_rate = param4;
  this.total_cases = param5;
  this.passed_cases = param6;
  this.failed_cases = param7;
  this.pass_rate = param8;
  this.pass_rate_ci95 = param9;
  this.error_records = param10;
  this.runtime_error_rate = param11;
  this.total_llm_calls = param12;
  this.avg_llm_calls = param13;
  this.total_tokens = param14;
  this.total_cost_usd = param15;
  this.avg_latency_sec = param16;
  this.p50_latency_sec = param17;
  this.p95_latency_sec = param18;
  this.category_counts = param19;
  this.samples = param20;
}
function _M0TP27whr77219evaltrace11OverfitTask(param0, param1, param2, param3, param4, param5, param6) {
  this.task_id = param0;
  this.baseline_arm = param1;
  this.candidate_arm = param2;
  this.baseline_pass = param3;
  this.candidate_pass = param4;
  this.total_cases = param5;
  this.self_rounds = param6;
}
function _M0TP27whr77219evaltrace11AuditReport(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12) {
  this.total_lines = param0;
  this.total_records = param1;
  this.parse_error_count = param2;
  this.diagnostics = param3;
  this.overall_cases = param4;
  this.overall_passed = param5;
  this.overall_failed = param6;
  this.overall_pass_rate = param7;
  this.overall_categories = param8;
  this.arms = param9;
  this.comparison = param10;
  this.self_repair_regressions = param11;
  this.overfit_tasks = param12;
}
function _M0DTPB6ResultGdsE3Err(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGdsE3Err.prototype.$tag = 0;
function _M0DTPB6ResultGdsE2Ok(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGdsE2Ok.prototype.$tag = 1;
function _M0DTPB6ResultGRPB5ArrayGsEsE3Err(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGRPB5ArrayGsEsE3Err.prototype.$tag = 0;
function _M0DTPB6ResultGRPB5ArrayGsEsE2Ok(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGRPB5ArrayGsEsE2Ok.prototype.$tag = 1;
function _M0DTPB6ResultGRP27whr77219evaltrace15AttributionRulesE3Err(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGRP27whr77219evaltrace15AttributionRulesE3Err.prototype.$tag = 0;
function _M0DTPB6ResultGRP27whr77219evaltrace15AttributionRulesE2Ok(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGRP27whr77219evaltrace15AttributionRulesE2Ok.prototype.$tag = 1;
function _M0DTPB6ResultGOdsE3Err(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGOdsE3Err.prototype.$tag = 0;
function _M0DTPB6ResultGOdsE2Ok(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGOdsE2Ok.prototype.$tag = 1;
function _M0DTPB6ResultGOisE3Err(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGOisE3Err.prototype.$tag = 0;
function _M0DTPB6ResultGOisE2Ok(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGOisE2Ok.prototype.$tag = 1;
function _M0DTPB6ResultGOssE3Err(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGOssE3Err.prototype.$tag = 0;
function _M0DTPB6ResultGOssE2Ok(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGOssE2Ok.prototype.$tag = 1;
var _M0FP052String_24as_24_40moonbitlang_2fcore_2fbuiltin_2eShow = { method_0: _M0IP016_24default__implPB4Show6outputGsE, method_1: _M0IPC16string6StringPB4Show10to__string };
var _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger = { method_0: _M0IPB13StringBuilderPB6Logger13write__string, method_1: _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE, method_2: _M0IPB13StringBuilderPB6Logger11write__view, method_3: _M0IPB13StringBuilderPB6Logger11write__char, method_4: _M0IP016_24default__implPB6Logger28write__string__interpolationGRPB13StringBuilderE, method_5: _M0IP016_24default__implPB6Logger5writeGRPB13StringBuilderE };
var _M0FP049Int_24as_24_40moonbitlang_2fcore_2fbuiltin_2eShow = { method_0: _M0IP016_24default__implPB4Show6outputGiE, method_1: _M0IPC13int3IntPB4Show10to__string };
var _M0FPB18double__max__value = $i64_reinterpret_f64(9218868437227405311n);
var _M0FPB18double__min__value = $i64_reinterpret_f64(18442240474082181119n);
var _M0MPC16uint646UInt647mul__hiN4maskS550 = 4294967295n;
var _M0MPB4Iter4nextN6constrS589GUsiEE = 0;
var _M0MPB4Iter4nextN6constrS590GUsiEE = 0;
var _M0MPB4Iter4IterN6constrS617GUsiEE = 0;
var _M0FPC16double14not__a__number = $i64_reinterpret_f64(9221120237041090561n);
var _M0FPC16double8infinity = $i64_reinterpret_f64(9218868437227405312n);
var _M0FPC16double13neg__infinity = $i64_reinterpret_f64(18442240474082181120n);
var _M0FPC28internal7strconv15range__err__str = "value out of range";
var _M0FPC28internal7strconv16syntax__err__str = "invalid syntax";
var _M0FPC28internal7strconv17min__19digit__int = 1000000000000000000n;
var _M0FPC28internal7strconv27eisel__lemire__pow10__table = [18054884314459144840n, 1671618768450675795n, 11284302696536965525n, 1044761730281672372n, 14105378370671206906n, 5917638181279478369n, 17631722963339008632n, 16620419763454123769n, 11019826852086880395n, 10387762352158827356n, 13774783565108600494n, 8373016921771146291n, 17218479456385750618n, 1242899115359157055n, 10761549660241094136n, 5388497965526861063n, 13451937075301367670n, 6735622456908576329n, 16814921344126709587n, 17642900107990496220n, 10509325840079193492n, 8720969558280366185n, 13136657300098991865n, 10901211947850457732n, 16420821625123739831n, 18238200953240460069n, 10263013515702337394n, 18316404623416369399n, 12828766894627921743n, 13672133742415685941n, 16035958618284902179n, 12478481159592219522n, 10022474136428063862n, 5493207715531443249n, 12528092670535079827n, 16089881681269079869n, 15660115838168849784n, 15500666083158961933n, 9787572398855531115n, 9687916301974351208n, 12234465498569413894n, 7498209359040551106n, 15293081873211767368n, 149389661945913074n, 9558176170757354605n, 93368538716195671n, 11947720213446693256n, 4728396691822632493n, 14934650266808366570n, 5910495864778290617n, 9334156416755229106n, 8305745933913819539n, 11667695520944036383n, 1158810380537498616n, 14584619401180045478n, 15283571030954036982n, 18230774251475056848n, 9881091751837770420n, 11394233907171910530n, 6175682344898606512n, 14242792383964888162n, 16942974967978033949n, 17803490479956110203n, 11955346673117766628n, 11127181549972568877n, 5166248661484910190n, 13908976937465711096n, 11069496845283525642n, 17386221171832138870n, 13836871056604407053n, 10866388232395086794n, 4036358391950366504n, 13582985290493858492n, 14268820026792733938n, 16978731613117323115n, 17836025033490917422n, 10611707258198326947n, 8841672636718129437n, 13264634072747908684n, 6440404777470273892n, 16580792590934885855n, 8050505971837842365n, 10362995369334303659n, 11949095260039733334n, 12953744211667879574n, 10324683056622278764n, 16192180264584849468n, 3682481783923072647n, 10120112665365530917n, 11524923151806696212n, 12650140831706913647n, 571095884476206553n, 15812676039633642058n, 14548927910877421904n, 9882922524771026286n, 13704765962725776594n, 12353653155963782858n, 7907585416552444934n, 15442066444954728573n, 661109733835780360n, 9651291528096705358n, 2719036592861056677n, 12064114410120881697n, 12622167777931096654n, 15080143012651102122n, 1942651667131707105n, 9425089382906938826n, 5825843310384704845n, 11781361728633673532n, 16505676174835656864n, 14726702160792091916n, 2185351144835019464n, 18408377700990114895n, 2731688931043774330n, 11505236063118821809n, 8624834609543440812n, 14381545078898527261n, 15392729280356688919n, 17976931348623159077n, 5405853545163697437n, 11235582092889474423n, 5684501474941004850n, 14044477616111843029n, 2493940825248868159n, 17555597020139803786n, 7729112049988473103n, 10972248137587377366n, 9442381049670183593n, 13715310171984221708n, 2579604275232953683n, 17144137714980277135n, 3224505344041192104n, 10715086071862673209n, 8932844867666826921n, 13393857589828341511n, 15777742103010921555n, 16742321987285426889n, 15110491610336264040n, 10463951242053391806n, 2526528228819083169n, 13079939052566739757n, 12381532322878629770n, 16349923815708424697n, 1641857348316123500n, 10218702384817765435n, 12555375888766046947n, 12773377981022206794n, 11082533842530170780n, 15966722476277758493n, 4629795266307937667n, 9979201547673599058n, 5199465050656154994n, 12474001934591998822n, 15722703350174969551n, 15592502418239998528n, 10430007150863936130n, 9745314011399999080n, 6518754469289960081n, 12181642514249998850n, 8148443086612450102n, 15227053142812498563n, 962181821410786819n, 9516908214257811601n, 16742264702877599426n, 11896135267822264502n, 7092772823314835570n, 14870169084777830627n, 18089338065998320271n, 9293855677986144142n, 8999993282035256217n, 11617319597482680178n, 2026619565689294464n, 14521649496853350222n, 11756646493966393888n, 18152061871066687778n, 5472436080603216552n, 11345038669416679861n, 8031958568804398249n, 14181298336770849826n, 14651634229432885715n, 17726622920963562283n, 9091170749936331336n, 11079139325602226427n, 3376138709496513133n, 13848924157002783033n, 18055231442152805128n, 17311155196253478792n, 8733981247408842698n, 10819471997658424245n, 5458738279630526686n, 13524339997073030306n, 11435108867965546262n, 16905424996341287883n, 5070514048102157020n, 10565890622713304927n, 863228270850154185n, 13207363278391631158n, 14914093393844856443n, 16509204097989538948n, 9419244705451294746n, 10318252561243461842n, 15110399977761835024n, 12897815701554327303n, 9664627935347517973n, 16122269626942909129n, 7469098900757009562n, 10076418516839318205n, 16197401859041600736n, 12595523146049147757n, 6411694268519837208n, 15744403932561434696n, 12626303854077184414n, 9840252457850896685n, 7891439908798240259n, 12300315572313620856n, 14475985904425188227n, 15375394465392026070n, 18094982380531485284n, 9609621540870016294n, 6697677969404790399n, 12012026926087520367n, 17595469498610763806n, 15015033657609400459n, 17382650854836066854n, 9384396036005875287n, 8558313775058847832n, 11730495045007344109n, 6086206200396171886n, 14663118806259180136n, 12219443768922602761n, 18328898507823975170n, 15274304711153253452n, 11455561567389984481n, 14158126462898171311n, 14319451959237480602n, 3862600023340550427n, 17899314949046850752n, 14051622066030463842n, 11187071843154281720n, 8782263791269039901n, 13983839803942852150n, 10977829739086299876n, 17479799754928565188n, 4498915137003099037n, 10924874846830353242n, 12035193997481712706n, 13656093558537941553n, 5820620459997365075n, 17070116948172426941n, 11887461593424094248n, 10668823092607766838n, 9735506505103752857n, 13336028865759708548n, 2946011094524915263n, 16670036082199635685n, 3682513868156144079n, 10418772551374772303n, 4607414176811284001n, 13023465689218465379n, 1147581702586717097n, 16279332111523081723n, 15269535183515560084n, 10174582569701926077n, 7237616480483531100n, 12718228212127407596n, 13658706619031801779n, 15897785265159259495n, 17073383273789752224n, 9936115790724537184n, 17588393573759676996n, 12420144738405671481n, 3538747893490044629n, 15525180923007089351n, 9035120885289943691n, 9703238076879430844n, 12564479580947296663n, 12129047596099288555n, 15705599476184120828n, 15161309495124110694n, 15020313326802763131n, 9475818434452569184n, 4776009810824339053n, 11844773043065711480n, 5970012263530423816n, 14805966303832139350n, 7462515329413029771n, 9253728939895087094n, 52386062455755702n, 11567161174868858867n, 9288854614924470436n, 14458951468586073584n, 6999382250228200141n, 18073689335732591980n, 8749227812785250177n, 11296055834832869987n, 14691639419845557168n, 14120069793541087484n, 13752863256379558556n, 17650087241926359355n, 17191079070474448196n, 11031304526203974597n, 8438581409832836170n, 13789130657754968246n, 15159912780718433117n, 17236413322193710308n, 9726518939043265588n, 10772758326371068942n, 15302446373756816800n, 13465947907963836178n, 9904685930341245193n, 16832434884954795223n, 3157485376071780683n, 10520271803096747014n, 8890957387685944783n, 13150339753870933768n, 1890324697752655170n, 16437924692338667210n, 2362905872190818963n, 10273702932711667006n, 6088502188546649756n, 12842128665889583757n, 16833999772538088003n, 16052660832361979697n, 7207441660390446292n, 10032913020226237310n, 16033866083812498692n, 12541141275282796638n, 10818960567910847557n, 15676426594103495798n, 4300328673033783639n, 9797766621314684873n, 16522763475928278486n, 12247208276643356092n, 6818396289628184396n, 15309010345804195115n, 8522995362035230495n, 9568131466127621947n, 3021029092058325107n, 11960164332659527433n, 17611344420355070096n, 14950205415824409292n, 8179122470161673908n, 9343878384890255807n, 14335323580705822000n, 11679847981112819759n, 13307468457454889596n, 14599809976391024699n, 12022649553391224092n, 18249762470488780874n, 10416625923311642211n, 11406101544055488046n, 11122077220497164286n, 14257626930069360058n, 4679224488766679549n, 17822033662586700072n, 15072402647813125244n, 11138771039116687545n, 9420251654883203278n, 13923463798895859431n, 16387000587031392001n, 17404329748619824289n, 15872064715361852097n, 10877706092887390181n, 3002511419460075705n, 13597132616109237726n, 8364825292752482535n, 16996415770136547158n, 1232659579085827361n, 10622759856335341973n, 14605470292210805812n, 13278449820419177467n, 4421779809981343554n, 16598062275523971834n, 915538744049291538n, 10373788922202482396n, 5183897733458195115n, 12967236152753102995n, 6479872166822743894n, 16209045190941378744n, 3488154190101041964n, 10130653244338361715n, 2180096368813151227n, 12663316555422952143n, 16560178516298602746n, 15829145694278690179n, 16088537126945865529n, 9893216058924181362n, 7749492695127472003n, 12366520073655226703n, 463493832054564196n, 15458150092069033378n, 14414425345350368957n, 9661343807543145861n, 13620701859271368502n, 12076679759428932327n, 3190819268807046916n, 15095849699286165408n, 17823582141290972357n, 9434906062053853380n, 11139738838306857723n, 11793632577567316725n, 13924673547883572154n, 14742040721959145907n, 3570783879572301480n, 18427550902448932383n, 18298537904747540562n, 11517219314030582739n, 18354115218108294707n, 14396524142538228424n, 18330958004207980480n, 17995655178172785531n, 4466953431550423984n, 11247284486357990957n, 486002885505321038n, 14059105607947488696n, 5219189625309039202n, 17573882009934360870n, 6523987031636299002n, 10983676256208975543n, 17912549950054850588n, 13729595320261219429n, 17779001419141175331n, 17161994150326524287n, 8388693718644305452n, 10726246343954077679n, 12160462601793772764n, 13407807929942597099n, 10588892233814828051n, 16759759912428246374n, 8624429273841147159n, 10474849945267653984n, 778582277723329070n, 13093562431584567480n, 973227847154161338n, 16366953039480709350n, 1216534808942701673n, 10229345649675443343n, 14595392310871352257n, 12786682062094304179n, 13632554370161802418n, 15983352577617880224n, 12429006944274865118n, 9989595361011175140n, 7768129340171790699n, 12486994201263968925n, 9710161675214738374n, 15608742751579961156n, 16749388112445810871n, 9755464219737475723n, 1244995533423855986n, 12194330274671844653n, 15391302472061983695n, 15242912843339805817n, 5404070034795315907n, 9526820527087378635n, 14906758817815542202n, 11908525658859223294n, 14021762503842039848n, 14885657073574029118n, 8303831092947774002n, 9303535670983768199n, 578208414664970847n, 11629419588729710248n, 14557818573613377271n, 14536774485912137810n, 18197273217016721589n, 18170968107390172263n, 13523219484416126178n, 11356855067118857664n, 15369541205401160717n, 14196068833898572081n, 765182433041899281n, 17745086042373215101n, 5568164059729762005n, 11090678776483259438n, 5785945546544795205n, 13863348470604074297n, 16455803970035769814n, 17329185588255092872n, 6734696907262548556n, 10830740992659433045n, 4209185567039092847n, 13538426240824291306n, 9873167977226253963n, 16923032801030364133n, 3118087934678041646n, 10576895500643977583n, 4254647968387469981n, 13221119375804971979n, 706623942056949572n, 16526399219756214973n, 14718337982853350677n, 10328999512347634358n, 11504804248497038125n, 12911249390434542948n, 5157633273766521849n, 16139061738043178685n, 6447041592208152311n, 10086913586276986678n, 6335244004343789146n, 12608641982846233347n, 17142427042284512241n, 15760802478557791684n, 16816347784428252397n, 9850501549098619803n, 1286845328412881940n, 12313126936373274753n, 15443614715798266137n, 15391408670466593442n, 5469460339465668959n, 9619630419041620901n, 8030098730593431003n, 12024538023802026126n, 14649309431669176658n, 15030672529752532658n, 9088264752731695015n, 9394170331095332911n, 10291851488884697288n, 11742712913869166139n, 8253128342678483706n, 14678391142336457674n, 5704724409920716729n, 18347988927920572092n, 16354277549255671720n, 11467493079950357558n, 998051431430019017n, 14334366349937946947n, 10470936326142299579n, 17917957937422433684n, 8476984389250486570n, 11198723710889021052n, 14521487280136329914n, 13998404638611276315n, 18151859100170412392n, 17498005798264095394n, 18078137856785627587n, 10936253623915059621n, 15910522178918405146n, 13670317029893824527n, 6053094668365842720n, 17087896287367280659n, 2954682317029915496n, 10679935179604550411n, 17987577512639554849n, 13349918974505688014n, 17872785872372055657n, 16687398718132110018n, 13117610303610293764n, 10429624198832568761n, 12810192458183821506n, 13037030248540710952n, 2177682517447613171n, 16296287810675888690n, 2722103146809516464n, 10185179881672430431n, 6313000485183335694n, 12731474852090538039n, 3279564588051781713n, 15914343565113172548n, 17934513790346890853n, 9946464728195732843n, 1985699082112030975n, 12433080910244666053n, 16317181907922202431n, 15541351137805832567n, 6561419329620589327n, 9713344461128645354n, 11018416108653950185n, 12141680576410806693n, 4549648098962661924n, 15177100720513508366n, 10298746142130715309n, 9485687950320942729n, 1825030320404309164n, 11857109937901178411n, 6892973918932774359n, 14821387422376473014n, 4004531380238580045n, 9263367138985295633n, 16337890167931276240n, 11579208923731619542n, 6587304654631931588n, 14474011154664524427n, 17457502855144690293n, 18092513943330655534n, 17210192550503474962n, 11307821214581659709n, 6144684325637283947n, 14134776518227074636n, 12292541425473992838n, 17668470647783843295n, 15365676781842491048n, 11042794154864902059n, 16521077016292638761n, 13803492693581127574n, 16039660251938410547n, 17254365866976409468n, 10826203278068237376n, 10783978666860255917n, 15989749085647424168n, 13479973333575319897n, 6152128301777116498n, 16849966666969149871n, 12301846395648783526n, 10531229166855718669n, 14606183024921571560n, 13164036458569648337n, 4422670725869800738n, 16455045573212060421n, 10140024425764638826n, 10284403483257537763n, 8643358275316593218n, 12855504354071922204n, 6192511825718353619n, 16069380442589902755n, 7740639782147942024n, 10043362776618689222n, 2532056854628769813n, 12554203470773361527n, 12388443105140738074n, 15692754338466701909n, 10873867862998534689n, 9807971461541688693n, 9102010423587778132n, 12259964326927110866n, 15989199047912110569n, 15324955408658888583n, 10763126773035362404n, 9578097130411805364n, 13644483260788183358n, 11972621413014756705n, 17055604075985229198n, 14965776766268445882n, 7484447039699372786n, 9353610478917778676n, 9289465418239495895n, 11692013098647223345n, 11611831772799369869n, 14615016373309029182n, 679731660717048624n, 18268770466636286477n, 10073036612751086588n, 11417981541647679048n, 8601490892183123069n, 14272476927059598810n, 10751863615228903837n, 17840596158824498513n, 4216457482181353988n, 11150372599265311570n, 14164500972431816002n, 13937965749081639463n, 8482254178684994195n, 17422457186352049329n, 5991131704928854840n, 10889035741470030830n, 15273672361649004035n, 13611294676837538538n, 9868718415206479236n, 17014118346046923173n, 3112525982153323237n, 10633823966279326983n, 4251171748059520975n, 13292279957849158729n, 702278666647013314n, 16615349947311448411n, 5489534351736154547n, 10384593717069655257n, 1125115960621402640n, 12980742146337069071n, 6018080969204141204n, 16225927682921336339n, 2910915193077788601n, 10141204801825835211n, 17960223060169475539n, 12676506002282294014n, 17838592806784456520n, 15845632502852867518n, 13074868971625794843n, 9903520314283042199n, 3560107088838733872n, 12379400392853802748n, 18285191916330581053n, 15474250491067253436n, 4409745821703674700n, 9671406556917033397n, 11979463175419572495n, 12089258196146291747n, 1139270913992301907n, 15111572745182864683n, 15259146697772541096n, 9444732965739290427n, 7231123676894144233n, 11805916207174113034n, 4427218577690292387n, 14757395258967641292n, 14757395258967641292n, 9223372036854775808n, 0n, 11529215046068469760n, 0n, 14411518807585587200n, 0n, 18014398509481984000n, 0n, 11258999068426240000n, 0n, 14073748835532800000n, 0n, 17592186044416000000n, 0n, 10995116277760000000n, 0n, 13743895347200000000n, 0n, 17179869184000000000n, 0n, 10737418240000000000n, 0n, 13421772800000000000n, 0n, 16777216000000000000n, 0n, 10485760000000000000n, 0n, 13107200000000000000n, 0n, 16384000000000000000n, 0n, 10240000000000000000n, 0n, 12800000000000000000n, 0n, 16000000000000000000n, 0n, 10000000000000000000n, 0n, 12500000000000000000n, 0n, 15625000000000000000n, 0n, 9765625000000000000n, 0n, 12207031250000000000n, 0n, 15258789062500000000n, 0n, 9536743164062500000n, 0n, 11920928955078125000n, 0n, 14901161193847656250n, 0n, 9313225746154785156n, 4611686018427387904n, 11641532182693481445n, 5764607523034234880n, 14551915228366851806n, 11817445422220181504n, 18189894035458564758n, 5548434740920451072n, 11368683772161602973n, 17302829768357445632n, 14210854715202003717n, 7793479155164643328n, 17763568394002504646n, 14353534962383192064n, 11102230246251565404n, 4359273333062107136n, 13877787807814456755n, 5449091666327633920n, 17347234759768070944n, 2199678564482154496n, 10842021724855044340n, 1374799102801346560n, 13552527156068805425n, 1718498878501683200n, 16940658945086006781n, 6759809616554491904n, 10587911840678754238n, 6530724019560251392n, 13234889800848442797n, 17386777061305090048n, 16543612251060553497n, 7898413271349198848n, 10339757656912845935n, 16465723340661719040n, 12924697071141057419n, 15970468157399760896n, 16155871338926321774n, 15351399178322313216n, 10097419586828951109n, 4982938468024057856n, 12621774483536188886n, 10840359103457460224n, 15777218104420236108n, 4327076842467049472n, 9860761315262647567n, 11927795063396681728n, 12325951644078309459n, 10298057810818464256n, 15407439555097886824n, 8260886245095692416n, 9629649721936179265n, 5163053903184807760n, 12037062152420224081n, 11065503397408397604n, 15046327690525280101n, 18443565265187884909n, 9403954806578300063n, 13833071299956122020n, 11754943508222875079n, 12679653106517764621n, 14693679385278593849n, 11237880364719817872n, 18367099231598242312n, 212292400617608628n, 11479437019748901445n, 132682750386005392n, 14349296274686126806n, 4777539456409894645n, 17936620343357658507n, 15195296357367144114n, 11210387714598536567n, 7191217214140771119n, 14012984643248170709n, 4377335499248575995n, 17516230804060213386n, 10083355392488107898n, 10947644252537633366n, 10913783138732455340n, 13684555315672041708n, 4418856886560793367n, 17105694144590052135n, 5523571108200991709n, 10691058840368782584n, 10369760970266701674n, 13363823550460978230n, 12962201212833377092n, 16704779438076222788n, 6979379479186945558n, 10440487148797639242n, 13585484211346616781n, 13050608935997049053n, 7758483227328495169n, 16313261169996311316n, 14309790052588006865n, 10195788231247694572n, 18166990819722280098n, 12744735289059618216n, 4261994450943298507n, 15930919111324522770n, 5327493063679123134n, 9956824444577826731n, 7941369183226839863n, 12446030555722283414n, 5315025460606161924n, 15557538194652854267n, 15867153862612478214n, 9723461371658033917n, 7611128154919104931n, 12154326714572542396n, 14125596212076269068n, 15192908393215677995n, 17656995265095336336n, 9495567745759798747n, 8729779031470891258n, 11869459682199748434n, 6300537770911226168n, 14836824602749685542n, 17099044250493808518n, 9273015376718553464n, 6075216638131242420n, 11591269220898191830n, 7594020797664053025n, 14489086526122739788n, 269153960225290473n, 18111358157653424735n, 336442450281613091n, 11319598848533390459n, 7127805559067090038n, 14149498560666738074n, 4298070930406474644n, 17686873200833422592n, 14595960699862869113n, 11054295750520889120n, 9122475437414293195n, 13817869688151111400n, 11403094296767866494n, 17272337110188889250n, 14253867870959833118n, 10795210693868055781n, 13520353437777283602n, 13494013367335069727n, 3065383741939440791n, 16867516709168837158n, 17666787732706464701n, 10542197943230523224n, 6430056314514152534n, 13177747429038154030n, 8037570393142690668n, 16472184286297692538n, 823590954573587527n, 10295115178936057836n, 5126430365035880108n, 12868893973670072295n, 6408037956294850135n, 16086117467087590369n, 3398361426941174765n, 10053823416929743980n, 13653190937906703988n, 12567279271162179975n, 17066488672383379985n, 15709099088952724969n, 16721424822051837077n, 9818186930595453106n, 3533361486141316317n, 12272733663244316382n, 13640073894531421205n, 15340917079055395478n, 7826720331309500698n, 9588073174409622174n, 280014188641050032n, 11985091468012027717n, 9573389772656088348n, 14981364335015034646n, 16578423234247498339n, 9363352709384396654n, 5749828502977298558n, 11704190886730495817n, 16410657665576399005n, 14630238608413119772n, 6678264026688335045n, 18287798260516399715n, 8347830033360418806n, 11429873912822749822n, 2911550761636567802n, 14287342391028437277n, 12862810488900485560n, 17859177988785546597n, 2243455055843443238n, 11161986242990966623n, 3708002419115845976n, 13952482803738708279n, 23317005467419566n, 17440603504673385348n, 13864204312116438170n, 10900377190420865842n, 17888499731927549664n, 13625471488026082303n, 13137252628054661272n, 17031839360032602879n, 11809879766640938686n, 10644899600020376799n, 14298703881791668535n, 13306124500025470999n, 13261693833812197764n, 16632655625031838749n, 11965431273837859301n, 10395409765644899218n, 9784237555362356015n, 12994262207056124023n, 3006924907348169211n, 16242827758820155028n, 17593714189467375226n, 10151767349262596893n, 1772699331562333708n, 12689709186578246116n, 6827560182880305039n, 15862136483222807645n, 8534450228600381299n, 9913835302014254778n, 7639874402088932264n, 12392294127517818473n, 326470965756389522n, 15490367659397273091n, 5019774725622874806n, 9681479787123295682n, 831516194300602802n, 12101849733904119602n, 10262767279730529310n, 15127312167380149503n, 3605087062808385830n, 9454570104612593439n, 9170708441896323000n, 11818212630765741799n, 6851699533943015846n, 14772765788457177249n, 3952938399001381903n, 9232978617785735780n, 13999801545444333449n, 11541223272232169725n, 17499751931805416812n, 14426529090290212157n, 8039631859474607303n, 18033161362862765196n, 14661225842770647033n, 11270725851789228247n, 18386638188586430203n, 14088407314736535309n, 18371611717305649850n, 17610509143420669137n, 9129456591349898601n, 11006568214637918210n, 17235125415662156385n, 13758210268297397763n, 12320534732722919674n, 17197762835371747204n, 10788982397476261688n, 10748601772107342002n, 15966486035277439363n, 13435752215134177503n, 10734735507242023396n, 16794690268917721879n, 8806733365625141341n, 10496681418073576174n, 12421737381156795194n, 13120851772591970218n, 6303799689591218185n, 16401064715739962772n, 17103121648843798539n, 10250665447337476733n, 1466078993672598279n, 12813331809171845916n, 6444284760518135752n, 16016664761464807395n, 8055355950647669691n, 10010415475915504622n, 2728754459941099604n, 12513019344894380777n, 12634315111781150314n, 15641274181117975972n, 1957835834444274180n, 9775796363198734982n, 10447019433382447170n, 12219745453998418728n, 3835402254873283155n, 15274681817498023410n, 4794252818591603944n, 9546676135936264631n, 7608094030047140369n, 11933345169920330789n, 4898431519131537557n, 14916681462400413486n, 10734725417341809851n, 9322925914000258429n, 2097517367411243253n, 11653657392500323036n, 7233582727691441970n, 14567071740625403795n, 9041978409614302462n, 18208839675781754744n, 6690786993590490174n, 11380524797363596715n, 4181741870994056359n, 14225655996704495894n, 615491320315182544n, 17782069995880619867n, 9992736187248753989n, 11113793747425387417n, 3939617107816777291n, 13892242184281734271n, 9536207403198359517n, 17365302730352167839n, 7308573235570561493n, 10853314206470104899n, 11485387299872682789n, 13566642758087631124n, 9745048106413465582n, 16958303447609538905n, 12181310133016831978n, 10598939654755961816n, 695789805494438130n, 13248674568444952270n, 869737256868047663n, 16560843210556190337n, 10310543607939835386n, 10350527006597618960n, 17973304801030866876n, 12938158758247023701n, 4019886927579031980n, 16172698447808779626n, 9636544677901177879n, 10107936529880487266n, 10634526442115624078n, 12634920662350609083n, 4069786015789754290n, 15793650827938261354n, 475546501309804958n, 9871031767461413346n, 4908902581746016003n, 12338789709326766682n, 15359500264037295811n, 15423487136658458353n, 9976003293191843956n, 9639679460411536470n, 17764217104313372233n, 12049599325514420588n, 12981899343536939483n, 15061999156893025735n, 16227374179421174354n, 9413749473058141084n, 17059637889779315827n, 11767186841322676356n, 2877803288514593168n, 14708983551653345445n, 3597254110643241460n, 18386229439566681806n, 9108253656731439729n, 11491393399729176129n, 1080972517029761926n, 14364241749661470161n, 5962901664714590312n, 17955302187076837701n, 12065313099320625794n, 11222063866923023563n, 9846663696289085073n, 14027579833653779454n, 7696643601933968437n, 17534474792067224318n, 397432465562684739n, 10959046745042015198n, 14083453346258841674n, 13698808431302518998n, 8380944645968776284n, 17123510539128148748n, 1252808770606194547n, 10702194086955092967n, 10006377518483647400n, 13377742608693866209n, 7896285879677171346n, 16722178260867332761n, 14482043368023852087n, 10451361413042082976n, 2133748077373825698n, 13064201766302603720n, 2667185096717282123n, 16330252207878254650n, 3333981370896602653n, 10206407629923909156n, 6695424375237764562n, 12758009537404886445n, 8369280469047205703n, 15947511921756108056n, 15073286604736395033n, 9967194951097567535n, 9420804127960246895n, 12458993688871959419n, 7164319141522920715n, 15573742111089949274n, 4343712908476262990n, 9733588819431218296n, 7326506586225052273n, 12166986024289022870n, 9158133232781315341n, 15208732530361278588n, 2224294504121868368n, 9505457831475799117n, 10613556101930943538n, 11881822289344748896n, 17878631145841067327n, 14852277861680936121n, 3901544858591782542n, 9282673663550585075n, 13967680582688333849n, 11603342079438231344n, 12847914709933029407n, 14504177599297789180n, 16059893387416286759n, 18130221999122236476n, 1628122660560806833n, 11331388749451397797n, 10240948699705280078n, 14164235936814247246n, 17412871893058988002n, 17705294921017809058n, 12542717829468959195n, 11065809325636130661n, 12450884661845487401n, 13832261657045163327n, 1728547772024695539n, 17290327071306454158n, 15995742770313033136n, 10806454419566533849n, 5385653213018257806n, 13508068024458167311n, 11343752534700210161n, 16885085030572709139n, 9568004649947874797n, 10553178144107943212n, 3674159897003727796n, 13191472680134929015n, 4592699871254659745n, 16489340850168661269n, 1129188820640936778n, 10305838031355413293n, 3011586022114279438n, 12882297539194266616n, 8376168546070237202n, 16102871923992833270n, 10470210682587796502n, 10064294952495520794n, 1932195658189984910n, 12580368690619400992n, 11638616609592256945n, 15725460863274251240n, 14548270761990321182n, 9828413039546407025n, 9092669226243950738n, 12285516299433008781n, 15977522551232326327n, 15356895374291260977n, 6136845133758244197n, 9598059608932038110n, 15364743254667372383n, 11997574511165047638n, 9982557031479439671n, 14996968138956309548n, 3254824252494523781n, 9373105086847693467n, 11257637194663853171n, 11716381358559616834n, 9460360474902428559n, 14645476698199521043n, 2602078556773259891n, 18306845872749401303n, 17087656251248738576n, 11441778670468375814n, 17597314184671543466n, 14302223338085469768n, 12773270693984653525n, 17877779172606837210n, 15966588367480816906n, 11173611982879273256n, 14590803748102898470n, 13967014978599091570n, 18238504685128623088n, 17458768723248864463n, 13574758819556003052n, 10911730452030540289n, 15401753289863583763n, 13639663065038175362n, 5417133557047315992n, 17049578831297719202n, 15994788983163920798n, 10655986769561074501n, 14608429132904838403n, 13319983461951343127n, 4425478360848884291n, 16649979327439178909n, 920161932633717460n, 10406237079649486818n, 2880944217109767365n, 13007796349561858522n, 12824552308241985014n, 16259745436952323153n, 6807318348447705459n, 10162340898095201970n, 15783789013848285672n, 12702926122619002463n, 10506364230455581282n, 15878657653273753079n, 8521269269642088699n, 9924161033296095674n, 12243322321167387293n, 12405201291620119593n, 6080780864604458308n, 15506501614525149491n, 12212662099182960789n, 9691563509078218432n, 5327070802775656541n, 12114454386347773040n, 6658838503469570676n, 15143067982934716300n, 8323548129336963345n, 9464417489334197687n, 14425589617690377899n, 11830521861667747109n, 13420301003685584469n, 14788152327084683887n, 2940318199324816875n, 9242595204427927429n, 8755227902219092403n, 11553244005534909286n, 15555720896201253407n, 14441555006918636608n, 10221279083396790951n, 18051943758648295760n, 12776598854245988689n, 11282464849155184850n, 7985374283903742931n, 14103081061443981063n, 758345818024902856n, 17628851326804976328n, 14782990327813292282n, 11018032079253110205n, 9239368954883307676n, 13772540099066387756n, 16160897212031522499n, 17215675123832984696n, 1754377441329851508n, 10759796952395615435n, 1096485900831157192n, 13449746190494519293n, 15205665431321110202n, 16812182738118149117n, 5172023733869224041n, 10507614211323843198n, 5538357842881958977n, 13134517764154803997n, 16146319340457224530n, 16418147205193504997n, 6347841120289366950n, 10261342003245940623n, 6273243709394548296n, 12826677504057425779n, 3229868618315797466n, 16033346880071782223n, 17872393828176910545n, 10020841800044863889n, 18087775170251650946n, 12526052250056079862n, 8774660907532399971n, 15657565312570099828n, 1744954097560724156n, 9785978320356312392n, 10313968347830228405n, 12232472900445390490n, 12892460434787785506n, 15290591125556738113n, 6892203506629956075n, 9556619453472961320n, 15836842237712192307n, 11945774316841201651n, 1349308723430688768n, 14932217896051502063n, 15521693959570524672n, 9332636185032188789n, 16618587752372659776n, 11665795231290235987n, 6938176635183661008n, 14582244039112794984n, 4061034775552188356n, 18227805048890993730n, 5076293469440235445n, 11392378155556871081n, 7784369436827535057n, 14240472694446088851n, 14342147814461806725n, 17800590868057611064n, 13315998749649870503n, 11125369292536006915n, 8322499218531169064n, 13906711615670008644n, 5791438004736573426n, 17383389519587510805n, 7239297505920716783n, 10864618449742194253n, 6830403950414141941n, 13580773062177742816n, 13149690956445065330n, 16975966327722178520n, 16437113695556331663n, 10609978954826361575n, 10273196059722707289n, 13262473693532951969n, 8229809056225996208n, 16578092116916189961n, 14898947338709883164n, 10361307573072618726n, 2394313059052595121n, 12951634466340773407n, 12216263360670519709n, 16189543082925966759n, 10658643182410761733n, 10118464426828729224n, 13579181016647807939n, 12648080533535911530n, 16973976270809759924n, 15810100666919889413n, 11994098301657424097n, 9881312916824930883n, 9802154447749584012n, 12351641146031163604n, 7641007041259592112n, 15439551432538954505n, 9551258801574490140n, 9649719645336846565n, 17498751797052526097n, 12062149556671058207n, 8038381691033493909n, 15077686945838822759n, 5436291095364479483n];
var _M0FPC28internal7strconv12double__info = new _M0TPC28internal7strconv9FloatInfo(52, 11, -1023);
var _M0FPC28internal7strconv25min__exponent__fast__path = 18446744073709551594n;
var _M0FPC28internal7strconv25max__exponent__fast__path = 22n;
var _M0FPC28internal7strconv36max__exponent__disguised__fast__path = 37n;
var _M0FPC28internal7strconv25max__mantissa__fast__path = 9007199254740992n;
var _M0FPC28internal7strconv6powtab = [1, 3, 6, 9, 13, 16, 19, 23, 26, 29, 33, 36, 39, 43, 46, 49, 53, 56, 59];
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2030 = { _0: 0, _1: "" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2031 = { _0: 1, _1: "5" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2032 = { _0: 1, _1: "25" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2033 = { _0: 1, _1: "125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2034 = { _0: 2, _1: "625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2035 = { _0: 2, _1: "3125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2036 = { _0: 2, _1: "15625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2037 = { _0: 3, _1: "78125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2038 = { _0: 3, _1: "390625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2039 = { _0: 3, _1: "1953125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2040 = { _0: 4, _1: "9765625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2041 = { _0: 4, _1: "48828125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2042 = { _0: 4, _1: "244140625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2043 = { _0: 4, _1: "1220703125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2044 = { _0: 5, _1: "6103515625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2045 = { _0: 5, _1: "30517578125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2046 = { _0: 5, _1: "152587890625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2047 = { _0: 6, _1: "762939453125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2048 = { _0: 6, _1: "3814697265625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2049 = { _0: 6, _1: "19073486328125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2050 = { _0: 7, _1: "95367431640625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2051 = { _0: 7, _1: "476837158203125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2052 = { _0: 7, _1: "2384185791015625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2053 = { _0: 7, _1: "11920928955078125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2054 = { _0: 8, _1: "59604644775390625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2055 = { _0: 8, _1: "298023223876953125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2056 = { _0: 8, _1: "1490116119384765625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2057 = { _0: 9, _1: "7450580596923828125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2058 = { _0: 9, _1: "37252902984619140625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2059 = { _0: 9, _1: "186264514923095703125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2060 = { _0: 10, _1: "931322574615478515625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2061 = { _0: 10, _1: "4656612873077392578125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2062 = { _0: 10, _1: "23283064365386962890625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2063 = { _0: 10, _1: "116415321826934814453125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2064 = { _0: 11, _1: "582076609134674072265625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2065 = { _0: 11, _1: "2910383045673370361328125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2066 = { _0: 11, _1: "14551915228366851806640625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2067 = { _0: 12, _1: "72759576141834259033203125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2068 = { _0: 12, _1: "363797880709171295166015625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2069 = { _0: 12, _1: "1818989403545856475830078125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2070 = { _0: 13, _1: "9094947017729282379150390625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2071 = { _0: 13, _1: "45474735088646411895751953125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2072 = { _0: 13, _1: "227373675443232059478759765625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2073 = { _0: 13, _1: "1136868377216160297393798828125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2074 = { _0: 14, _1: "5684341886080801486968994140625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2075 = { _0: 14, _1: "28421709430404007434844970703125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2076 = { _0: 14, _1: "142108547152020037174224853515625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2077 = { _0: 15, _1: "710542735760100185871124267578125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2078 = { _0: 15, _1: "3552713678800500929355621337890625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2079 = { _0: 15, _1: "17763568394002504646778106689453125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2080 = { _0: 16, _1: "88817841970012523233890533447265625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2081 = { _0: 16, _1: "444089209850062616169452667236328125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2082 = { _0: 16, _1: "2220446049250313080847263336181640625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2083 = { _0: 16, _1: "11102230246251565404236316680908203125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2084 = { _0: 17, _1: "55511151231257827021181583404541015625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2085 = { _0: 17, _1: "277555756156289135105907917022705078125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2086 = { _0: 17, _1: "1387778780781445675529539585113525390625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2087 = { _0: 18, _1: "6938893903907228377647697925567626953125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2088 = { _0: 18, _1: "34694469519536141888238489627838134765625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2089 = { _0: 18, _1: "173472347597680709441192448139190673828125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2090 = { _0: 19, _1: "867361737988403547205962240695953369140625" };
var _M0FPC28internal7strconv19left__shift__cheats = [_M0FPC28internal7strconv19left__shift__cheatsN5tupleS2030, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2031, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2032, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2033, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2034, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2035, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2036, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2037, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2038, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2039, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2040, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2041, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2042, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2043, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2044, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2045, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2046, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2047, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2048, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2049, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2050, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2051, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2052, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2053, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2054, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2055, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2056, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2057, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2058, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2059, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2060, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2061, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2062, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2063, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2064, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2065, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2066, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2067, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2068, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2069, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2070, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2071, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2072, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2073, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2074, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2075, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2076, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2077, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2078, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2079, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2080, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2081, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2082, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2083, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2084, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2085, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2086, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2087, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2088, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2089, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2090];
var _M0FPC28internal7strconv10int__pow10 = [1n, 10n, 100n, 1000n, 10000n, 100000n, 1000000n, 10000000n, 100000000n, 1000000000n, 10000000000n, 100000000000n, 1000000000000n, 10000000000000n, 100000000000000n, 1000000000000000n];
var _M0FPC28internal7strconv5table = [1, 10, 100, 1000, 10000, 100000, 1000000, 10000000, 100000000, 1000000000, 10000000000, 100000000000, 1e+012, 1e+013, 1e+014, 1e+015, 1e+016, 1e+017, 1e+018, 1e+019, 1e+020, 1e+021, 1e+022, 0, 0, 0, 0, 0, 0, 0, 0, 0];
var _M0FPC28internal7strconv12checked__mulN6constrS2256 = 0n;
var _M0FPC14json4null = _M0DTPC14json4Json4Null__;
var _M0FPC14json17int__pow10__table = [1n, 10n, 100n, 1000n, 10000n, 100000n, 1000000n, 10000000n, 100000000n, 1000000000n, 10000000000n, 100000000000n, 1000000000000n, 10000000000000n, 100000000000000n, 1000000000000000n];
var _M0FPC14json12pow10__table = [1, 10, 100, 1000, 10000, 100000, 1000000, 10000000, 100000000, 1000000000, 10000000000, 100000000000, 1e+012, 1e+013, 1e+014, 1e+015, 1e+016, 1e+017, 1e+018, 1e+019, 1e+020, 1e+021, 1e+022, 0, 0, 0, 0, 0, 0, 0, 0, 0];
var _M0FPC14json12checked__mulN6constrS2550 = 0n;
var _M0FP27whr77219evaltrace12wilson__ci95N6recordS3055 = new _M0TP27whr77219evaltrace14WilsonInterval(0, 0);
var _M0MP27whr77219evaltrace10GatePolicy19recommended_2einnerN6constrS4257 = new _M0DTPC16option6OptionGdE4Some(0.8);
var _M0MP27whr77219evaltrace10GatePolicy19recommended_2einnerN6constrS4258 = 2;
var _M0MP27whr77219evaltrace10GatePolicy19recommended_2einnerN6constrS4259 = new _M0DTPC16option6OptionGdE4Some(0.05);
var _M0MP27whr77219evaltrace10GatePolicy19recommended_2einnerN6constrS4260 = 0;
var _M0FP27whr77219evaltrace23sample__ablation__jsonlN6recordS3120 = new _M0TPC16string10StringView("\n", 0, 1);
var _M0FP27whr77219evaltrace14evaluate__gateN6recordS4288 = new _M0TP27whr77219evaltrace13GateViolation("dataset_non_empty", "0 arms", ">= 1 arm", "cannot verify arm-level gate thresholds on an empty trace dataset");
var _M0FPC28internal7strconv17parse__scientificN8exp__numS2128 = 0n;
var _M0FPB4seed = _M0FPB12random__seed();
var _M0MP27whr77219evaltrace7RuleSet7defaultN6constrS3169 = 10;
var _M0MP27whr77219evaltrace7RuleSet7defaultN6constrS3170 = 11;
var _M0MP27whr77219evaltrace7RuleSet7defaultN6constrS3171 = 12;
var _M0MP27whr77219evaltrace7RuleSet7defaultN6constrS3172 = 13;
var _M0MP27whr77219evaltrace7RuleSet7defaultN6constrS3173 = 14;
var _M0MP27whr77219evaltrace7RuleSet7defaultN6constrS3174 = 20;
var _M0MP27whr77219evaltrace7RuleSet7defaultN6constrS3175 = 21;
var _M0MP27whr77219evaltrace7RuleSet7defaultN6constrS3176 = 22;
var _M0MP27whr77219evaltrace7RuleSet7defaultN6constrS3177 = 23;
var _M0MP27whr77219evaltrace7RuleSet7defaultN6constrS3178 = 24;
var _M0MP27whr77219evaltrace7RuleSet7defaultN6constrS3179 = 24;
var _M0MP27whr77219evaltrace7RuleSet7defaultN6constrS3180 = 25;
var _M0MP27whr77219evaltrace7RuleSet7defaultN6constrS3181 = 26;
var _M0MP27whr77219evaltrace7RuleSet7defaultN6constrS3182 = 27;
var _M0MP27whr77219evaltrace7RuleSet7defaultN6constrS3183 = 28;
var _M0MP27whr77219evaltrace7RuleSet7defaultN6constrS3184 = 29;
var _M0MP27whr77219evaltrace7RuleSet7defaultN6constrS3185 = 29;
var _M0MP27whr77219evaltrace7RuleSet7defaultN6constrS3186 = 30;
var _M0MP27whr77219evaltrace7RuleSet7defaultN6constrS3187 = 31;
var _M0MP27whr77219evaltrace7RuleSet7defaultN6constrS3188 = 32;
var _M0MP27whr77219evaltrace7RuleSet7defaultN6constrS3189 = 33;
var _M0MP27whr77219evaltrace7RuleSet7defaultN6constrS3190 = 34;
var _M0MP27whr77219evaltrace7RuleSet7defaultN6constrS3191 = 35;
var _M0MP27whr77219evaltrace7RuleSet7defaultN6constrS3192 = 36;
var _M0MP27whr77219evaltrace7RuleSet7defaultN6constrS3193 = 36;
var _M0MP27whr77219evaltrace7RuleSet7defaultN6constrS3194 = 37;
var _M0MP27whr77219evaltrace7RuleSet7defaultN6constrS3195 = 38;
var _M0MP27whr77219evaltrace7RuleSet7defaultN6constrS3196 = 39;
var _M0MP27whr77219evaltrace7RuleSet7defaultN6constrS3197 = "missing_file";
var _M0MP27whr77219evaltrace7RuleSet7defaultN6constrS3198 = "missing_file";
var _M0MP27whr77219evaltrace7RuleSet7defaultN6constrS3199 = "missing_file";
var _M0MP27whr77219evaltrace7RuleSet7defaultN6constrS3200 = "missing_file";
var _M0MP27whr77219evaltrace7RuleSet7defaultN6constrS3201 = "missing_file";
var _M0MP27whr77219evaltrace7RuleSet7defaultN6constrS3202 = 55;
var _M0MP27whr77219evaltrace7RuleSet7defaultN6constrS3203 = 56;
var _M0MP27whr77219evaltrace7RuleSet7defaultN6constrS3204 = "missing_file";
var _M0MP27whr77219evaltrace7RuleSet7defaultN6constrS3205 = "missing_file";
var _M0MP27whr77219evaltrace7RuleSet7defaultN6constrS3206 = "missing_file";
var _M0MP27whr77219evaltrace7RuleSet7defaultN6constrS3207 = 60;
var _M0MPC16string6String4trimN6recordS1186 = new _M0TPC16string10StringView("\t\n\r ", 0, 4);
var _M0FP27whr77219evaltrace23parse__rule__field__strN6constrS4880 = new _M0DTPB6ResultGRP27whr77219evaltrace9RuleFieldsE2Ok(0);
var _M0FP27whr77219evaltrace23parse__rule__field__strN6constrS4881 = new _M0DTPB6ResultGRP27whr77219evaltrace9RuleFieldsE2Ok(1);
var _M0FP27whr77219evaltrace23parse__rule__field__strN6constrS4882 = new _M0DTPB6ResultGRP27whr77219evaltrace9RuleFieldsE2Ok(2);
var _M0FP27whr77219evaltrace23parse__rule__field__strN6constrS4883 = new _M0DTPB6ResultGRP27whr77219evaltrace9RuleFieldsE2Ok(3);
var _M0FP27whr77219evaltrace21parse__match__op__strN6constrS4887 = new _M0DTPB6ResultGRP27whr77219evaltrace7MatchOpsE2Ok(0);
var _M0FP27whr77219evaltrace21parse__match__op__strN6constrS4888 = new _M0DTPB6ResultGRP27whr77219evaltrace7MatchOpsE2Ok(1);
var _M0FP27whr77219evaltrace21parse__match__op__strN6constrS4889 = new _M0DTPB6ResultGRP27whr77219evaltrace7MatchOpsE2Ok(2);
var _M0FP27whr77219evaltrace21parse__match__op__strN6constrS4890 = new _M0DTPB6ResultGRP27whr77219evaltrace7MatchOpsE2Ok(3);
var _M0FP27whr77219evaltrace20parse__category__strN6constrS4871 = new _M0DTPB6ResultGRP27whr77219evaltrace15FailureCategorysE2Ok(0);
var _M0FP27whr77219evaltrace20parse__category__strN6constrS4872 = new _M0DTPB6ResultGRP27whr77219evaltrace15FailureCategorysE2Ok(1);
var _M0FP27whr77219evaltrace20parse__category__strN6constrS4873 = new _M0DTPB6ResultGRP27whr77219evaltrace15FailureCategorysE2Ok(2);
var _M0FP27whr77219evaltrace20parse__category__strN6constrS4874 = new _M0DTPB6ResultGRP27whr77219evaltrace15FailureCategorysE2Ok(3);
var _M0FP27whr77219evaltrace20parse__category__strN6constrS4875 = new _M0DTPB6ResultGRP27whr77219evaltrace15FailureCategorysE2Ok(4);
var _M0FP27whr77219evaltrace20parse__category__strN6constrS4876 = new _M0DTPB6ResultGRP27whr77219evaltrace15FailureCategorysE2Ok(5);
var _M0FP27whr77219evaltrace20parse__ruleset__jsonN6constrS5002 = new _M0DTPB6ResultGRP27whr77219evaltrace7RuleSetsE3Err("rules config root must be a JSON object");
var _M0FP27whr77219evaltrace20parse__ruleset__jsonN6constrS5003 = new _M0DTPB6ResultGRP27whr77219evaltrace7RuleSetsE3Err("field `extends_default` must be a boolean");
var _M0FP27whr77219evaltrace20parse__ruleset__jsonN6constrS5004 = new _M0DTPB6ResultGRP27whr77219evaltrace7RuleSetsE3Err("field `detect_peer_overfit` must be a boolean");
var _M0FP27whr77219evaltrace20parse__ruleset__jsonN6constrS5005 = new _M0DTPB6ResultGRP27whr77219evaltrace7RuleSetsE3Err("field `rules` must be an array of rule objects");
var _M0FP37whr77219evaltrace7js__api22get__opt__max__samplesN6constrS5230 = new _M0DTPB6ResultGisE2Ok(8);
var _M0FP37whr77219evaltrace7js__api22get__opt__max__samplesN6constrS5231 = new _M0DTPB6ResultGisE3Err("field `max_samples` must be an integer");
var _M0FP37whr77219evaltrace7js__api22get__opt__max__samplesN6constrS5232 = new _M0DTPB6ResultGisE3Err("field `max_samples` must be in [0, 1000]");
var _M0FP37whr77219evaltrace7js__api22get__opt__max__samplesN6constrS5233 = new _M0DTPB6ResultGisE3Err("field `max_samples` must be an integer");
var _M0FP37whr77219evaltrace7js__api17normalize__formatN6constrS5194 = "html";
var _M0FP37whr77219evaltrace7js__api17normalize__formatN6constrS5195 = "md";
var _M0FP37whr77219evaltrace7js__api17normalize__formatN6constrS5196 = "json";
var _M0FP37whr77219evaltrace7js__api17normalize__formatN6constrS5197 = "text";
var _M0FP37whr77219evaltrace7js__api17normalize__formatN6constrS5198 = "csv";
var _M0FP37whr77219evaltrace7js__api17normalize__formatN6constrS5199 = "comparison_csv";
var _M0FP37whr77219evaltrace7js__api17normalize__formatN6constrS5200 = "samples_csv";
var _M0FP37whr77219evaltrace7js__api17normalize__formatN6constrS5201 = "junit";
var _M0FP37whr77219evaltrace7js__api17normalize__formatN6constrS5202 = "none";
var _M0FP27whr77219evaltrace15json__get__boolN6constrS4069 = true;
var _M0FP27whr77219evaltrace15json__get__boolN6constrS4070 = false;
var _M0FP27whr77219evaltrace23json__get__pass__statusN6constrS4110 = true;
var _M0FP27whr77219evaltrace23json__get__pass__statusN6constrS4111 = false;
var _M0FP27whr77219evaltrace24json__get__nonneg__int64N6constrS4084 = 0n;
var _M0FP27whr77219evaltrace24json__get__nonneg__int64N6constrS4085 = 2147483647n;
var _M0FP27whr77219evaltrace21parse__record__objectN6constrS4157 = new _M0DTPB6ResultGRP27whr77219evaltrace11TraceRecordsE3Err("missing required identifier field `task_id` (or `instance_id` / `id`)");
var _M0MPC16string10StringView4findN6constrS814 = 0;
var _M0FP27whr77219evaltrace39explain__classification__sorted_2einnerN5tupleS3235 = { _0: 1, _1: "peer_drop_path_overfit" };
var _M0FP27whr77219evaltrace39explain__classification__sorted_2einnerN5tupleS3236 = { _0: 3, _1: "unhandled_error" };
var _M0FP27whr77219evaltrace39explain__classification__sorted_2einnerN5tupleS3237 = { _0: 2, _1: "default_logic_or_boundary" };
var _M0FP27whr77219evaltrace25parse__gate__policy__jsonN6constrS5097 = new _M0DTPB6ResultGRP27whr77219evaltrace10GatePolicysE3Err("gate policy config root must be a JSON object");
var _M0FP27whr77219evaltrace25parse__gate__policy__jsonN6constrS5098 = new _M0DTPB6ResultGRP27whr77219evaltrace10GatePolicysE3Err("field `base` must be a string");
var _M0FP27whr77219evaltrace25parse__gate__policy__jsonN6constrS5099 = new _M0DTPB6ResultGRP27whr77219evaltrace10GatePolicysE3Err("field `target_arm` must be a non-empty string or null");
var _M0FP27whr77219evaltrace25parse__gate__policy__jsonN6constrS5100 = new _M0DTPB6ResultGRP27whr77219evaltrace10GatePolicysE3Err("field `max_p95_latency_sec` must be >= 0.0");
var _M0FP27whr77219evaltrace20slice__rule__patternN6recordS3310 = new _M0TPC16string10StringView("...", 0, 3);
function _M0MPC16string10StringView12unsafe__view(self, start, end) {
  return new _M0TPC16string10StringView(self.str, self.start + start | 0, self.start + end | 0);
}
function _M0FPB13consume4__acc(acc, input) {
  const _p = (acc >>> 0) + ((Math.imul(input, -1028477379) | 0) >>> 0) | 0;
  return Math.imul(_p << 17 | (_p >>> 15 | 0), 668265263) | 0;
}
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRP27whr77219evaltrace13FailureSampleEE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        const _tmp$2 = dst_offset + i | 0;
        const _tmp$3 = src_offset + i | 0;
        if (_tmp$2 >>> 0 < dst.length) {
          dst[_tmp$2] = _tmp$3 >>> 0 < src.length ? src[_tmp$3] : $oob();
        } else {
          $oob();
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp = len - 1 | 0;
    let _tmp$2 = len > 0;
    while (true) {
      const i = _tmp;
      const _more = _tmp$2;
      if (_more) {
        const _tmp$3 = dst_offset + i | 0;
        const _tmp$4 = src_offset + i | 0;
        if (_tmp$3 >>> 0 < dst.length) {
          dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
        } else {
          $oob();
        }
        _tmp = i - 1 | 0;
        _tmp$2 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGdEE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        const _tmp$2 = dst_offset + i | 0;
        const _tmp$3 = src_offset + i | 0;
        if (_tmp$2 >>> 0 < dst.length) {
          dst[_tmp$2] = _tmp$3 >>> 0 < src.length ? src[_tmp$3] : $oob();
        } else {
          $oob();
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp = len - 1 | 0;
    let _tmp$2 = len > 0;
    while (true) {
      const i = _tmp;
      const _more = _tmp$2;
      if (_more) {
        const _tmp$3 = dst_offset + i | 0;
        const _tmp$4 = src_offset + i | 0;
        if (_tmp$3 >>> 0 < dst.length) {
          dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
        } else {
          $oob();
        }
        _tmp = i - 1 | 0;
        _tmp$2 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPB18UninitializedArray12unsafe__blitGRP27whr77219evaltrace9TaskDeltaE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRP27whr77219evaltrace13FailureSampleEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray12unsafe__blitGdE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGdEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGRP27whr77219evaltrace9TaskDeltaE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGRP27whr77219evaltrace9TaskDeltaE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGdE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGdE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB13StringBuilder13write__objectGiE(self, obj) {
  _M0IP016_24default__implPB4Show6outputGiE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPB13StringBuilder13write__objectGsE(self, obj) {
  _M0IP016_24default__implPB4Show6outputGsE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPB13StringBuilder13write__objectGdE(self, obj) {
  _M0IP016_24default__implPB4Show6outputGdE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGRP27whr77219evaltrace9TaskDeltaE(src, allocate_len, len, src_offset, dst_offset) {
  let _tmp;
  if (allocate_len >= 0) {
    let _tmp$2;
    if (len >= 0) {
      let _tmp$3;
      const _p = src.length;
      if (src_offset >= 0 && src_offset <= (_p - len | 0)) {
        _tmp$3 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
      } else {
        _tmp$3 = false;
      }
      _tmp$2 = _tmp$3;
    } else {
      _tmp$2 = false;
    }
    _tmp = _tmp$2;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGRP27whr77219evaltrace9TaskDeltaE(src, allocate_len, src_offset, dst_offset, len);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "bounds check failed: allocate_len = ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    const _p$2 = ", src_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    const _p$3 = ", dst_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    const _p$4 = ", len = ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    const _p$5 = ", src.length = ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
    return $panic(_string_builder.val);
  }
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGdE(src, allocate_len, len, src_offset, dst_offset) {
  let _tmp;
  if (allocate_len >= 0) {
    let _tmp$2;
    if (len >= 0) {
      let _tmp$3;
      const _p = src.length;
      if (src_offset >= 0 && src_offset <= (_p - len | 0)) {
        _tmp$3 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
      } else {
        _tmp$3 = false;
      }
      _tmp$2 = _tmp$3;
    } else {
      _tmp$2 = false;
    }
    _tmp = _tmp$2;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGdE(src, allocate_len, src_offset, dst_offset, len);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "bounds check failed: allocate_len = ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    const _p$2 = ", src_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    const _p$3 = ", dst_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    const _p$4 = ", len = ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    const _p$5 = ", src.length = ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
    return $panic(_string_builder.val);
  }
}
function _M0MPB13StringBuilder21StringBuilder_2einner(capacity) {
  return capacity >= 0 ? new _M0TPB13StringBuilder("") : $panic("capacity must be non-negative");
}
function _M0IPB13StringBuilderPB6Logger11write__char(self, ch) {
  self.val = `${self.val}${String.fromCodePoint(ch)}`;
}
function _M0IPB13StringBuilderPB6Logger13write__string(self, str) {
  self.val = `${self.val}${str}`;
}
function _M0FPB32code__point__of__surrogate__pair(leading, trailing) {
  return (((Math.imul(leading - 55296 | 0, 1024) | 0) + trailing | 0) - 56320 | 0) + 65536 | 0;
}
function _M0MPC16string6String16unsafe__char__at(self, index) {
  const c1 = self.charCodeAt(index);
  if (c1 >= 55296 && c1 <= 56319) {
    const c2 = self.charCodeAt(index + 1 | 0);
    return _M0FPB32code__point__of__surrogate__pair(c1, c2);
  } else {
    return c1;
  }
}
function _M0MPC14byte4Byte7to__hexN14to__hex__digitS508(i) {
  if (i < 10) {
    const _p = (i + 48 | 0) & 255;
    return _p;
  } else {
    const _p = (i + 97 | 0) & 255;
    const _p$2 = (_p - 10 | 0) & 255;
    return _p$2;
  }
}
function _M0MPC14byte4Byte7to__hex(b) {
  const _self = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0IPB13StringBuilderPB6Logger11write__char(_self, _M0MPC14byte4Byte7to__hexN14to__hex__digitS508((b / 16 | 0) & 255));
  _M0IPB13StringBuilderPB6Logger11write__char(_self, _M0MPC14byte4Byte7to__hexN14to__hex__digitS508((b % 16 | 0) & 255));
  const _p = _self;
  return _p.val;
}
function _M0MPC16string6String26unsafe__clamp__end__offset(self, base, lo, end_bound, end) {
  const rel_lo = lo - base | 0;
  const len = end_bound - base | 0;
  if (end <= rel_lo) {
    return lo;
  } else {
    if (end >= len) {
      return end_bound;
    } else {
      const pos = base + end | 0;
      let _tmp;
      const _p = self.charCodeAt(pos);
      if (_p >= 56320 && _p <= 57343) {
        const _p$2 = self.charCodeAt(pos - 1 | 0);
        _tmp = _p$2 >= 55296 && _p$2 <= 56319;
      } else {
        _tmp = false;
      }
      if (_tmp) {
        return pos - 1 | 0;
      } else {
        return pos;
      }
    }
  }
}
function _M0MPC16string6String28unsafe__clamp__start__offset(self, base, end_bound, start) {
  const len = end_bound - base | 0;
  if (start <= 0) {
    return base;
  } else {
    if (start >= len) {
      return end_bound;
    } else {
      const pos = base + start | 0;
      let _tmp;
      const _p = self.charCodeAt(pos);
      if (_p >= 56320 && _p <= 57343) {
        const _p$2 = self.charCodeAt(pos - 1 | 0);
        _tmp = _p$2 >= 55296 && _p$2 <= 56319;
      } else {
        _tmp = false;
      }
      if (_tmp) {
        return pos + 1 | 0;
      } else {
        return pos;
      }
    }
  }
}
function _M0MPC16string10StringView18escape__to_2einnerN14flush__segmentS526(self, logger, seg, i) {
  if (i > seg) {
    const _bind = self.str;
    const _bind$2 = self.start;
    const _bind$3 = self.end;
    const _bind$4 = _M0MPC16string6String28unsafe__clamp__start__offset(_bind, _bind$2, _bind$3, seg);
    const _bind$5 = _M0MPC16string6String26unsafe__clamp__end__offset(_bind, _bind$2, _bind$4, _bind$3, i);
    logger.method_table.method_2(logger.self, new _M0TPC16string10StringView(_bind, _bind$4, _bind$5));
    return;
  } else {
    return;
  }
}
function _M0MPC16string10StringView18escape__to_2einner(self, logger, quote) {
  if (quote) {
    logger.method_table.method_3(logger.self, 34);
  }
  const len = self.end - self.start | 0;
  let _tmp = 0;
  let _tmp$2 = 0;
  _L: while (true) {
    const i = _tmp;
    const seg = _tmp$2;
    if (i >= len) {
      _M0MPC16string10StringView18escape__to_2einnerN14flush__segmentS526(self, logger, seg, i);
      break;
    }
    const code = self.str.charCodeAt(self.start + i | 0);
    let c;
    _L$2: {
      switch (code) {
        case 34: {
          c = code;
          break _L$2;
        }
        case 92: {
          c = code;
          break _L$2;
        }
        case 10: {
          _M0MPC16string10StringView18escape__to_2einnerN14flush__segmentS526(self, logger, seg, i);
          logger.method_table.method_0(logger.self, "\\n");
          _tmp = i + 1 | 0;
          _tmp$2 = i + 1 | 0;
          continue _L;
        }
        case 13: {
          _M0MPC16string10StringView18escape__to_2einnerN14flush__segmentS526(self, logger, seg, i);
          logger.method_table.method_0(logger.self, "\\r");
          _tmp = i + 1 | 0;
          _tmp$2 = i + 1 | 0;
          continue _L;
        }
        case 8: {
          _M0MPC16string10StringView18escape__to_2einnerN14flush__segmentS526(self, logger, seg, i);
          logger.method_table.method_0(logger.self, "\\b");
          _tmp = i + 1 | 0;
          _tmp$2 = i + 1 | 0;
          continue _L;
        }
        case 9: {
          _M0MPC16string10StringView18escape__to_2einnerN14flush__segmentS526(self, logger, seg, i);
          logger.method_table.method_0(logger.self, "\\t");
          _tmp = i + 1 | 0;
          _tmp$2 = i + 1 | 0;
          continue _L;
        }
        default: {
          if (code < 32) {
            _M0MPC16string10StringView18escape__to_2einnerN14flush__segmentS526(self, logger, seg, i);
            logger.method_table.method_0(logger.self, "\\u{");
            logger.method_table.method_4(logger.self, { self: _M0MPC14byte4Byte7to__hex(code & 255), method_table: _M0FP052String_24as_24_40moonbitlang_2fcore_2fbuiltin_2eShow });
            logger.method_table.method_0(logger.self, "}");
            _tmp = i + 1 | 0;
            _tmp$2 = i + 1 | 0;
            continue _L;
          } else {
            _tmp = i + 1 | 0;
            continue _L;
          }
        }
      }
    }
    _M0MPC16string10StringView18escape__to_2einnerN14flush__segmentS526(self, logger, seg, i);
    logger.method_table.method_3(logger.self, 92);
    logger.method_table.method_3(logger.self, c);
    _tmp = i + 1 | 0;
    _tmp$2 = i + 1 | 0;
    continue;
  }
  if (quote) {
    logger.method_table.method_3(logger.self, 34);
    return;
  } else {
    return;
  }
}
function _M0MPC16string6String14escape_2einner(self, quote) {
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0MPC16string10StringView18escape__to_2einner(new _M0TPC16string10StringView(self, 0, self.length), { self: buf, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger }, quote);
  return buf.val;
}
function _M0MPC16uint646UInt647mul__hi(self, other) {
  const a_lo = BigInt.asUintN(64, self & _M0MPC16uint646UInt647mul__hiN4maskS550);
  const a_hi = BigInt.asUintN(64, BigInt.asUintN(64, self) >> BigInt(32 & 63));
  const b_lo = BigInt.asUintN(64, other & _M0MPC16uint646UInt647mul__hiN4maskS550);
  const b_hi = BigInt.asUintN(64, BigInt.asUintN(64, other) >> BigInt(32 & 63));
  const x = BigInt.asUintN(64, a_lo * b_lo);
  const y = BigInt.asUintN(64, BigInt.asUintN(64, a_hi * b_lo) + BigInt.asUintN(64, BigInt.asUintN(64, x) >> BigInt(32 & 63)));
  const z = BigInt.asUintN(64, BigInt.asUintN(64, a_lo * b_hi) + BigInt.asUintN(64, y & _M0MPC16uint646UInt647mul__hiN4maskS550));
  return BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, a_hi * b_hi) + BigInt.asUintN(64, BigInt.asUintN(64, y) >> BigInt(32 & 63))) + BigInt.asUintN(64, BigInt.asUintN(64, z) >> BigInt(32 & 63)));
}
function _M0FPB14avalanche__acc(acc) {
  let acc$2 = acc;
  acc$2 = acc$2 ^ (acc$2 >>> 15 | 0);
  acc$2 = Math.imul(acc$2, -2048144777) | 0;
  acc$2 = acc$2 ^ (acc$2 >>> 13 | 0);
  acc$2 = Math.imul(acc$2, -1028477379) | 0;
  acc$2 = acc$2 ^ (acc$2 >>> 16 | 0);
  return acc$2;
}
function _M0FPB13finalize__acc(acc) {
  return _M0FPB14avalanche__acc(acc);
}
function _M0IP016_24default__implPB6Logger28write__string__interpolationGRPB13StringBuilderE(self, show) {
  show.method_table.method_0(show.self, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0IP016_24default__implPB6Logger5writeGRPB13StringBuilderE(self, show) {
  show.method_table.method_0(show.self, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE(self, value, start, len) {
  const _bind = start + len | 0;
  const _bind$2 = value.length;
  const _bind$3 = _M0MPC16string6String28unsafe__clamp__start__offset(value, 0, _bind$2, start);
  const _bind$4 = _M0MPC16string6String26unsafe__clamp__end__offset(value, 0, _bind$3, _bind$2, _bind);
  _M0IPB13StringBuilderPB6Logger11write__view(self, new _M0TPC16string10StringView(value, _bind$3, _bind$4));
}
function _M0IP016_24default__implPB4Show6outputGiE(self, logger) {
  logger.method_table.method_0(logger.self, _M0IPC13int3IntPB4Show10to__string(self));
}
function _M0IP016_24default__implPB4Show6outputGsE(self, logger) {
  logger.method_table.method_0(logger.self, self);
}
function _M0IP016_24default__implPB4Show6outputGdE(self, logger) {
  logger.method_table.method_0(logger.self, _M0IPC16double6DoublePB4Show10to__string(self));
}
function _M0IP016_24default__implPB4Show10to__stringGRPC14json10ParseErrorE(self) {
  const logger = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0IPC14json10ParseErrorPB4Show6output(self, { self: logger, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
  return logger.val;
}
function _M0MPB4Iter4nextGUsiEE(self) {
  const _func = self.f;
  const result = _func();
  const _bind = self.size_hint;
  if (result === undefined) {
    self.size_hint = _M0MPB4Iter4nextN6constrS590GUsiEE;
  } else {
    if (_bind === undefined) {
    } else {
      const _Some = _bind;
      const _n = _Some;
      self.size_hint = _n > 0 ? _n - 1 | 0 : _M0MPB4Iter4nextN6constrS589GUsiEE;
    }
  }
  return result;
}
function _M0MPC13int3Int18to__string_2einner(self, radix) {
  return _M0FPB19int__to__string__js(self, radix);
}
function _M0MPC15int645Int6418to__string_2einner(self, radix) {
  return _M0FPB21int64__to__string__js(self, radix);
}
function _M0MPB4Iter4IterGUsiEE(f, size_hint) {
  let size_hint$2;
  if (size_hint === undefined) {
    size_hint$2 = undefined;
  } else {
    const _Some = size_hint;
    const _n = _Some;
    size_hint$2 = _n > 0 ? _n : _M0MPB4Iter4IterN6constrS617GUsiEE;
  }
  return new _M0TPB4IterGUsiEE(f, size_hint$2);
}
function _M0MPC16string10StringView11code__units(self) {
  const _p = self.str.length;
  let _bind;
  if (_p <= 0) {
    _bind = [];
  } else {
    const _p$2 = $make_array_len_and_init(_p, self.str.charCodeAt(0));
    let _tmp = 1;
    while (true) {
      const _p$3 = _tmp;
      if (_p$3 < _p) {
        if (_p$3 >>> 0 < _p$2.length) {
          _p$2[_p$3] = self.str.charCodeAt(_p$3);
        } else {
          $oob();
        }
        _tmp = _p$3 + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _bind = _p$2;
  }
  const _bind$2 = self.start;
  const _bind$3 = self.end;
  const _bind$4 = _bind.length;
  const _bind$5 = _bind$2 < 0 ? 0 : _bind$2 > _bind$4 ? _bind$4 : _bind$2;
  const _bind$6 = _bind$3 < 0 ? 0 : _bind$3 > _bind$4 ? _bind$4 : _bind$3;
  return new _M0TPB9ArrayViewGkE(_bind, _bind$5, _bind$6 > _bind$5 ? _bind$6 : _bind$5);
}
function _M0MPC16string10StringView9to__owned(self) {
  return self.str.substring(self.start, self.end);
}
function _M0MPC16string6String20unsafe__range__equal(self, start, other, other_start, len) {
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < len) {
      if (self.charCodeAt(start + i | 0) === other.charCodeAt(other_start + i | 0)) {
      } else {
        return false;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return true;
}
function _M0MPC16string6String28unsafe__exact__start__offset(self, base, end_bound, start) {
  const len = end_bound - base | 0;
  if (start >= 0 && start <= len) {
    const pos = base + start | 0;
    if (start > 0 && start < len) {
      const _p = self.charCodeAt(pos);
      if (!(_p >= 56320 && _p <= 57343)) {
      } else {
        $panic();
      }
    }
    return pos;
  } else {
    return $panic();
  }
}
function _M0MPC16string6String26unsafe__exact__end__offset(self, base, lo, end_bound, end) {
  const rel_lo = lo - base | 0;
  const len = end_bound - base | 0;
  if (end >= rel_lo && end <= len) {
    const pos = base + end | 0;
    if (end > rel_lo && end < len) {
      const _p = self.charCodeAt(pos);
      if (!(_p >= 56320 && _p <= 57343)) {
      } else {
        $panic();
      }
    }
    return pos;
  } else {
    return $panic();
  }
}
function _M0MPC16string6String24char__length__ge_2einner(self, len, start, end) {
  let end$2;
  if (end === undefined) {
    end$2 = self.length;
  } else {
    const _Some = end;
    end$2 = _Some;
  }
  let _tmp = start;
  let _tmp$2 = 0;
  while (true) {
    const index = _tmp;
    const count = _tmp$2;
    if (index < end$2 && count < len) {
      const c1 = self.charCodeAt(index);
      if (c1 >= 55296 && c1 <= 56319 && (index + 1 | 0) < end$2) {
        const c2 = self.charCodeAt(index + 1 | 0);
        if (c2 >= 56320 && c2 <= 57343) {
          _tmp = index + 2 | 0;
          _tmp$2 = count + 1 | 0;
          continue;
        } else {
          $panic("invalid surrogate pair");
        }
      }
      _tmp = index + 1 | 0;
      _tmp$2 = count + 1 | 0;
      continue;
    } else {
      return count >= len;
    }
  }
}
function _M0MPC16string6String31offset__of__nth__char__backward(self, n, start_offset, end_offset) {
  let _tmp = end_offset;
  let _tmp$2 = 0;
  while (true) {
    const utf16_offset = _tmp;
    const char_count = _tmp$2;
    if ((utf16_offset - 1 | 0) >= start_offset && char_count < n) {
      const c = self.charCodeAt(utf16_offset - 1 | 0);
      if (c >= 56320 && c <= 57343) {
        _tmp = utf16_offset - 2 | 0;
        _tmp$2 = char_count + 1 | 0;
        continue;
      } else {
        _tmp = utf16_offset - 1 | 0;
        _tmp$2 = char_count + 1 | 0;
        continue;
      }
    } else {
      return char_count < n || utf16_offset < start_offset ? undefined : utf16_offset;
    }
  }
}
function _M0MPC16string6String30offset__of__nth__char__forward(self, n, start_offset, end_offset) {
  if (start_offset >= 0 && start_offset <= end_offset) {
    let _tmp = start_offset;
    let _tmp$2 = 0;
    while (true) {
      const utf16_offset = _tmp;
      const char_count = _tmp$2;
      if (utf16_offset < end_offset && char_count < n) {
        const c = self.charCodeAt(utf16_offset);
        if (c >= 55296 && c <= 56319) {
          _tmp = utf16_offset + 2 | 0;
          _tmp$2 = char_count + 1 | 0;
          continue;
        } else {
          _tmp = utf16_offset + 1 | 0;
          _tmp$2 = char_count + 1 | 0;
          continue;
        }
      } else {
        return char_count < n || utf16_offset >= end_offset ? undefined : utf16_offset;
      }
    }
  } else {
    return $panic("Invalid start index");
  }
}
function _M0MPC16string6String29offset__of__nth__char_2einner(self, i, start, end) {
  let end$2;
  if (end === undefined) {
    end$2 = self.length;
  } else {
    const _Some = end;
    end$2 = _Some;
  }
  return i >= 0 ? _M0MPC16string6String30offset__of__nth__char__forward(self, i, start, end$2) : i < (start - end$2 | 0) ? undefined : _M0MPC16string6String31offset__of__nth__char__backward(self, -i | 0, start, end$2);
}
function _M0IPB13StringBuilderPB6Logger11write__view(self, str) {
  self.val = `${self.val}${_M0MPC16string10StringView9to__owned(str)}`;
}
function _M0FPB19kmp__failure__table(pattern) {
  const m = pattern.end - pattern.start | 0;
  const table = $make_array_len_and_init(m, 0);
  let k = 0;
  let _tmp = 1;
  while (true) {
    const i = _tmp;
    if (i < m) {
      const c = pattern.str.charCodeAt(pattern.start + i | 0);
      while (true) {
        if (k > 0 && c !== pattern.str.charCodeAt(pattern.start + k | 0)) {
          const _tmp$2 = k - 1 | 0;
          k = _tmp$2 >>> 0 < table.length ? table[_tmp$2] : $oob();
          continue;
        } else {
          break;
        }
      }
      if (c === pattern.str.charCodeAt(pattern.start + k | 0)) {
        k = k + 1 | 0;
      }
      if (i >>> 0 < table.length) {
        table[i] = k;
      } else {
        $oob();
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return table;
}
function _M0FPB24find__pattern__kmp__from(target, pattern, start) {
  const n = target.end - target.start | 0;
  const m = pattern.end - pattern.start | 0;
  const table = _M0FPB19kmp__failure__table(pattern);
  let k = 0;
  let _tmp = start;
  while (true) {
    const i = _tmp;
    if (i < n) {
      const c = target.str.charCodeAt(target.start + i | 0);
      while (true) {
        if (k > 0 && c !== pattern.str.charCodeAt(pattern.start + k | 0)) {
          const _tmp$2 = k - 1 | 0;
          k = _tmp$2 >>> 0 < table.length ? table[_tmp$2] : $oob();
          continue;
        } else {
          break;
        }
      }
      if (c === pattern.str.charCodeAt(pattern.start + k | 0)) {
        k = k + 1 | 0;
      }
      if (k === m) {
        return (i - m | 0) + 1 | 0;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return undefined;
}
function _M0FPB36find__two__anchor__candidate__scalar(data, start, candidate_end, first, last_offset, last) {
  let _tmp = start;
  while (true) {
    const pos = _tmp;
    if (pos < candidate_end) {
      if (data.charCodeAt(pos) === first && data.charCodeAt(pos + last_offset | 0) === last) {
        return pos;
      }
      _tmp = pos + 1 | 0;
      continue;
    } else {
      return -1;
    }
  }
}
function _M0FPB42find__two__anchor__candidate__from__string(data, start, candidate_end, first, last_offset, last) {
  return _M0FPB36find__two__anchor__candidate__scalar(data, start, candidate_end, first, last_offset, last);
}
function _M0FPB21string__ranges__equal(left, left_start, right, right_start, length) {
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < length) {
      if (left.charCodeAt(left_start + i | 0) !== right.charCodeAt(right_start + i | 0)) {
        return false;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return true;
}
function _M0FPB22find__by__two__anchors(target, pattern) {
  const target_len = target.end - target.start | 0;
  const pattern_len = pattern.end - pattern.start | 0;
  const target_start = target.start;
  const pattern_start = pattern.start;
  const last_offset = pattern_len - 1 | 0;
  const candidate_end = ((target_start + target_len | 0) - pattern_len | 0) + 1 | 0;
  const first = pattern.str.charCodeAt(pattern.start);
  const last = pattern.str.charCodeAt(pattern.start + last_offset | 0);
  const middle_len = last_offset - 1 | 0;
  let _tmp = target_start;
  let _tmp$2 = 0;
  while (true) {
    const pos = _tmp;
    const failures = _tmp$2;
    if (pos < candidate_end) {
      const found = _M0FPB42find__two__anchor__candidate__from__string(target.str, pos, candidate_end, first, last_offset, last);
      if (found < 0) {
        return undefined;
      }
      if (_M0FPB21string__ranges__equal(target.str, found + 1 | 0, pattern.str, pattern_start + 1 | 0, middle_len)) {
        return found - target_start | 0;
      }
      const failures$2 = failures + 1 | 0;
      const scanned = found - target_start | 0;
      if (failures$2 > 64 || failures$2 > (4 + (scanned / 8 | 0) | 0)) {
        return _M0FPB24find__pattern__kmp__from(target, pattern, scanned + 1 | 0);
      }
      _tmp = found + 1 | 0;
      _tmp$2 = failures$2;
      continue;
    } else {
      return undefined;
    }
  }
}
function _M0FPB13find__pattern(target, pattern) {
  if ((pattern.end - pattern.start | 0) <= 250) {
    const target_start = target.start;
    const pattern_start = pattern.start;
    const found = _M0FPB13js__index__of(target.str, target_start, target_start + (target.end - target.start | 0) | 0, _M0FPB13js__substring(pattern.str, pattern_start, pattern_start + (pattern.end - pattern.start | 0) | 0));
    return found < 0 ? undefined : found - target_start | 0;
  } else {
    return _M0FPB22find__by__two__anchors(target, pattern);
  }
}
function _M0FPB24find__code__unit__scalar(data, start, end, code) {
  let _tmp = start;
  while (true) {
    const pos = _tmp;
    if (pos < end) {
      if (data.charCodeAt(pos) === code) {
        return pos;
      }
      _tmp = pos + 1 | 0;
      continue;
    } else {
      return -1;
    }
  }
}
function _M0FPB30find__code__unit__from__string(data, start, end, code) {
  return (end - start | 0) <= 8 ? _M0FPB24find__code__unit__scalar(data, start, end, code) : _M0FPB13js__index__of(data, start, end, _M0FPB22js__code__unit__string(code));
}
function _M0FPB28find__code__unit__from__view(target, start, end, code) {
  const target_start = target.start;
  const found = _M0FPB30find__code__unit__from__string(target.str, target_start + start | 0, target_start + end | 0, code);
  return found < 0 ? -1 : found - target_start | 0;
}
function _M0MPC16string10StringView16find__code__unit(self, code) {
  const found = _M0FPB28find__code__unit__from__view(self, 0, self.end - self.start | 0, code);
  return found < 0 ? undefined : found;
}
function _M0MPC16string10StringView4find(self, str) {
  const pattern_len = str.end - str.start | 0;
  switch (pattern_len) {
    case 0: {
      return _M0MPC16string10StringView4findN6constrS814;
    }
    case 1: {
      return _M0MPC16string10StringView16find__code__unit(self, str.str.charCodeAt(str.start));
    }
    default: {
      return pattern_len > (self.end - self.start | 0) ? undefined : _M0FPB13find__pattern(self, str);
    }
  }
}
function _M0IPC16string6StringPB4Show10to__string(self) {
  return self;
}
function _M0MPC16string6String6repeat(self, n) {
  if (n < 0) {
    return $panic("negative repeat count");
  } else {
    if (n === 0) {
      return "";
    } else {
      if (n === 1) {
        return self;
      } else {
        const len = self.length;
        const total = Math.imul(len, n) | 0;
        if (len === 0 || (total / n | 0) === len) {
          const buf = _M0MPB13StringBuilder21StringBuilder_2einner(total);
          const str = self;
          let _tmp = 0;
          while (true) {
            const _ = _tmp;
            if (_ < n) {
              buf.val = `${buf.val}${str}`;
              _tmp = _ + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          return buf.val;
        } else {
          return $panic("repeat result too large");
        }
      }
    }
  }
}
function _M0MPC16string10StringView11has__suffix(self, str) {
  const self_len = self.end - self.start | 0;
  const str_len = str.end - str.start | 0;
  if (str_len <= self_len) {
    const start = self_len - str_len | 0;
    return str_len === 0 || self.str.charCodeAt(self.start + start | 0) === str.str.charCodeAt(str.start) ? _M0MPC16string6String20unsafe__range__equal(self.str, self.start + start | 0, str.str, str.start, str_len) : false;
  } else {
    return false;
  }
}
function _M0MPC16string6String11has__suffix(self, str) {
  return _M0MPC16string10StringView11has__suffix(new _M0TPC16string10StringView(self, 0, self.length), str);
}
function _M0MPC16string10StringView11has__prefix(self, str) {
  const str_len = str.end - str.start | 0;
  return str_len <= (self.end - self.start | 0) ? (str_len === 0 || self.str.charCodeAt(self.start) === str.str.charCodeAt(str.start) ? _M0MPC16string6String20unsafe__range__equal(self.str, self.start, str.str, str.start, str_len) : false) : false;
}
function _M0MPC16string6String11has__prefix(self, str) {
  return _M0MPC16string10StringView11has__prefix(new _M0TPC16string10StringView(self, 0, self.length), str);
}
function _M0FPB23array__growth__capacity(current, len, required) {
  if (required < len) {
    $panic("Array capacity overflow");
  }
  const start = current === 0 ? 8 : current;
  let _tmp = start;
  while (true) {
    const space = _tmp;
    if (space < required) {
      const next = Math.imul(space, 2) | 0;
      if (next <= space) {
        return required;
      }
      _tmp = next;
      continue;
    } else {
      return space;
    }
  }
}
function _M0MPC15array5Array8capacityGRP27whr77219evaltrace9TaskDeltaE(self) {
  return self.buf.length;
}
function _M0MPC15array5Array8capacityGdE(self) {
  return self.buf.length;
}
function _M0MPC15array5Array14resize__bufferGRP27whr77219evaltrace9TaskDeltaE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = [];
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGRP27whr77219evaltrace9TaskDeltaE(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function _M0MPC15array5Array14resize__bufferGdE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = [];
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGdE(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function _M0MPC15array5Array7reallocGRP27whr77219evaltrace9TaskDeltaE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGRP27whr77219evaltrace9TaskDeltaE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGRP27whr77219evaltrace9TaskDeltaE(self, new_cap);
}
function _M0MPC15array5Array7reallocGdE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGdE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGdE(self, new_cap);
}
function _M0MPC15array5Array4pushGRP27whr77219evaltrace9TaskDeltaE(self, value) {
  if (self.len === self.buf.length) {
    _M0MPC15array5Array7reallocGRP27whr77219evaltrace9TaskDeltaE(self, self.len + 1 | 0);
  }
  const length = self.len;
  self.buf[length] = value;
  self.len = length + 1 | 0;
}
function _M0MPC15array5Array4pushGdE(self, value) {
  if (self.len === self.buf.length) {
    _M0MPC15array5Array7reallocGdE(self, self.len + 1 | 0);
  }
  const length = self.len;
  self.buf[length] = value;
  self.len = length + 1 | 0;
}
function _M0FPB36string__contains__code__unit__scalar(str, start, end, code) {
  let _tmp = start;
  while (true) {
    const i = _tmp;
    if (i < end) {
      if (str.charCodeAt(i) === code) {
        return true;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return false;
}
function _M0FPB28string__contains__code__unit(str, start, end, code) {
  return _M0FPB36string__contains__code__unit__scalar(str, start, end, code);
}
function _M0MPC16string10StringView20contains__code__unit(self, code) {
  return _M0FPB28string__contains__code__unit(self.str, self.start, self.end, code);
}
function _M0MPC16string10StringView8contains(self, str) {
  const _bind = str.end - str.start | 0;
  switch (_bind) {
    case 0: {
      return true;
    }
    case 1: {
      return _M0MPC16string10StringView20contains__code__unit(self, str.str.charCodeAt(str.start));
    }
    default: {
      const _bind$2 = _M0MPC16string10StringView4find(self, str);
      return !(_bind$2 === undefined);
    }
  }
}
function _M0MPC16string6String8contains(self, str) {
  return _M0MPC16string10StringView8contains(new _M0TPC16string10StringView(self, 0, self.length), str);
}
function _M0FPB23build__ascii__char__set(chars) {
  let bits0 = 0;
  let bits1 = 0;
  let bits2 = 0;
  let bits3 = 0;
  const _bind = chars.str;
  const _bind$2 = chars.start;
  const _bind$3 = chars.end;
  let _tmp = _bind$2;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind$3) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$4 = _bind.charCodeAt(_string_index);
        if (_bind$4 >= 55296 && _bind$4 <= 56319 && (_string_index + 1 | 0) < _bind$3) {
          const _bind$5 = _bind.charCodeAt(_string_index + 1 | 0);
          if (_bind$5 >= 56320 && _bind$5 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$4 - 55296 | 0, 1024) | 0) + _bind$5 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$4;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$4;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      const code = _decoded_char;
      if (code >>> 0 < 128 >>> 0) {
        const bit = 1 << (code & 31);
        const _bind$4 = code >>> 5 | 0;
        switch (_bind$4) {
          case 0: {
            bits0 = bits0 | bit;
            break;
          }
          case 1: {
            bits1 = bits1 | bit;
            break;
          }
          case 2: {
            bits2 = bits2 | bit;
            break;
          }
          default: {
            bits3 = bits3 | bit;
          }
        }
      } else {
        return undefined;
      }
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  return { _0: bits0, _1: bits1, _2: bits2, _3: bits3 };
}
function _M0FPB26ascii__char__set__contains(bits0, bits1, bits2, bits3, code) {
  if (code >>> 0 < 128 >>> 0) {
    const bit = 1 << (code & 31);
    const _bind = code >>> 5 | 0;
    switch (_bind) {
      case 0: {
        return (bits0 & bit) !== 0;
      }
      case 1: {
        return (bits1 & bit) !== 0;
      }
      case 2: {
        return (bits2 & bit) !== 0;
      }
      default: {
        return (bits3 & bit) !== 0;
      }
    }
  } else {
    return false;
  }
}
function _M0FPB34string__trim__start__ascii__scalar(str, start, end, bits0, bits1, bits2, bits3) {
  let _tmp = start;
  while (true) {
    const pos = _tmp;
    let _tmp$2;
    if (pos < end) {
      const _p = str.charCodeAt(pos);
      _tmp$2 = _M0FPB26ascii__char__set__contains(bits0, bits1, bits2, bits3, _p);
    } else {
      _tmp$2 = false;
    }
    if (_tmp$2) {
      _tmp = pos + 1 | 0;
      continue;
    } else {
      return pos;
    }
  }
}
function _M0FPB32string__trim__end__ascii__scalar(str, start, end, bits0, bits1, bits2, bits3) {
  let _tmp = end;
  while (true) {
    const pos = _tmp;
    let _tmp$2;
    if (pos > start) {
      const _p = str.charCodeAt(pos - 1 | 0);
      _tmp$2 = _M0FPB26ascii__char__set__contains(bits0, bits1, bits2, bits3, _p);
    } else {
      _tmp$2 = false;
    }
    if (_tmp$2) {
      _tmp = pos - 1 | 0;
      continue;
    } else {
      return pos;
    }
  }
}
function _M0FPB26string__trim__start__ascii(str, start, end, _chars, bits0, bits1, bits2, bits3) {
  return _M0FPB34string__trim__start__ascii__scalar(str, start, end, bits0, bits1, bits2, bits3);
}
function _M0FPB24string__trim__end__ascii(str, start, end, _chars, bits0, bits1, bits2, bits3) {
  return _M0FPB32string__trim__end__ascii__scalar(str, start, end, bits0, bits1, bits2, bits3);
}
function _M0MPC16string10StringView14contains__char(self, c) {
  const len = self.end - self.start | 0;
  if (len > 0) {
    const c$2 = c;
    if (c$2 >= 0 && c$2 <= 65535) {
      return _M0MPC16string10StringView20contains__code__unit(self, c$2 & 65535);
    } else {
      if (c$2 < 0) {
        return false;
      } else {
        if (len >= 2) {
          const adj = c$2 - 65536 | 0;
          const high = 55296 + (adj >> 10) | 0;
          if (high <= 65535) {
            const high$2 = high & 65535;
            const low = (56320 + (adj & 1023) | 0) & 65535;
            let _tmp = 0;
            while (true) {
              const i = _tmp;
              if (i < (len - 1 | 0)) {
                if (self.str.charCodeAt(self.start + i | 0) === high$2) {
                  if (self.str.charCodeAt(self.start + (i + 1 | 0) | 0) === low) {
                    return true;
                  }
                  _tmp = i + 2 | 0;
                  continue;
                }
                _tmp = i + 1 | 0;
                continue;
              } else {
                break;
              }
            }
          } else {
            return false;
          }
        } else {
          return false;
        }
      }
    }
    return false;
  } else {
    return false;
  }
}
function _M0MPC16string10StringView24trim__start__with__chars(self, chars) {
  let _tmp = self;
  while (true) {
    const x = _tmp;
    if ((x.end - x.start | 0) === 0) {
      return x;
    } else {
      const _c = _M0MPC16string6String16unsafe__char__at(x.str, _M0MPC16string6String29offset__of__nth__char_2einner(x.str, 0, x.start, x.end));
      const _tmp$2 = x.str;
      const _bind = _M0MPC16string6String29offset__of__nth__char_2einner(x.str, 1, x.start, x.end);
      let _tmp$3;
      if (_bind === undefined) {
        _tmp$3 = x.end;
      } else {
        const _Some = _bind;
        _tmp$3 = _Some;
      }
      const _x = new _M0TPC16string10StringView(_tmp$2, _tmp$3, x.end);
      if (_M0MPC16string10StringView14contains__char(chars, _c)) {
        _tmp = _x;
        continue;
      } else {
        return x;
      }
    }
  }
}
function _M0MPC16string10StringView22trim__end__with__chars(self, chars) {
  let _tmp = self;
  while (true) {
    const x = _tmp;
    if ((x.end - x.start | 0) === 0) {
      return x;
    } else {
      const _c = _M0MPC16string6String16unsafe__char__at(x.str, _M0MPC16string6String29offset__of__nth__char_2einner(x.str, -1, x.start, x.end));
      const _x = new _M0TPC16string10StringView(x.str, x.start, _M0MPC16string6String29offset__of__nth__char_2einner(x.str, -1, x.start, x.end));
      if (_M0MPC16string10StringView14contains__char(chars, _c)) {
        _tmp = _x;
        continue;
      } else {
        return x;
      }
    }
  }
}
function _M0MPC16string10StringView12trim_2einner(self, chars) {
  const _bind = _M0FPB23build__ascii__char__set(chars);
  if (_bind === undefined) {
    return _M0MPC16string10StringView22trim__end__with__chars(_M0MPC16string10StringView24trim__start__with__chars(self, chars), chars);
  } else {
    const _Some = _bind;
    const _x = _Some;
    const _bits0 = _x._0;
    const _bits1 = _x._1;
    const _bits2 = _x._2;
    const _bits3 = _x._3;
    const start = _M0FPB26string__trim__start__ascii(self.str, self.start, self.end, chars, _bits0, _bits1, _bits2, _bits3);
    const end = _M0FPB24string__trim__end__ascii(self.str, start, self.end, chars, _bits0, _bits1, _bits2, _bits3);
    return new _M0TPC16string10StringView(self.str, start, end);
  }
}
function _M0MPC16string6String12trim_2einner(self, chars) {
  return _M0MPC16string10StringView12trim_2einner(new _M0TPC16string10StringView(self, 0, self.length), chars);
}
function _M0MPC16string6String4trim(self, chars$46$opt) {
  let chars;
  if (chars$46$opt === undefined) {
    chars = _M0MPC16string6String4trimN6recordS1186;
  } else {
    const _Some = chars$46$opt;
    chars = _Some;
  }
  return _M0MPC16string6String12trim_2einner(self, chars);
}
function _M0MPC16string10StringView3get(self, idx) {
  return idx >= 0 && idx < (self.end - self.start | 0) ? self.str.charCodeAt(self.start + idx | 0) : -1;
}
function _M0MPC16string10StringView9get__char(self, idx) {
  if (idx >= 0 && idx < (self.end - self.start | 0)) {
    const c = self.str.charCodeAt(self.start + idx | 0);
    if (c >= 55296 && c <= 56319) {
      if ((idx + 1 | 0) < (self.end - self.start | 0)) {
        const next = self.str.charCodeAt(self.start + (idx + 1 | 0) | 0);
        return next >= 56320 && next <= 57343 ? _M0FPB32code__point__of__surrogate__pair(c, next) : -1;
      } else {
        return -1;
      }
    } else {
      return c >= 56320 && c <= 57343 ? -1 : c;
    }
  } else {
    return -1;
  }
}
function _M0IPC16string6StringPB12ToStringView16to__string__view(self) {
  return new _M0TPC16string10StringView(self, 0, self.length);
}
function _M0FPB19join__string__viewsGsE(parts, separator) {
  if ((parts.end - parts.start | 0) === 0) {
    return "";
  } else {
    if ((parts.end - parts.start | 0) === 1) {
      const _one = parts.buf[parts.start];
      return _M0MPC16string10StringView9to__owned(_M0IPC16string6StringPB12ToStringView16to__string__view(_one));
    } else {
      const _first = parts.buf[parts.start];
      const _x_buf = parts.buf;
      const _x_start = 1 + parts.start | 0;
      const _x_end = parts.end;
      const separator$2 = _M0MPC16string10StringView9to__owned(separator);
      let result = _M0MPC16string10StringView9to__owned(_M0IPC16string6StringPB12ToStringView16to__string__view(_first));
      const _bind = _x_end - _x_start | 0;
      let _tmp = 0;
      while (true) {
        const _ = _tmp;
        if (_ < _bind) {
          const part = _x_buf[_x_start + _ | 0];
          result = `${result}${separator$2}`;
          result = `${result}${_M0MPC16string10StringView9to__owned(_M0IPC16string6StringPB12ToStringView16to__string__view(part))}`;
          _tmp = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return result;
    }
  }
}
function _M0IPC13int3IntPB4Show10to__string(self) {
  return _M0MPC13int3Int18to__string_2einner(self, 10);
}
function _M0MPC15array5Array20unsafe__make__uninitGRP27whr77219evaltrace15AttributionRuleE(len) {
  return new _M0TPB5ArrayGRP27whr77219evaltrace15AttributionRuleE(new Array(len), len);
}
function _M0MPC15array9ArrayView4joinGsE(self, separator) {
  return _M0FPB19join__string__viewsGsE(self, separator);
}
function _M0MPC16option6Option10unwrap__orGcE(self, default$$) {
  if (self === -1) {
    return default$$;
  } else {
    const _Some = self;
    const _t = _Some;
    return _t;
  }
}
function _M0MPC16option6Option10unwrap__orGsE(self, default$$) {
  if (self === undefined) {
    return default$$;
  } else {
    const _Some = self;
    const _t = _Some;
    return _t;
  }
}
function _M0MPC16option6Option10unwrap__orGiE(self, default$$) {
  if (self === undefined) {
    return default$$;
  } else {
    const _Some = self;
    const _t = _Some;
    return _t;
  }
}
function _M0MPC16option6Option10unwrap__orGbE(self, default$$) {
  if (self === -1) {
    return default$$;
  } else {
    const _Some = self;
    const _t = _Some;
    return _t;
  }
}
function _M0MPC16option6Option3mapGRPC16string10StringViewsE(self, f) {
  if (self === undefined) {
    return undefined;
  } else {
    const _Some = self;
    const _t = _Some;
    return f(_t);
  }
}
function _M0FPB21calc__grow__threshold(capacity) {
  return (Math.imul(capacity / 16 | 0, 13) | 0) + ((Math.imul(capacity % 16 | 0, 13) | 0) / 16 | 0) | 0;
}
function _M0MPC13int3Int20next__power__of__two(self) {
  if (self >= 0) {
    if (self <= 1) {
      return 1;
    }
    if (self > 1073741824) {
      return 1073741824;
    }
    return (2147483647 >> (Math.clz32(self - 1 | 0) - 1 | 0)) + 1 | 0;
  } else {
    return $panic();
  }
}
function _M0FPB8new__mapGsiE(capacity) {
  const capacity$2 = _M0MPC13int3Int20next__power__of__two(capacity);
  const _bind = capacity$2 - 1 | 0;
  const _bind$2 = _M0FPB21calc__grow__threshold(capacity$2);
  const _bind$3 = $make_array_len_and_init(capacity$2, undefined);
  const _bind$4 = undefined;
  return new _M0TPB3MapGsiE(_bind$3, 0, capacity$2, _bind, _bind$2, _bind$4, -1);
}
function _M0FPB8new__mapGsRPC14json4JsonE(capacity) {
  const capacity$2 = _M0MPC13int3Int20next__power__of__two(capacity);
  const _bind = capacity$2 - 1 | 0;
  const _bind$2 = _M0FPB21calc__grow__threshold(capacity$2);
  const _bind$3 = $make_array_len_and_init(capacity$2, undefined);
  const _bind$4 = undefined;
  return new _M0TPB3MapGsRPC14json4JsonE(_bind$3, 0, capacity$2, _bind, _bind$2, _bind$4, -1);
}
function _M0FPB8new__mapGsbE(capacity) {
  const capacity$2 = _M0MPC13int3Int20next__power__of__two(capacity);
  const _bind = capacity$2 - 1 | 0;
  const _bind$2 = _M0FPB21calc__grow__threshold(capacity$2);
  const _bind$3 = $make_array_len_and_init(capacity$2, undefined);
  const _bind$4 = undefined;
  return new _M0TPB3MapGsbE(_bind$3, 0, capacity$2, _bind, _bind$2, _bind$4, -1);
}
function _M0FPB21capacity__for__length(length) {
  if (length <= _M0FPB21calc__grow__threshold(1073741824)) {
    let capacity = _M0MPC13int3Int20next__power__of__two(length);
    if (length > _M0FPB21calc__grow__threshold(capacity)) {
      capacity = Math.imul(capacity, 2) | 0;
    }
    return capacity;
  } else {
    return $panic("Map capacity overflow");
  }
}
function _M0MPB3Map20add__entry__to__tailGsiE(self, idx, entry) {
  const _bind = self.tail;
  if (_bind === -1) {
    self.head = entry;
  } else {
    const _tmp = self.entries;
    const _p = _bind >>> 0 < _tmp.length ? _tmp[_bind] : $oob();
    let _tmp$2;
    if (_p === undefined) {
      _tmp$2 = $panic();
    } else {
      const _p$2 = _p;
      _tmp$2 = _p$2;
    }
    _tmp$2.next = entry;
  }
  self.tail = idx;
  self.entries[idx] = entry;
  self.size = self.size + 1 | 0;
}
function _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, entry) {
  const _bind = self.tail;
  if (_bind === -1) {
    self.head = entry;
  } else {
    const _tmp = self.entries;
    const _p = _bind >>> 0 < _tmp.length ? _tmp[_bind] : $oob();
    let _tmp$2;
    if (_p === undefined) {
      _tmp$2 = $panic();
    } else {
      const _p$2 = _p;
      _tmp$2 = _p$2;
    }
    _tmp$2.next = entry;
  }
  self.tail = idx;
  self.entries[idx] = entry;
  self.size = self.size + 1 | 0;
}
function _M0MPB3Map20add__entry__to__tailGsbE(self, idx, entry) {
  const _bind = self.tail;
  if (_bind === -1) {
    self.head = entry;
  } else {
    const _tmp = self.entries;
    const _p = _bind >>> 0 < _tmp.length ? _tmp[_bind] : $oob();
    let _tmp$2;
    if (_p === undefined) {
      _tmp$2 = $panic();
    } else {
      const _p$2 = _p;
      _tmp$2 = _p$2;
    }
    _tmp$2.next = entry;
  }
  self.tail = idx;
  self.entries[idx] = entry;
  self.size = self.size + 1 | 0;
}
function _M0MPB3Map10set__entryGsiE(self, entry, new_idx) {
  const _bind = entry.next;
  if (_bind === undefined) {
    self.tail = new_idx;
  } else {
    const _Some = _bind;
    const _next = _Some;
    _next.prev = new_idx;
  }
  self.entries[new_idx] = entry;
}
function _M0MPB3Map10set__entryGsRPC14json4JsonE(self, entry, new_idx) {
  const _bind = entry.next;
  if (_bind === undefined) {
    self.tail = new_idx;
  } else {
    const _Some = _bind;
    const _next = _Some;
    _next.prev = new_idx;
  }
  self.entries[new_idx] = entry;
}
function _M0MPB3Map10set__entryGsbE(self, entry, new_idx) {
  const _bind = entry.next;
  if (_bind === undefined) {
    self.tail = new_idx;
  } else {
    const _Some = _bind;
    const _next = _Some;
    _next.prev = new_idx;
  }
  self.entries[new_idx] = entry;
}
function _M0MPB3Map10push__awayGsiE(self, idx, entry) {
  let _tmp = entry.psl + 1 | 0;
  let _tmp$2 = idx + 1 & self.capacity_mask;
  let _tmp$3 = entry;
  while (true) {
    const psl = _tmp;
    const idx$2 = _tmp$2;
    const entry$2 = _tmp$3;
    const _bind = self.entries[idx$2];
    if (_bind === undefined) {
      entry$2.psl = psl;
      _M0MPB3Map10set__entryGsiE(self, entry$2, idx$2);
      return;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (psl > _curr_entry.psl) {
        entry$2.psl = psl;
        _M0MPB3Map10set__entryGsiE(self, entry$2, idx$2);
        _tmp = _curr_entry.psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        _tmp$3 = _curr_entry;
        continue;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map10push__awayGsRPC14json4JsonE(self, idx, entry) {
  let _tmp = entry.psl + 1 | 0;
  let _tmp$2 = idx + 1 & self.capacity_mask;
  let _tmp$3 = entry;
  while (true) {
    const psl = _tmp;
    const idx$2 = _tmp$2;
    const entry$2 = _tmp$3;
    const _bind = self.entries[idx$2];
    if (_bind === undefined) {
      entry$2.psl = psl;
      _M0MPB3Map10set__entryGsRPC14json4JsonE(self, entry$2, idx$2);
      return;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (psl > _curr_entry.psl) {
        entry$2.psl = psl;
        _M0MPB3Map10set__entryGsRPC14json4JsonE(self, entry$2, idx$2);
        _tmp = _curr_entry.psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        _tmp$3 = _curr_entry;
        continue;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map10push__awayGsbE(self, idx, entry) {
  let _tmp = entry.psl + 1 | 0;
  let _tmp$2 = idx + 1 & self.capacity_mask;
  let _tmp$3 = entry;
  while (true) {
    const psl = _tmp;
    const idx$2 = _tmp$2;
    const entry$2 = _tmp$3;
    const _bind = self.entries[idx$2];
    if (_bind === undefined) {
      entry$2.psl = psl;
      _M0MPB3Map10set__entryGsbE(self, entry$2, idx$2);
      return;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (psl > _curr_entry.psl) {
        entry$2.psl = psl;
        _M0MPB3Map10set__entryGsbE(self, entry$2, idx$2);
        _tmp = _curr_entry.psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        _tmp$3 = _curr_entry;
        continue;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map20rehash__place__entryGsiE(self, outer) {
  const hash = outer.hash;
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      outer.psl = psl;
      outer.prev = self.tail;
      _M0MPB3Map20add__entry__to__tailGsiE(self, idx, outer);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr = _Some;
      if (psl > _curr.psl) {
        _M0MPB3Map10push__awayGsiE(self, idx, _curr);
        outer.psl = psl;
        outer.prev = self.tail;
        _M0MPB3Map20add__entry__to__tailGsiE(self, idx, outer);
        return undefined;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map20rehash__place__entryGsRPC14json4JsonE(self, outer) {
  const hash = outer.hash;
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      outer.psl = psl;
      outer.prev = self.tail;
      _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, outer);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr = _Some;
      if (psl > _curr.psl) {
        _M0MPB3Map10push__awayGsRPC14json4JsonE(self, idx, _curr);
        outer.psl = psl;
        outer.prev = self.tail;
        _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, outer);
        return undefined;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map20rehash__place__entryGsbE(self, outer) {
  const hash = outer.hash;
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      outer.psl = psl;
      outer.prev = self.tail;
      _M0MPB3Map20add__entry__to__tailGsbE(self, idx, outer);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr = _Some;
      if (psl > _curr.psl) {
        _M0MPB3Map10push__awayGsbE(self, idx, _curr);
        outer.psl = psl;
        outer.prev = self.tail;
        _M0MPB3Map20add__entry__to__tailGsbE(self, idx, outer);
        return undefined;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map4growGsiE(self) {
  const old_head = self.head;
  const new_capacity = self.capacity << 1;
  self.entries = $make_array_len_and_init(new_capacity, undefined);
  self.capacity = new_capacity;
  self.capacity_mask = new_capacity - 1 | 0;
  self.grow_at = _M0FPB21calc__grow__threshold(self.capacity);
  self.size = 0;
  self.head = undefined;
  self.tail = -1;
  let _tmp = old_head;
  while (true) {
    const x = _tmp;
    if (x === undefined) {
      return;
    } else {
      const _Some = x;
      const _e = _Some;
      const next_in_chain = _e.next;
      _e.next = undefined;
      _M0MPB3Map20rehash__place__entryGsiE(self, _e);
      _tmp = next_in_chain;
      continue;
    }
  }
}
function _M0MPB3Map4growGsRPC14json4JsonE(self) {
  const old_head = self.head;
  const new_capacity = self.capacity << 1;
  self.entries = $make_array_len_and_init(new_capacity, undefined);
  self.capacity = new_capacity;
  self.capacity_mask = new_capacity - 1 | 0;
  self.grow_at = _M0FPB21calc__grow__threshold(self.capacity);
  self.size = 0;
  self.head = undefined;
  self.tail = -1;
  let _tmp = old_head;
  while (true) {
    const x = _tmp;
    if (x === undefined) {
      return;
    } else {
      const _Some = x;
      const _e = _Some;
      const next_in_chain = _e.next;
      _e.next = undefined;
      _M0MPB3Map20rehash__place__entryGsRPC14json4JsonE(self, _e);
      _tmp = next_in_chain;
      continue;
    }
  }
}
function _M0MPB3Map4growGsbE(self) {
  const old_head = self.head;
  const new_capacity = self.capacity << 1;
  self.entries = $make_array_len_and_init(new_capacity, undefined);
  self.capacity = new_capacity;
  self.capacity_mask = new_capacity - 1 | 0;
  self.grow_at = _M0FPB21calc__grow__threshold(self.capacity);
  self.size = 0;
  self.head = undefined;
  self.tail = -1;
  let _tmp = old_head;
  while (true) {
    const x = _tmp;
    if (x === undefined) {
      return;
    } else {
      const _Some = x;
      const _e = _Some;
      const next_in_chain = _e.next;
      _e.next = undefined;
      _M0MPB3Map20rehash__place__entryGsbE(self, _e);
      _tmp = next_in_chain;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGsiE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGsiE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGsiE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGsiE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (_curr_entry.hash === hash && _curr_entry.key === key) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGsiE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGsiE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGsiE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGsiE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGsRPC14json4JsonE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGsRPC14json4JsonE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGsRPC14json4JsonE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (_curr_entry.hash === hash && _curr_entry.key === key) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGsRPC14json4JsonE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGsRPC14json4JsonE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGsRPC14json4JsonE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGsRPB5ArrayGRP27whr77219evaltrace10RoundScoreEE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGsRPC14json4JsonE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGsRPB5ArrayGRP27whr77219evaltrace10RoundScoreEE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (_curr_entry.hash === hash && _curr_entry.key === key) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGsRPC14json4JsonE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGsRPC14json4JsonE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGsRPB5ArrayGRP27whr77219evaltrace10RoundScoreEE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGsbE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGsbE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGsbE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGsbE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (_curr_entry.hash === hash && _curr_entry.key === key) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGsbE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGsbE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGsbE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGsbE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGsRPB5ArrayGRP27whr77219evaltrace11TraceRecordEE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGsRPC14json4JsonE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGsRPB5ArrayGRP27whr77219evaltrace11TraceRecordEE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (_curr_entry.hash === hash && _curr_entry.key === key) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGsRPC14json4JsonE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGsRPC14json4JsonE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGsRPB5ArrayGRP27whr77219evaltrace11TraceRecordEE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map3setGsiE(self, key, value) {
  _M0MPB3Map15set__with__hashGsiE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
}
function _M0MPB3Map3setGsRPC14json4JsonE(self, key, value) {
  _M0MPB3Map15set__with__hashGsRPC14json4JsonE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
}
function _M0MPB3Map3setGsRPB5ArrayGRP27whr77219evaltrace10RoundScoreEE(self, key, value) {
  _M0MPB3Map15set__with__hashGsRPB5ArrayGRP27whr77219evaltrace10RoundScoreEE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
}
function _M0MPB3Map3setGsbE(self, key, value) {
  _M0MPB3Map15set__with__hashGsbE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
}
function _M0MPB3Map3setGsRPB5ArrayGRP27whr77219evaltrace11TraceRecordEE(self, key, value) {
  _M0MPB3Map15set__with__hashGsRPB5ArrayGRP27whr77219evaltrace11TraceRecordEE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
}
function _M0MPB3Map3MapGsiE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGsiE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGsiE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3MapGsRPC14json4JsonE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGsRPC14json4JsonE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGsRPC14json4JsonE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3MapGsRPB5ArrayGRP27whr77219evaltrace10RoundScoreEE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGsRPC14json4JsonE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGsRPB5ArrayGRP27whr77219evaltrace10RoundScoreEE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3MapGsbE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGsbE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGsbE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3MapGsRPB5ArrayGRP27whr77219evaltrace11TraceRecordEE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGsRPC14json4JsonE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGsRPB5ArrayGRP27whr77219evaltrace11TraceRecordEE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3getGsiE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return _entry.value;
      }
      if (i > _entry.psl) {
        return undefined;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map3getGsRPC14json4JsonE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return _entry.value;
      }
      if (i > _entry.psl) {
        return undefined;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map3getGsRPB5ArrayGRP27whr77219evaltrace10RoundScoreEE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return _entry.value;
      }
      if (i > _entry.psl) {
        return undefined;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map3getGsbE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return -1;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return _entry.value;
      }
      if (i > _entry.psl) {
        return -1;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map3getGsRPB5ArrayGRP27whr77219evaltrace11TraceRecordEE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return _entry.value;
      }
      if (i > _entry.psl) {
        return undefined;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map8containsGsRPC14json4JsonE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return false;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return true;
      }
      if (i > _entry.psl) {
        return false;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map8containsGsiE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return false;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return true;
      }
      if (i > _entry.psl) {
        return false;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map8containsGsbE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return false;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return true;
      }
      if (i > _entry.psl) {
        return false;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map4iterGsiE(self) {
  const curr_entry = new _M0TPB8MutLocalGORPB5EntryGsiEE(self.head);
  const len = self.size;
  const remaining = new _M0TPB8MutLocalGiE(len);
  return _M0MPB4Iter4IterGUsiEE(() => {
    _L: {
      if (remaining.val > 0) {
        const _bind = curr_entry.val;
        if (_bind === undefined) {
          break _L;
        } else {
          const _Some = _bind;
          const _x = _Some;
          const _key = _x.key;
          const _value = _x.value;
          const _next = _x.next;
          curr_entry.val = _next;
          remaining.val = remaining.val - 1 | 0;
          return { _0: _key, _1: _value };
        }
      } else {
        break _L;
      }
    }
    return undefined;
  }, len);
}
function _M0MPB3Map4iterGsRPC14json4JsonE(self) {
  const curr_entry = new _M0TPB8MutLocalGORPB5EntryGsRPC14json4JsonEE(self.head);
  const len = self.size;
  const remaining = new _M0TPB8MutLocalGiE(len);
  return _M0MPB4Iter4IterGUsiEE(() => {
    _L: {
      if (remaining.val > 0) {
        const _bind = curr_entry.val;
        if (_bind === undefined) {
          break _L;
        } else {
          const _Some = _bind;
          const _x = _Some;
          const _key = _x.key;
          const _value = _x.value;
          const _next = _x.next;
          curr_entry.val = _next;
          remaining.val = remaining.val - 1 | 0;
          return { _0: _key, _1: _value };
        }
      } else {
        break _L;
      }
    }
    return undefined;
  }, len);
}
function _M0MPB3Map4iterGsbE(self) {
  const curr_entry = new _M0TPB8MutLocalGORPB5EntryGsbEE(self.head);
  const len = self.size;
  const remaining = new _M0TPB8MutLocalGiE(len);
  return _M0MPB4Iter4IterGUsiEE(() => {
    _L: {
      if (remaining.val > 0) {
        const _bind = curr_entry.val;
        if (_bind === undefined) {
          break _L;
        } else {
          const _Some = _bind;
          const _x = _Some;
          const _key = _x.key;
          const _value = _x.value;
          const _next = _x.next;
          curr_entry.val = _next;
          remaining.val = remaining.val - 1 | 0;
          return { _0: _key, _1: _value };
        }
      } else {
        break _L;
      }
    }
    return undefined;
  }, len);
}
function _M0MPB3Map5iter2GsiE(self) {
  return _M0MPB3Map4iterGsiE(self);
}
function _M0MPB3Map5iter2GsRPC14json4JsonE(self) {
  return _M0MPB3Map4iterGsRPC14json4JsonE(self);
}
function _M0MPB3Map5iter2GsbE(self) {
  return _M0MPB3Map4iterGsbE(self);
}
function _M0MPB5Iter24nextGsiE(self) {
  return _M0MPB4Iter4nextGUsiEE(self);
}
function _M0MPB5Iter24nextGsRPC14json4JsonE(self) {
  return _M0MPB4Iter4nextGUsiEE(self);
}
function _M0MPB5Iter24nextGsbE(self) {
  return _M0MPB4Iter4nextGUsiEE(self);
}
function _M0IPC16string6StringPB4Hash4hash(self) {
  let acc = (_M0FPB4seed >>> 0) + (374761393 >>> 0) | 0;
  const _bind = self.length;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const cu = self.charCodeAt(_);
      acc = (acc >>> 0) + (4 >>> 0) | 0;
      acc = _M0FPB13consume4__acc(acc, cu);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return _M0FPB13finalize__acc(acc);
}
function _M0MPC16double6Double7to__int(self) {
  return self !== self ? 0 : self >= 2147483647 ? 2147483647 : self <= -2147483648 ? -2147483648 : self | 0;
}
function _M0MPC16double6Double5floor(_tmp) {
  return Math.floor(_tmp);
}
function _M0IPC16double6DoublePB4Show10to__string(self) {
  return String(self);
}
function _M0MPC14char4Char7to__hex(char) {
  const code = char;
  return code >= 0 && code <= 255 ? _M0MPC14byte4Byte7to__hex(code & 255) : code <= 65535 ? `${_M0MPC14byte4Byte7to__hex(code >> 8 & 255)}${_M0MPC14byte4Byte7to__hex(code & 255)}` : `${_M0MPC14byte4Byte7to__hex(code >> 16 & 255)}${_M0MPC14byte4Byte7to__hex(code >> 8 & 255)}${_M0MPC14byte4Byte7to__hex(code & 255)}`;
}
function _M0MPC14char4Char11is__control(self) {
  return self >= 0 && self <= 31 ? true : self >= 127 && self <= 159;
}
function _M0MPC14char4Char13is__printable(self) {
  if (_M0MPC14char4Char11is__control(self)) {
    return false;
  }
  const self$2 = self;
  _L: {
    _L$2: {
      if (self$2 >= 57344 && self$2 <= 63743) {
        break _L$2;
      } else {
        if (self$2 >= 983040 && self$2 <= 1048573) {
          break _L$2;
        } else {
          if (self$2 >= 1048576 && self$2 <= 1114109) {
            break _L$2;
          }
        }
      }
      break _L;
    }
    return false;
  }
  _L$2: {
    _L$3: {
      if (self$2 === 173) {
        break _L$3;
      } else {
        if (self$2 >= 1536 && self$2 <= 1541) {
          break _L$3;
        } else {
          if (self$2 === 1564) {
            break _L$3;
          } else {
            if (self$2 === 1757) {
              break _L$3;
            } else {
              if (self$2 === 1807) {
                break _L$3;
              } else {
                if (self$2 >= 2192 && self$2 <= 2193) {
                  break _L$3;
                } else {
                  if (self$2 === 2274) {
                    break _L$3;
                  } else {
                    if (self$2 === 6158) {
                      break _L$3;
                    } else {
                      if (self$2 >= 8203 && self$2 <= 8207) {
                        break _L$3;
                      } else {
                        if (self$2 >= 8234 && self$2 <= 8238) {
                          break _L$3;
                        } else {
                          if (self$2 >= 8288 && self$2 <= 8292) {
                            break _L$3;
                          } else {
                            if (self$2 >= 8294 && self$2 <= 8303) {
                              break _L$3;
                            } else {
                              if (self$2 === 65279) {
                                break _L$3;
                              } else {
                                if (self$2 >= 65529 && self$2 <= 65531) {
                                  break _L$3;
                                } else {
                                  if (self$2 === 69821) {
                                    break _L$3;
                                  } else {
                                    if (self$2 === 69837) {
                                      break _L$3;
                                    } else {
                                      if (self$2 >= 78896 && self$2 <= 78911) {
                                        break _L$3;
                                      } else {
                                        if (self$2 >= 113824 && self$2 <= 113827) {
                                          break _L$3;
                                        } else {
                                          if (self$2 >= 119155 && self$2 <= 119162) {
                                            break _L$3;
                                          } else {
                                            if (self$2 === 917505) {
                                              break _L$3;
                                            } else {
                                              if (self$2 >= 917536 && self$2 <= 917631) {
                                                break _L$3;
                                              }
                                            }
                                          }
                                        }
                                      }
                                    }
                                  }
                                }
                              }
                            }
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
      break _L$2;
    }
    return false;
  }
  if (55296 <= self$2 && self$2 <= 57343) {
    return false;
  }
  if (self$2 === 8232 || self$2 === 8233) {
    return false;
  }
  _L$3: {
    _L$4: {
      if (self$2 >= 64976 && self$2 <= 65007) {
        break _L$4;
      } else {
        if (self$2 >= 65534 && self$2 <= 65535) {
          break _L$4;
        } else {
          if (self$2 >= 131070 && self$2 <= 131071) {
            break _L$4;
          } else {
            if (self$2 >= 196606 && self$2 <= 196607) {
              break _L$4;
            } else {
              if (self$2 >= 262142 && self$2 <= 262143) {
                break _L$4;
              } else {
                if (self$2 >= 327678 && self$2 <= 327679) {
                  break _L$4;
                } else {
                  if (self$2 >= 393214 && self$2 <= 393215) {
                    break _L$4;
                  } else {
                    if (self$2 >= 458750 && self$2 <= 458751) {
                      break _L$4;
                    } else {
                      if (self$2 >= 524286 && self$2 <= 524287) {
                        break _L$4;
                      } else {
                        if (self$2 >= 589822 && self$2 <= 589823) {
                          break _L$4;
                        } else {
                          if (self$2 >= 655358 && self$2 <= 655359) {
                            break _L$4;
                          } else {
                            if (self$2 >= 720894 && self$2 <= 720895) {
                              break _L$4;
                            } else {
                              if (self$2 >= 786430 && self$2 <= 786431) {
                                break _L$4;
                              } else {
                                if (self$2 >= 851966 && self$2 <= 851967) {
                                  break _L$4;
                                } else {
                                  if (self$2 >= 917502 && self$2 <= 917503) {
                                    break _L$4;
                                  } else {
                                    if (self$2 >= 983038 && self$2 <= 983039) {
                                      break _L$4;
                                    } else {
                                      if (self$2 >= 1048574 && self$2 <= 1048575) {
                                        break _L$4;
                                      } else {
                                        if (self$2 >= 1114110 && self$2 <= 1114111) {
                                          break _L$4;
                                        }
                                      }
                                    }
                                  }
                                }
                              }
                            }
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
      break _L$3;
    }
    return false;
  }
  return true;
}
function _M0MPC14char4Char18escape__to_2einner(self, logger, quote) {
  if (quote) {
    logger.method_table.method_3(logger.self, 39);
  }
  _L: {
    _L$2: {
      if (self === 39) {
        break _L$2;
      } else {
        if (self === 92) {
          break _L$2;
        } else {
          if (self === 10) {
            logger.method_table.method_0(logger.self, "\\n");
          } else {
            if (self === 13) {
              logger.method_table.method_0(logger.self, "\\r");
            } else {
              if (self === 8) {
                logger.method_table.method_0(logger.self, "\\b");
              } else {
                if (self === 9) {
                  logger.method_table.method_0(logger.self, "\\t");
                } else {
                  if (self >= 32 && self <= 126) {
                    logger.method_table.method_3(logger.self, self);
                  } else {
                    if (!_M0MPC14char4Char13is__printable(self)) {
                      logger.method_table.method_0(logger.self, "\\u{");
                      logger.method_table.method_4(logger.self, { self: _M0MPC14char4Char7to__hex(self), method_table: _M0FP052String_24as_24_40moonbitlang_2fcore_2fbuiltin_2eShow });
                      logger.method_table.method_0(logger.self, "}");
                    } else {
                      logger.method_table.method_3(logger.self, self);
                    }
                  }
                }
              }
            }
          }
        }
      }
      break _L;
    }
    logger.method_table.method_3(logger.self, 92);
    logger.method_table.method_3(logger.self, self);
  }
  if (quote) {
    logger.method_table.method_3(logger.self, 39);
    return;
  } else {
    return;
  }
}
function _M0MPC14char4Char14escape_2einner(self, quote) {
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0MPC14char4Char18escape__to_2einner(self, { self: buf, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger }, quote);
  return buf.val;
}
function _M0MPC15array12MutArrayView4swapGRP27whr77219evaltrace15AttributionRuleE(arr, i, j) {
  const temp = arr.buf[arr.start + i | 0];
  arr.buf[arr.start + i | 0] = arr.buf[arr.start + j | 0];
  arr.buf[arr.start + j | 0] = temp;
}
function _M0MPC15array12MutArrayView4swapGdE(arr, i, j) {
  const temp = arr.buf[arr.start + i | 0];
  arr.buf[arr.start + i | 0] = arr.buf[arr.start + j | 0];
  arr.buf[arr.start + j | 0] = temp;
}
function _M0MPC15array12MutArrayView5sliceGRP27whr77219evaltrace15AttributionRuleE(arr, start, end) {
  const _bind = arr.end - arr.start | 0;
  if (start < 0 || (start > end || end > _bind)) {
    $panic();
  }
  return new _M0TPB12MutArrayViewGRP27whr77219evaltrace15AttributionRuleE(arr.buf, start + arr.start | 0, end + arr.start | 0);
}
function _M0MPC15array12MutArrayView5sliceGdE(arr, start, end) {
  const _bind = arr.end - arr.start | 0;
  if (start < 0 || (start > end || end > _bind)) {
    $panic();
  }
  return new _M0TPB12MutArrayViewGdE(arr.buf, start + arr.start | 0, end + arr.start | 0);
}
function _M0MPC15array12MutArrayView14rev__in__placeGRP27whr77219evaltrace15AttributionRuleE(arr) {
  const len = arr.end - arr.start | 0;
  const mid_len = len / 2 | 0;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < mid_len) {
      const j = (len - i | 0) - 1 | 0;
      const temp = arr.buf[arr.start + i | 0];
      arr.buf[arr.start + i | 0] = arr.buf[arr.start + j | 0];
      arr.buf[arr.start + j | 0] = temp;
      _tmp = i + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0MPC15array12MutArrayView14rev__in__placeGdE(arr) {
  const len = arr.end - arr.start | 0;
  const mid_len = len / 2 | 0;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < mid_len) {
      const j = (len - i | 0) - 1 | 0;
      const temp = arr.buf[arr.start + i | 0];
      arr.buf[arr.start + i | 0] = arr.buf[arr.start + j | 0];
      arr.buf[arr.start + j | 0] = temp;
      _tmp = i + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0FPB17fixed__get__limit(len) {
  let _tmp = len;
  let _tmp$2 = 0;
  while (true) {
    const len$2 = _tmp;
    const limit = _tmp$2;
    if (len$2 > 0) {
      _tmp = len$2 / 2 | 0;
      _tmp$2 = limit + 1 | 0;
      continue;
    } else {
      return limit;
    }
  }
}
function _M0FPB19fixed__bubble__sortGdE(arr) {
  const _bind = arr.end - arr.start | 0;
  let _tmp = 1;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      let _tmp$2 = i;
      while (true) {
        const j = _tmp$2;
        if (j > 0 && arr.buf[arr.start + (j - 1 | 0) | 0] > arr.buf[arr.start + j | 0]) {
          _M0MPC15array12MutArrayView4swapGdE(arr, j, j - 1 | 0);
          _tmp$2 = j - 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0FPB20fixed__choose__pivotN7sort__2S1829GdE(arr, swaps, a, b) {
  if (arr.buf[arr.start + a | 0] > arr.buf[arr.start + b | 0]) {
    _M0MPC15array12MutArrayView4swapGdE(arr, a, b);
    swaps.val = swaps.val + 1 | 0;
    return;
  } else {
    return;
  }
}
function _M0FPB20fixed__choose__pivotN7sort__3S1830GdE(arr, swaps, a, b, c) {
  _M0FPB20fixed__choose__pivotN7sort__2S1829GdE(arr, swaps, a, b);
  _M0FPB20fixed__choose__pivotN7sort__2S1829GdE(arr, swaps, b, c);
  _M0FPB20fixed__choose__pivotN7sort__2S1829GdE(arr, swaps, a, b);
}
function _M0FPB20fixed__choose__pivotGdE(arr) {
  const len = arr.end - arr.start | 0;
  const swaps = new _M0TPB8MutLocalGiE(0);
  const b = Math.imul(len / 4 | 0, 2) | 0;
  if (len >= 8) {
    const a = Math.imul(len / 4 | 0, 1) | 0;
    const c = Math.imul(len / 4 | 0, 3) | 0;
    if (len > 50) {
      _M0FPB20fixed__choose__pivotN7sort__3S1830GdE(arr, swaps, a - 1 | 0, a, a + 1 | 0);
      _M0FPB20fixed__choose__pivotN7sort__3S1830GdE(arr, swaps, b - 1 | 0, b, b + 1 | 0);
      _M0FPB20fixed__choose__pivotN7sort__3S1830GdE(arr, swaps, c - 1 | 0, c, c + 1 | 0);
    }
    _M0FPB20fixed__choose__pivotN7sort__3S1830GdE(arr, swaps, a, b, c);
  }
  if (swaps.val === 12) {
    _M0MPC15array12MutArrayView14rev__in__placeGdE(arr);
    return { _0: (len - b | 0) - 1 | 0, _1: true };
  } else {
    return { _0: b, _1: swaps.val === 0 };
  }
}
function _M0FPB17fixed__sift__downGdE(arr, index) {
  const len = arr.end - arr.start | 0;
  const half = len / 2 | 0;
  let _tmp = index;
  while (true) {
    const index$2 = _tmp;
    if (index$2 < half) {
      const left = (Math.imul(index$2, 2) | 0) + 1 | 0;
      const right = left + 1 | 0;
      const child = right < len && arr.buf[arr.start + left | 0] < arr.buf[arr.start + right | 0] ? right : left;
      if (arr.buf[arr.start + index$2 | 0] >= arr.buf[arr.start + child | 0]) {
        return undefined;
      }
      _M0MPC15array12MutArrayView4swapGdE(arr, index$2, child);
      _tmp = child;
      continue;
    } else {
      return;
    }
  }
}
function _M0FPB17fixed__heap__sortGdE(arr) {
  const len = arr.end - arr.start | 0;
  const _bind = len / 2 | 0;
  let _tmp = _bind - 1 | 0;
  let _tmp$2 = _bind > 0;
  while (true) {
    const i = _tmp;
    const _more = _tmp$2;
    if (_more) {
      _M0FPB17fixed__sift__downGdE(arr, i);
      _tmp = i - 1 | 0;
      _tmp$2 = i > 0;
      continue;
    } else {
      break;
    }
  }
  let _tmp$3 = len - 1 | 0;
  let _tmp$4 = len > 1;
  while (true) {
    const i = _tmp$3;
    const _more = _tmp$4;
    if (_more) {
      _M0MPC15array12MutArrayView4swapGdE(arr, 0, i);
      _M0FPB17fixed__sift__downGdE(_M0MPC15array12MutArrayView5sliceGdE(arr, 0, i), 0);
      _tmp$3 = i - 1 | 0;
      _tmp$4 = i > 1;
      continue;
    } else {
      return;
    }
  }
}
function _M0FPB16fixed__partitionGdE(arr, pivot_index) {
  _M0MPC15array12MutArrayView4swapGdE(arr, pivot_index, (arr.end - arr.start | 0) - 1 | 0);
  const pivot = arr.buf[arr.start + ((arr.end - arr.start | 0) - 1 | 0) | 0];
  const _bind = (arr.end - arr.start | 0) - 1 | 0;
  let _tmp = 0;
  let _tmp$2 = 0;
  let _tmp$3 = true;
  while (true) {
    const j = _tmp;
    const i = _tmp$2;
    const partitioned = _tmp$3;
    if (j < _bind) {
      if (arr.buf[arr.start + j | 0] < pivot) {
        if (i !== j) {
          _M0MPC15array12MutArrayView4swapGdE(arr, i, j);
          _tmp = j + 1 | 0;
          _tmp$2 = i + 1 | 0;
          _tmp$3 = false;
          continue;
        } else {
          _tmp = j + 1 | 0;
          _tmp$2 = i + 1 | 0;
          continue;
        }
      } else {
        _tmp = j + 1 | 0;
        continue;
      }
    } else {
      _M0MPC15array12MutArrayView4swapGdE(arr, i, (arr.end - arr.start | 0) - 1 | 0);
      return { _0: i, _1: partitioned };
    }
  }
}
function _M0FPB24fixed__try__bubble__sortGdE(arr) {
  const _bind = arr.end - arr.start | 0;
  let _tmp = 1;
  let _tmp$2 = 0;
  while (true) {
    const i = _tmp;
    const tries = _tmp$2;
    if (i < _bind) {
      let sorted;
      let _tmp$3 = i;
      let _tmp$4 = true;
      while (true) {
        const j = _tmp$3;
        const sorted$2 = _tmp$4;
        if (j > 0 && arr.buf[arr.start + (j - 1 | 0) | 0] > arr.buf[arr.start + j | 0]) {
          _M0MPC15array12MutArrayView4swapGdE(arr, j, j - 1 | 0);
          _tmp$3 = j - 1 | 0;
          _tmp$4 = false;
          continue;
        } else {
          sorted = sorted$2;
          break;
        }
      }
      if (!sorted) {
        const tries$2 = tries + 1 | 0;
        if (tries$2 > 8) {
          return false;
        }
        _tmp = i + 1 | 0;
        _tmp$2 = tries$2;
        continue;
      } else {
        _tmp = i + 1 | 0;
        continue;
      }
    } else {
      return true;
    }
  }
}
function _M0FPB18fixed__quick__sortGdE(arr, pred, limit) {
  let _tmp = limit;
  let _tmp$2 = arr;
  let _tmp$3 = pred;
  let _tmp$4 = true;
  let _tmp$5 = true;
  while (true) {
    const limit$2 = _tmp;
    const arr$2 = _tmp$2;
    const pred$2 = _tmp$3;
    const was_partitioned = _tmp$4;
    const balanced = _tmp$5;
    const len = arr$2.end - arr$2.start | 0;
    if (len <= 16) {
      if (len >= 2) {
        _M0FPB19fixed__bubble__sortGdE(arr$2);
      }
      return undefined;
    }
    if (limit$2 === 0) {
      _M0FPB17fixed__heap__sortGdE(arr$2);
      return undefined;
    }
    const _bind = _M0FPB20fixed__choose__pivotGdE(arr$2);
    const _pivot_index = _bind._0;
    const _likely_sorted = _bind._1;
    if (was_partitioned && (balanced && _likely_sorted)) {
      if (_M0FPB24fixed__try__bubble__sortGdE(arr$2)) {
        return undefined;
      }
    }
    const _bind$2 = _M0FPB16fixed__partitionGdE(arr$2, _pivot_index);
    const _pivot = _bind$2._0;
    const _partitioned = _bind$2._1;
    const _p = len - _pivot | 0;
    const balanced$2 = (_pivot > _p ? _p : _pivot) >= (len / 8 | 0);
    const limit$3 = !balanced$2 ? limit$2 - 1 | 0 : limit$2;
    if (pred$2.$tag === 1) {
      const _Some = pred$2;
      const _p$2 = _Some._0;
      if (_p$2 === arr$2.buf[arr$2.start + _pivot | 0]) {
        let i;
        let _tmp$6 = _pivot;
        while (true) {
          const i$2 = _tmp$6;
          if (i$2 < len && _p$2 === arr$2.buf[arr$2.start + i$2 | 0]) {
            _tmp$6 = i$2 + 1 | 0;
            continue;
          } else {
            i = i$2;
            break;
          }
        }
        _tmp = limit$3;
        _tmp$2 = _M0MPC15array12MutArrayView5sliceGdE(arr$2, i, len);
        _tmp$4 = _partitioned;
        _tmp$5 = balanced$2;
        continue;
      }
    }
    const left = _M0MPC15array12MutArrayView5sliceGdE(arr$2, 0, _pivot);
    const right = _M0MPC15array12MutArrayView5sliceGdE(arr$2, _pivot + 1 | 0, len);
    if ((left.end - left.start | 0) < (right.end - right.start | 0)) {
      _M0FPB18fixed__quick__sortGdE(left, pred$2, limit$3);
      _tmp = limit$3;
      _tmp$2 = right;
      _tmp$3 = new _M0DTPC16option6OptionGdE4Some(arr$2.buf[arr$2.start + _pivot | 0]);
      _tmp$4 = _partitioned;
      _tmp$5 = balanced$2;
      continue;
    } else {
      _M0FPB18fixed__quick__sortGdE(right, new _M0DTPC16option6OptionGdE4Some(arr$2.buf[arr$2.start + _pivot | 0]), limit$3);
      _tmp = limit$3;
      _tmp$2 = left;
      _tmp$4 = _partitioned;
      _tmp$5 = balanced$2;
      continue;
    }
  }
}
function _M0MPC15array12MutArrayView4sortGdE(self) {
  _M0FPB18fixed__quick__sortGdE(self, _M0DTPC16option6OptionGdE4None__, _M0FPB17fixed__get__limit(self.end - self.start | 0));
}
function _M0FPB23fixed__bubble__sort__byGRP27whr77219evaltrace15AttributionRuleE(arr, cmp) {
  const _bind = arr.end - arr.start | 0;
  let _tmp = 1;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      let _tmp$2 = i;
      while (true) {
        const j = _tmp$2;
        if (j > 0 && cmp(arr.buf[arr.start + (j - 1 | 0) | 0], arr.buf[arr.start + j | 0]) > 0) {
          _M0MPC15array12MutArrayView4swapGRP27whr77219evaltrace15AttributionRuleE(arr, j, j - 1 | 0);
          _tmp$2 = j - 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0FPB24fixed__choose__pivot__byN7sort__2S1915GRP27whr77219evaltrace15AttributionRuleE(arr, cmp, swaps, a, b) {
  if (cmp(arr.buf[arr.start + a | 0], arr.buf[arr.start + b | 0]) > 0) {
    _M0MPC15array12MutArrayView4swapGRP27whr77219evaltrace15AttributionRuleE(arr, a, b);
    swaps.val = swaps.val + 1 | 0;
    return;
  } else {
    return;
  }
}
function _M0FPB24fixed__choose__pivot__byN7sort__3S1916GRP27whr77219evaltrace15AttributionRuleE(arr, cmp, swaps, a, b, c) {
  _M0FPB24fixed__choose__pivot__byN7sort__2S1915GRP27whr77219evaltrace15AttributionRuleE(arr, cmp, swaps, a, b);
  _M0FPB24fixed__choose__pivot__byN7sort__2S1915GRP27whr77219evaltrace15AttributionRuleE(arr, cmp, swaps, b, c);
  _M0FPB24fixed__choose__pivot__byN7sort__2S1915GRP27whr77219evaltrace15AttributionRuleE(arr, cmp, swaps, a, b);
}
function _M0FPB24fixed__choose__pivot__byGRP27whr77219evaltrace15AttributionRuleE(arr, cmp) {
  const len = arr.end - arr.start | 0;
  const swaps = new _M0TPB8MutLocalGiE(0);
  const b = Math.imul(len / 4 | 0, 2) | 0;
  if (len >= 8) {
    const a = Math.imul(len / 4 | 0, 1) | 0;
    const c = Math.imul(len / 4 | 0, 3) | 0;
    if (len > 50) {
      _M0FPB24fixed__choose__pivot__byN7sort__3S1916GRP27whr77219evaltrace15AttributionRuleE(arr, cmp, swaps, a - 1 | 0, a, a + 1 | 0);
      _M0FPB24fixed__choose__pivot__byN7sort__3S1916GRP27whr77219evaltrace15AttributionRuleE(arr, cmp, swaps, b - 1 | 0, b, b + 1 | 0);
      _M0FPB24fixed__choose__pivot__byN7sort__3S1916GRP27whr77219evaltrace15AttributionRuleE(arr, cmp, swaps, c - 1 | 0, c, c + 1 | 0);
    }
    _M0FPB24fixed__choose__pivot__byN7sort__3S1916GRP27whr77219evaltrace15AttributionRuleE(arr, cmp, swaps, a, b, c);
  }
  if (swaps.val === 12) {
    _M0MPC15array12MutArrayView14rev__in__placeGRP27whr77219evaltrace15AttributionRuleE(arr);
    return { _0: (len - b | 0) - 1 | 0, _1: true };
  } else {
    return { _0: b, _1: swaps.val === 0 };
  }
}
function _M0FPB21fixed__sift__down__byGRP27whr77219evaltrace15AttributionRuleE(arr, index, cmp) {
  const len = arr.end - arr.start | 0;
  const half = len / 2 | 0;
  let _tmp = index;
  while (true) {
    const index$2 = _tmp;
    if (index$2 < half) {
      const left = (Math.imul(index$2, 2) | 0) + 1 | 0;
      const right = left + 1 | 0;
      const child = right < len && cmp(arr.buf[arr.start + left | 0], arr.buf[arr.start + right | 0]) < 0 ? right : left;
      if (cmp(arr.buf[arr.start + index$2 | 0], arr.buf[arr.start + child | 0]) >= 0) {
        return undefined;
      }
      _M0MPC15array12MutArrayView4swapGRP27whr77219evaltrace15AttributionRuleE(arr, index$2, child);
      _tmp = child;
      continue;
    } else {
      return;
    }
  }
}
function _M0FPB21fixed__heap__sort__byGRP27whr77219evaltrace15AttributionRuleE(arr, cmp) {
  const len = arr.end - arr.start | 0;
  const _bind = len / 2 | 0;
  let _tmp = _bind - 1 | 0;
  let _tmp$2 = _bind > 0;
  while (true) {
    const i = _tmp;
    const _more = _tmp$2;
    if (_more) {
      _M0FPB21fixed__sift__down__byGRP27whr77219evaltrace15AttributionRuleE(arr, i, cmp);
      _tmp = i - 1 | 0;
      _tmp$2 = i > 0;
      continue;
    } else {
      break;
    }
  }
  let _tmp$3 = len - 1 | 0;
  let _tmp$4 = len > 1;
  while (true) {
    const i = _tmp$3;
    const _more = _tmp$4;
    if (_more) {
      _M0MPC15array12MutArrayView4swapGRP27whr77219evaltrace15AttributionRuleE(arr, 0, i);
      _M0FPB21fixed__sift__down__byGRP27whr77219evaltrace15AttributionRuleE(_M0MPC15array12MutArrayView5sliceGRP27whr77219evaltrace15AttributionRuleE(arr, 0, i), 0, cmp);
      _tmp$3 = i - 1 | 0;
      _tmp$4 = i > 1;
      continue;
    } else {
      return;
    }
  }
}
function _M0FPB20fixed__partition__byGRP27whr77219evaltrace15AttributionRuleE(arr, cmp, pivot_index) {
  _M0MPC15array12MutArrayView4swapGRP27whr77219evaltrace15AttributionRuleE(arr, pivot_index, (arr.end - arr.start | 0) - 1 | 0);
  const pivot = arr.buf[arr.start + ((arr.end - arr.start | 0) - 1 | 0) | 0];
  const _bind = (arr.end - arr.start | 0) - 1 | 0;
  let _tmp = 0;
  let _tmp$2 = 0;
  let _tmp$3 = true;
  while (true) {
    const j = _tmp;
    const i = _tmp$2;
    const partitioned = _tmp$3;
    if (j < _bind) {
      if (cmp(arr.buf[arr.start + j | 0], pivot) < 0) {
        if (i !== j) {
          _M0MPC15array12MutArrayView4swapGRP27whr77219evaltrace15AttributionRuleE(arr, i, j);
          _tmp = j + 1 | 0;
          _tmp$2 = i + 1 | 0;
          _tmp$3 = false;
          continue;
        } else {
          _tmp = j + 1 | 0;
          _tmp$2 = i + 1 | 0;
          continue;
        }
      } else {
        _tmp = j + 1 | 0;
        continue;
      }
    } else {
      _M0MPC15array12MutArrayView4swapGRP27whr77219evaltrace15AttributionRuleE(arr, i, (arr.end - arr.start | 0) - 1 | 0);
      return { _0: i, _1: partitioned };
    }
  }
}
function _M0FPB28fixed__try__bubble__sort__byGRP27whr77219evaltrace15AttributionRuleE(arr, cmp) {
  const _bind = arr.end - arr.start | 0;
  let _tmp = 1;
  let _tmp$2 = 0;
  while (true) {
    const i = _tmp;
    const tries = _tmp$2;
    if (i < _bind) {
      let sorted;
      let _tmp$3 = i;
      let _tmp$4 = true;
      while (true) {
        const j = _tmp$3;
        const sorted$2 = _tmp$4;
        if (j > 0 && cmp(arr.buf[arr.start + (j - 1 | 0) | 0], arr.buf[arr.start + j | 0]) > 0) {
          _M0MPC15array12MutArrayView4swapGRP27whr77219evaltrace15AttributionRuleE(arr, j, j - 1 | 0);
          _tmp$3 = j - 1 | 0;
          _tmp$4 = false;
          continue;
        } else {
          sorted = sorted$2;
          break;
        }
      }
      if (!sorted) {
        const tries$2 = tries + 1 | 0;
        if (tries$2 > 8) {
          return false;
        }
        _tmp = i + 1 | 0;
        _tmp$2 = tries$2;
        continue;
      } else {
        _tmp = i + 1 | 0;
        continue;
      }
    } else {
      return true;
    }
  }
}
function _M0FPB22fixed__quick__sort__byGRP27whr77219evaltrace15AttributionRuleE(arr, cmp, pred, limit) {
  let _tmp = limit;
  let _tmp$2 = arr;
  let _tmp$3 = pred;
  let _tmp$4 = true;
  let _tmp$5 = true;
  while (true) {
    const limit$2 = _tmp;
    const arr$2 = _tmp$2;
    const pred$2 = _tmp$3;
    const was_partitioned = _tmp$4;
    const balanced = _tmp$5;
    const len = arr$2.end - arr$2.start | 0;
    if (len <= 16) {
      if (len >= 2) {
        _M0FPB23fixed__bubble__sort__byGRP27whr77219evaltrace15AttributionRuleE(arr$2, cmp);
      }
      return undefined;
    }
    if (limit$2 === 0) {
      _M0FPB21fixed__heap__sort__byGRP27whr77219evaltrace15AttributionRuleE(arr$2, cmp);
      return undefined;
    }
    const _bind = _M0FPB24fixed__choose__pivot__byGRP27whr77219evaltrace15AttributionRuleE(arr$2, cmp);
    const _pivot_index = _bind._0;
    const _likely_sorted = _bind._1;
    if (was_partitioned && (balanced && _likely_sorted)) {
      if (_M0FPB28fixed__try__bubble__sort__byGRP27whr77219evaltrace15AttributionRuleE(arr$2, cmp)) {
        return undefined;
      }
    }
    const _bind$2 = _M0FPB20fixed__partition__byGRP27whr77219evaltrace15AttributionRuleE(arr$2, cmp, _pivot_index);
    const _pivot = _bind$2._0;
    const _partitioned = _bind$2._1;
    const _p = len - _pivot | 0;
    const balanced$2 = (_pivot > _p ? _p : _pivot) >= (len / 8 | 0);
    const limit$3 = !balanced$2 ? limit$2 - 1 | 0 : limit$2;
    if (pred$2 === undefined) {
    } else {
      const _Some = pred$2;
      const _p$2 = _Some;
      if (cmp(_p$2, arr$2.buf[arr$2.start + _pivot | 0]) === 0) {
        let i;
        let _tmp$6 = _pivot;
        while (true) {
          const i$2 = _tmp$6;
          if (i$2 < len && cmp(_p$2, arr$2.buf[arr$2.start + i$2 | 0]) === 0) {
            _tmp$6 = i$2 + 1 | 0;
            continue;
          } else {
            i = i$2;
            break;
          }
        }
        _tmp = limit$3;
        _tmp$2 = _M0MPC15array12MutArrayView5sliceGRP27whr77219evaltrace15AttributionRuleE(arr$2, i, len);
        _tmp$4 = _partitioned;
        _tmp$5 = balanced$2;
        continue;
      }
    }
    const left = _M0MPC15array12MutArrayView5sliceGRP27whr77219evaltrace15AttributionRuleE(arr$2, 0, _pivot);
    const right = _M0MPC15array12MutArrayView5sliceGRP27whr77219evaltrace15AttributionRuleE(arr$2, _pivot + 1 | 0, len);
    if ((left.end - left.start | 0) < (right.end - right.start | 0)) {
      _M0FPB22fixed__quick__sort__byGRP27whr77219evaltrace15AttributionRuleE(left, cmp, pred$2, limit$3);
      _tmp = limit$3;
      _tmp$2 = right;
      _tmp$3 = arr$2.buf[arr$2.start + _pivot | 0];
      _tmp$4 = _partitioned;
      _tmp$5 = balanced$2;
      continue;
    } else {
      _M0FPB22fixed__quick__sort__byGRP27whr77219evaltrace15AttributionRuleE(right, cmp, arr$2.buf[arr$2.start + _pivot | 0], limit$3);
      _tmp = limit$3;
      _tmp$2 = left;
      _tmp$4 = _partitioned;
      _tmp$5 = balanced$2;
      continue;
    }
  }
}
function _M0MPC15array12MutArrayView8sort__byGRP27whr77219evaltrace15AttributionRuleE(self, cmp) {
  _M0FPB22fixed__quick__sort__byGRP27whr77219evaltrace15AttributionRuleE(self, cmp, undefined, _M0FPB17fixed__get__limit(self.end - self.start | 0));
}
function _M0MPC15array5Array4sortGdE(self) {
  const _bind = self.len;
  _M0MPC15array12MutArrayView4sortGdE(new _M0TPB12MutArrayViewGdE(self.buf, 0, _bind));
}
function _M0MPC15array5Array8sort__byGRP27whr77219evaltrace15AttributionRuleE(self, cmp) {
  const _bind = self.len;
  _M0MPC15array12MutArrayView8sort__byGRP27whr77219evaltrace15AttributionRuleE(new _M0TPB12MutArrayViewGRP27whr77219evaltrace15AttributionRuleE(self.buf, 0, _bind), cmp);
}
function _M0MPC15array5Array12unsafe__blitGRP27whr77219evaltrace15AttributionRuleE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRP27whr77219evaltrace13FailureSampleEE(dst.buf, dst_offset, src.buf, src_offset, len);
}
function _M0MPC15array5Array3popGRPC14json10WriteFrameE(self) {
  const len = self.len;
  if (len === 0) {
    return undefined;
  } else {
    const index = len - 1 | 0;
    const v = self.buf[index];
    self.len = index;
    return v;
  }
}
function _M0MPC15array5Array4copyGRP27whr77219evaltrace15AttributionRuleE(self) {
  const len = self.len;
  if (len === 0) {
    return new _M0TPB5ArrayGRP27whr77219evaltrace15AttributionRuleE([], 0);
  }
  const arr = _M0MPC15array5Array20unsafe__make__uninitGRP27whr77219evaltrace15AttributionRuleE(len);
  _M0MPC15array5Array12unsafe__blitGRP27whr77219evaltrace15AttributionRuleE(arr, 0, self, 0, len);
  return arr;
}
function _M0MPC15array5Array4joinGsE(self, separator) {
  return _M0MPC15array9ArrayView4joinGsE(new _M0TPB9ArrayViewGsE(self.buf, 0, self.len), separator);
}
function _M0FPC28internal7strconv10range__errGuE() {
  return new _M0DTPC16result6ResultGuRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_M0FPC28internal7strconv15range__err__str));
}
function _M0FPC28internal7strconv11syntax__errGRPC16string10StringViewE() {
  return new _M0DTPC16result6ResultGRPC16string10StringViewRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_M0FPC28internal7strconv16syntax__err__str));
}
function _M0FPC28internal7strconv11syntax__errGORPC28internal7strconv6NumberE() {
  return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_M0FPC28internal7strconv16syntax__err__str));
}
function _M0FPC28internal7strconv11syntax__errGuE() {
  return new _M0DTPC16result6ResultGuRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_M0FPC28internal7strconv16syntax__err__str));
}
function _M0FPC28internal7strconv11syntax__errGdE() {
  return new _M0DTPC16result6ResultGdRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_M0FPC28internal7strconv16syntax__err__str));
}
function _M0EPC16string10StringViewPC28internal7strconv12fold__digitsGlE(self, init, f) {
  let _tmp = self;
  let _tmp$2 = init;
  let _tmp$3 = 0;
  while (true) {
    const str = _tmp;
    const ret = _tmp$2;
    const len = _tmp$3;
    _L: {
      if ((str.end - str.start | 0) >= 1) {
        const _x = str.str.charCodeAt(str.start);
        if (_x >= 48 && _x <= 57) {
          const _x$2 = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
          _tmp = _x$2;
          _tmp$2 = f(_x - 48 | 0, ret);
          _tmp$3 = len + 1 | 0;
          continue;
        } else {
          if (_x === 95) {
            const _x$2 = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
            _tmp = _x$2;
            continue;
          } else {
            break _L;
          }
        }
      } else {
        break _L;
      }
    }
    return { _0: str, _1: ret, _2: len };
  }
}
function _M0FPC28internal7strconv13parse__digits(s, x) {
  return _M0EPC16string10StringViewPC28internal7strconv12fold__digitsGlE(s, x, (digit, acc) => BigInt.asUintN(64, BigInt.asUintN(64, acc * 10n) + BigInt.asUintN(64, BigInt(digit >>> 0))));
}
function _M0FPC28internal7strconv20try__parse__19digits(s, x) {
  let _tmp = s;
  let _tmp$2 = x;
  let _tmp$3 = 0;
  while (true) {
    const s$2 = _tmp;
    const x$2 = _tmp$2;
    const len = _tmp$3;
    let s$3;
    _L: {
      if ((s$2.end - s$2.start | 0) >= 1) {
        const _x = s$2.str.charCodeAt(s$2.start);
        if (_x >= 48 && _x <= 57) {
          const _x$2 = new _M0TPC16string10StringView(s$2.str, s$2.start + 1 | 0, s$2.end);
          if (BigInt.asUintN(64, x$2) < BigInt.asUintN(64, _M0FPC28internal7strconv17min__19digit__int)) {
            _tmp = _x$2;
            _tmp$2 = BigInt.asUintN(64, BigInt.asUintN(64, x$2 * 10n) + BigInt.asUintN(64, BigInt((_x - 48 | 0) >>> 0)));
            _tmp$3 = len + 1 | 0;
            continue;
          } else {
            s$3 = s$2;
            break _L;
          }
        } else {
          if (_x === 95) {
            const _x$2 = new _M0TPC16string10StringView(s$2.str, s$2.start + 1 | 0, s$2.end);
            _tmp = _x$2;
            continue;
          } else {
            s$3 = s$2;
            break _L;
          }
        }
      } else {
        s$3 = s$2;
        break _L;
      }
    }
    return { _0: s$3, _1: x$2, _2: len };
  }
}
function _M0FPC28internal7strconv17parse__scientific(s) {
  let s$2 = s;
  let neg_exp = false;
  let rest;
  let ch;
  _L: {
    _L$2: {
      const _bind = s$2;
      if ((_bind.end - _bind.start | 0) >= 1) {
        const _x = _bind.str.charCodeAt(_bind.start);
        switch (_x) {
          case 43: {
            const _x$2 = new _M0TPC16string10StringView(_bind.str, _bind.start + 1 | 0, _bind.end);
            rest = _x$2;
            ch = _x;
            break _L$2;
          }
          case 45: {
            const _x$3 = new _M0TPC16string10StringView(_bind.str, _bind.start + 1 | 0, _bind.end);
            rest = _x$3;
            ch = _x;
            break _L$2;
          }
        }
      }
      break _L;
    }
    neg_exp = ch === 45;
    s$2 = rest;
  }
  _L$2: {
    const _bind = s$2;
    if ((_bind.end - _bind.start | 0) >= 1) {
      const _x = _bind.str.charCodeAt(_bind.start);
      if (_x >= 48 && _x <= 57) {
        const _bind$2 = _M0EPC16string10StringViewPC28internal7strconv12fold__digitsGlE(s$2, _M0FPC28internal7strconv17parse__scientificN8exp__numS2128, (digit, exp_num) => BigInt.asIntN(64, exp_num) < BigInt.asIntN(64, 65536n) ? BigInt.asUintN(64, BigInt.asUintN(64, 10n * exp_num) + BigInt.asUintN(64, BigInt(digit))) : exp_num);
        const _s = _bind$2._0;
        const _exp_num = _bind$2._1;
        return neg_exp ? { _0: _s, _1: BigInt.asUintN(64, -_exp_num) } : { _0: _s, _1: _exp_num };
      } else {
        break _L$2;
      }
    } else {
      break _L$2;
    }
  }
  return undefined;
}
function _M0FPC28internal7strconv13parse__number(s) {
  let s$2;
  let negative;
  _L: {
    let rest;
    _L$2: {
      if ((s.end - s.start | 0) >= 1) {
        const _x = s.str.charCodeAt(s.start);
        switch (_x) {
          case 45: {
            const _x$2 = new _M0TPC16string10StringView(s.str, s.start + 1 | 0, s.end);
            s$2 = _x$2;
            negative = true;
            break _L;
          }
          case 43: {
            const _x$3 = new _M0TPC16string10StringView(s.str, s.start + 1 | 0, s.end);
            rest = _x$3;
            break _L$2;
          }
          default: {
            rest = s;
            break _L$2;
          }
        }
      } else {
        rest = s;
        break _L$2;
      }
    }
    s$2 = rest;
    negative = false;
    break _L;
  }
  if ((s$2.end - s$2.start | 0) === 0) {
    return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(undefined);
  }
  const _bind = _M0FPC28internal7strconv13parse__digits(s$2, 0n);
  const _s = _bind._0;
  const _mantissa = _bind._1;
  const _consumed = _bind._2;
  let mantissa = _mantissa;
  let s$3 = _s;
  let n_digits = _consumed;
  let n_after_dot = 0;
  let exponent = 0n;
  const _bind$2 = s$3;
  if ((_bind$2.end - _bind$2.start | 0) >= 1) {
    const _x = _bind$2.str.charCodeAt(_bind$2.start);
    if (_x === 46) {
      const _x$2 = new _M0TPC16string10StringView(_bind$2.str, _bind$2.start + 1 | 0, _bind$2.end);
      s$3 = _x$2;
      const _bind$3 = _M0FPC28internal7strconv13parse__digits(s$3, mantissa);
      const _new_s = _bind$3._0;
      const _new_mantissa = _bind$3._1;
      const _consumed_digit = _bind$3._2;
      s$3 = _new_s;
      mantissa = _new_mantissa;
      n_after_dot = _consumed_digit;
      exponent = BigInt.asUintN(64, -BigInt.asUintN(64, BigInt(n_after_dot)));
    }
  }
  n_digits = n_digits + n_after_dot | 0;
  if (n_digits === 0) {
    return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(undefined);
  }
  let exp_number = 0n;
  let rest;
  _L$2: {
    _L$3: {
      const _bind$3 = s$3;
      if ((_bind$3.end - _bind$3.start | 0) >= 1) {
        const _x = _bind$3.str.charCodeAt(_bind$3.start);
        switch (_x) {
          case 101: {
            const _x$2 = new _M0TPC16string10StringView(_bind$3.str, _bind$3.start + 1 | 0, _bind$3.end);
            rest = _x$2;
            break _L$3;
          }
          case 69: {
            const _x$3 = new _M0TPC16string10StringView(_bind$3.str, _bind$3.start + 1 | 0, _bind$3.end);
            rest = _x$3;
            break _L$3;
          }
        }
      }
      break _L$2;
    }
    const _bind$3 = _M0FPC28internal7strconv17parse__scientific(rest);
    let _bind$4;
    if (_bind$3 === undefined) {
      return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(undefined);
    } else {
      const _Some = _bind$3;
      _bind$4 = _Some;
    }
    const _new_s = _bind$4._0;
    const _exp_number_val = _bind$4._1;
    s$3 = _new_s;
    exp_number = _exp_number_val;
    exponent = BigInt.asUintN(64, exponent + exp_number);
  }
  const _bind$3 = s$3;
  if ((_bind$3.end - _bind$3.start | 0) === 0) {
    if (n_digits <= 19) {
      return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(new _M0TPC28internal7strconv6Number(exponent, mantissa, negative, false));
    }
    n_digits = n_digits - 19 | 0;
    let many_digits = false;
    let _tmp = s.str;
    let _tmp$2 = s.start;
    let _tmp$3 = s.end;
    _L$3: while (true) {
      const s_str = _tmp;
      const s_start = _tmp$2;
      const s_end = _tmp$3;
      _L$4: {
        let rest$2;
        let ch;
        _L$5: {
          if ((s_end - s_start | 0) >= 1) {
            const _x = s_str.charCodeAt(s_start);
            switch (_x) {
              case 48: {
                const _x$2 = new _M0TPC16string10StringView(s_str, s_start + 1 | 0, s_end);
                rest$2 = _x$2;
                ch = _x;
                break _L$5;
              }
              case 46: {
                const _x$3 = new _M0TPC16string10StringView(s_str, s_start + 1 | 0, s_end);
                rest$2 = _x$3;
                ch = _x;
                break _L$5;
              }
              default: {
                break _L$4;
              }
            }
          } else {
            break _L$4;
          }
        }
        n_digits = n_digits - ((ch - 46 | 0) / 2 | 0) | 0;
        _tmp = rest$2.str;
        _tmp$2 = rest$2.start;
        _tmp$3 = rest$2.end;
        continue;
      }
      break;
    }
    if (n_digits > 0) {
      many_digits = true;
      mantissa = 0n;
      const _bind$4 = _M0FPC28internal7strconv20try__parse__19digits(s, mantissa);
      const _s$2 = _bind$4._0;
      const _new_mantissa = _bind$4._1;
      const _consumed_digit = _bind$4._2;
      mantissa = _new_mantissa;
      let _tmp$4;
      if (BigInt.asUintN(64, mantissa) >= BigInt.asUintN(64, _M0FPC28internal7strconv17min__19digit__int)) {
        _tmp$4 = _consumed_digit;
      } else {
        if (_M0MPC16string6String24char__length__ge_2einner(_s$2.str, 1, _s$2.start, _s$2.end)) {
          const _tmp$5 = _s$2.str;
          const _bind$5 = _M0MPC16string6String29offset__of__nth__char_2einner(_s$2.str, 1, _s$2.start, _s$2.end);
          let _tmp$6;
          if (_bind$5 === undefined) {
            _tmp$6 = _s$2.end;
          } else {
            const _Some = _bind$5;
            _tmp$6 = _Some;
          }
          const _x = new _M0TPC16string10StringView(_tmp$5, _tmp$6, _s$2.end);
          const _bind$6 = _M0FPC28internal7strconv20try__parse__19digits(_x, mantissa);
          const _new_mantissa$2 = _bind$6._1;
          const _consumed_digit$2 = _bind$6._2;
          mantissa = _new_mantissa$2;
          _tmp$4 = _consumed_digit$2;
        } else {
          return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(undefined);
        }
      }
      exponent = BigInt.asUintN(64, BigInt(_tmp$4));
      exponent = BigInt.asUintN(64, exponent + exp_number);
    }
    return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(new _M0TPC28internal7strconv6Number(exponent, mantissa, negative, many_digits));
  } else {
    return _M0FPC28internal7strconv11syntax__errGORPC28internal7strconv6NumberE();
  }
}
function _M0FPC28internal7strconv15parse__inf__nan(rest) {
  let pos;
  let rest$2;
  _L: {
    let rest$3;
    _L$2: {
      if ((rest.end - rest.start | 0) >= 1) {
        const _x = rest.str.charCodeAt(rest.start);
        switch (_x) {
          case 45: {
            const _x$2 = new _M0TPC16string10StringView(rest.str, rest.start + 1 | 0, rest.end);
            pos = false;
            rest$2 = _x$2;
            break _L;
          }
          case 43: {
            const _x$3 = new _M0TPC16string10StringView(rest.str, rest.start + 1 | 0, rest.end);
            rest$3 = _x$3;
            break _L$2;
          }
          default: {
            rest$3 = rest;
            break _L$2;
          }
        }
      } else {
        rest$3 = rest;
        break _L$2;
      }
    }
    pos = true;
    rest$2 = rest$3;
    break _L;
  }
  let _cursor_297 = 0;
  const _input_end_299 = rest$2.end - rest$2.start | 0;
  let _accept_state_300 = -1;
  let _match_end_301 = -1;
  let _labelled_block_result;
  _L$2: {
    let _labelled_block_result$2;
    _L$3: {
      if ((_cursor_297 + 2 | 0) < _input_end_299) {
        let _labelled_block_result$3;
        _L$4: {
          let _labelled_block_result$4;
          _L$5: {
            const _next_char_322 = rest$2.str.charCodeAt(rest$2.start + _cursor_297 | 0);
            _cursor_297 = _cursor_297 + 1 | 0;
            if (_next_char_322 < 79) {
              if (_next_char_322 < 74) {
                if (_next_char_322 < 73) {
                  _labelled_block_result = undefined;
                  break _L$2;
                } else {
                  _labelled_block_result$3 = undefined;
                  break _L$4;
                }
              } else {
                if (_next_char_322 > 77) {
                  _labelled_block_result$4 = undefined;
                  break _L$5;
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              }
            } else {
              if (_next_char_322 > 104) {
                if (_next_char_322 < 110) {
                  if (_next_char_322 < 106) {
                    _labelled_block_result$3 = undefined;
                    break _L$4;
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                } else {
                  if (_next_char_322 > 110) {
                    _labelled_block_result = undefined;
                    break _L$2;
                  } else {
                    _labelled_block_result$4 = undefined;
                    break _L$5;
                  }
                }
              } else {
                _labelled_block_result = undefined;
                break _L$2;
              }
            }
          }
          let _labelled_block_result$5;
          _L$6: {
            const _next_char_320 = rest$2.str.charCodeAt(rest$2.start + _cursor_297 | 0);
            _cursor_297 = _cursor_297 + 1 | 0;
            if (_next_char_320 < 66) {
              if (_next_char_320 < 65) {
                _labelled_block_result = undefined;
                break _L$2;
              } else {
                _labelled_block_result$5 = undefined;
                break _L$6;
              }
            } else {
              if (_next_char_320 > 96) {
                if (_next_char_320 < 98) {
                  _labelled_block_result$5 = undefined;
                  break _L$6;
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              } else {
                _labelled_block_result = undefined;
                break _L$2;
              }
            }
          }
          let _labelled_block_result$6;
          _L$7: {
            const _next_char_318 = rest$2.str.charCodeAt(rest$2.start + _cursor_297 | 0);
            _cursor_297 = _cursor_297 + 1 | 0;
            if (_next_char_318 < 79) {
              if (_next_char_318 < 78) {
                _labelled_block_result = undefined;
                break _L$2;
              } else {
                _labelled_block_result$6 = undefined;
                break _L$7;
              }
            } else {
              if (_next_char_318 > 109) {
                if (_next_char_318 < 111) {
                  _labelled_block_result$6 = undefined;
                  break _L$7;
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              } else {
                _labelled_block_result = undefined;
                break _L$2;
              }
            }
          }
          if (_cursor_297 < _input_end_299) {
            _labelled_block_result = undefined;
            break _L$2;
          } else {
            _accept_state_300 = 0;
            _match_end_301 = _cursor_297;
            _labelled_block_result = undefined;
            break _L$2;
          }
        }
        let _labelled_block_result$4;
        _L$5: {
          const _next_char_316 = rest$2.str.charCodeAt(rest$2.start + _cursor_297 | 0);
          _cursor_297 = _cursor_297 + 1 | 0;
          if (_next_char_316 < 79) {
            if (_next_char_316 < 78) {
              _labelled_block_result = undefined;
              break _L$2;
            } else {
              _labelled_block_result$4 = undefined;
              break _L$5;
            }
          } else {
            if (_next_char_316 > 109) {
              if (_next_char_316 < 111) {
                _labelled_block_result$4 = undefined;
                break _L$5;
              } else {
                _labelled_block_result = undefined;
                break _L$2;
              }
            } else {
              _labelled_block_result = undefined;
              break _L$2;
            }
          }
        }
        let _labelled_block_result$5;
        _L$6: {
          const _next_char_314 = rest$2.str.charCodeAt(rest$2.start + _cursor_297 | 0);
          _cursor_297 = _cursor_297 + 1 | 0;
          if (_next_char_314 < 71) {
            if (_next_char_314 < 70) {
              _labelled_block_result = undefined;
              break _L$2;
            } else {
              _labelled_block_result$5 = undefined;
              break _L$6;
            }
          } else {
            if (_next_char_314 > 101) {
              if (_next_char_314 < 103) {
                _labelled_block_result$5 = undefined;
                break _L$6;
              } else {
                _labelled_block_result = undefined;
                break _L$2;
              }
            } else {
              _labelled_block_result = undefined;
              break _L$2;
            }
          }
        }
        if (_cursor_297 < _input_end_299) {
          let _labelled_block_result$6;
          _L$7: {
            const _next_char_312 = rest$2.str.charCodeAt(rest$2.start + _cursor_297 | 0);
            _cursor_297 = _cursor_297 + 1 | 0;
            if (_next_char_312 < 74) {
              if (_next_char_312 < 73) {
                _labelled_block_result = undefined;
                break _L$2;
              } else {
                _labelled_block_result$6 = undefined;
                break _L$7;
              }
            } else {
              if (_next_char_312 > 104) {
                if (_next_char_312 < 106) {
                  _labelled_block_result$6 = undefined;
                  break _L$7;
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              } else {
                _labelled_block_result = undefined;
                break _L$2;
              }
            }
          }
          if ((_cursor_297 + 3 | 0) < _input_end_299) {
            let _labelled_block_result$7;
            _L$8: {
              const _next_char_310 = rest$2.str.charCodeAt(rest$2.start + _cursor_297 | 0);
              _cursor_297 = _cursor_297 + 1 | 0;
              if (_next_char_310 < 79) {
                if (_next_char_310 < 78) {
                  _labelled_block_result = undefined;
                  break _L$2;
                } else {
                  _labelled_block_result$7 = undefined;
                  break _L$8;
                }
              } else {
                if (_next_char_310 > 109) {
                  if (_next_char_310 < 111) {
                    _labelled_block_result$7 = undefined;
                    break _L$8;
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              }
            }
            let _labelled_block_result$8;
            _L$9: {
              const _next_char_308 = rest$2.str.charCodeAt(rest$2.start + _cursor_297 | 0);
              _cursor_297 = _cursor_297 + 1 | 0;
              if (_next_char_308 < 74) {
                if (_next_char_308 < 73) {
                  _labelled_block_result = undefined;
                  break _L$2;
                } else {
                  _labelled_block_result$8 = undefined;
                  break _L$9;
                }
              } else {
                if (_next_char_308 > 104) {
                  if (_next_char_308 < 106) {
                    _labelled_block_result$8 = undefined;
                    break _L$9;
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              }
            }
            let _labelled_block_result$9;
            _L$10: {
              const _next_char_306 = rest$2.str.charCodeAt(rest$2.start + _cursor_297 | 0);
              _cursor_297 = _cursor_297 + 1 | 0;
              if (_next_char_306 < 85) {
                if (_next_char_306 < 84) {
                  _labelled_block_result = undefined;
                  break _L$2;
                } else {
                  _labelled_block_result$9 = undefined;
                  break _L$10;
                }
              } else {
                if (_next_char_306 > 115) {
                  if (_next_char_306 < 117) {
                    _labelled_block_result$9 = undefined;
                    break _L$10;
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              }
            }
            let _labelled_block_result$10;
            _L$11: {
              const _next_char_304 = rest$2.str.charCodeAt(rest$2.start + _cursor_297 | 0);
              _cursor_297 = _cursor_297 + 1 | 0;
              if (_next_char_304 < 90) {
                if (_next_char_304 < 89) {
                  _labelled_block_result = undefined;
                  break _L$2;
                } else {
                  _labelled_block_result$10 = undefined;
                  break _L$11;
                }
              } else {
                if (_next_char_304 > 120) {
                  if (_next_char_304 < 122) {
                    _labelled_block_result$10 = undefined;
                    break _L$11;
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              }
            }
            if (_cursor_297 < _input_end_299) {
              _labelled_block_result = undefined;
              break _L$2;
            } else {
              _labelled_block_result$2 = undefined;
              break _L$3;
            }
          } else {
            _labelled_block_result = undefined;
            break _L$2;
          }
        } else {
          _labelled_block_result$2 = undefined;
          break _L$3;
        }
      } else {
        _labelled_block_result = undefined;
        break _L$2;
      }
    }
    _accept_state_300 = 1;
    _match_end_301 = _cursor_297;
    _labelled_block_result = undefined;
    break _L$2;
  }
  const _bind = _accept_state_300;
  switch (_bind) {
    case 0: {
      return new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok(_M0FPC16double14not__a__number);
    }
    case 1: {
      return pos ? new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok(_M0FPC16double8infinity) : new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok(_M0FPC16double13neg__infinity);
    }
    default: {
      return _M0FPC28internal7strconv11syntax__errGdE();
    }
  }
}
function _M0FPC28internal7strconv12checked__mul(a, b) {
  if (BigInt.asUintN(64, a) === BigInt.asUintN(64, 0n) || BigInt.asUintN(64, b) === BigInt.asUintN(64, 0n)) {
    return _M0FPC28internal7strconv12checked__mulN6constrS2256;
  }
  if (BigInt.asUintN(64, a) === BigInt.asUintN(64, 1n)) {
    return b;
  }
  if (BigInt.asUintN(64, b) === BigInt.asUintN(64, 1n)) {
    return a;
  }
  if ($i64_clz(b) === 0 || $i64_clz(a) === 0) {
    return undefined;
  }
  if (b === 0n) {
    $panic();
  }
  const quotient = BigInt.asUintN(64, BigInt.asUintN(64, 18446744073709551615n) / BigInt.asUintN(64, b));
  if (BigInt.asUintN(64, a) > BigInt.asUintN(64, quotient)) {
    return undefined;
  }
  return BigInt.asUintN(64, a * b);
}
function _M0FPC28internal7strconv17check__underscore(str) {
  if (_M0MPC16string10StringView20contains__code__unit(str, 95)) {
    let rest;
    if ((str.end - str.start | 0) >= 1) {
      const _x = str.str.charCodeAt(str.start);
      switch (_x) {
        case 43: {
          const _x$2 = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
          rest = _x$2;
          break;
        }
        case 45: {
          const _x$3 = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
          rest = _x$3;
          break;
        }
        default: {
          rest = str;
        }
      }
    } else {
      rest = str;
    }
    let rest$2;
    let allow_underscore;
    let hex;
    _L: {
      let _cursor_216 = 0;
      const _input_end_218 = rest.end - rest.start | 0;
      let _accept_state_219 = -1;
      let _match_end_220 = -1;
      let _labelled_block_result;
      _L$2: {
        if ((_cursor_216 + 1 | 0) < _input_end_218) {
          if (rest.str.charCodeAt(rest.start + _cursor_216 | 0) === 48) {
            _cursor_216 = _cursor_216 + 1 | 0;
            let _labelled_block_result$2;
            _L$3: {
              let _labelled_block_result$3;
              _L$4: {
                let _labelled_block_result$4;
                _L$5: {
                  const _next_char_222 = rest.str.charCodeAt(rest.start + _cursor_216 | 0);
                  _cursor_216 = _cursor_216 + 1 | 0;
                  if (_next_char_222 < 89) {
                    if (_next_char_222 < 79) {
                      if (_next_char_222 === 66) {
                        _labelled_block_result$2 = undefined;
                        break _L$3;
                      } else {
                        _labelled_block_result = undefined;
                        break _L$2;
                      }
                    } else {
                      if (_next_char_222 > 79) {
                        if (_next_char_222 < 88) {
                          _labelled_block_result = undefined;
                          break _L$2;
                        } else {
                          _labelled_block_result$4 = undefined;
                          break _L$5;
                        }
                      } else {
                        _labelled_block_result$3 = undefined;
                        break _L$4;
                      }
                    }
                  } else {
                    if (_next_char_222 > 97) {
                      if (_next_char_222 < 112) {
                        if (_next_char_222 < 99) {
                          _labelled_block_result$2 = undefined;
                          break _L$3;
                        } else {
                          if (_next_char_222 > 110) {
                            _labelled_block_result$3 = undefined;
                            break _L$4;
                          } else {
                            _labelled_block_result = undefined;
                            break _L$2;
                          }
                        }
                      } else {
                        if (_next_char_222 > 119) {
                          if (_next_char_222 < 121) {
                            _labelled_block_result$4 = undefined;
                            break _L$5;
                          } else {
                            _labelled_block_result = undefined;
                            break _L$2;
                          }
                        } else {
                          _labelled_block_result = undefined;
                          break _L$2;
                        }
                      }
                    } else {
                      _labelled_block_result = undefined;
                      break _L$2;
                    }
                  }
                }
                _accept_state_219 = 2;
                _match_end_220 = _cursor_216;
                _labelled_block_result = undefined;
                break _L$2;
              }
              _accept_state_219 = 1;
              _match_end_220 = _cursor_216;
              _labelled_block_result = undefined;
              break _L$2;
            }
            _accept_state_219 = 0;
            _match_end_220 = _cursor_216;
            _labelled_block_result = undefined;
            break _L$2;
          } else {
            _labelled_block_result = undefined;
            break _L$2;
          }
        } else {
          _labelled_block_result = undefined;
          break _L$2;
        }
      }
      const _bind = _accept_state_219;
      switch (_bind) {
        case 2: {
          const rest$3 = _M0MPC16string10StringView12unsafe__view(rest, _match_end_220, _input_end_218);
          rest$2 = rest$3;
          allow_underscore = true;
          hex = true;
          break _L;
        }
        case 1: {
          const rest$4 = _M0MPC16string10StringView12unsafe__view(rest, _match_end_220, _input_end_218);
          rest$2 = rest$4;
          allow_underscore = true;
          hex = false;
          break _L;
        }
        case 0: {
          const rest$5 = _M0MPC16string10StringView12unsafe__view(rest, _match_end_220, _input_end_218);
          rest$2 = rest$5;
          allow_underscore = true;
          hex = false;
          break _L;
        }
        default: {
          rest$2 = rest;
          allow_underscore = false;
          hex = false;
          break _L;
        }
      }
    }
    let _tmp = rest$2.str;
    let _tmp$2 = rest$2.start;
    let _tmp$3 = rest$2.end;
    let _tmp$4 = allow_underscore;
    let _tmp$5 = false;
    while (true) {
      const rest_str = _tmp;
      const rest_start = _tmp$2;
      const rest_end = _tmp$3;
      const allow_underscore$2 = _tmp$4;
      const follow_underscore = _tmp$5;
      let rest$3;
      _L$2: {
        _L$3: {
          let rest$4;
          _L$4: {
            _L$5: {
              let rest$5;
              _L$6: {
                let rest$6;
                _L$7: {
                  if ((rest_end - rest_start | 0) === 0) {
                    return true;
                  } else {
                    if ((rest_end - rest_start | 0) === 1) {
                      const _x = rest_str.charCodeAt(rest_start);
                      if (_x === 95) {
                        return false;
                      } else {
                        if (_x >= 48 && _x <= 57) {
                          const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                          rest$6 = _x$2;
                          break _L$7;
                        } else {
                          if (_x >= 97 && _x <= 102) {
                            const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                            if (hex) {
                              rest$5 = _x$2;
                              break _L$6;
                            } else {
                              if (_x === 101) {
                                if (follow_underscore === true) {
                                  break _L$5;
                                } else {
                                  rest$4 = _x$2;
                                  break _L$4;
                                }
                              } else {
                                if (follow_underscore === true) {
                                  break _L$3;
                                } else {
                                  rest$3 = _x$2;
                                  break _L$2;
                                }
                              }
                            }
                          } else {
                            if (_x >= 65 && _x <= 70) {
                              const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                              if (hex) {
                                rest$5 = _x$2;
                                break _L$6;
                              } else {
                                if (_x === 69) {
                                  if (follow_underscore === true) {
                                    break _L$5;
                                  } else {
                                    rest$4 = _x$2;
                                    break _L$4;
                                  }
                                } else {
                                  if (follow_underscore === true) {
                                    break _L$3;
                                  } else {
                                    rest$3 = _x$2;
                                    break _L$2;
                                  }
                                }
                              }
                            } else {
                              if (_x === 46) {
                                if (follow_underscore === true) {
                                  break _L$5;
                                } else {
                                  const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                                  rest$4 = _x$2;
                                  break _L$4;
                                }
                              } else {
                                if (_x === 43) {
                                  if (follow_underscore === true) {
                                    break _L$5;
                                  } else {
                                    const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                                    rest$4 = _x$2;
                                    break _L$4;
                                  }
                                } else {
                                  if (_x === 45) {
                                    if (follow_underscore === true) {
                                      break _L$5;
                                    } else {
                                      const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                                      rest$4 = _x$2;
                                      break _L$4;
                                    }
                                  } else {
                                    if (follow_underscore === true) {
                                      break _L$3;
                                    } else {
                                      const _bind = _M0MPC16string6String29offset__of__nth__char_2einner(rest_str, 1, rest_start, rest_end);
                                      let _tmp$6;
                                      if (_bind === undefined) {
                                        _tmp$6 = rest_end;
                                      } else {
                                        const _Some = _bind;
                                        _tmp$6 = _Some;
                                      }
                                      const _x$2 = new _M0TPC16string10StringView(rest_str, _tmp$6, rest_end);
                                      rest$3 = _x$2;
                                      break _L$2;
                                    }
                                  }
                                }
                              }
                            }
                          }
                        }
                      }
                    } else {
                      const _x = rest_str.charCodeAt(rest_start);
                      if (_x === 95) {
                        if (allow_underscore$2 === false) {
                          return false;
                        } else {
                          const _bind = rest_start + 1 | 0;
                          _tmp$2 = _bind;
                          _tmp$4 = false;
                          _tmp$5 = true;
                          continue;
                        }
                      } else {
                        if (_x >= 48 && _x <= 57) {
                          const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                          rest$6 = _x$2;
                          break _L$7;
                        } else {
                          if (_x >= 97 && _x <= 102) {
                            const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                            if (hex) {
                              rest$5 = _x$2;
                              break _L$6;
                            } else {
                              if (_x === 101) {
                                if (follow_underscore === true) {
                                  break _L$5;
                                } else {
                                  rest$4 = _x$2;
                                  break _L$4;
                                }
                              } else {
                                if (follow_underscore === true) {
                                  break _L$3;
                                } else {
                                  rest$3 = _x$2;
                                  break _L$2;
                                }
                              }
                            }
                          } else {
                            if (_x >= 65 && _x <= 70) {
                              const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                              if (hex) {
                                rest$5 = _x$2;
                                break _L$6;
                              } else {
                                if (_x === 69) {
                                  if (follow_underscore === true) {
                                    break _L$5;
                                  } else {
                                    rest$4 = _x$2;
                                    break _L$4;
                                  }
                                } else {
                                  if (follow_underscore === true) {
                                    break _L$3;
                                  } else {
                                    rest$3 = _x$2;
                                    break _L$2;
                                  }
                                }
                              }
                            } else {
                              if (_x === 46) {
                                if (follow_underscore === true) {
                                  break _L$5;
                                } else {
                                  const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                                  rest$4 = _x$2;
                                  break _L$4;
                                }
                              } else {
                                if (_x === 43) {
                                  if (follow_underscore === true) {
                                    break _L$5;
                                  } else {
                                    const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                                    rest$4 = _x$2;
                                    break _L$4;
                                  }
                                } else {
                                  if (_x === 45) {
                                    if (follow_underscore === true) {
                                      break _L$5;
                                    } else {
                                      const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                                      rest$4 = _x$2;
                                      break _L$4;
                                    }
                                  } else {
                                    if (follow_underscore === true) {
                                      break _L$3;
                                    } else {
                                      const _bind = _M0MPC16string6String29offset__of__nth__char_2einner(rest_str, 1, rest_start, rest_end);
                                      let _tmp$6;
                                      if (_bind === undefined) {
                                        _tmp$6 = rest_end;
                                      } else {
                                        const _Some = _bind;
                                        _tmp$6 = _Some;
                                      }
                                      const _x$2 = new _M0TPC16string10StringView(rest_str, _tmp$6, rest_end);
                                      rest$3 = _x$2;
                                      break _L$2;
                                    }
                                  }
                                }
                              }
                            }
                          }
                        }
                      }
                    }
                  }
                }
                _tmp = rest$6.str;
                _tmp$2 = rest$6.start;
                _tmp$3 = rest$6.end;
                _tmp$4 = true;
                _tmp$5 = false;
                continue;
              }
              _tmp = rest$5.str;
              _tmp$2 = rest$5.start;
              _tmp$3 = rest$5.end;
              _tmp$4 = true;
              _tmp$5 = false;
              continue;
            }
            return false;
          }
          _tmp = rest$4.str;
          _tmp$2 = rest$4.start;
          _tmp$3 = rest$4.end;
          _tmp$4 = false;
          _tmp$5 = false;
          continue;
        }
        return false;
      }
      _tmp = rest$3.str;
      _tmp$2 = rest$3.start;
      _tmp$3 = rest$3.end;
      _tmp$4 = false;
      _tmp$5 = false;
      continue;
    }
  } else {
    return true;
  }
}
function _M0FPC28internal7strconv14eisel__umul128(a, b) {
  return new _M0TPC28internal7strconv12EiselProduct(BigInt.asUintN(64, a * b), _M0MPC16uint646UInt647mul__hi(a, b));
}
function _M0FPC28internal7strconv20try__eisel__lemire64(mantissa, exponent, negative) {
  if (BigInt.asUintN(64, mantissa) === BigInt.asUintN(64, 0n)) {
    return negative ? $i64_reinterpret_f64(9223372036854775808n) : 0;
  }
  if (BigInt.asIntN(64, exponent) < BigInt.asIntN(64, 18446744073709551268n) || BigInt.asIntN(64, exponent) > BigInt.asIntN(64, 347n)) {
    return _M0FPC16double14not__a__number;
  }
  const exponent$2 = Number(BigInt.asIntN(32, exponent)) | 0;
  const table_index = Math.imul(exponent$2 - -348 | 0, 2) | 0;
  const pow_hi = table_index >>> 0 < _M0FPC28internal7strconv27eisel__lemire__pow10__table.length ? _M0FPC28internal7strconv27eisel__lemire__pow10__table[table_index] : $oob();
  const _p = table_index + 1 | 0;
  const pow_lo = _p >>> 0 < _M0FPC28internal7strconv27eisel__lemire__pow10__table.length ? _M0FPC28internal7strconv27eisel__lemire__pow10__table[_p] : $oob();
  const pow_exp2 = 1 + (Math.imul(exponent$2, 108853) >> 15) | 0;
  const leading_zeros = $i64_clz(mantissa);
  const normalized = BigInt.asUintN(64, mantissa << BigInt(leading_zeros & 63));
  let result_exp2 = ((pow_exp2 + 63 | 0) + 1023 | 0) - leading_zeros | 0;
  const product = _M0FPC28internal7strconv14eisel__umul128(normalized, pow_hi);
  let product_hi = product.hi;
  let product_lo = product.lo;
  if (BigInt.asUintN(64, BigInt.asUintN(64, product_hi & 511n)) === BigInt.asUintN(64, 511n) && BigInt.asUintN(64, BigInt.asUintN(64, product_lo + normalized)) < BigInt.asUintN(64, normalized)) {
    const wider = _M0FPC28internal7strconv14eisel__umul128(normalized, pow_lo);
    let merged_hi = product_hi;
    const merged_lo = BigInt.asUintN(64, product_lo + wider.hi);
    if (BigInt.asUintN(64, merged_lo) < BigInt.asUintN(64, product_lo)) {
      merged_hi = BigInt.asUintN(64, merged_hi + 1n);
    }
    if (BigInt.asUintN(64, BigInt.asUintN(64, merged_hi & 511n)) === BigInt.asUintN(64, 511n) && (BigInt.asUintN(64, BigInt.asUintN(64, merged_lo + 1n)) === BigInt.asUintN(64, 0n) && BigInt.asUintN(64, BigInt.asUintN(64, wider.lo + normalized)) < BigInt.asUintN(64, normalized))) {
      return _M0FPC16double14not__a__number;
    }
    product_hi = merged_hi;
    product_lo = merged_lo;
  }
  const top_bit = Number(BigInt.asIntN(32, BigInt.asUintN(64, BigInt.asUintN(64, product_hi) >> BigInt(63 & 63)))) | 0;
  let result_mantissa = BigInt.asUintN(64, BigInt.asUintN(64, product_hi) >> BigInt(top_bit + 9 & 63));
  result_exp2 = result_exp2 - (1 - top_bit | 0) | 0;
  if (BigInt.asUintN(64, product_lo) === BigInt.asUintN(64, 0n) && (BigInt.asUintN(64, BigInt.asUintN(64, product_hi & 511n)) === BigInt.asUintN(64, 0n) && BigInt.asUintN(64, BigInt.asUintN(64, result_mantissa & 3n)) === BigInt.asUintN(64, 1n))) {
    return _M0FPC16double14not__a__number;
  }
  result_mantissa = BigInt.asUintN(64, result_mantissa + BigInt.asUintN(64, result_mantissa & 1n));
  result_mantissa = BigInt.asUintN(64, BigInt.asUintN(64, result_mantissa) >> BigInt(1 & 63));
  if (BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, result_mantissa) >> BigInt(53 & 63))) > BigInt.asUintN(64, 0n)) {
    result_mantissa = BigInt.asUintN(64, BigInt.asUintN(64, result_mantissa) >> BigInt(1 & 63));
    result_exp2 = result_exp2 + 1 | 0;
  }
  if (result_exp2 <= 0 || result_exp2 >= 2047) {
    return _M0FPC16double14not__a__number;
  }
  const exponent_bits = BigInt.asUintN(64, BigInt.asUintN(64, BigInt(result_exp2 >>> 0)) << BigInt(52 & 63));
  let result_bits = BigInt.asUintN(64, exponent_bits | BigInt.asUintN(64, result_mantissa & 4503599627370495n));
  if (negative) {
    result_bits = BigInt.asUintN(64, result_bits | 9223372036854775808n);
  }
  return $i64_reinterpret_f64(result_bits);
}
function _M0MPC28internal7strconv7Decimal9new__priv() {
  return new _M0TPC28internal7strconv7Decimal($makebytes(800, 0), 0, 0, false, false, 0);
}
function _M0MPC28internal7strconv7Decimal4trim(self) {
  while (true) {
    let _tmp;
    if (self.digits_num > 0) {
      const _tmp$2 = self.digits;
      const _tmp$3 = self.digits_num - 1 | 0;
      _tmp = (_tmp$3 >>> 0 < _tmp$2.length ? _tmp$2[_tmp$3] : $oob()) === 0;
    } else {
      _tmp = false;
    }
    if (_tmp) {
      self.digits_num = self.digits_num - 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (self.digits_num === 0) {
    self.decimal_point = 0;
    return;
  } else {
    return;
  }
}
function _M0FPC28internal7strconv26parse__decimal__from__view(str) {
  const d = _M0MPC28internal7strconv7Decimal9new__priv();
  let has_dp = false;
  let has_digits = false;
  let rest;
  _L: {
    _L$2: {
      if ((str.end - str.start | 0) >= 1) {
        const _x = str.str.charCodeAt(str.start);
        switch (_x) {
          case 45: {
            const _x$2 = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
            d.negative = true;
            rest = _x$2;
            break;
          }
          case 43: {
            rest = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
            break;
          }
          default: {
            break _L$2;
          }
        }
      } else {
        break _L$2;
      }
      break _L;
    }
    rest = str;
  }
  let rest$2;
  let _tmp = rest;
  while (true) {
    const rest$3 = _tmp;
    let rest$4;
    _L$2: {
      _L$3: {
        if ((rest$3.end - rest$3.start | 0) >= 1) {
          const _x = rest$3.str.charCodeAt(rest$3.start);
          if (_x === 95) {
            const _x$2 = new _M0TPC16string10StringView(rest$3.str, rest$3.start + 1 | 0, rest$3.end);
            _tmp = _x$2;
            continue;
          } else {
            if (_x === 46) {
              const _x$2 = new _M0TPC16string10StringView(rest$3.str, rest$3.start + 1 | 0, rest$3.end);
              if (!has_dp) {
                has_dp = true;
                d.decimal_point = d.digits_num;
                _tmp = _x$2;
                continue;
              } else {
                const _bind = _M0FPC28internal7strconv11syntax__errGuE();
                if (_bind.$tag === 1) {
                  const _ok = _bind;
                  _ok._0;
                } else {
                  return _bind;
                }
              }
            } else {
              if (_x >= 48 && _x <= 57) {
                const _x$2 = new _M0TPC16string10StringView(rest$3.str, rest$3.start + 1 | 0, rest$3.end);
                has_digits = true;
                if (_x === 48 && d.digits_num === 0) {
                  d.decimal_point = d.decimal_point - 1 | 0;
                  _tmp = _x$2;
                  continue;
                }
                if (d.digits_num < d.digits.length) {
                  const _tmp$2 = d.digits;
                  const _tmp$3 = d.digits_num;
                  if (_tmp$3 >>> 0 < _tmp$2.length) {
                    _tmp$2[_tmp$3] = (_x - 48 | 0) & 255;
                  } else {
                    $oob();
                  }
                  d.digits_num = d.digits_num + 1 | 0;
                } else {
                  if (!has_dp) {
                    d.overflowed = d.overflowed + 1 | 0;
                  }
                  if (_x !== 48) {
                    d.truncated = true;
                  }
                }
                _tmp = _x$2;
                continue;
              } else {
                rest$4 = rest$3;
                break _L$3;
              }
            }
          }
        } else {
          rest$4 = rest$3;
          break _L$3;
        }
        break _L$2;
      }
      rest$2 = rest$4;
      break;
    }
    continue;
  }
  if (has_digits) {
    if (!has_dp) {
      d.decimal_point = d.digits_num;
    }
    let rest$3;
    let rest$4;
    _L$2: {
      _L$3: {
        if ((rest$2.end - rest$2.start | 0) >= 1) {
          const _x = rest$2.str.charCodeAt(rest$2.start);
          switch (_x) {
            case 101: {
              const _x$2 = new _M0TPC16string10StringView(rest$2.str, rest$2.start + 1 | 0, rest$2.end);
              rest$4 = _x$2;
              break _L$3;
            }
            case 69: {
              const _x$3 = new _M0TPC16string10StringView(rest$2.str, rest$2.start + 1 | 0, rest$2.end);
              rest$4 = _x$3;
              break _L$3;
            }
            default: {
              rest$3 = rest$2;
            }
          }
        } else {
          rest$3 = rest$2;
        }
        break _L$2;
      }
      let exp_sign = 1;
      let rest$5;
      if ((rest$4.end - rest$4.start | 0) >= 1) {
        const _x = rest$4.str.charCodeAt(rest$4.start);
        switch (_x) {
          case 43: {
            rest$5 = new _M0TPC16string10StringView(rest$4.str, rest$4.start + 1 | 0, rest$4.end);
            break;
          }
          case 45: {
            const _x$2 = new _M0TPC16string10StringView(rest$4.str, rest$4.start + 1 | 0, rest$4.end);
            exp_sign = -1;
            rest$5 = _x$2;
            break;
          }
          default: {
            rest$5 = rest$4;
          }
        }
      } else {
        rest$5 = rest$4;
      }
      _L$4: {
        _L$5: {
          if ((rest$5.end - rest$5.start | 0) >= 1) {
            const _x = rest$5.str.charCodeAt(rest$5.start);
            if (_x >= 48 && _x <= 57) {
              const effective_dp = d.decimal_point + d.overflowed | 0;
              const exp_limit = exp_sign > 0 ? (effective_dp < 311 ? 311 - effective_dp | 0 : 0) : effective_dp > -331 ? effective_dp + 331 | 0 : 0;
              let exp = 0;
              let rest$6;
              let _tmp$2 = rest$5;
              while (true) {
                const rest$7 = _tmp$2;
                let rest$8;
                _L$6: {
                  if ((rest$7.end - rest$7.start | 0) >= 1) {
                    const _x$2 = rest$7.str.charCodeAt(rest$7.start);
                    if (_x$2 === 95) {
                      const _x$3 = new _M0TPC16string10StringView(rest$7.str, rest$7.start + 1 | 0, rest$7.end);
                      _tmp$2 = _x$3;
                      continue;
                    } else {
                      if (_x$2 >= 48 && _x$2 <= 57) {
                        const _x$3 = new _M0TPC16string10StringView(rest$7.str, rest$7.start + 1 | 0, rest$7.end);
                        if (exp < exp_limit) {
                          exp = (Math.imul(exp, 10) | 0) + (_x$2 - 48 | 0) | 0;
                          if (exp > exp_limit) {
                            exp = exp_limit;
                          }
                        }
                        _tmp$2 = _x$3;
                        continue;
                      } else {
                        rest$8 = rest$7;
                        break _L$6;
                      }
                    }
                  } else {
                    rest$8 = rest$7;
                    break _L$6;
                  }
                }
                rest$6 = rest$8;
                break;
              }
              d.decimal_point = d.decimal_point + (Math.imul(exp_sign, exp) | 0) | 0;
              rest$3 = rest$6;
            } else {
              break _L$5;
            }
          } else {
            break _L$5;
          }
          break _L$4;
        }
        const _bind = _M0FPC28internal7strconv11syntax__errGRPC16string10StringViewE();
        if (_bind.$tag === 1) {
          const _ok = _bind;
          rest$3 = _ok._0;
        } else {
          return _bind;
        }
      }
    }
    if ((rest$3.end - rest$3.start | 0) === 0) {
      _M0MPC28internal7strconv7Decimal4trim(d);
      return new _M0DTPC16result6ResultGRPC28internal7strconv7DecimalRPC15error5ErrorE2Ok(d);
    } else {
      return _M0FPC28internal7strconv11syntax__errGRPC16string10StringViewE();
    }
  } else {
    return _M0FPC28internal7strconv11syntax__errGRPC16string10StringViewE();
  }
}
function _M0FPC28internal7strconv20parse__decimal__priv(str) {
  return _M0FPC28internal7strconv26parse__decimal__from__view(str);
}
function _M0FPC28internal7strconv14assemble__bits(mantissa, exponent, negative) {
  const biased_exp = exponent - _M0FPC28internal7strconv12double__info.bias | 0;
  let bits = BigInt.asUintN(64, mantissa & BigInt.asUintN(64, BigInt.asUintN(64, 1n << BigInt(_M0FPC28internal7strconv12double__info.mantissa_bits & 63)) - 1n));
  const exp_bits = BigInt.asUintN(64, BigInt(biased_exp & ((1 << _M0FPC28internal7strconv12double__info.exponent_bits) - 1 | 0)));
  bits = BigInt.asUintN(64, bits | BigInt.asUintN(64, exp_bits << BigInt(_M0FPC28internal7strconv12double__info.mantissa_bits & 63)));
  if (negative) {
    bits = BigInt.asUintN(64, bits | BigInt.asUintN(64, BigInt.asUintN(64, 1n << BigInt(_M0FPC28internal7strconv12double__info.mantissa_bits & 63)) << BigInt(_M0FPC28internal7strconv12double__info.exponent_bits & 63)));
  }
  return bits;
}
function _M0MPC28internal7strconv7Decimal17should__round__up(self, d) {
  if (d < 0 || d >= self.digits_num) {
    return false;
  }
  let _tmp;
  const _tmp$2 = self.digits;
  if ((d >>> 0 < _tmp$2.length ? _tmp$2[d] : $oob()) === 5) {
    _tmp = (d + 1 | 0) === self.digits_num;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    if (self.truncated) {
      return true;
    }
    let _tmp$3;
    if (d > 0) {
      const _tmp$4 = self.digits;
      const _tmp$5 = d - 1 | 0;
      _tmp$3 = ((_tmp$5 >>> 0 < _tmp$4.length ? _tmp$4[_tmp$5] : $oob()) % 2 | 0) !== 0;
    } else {
      _tmp$3 = false;
    }
    return _tmp$3;
  }
  const _tmp$3 = self.digits;
  return (d >>> 0 < _tmp$3.length ? _tmp$3[d] : $oob()) >= 5;
}
function _M0MPC28internal7strconv7Decimal16rounded__integer(self) {
  if (self.decimal_point > 20) {
    return 18446744073709551615n;
  }
  let _tmp = 0n;
  let _tmp$2 = 0;
  while (true) {
    const n = _tmp;
    const i = _tmp$2;
    if (i < self.decimal_point && i < self.digits_num) {
      const _tmp$3 = BigInt.asUintN(64, n * 10n);
      const _tmp$4 = self.digits;
      const _p = i >>> 0 < _tmp$4.length ? _tmp$4[i] : $oob();
      _tmp = BigInt.asUintN(64, _tmp$3 + BigInt.asUintN(64, BigInt(_p)));
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      let n$2;
      let _tmp$3 = n;
      let _tmp$4 = i;
      while (true) {
        const n$3 = _tmp$3;
        const i$2 = _tmp$4;
        if (i$2 < self.decimal_point) {
          _tmp$3 = BigInt.asUintN(64, n$3 * 10n);
          _tmp$4 = i$2 + 1 | 0;
          continue;
        } else {
          n$2 = n$3;
          break;
        }
      }
      return _M0MPC28internal7strconv7Decimal17should__round__up(self, self.decimal_point) ? BigInt.asUintN(64, n$2 + 1n) : n$2;
    }
  }
}
function _M0MPC28internal7strconv7Decimal11new__digits(self, s) {
  const new_digits = (s >>> 0 < _M0FPC28internal7strconv19left__shift__cheats.length ? _M0FPC28internal7strconv19left__shift__cheats[s] : $oob())._0;
  const cheat_num = (s >>> 0 < _M0FPC28internal7strconv19left__shift__cheats.length ? _M0FPC28internal7strconv19left__shift__cheats[s] : $oob())._1;
  const _bind = cheat_num.length;
  let less;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      const code_unit = cheat_num.charCodeAt(i);
      if (i >= self.digits_num) {
        less = true;
        break;
      }
      const d = code_unit - 48 | 0;
      const _tmp$2 = self.digits;
      if ((i >>> 0 < _tmp$2.length ? _tmp$2[i] : $oob()) !== d) {
        const _tmp$3 = self.digits;
        less = (i >>> 0 < _tmp$3.length ? _tmp$3[i] : $oob()) < d;
        break;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      less = false;
      break;
    }
  }
  return less ? new_digits - 1 | 0 : new_digits;
}
function _M0MPC28internal7strconv7Decimal11left__shift(self, s) {
  const new_digits = _M0MPC28internal7strconv7Decimal11new__digits(self, s);
  let read_index = self.digits_num - 1 | 0;
  let write_index = self.digits_num + new_digits | 0;
  let acc = 0n;
  while (true) {
    if (read_index >= 0) {
      const _tmp = self.digits;
      const _tmp$2 = read_index;
      const _p = _tmp$2 >>> 0 < _tmp.length ? _tmp[_tmp$2] : $oob();
      const d = BigInt.asUintN(64, BigInt(_p));
      acc = BigInt.asUintN(64, acc + BigInt.asUintN(64, d << BigInt(s & 63)));
      const _tmp$3 = acc;
      if (10n === 0n) {
        $panic();
      }
      const quo = BigInt.asUintN(64, BigInt.asIntN(64, _tmp$3) / BigInt.asIntN(64, 10n));
      const rem = Number(BigInt.asIntN(32, BigInt.asUintN(64, acc - BigInt.asUintN(64, quo * 10n)))) | 0;
      write_index = write_index - 1 | 0;
      if (write_index < self.digits.length) {
        const _tmp$4 = self.digits;
        const _tmp$5 = write_index;
        if (_tmp$5 >>> 0 < _tmp$4.length) {
          _tmp$4[_tmp$5] = rem & 255;
        } else {
          $oob();
        }
      } else {
        if (rem !== 0) {
          self.truncated = true;
        }
      }
      acc = quo;
      read_index = read_index - 1 | 0;
      continue;
    } else {
      break;
    }
  }
  while (true) {
    if (BigInt.asIntN(64, acc) > BigInt.asIntN(64, 0n)) {
      const _tmp = acc;
      if (10n === 0n) {
        $panic();
      }
      const quo = BigInt.asUintN(64, BigInt.asIntN(64, _tmp) / BigInt.asIntN(64, 10n));
      const rem = Number(BigInt.asIntN(32, BigInt.asUintN(64, acc - BigInt.asUintN(64, 10n * quo)))) | 0;
      write_index = write_index - 1 | 0;
      if (write_index < self.digits.length) {
        const _tmp$2 = self.digits;
        const _tmp$3 = write_index;
        if (_tmp$3 >>> 0 < _tmp$2.length) {
          _tmp$2[_tmp$3] = rem & 255;
        } else {
          $oob();
        }
      } else {
        if (rem !== 0) {
          self.truncated = true;
        }
      }
      acc = quo;
      continue;
    } else {
      break;
    }
  }
  self.digits_num = self.digits_num + new_digits | 0;
  if (self.digits_num > self.digits.length) {
    self.digits_num = self.digits.length;
  }
  self.decimal_point = self.decimal_point + new_digits | 0;
  _M0MPC28internal7strconv7Decimal4trim(self);
}
function _M0MPC28internal7strconv7Decimal12right__shift(self, s) {
  let read_index = 0;
  let write_index = 0;
  let acc = 0n;
  while (true) {
    if (BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, acc) >> BigInt(s & 63))) === BigInt.asUintN(64, 0n)) {
      if (read_index >= self.digits_num) {
        while (true) {
          if (BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, acc) >> BigInt(s & 63))) === BigInt.asUintN(64, 0n)) {
            acc = BigInt.asUintN(64, acc * 10n);
            read_index = read_index + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        break;
      }
      const _tmp = self.digits;
      const _tmp$2 = read_index;
      const d = _tmp$2 >>> 0 < _tmp.length ? _tmp[_tmp$2] : $oob();
      acc = BigInt.asUintN(64, BigInt.asUintN(64, acc * 10n) + BigInt.asUintN(64, BigInt(d)));
      read_index = read_index + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  self.decimal_point = self.decimal_point - (read_index - 1 | 0) | 0;
  const mask = BigInt.asUintN(64, BigInt.asUintN(64, 1n << BigInt(s & 63)) - 1n);
  while (true) {
    if (read_index < self.digits_num) {
      const out = BigInt.asUintN(64, BigInt.asUintN(64, acc) >> BigInt(s & 63));
      const _tmp = self.digits;
      const _tmp$2 = write_index;
      if (_tmp$2 >>> 0 < _tmp.length) {
        _tmp[_tmp$2] = (Number(BigInt.asIntN(32, out)) | 0) & 255;
      } else {
        $oob();
      }
      write_index = write_index + 1 | 0;
      acc = BigInt.asUintN(64, acc & mask);
      const _tmp$3 = self.digits;
      const _tmp$4 = read_index;
      const d = _tmp$4 >>> 0 < _tmp$3.length ? _tmp$3[_tmp$4] : $oob();
      acc = BigInt.asUintN(64, BigInt.asUintN(64, acc * 10n) + BigInt.asUintN(64, BigInt(d)));
      read_index = read_index + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  while (true) {
    if (BigInt.asUintN(64, acc) > BigInt.asUintN(64, 0n)) {
      const out = BigInt.asUintN(64, BigInt.asUintN(64, acc) >> BigInt(s & 63));
      if (write_index < self.digits.length) {
        const _tmp = self.digits;
        const _tmp$2 = write_index;
        if (_tmp$2 >>> 0 < _tmp.length) {
          _tmp[_tmp$2] = (Number(BigInt.asIntN(32, out)) | 0) & 255;
        } else {
          $oob();
        }
        write_index = write_index + 1 | 0;
      } else {
        if (BigInt.asUintN(64, out) > BigInt.asUintN(64, 0n)) {
          self.truncated = true;
        }
      }
      acc = BigInt.asUintN(64, acc & mask);
      acc = BigInt.asUintN(64, acc * 10n);
      continue;
    } else {
      break;
    }
  }
  self.digits_num = write_index;
  _M0MPC28internal7strconv7Decimal4trim(self);
}
function _M0MPC28internal7strconv7Decimal11shift__priv(self, s) {
  if (self.digits_num === 0) {
    return undefined;
  }
  let s$2 = s;
  if (s$2 > 0) {
    while (true) {
      if (s$2 > 59) {
        _M0MPC28internal7strconv7Decimal11left__shift(self, 59);
        s$2 = s$2 - 59 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0MPC28internal7strconv7Decimal11left__shift(self, s$2);
  }
  if (s$2 < 0) {
    while (true) {
      if (s$2 < -59) {
        _M0MPC28internal7strconv7Decimal12right__shift(self, 59);
        s$2 = s$2 + 59 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0MPC28internal7strconv7Decimal12right__shift(self, -s$2 | 0);
    return;
  } else {
    return;
  }
}
function _M0MPC28internal7strconv7Decimal16to__double__priv(self) {
  let exponent = 0;
  let mantissa = 0n;
  const effective_dp = self.decimal_point + self.overflowed | 0;
  if (self.digits_num === 0 || effective_dp < -330) {
    mantissa = 0n;
    exponent = _M0FPC28internal7strconv12double__info.bias;
    const bits = _M0FPC28internal7strconv14assemble__bits(mantissa, exponent, self.negative);
    return new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok($i64_reinterpret_f64(bits));
  }
  if (self.decimal_point > 310) {
    const _bind = _M0FPC28internal7strconv10range__errGuE();
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _ok._0;
    } else {
      return _bind;
    }
  }
  self.decimal_point = self.decimal_point + self.overflowed | 0;
  while (true) {
    if (self.decimal_point > 0) {
      let n;
      if (self.decimal_point >= _M0FPC28internal7strconv6powtab.length) {
        n = 60;
      } else {
        const _p = self.decimal_point;
        n = _p >>> 0 < _M0FPC28internal7strconv6powtab.length ? _M0FPC28internal7strconv6powtab[_p] : $oob();
      }
      _M0MPC28internal7strconv7Decimal11shift__priv(self, -n | 0);
      exponent = exponent + n | 0;
      continue;
    } else {
      break;
    }
  }
  while (true) {
    let _tmp;
    if (self.decimal_point < 0) {
      _tmp = true;
    } else {
      let _tmp$2;
      if (self.decimal_point === 0) {
        const _tmp$3 = self.digits;
        _tmp$2 = (0 >>> 0 < _tmp$3.length ? _tmp$3[0] : $oob()) < 5;
      } else {
        _tmp$2 = false;
      }
      _tmp = _tmp$2;
    }
    if (_tmp) {
      let n;
      if ((-self.decimal_point | 0) >= _M0FPC28internal7strconv6powtab.length) {
        n = 60;
      } else {
        const _p = -self.decimal_point | 0;
        n = _p >>> 0 < _M0FPC28internal7strconv6powtab.length ? _M0FPC28internal7strconv6powtab[_p] : $oob();
      }
      _M0MPC28internal7strconv7Decimal11shift__priv(self, n);
      exponent = exponent - n | 0;
      continue;
    } else {
      break;
    }
  }
  exponent = exponent - 1 | 0;
  if (exponent < (_M0FPC28internal7strconv12double__info.bias + 1 | 0)) {
    const n = (_M0FPC28internal7strconv12double__info.bias + 1 | 0) - exponent | 0;
    _M0MPC28internal7strconv7Decimal11shift__priv(self, -n | 0);
    exponent = exponent + n | 0;
  }
  if ((exponent - _M0FPC28internal7strconv12double__info.bias | 0) >= ((1 << _M0FPC28internal7strconv12double__info.exponent_bits) - 1 | 0)) {
    const _bind = _M0FPC28internal7strconv10range__errGuE();
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _ok._0;
    } else {
      return _bind;
    }
  }
  _M0MPC28internal7strconv7Decimal11shift__priv(self, _M0FPC28internal7strconv12double__info.mantissa_bits + 1 | 0);
  mantissa = _M0MPC28internal7strconv7Decimal16rounded__integer(self);
  if (BigInt.asUintN(64, mantissa) === BigInt.asUintN(64, BigInt.asUintN(64, 2n << BigInt(_M0FPC28internal7strconv12double__info.mantissa_bits & 63)))) {
    mantissa = BigInt.asUintN(64, BigInt.asIntN(64, mantissa) >> BigInt(1 & 63));
    exponent = exponent + 1 | 0;
    if ((exponent - _M0FPC28internal7strconv12double__info.bias | 0) >= ((1 << _M0FPC28internal7strconv12double__info.exponent_bits) - 1 | 0)) {
      const _bind = _M0FPC28internal7strconv10range__errGuE();
      if (_bind.$tag === 1) {
        const _ok = _bind;
        _ok._0;
      } else {
        return _bind;
      }
    }
  }
  if (BigInt.asUintN(64, BigInt.asUintN(64, mantissa & BigInt.asUintN(64, 1n << BigInt(_M0FPC28internal7strconv12double__info.mantissa_bits & 63)))) === BigInt.asUintN(64, 0n)) {
    exponent = _M0FPC28internal7strconv12double__info.bias;
  }
  const bits = _M0FPC28internal7strconv14assemble__bits(mantissa, exponent, self.negative);
  return new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok($i64_reinterpret_f64(bits));
}
function _M0FPC28internal7strconv17pow10__fast__path(exponent) {
  const _p = exponent & 31;
  return _p >>> 0 < _M0FPC28internal7strconv5table.length ? _M0FPC28internal7strconv5table[_p] : $oob();
}
function _M0MPC28internal7strconv6Number14is__fast__path(self) {
  return BigInt.asIntN(64, _M0FPC28internal7strconv25min__exponent__fast__path) <= BigInt.asIntN(64, self.exponent) && (BigInt.asIntN(64, self.exponent) <= BigInt.asIntN(64, _M0FPC28internal7strconv36max__exponent__disguised__fast__path) && (BigInt.asUintN(64, self.mantissa) <= BigInt.asUintN(64, _M0FPC28internal7strconv25max__mantissa__fast__path) && !self.many_digits));
}
function _M0MPC28internal7strconv6Number15try__fast__path(self) {
  if (_M0MPC28internal7strconv6Number14is__fast__path(self)) {
    let value;
    if (BigInt.asIntN(64, self.exponent) <= BigInt.asIntN(64, _M0FPC28internal7strconv25max__exponent__fast__path)) {
      const value$2 = $f64_convert_i64_u(BigInt.asUintN(64, self.mantissa));
      value = BigInt.asIntN(64, self.exponent) < BigInt.asIntN(64, 0n) ? value$2 / _M0FPC28internal7strconv17pow10__fast__path(-(Number(BigInt.asIntN(32, self.exponent)) | 0) | 0) : value$2 * _M0FPC28internal7strconv17pow10__fast__path(Number(BigInt.asIntN(32, self.exponent)) | 0);
    } else {
      const shift = BigInt.asUintN(64, self.exponent - _M0FPC28internal7strconv25max__exponent__fast__path);
      const _tmp = self.mantissa;
      const _p = Number(BigInt.asIntN(32, shift)) | 0;
      const _bind = _M0FPC28internal7strconv12checked__mul(_tmp, _p >>> 0 < _M0FPC28internal7strconv10int__pow10.length ? _M0FPC28internal7strconv10int__pow10[_p] : $oob());
      if (_bind === undefined) {
        return _M0DTPC16option6OptionGdE4None__;
      } else {
        const _Some = _bind;
        const _mantissa = _Some;
        if (BigInt.asUintN(64, _mantissa) > BigInt.asUintN(64, _M0FPC28internal7strconv25max__mantissa__fast__path)) {
          return _M0DTPC16option6OptionGdE4None__;
        }
        value = $f64_convert_i64_u(BigInt.asUintN(64, _mantissa)) * _M0FPC28internal7strconv17pow10__fast__path(Number(BigInt.asIntN(32, _M0FPC28internal7strconv25max__exponent__fast__path)) | 0);
      }
    }
    return new _M0DTPC16option6OptionGdE4Some(self.negative ? -value : value);
  } else {
    return _M0DTPC16option6OptionGdE4None__;
  }
}
function _M0FPC28internal7strconv13parse__double(str) {
  if (!((str.end - str.start | 0) === 0)) {
    if (_M0FPC28internal7strconv17check__underscore(str)) {
      const _bind = _M0FPC28internal7strconv13parse__number(str);
      let _bind$2;
      if (_bind.$tag === 1) {
        const _ok = _bind;
        _bind$2 = _ok._0;
      } else {
        return _bind;
      }
      if (_bind$2 === undefined) {
        return _M0FPC28internal7strconv15parse__inf__nan(str);
      } else {
        const _Some = _bind$2;
        const _num = _Some;
        const _bind$3 = _M0MPC28internal7strconv6Number15try__fast__path(_num);
        if (_bind$3.$tag === 1) {
          const _Some$2 = _bind$3;
          const _value = _Some$2._0;
          return new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok(_value);
        } else {
          const fast = _num.many_digits ? _M0FPC16double14not__a__number : _M0FPC28internal7strconv20try__eisel__lemire64(_num.mantissa, _num.exponent, _num.negative);
          if (fast !== fast) {
            const _bind$4 = _M0FPC28internal7strconv20parse__decimal__priv(str);
            let _tmp;
            if (_bind$4.$tag === 1) {
              const _ok = _bind$4;
              _tmp = _ok._0;
            } else {
              return _bind$4;
            }
            return _M0MPC28internal7strconv7Decimal16to__double__priv(_tmp);
          } else {
            return new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok(fast);
          }
        }
      }
    } else {
      return _M0FPC28internal7strconv11syntax__errGdE();
    }
  } else {
    return _M0FPC28internal7strconv11syntax__errGdE();
  }
}
function _M0MPC14json4Json4JsonGdE(value) {
  return _M0IPC16double6DoublePC14json6ToJson8to__json(value);
}
function _M0FPC14json20offset__to__position(input, offset) {
  const _bind = _M0MPC16string10StringView11code__units(input);
  const _bind$2 = _bind.end - _bind.start | 0;
  const _bind$3 = offset < 0 ? 0 : offset > _bind$2 ? _bind$2 : offset;
  const _bind_buf = _bind.buf;
  const _bind_start = _bind.start;
  const _bind_end = _bind$3 + _bind.start | 0;
  const _bind$4 = _bind_end - _bind_start | 0;
  let _tmp = 0;
  let _tmp$2 = 1;
  let _tmp$3 = 0;
  while (true) {
    const _ = _tmp;
    const line = _tmp$2;
    const column = _tmp$3;
    if (_ < _bind$4) {
      const code_unit = _bind_buf[_bind_start + _ | 0];
      if (code_unit === 10) {
        _tmp = _ + 1 | 0;
        _tmp$2 = line + 1 | 0;
        _tmp$3 = 0;
        continue;
      } else {
        _tmp = _ + 1 | 0;
        _tmp$3 = column + 1 | 0;
        continue;
      }
    } else {
      return new _M0TPC14json8Position(line, column);
    }
  }
}
function _M0MPC14json12ParseContext21invalid__char_2einnerGORPC14json4JsonE(ctx, shift) {
  const offset = ctx.offset + shift | 0;
  return new _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE3Err(new _M0DTPC15error5Error52moonbitlang_2fcore_2fjson_2eParseError_2eInvalidChar(_M0FPC14json20offset__to__position(ctx.input, offset), _M0MPC16option6Option10unwrap__orGcE(_M0MPC16string10StringView9get__char(ctx.input, offset), 65533)));
}
function _M0MPC14json12ParseContext21invalid__char_2einnerGcE(ctx, shift) {
  const offset = ctx.offset + shift | 0;
  return new _M0DTPC16result6ResultGcRPC14json10ParseErrorE3Err(new _M0DTPC15error5Error52moonbitlang_2fcore_2fjson_2eParseError_2eInvalidChar(_M0FPC14json20offset__to__position(ctx.input, offset), _M0MPC16option6Option10unwrap__orGcE(_M0MPC16string10StringView9get__char(ctx.input, offset), 65533)));
}
function _M0MPC14json12ParseContext21invalid__char_2einnerGiE(ctx, shift) {
  const offset = ctx.offset + shift | 0;
  return new _M0DTPC16result6ResultGiRPC14json10ParseErrorE3Err(new _M0DTPC15error5Error52moonbitlang_2fcore_2fjson_2eParseError_2eInvalidChar(_M0FPC14json20offset__to__position(ctx.input, offset), _M0MPC16option6Option10unwrap__orGcE(_M0MPC16string10StringView9get__char(ctx.input, offset), 65533)));
}
function _M0MPC14json12ParseContext21invalid__char_2einnerGsE(ctx, shift) {
  const offset = ctx.offset + shift | 0;
  return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE3Err(new _M0DTPC15error5Error52moonbitlang_2fcore_2fjson_2eParseError_2eInvalidChar(_M0FPC14json20offset__to__position(ctx.input, offset), _M0MPC16option6Option10unwrap__orGcE(_M0MPC16string10StringView9get__char(ctx.input, offset), 65533)));
}
function _M0MPC14json12ParseContext21invalid__char_2einnerGuE(ctx, shift) {
  const offset = ctx.offset + shift | 0;
  return new _M0DTPC16result6ResultGuRPC14json10ParseErrorE3Err(new _M0DTPC15error5Error52moonbitlang_2fcore_2fjson_2eParseError_2eInvalidChar(_M0FPC14json20offset__to__position(ctx.input, offset), _M0MPC16option6Option10unwrap__orGcE(_M0MPC16string10StringView9get__char(ctx.input, offset), 65533)));
}
function _M0IPC14json10ParseErrorPB4Show6output(self, logger) {
  switch (self.$tag) {
    case 5: {
      const _InvalidChar = self;
      const _x = _InvalidChar._0;
      const _line = _x.line;
      const _column = _x.column;
      const _c = _InvalidChar._1;
      logger.method_table.method_0(logger.self, "Invalid character ");
      logger.method_table.method_4(logger.self, { self: _M0MPC14char4Char14escape_2einner(_c, true), method_table: _M0FP052String_24as_24_40moonbitlang_2fcore_2fbuiltin_2eShow });
      logger.method_table.method_0(logger.self, " at line ");
      logger.method_table.method_4(logger.self, { self: _line, method_table: _M0FP049Int_24as_24_40moonbitlang_2fcore_2fbuiltin_2eShow });
      logger.method_table.method_0(logger.self, ", column ");
      logger.method_table.method_4(logger.self, { self: _column, method_table: _M0FP049Int_24as_24_40moonbitlang_2fcore_2fbuiltin_2eShow });
      return;
    }
    case 4: {
      logger.method_table.method_0(logger.self, "Unexpected end of file");
      return;
    }
    case 1: {
      const _DuplicateKey = self;
      const _x$2 = _DuplicateKey._0;
      const _line$2 = _x$2.line;
      const _column$2 = _x$2.column;
      const _key = _DuplicateKey._1;
      logger.method_table.method_0(logger.self, "Duplicate key ");
      logger.method_table.method_4(logger.self, { self: _M0MPC16string6String14escape_2einner(_key, true), method_table: _M0FP052String_24as_24_40moonbitlang_2fcore_2fbuiltin_2eShow });
      logger.method_table.method_0(logger.self, " at line ");
      logger.method_table.method_4(logger.self, { self: _line$2, method_table: _M0FP049Int_24as_24_40moonbitlang_2fcore_2fbuiltin_2eShow });
      logger.method_table.method_0(logger.self, ", column ");
      logger.method_table.method_4(logger.self, { self: _column$2, method_table: _M0FP049Int_24as_24_40moonbitlang_2fcore_2fbuiltin_2eShow });
      return;
    }
    case 3: {
      const _InvalidNumber = self;
      const _x$3 = _InvalidNumber._0;
      const _line$3 = _x$3.line;
      const _column$3 = _x$3.column;
      const _s = _InvalidNumber._1;
      logger.method_table.method_0(logger.self, "Invalid number ");
      logger.method_table.method_4(logger.self, { self: _s, method_table: _M0FP052String_24as_24_40moonbitlang_2fcore_2fbuiltin_2eShow });
      logger.method_table.method_0(logger.self, " at line ");
      logger.method_table.method_4(logger.self, { self: _line$3, method_table: _M0FP049Int_24as_24_40moonbitlang_2fcore_2fbuiltin_2eShow });
      logger.method_table.method_0(logger.self, ", column ");
      logger.method_table.method_4(logger.self, { self: _column$3, method_table: _M0FP049Int_24as_24_40moonbitlang_2fcore_2fbuiltin_2eShow });
      return;
    }
    case 2: {
      const _InvalidIdentEscape = self;
      const _x$4 = _InvalidIdentEscape._0;
      const _line$4 = _x$4.line;
      const _column$4 = _x$4.column;
      logger.method_table.method_0(logger.self, "Invalid escape sequence in identifier at line ");
      logger.method_table.method_4(logger.self, { self: _line$4, method_table: _M0FP049Int_24as_24_40moonbitlang_2fcore_2fbuiltin_2eShow });
      logger.method_table.method_0(logger.self, ", column ");
      logger.method_table.method_4(logger.self, { self: _column$4, method_table: _M0FP049Int_24as_24_40moonbitlang_2fcore_2fbuiltin_2eShow });
      return;
    }
    default: {
      logger.method_table.method_0(logger.self, "Depth limit exceeded, please increase the max_nesting_depth parameter");
      return;
    }
  }
}
function _M0IPC16double6DoublePC14json6ToJson8to__json(self) {
  if (self !== self) {
    const _p = "NaN";
    return new _M0DTPC14json4Json6String(_p);
  } else {
    if (self > $i64_reinterpret_f64(9218868437227405311n)) {
      const _p = "Infinity";
      return new _M0DTPC14json4Json6String(_p);
    } else {
      if (self < $i64_reinterpret_f64(18442240474082181119n)) {
        const _p = "-Infinity";
        return new _M0DTPC14json4Json6String(_p);
      } else {
        const _p = undefined;
        return new _M0DTPC14json4Json6Number(self, _p);
      }
    }
  }
}
function _M0MPC14json12ParseContext21lex__skip__whitespace(ctx) {
  const end = ctx.end_offset;
  let _tmp;
  let _tmp$2 = ctx.offset;
  _L: while (true) {
    const offset = _tmp$2;
    if (offset >= end) {
      _tmp = offset;
      break;
    }
    _L$2: {
      const _bind = ctx.input;
      const _bind$2 = _bind.str.charCodeAt(_bind.start + offset | 0);
      switch (_bind$2) {
        case 32: {
          break _L$2;
        }
        case 9: {
          break _L$2;
        }
        case 13: {
          break _L$2;
        }
        case 10: {
          break _L$2;
        }
        default: {
          _tmp = offset;
          break _L;
        }
      }
    }
    _tmp$2 = offset + 1 | 0;
    continue;
  }
  ctx.offset = _tmp;
}
function _M0FPC14json12checked__mul(a, b) {
  if (BigInt.asUintN(64, a) === BigInt.asUintN(64, 0n) || BigInt.asUintN(64, b) === BigInt.asUintN(64, 0n)) {
    return _M0FPC14json12checked__mulN6constrS2550;
  }
  if (BigInt.asUintN(64, a) === BigInt.asUintN(64, 1n)) {
    return b;
  }
  if (BigInt.asUintN(64, b) === BigInt.asUintN(64, 1n)) {
    return a;
  }
  if ($i64_clz(b) === 0 || $i64_clz(a) === 0) {
    return undefined;
  }
  if (b === 0n) {
    $panic();
  }
  const quotient = BigInt.asUintN(64, BigInt.asUintN(64, 18446744073709551615n) / BigInt.asUintN(64, b));
  return BigInt.asUintN(64, a) > BigInt.asUintN(64, quotient) ? undefined : BigInt.asUintN(64, a * b);
}
function _M0FPC14json23json__pow10__fast__path(exponent) {
  const _p = exponent & 31;
  return _p >>> 0 < _M0FPC14json12pow10__table.length ? _M0FPC14json12pow10__table[_p] : $oob();
}
function _M0MPC14json14JsonNumberScan17try__fast__double(self) {
  if (BigInt.asUintN(64, self.mantissa) === BigInt.asUintN(64, 0n)) {
    return self.negative ? -0 : 0;
  }
  if (self.many_digits || (BigInt.asIntN(64, self.exponent) < BigInt.asIntN(64, 18446744073709551594n) || (BigInt.asIntN(64, self.exponent) > BigInt.asIntN(64, 37n) || BigInt.asUintN(64, self.mantissa) > BigInt.asUintN(64, 9007199254740992n)))) {
    return _M0FPC16double14not__a__number;
  }
  let value;
  if (BigInt.asIntN(64, self.exponent) <= BigInt.asIntN(64, 22n)) {
    const value$2 = $f64_convert_i64_u(BigInt.asUintN(64, self.mantissa));
    value = BigInt.asIntN(64, self.exponent) < BigInt.asIntN(64, 0n) ? value$2 / _M0FPC14json23json__pow10__fast__path(-(Number(BigInt.asIntN(32, self.exponent)) | 0) | 0) : value$2 * _M0FPC14json23json__pow10__fast__path(Number(BigInt.asIntN(32, self.exponent)) | 0);
  } else {
    const shift = BigInt.asUintN(64, self.exponent - 22n);
    const _tmp = self.mantissa;
    const _p = Number(BigInt.asIntN(32, shift)) | 0;
    const _bind = _M0FPC14json12checked__mul(_tmp, _p >>> 0 < _M0FPC14json17int__pow10__table.length ? _M0FPC14json17int__pow10__table[_p] : $oob());
    if (_bind === undefined) {
      return _M0FPC16double14not__a__number;
    } else {
      const _Some = _bind;
      const _mantissa = _Some;
      if (BigInt.asUintN(64, _mantissa) > BigInt.asUintN(64, 9007199254740992n)) {
        return _M0FPC16double14not__a__number;
      }
      value = $f64_convert_i64_u(BigInt.asUintN(64, _mantissa)) * _M0FPC14json23json__pow10__fast__path(22);
    }
  }
  return self.negative ? -value : value;
}
function _M0MPC14json12ParseContext17lex__integer__end(ctx, start, end) {
  const _bind = ctx.input;
  const negative = _bind.str.charCodeAt(_bind.start + start | 0) === 45;
  const number_start = negative ? start + 1 | 0 : start;
  let _tmp = number_start;
  let _tmp$2 = 0n;
  while (true) {
    const i = _tmp;
    const acc = _tmp$2;
    if (i >= end) {
      const value = negative ? BigInt.asUintN(64, -acc) : acc;
      const _bind$2 = $f64_convert_i64(BigInt.asIntN(64, value));
      const _bind$3 = undefined;
      return new _M0TPC14json11LexedNumber(_bind$3, _bind$2);
    }
    const _bind$2 = ctx.input;
    const digit = BigInt.asUintN(64, BigInt(_bind$2.str.charCodeAt(_bind$2.start + i | 0) - 48 | 0));
    const _tmp$3 = BigInt.asUintN(64, 9007199254740991n - digit);
    if (10n === 0n) {
      $panic();
    }
    if (BigInt.asIntN(64, acc) > BigInt.asIntN(64, BigInt.asUintN(64, BigInt.asIntN(64, _tmp$3) / BigInt.asIntN(64, 10n)))) {
      const s = _M0MPC16string10StringView12unsafe__view(ctx.input, start, end);
      let _try_err;
      _L: {
        const _bind$3 = _M0FPC28internal7strconv13parse__double(s);
        let value;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          value = _ok._0;
        } else {
          const _err = _bind$3;
          _try_err = _err._0;
          break _L;
        }
        const _bind$4 = s;
        return new _M0TPC14json11LexedNumber(_bind$4, value);
      }
      let _tmp$4;
      if (negative) {
        const _bind$3 = s;
        _tmp$4 = new _M0TPC14json11LexedNumber(_bind$3, _M0FPC16double13neg__infinity);
      } else {
        const _bind$3 = s;
        _tmp$4 = new _M0TPC14json11LexedNumber(_bind$3, _M0FPC16double8infinity);
      }
      return _tmp$4;
    }
    _tmp = i + 1 | 0;
    _tmp$2 = BigInt.asUintN(64, BigInt.asUintN(64, acc * 10n) + digit);
    continue;
  }
}
function _M0MPC14json12ParseContext18scan__json__number(ctx, start, end) {
  const _bind = ctx.input;
  const negative = _bind.str.charCodeAt(_bind.start + start | 0) === 45;
  let has_decimal = false;
  let has_exponent = false;
  let exponent_negative = false;
  let exponent_part = 0n;
  let fractional_digits = 0;
  let mantissa = 0n;
  let significant_digits = 0;
  let seen_nonzero = false;
  const _bind$2 = negative ? start + 1 | 0 : start;
  let _tmp = _bind$2;
  while (true) {
    const i = _tmp;
    if (i < end) {
      _L: {
        _L$2: {
          const _bind$3 = ctx.input;
          const _bind$4 = _bind$3.str.charCodeAt(_bind$3.start + i | 0);
          if (_bind$4 >= 48 && _bind$4 <= 57) {
            const digit = _bind$4 - 48 | 0;
            if (has_exponent) {
              if (BigInt.asIntN(64, exponent_part) < BigInt.asIntN(64, 100000n)) {
                const next_exponent = BigInt.asUintN(64, BigInt.asUintN(64, exponent_part * 10n) + BigInt.asUintN(64, BigInt(digit)));
                exponent_part = BigInt.asIntN(64, next_exponent) > BigInt.asIntN(64, 100000n) ? 100000n : next_exponent;
              }
            } else {
              if (has_decimal) {
                fractional_digits = fractional_digits + 1 | 0;
              }
              if (digit !== 0 || seen_nonzero) {
                seen_nonzero = true;
                significant_digits = significant_digits + 1 | 0;
                if (significant_digits <= 19) {
                  mantissa = BigInt.asUintN(64, BigInt.asUintN(64, mantissa * 10n) + BigInt.asUintN(64, BigInt(digit >>> 0)));
                }
              }
            }
          } else {
            if (_bind$4 === 46) {
              has_decimal = true;
            } else {
              if (_bind$4 === 101) {
                break _L$2;
              } else {
                if (_bind$4 === 69) {
                  break _L$2;
                }
              }
            }
          }
          break _L;
        }
        has_exponent = true;
        if ((i + 1 | 0) < end) {
          const _bind$3 = ctx.input;
          const next = _bind$3.str.charCodeAt(_bind$3.start + (i + 1 | 0) | 0);
          if (next === 45) {
            exponent_negative = true;
          }
        }
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const exponent_part$2 = exponent_negative ? BigInt.asUintN(64, -exponent_part) : exponent_part;
  return new _M0TPC14json14JsonNumberScan(negative, !has_decimal && !has_exponent, mantissa, BigInt.asUintN(64, exponent_part$2 - BigInt.asUintN(64, BigInt(fractional_digits))), significant_digits > 19);
}
function _M0MPC14json12ParseContext18lex__number__value(ctx, start, end) {
  const scan = _M0MPC14json12ParseContext18scan__json__number(ctx, start, end);
  if (scan.is_integer) {
    if (!scan.many_digits && (BigInt.asUintN(64, scan.exponent) === BigInt.asUintN(64, 0n) && BigInt.asUintN(64, scan.mantissa) <= BigInt.asUintN(64, 9007199254740991n))) {
      const v = $f64_convert_i64(BigInt.asIntN(64, scan.mantissa));
      const value = scan.negative ? -v : v;
      const _bind = undefined;
      return new _M0TPC14json11LexedNumber(_bind, value);
    }
    return _M0MPC14json12ParseContext17lex__integer__end(ctx, start, end);
  }
  const fast = _M0MPC14json14JsonNumberScan17try__fast__double(scan);
  if (!(fast !== fast)) {
    const _bind = undefined;
    return new _M0TPC14json11LexedNumber(_bind, fast);
  }
  if (!scan.many_digits) {
    const fast$2 = _M0FPC28internal7strconv20try__eisel__lemire64(scan.mantissa, scan.exponent, scan.negative);
    if (!(fast$2 !== fast$2)) {
      const _bind = undefined;
      return new _M0TPC14json11LexedNumber(_bind, fast$2);
    }
  }
  const s = _M0MPC16string10StringView12unsafe__view(ctx.input, start, end);
  let _try_err;
  _L: {
    const _bind = _M0FPC28internal7strconv13parse__double(s);
    let d;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      d = _ok._0;
    } else {
      const _err = _bind;
      _try_err = _err._0;
      break _L;
    }
    const _bind$2 = undefined;
    return new _M0TPC14json11LexedNumber(_bind$2, d);
  }
  if (scan.negative) {
    const _bind = s;
    return new _M0TPC14json11LexedNumber(_bind, _M0FPC16double13neg__infinity);
  } else {
    const _bind = s;
    return new _M0TPC14json11LexedNumber(_bind, _M0FPC16double8infinity);
  }
}
function _M0MPC14json12ParseContext16lex__number__end(ctx, start, end) {
  const number = _M0MPC14json12ParseContext18lex__number__value(ctx, start, end);
  if (ctx.preserve_number_repr) {
    const _bind = number.value;
    const _bind$2 = _M0MPC16string10StringView12unsafe__view(ctx.input, start, end);
    return new _M0TPC14json11LexedNumber(_bind$2, _bind);
  } else {
    return number;
  }
}
function _M0MPC14json12ParseContext20reject__char_2einnerGcE(ctx, blame) {
  if (ctx.offset < ctx.end_offset) {
    const _tmp = ctx.offset;
    const _bind = _M0MPC16string10StringView9get__char(ctx.input, ctx.offset);
    let _tmp$2;
    if (_bind === -1) {
      _tmp$2 = 1;
    } else {
      const _Some = _bind;
      const _c = _Some;
      const _p = _c;
      _tmp$2 = _p <= 65535 ? 1 : 2;
    }
    ctx.offset = _tmp + _tmp$2 | 0;
    return _M0MPC14json12ParseContext21invalid__char_2einnerGcE(ctx, blame - ctx.offset | 0);
  } else {
    return new _M0DTPC16result6ResultGcRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
  }
}
function _M0MPC14json12ParseContext20reject__char_2einnerGiE(ctx, blame) {
  if (ctx.offset < ctx.end_offset) {
    const _tmp = ctx.offset;
    const _bind = _M0MPC16string10StringView9get__char(ctx.input, ctx.offset);
    let _tmp$2;
    if (_bind === -1) {
      _tmp$2 = 1;
    } else {
      const _Some = _bind;
      const _c = _Some;
      const _p = _c;
      _tmp$2 = _p <= 65535 ? 1 : 2;
    }
    ctx.offset = _tmp + _tmp$2 | 0;
    return _M0MPC14json12ParseContext21invalid__char_2einnerGiE(ctx, blame - ctx.offset | 0);
  } else {
    return new _M0DTPC16result6ResultGiRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
  }
}
function _M0MPC14json12ParseContext20reject__char_2einnerGuE(ctx, blame) {
  if (ctx.offset < ctx.end_offset) {
    const _tmp = ctx.offset;
    const _bind = _M0MPC16string10StringView9get__char(ctx.input, ctx.offset);
    let _tmp$2;
    if (_bind === -1) {
      _tmp$2 = 1;
    } else {
      const _Some = _bind;
      const _c = _Some;
      const _p = _c;
      _tmp$2 = _p <= 65535 ? 1 : 2;
    }
    ctx.offset = _tmp + _tmp$2 | 0;
    return _M0MPC14json12ParseContext21invalid__char_2einnerGuE(ctx, blame - ctx.offset | 0);
  } else {
    return new _M0DTPC16result6ResultGuRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
  }
}
function _M0MPC14json12ParseContext12reject__charGcE(ctx, blame$46$opt) {
  let blame;
  if (blame$46$opt === undefined) {
    blame = ctx.offset;
  } else {
    const _Some = blame$46$opt;
    blame = _Some;
  }
  return _M0MPC14json12ParseContext20reject__char_2einnerGcE(ctx, blame);
}
function _M0MPC14json12ParseContext12reject__charGiE(ctx, blame$46$opt) {
  let blame;
  if (blame$46$opt === undefined) {
    blame = ctx.offset;
  } else {
    const _Some = blame$46$opt;
    blame = _Some;
  }
  return _M0MPC14json12ParseContext20reject__char_2einnerGiE(ctx, blame);
}
function _M0MPC14json12ParseContext16lex__hex__digits(ctx, n) {
  let _tmp;
  let _tmp$2 = 0;
  let _tmp$3 = 0;
  while (true) {
    const _ = _tmp$2;
    const r = _tmp$3;
    if (_ < n) {
      if (ctx.offset < ctx.end_offset) {
        const _bind = ctx.input;
        const unit = _bind.str.charCodeAt(_bind.start + ctx.offset | 0);
        let d;
        if (unit >= 48 && unit <= 57) {
          d = unit - 48 | 0;
        } else {
          if (unit >= 65 && unit <= 70) {
            d = (unit - 65 | 0) + 10 | 0;
          } else {
            if (unit >= 97 && unit <= 102) {
              d = (unit - 97 | 0) + 10 | 0;
            } else {
              const _bind$2 = _M0MPC14json12ParseContext12reject__charGiE(ctx, undefined);
              if (_bind$2.$tag === 1) {
                const _ok = _bind$2;
                d = _ok._0;
              } else {
                return _bind$2;
              }
            }
          }
        }
        ctx.offset = ctx.offset + 1 | 0;
        _tmp$2 = _ + 1 | 0;
        _tmp$3 = r << 4 | d;
        continue;
      } else {
        return new _M0DTPC16result6ResultGiRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
      }
    } else {
      _tmp = r;
      break;
    }
  }
  return new _M0DTPC16result6ResultGiRPC14json10ParseErrorE2Ok(_tmp);
}
function _M0MPC14json12ParseContext19unpaired__surrogateGcE(ctx, escape_start) {
  return _M0MPC14json12ParseContext21invalid__char_2einnerGcE(ctx, escape_start - ctx.offset | 0);
}
function _M0MPC14json12ParseContext20lex__unicode__escape(ctx) {
  const escape_start = ctx.offset - 2 | 0;
  const _bind = _M0MPC14json12ParseContext16lex__hex__digits(ctx, 4);
  let first;
  if (_bind.$tag === 1) {
    const _ok = _bind;
    first = _ok._0;
  } else {
    return _bind;
  }
  if (first >= 55296 && first <= 56319) {
    _L: {
      const _bind$2 = _M0MPC16string10StringView3get(ctx.input, ctx.offset);
      if (_bind$2 === -1) {
        break _L;
      } else {
        const _Some = _bind$2;
        const _x = _Some;
        if (_x === 92) {
          const _scanner_data_447 = ctx.input;
          const _scanner_data_start_448 = _scanner_data_447.start;
          const _scan_cursor_453 = ctx.offset;
          if (_scan_cursor_453 >>> 0 > (_scanner_data_447.end - _scanner_data_447.start | 0) >>> 0) {
            $panic("lexscan: cursor is out of range");
          }
          let _cursor_444 = _scanner_data_start_448 + _scan_cursor_453 | 0;
          const _input_end_446 = _scanner_data_start_448 + (_scanner_data_447.end - _scanner_data_447.start | 0) | 0;
          const _start_445 = _cursor_444;
          let _accept_state_449 = -1;
          let _match_end_450 = -1;
          let _labelled_block_result;
          _L$2: {
            if (_cursor_444 < _input_end_446) {
              const _next_char_452 = _scanner_data_447.str.charCodeAt(_cursor_444);
              _cursor_444 = _cursor_444 + 1 | 0;
              if (_next_char_452 < 93) {
                if (_next_char_452 < 92) {
                  _labelled_block_result = undefined;
                  break _L$2;
                } else {
                  if (_cursor_444 < _input_end_446) {
                    if (_scanner_data_447.str.charCodeAt(_cursor_444) === 117) {
                      _cursor_444 = _cursor_444 + 1 | 0;
                      _accept_state_449 = 1;
                      _match_end_450 = _cursor_444;
                      _labelled_block_result = undefined;
                      break _L$2;
                    } else {
                      _labelled_block_result = undefined;
                      break _L$2;
                    }
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                }
              } else {
                if (_next_char_452 > 56319) {
                  if (_next_char_452 < 57344) {
                    _accept_state_449 = 0;
                    _match_end_450 = _cursor_444;
                    _labelled_block_result = undefined;
                    break _L$2;
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              }
            } else {
              _labelled_block_result = undefined;
              break _L$2;
            }
          }
          const _bind$3 = _accept_state_449;
          switch (_bind$3) {
            case 1: {
              const _p = _match_end_450 - _scanner_data_start_448 | 0;
              ctx.offset = _p;
              break;
            }
            case 0: {
              $panic("lexscan: cursor is inside a surrogate pair");
              break;
            }
            default: {
              const _p$2 = _start_445 - _scanner_data_start_448 | 0;
              ctx.offset = _p$2;
              ctx.offset = ctx.offset + 1 | 0;
              const _bind$4 = _M0MPC14json12ParseContext20reject__char_2einnerGuE(ctx, escape_start);
              if (_bind$4.$tag === 1) {
                const _ok = _bind$4;
                _ok._0;
              } else {
                return _bind$4;
              }
            }
          }
          const _bind$5 = _M0MPC14json12ParseContext16lex__hex__digits(ctx, 4);
          let second;
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            second = _ok._0;
          } else {
            return _bind$5;
          }
          return second >= 56320 && second <= 57343 ? new _M0DTPC16result6ResultGcRPC14json10ParseErrorE2Ok(((first << 10) + second | 0) - 56613888 | 0) : _M0MPC14json12ParseContext19unpaired__surrogateGcE(ctx, escape_start);
        } else {
          break _L;
        }
      }
    }
    return _M0MPC14json12ParseContext20reject__char_2einnerGcE(ctx, escape_start);
  } else {
    return first >= 56320 && first <= 57343 ? _M0MPC14json12ParseContext19unpaired__surrogateGcE(ctx, escape_start) : new _M0DTPC16result6ResultGcRPC14json10ParseErrorE2Ok(first);
  }
}
function _M0MPC14json12ParseContext11lex__escape(ctx) {
  const i = ctx.offset;
  if (i < ctx.end_offset) {
    const _bind = ctx.input;
    const escape = _bind.str.charCodeAt(_bind.start + i | 0);
    ctx.offset = i + 1 | 0;
    _L: {
      switch (escape) {
        case 98: {
          return new _M0DTPC16result6ResultGcRPC14json10ParseErrorE2Ok(8);
        }
        case 102: {
          return new _M0DTPC16result6ResultGcRPC14json10ParseErrorE2Ok(12);
        }
        case 110: {
          return new _M0DTPC16result6ResultGcRPC14json10ParseErrorE2Ok(10);
        }
        case 114: {
          return new _M0DTPC16result6ResultGcRPC14json10ParseErrorE2Ok(13);
        }
        case 116: {
          return new _M0DTPC16result6ResultGcRPC14json10ParseErrorE2Ok(9);
        }
        case 34: {
          break _L;
        }
        case 92: {
          break _L;
        }
        case 47: {
          break _L;
        }
        case 117: {
          return _M0MPC14json12ParseContext20lex__unicode__escape(ctx);
        }
        default: {
          ctx.offset = i;
          return _M0MPC14json12ParseContext12reject__charGcE(ctx, undefined);
        }
      }
    }
    return new _M0DTPC16result6ResultGcRPC14json10ParseErrorE2Ok(escape);
  } else {
    return new _M0DTPC16result6ResultGcRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
  }
}
function _M0MPC14json12ParseContext17lex__string__slow(ctx, run_start) {
  const end = ctx.end_offset;
  const _p = end - run_start | 0;
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(_p < 32 ? _p : 32);
  const _p$2 = ctx.input;
  const base = _p$2.start;
  const _p$3 = ctx.input;
  const input = _p$3.str;
  let _tmp = ctx.offset;
  let _tmp$2 = run_start;
  let _tmp$3 = 0;
  while (true) {
    const i = _tmp;
    const start = _tmp$2;
    if (i < end) {
      const unit = input.charCodeAt(base + i | 0);
      if (unit <= 92) {
        if (unit < 32) {
          ctx.offset = i + 1 | 0;
          const _bind = _M0MPC14json12ParseContext21invalid__char_2einnerGuE(ctx, -1);
          if (_bind.$tag === 1) {
            const _ok = _bind;
            _ok._0;
          } else {
            return _bind;
          }
        }
        if (unit === 34 || unit === 92) {
          if (start < i) {
            _M0IPB13StringBuilderPB6Logger11write__view(buf, new _M0TPC16string10StringView(input, base + start | 0, base + i | 0));
          }
          if (unit === 34) {
            ctx.offset = i + 1 | 0;
            break;
          }
          ctx.offset = i + 1 | 0;
          const _bind = _M0MPC14json12ParseContext11lex__escape(ctx);
          let _tmp$4;
          if (_bind.$tag === 1) {
            const _ok = _bind;
            _tmp$4 = _ok._0;
          } else {
            return _bind;
          }
          _M0IPB13StringBuilderPB6Logger11write__char(buf, _tmp$4);
          _tmp = ctx.offset;
          _tmp$2 = ctx.offset;
          _tmp$3 = ctx.offset + 32 | 0;
          continue;
        }
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
    }
  }
  return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE2Ok(buf.val);
}
function _M0MPC14json12ParseContext11lex__string(ctx) {
  const string_start = ctx.offset;
  const end = ctx.end_offset;
  let _tmp = string_start;
  while (true) {
    const i = _tmp;
    if (i < end) {
      const _bind = ctx.input;
      const c = _bind.str.charCodeAt(_bind.start + i | 0);
      if (c === 34) {
        ctx.offset = i + 1 | 0;
        const _p = ctx.input;
        const base = _p.start;
        const _p$2 = ctx.input;
        return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE2Ok(_p$2.str.substring(base + string_start | 0, base + i | 0));
      } else {
        if (c === 92) {
          ctx.offset = i;
          const _bind$2 = _M0MPC14json12ParseContext17lex__string__slow(ctx, string_start);
          let _tmp$2;
          if (_bind$2.$tag === 1) {
            const _ok = _bind$2;
            _tmp$2 = _ok._0;
          } else {
            return _bind$2;
          }
          return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE2Ok(_tmp$2);
        } else {
          if (c < 32) {
            ctx.offset = i + 1 | 0;
            const _bind$2 = _M0MPC14json12ParseContext21invalid__char_2einnerGuE(ctx, -1);
            if (_bind$2.$tag === 1) {
              const _ok = _bind$2;
              _ok._0;
            } else {
              return _bind$2;
            }
          }
        }
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
}
function _M0MPC14json12ParseContext16unexpected__charGORPC14json4JsonE(ctx) {
  if (ctx.offset < ctx.end_offset) {
    return _M0MPC14json12ParseContext21invalid__char_2einnerGORPC14json4JsonE(ctx, 0);
  } else {
    return new _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
  }
}
function _M0MPC14json12ParseContext16unexpected__charGsE(ctx) {
  if (ctx.offset < ctx.end_offset) {
    return _M0MPC14json12ParseContext21invalid__char_2einnerGsE(ctx, 0);
  } else {
    return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
  }
}
function _M0MPC14json12ParseContext16unexpected__charGuE(ctx) {
  if (ctx.offset < ctx.end_offset) {
    return _M0MPC14json12ParseContext21invalid__char_2einnerGuE(ctx, 0);
  } else {
    return new _M0DTPC16result6ResultGuRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
  }
}
function _M0MPC14json12ParseContext17unexpected__tokenGORPC14json4JsonE(ctx) {
  _M0MPC14json12ParseContext21lex__skip__whitespace(ctx);
  return _M0MPC14json12ParseContext16unexpected__charGORPC14json4JsonE(ctx);
}
function _M0MPC14json12ParseContext17unexpected__tokenGsE(ctx) {
  _M0MPC14json12ParseContext21lex__skip__whitespace(ctx);
  return _M0MPC14json12ParseContext16unexpected__charGsE(ctx);
}
function _M0MPC14json12ParseContext17unexpected__tokenGuE(ctx) {
  _M0MPC14json12ParseContext21lex__skip__whitespace(ctx);
  return _M0MPC14json12ParseContext16unexpected__charGuE(ctx);
}
function _M0MPC14json12ParseContext10lex__value(ctx) {
  const _scanner_data_266 = ctx.input;
  const _scanner_data_start_267 = _scanner_data_266.start;
  const _scan_cursor_301 = ctx.offset;
  if (_scan_cursor_301 >>> 0 > (_scanner_data_266.end - _scanner_data_266.start | 0) >>> 0) {
    $panic("lexscan: cursor is out of range");
  }
  let _cursor_263 = _scanner_data_start_267 + _scan_cursor_301 | 0;
  const _input_end_265 = _scanner_data_start_267 + (_scanner_data_266.end - _scanner_data_266.start | 0) | 0;
  const _start_264 = _cursor_263;
  let _accept_state_268 = -1;
  let _match_end_269 = -1;
  let _match_tag_saver_0_270 = -1;
  let _tag_0_283 = -1;
  let _labelled_block_result;
  _L: {
    let _labelled_block_result$2;
    _L$2: {
      let _labelled_block_result$3;
      _L$3: {
        let _labelled_block_result$4;
        _L$4: {
          let _labelled_block_result$5;
          _L$5: {
            let _labelled_block_result$6;
            _L$6: {
              let _labelled_block_result$7;
              _L$7: {
                let _labelled_block_result$8;
                _L$8: {
                  let _labelled_block_result$9;
                  _L$9: {
                    let _labelled_block_result$10;
                    _L$10: {
                      let _labelled_block_result$11;
                      _L$11: {
                        let _labelled_block_result$12;
                        _L$12: {
                          _tag_0_283 = _cursor_263;
                          if (_cursor_263 < _input_end_265) {
                            let _labelled_block_result$13;
                            _L$13: {
                              const _next_char_287 = _scanner_data_266.str.charCodeAt(_cursor_263);
                              _cursor_263 = _cursor_263 + 1 | 0;
                              if (_next_char_287 < 58) {
                                if (_next_char_287 < 33) {
                                  if (_next_char_287 < 13) {
                                    if (_next_char_287 >= 9 && _next_char_287 <= 10) {
                                      _labelled_block_result$13 = undefined;
                                      break _L$13;
                                    } else {
                                      _labelled_block_result = undefined;
                                      break _L;
                                    }
                                  } else {
                                    if (_next_char_287 > 13) {
                                      if (_next_char_287 < 32) {
                                        _labelled_block_result = undefined;
                                        break _L;
                                      } else {
                                        _labelled_block_result$13 = undefined;
                                        break _L$13;
                                      }
                                    } else {
                                      _labelled_block_result$13 = undefined;
                                      break _L$13;
                                    }
                                  }
                                } else {
                                  if (_next_char_287 > 33) {
                                    if (_next_char_287 < 46) {
                                      if (_next_char_287 < 35) {
                                        _labelled_block_result$10 = undefined;
                                        break _L$10;
                                      } else {
                                        if (_next_char_287 > 44) {
                                          _labelled_block_result$12 = undefined;
                                          break _L$12;
                                        } else {
                                          _labelled_block_result = undefined;
                                          break _L;
                                        }
                                      }
                                    } else {
                                      if (_next_char_287 > 47) {
                                        if (_next_char_287 < 49) {
                                          _labelled_block_result$9 = undefined;
                                          break _L$9;
                                        } else {
                                          _labelled_block_result$11 = undefined;
                                          break _L$11;
                                        }
                                      } else {
                                        _labelled_block_result = undefined;
                                        break _L;
                                      }
                                    }
                                  } else {
                                    _labelled_block_result = undefined;
                                    break _L;
                                  }
                                }
                              } else {
                                if (_next_char_287 > 90) {
                                  if (_next_char_287 < 116) {
                                    if (_next_char_287 < 103) {
                                      if (_next_char_287 < 92) {
                                        _labelled_block_result$3 = undefined;
                                        break _L$3;
                                      } else {
                                        if (_next_char_287 > 101) {
                                          _labelled_block_result$2 = undefined;
                                          break _L$2;
                                        } else {
                                          _labelled_block_result = undefined;
                                          break _L;
                                        }
                                      }
                                    } else {
                                      if (_next_char_287 > 109) {
                                        if (_next_char_287 < 111) {
                                          _labelled_block_result$4 = undefined;
                                          break _L$4;
                                        } else {
                                          _labelled_block_result = undefined;
                                          break _L;
                                        }
                                      } else {
                                        _labelled_block_result = undefined;
                                        break _L;
                                      }
                                    }
                                  } else {
                                    if (_next_char_287 > 116) {
                                      if (_next_char_287 < 124) {
                                        if (_next_char_287 < 123) {
                                          _labelled_block_result = undefined;
                                          break _L;
                                        } else {
                                          _labelled_block_result$3 = undefined;
                                          break _L$3;
                                        }
                                      } else {
                                        if (_next_char_287 > 56319) {
                                          if (_next_char_287 < 57344) {
                                            _accept_state_268 = 0;
                                            _match_end_269 = _cursor_263;
                                            _labelled_block_result = undefined;
                                            break _L;
                                          } else {
                                            _labelled_block_result = undefined;
                                            break _L;
                                          }
                                        } else {
                                          _labelled_block_result = undefined;
                                          break _L;
                                        }
                                      }
                                    } else {
                                      _labelled_block_result$7 = undefined;
                                      break _L$7;
                                    }
                                  }
                                } else {
                                  _labelled_block_result = undefined;
                                  break _L;
                                }
                              }
                            }
                            while (true) {
                              _tag_0_283 = _cursor_263;
                              if (_cursor_263 < _input_end_265) {
                                let _labelled_block_result$14;
                                _L$14: {
                                  const _next_char_285 = _scanner_data_266.str.charCodeAt(_cursor_263);
                                  _cursor_263 = _cursor_263 + 1 | 0;
                                  if (_next_char_285 < 49) {
                                    if (_next_char_285 < 33) {
                                      if (_next_char_285 < 13) {
                                        if (_next_char_285 >= 9 && _next_char_285 <= 10) {
                                          _labelled_block_result$14 = undefined;
                                          break _L$14;
                                        } else {
                                          _labelled_block_result = undefined;
                                          break _L;
                                        }
                                      } else {
                                        if (_next_char_285 > 13) {
                                          if (_next_char_285 < 32) {
                                            _labelled_block_result = undefined;
                                            break _L;
                                          } else {
                                            _labelled_block_result$14 = undefined;
                                            break _L$14;
                                          }
                                        } else {
                                          _labelled_block_result$14 = undefined;
                                          break _L$14;
                                        }
                                      }
                                    } else {
                                      if (_next_char_285 > 33) {
                                        if (_next_char_285 < 45) {
                                          if (_next_char_285 < 35) {
                                            _labelled_block_result$10 = undefined;
                                            break _L$10;
                                          } else {
                                            _labelled_block_result = undefined;
                                            break _L;
                                          }
                                        } else {
                                          if (_next_char_285 > 45) {
                                            if (_next_char_285 < 48) {
                                              _labelled_block_result = undefined;
                                              break _L;
                                            } else {
                                              _labelled_block_result$9 = undefined;
                                              break _L$9;
                                            }
                                          } else {
                                            _labelled_block_result$12 = undefined;
                                            break _L$12;
                                          }
                                        }
                                      } else {
                                        _labelled_block_result = undefined;
                                        break _L;
                                      }
                                    }
                                  } else {
                                    if (_next_char_285 > 57) {
                                      if (_next_char_285 < 110) {
                                        if (_next_char_285 < 92) {
                                          if (_next_char_285 < 91) {
                                            _labelled_block_result = undefined;
                                            break _L;
                                          } else {
                                            _labelled_block_result$3 = undefined;
                                            break _L$3;
                                          }
                                        } else {
                                          if (_next_char_285 > 101) {
                                            if (_next_char_285 < 103) {
                                              _labelled_block_result$2 = undefined;
                                              break _L$2;
                                            } else {
                                              _labelled_block_result = undefined;
                                              break _L;
                                            }
                                          } else {
                                            _labelled_block_result = undefined;
                                            break _L;
                                          }
                                        }
                                      } else {
                                        if (_next_char_285 > 110) {
                                          if (_next_char_285 < 117) {
                                            if (_next_char_285 < 116) {
                                              _labelled_block_result = undefined;
                                              break _L;
                                            } else {
                                              _labelled_block_result$7 = undefined;
                                              break _L$7;
                                            }
                                          } else {
                                            if (_next_char_285 > 122) {
                                              if (_next_char_285 < 124) {
                                                _labelled_block_result$3 = undefined;
                                                break _L$3;
                                              } else {
                                                _labelled_block_result = undefined;
                                                break _L;
                                              }
                                            } else {
                                              _labelled_block_result = undefined;
                                              break _L;
                                            }
                                          }
                                        } else {
                                          _labelled_block_result$4 = undefined;
                                          break _L$4;
                                        }
                                      }
                                    } else {
                                      _labelled_block_result$11 = undefined;
                                      break _L$11;
                                    }
                                  }
                                }
                                continue;
                              } else {
                                _labelled_block_result = undefined;
                                break _L;
                              }
                            }
                          } else {
                            _labelled_block_result = undefined;
                            break _L;
                          }
                        }
                        _accept_state_268 = 1;
                        _match_end_269 = _cursor_263;
                        if (_cursor_263 < _input_end_265) {
                          const _next_char_289 = _scanner_data_266.str.charCodeAt(_cursor_263);
                          _cursor_263 = _cursor_263 + 1 | 0;
                          if (_next_char_289 < 49) {
                            if (_next_char_289 < 48) {
                              _labelled_block_result = undefined;
                              break _L;
                            } else {
                              _labelled_block_result$9 = undefined;
                              break _L$9;
                            }
                          } else {
                            if (_next_char_289 > 57) {
                              _labelled_block_result = undefined;
                              break _L;
                            } else {
                              _labelled_block_result$11 = undefined;
                              break _L$11;
                            }
                          }
                        } else {
                          _labelled_block_result = undefined;
                          break _L;
                        }
                      }
                      while (true) {
                        _match_tag_saver_0_270 = _tag_0_283;
                        _accept_state_268 = 2;
                        _match_end_269 = _cursor_263;
                        if (_cursor_263 < _input_end_265) {
                          const _next_char_291 = _scanner_data_266.str.charCodeAt(_cursor_263);
                          _cursor_263 = _cursor_263 + 1 | 0;
                          if (_next_char_291 < 58) {
                            if (_next_char_291 < 47) {
                              if (_next_char_291 < 46) {
                                _labelled_block_result = undefined;
                                break _L;
                              } else {
                                _labelled_block_result$8 = undefined;
                                break _L$8;
                              }
                            } else {
                              if (_next_char_291 > 47) {
                                continue;
                              } else {
                                _labelled_block_result = undefined;
                                break _L;
                              }
                            }
                          } else {
                            if (_next_char_291 > 68) {
                              if (_next_char_291 < 101) {
                                if (_next_char_291 < 70) {
                                  _labelled_block_result$6 = undefined;
                                  break _L$6;
                                } else {
                                  _labelled_block_result = undefined;
                                  break _L;
                                }
                              } else {
                                if (_next_char_291 > 101) {
                                  _labelled_block_result = undefined;
                                  break _L;
                                } else {
                                  _labelled_block_result$6 = undefined;
                                  break _L$6;
                                }
                              }
                            } else {
                              _labelled_block_result = undefined;
                              break _L;
                            }
                          }
                        } else {
                          _labelled_block_result = undefined;
                          break _L;
                        }
                      }
                    }
                    _accept_state_268 = 3;
                    _match_end_269 = _cursor_263;
                    _labelled_block_result = undefined;
                    break _L;
                  }
                  _match_tag_saver_0_270 = _tag_0_283;
                  _accept_state_268 = 2;
                  _match_end_269 = _cursor_263;
                  if (_cursor_263 < _input_end_265) {
                    const _next_char_292 = _scanner_data_266.str.charCodeAt(_cursor_263);
                    _cursor_263 = _cursor_263 + 1 | 0;
                    if (_next_char_292 < 69) {
                      if (_next_char_292 === 46) {
                        _labelled_block_result$8 = undefined;
                        break _L$8;
                      } else {
                        _labelled_block_result = undefined;
                        break _L;
                      }
                    } else {
                      if (_next_char_292 > 69) {
                        if (_next_char_292 === 101) {
                          _labelled_block_result$6 = undefined;
                          break _L$6;
                        } else {
                          _labelled_block_result = undefined;
                          break _L;
                        }
                      } else {
                        _labelled_block_result$6 = undefined;
                        break _L$6;
                      }
                    }
                  } else {
                    _labelled_block_result = undefined;
                    break _L;
                  }
                }
                _accept_state_268 = 4;
                _match_end_269 = _cursor_263;
                if (_cursor_263 < _input_end_265) {
                  const _next_char_295 = _scanner_data_266.str.charCodeAt(_cursor_263);
                  _cursor_263 = _cursor_263 + 1 | 0;
                  if (_next_char_295 >= 48 && _next_char_295 <= 57) {
                    while (true) {
                      _match_tag_saver_0_270 = _tag_0_283;
                      _accept_state_268 = 2;
                      _match_end_269 = _cursor_263;
                      if (_cursor_263 < _input_end_265) {
                        const _next_char_294 = _scanner_data_266.str.charCodeAt(_cursor_263);
                        _cursor_263 = _cursor_263 + 1 | 0;
                        if (_next_char_294 < 69) {
                          if (_next_char_294 >= 48 && _next_char_294 <= 57) {
                            continue;
                          } else {
                            _labelled_block_result = undefined;
                            break _L;
                          }
                        } else {
                          if (_next_char_294 > 69) {
                            if (_next_char_294 === 101) {
                              _labelled_block_result$6 = undefined;
                              break _L$6;
                            } else {
                              _labelled_block_result = undefined;
                              break _L;
                            }
                          } else {
                            _labelled_block_result$6 = undefined;
                            break _L$6;
                          }
                        }
                      } else {
                        _labelled_block_result = undefined;
                        break _L;
                      }
                    }
                  } else {
                    _labelled_block_result = undefined;
                    break _L;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L;
                }
              }
              _accept_state_268 = 5;
              _match_end_269 = _cursor_263;
              if (_cursor_263 < _input_end_265) {
                if (_scanner_data_266.str.charCodeAt(_cursor_263) === 114) {
                  _cursor_263 = _cursor_263 + 1 | 0;
                  _accept_state_268 = 5;
                  _match_end_269 = _cursor_263;
                  if (_cursor_263 < _input_end_265) {
                    if (_scanner_data_266.str.charCodeAt(_cursor_263) === 117) {
                      _cursor_263 = _cursor_263 + 1 | 0;
                      _accept_state_268 = 5;
                      _match_end_269 = _cursor_263;
                      if (_cursor_263 < _input_end_265) {
                        if (_scanner_data_266.str.charCodeAt(_cursor_263) === 101) {
                          _cursor_263 = _cursor_263 + 1 | 0;
                          _accept_state_268 = 6;
                          _match_end_269 = _cursor_263;
                          _labelled_block_result = undefined;
                          break _L;
                        } else {
                          _labelled_block_result = undefined;
                          break _L;
                        }
                      } else {
                        _labelled_block_result = undefined;
                        break _L;
                      }
                    } else {
                      _labelled_block_result = undefined;
                      break _L;
                    }
                  } else {
                    _labelled_block_result = undefined;
                    break _L;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L;
                }
              } else {
                _labelled_block_result = undefined;
                break _L;
              }
            }
            _accept_state_268 = 7;
            _match_end_269 = _cursor_263;
            if (_cursor_263 < _input_end_265) {
              let _labelled_block_result$7;
              _L$7: {
                const _next_char_297 = _scanner_data_266.str.charCodeAt(_cursor_263);
                _cursor_263 = _cursor_263 + 1 | 0;
                if (_next_char_297 < 45) {
                  if (_next_char_297 === 43) {
                    _labelled_block_result$7 = undefined;
                    break _L$7;
                  } else {
                    _labelled_block_result = undefined;
                    break _L;
                  }
                } else {
                  if (_next_char_297 > 45) {
                    if (_next_char_297 >= 48 && _next_char_297 <= 57) {
                      _labelled_block_result$5 = undefined;
                      break _L$5;
                    } else {
                      _labelled_block_result = undefined;
                      break _L;
                    }
                  } else {
                    _labelled_block_result$7 = undefined;
                    break _L$7;
                  }
                }
              }
              _accept_state_268 = 7;
              _match_end_269 = _cursor_263;
              if (_cursor_263 < _input_end_265) {
                const _next_char_296 = _scanner_data_266.str.charCodeAt(_cursor_263);
                _cursor_263 = _cursor_263 + 1 | 0;
                if (_next_char_296 >= 48 && _next_char_296 <= 57) {
                  _labelled_block_result$5 = undefined;
                  break _L$5;
                } else {
                  _labelled_block_result = undefined;
                  break _L;
                }
              } else {
                _labelled_block_result = undefined;
                break _L;
              }
            } else {
              _labelled_block_result = undefined;
              break _L;
            }
          }
          while (true) {
            _match_tag_saver_0_270 = _tag_0_283;
            _accept_state_268 = 2;
            _match_end_269 = _cursor_263;
            if (_cursor_263 < _input_end_265) {
              const _next_char_300 = _scanner_data_266.str.charCodeAt(_cursor_263);
              _cursor_263 = _cursor_263 + 1 | 0;
              if (_next_char_300 >= 48 && _next_char_300 <= 57) {
                continue;
              } else {
                _labelled_block_result = undefined;
                break _L;
              }
            } else {
              _labelled_block_result = undefined;
              break _L;
            }
          }
        }
        _accept_state_268 = 5;
        _match_end_269 = _cursor_263;
        if (_cursor_263 < _input_end_265) {
          if (_scanner_data_266.str.charCodeAt(_cursor_263) === 117) {
            _cursor_263 = _cursor_263 + 1 | 0;
            _accept_state_268 = 5;
            _match_end_269 = _cursor_263;
            if (_cursor_263 < _input_end_265) {
              if (_scanner_data_266.str.charCodeAt(_cursor_263) === 108) {
                _cursor_263 = _cursor_263 + 1 | 0;
                _accept_state_268 = 5;
                _match_end_269 = _cursor_263;
                if (_cursor_263 < _input_end_265) {
                  if (_scanner_data_266.str.charCodeAt(_cursor_263) === 108) {
                    _cursor_263 = _cursor_263 + 1 | 0;
                    _accept_state_268 = 8;
                    _match_end_269 = _cursor_263;
                    _labelled_block_result = undefined;
                    break _L;
                  } else {
                    _labelled_block_result = undefined;
                    break _L;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L;
                }
              } else {
                _labelled_block_result = undefined;
                break _L;
              }
            } else {
              _labelled_block_result = undefined;
              break _L;
            }
          } else {
            _labelled_block_result = undefined;
            break _L;
          }
        } else {
          _labelled_block_result = undefined;
          break _L;
        }
      }
      _accept_state_268 = 9;
      _match_end_269 = _cursor_263;
      _labelled_block_result = undefined;
      break _L;
    }
    _accept_state_268 = 5;
    _match_end_269 = _cursor_263;
    if (_cursor_263 < _input_end_265) {
      if (_scanner_data_266.str.charCodeAt(_cursor_263) === 97) {
        _cursor_263 = _cursor_263 + 1 | 0;
        _accept_state_268 = 5;
        _match_end_269 = _cursor_263;
        if (_cursor_263 < _input_end_265) {
          if (_scanner_data_266.str.charCodeAt(_cursor_263) === 108) {
            _cursor_263 = _cursor_263 + 1 | 0;
            _accept_state_268 = 5;
            _match_end_269 = _cursor_263;
            if (_cursor_263 < _input_end_265) {
              if (_scanner_data_266.str.charCodeAt(_cursor_263) === 115) {
                _cursor_263 = _cursor_263 + 1 | 0;
                _accept_state_268 = 5;
                _match_end_269 = _cursor_263;
                if (_cursor_263 < _input_end_265) {
                  if (_scanner_data_266.str.charCodeAt(_cursor_263) === 101) {
                    _cursor_263 = _cursor_263 + 1 | 0;
                    _accept_state_268 = 10;
                    _match_end_269 = _cursor_263;
                    _labelled_block_result = undefined;
                    break _L;
                  } else {
                    _labelled_block_result = undefined;
                    break _L;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L;
                }
              } else {
                _labelled_block_result = undefined;
                break _L;
              }
            } else {
              _labelled_block_result = undefined;
              break _L;
            }
          } else {
            _labelled_block_result = undefined;
            break _L;
          }
        } else {
          _labelled_block_result = undefined;
          break _L;
        }
      } else {
        _labelled_block_result = undefined;
        break _L;
      }
    } else {
      _labelled_block_result = undefined;
      break _L;
    }
  }
  const _bind = _accept_state_268;
  switch (_bind) {
    case 9: {
      const _p = _match_end_269 - _scanner_data_start_267 | 0;
      ctx.offset = _p;
      return new _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE2Ok(undefined);
    }
    case 3: {
      const _p$2 = _match_end_269 - _scanner_data_start_267 | 0;
      ctx.offset = _p$2;
      const _bind$2 = _M0MPC14json12ParseContext11lex__string(ctx);
      let _p$3;
      if (_bind$2.$tag === 1) {
        const _ok = _bind$2;
        _p$3 = _ok._0;
      } else {
        return _bind$2;
      }
      return new _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE2Ok(new _M0DTPC14json4Json6String(_p$3));
    }
    case 2: {
      const num_start = _match_tag_saver_0_270;
      const num_end = _match_end_269;
      const _p$4 = _match_end_269 - _scanner_data_start_267 | 0;
      ctx.offset = _p$4;
      const num_end$2 = ctx.offset;
      const _bind$3 = _M0MPC14json12ParseContext16lex__number__end(ctx, num_end$2 - (num_end - num_start | 0) | 0, num_end$2);
      const _n = _bind$3.value;
      const _repr = _bind$3.repr;
      const repr = _M0MPC16option6Option3mapGRPC16string10StringViewsE(_repr, (repr$2) => _M0MPC16string10StringView9to__owned(repr$2));
      return new _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE2Ok(new _M0DTPC14json4Json6Number(_n, repr));
    }
    case 8: {
      const _p$5 = _match_end_269 - _scanner_data_start_267 | 0;
      ctx.offset = _p$5;
      return new _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE2Ok(_M0FPC14json4null);
    }
    case 6: {
      const _p$6 = _match_end_269 - _scanner_data_start_267 | 0;
      ctx.offset = _p$6;
      return new _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE2Ok(_M0DTPC14json4Json4True__);
    }
    case 10: {
      const _p$7 = _match_end_269 - _scanner_data_start_267 | 0;
      ctx.offset = _p$7;
      return new _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE2Ok(_M0DTPC14json4Json5False__);
    }
    case 1: {
      const _p$8 = _match_end_269 - _scanner_data_start_267 | 0;
      ctx.offset = _p$8;
      return _M0MPC14json12ParseContext16unexpected__charGORPC14json4JsonE(ctx);
    }
    case 4: {
      const _p$9 = _match_end_269 - _scanner_data_start_267 | 0;
      ctx.offset = _p$9;
      return _M0MPC14json12ParseContext16unexpected__charGORPC14json4JsonE(ctx);
    }
    case 7: {
      const _p$10 = _match_end_269 - _scanner_data_start_267 | 0;
      ctx.offset = _p$10;
      return _M0MPC14json12ParseContext16unexpected__charGORPC14json4JsonE(ctx);
    }
    case 5: {
      const _p$11 = _match_end_269 - _scanner_data_start_267 | 0;
      ctx.offset = _p$11;
      return _M0MPC14json12ParseContext16unexpected__charGORPC14json4JsonE(ctx);
    }
    case 0: {
      return new _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE2Ok($panic("lexscan: cursor is inside a surrogate pair"));
    }
    default: {
      const _p$12 = _start_264 - _scanner_data_start_267 | 0;
      ctx.offset = _p$12;
      return _M0MPC14json12ParseContext17unexpected__tokenGORPC14json4JsonE(ctx);
    }
  }
}
function _M0MPC14json12ParseContext12make_2einner(input, reject_duplicate_keys, preserve_number_repr) {
  return new _M0TPC14json12ParseContext(0, input, input.end - input.start | 0, reject_duplicate_keys, preserve_number_repr);
}
function _M0MPC14json12ParseContext26lex__empty__container__end(ctx, close) {
  _M0MPC14json12ParseContext21lex__skip__whitespace(ctx);
  let _tmp;
  if (ctx.offset < ctx.end_offset) {
    const _bind = ctx.input;
    _tmp = _bind.str.charCodeAt(_bind.start + ctx.offset | 0) === close;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    ctx.offset = ctx.offset + 1 | 0;
    return true;
  } else {
    return false;
  }
}
function _M0MPC14json12ParseContext19lex__property__name(ctx, map) {
  const _scanner_data_626 = ctx.input;
  const _scanner_data_start_627 = _scanner_data_626.start;
  const _scan_cursor_637 = ctx.offset;
  if (_scan_cursor_637 >>> 0 > (_scanner_data_626.end - _scanner_data_626.start | 0) >>> 0) {
    $panic("lexscan: cursor is out of range");
  }
  let _cursor_623 = _scanner_data_start_627 + _scan_cursor_637 | 0;
  const _input_end_625 = _scanner_data_start_627 + (_scanner_data_626.end - _scanner_data_626.start | 0) | 0;
  const _start_624 = _cursor_623;
  let _accept_state_628 = -1;
  let _match_end_629 = -1;
  let _labelled_block_result;
  _L: {
    let _labelled_block_result$2;
    _L$2: {
      if (_cursor_623 < _input_end_625) {
        let _labelled_block_result$3;
        _L$3: {
          const _next_char_635 = _scanner_data_626.str.charCodeAt(_cursor_623);
          _cursor_623 = _cursor_623 + 1 | 0;
          if (_next_char_635 < 32) {
            if (_next_char_635 < 11) {
              if (_next_char_635 < 9) {
                _labelled_block_result = undefined;
                break _L;
              } else {
                _labelled_block_result$3 = undefined;
                break _L$3;
              }
            } else {
              if (_next_char_635 > 12) {
                if (_next_char_635 < 14) {
                  _labelled_block_result$3 = undefined;
                  break _L$3;
                } else {
                  _labelled_block_result = undefined;
                  break _L;
                }
              } else {
                _labelled_block_result = undefined;
                break _L;
              }
            }
          } else {
            if (_next_char_635 > 32) {
              if (_next_char_635 < 35) {
                if (_next_char_635 < 34) {
                  _labelled_block_result = undefined;
                  break _L;
                } else {
                  _labelled_block_result$2 = undefined;
                  break _L$2;
                }
              } else {
                if (_next_char_635 > 56319) {
                  if (_next_char_635 < 57344) {
                    _accept_state_628 = 0;
                    _match_end_629 = _cursor_623;
                    _labelled_block_result = undefined;
                    break _L;
                  } else {
                    _labelled_block_result = undefined;
                    break _L;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L;
                }
              }
            } else {
              _labelled_block_result$3 = undefined;
              break _L$3;
            }
          }
        }
        while (true) {
          if (_cursor_623 < _input_end_625) {
            let _labelled_block_result$4;
            _L$4: {
              const _next_char_633 = _scanner_data_626.str.charCodeAt(_cursor_623);
              _cursor_623 = _cursor_623 + 1 | 0;
              if (_next_char_633 < 14) {
                if (_next_char_633 < 11) {
                  if (_next_char_633 < 9) {
                    _labelled_block_result = undefined;
                    break _L;
                  } else {
                    _labelled_block_result$4 = undefined;
                    break _L$4;
                  }
                } else {
                  if (_next_char_633 > 12) {
                    _labelled_block_result$4 = undefined;
                    break _L$4;
                  } else {
                    _labelled_block_result = undefined;
                    break _L;
                  }
                }
              } else {
                if (_next_char_633 > 31) {
                  if (_next_char_633 < 34) {
                    if (_next_char_633 < 33) {
                      _labelled_block_result$4 = undefined;
                      break _L$4;
                    } else {
                      _labelled_block_result = undefined;
                      break _L;
                    }
                  } else {
                    if (_next_char_633 > 34) {
                      _labelled_block_result = undefined;
                      break _L;
                    } else {
                      _labelled_block_result$2 = undefined;
                      break _L$2;
                    }
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L;
                }
              }
            }
            continue;
          } else {
            _labelled_block_result = undefined;
            break _L;
          }
        }
      } else {
        _labelled_block_result = undefined;
        break _L;
      }
    }
    _accept_state_628 = 1;
    _match_end_629 = _cursor_623;
    _labelled_block_result = undefined;
    break _L;
  }
  const _bind = _accept_state_628;
  switch (_bind) {
    case 1: {
      const _p = _match_end_629 - _scanner_data_start_627 | 0;
      ctx.offset = _p;
      break;
    }
    case 0: {
      $panic("lexscan: cursor is inside a surrogate pair");
      break;
    }
    default: {
      const _p$2 = _start_624 - _scanner_data_start_627 | 0;
      ctx.offset = _p$2;
      const _bind$2 = _M0MPC14json12ParseContext17unexpected__tokenGuE(ctx);
      if (_bind$2.$tag === 1) {
        const _ok = _bind$2;
        _ok._0;
      } else {
        return _bind$2;
      }
    }
  }
  const offset = ctx.offset - 1 | 0;
  const _bind$3 = _M0MPC14json12ParseContext11lex__string(ctx);
  let name;
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    name = _ok._0;
  } else {
    return _bind$3;
  }
  if (ctx.reject_duplicate_keys && _M0MPB3Map8containsGsRPC14json4JsonE(map, name)) {
    return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE3Err(new _M0DTPC15error5Error53moonbitlang_2fcore_2fjson_2eParseError_2eDuplicateKey(_M0FPC14json20offset__to__position(ctx.input, offset), name));
  }
  const _scanner_data_660 = ctx.input;
  const _scanner_data_start_661 = _scanner_data_660.start;
  const _scan_cursor_671 = ctx.offset;
  if (_scan_cursor_671 >>> 0 > (_scanner_data_660.end - _scanner_data_660.start | 0) >>> 0) {
    $panic("lexscan: cursor is out of range");
  }
  let _cursor_657 = _scanner_data_start_661 + _scan_cursor_671 | 0;
  const _input_end_659 = _scanner_data_start_661 + (_scanner_data_660.end - _scanner_data_660.start | 0) | 0;
  const _start_658 = _cursor_657;
  let _accept_state_662 = -1;
  let _match_end_663 = -1;
  let _labelled_block_result$2;
  _L$2: {
    let _labelled_block_result$3;
    _L$3: {
      if (_cursor_657 < _input_end_659) {
        let _labelled_block_result$4;
        _L$4: {
          const _next_char_669 = _scanner_data_660.str.charCodeAt(_cursor_657);
          _cursor_657 = _cursor_657 + 1 | 0;
          if (_next_char_669 < 32) {
            if (_next_char_669 < 11) {
              if (_next_char_669 < 9) {
                _labelled_block_result$2 = undefined;
                break _L$2;
              } else {
                _labelled_block_result$4 = undefined;
                break _L$4;
              }
            } else {
              if (_next_char_669 > 12) {
                if (_next_char_669 < 14) {
                  _labelled_block_result$4 = undefined;
                  break _L$4;
                } else {
                  _labelled_block_result$2 = undefined;
                  break _L$2;
                }
              } else {
                _labelled_block_result$2 = undefined;
                break _L$2;
              }
            }
          } else {
            if (_next_char_669 > 32) {
              if (_next_char_669 < 59) {
                if (_next_char_669 < 58) {
                  _labelled_block_result$2 = undefined;
                  break _L$2;
                } else {
                  _labelled_block_result$3 = undefined;
                  break _L$3;
                }
              } else {
                if (_next_char_669 > 56319) {
                  if (_next_char_669 < 57344) {
                    _accept_state_662 = 0;
                    _match_end_663 = _cursor_657;
                    _labelled_block_result$2 = undefined;
                    break _L$2;
                  } else {
                    _labelled_block_result$2 = undefined;
                    break _L$2;
                  }
                } else {
                  _labelled_block_result$2 = undefined;
                  break _L$2;
                }
              }
            } else {
              _labelled_block_result$4 = undefined;
              break _L$4;
            }
          }
        }
        while (true) {
          if (_cursor_657 < _input_end_659) {
            let _labelled_block_result$5;
            _L$5: {
              const _next_char_667 = _scanner_data_660.str.charCodeAt(_cursor_657);
              _cursor_657 = _cursor_657 + 1 | 0;
              if (_next_char_667 < 14) {
                if (_next_char_667 < 11) {
                  if (_next_char_667 < 9) {
                    _labelled_block_result$2 = undefined;
                    break _L$2;
                  } else {
                    _labelled_block_result$5 = undefined;
                    break _L$5;
                  }
                } else {
                  if (_next_char_667 > 12) {
                    _labelled_block_result$5 = undefined;
                    break _L$5;
                  } else {
                    _labelled_block_result$2 = undefined;
                    break _L$2;
                  }
                }
              } else {
                if (_next_char_667 > 31) {
                  if (_next_char_667 < 58) {
                    if (_next_char_667 < 33) {
                      _labelled_block_result$5 = undefined;
                      break _L$5;
                    } else {
                      _labelled_block_result$2 = undefined;
                      break _L$2;
                    }
                  } else {
                    if (_next_char_667 > 58) {
                      _labelled_block_result$2 = undefined;
                      break _L$2;
                    } else {
                      _labelled_block_result$3 = undefined;
                      break _L$3;
                    }
                  }
                } else {
                  _labelled_block_result$2 = undefined;
                  break _L$2;
                }
              }
            }
            continue;
          } else {
            _labelled_block_result$2 = undefined;
            break _L$2;
          }
        }
      } else {
        _labelled_block_result$2 = undefined;
        break _L$2;
      }
    }
    _accept_state_662 = 1;
    _match_end_663 = _cursor_657;
    _labelled_block_result$2 = undefined;
    break _L$2;
  }
  const _bind$4 = _accept_state_662;
  switch (_bind$4) {
    case 1: {
      const _p$3 = _match_end_663 - _scanner_data_start_661 | 0;
      ctx.offset = _p$3;
      return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE2Ok(name);
    }
    case 0: {
      return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE2Ok($panic("lexscan: cursor is inside a surrogate pair"));
    }
    default: {
      const _p$4 = _start_658 - _scanner_data_start_661 | 0;
      ctx.offset = _p$4;
      return _M0MPC14json12ParseContext17unexpected__tokenGsE(ctx);
    }
  }
}
function _M0MPC14json12ParseContext18stack__safe__parse(ctx, stack) {
  let _tmp;
  let _tmp$2 = stack;
  _L: while (true) {
    const stack$2 = _tmp$2;
    const _bind = _M0MPC14json12ParseContext10lex__value(ctx);
    let _bind$2;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _bind$2 = _ok._0;
    } else {
      return _bind;
    }
    let value;
    if (_bind$2 === undefined) {
      const _bind$3 = ctx.input;
      if (_bind$3.str.charCodeAt(_bind$3.start + (ctx.offset - 1 | 0) | 0) === 123) {
        const _bind$4 = [];
        const map = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$4, 0, 0), undefined);
        if (_M0MPC14json12ParseContext26lex__empty__container__end(ctx, 125)) {
          value = new _M0DTPC14json4Json6Object(map);
        } else {
          const _bind$5 = _M0MPC14json12ParseContext19lex__property__name(ctx, map);
          let last_key;
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            last_key = _ok._0;
          } else {
            return _bind$5;
          }
          _tmp$2 = new _M0DTPC14json11ParserStack12InsideObject(map, last_key, stack$2);
          continue;
        }
      } else {
        const vec = new _M0TPB5ArrayGRPC14json4JsonE([], 0);
        if (_M0MPC14json12ParseContext26lex__empty__container__end(ctx, 93)) {
          value = new _M0DTPC14json4Json5Array(vec);
        } else {
          _tmp$2 = new _M0DTPC14json11ParserStack11InsideArray(vec, stack$2);
          continue;
        }
      }
    } else {
      const _Some = _bind$2;
      value = _Some;
    }
    let _tmp$3 = value;
    let _tmp$4 = stack$2;
    _L$2: while (true) {
      const value$2 = _tmp$3;
      const stack$3 = _tmp$4;
      switch (stack$3.$tag) {
        case 0: {
          _tmp = value$2;
          break _L;
        }
        case 1: {
          const _InsideArray = stack$3;
          const _vec = _InsideArray._0;
          const _next = _InsideArray._1;
          _M0MPC15array5Array4pushGRP27whr77219evaltrace9TaskDeltaE(_vec, value$2);
          const _scanner_data_510 = ctx.input;
          const _scanner_data_start_511 = _scanner_data_510.start;
          const _scan_cursor_522 = ctx.offset;
          if (_scan_cursor_522 >>> 0 > (_scanner_data_510.end - _scanner_data_510.start | 0) >>> 0) {
            $panic("lexscan: cursor is out of range");
          }
          let _cursor_507 = _scanner_data_start_511 + _scan_cursor_522 | 0;
          const _input_end_509 = _scanner_data_start_511 + (_scanner_data_510.end - _scanner_data_510.start | 0) | 0;
          const _start_508 = _cursor_507;
          let _accept_state_512 = -1;
          let _match_end_513 = -1;
          let _labelled_block_result;
          _L$3: {
            let _labelled_block_result$2;
            _L$4: {
              let _labelled_block_result$3;
              _L$5: {
                if (_cursor_507 < _input_end_509) {
                  let _labelled_block_result$4;
                  _L$6: {
                    const _next_char_520 = _scanner_data_510.str.charCodeAt(_cursor_507);
                    _cursor_507 = _cursor_507 + 1 | 0;
                    if (_next_char_520 < 33) {
                      if (_next_char_520 < 13) {
                        if (_next_char_520 >= 9 && _next_char_520 <= 10) {
                          _labelled_block_result$4 = undefined;
                          break _L$6;
                        } else {
                          _labelled_block_result = undefined;
                          break _L$3;
                        }
                      } else {
                        if (_next_char_520 > 13) {
                          if (_next_char_520 < 32) {
                            _labelled_block_result = undefined;
                            break _L$3;
                          } else {
                            _labelled_block_result$4 = undefined;
                            break _L$6;
                          }
                        } else {
                          _labelled_block_result$4 = undefined;
                          break _L$6;
                        }
                      }
                    } else {
                      if (_next_char_520 > 43) {
                        if (_next_char_520 < 94) {
                          if (_next_char_520 < 45) {
                            _labelled_block_result$2 = undefined;
                            break _L$4;
                          } else {
                            if (_next_char_520 > 92) {
                              _labelled_block_result$3 = undefined;
                              break _L$5;
                            } else {
                              _labelled_block_result = undefined;
                              break _L$3;
                            }
                          }
                        } else {
                          if (_next_char_520 > 56319) {
                            if (_next_char_520 < 57344) {
                              _accept_state_512 = 0;
                              _match_end_513 = _cursor_507;
                              _labelled_block_result = undefined;
                              break _L$3;
                            } else {
                              _labelled_block_result = undefined;
                              break _L$3;
                            }
                          } else {
                            _labelled_block_result = undefined;
                            break _L$3;
                          }
                        }
                      } else {
                        _labelled_block_result = undefined;
                        break _L$3;
                      }
                    }
                  }
                  while (true) {
                    if (_cursor_507 < _input_end_509) {
                      let _labelled_block_result$5;
                      _L$7: {
                        const _next_char_518 = _scanner_data_510.str.charCodeAt(_cursor_507);
                        _cursor_507 = _cursor_507 + 1 | 0;
                        if (_next_char_518 < 32) {
                          if (_next_char_518 < 11) {
                            if (_next_char_518 < 9) {
                              _labelled_block_result = undefined;
                              break _L$3;
                            } else {
                              _labelled_block_result$5 = undefined;
                              break _L$7;
                            }
                          } else {
                            if (_next_char_518 > 12) {
                              if (_next_char_518 < 14) {
                                _labelled_block_result$5 = undefined;
                                break _L$7;
                              } else {
                                _labelled_block_result = undefined;
                                break _L$3;
                              }
                            } else {
                              _labelled_block_result = undefined;
                              break _L$3;
                            }
                          }
                        } else {
                          if (_next_char_518 > 32) {
                            if (_next_char_518 < 45) {
                              if (_next_char_518 < 44) {
                                _labelled_block_result = undefined;
                                break _L$3;
                              } else {
                                _labelled_block_result$2 = undefined;
                                break _L$4;
                              }
                            } else {
                              if (_next_char_518 > 92) {
                                if (_next_char_518 < 94) {
                                  _labelled_block_result$3 = undefined;
                                  break _L$5;
                                } else {
                                  _labelled_block_result = undefined;
                                  break _L$3;
                                }
                              } else {
                                _labelled_block_result = undefined;
                                break _L$3;
                              }
                            }
                          } else {
                            _labelled_block_result$5 = undefined;
                            break _L$7;
                          }
                        }
                      }
                      continue;
                    } else {
                      _labelled_block_result = undefined;
                      break _L$3;
                    }
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L$3;
                }
              }
              _accept_state_512 = 1;
              _match_end_513 = _cursor_507;
              _labelled_block_result = undefined;
              break _L$3;
            }
            _accept_state_512 = 2;
            _match_end_513 = _cursor_507;
            _labelled_block_result = undefined;
            break _L$3;
          }
          const _bind$3 = _accept_state_512;
          switch (_bind$3) {
            case 2: {
              const _p = _match_end_513 - _scanner_data_start_511 | 0;
              ctx.offset = _p;
              _tmp$2 = stack$3;
              continue _L;
            }
            case 1: {
              const _p$2 = _match_end_513 - _scanner_data_start_511 | 0;
              ctx.offset = _p$2;
              _tmp$3 = new _M0DTPC14json4Json5Array(_vec);
              _tmp$4 = _next;
              continue _L$2;
            }
            case 0: {
              $panic("lexscan: cursor is inside a surrogate pair");
              break;
            }
            default: {
              const _p$3 = _start_508 - _scanner_data_start_511 | 0;
              ctx.offset = _p$3;
              const _bind$4 = _M0MPC14json12ParseContext17unexpected__tokenGuE(ctx);
              if (_bind$4.$tag === 1) {
                const _ok = _bind$4;
                _ok._0;
              } else {
                return _bind$4;
              }
            }
          }
          break;
        }
        default: {
          const _InsideObject = stack$3;
          const _map = _InsideObject._0;
          const _last_key = _InsideObject._1;
          const _next$2 = _InsideObject._2;
          _M0MPB3Map3setGsRPC14json4JsonE(_map, _last_key, value$2);
          const _scanner_data_548 = ctx.input;
          const _scanner_data_start_549 = _scanner_data_548.start;
          const _scan_cursor_560 = ctx.offset;
          if (_scan_cursor_560 >>> 0 > (_scanner_data_548.end - _scanner_data_548.start | 0) >>> 0) {
            $panic("lexscan: cursor is out of range");
          }
          let _cursor_545 = _scanner_data_start_549 + _scan_cursor_560 | 0;
          const _input_end_547 = _scanner_data_start_549 + (_scanner_data_548.end - _scanner_data_548.start | 0) | 0;
          const _start_546 = _cursor_545;
          let _accept_state_550 = -1;
          let _match_end_551 = -1;
          let _labelled_block_result$2;
          _L$4: {
            let _labelled_block_result$3;
            _L$5: {
              let _labelled_block_result$4;
              _L$6: {
                if (_cursor_545 < _input_end_547) {
                  let _labelled_block_result$5;
                  _L$7: {
                    const _next_char_558 = _scanner_data_548.str.charCodeAt(_cursor_545);
                    _cursor_545 = _cursor_545 + 1 | 0;
                    if (_next_char_558 < 33) {
                      if (_next_char_558 < 13) {
                        if (_next_char_558 >= 9 && _next_char_558 <= 10) {
                          _labelled_block_result$5 = undefined;
                          break _L$7;
                        } else {
                          _labelled_block_result$2 = undefined;
                          break _L$4;
                        }
                      } else {
                        if (_next_char_558 > 13) {
                          if (_next_char_558 < 32) {
                            _labelled_block_result$2 = undefined;
                            break _L$4;
                          } else {
                            _labelled_block_result$5 = undefined;
                            break _L$7;
                          }
                        } else {
                          _labelled_block_result$5 = undefined;
                          break _L$7;
                        }
                      }
                    } else {
                      if (_next_char_558 > 43) {
                        if (_next_char_558 < 126) {
                          if (_next_char_558 < 45) {
                            _labelled_block_result$3 = undefined;
                            break _L$5;
                          } else {
                            if (_next_char_558 > 124) {
                              _labelled_block_result$4 = undefined;
                              break _L$6;
                            } else {
                              _labelled_block_result$2 = undefined;
                              break _L$4;
                            }
                          }
                        } else {
                          if (_next_char_558 > 56319) {
                            if (_next_char_558 < 57344) {
                              _accept_state_550 = 0;
                              _match_end_551 = _cursor_545;
                              _labelled_block_result$2 = undefined;
                              break _L$4;
                            } else {
                              _labelled_block_result$2 = undefined;
                              break _L$4;
                            }
                          } else {
                            _labelled_block_result$2 = undefined;
                            break _L$4;
                          }
                        }
                      } else {
                        _labelled_block_result$2 = undefined;
                        break _L$4;
                      }
                    }
                  }
                  while (true) {
                    if (_cursor_545 < _input_end_547) {
                      let _labelled_block_result$6;
                      _L$8: {
                        const _next_char_556 = _scanner_data_548.str.charCodeAt(_cursor_545);
                        _cursor_545 = _cursor_545 + 1 | 0;
                        if (_next_char_556 < 32) {
                          if (_next_char_556 < 11) {
                            if (_next_char_556 < 9) {
                              _labelled_block_result$2 = undefined;
                              break _L$4;
                            } else {
                              _labelled_block_result$6 = undefined;
                              break _L$8;
                            }
                          } else {
                            if (_next_char_556 > 12) {
                              if (_next_char_556 < 14) {
                                _labelled_block_result$6 = undefined;
                                break _L$8;
                              } else {
                                _labelled_block_result$2 = undefined;
                                break _L$4;
                              }
                            } else {
                              _labelled_block_result$2 = undefined;
                              break _L$4;
                            }
                          }
                        } else {
                          if (_next_char_556 > 32) {
                            if (_next_char_556 < 45) {
                              if (_next_char_556 < 44) {
                                _labelled_block_result$2 = undefined;
                                break _L$4;
                              } else {
                                _labelled_block_result$3 = undefined;
                                break _L$5;
                              }
                            } else {
                              if (_next_char_556 > 124) {
                                if (_next_char_556 < 126) {
                                  _labelled_block_result$4 = undefined;
                                  break _L$6;
                                } else {
                                  _labelled_block_result$2 = undefined;
                                  break _L$4;
                                }
                              } else {
                                _labelled_block_result$2 = undefined;
                                break _L$4;
                              }
                            }
                          } else {
                            _labelled_block_result$6 = undefined;
                            break _L$8;
                          }
                        }
                      }
                      continue;
                    } else {
                      _labelled_block_result$2 = undefined;
                      break _L$4;
                    }
                  }
                } else {
                  _labelled_block_result$2 = undefined;
                  break _L$4;
                }
              }
              _accept_state_550 = 1;
              _match_end_551 = _cursor_545;
              _labelled_block_result$2 = undefined;
              break _L$4;
            }
            _accept_state_550 = 2;
            _match_end_551 = _cursor_545;
            _labelled_block_result$2 = undefined;
            break _L$4;
          }
          const _bind$5 = _accept_state_550;
          switch (_bind$5) {
            case 2: {
              const _p$4 = _match_end_551 - _scanner_data_start_549 | 0;
              ctx.offset = _p$4;
              const _bind$6 = _M0MPC14json12ParseContext19lex__property__name(ctx, _map);
              let _tmp$5;
              if (_bind$6.$tag === 1) {
                const _ok = _bind$6;
                _tmp$5 = _ok._0;
              } else {
                return _bind$6;
              }
              _InsideObject._1 = _tmp$5;
              _tmp$2 = stack$3;
              continue _L;
            }
            case 1: {
              const _p$5 = _match_end_551 - _scanner_data_start_549 | 0;
              ctx.offset = _p$5;
              _tmp$3 = new _M0DTPC14json4Json6Object(_map);
              _tmp$4 = _next$2;
              continue _L$2;
            }
            case 0: {
              $panic("lexscan: cursor is inside a surrogate pair");
              break;
            }
            default: {
              const _p$6 = _start_546 - _scanner_data_start_549 | 0;
              ctx.offset = _p$6;
              const _bind$7 = _M0MPC14json12ParseContext17unexpected__tokenGuE(ctx);
              if (_bind$7.$tag === 1) {
                const _ok = _bind$7;
                _ok._0;
              } else {
                return _bind$7;
              }
            }
          }
        }
      }
      continue;
    }
    continue;
  }
  return new _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok(_tmp);
}
function _M0MPC14json12ParseContext16parse__container(ctx, remaining_available_depth) {
  const _bind = ctx.input;
  if (_bind.str.charCodeAt(_bind.start + (ctx.offset - 1 | 0) | 0) === 123) {
    return _M0MPC14json12ParseContext13parse__object(ctx, remaining_available_depth);
  } else {
    return _M0MPC14json12ParseContext12parse__array(ctx, remaining_available_depth);
  }
}
function _M0MPC14json12ParseContext12parse__array(ctx, remaining_available_depth) {
  const vec = new _M0TPB5ArrayGRPC14json4JsonE([], 0);
  if (_M0MPC14json12ParseContext26lex__empty__container__end(ctx, 93)) {
    return new _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok(new _M0DTPC14json4Json5Array(vec));
  }
  if (remaining_available_depth <= 0) {
    const _bind = _M0MPC14json12ParseContext18stack__safe__parse(ctx, new _M0DTPC14json11ParserStack11InsideArray(vec, _M0DTPC14json11ParserStack9Outermost__));
    let _tmp;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _tmp = _ok._0;
    } else {
      return _bind;
    }
    return new _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok(_tmp);
  }
  const child_remaining_available_depth = remaining_available_depth - 1 | 0;
  let _tmp;
  _L: while (true) {
    const _bind = _M0MPC14json12ParseContext10lex__value(ctx);
    let _bind$2;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _bind$2 = _ok._0;
    } else {
      return _bind;
    }
    let value;
    if (_bind$2 === undefined) {
      const _bind$3 = _M0MPC14json12ParseContext16parse__container(ctx, child_remaining_available_depth);
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        value = _ok._0;
      } else {
        return _bind$3;
      }
    } else {
      const _Some = _bind$2;
      value = _Some;
    }
    _M0MPC15array5Array4pushGRP27whr77219evaltrace9TaskDeltaE(vec, value);
    const _scanner_data_590 = ctx.input;
    const _scanner_data_start_591 = _scanner_data_590.start;
    const _scan_cursor_602 = ctx.offset;
    if (_scan_cursor_602 >>> 0 > (_scanner_data_590.end - _scanner_data_590.start | 0) >>> 0) {
      $panic("lexscan: cursor is out of range");
    }
    let _cursor_587 = _scanner_data_start_591 + _scan_cursor_602 | 0;
    const _input_end_589 = _scanner_data_start_591 + (_scanner_data_590.end - _scanner_data_590.start | 0) | 0;
    const _start_588 = _cursor_587;
    let _accept_state_592 = -1;
    let _match_end_593 = -1;
    let _labelled_block_result;
    _L$2: {
      let _labelled_block_result$2;
      _L$3: {
        let _labelled_block_result$3;
        _L$4: {
          if (_cursor_587 < _input_end_589) {
            let _labelled_block_result$4;
            _L$5: {
              const _next_char_600 = _scanner_data_590.str.charCodeAt(_cursor_587);
              _cursor_587 = _cursor_587 + 1 | 0;
              if (_next_char_600 < 33) {
                if (_next_char_600 < 13) {
                  if (_next_char_600 >= 9 && _next_char_600 <= 10) {
                    _labelled_block_result$4 = undefined;
                    break _L$5;
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                } else {
                  if (_next_char_600 > 13) {
                    if (_next_char_600 < 32) {
                      _labelled_block_result = undefined;
                      break _L$2;
                    } else {
                      _labelled_block_result$4 = undefined;
                      break _L$5;
                    }
                  } else {
                    _labelled_block_result$4 = undefined;
                    break _L$5;
                  }
                }
              } else {
                if (_next_char_600 > 43) {
                  if (_next_char_600 < 94) {
                    if (_next_char_600 < 45) {
                      _labelled_block_result$2 = undefined;
                      break _L$3;
                    } else {
                      if (_next_char_600 > 92) {
                        _labelled_block_result$3 = undefined;
                        break _L$4;
                      } else {
                        _labelled_block_result = undefined;
                        break _L$2;
                      }
                    }
                  } else {
                    if (_next_char_600 > 56319) {
                      if (_next_char_600 < 57344) {
                        _accept_state_592 = 0;
                        _match_end_593 = _cursor_587;
                        _labelled_block_result = undefined;
                        break _L$2;
                      } else {
                        _labelled_block_result = undefined;
                        break _L$2;
                      }
                    } else {
                      _labelled_block_result = undefined;
                      break _L$2;
                    }
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              }
            }
            while (true) {
              if (_cursor_587 < _input_end_589) {
                let _labelled_block_result$5;
                _L$6: {
                  const _next_char_598 = _scanner_data_590.str.charCodeAt(_cursor_587);
                  _cursor_587 = _cursor_587 + 1 | 0;
                  if (_next_char_598 < 32) {
                    if (_next_char_598 < 11) {
                      if (_next_char_598 < 9) {
                        _labelled_block_result = undefined;
                        break _L$2;
                      } else {
                        _labelled_block_result$5 = undefined;
                        break _L$6;
                      }
                    } else {
                      if (_next_char_598 > 12) {
                        if (_next_char_598 < 14) {
                          _labelled_block_result$5 = undefined;
                          break _L$6;
                        } else {
                          _labelled_block_result = undefined;
                          break _L$2;
                        }
                      } else {
                        _labelled_block_result = undefined;
                        break _L$2;
                      }
                    }
                  } else {
                    if (_next_char_598 > 32) {
                      if (_next_char_598 < 45) {
                        if (_next_char_598 < 44) {
                          _labelled_block_result = undefined;
                          break _L$2;
                        } else {
                          _labelled_block_result$2 = undefined;
                          break _L$3;
                        }
                      } else {
                        if (_next_char_598 > 92) {
                          if (_next_char_598 < 94) {
                            _labelled_block_result$3 = undefined;
                            break _L$4;
                          } else {
                            _labelled_block_result = undefined;
                            break _L$2;
                          }
                        } else {
                          _labelled_block_result = undefined;
                          break _L$2;
                        }
                      }
                    } else {
                      _labelled_block_result$5 = undefined;
                      break _L$6;
                    }
                  }
                }
                continue;
              } else {
                _labelled_block_result = undefined;
                break _L$2;
              }
            }
          } else {
            _labelled_block_result = undefined;
            break _L$2;
          }
        }
        _accept_state_592 = 1;
        _match_end_593 = _cursor_587;
        _labelled_block_result = undefined;
        break _L$2;
      }
      _accept_state_592 = 2;
      _match_end_593 = _cursor_587;
      _labelled_block_result = undefined;
      break _L$2;
    }
    const _bind$3 = _accept_state_592;
    switch (_bind$3) {
      case 2: {
        const _p = _match_end_593 - _scanner_data_start_591 | 0;
        ctx.offset = _p;
        continue _L;
      }
      case 1: {
        const _p$2 = _match_end_593 - _scanner_data_start_591 | 0;
        ctx.offset = _p$2;
        _tmp = new _M0DTPC14json4Json5Array(vec);
        break _L;
      }
      case 0: {
        $panic("lexscan: cursor is inside a surrogate pair");
        break;
      }
      default: {
        const _p$3 = _start_588 - _scanner_data_start_591 | 0;
        ctx.offset = _p$3;
        const _bind$4 = _M0MPC14json12ParseContext17unexpected__tokenGuE(ctx);
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
      }
    }
    continue;
  }
  return new _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok(_tmp);
}
function _M0MPC14json12ParseContext13parse__object(ctx, remaining_available_depth) {
  const _bind = [];
  const map = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind, 0, 0), undefined);
  if (_M0MPC14json12ParseContext26lex__empty__container__end(ctx, 125)) {
    return new _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok(new _M0DTPC14json4Json6Object(map));
  }
  if (remaining_available_depth <= 0) {
    const _bind$2 = _M0MPC14json12ParseContext19lex__property__name(ctx, map);
    let name;
    if (_bind$2.$tag === 1) {
      const _ok = _bind$2;
      name = _ok._0;
    } else {
      return _bind$2;
    }
    const _bind$3 = _M0MPC14json12ParseContext18stack__safe__parse(ctx, new _M0DTPC14json11ParserStack12InsideObject(map, name, _M0DTPC14json11ParserStack9Outermost__));
    let _tmp;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp = _ok._0;
    } else {
      return _bind$3;
    }
    return new _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok(_tmp);
  }
  const child_remaining_available_depth = remaining_available_depth - 1 | 0;
  let _tmp;
  _L: while (true) {
    const _bind$2 = _M0MPC14json12ParseContext19lex__property__name(ctx, map);
    let name;
    if (_bind$2.$tag === 1) {
      const _ok = _bind$2;
      name = _ok._0;
    } else {
      return _bind$2;
    }
    const _bind$3 = _M0MPC14json12ParseContext10lex__value(ctx);
    let _bind$4;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _bind$4 = _ok._0;
    } else {
      return _bind$3;
    }
    let _tmp$2;
    if (_bind$4 === undefined) {
      const _bind$5 = _M0MPC14json12ParseContext16parse__container(ctx, child_remaining_available_depth);
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp$2 = _ok._0;
      } else {
        return _bind$5;
      }
    } else {
      const _Some = _bind$4;
      _tmp$2 = _Some;
    }
    _M0MPB3Map3setGsRPC14json4JsonE(map, name, _tmp$2);
    const _scanner_data_699 = ctx.input;
    const _scanner_data_start_700 = _scanner_data_699.start;
    const _scan_cursor_711 = ctx.offset;
    if (_scan_cursor_711 >>> 0 > (_scanner_data_699.end - _scanner_data_699.start | 0) >>> 0) {
      $panic("lexscan: cursor is out of range");
    }
    let _cursor_696 = _scanner_data_start_700 + _scan_cursor_711 | 0;
    const _input_end_698 = _scanner_data_start_700 + (_scanner_data_699.end - _scanner_data_699.start | 0) | 0;
    const _start_697 = _cursor_696;
    let _accept_state_701 = -1;
    let _match_end_702 = -1;
    let _labelled_block_result;
    _L$2: {
      let _labelled_block_result$2;
      _L$3: {
        let _labelled_block_result$3;
        _L$4: {
          if (_cursor_696 < _input_end_698) {
            let _labelled_block_result$4;
            _L$5: {
              const _next_char_709 = _scanner_data_699.str.charCodeAt(_cursor_696);
              _cursor_696 = _cursor_696 + 1 | 0;
              if (_next_char_709 < 33) {
                if (_next_char_709 < 13) {
                  if (_next_char_709 >= 9 && _next_char_709 <= 10) {
                    _labelled_block_result$4 = undefined;
                    break _L$5;
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                } else {
                  if (_next_char_709 > 13) {
                    if (_next_char_709 < 32) {
                      _labelled_block_result = undefined;
                      break _L$2;
                    } else {
                      _labelled_block_result$4 = undefined;
                      break _L$5;
                    }
                  } else {
                    _labelled_block_result$4 = undefined;
                    break _L$5;
                  }
                }
              } else {
                if (_next_char_709 > 43) {
                  if (_next_char_709 < 126) {
                    if (_next_char_709 < 45) {
                      _labelled_block_result$2 = undefined;
                      break _L$3;
                    } else {
                      if (_next_char_709 > 124) {
                        _labelled_block_result$3 = undefined;
                        break _L$4;
                      } else {
                        _labelled_block_result = undefined;
                        break _L$2;
                      }
                    }
                  } else {
                    if (_next_char_709 > 56319) {
                      if (_next_char_709 < 57344) {
                        _accept_state_701 = 0;
                        _match_end_702 = _cursor_696;
                        _labelled_block_result = undefined;
                        break _L$2;
                      } else {
                        _labelled_block_result = undefined;
                        break _L$2;
                      }
                    } else {
                      _labelled_block_result = undefined;
                      break _L$2;
                    }
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              }
            }
            while (true) {
              if (_cursor_696 < _input_end_698) {
                let _labelled_block_result$5;
                _L$6: {
                  const _next_char_707 = _scanner_data_699.str.charCodeAt(_cursor_696);
                  _cursor_696 = _cursor_696 + 1 | 0;
                  if (_next_char_707 < 32) {
                    if (_next_char_707 < 11) {
                      if (_next_char_707 < 9) {
                        _labelled_block_result = undefined;
                        break _L$2;
                      } else {
                        _labelled_block_result$5 = undefined;
                        break _L$6;
                      }
                    } else {
                      if (_next_char_707 > 12) {
                        if (_next_char_707 < 14) {
                          _labelled_block_result$5 = undefined;
                          break _L$6;
                        } else {
                          _labelled_block_result = undefined;
                          break _L$2;
                        }
                      } else {
                        _labelled_block_result = undefined;
                        break _L$2;
                      }
                    }
                  } else {
                    if (_next_char_707 > 32) {
                      if (_next_char_707 < 45) {
                        if (_next_char_707 < 44) {
                          _labelled_block_result = undefined;
                          break _L$2;
                        } else {
                          _labelled_block_result$2 = undefined;
                          break _L$3;
                        }
                      } else {
                        if (_next_char_707 > 124) {
                          if (_next_char_707 < 126) {
                            _labelled_block_result$3 = undefined;
                            break _L$4;
                          } else {
                            _labelled_block_result = undefined;
                            break _L$2;
                          }
                        } else {
                          _labelled_block_result = undefined;
                          break _L$2;
                        }
                      }
                    } else {
                      _labelled_block_result$5 = undefined;
                      break _L$6;
                    }
                  }
                }
                continue;
              } else {
                _labelled_block_result = undefined;
                break _L$2;
              }
            }
          } else {
            _labelled_block_result = undefined;
            break _L$2;
          }
        }
        _accept_state_701 = 1;
        _match_end_702 = _cursor_696;
        _labelled_block_result = undefined;
        break _L$2;
      }
      _accept_state_701 = 2;
      _match_end_702 = _cursor_696;
      _labelled_block_result = undefined;
      break _L$2;
    }
    const _bind$5 = _accept_state_701;
    switch (_bind$5) {
      case 2: {
        const _p = _match_end_702 - _scanner_data_start_700 | 0;
        ctx.offset = _p;
        continue _L;
      }
      case 1: {
        const _p$2 = _match_end_702 - _scanner_data_start_700 | 0;
        ctx.offset = _p$2;
        _tmp = new _M0DTPC14json4Json6Object(map);
        break _L;
      }
      case 0: {
        $panic("lexscan: cursor is inside a surrogate pair");
        break;
      }
      default: {
        const _p$3 = _start_697 - _scanner_data_start_700 | 0;
        ctx.offset = _p$3;
        const _bind$6 = _M0MPC14json12ParseContext17unexpected__tokenGuE(ctx);
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _ok._0;
        } else {
          return _bind$6;
        }
      }
    }
    continue;
  }
  return new _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok(_tmp);
}
function _M0FPC14json13parse_2einner(input, max_nesting_depth, reject_duplicate_keys, preserve_number_repr) {
  const ctx = _M0MPC14json12ParseContext12make_2einner(input, reject_duplicate_keys, preserve_number_repr);
  const _bind = _M0MPC14json12ParseContext10lex__value(ctx);
  let _bind$2;
  if (_bind.$tag === 1) {
    const _ok = _bind;
    _bind$2 = _ok._0;
  } else {
    return _bind;
  }
  let val;
  if (_bind$2 === undefined) {
    const _bind$3 = _M0MPC14json12ParseContext16parse__container(ctx, max_nesting_depth);
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      val = _ok._0;
    } else {
      return _bind$3;
    }
  } else {
    const _Some = _bind$2;
    val = _Some;
  }
  _M0MPC14json12ParseContext21lex__skip__whitespace(ctx);
  return ctx.offset >= ctx.end_offset ? new _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok(val) : _M0MPC14json12ParseContext21invalid__char_2einnerGsE(ctx, 0);
}
function _M0FPC14json21first__escape__scalar(str, escape_slash, start, end) {
  let _tmp = start;
  while (true) {
    const i = _tmp;
    if (i < end) {
      const _p = str.charCodeAt(i);
      if (_p === 34 || (_p === 92 || (_p < 32 || escape_slash && _p === 47))) {
        return i;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return end;
}
function _M0FPC14json13first__escape(str, escape_slash) {
  return _M0FPC14json21first__escape__scalar(str, escape_slash, 0, str.length);
}
function _M0FPC14json13write__escape(buf, code) {
  switch (code) {
    case 34: {
      const _p = "\\\"";
      buf.val = `${buf.val}${_p}`;
      return;
    }
    case 92: {
      const _p$2 = "\\\\";
      buf.val = `${buf.val}${_p$2}`;
      return;
    }
    case 47: {
      const _p$3 = "\\/";
      buf.val = `${buf.val}${_p$3}`;
      return;
    }
    case 10: {
      const _p$4 = "\\n";
      buf.val = `${buf.val}${_p$4}`;
      return;
    }
    case 13: {
      const _p$5 = "\\r";
      buf.val = `${buf.val}${_p$5}`;
      return;
    }
    case 8: {
      const _p$6 = "\\b";
      buf.val = `${buf.val}${_p$6}`;
      return;
    }
    case 9: {
      const _p$7 = "\\t";
      buf.val = `${buf.val}${_p$7}`;
      return;
    }
    case 12: {
      const _p$8 = "\\f";
      buf.val = `${buf.val}${_p$8}`;
      return;
    }
    default: {
      const _p$9 = "\\u00";
      buf.val = `${buf.val}${_p$9}`;
      _M0MPB13StringBuilder13write__objectGsE(buf, _M0MPC14byte4Byte7to__hex(code & 255));
      return;
    }
  }
}
function _M0FPC14json14write__escaped(buf, str, escape_slash) {
  const first = _M0FPC14json13first__escape(str, escape_slash);
  if (first === str.length) {
    buf.val = `${buf.val}${str}`;
    return undefined;
  }
  let run_start = 0;
  const _bind = str.length;
  let _tmp = first;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      const code = str.charCodeAt(i);
      if (code === 34 || (code === 92 || (code < 32 || escape_slash && code === 47))) {
        const _bind$2 = run_start;
        const _bind$3 = str.length;
        const _bind$4 = _M0MPC16string6String28unsafe__exact__start__offset(str, 0, _bind$3, _bind$2);
        const _bind$5 = _M0MPC16string6String26unsafe__exact__end__offset(str, 0, _bind$4, _bind$3, i);
        _M0IPB13StringBuilderPB6Logger11write__view(buf, new _M0TPC16string10StringView(str, _bind$4, _bind$5));
        _M0FPC14json13write__escape(buf, code);
        run_start = i + 1 | 0;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$2 = run_start;
  const _bind$3 = str.length;
  const _bind$4 = _M0MPC16string6String28unsafe__exact__start__offset(str, 0, _bind$3, _bind$2);
  _M0IPB13StringBuilderPB6Logger11write__view(buf, new _M0TPC16string10StringView(str, _bind$4, _bind$3));
}
function _M0FPC14json13write__indent(buf, cache, level, indent) {
  while (true) {
    if (cache.len <= level) {
      if (cache.len >= 1) {
        const _bind = cache.len - 1 | 0;
        const _last = cache.buf[_bind];
        _M0MPC15array5Array4pushGRP27whr77219evaltrace9TaskDeltaE(cache, `${_last}${_M0MPC16string6String6repeat(" ", indent)}`);
      } else {
        _M0MPC15array5Array4pushGRP27whr77219evaltrace9TaskDeltaE(cache, "\n");
      }
      continue;
    } else {
      break;
    }
  }
  if (level < 0 || level >= cache.len) {
    $panic();
  }
  const _p = cache.buf[level];
  buf.val = `${buf.val}${_p}`;
}
function _M0MPC14json4Json17stringify_2einner(self, escape_slash, indent, replacer) {
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(0);
  const indent_cache = new _M0TPB5ArrayGsE([], 0);
  const stack = new _M0TPB5ArrayGRPC14json10WriteFrameE([], 0);
  let depth = 0;
  let _tmp = self;
  _L: while (true) {
    const x = _tmp;
    if (x === undefined) {
      if (stack.len === 0) {
        break;
      } else {
        const _bind = stack.len - 1 | 0;
        const _x = stack.buf[_bind];
        if (_x.$tag === 0) {
          const _Array = _x;
          const _arr = _Array._0;
          const _i = _Array._1;
          if (_i < _arr.len) {
            if (_i < 0 || _i >= _arr.len) {
              $panic();
            }
            const element = _arr.buf[_i];
            _Array._1 = _i + 1 | 0;
            if (_i > 0) {
              _M0IPB13StringBuilderPB6Logger11write__char(buf, 44);
              if (indent > 0) {
                _M0FPC14json13write__indent(buf, indent_cache, depth, indent);
              }
            }
            _tmp = element;
            continue;
          } else {
            depth = depth - 1 | 0;
            _M0MPC15array5Array3popGRPC14json10WriteFrameE(stack);
            if (indent > 0) {
              _M0FPC14json13write__indent(buf, indent_cache, depth, indent);
            }
            _M0IPB13StringBuilderPB6Logger11write__char(buf, 93);
            _tmp = undefined;
            continue;
          }
        } else {
          const _Object = _x;
          const _iterator = _Object._0;
          const _first = _Object._1;
          const _bind$2 = _M0MPB4Iter4nextGUsiEE(_iterator);
          if (_bind$2 === undefined) {
            depth = depth - 1 | 0;
            _M0MPC15array5Array3popGRPC14json10WriteFrameE(stack);
            if (indent > 0 && !_first) {
              _M0FPC14json13write__indent(buf, indent_cache, depth, indent);
            }
            _M0IPB13StringBuilderPB6Logger11write__char(buf, 125);
            _tmp = undefined;
            continue;
          } else {
            const _Some = _bind$2;
            const _x$2 = _Some;
            const _k = _x$2._0;
            const _v = _x$2._1;
            let v2 = _v;
            if (replacer === undefined) {
            } else {
              const _Some$2 = replacer;
              const _replacer = _Some$2;
              const _func = _replacer.f;
              const _bind$3 = _func(_k, _v);
              if (_bind$3 === undefined) {
                _tmp = undefined;
                continue;
              } else {
                const _Some$3 = _bind$3;
                const _v$2 = _Some$3;
                v2 = _v$2;
              }
            }
            if (!_first) {
              _M0IPB13StringBuilderPB6Logger11write__char(buf, 44);
            }
            if (indent > 0) {
              _M0FPC14json13write__indent(buf, indent_cache, depth, indent);
            }
            _M0IPB13StringBuilderPB6Logger11write__char(buf, 34);
            _M0FPC14json14write__escaped(buf, _k, escape_slash);
            const _p = "\":";
            buf.val = `${buf.val}${_p}`;
            if (indent > 0) {
              _M0IPB13StringBuilderPB6Logger11write__char(buf, 32);
            }
            _Object._1 = false;
            _tmp = v2;
            continue;
          }
        }
      }
    } else {
      const _Some = x;
      const _value = _Some;
      switch (_value.$tag) {
        case 6: {
          const _Object = _value;
          const _members = _Object._0;
          if (_members.size === 0) {
            const _p = "{}";
            buf.val = `${buf.val}${_p}`;
          } else {
            depth = depth + 1 | 0;
            _M0IPB13StringBuilderPB6Logger11write__char(buf, 123);
            _M0MPC15array5Array4pushGRP27whr77219evaltrace9TaskDeltaE(stack, new _M0DTPC14json10WriteFrame6Object(_M0MPB3Map4iterGsRPC14json4JsonE(_members), true));
          }
          break;
        }
        case 5: {
          const _Array = _value;
          const _arr = _Array._0;
          if (_arr.len === 0) {
            const _p = "[]";
            buf.val = `${buf.val}${_p}`;
          } else {
            depth = depth + 1 | 0;
            _M0IPB13StringBuilderPB6Logger11write__char(buf, 91);
            if (indent > 0) {
              _M0FPC14json13write__indent(buf, indent_cache, depth, indent);
            }
            _M0MPC15array5Array4pushGRP27whr77219evaltrace9TaskDeltaE(stack, new _M0DTPC14json10WriteFrame5Array(_arr, 0));
          }
          break;
        }
        case 4: {
          const _String = _value;
          const _s = _String._0;
          _M0IPB13StringBuilderPB6Logger11write__char(buf, 34);
          _M0FPC14json14write__escaped(buf, _s, escape_slash);
          _M0IPB13StringBuilderPB6Logger11write__char(buf, 34);
          break;
        }
        case 3: {
          const _Number = _value;
          const _n = _Number._0;
          const _repr = _Number._1;
          if (_repr === undefined) {
            if (!(_n >= _M0FPB18double__min__value && _n <= _M0FPB18double__max__value)) {
              _tmp = _M0MPC14json4Json4JsonGdE(_n);
              continue _L;
            } else {
              _M0MPB13StringBuilder13write__objectGdE(buf, _n);
            }
          } else {
            const _Some$2 = _repr;
            const _r = _Some$2;
            buf.val = `${buf.val}${_r}`;
          }
          break;
        }
        case 1: {
          const _p = "true";
          buf.val = `${buf.val}${_p}`;
          break;
        }
        case 2: {
          const _p$2 = "false";
          buf.val = `${buf.val}${_p$2}`;
          break;
        }
        default: {
          const _p$3 = "null";
          buf.val = `${buf.val}${_p$3}`;
        }
      }
      _tmp = undefined;
      continue;
    }
  }
  return buf.val;
}
function _M0IP27whr77219evaltrace15FailureCategoryPB2Eq5equal(_x_1096, _x_1097) {
  switch (_x_1096) {
    case 0: {
      if (_x_1097 === 0) {
        return true;
      } else {
        return false;
      }
    }
    case 1: {
      if (_x_1097 === 1) {
        return true;
      } else {
        return false;
      }
    }
    case 2: {
      if (_x_1097 === 2) {
        return true;
      } else {
        return false;
      }
    }
    case 3: {
      if (_x_1097 === 3) {
        return true;
      } else {
        return false;
      }
    }
    case 4: {
      if (_x_1097 === 4) {
        return true;
      } else {
        return false;
      }
    }
    default: {
      if (_x_1097 === 5) {
        return true;
      } else {
        return false;
      }
    }
  }
}
function _M0MP27whr77219evaltrace15FailureCategory4code(self) {
  switch (self) {
    case 0: {
      return "E1_PATH_OR_INPUT";
    }
    case 1: {
      return "E2_FIXTURE_OVERFIT";
    }
    case 2: {
      return "E3_LOGIC_OR_BOUNDARY";
    }
    case 3: {
      return "E4_RUNTIME_OR_SYNTAX";
    }
    case 4: {
      return "E5_TOOL_OR_TIMEOUT";
    }
    default: {
      return "E6_CHECKER_OR_HARNESS";
    }
  }
}
function _M0MP27whr77219evaltrace15FailureCategory5label(self) {
  switch (self) {
    case 0: {
      return "Path / Input Extraction Failure";
    }
    case 1: {
      return "Self-Fixture Overfitting";
    }
    case 2: {
      return "Logic or Boundary Mismatch";
    }
    case 3: {
      return "Runtime or Syntax Error";
    }
    case 4: {
      return "Tool / Sandbox / Timeout Failure";
    }
    default: {
      return "Harness or Checker Error";
    }
  }
}
function _M0MP27whr77219evaltrace15FailureCategory3all() {
  return new _M0TPB5ArrayGRP27whr77219evaltrace15FailureCategoryE([0, 1, 2, 3, 4, 5], 6);
}
function _M0MP27whr77219evaltrace11DeltaStatus7as__str(self) {
  switch (self) {
    case 0: {
      return "improved";
    }
    case 1: {
      return "regressed";
    }
    default: {
      return "unchanged";
    }
  }
}
function _M0FP27whr77219evaltrace12wilson__ci95(passed, total) {
  if (total <= 0) {
    return _M0FP27whr77219evaltrace12wilson__ci95N6recordS3055;
  }
  const clamped = passed < 0 ? 0 : passed > total ? total : passed;
  const n = total + 0;
  const p = (clamped + 0) / n;
  const denom = 1 + 3.8414588206941254 / n;
  const center = (p + 3.8414588206941254 / (2 * n)) / denom;
  const inside = (p * (1 - p) + 3.8414588206941254 / (4 * n)) / n;
  const margin = 1.959963984540054 * Math.sqrt(inside < 0 ? 0 : inside) / denom;
  const lower = clamped === 0 || center - margin < 0 ? 0 : center - margin;
  const upper = clamped === total || center + margin > 1 ? 1 : center + margin;
  return new _M0TP27whr77219evaltrace14WilsonInterval(lower, upper);
}
function _M0FP27whr77219evaltrace18is__finite__double(v) {
  return !(v !== v) && !(v > _M0FPB18double__max__value || v < _M0FPB18double__min__value);
}
function _M0FP27whr77219evaltrace10percentile(values, p) {
  const sorted = new _M0TPB5ArrayGdE([], 0);
  const _bind = values.len;
  const _bind$2 = values.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const v = _bind$2[_];
      if (_M0FP27whr77219evaltrace18is__finite__double(v)) {
        _M0MPC15array5Array4pushGdE(sorted, v);
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const n = sorted.len;
  if (n === 0) {
    return 0;
  }
  _M0MPC15array5Array4sortGdE(sorted);
  if (n === 1) {
    if (0 >= sorted.len) {
      $panic();
    }
    return sorted.buf[0];
  }
  const p_safe = p !== p ? 0 : p;
  const clamped_p = p_safe < 0 ? 0 : p_safe > 100 ? 100 : p_safe;
  const rank = clamped_p / 100 * ((n - 1 | 0) + 0);
  const lo = _M0MPC16double6Double7to__int(rank);
  const hi = (lo + 1 | 0) < n ? lo + 1 | 0 : n - 1 | 0;
  const frac = rank - (lo + 0);
  if (lo < 0 || lo >= sorted.len) {
    $panic();
  }
  const _tmp$2 = sorted.buf[lo];
  if (hi < 0 || hi >= sorted.len) {
    $panic();
  }
  const _tmp$3 = sorted.buf[hi];
  if (lo < 0 || lo >= sorted.len) {
    $panic();
  }
  return _tmp$2 + frac * (_tmp$3 - sorted.buf[lo]);
}
function _M0FP27whr77219evaltrace17mcnemar__chi2__cc(only_baseline, only_candidate) {
  const total_disc = only_baseline + only_candidate | 0;
  if (total_disc <= 0) {
    return 0;
  }
  const _p = only_baseline - only_candidate | 0;
  const diff = (_p < 0 ? -_p | 0 : _p) + 0 - 1;
  return diff <= 0 ? 0 : diff * diff / (total_disc + 0);
}
function _M0FP27whr77219evaltrace13format__fixed(value, decimals) {
  const d = decimals < 0 ? 0 : decimals > 4 ? 4 : decimals;
  let factor = 1;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < d) {
      factor = Math.imul(factor, 10) | 0;
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const safe_val = _M0FP27whr77219evaltrace18is__finite__double(value) ? value : 0;
  const negative = safe_val < 0;
  const abs_val = negative ? -safe_val : safe_val;
  const clamped_abs = abs_val > 1e+012 ? 1e+012 : abs_val;
  const scaled = $i64_trunc_f64(clamped_abs * (factor + 0) + 0.5);
  const _tmp$2 = BigInt.asUintN(64, BigInt(factor));
  if (_tmp$2 === 0n) {
    $panic();
  }
  const int_part = BigInt.asUintN(64, BigInt.asIntN(64, scaled) / BigInt.asIntN(64, _tmp$2));
  const _tmp$3 = BigInt.asUintN(64, BigInt(factor));
  if (_tmp$3 === 0n) {
    $panic();
  }
  const frac_part = BigInt.asUintN(64, BigInt.asIntN(64, scaled) % BigInt.asIntN(64, _tmp$3));
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  if (negative && BigInt.asIntN(64, scaled) > BigInt.asIntN(64, 0n)) {
    _M0IPB13StringBuilderPB6Logger11write__char(buf, 45);
  }
  const _p = _M0MPC15int645Int6418to__string_2einner(int_part, 10);
  buf.val = `${buf.val}${_p}`;
  if (d > 0) {
    _M0IPB13StringBuilderPB6Logger11write__char(buf, 46);
    const frac_str = _M0MPC15int645Int6418to__string_2einner(frac_part, 10);
    const pad = d - frac_str.length | 0;
    let _tmp$4 = 0;
    while (true) {
      const _ = _tmp$4;
      if (_ < pad) {
        _M0IPB13StringBuilderPB6Logger11write__char(buf, 48);
        _tmp$4 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    buf.val = `${buf.val}${frac_str}`;
  }
  return buf.val;
}
function _M0FP27whr77219evaltrace11format__pct(rate) {
  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP27whr77219evaltrace13format__fixed(rate * 100, 1));
  const _p = "%";
  _string_builder.val = `${_string_builder.val}${_p}`;
  return _string_builder.val;
}
function _M0FP27whr77219evaltrace9round__to(value, decimals) {
  if (!_M0FP27whr77219evaltrace18is__finite__double(value)) {
    return 0;
  }
  const d = decimals < 0 ? 0 : decimals > 4 ? 4 : decimals;
  let factor = 1;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < d) {
      factor = factor * 10;
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const negative = value < 0;
  const abs_val = negative ? -value : value;
  const clamped_abs = abs_val > 1e+012 ? 1e+012 : abs_val;
  const scaled = $i64_trunc_f64(clamped_abs * factor + 0.5);
  if (BigInt.asUintN(64, scaled) === BigInt.asUintN(64, 0n)) {
    return 0;
  }
  const rounded = $f64_convert_i64(BigInt.asIntN(64, scaled)) / factor;
  return negative ? -rounded : rounded;
}
function _M0FP27whr77219evaltrace23sample__ablation__jsonl() {
  const lines = new _M0TPB5ArrayGsE(["{\"task_id\":\"SWE-01_config_loader\",\"arm\":\"baseline_direct\",\"llm_calls\":1,\"elapsed_sec\":7.4,\"prompt_tokens\":1450,\"completion_tokens\":420,\"cost_usd\":0.0042,\"hidden_pass\":3,\"hidden_total\":5,\"details\":[{\"case\":\"nested_yaml\",\"pass\":false,\"out\":\"ENOENT: no such file or directory, open 'app.yaml'\"},{\"case\":\"env_override\",\"pass\":false,\"out\":\"ENOENT: no such file or directory, open 'app.yaml'\"},{\"case\":\"empty_config\",\"pass\":true,\"out\":\"ok\"},{\"case\":\"missing_file\",\"pass\":true,\"out\":\"handled missing file\"},{\"case\":\"defaults\",\"pass\":true,\"out\":\"ok\"}]}", "{\"task_id\":\"SWE-01_config_loader\",\"arm\":\"plan_act\",\"llm_calls\":2,\"elapsed_sec\":10.2,\"prompt_tokens\":2100,\"completion_tokens\":680,\"cost_usd\":0.0064,\"hidden_pass\":5,\"hidden_total\":5,\"details\":[{\"case\":\"nested_yaml\",\"pass\":true,\"out\":\"ok\"},{\"case\":\"env_override\",\"pass\":true,\"out\":\"ok\"},{\"case\":\"empty_config\",\"pass\":true,\"out\":\"ok\"},{\"case\":\"missing_file\",\"pass\":true,\"out\":\"handled missing file\"},{\"case\":\"defaults\",\"pass\":true,\"out\":\"ok\"}]}", "{\"task_id\":\"SWE-01_config_loader\",\"arm\":\"self_repair\",\"llm_calls\":5,\"elapsed_sec\":42.8,\"prompt_tokens\":5200,\"completion_tokens\":1850,\"cost_usd\":0.0168,\"self_rounds\":[[1,5],[2,6]],\"chosen_round\":2,\"hidden_pass\":2,\"hidden_total\":5,\"details\":[{\"case\":\"nested_yaml\",\"pass\":false,\"out\":\"cannot open file: fixture_config.yaml\"},{\"case\":\"env_override\",\"pass\":false,\"out\":\"cannot open file: fixture_config.yaml\"},{\"case\":\"empty_config\",\"pass\":true,\"out\":\"ok\"},{\"case\":\"missing_file\",\"pass\":false,\"out\":\"cannot open file: fixture_config.yaml\"},{\"case\":\"defaults\",\"pass\":true,\"out\":\"ok\"}]}", "{\"task_id\":\"SWE-02_csv_streaming\",\"arm\":\"baseline_direct\",\"llm_calls\":1,\"elapsed_sec\":6.8,\"prompt_tokens\":1320,\"completion_tokens\":390,\"cost_usd\":0.0038,\"hidden_pass\":3,\"hidden_total\":5,\"details\":[{\"case\":\"quoted_fields\",\"pass\":true,\"out\":\"ok\"},{\"case\":\"blank_rows\",\"pass\":false,\"out\":\"row count mismatch: expected 4 got 6\"},{\"case\":\"header_only\",\"pass\":true,\"out\":\"ok\"},{\"case\":\"crlf_endings\",\"pass\":false,\"out\":\"trailing CR retained in last column\"},{\"case\":\"missing_file\",\"pass\":true,\"out\":\"ok\"}]}", "{\"task_id\":\"SWE-02_csv_streaming\",\"arm\":\"plan_act\",\"llm_calls\":2,\"elapsed_sec\":9.5,\"prompt_tokens\":1980,\"completion_tokens\":610,\"cost_usd\":0.0059,\"hidden_pass\":3,\"hidden_total\":5,\"details\":[{\"case\":\"quoted_fields\",\"pass\":true,\"out\":\"ok\"},{\"case\":\"blank_rows\",\"pass\":false,\"out\":\"row count mismatch: expected 4 got 6\"},{\"case\":\"header_only\",\"pass\":true,\"out\":\"ok\"},{\"case\":\"crlf_endings\",\"pass\":false,\"out\":\"trailing CR retained in last column\"},{\"case\":\"missing_file\",\"pass\":true,\"out\":\"ok\"}]}", "{\"task_id\":\"SWE-02_csv_streaming\",\"arm\":\"self_repair\",\"llm_calls\":4,\"elapsed_sec\":36.1,\"prompt_tokens\":4400,\"completion_tokens\":1490,\"cost_usd\":0.0141,\"self_rounds\":[[1,5],[2,3]],\"chosen_round\":1,\"hidden_pass\":5,\"hidden_total\":5,\"details\":[{\"case\":\"quoted_fields\",\"pass\":true,\"out\":\"ok\"},{\"case\":\"blank_rows\",\"pass\":true,\"out\":\"ok\"},{\"case\":\"header_only\",\"pass\":true,\"out\":\"ok\"},{\"case\":\"crlf_endings\",\"pass\":true,\"out\":\"ok\"},{\"case\":\"missing_file\",\"pass\":true,\"out\":\"ok\"}]}", "{\"task_id\":\"SWE-03_url_router\",\"arm\":\"baseline_direct\",\"llm_calls\":1,\"elapsed_sec\":8.1,\"prompt_tokens\":1510,\"completion_tokens\":460,\"cost_usd\":0.0045,\"hidden_pass\":4,\"hidden_total\":5,\"details\":[{\"case\":\"static_route\",\"pass\":true,\"out\":\"ok\"},{\"case\":\"path_params\",\"pass\":true,\"out\":\"ok\"},{\"case\":\"trailing_slash\",\"pass\":false,\"out\":\"404 on /users/\"},{\"case\":\"wildcard\",\"pass\":true,\"out\":\"ok\"},{\"case\":\"method_not_allowed\",\"pass\":true,\"out\":\"ok\"}]}", "{\"task_id\":\"SWE-03_url_router\",\"arm\":\"plan_act\",\"llm_calls\":2,\"elapsed_sec\":11.0,\"prompt_tokens\":2240,\"completion_tokens\":720,\"cost_usd\":0.0068,\"hidden_pass\":4,\"hidden_total\":5,\"details\":[{\"case\":\"static_route\",\"pass\":true,\"out\":\"ok\"},{\"case\":\"path_params\",\"pass\":true,\"out\":\"ok\"},{\"case\":\"trailing_slash\",\"pass\":false,\"out\":\"404 on /users/\"},{\"case\":\"wildcard\",\"pass\":true,\"out\":\"ok\"},{\"case\":\"method_not_allowed\",\"pass\":true,\"out\":\"ok\"}]}", "{\"task_id\":\"SWE-03_url_router\",\"arm\":\"self_repair\",\"llm_calls\":4,\"elapsed_sec\":31.4,\"prompt_tokens\":4150,\"completion_tokens\":1380,\"cost_usd\":0.0132,\"self_rounds\":[[1,4],[2,5]],\"chosen_round\":2,\"hidden_pass\":5,\"hidden_total\":5,\"details\":[{\"case\":\"static_route\",\"pass\":true,\"out\":\"ok\"},{\"case\":\"path_params\",\"pass\":true,\"out\":\"ok\"},{\"case\":\"trailing_slash\",\"pass\":true,\"out\":\"ok\"},{\"case\":\"wildcard\",\"pass\":true,\"out\":\"ok\"},{\"case\":\"method_not_allowed\",\"pass\":true,\"out\":\"ok\"}]}", "{\"task_id\":\"SWE-04_auth_middleware\",\"arm\":\"baseline_direct\",\"llm_calls\":1,\"elapsed_sec\":9.2,\"prompt_tokens\":1680,\"completion_tokens\":510,\"cost_usd\":0.0050,\"hidden_pass\":2,\"hidden_total\":5,\"details\":[{\"case\":\"valid_jwt\",\"pass\":true,\"out\":\"ok\"},{\"case\":\"expired_jwt\",\"pass\":false,\"out\":\"accepted expired token\"},{\"case\":\"missing_header\",\"pass\":true,\"out\":\"ok\"},{\"case\":\"jwks_refresh\",\"pass\":false,\"out\":\"\",\"error\":\"Execution timed out after 20s\"},{\"case\":\"malformed_token\",\"pass\":false,\"out\":\"\",\"error\":\"SyntaxError: unexpected token in JSON\"}]}", "{\"task_id\":\"SWE-04_auth_middleware\",\"arm\":\"plan_act\",\"llm_calls\":2,\"elapsed_sec\":12.4,\"prompt_tokens\":2390,\"completion_tokens\":790,\"cost_usd\":0.0074,\"hidden_pass\":3,\"hidden_total\":5,\"details\":[{\"case\":\"valid_jwt\",\"pass\":true,\"out\":\"ok\"},{\"case\":\"expired_jwt\",\"pass\":false,\"out\":\"accepted expired token\"},{\"case\":\"missing_header\",\"pass\":true,\"out\":\"ok\"},{\"case\":\"jwks_refresh\",\"pass\":true,\"out\":\"ok\"},{\"case\":\"malformed_token\",\"pass\":false,\"out\":\"returned 200 instead of 401\"}]}", "{\"task_id\":\"SWE-04_auth_middleware\",\"arm\":\"self_repair\",\"llm_calls\":5,\"elapsed_sec\":48.0,\"prompt_tokens\":5600,\"completion_tokens\":1920,\"cost_usd\":0.0179,\"self_rounds\":[[1,3],[2,5]],\"chosen_round\":2,\"hidden_pass\":5,\"hidden_total\":5,\"details\":[{\"case\":\"valid_jwt\",\"pass\":true,\"out\":\"ok\"},{\"case\":\"expired_jwt\",\"pass\":true,\"out\":\"ok\"},{\"case\":\"missing_header\",\"pass\":true,\"out\":\"ok\"},{\"case\":\"jwks_refresh\",\"pass\":true,\"out\":\"ok\"},{\"case\":\"malformed_token\",\"pass\":true,\"out\":\"ok\"}]}"], 12);
  return _M0MPC15array5Array4joinGsE(lines, _M0FP27whr77219evaltrace23sample__ablation__jsonlN6recordS3120);
}
function _M0FP27whr77219evaltrace12ascii__lower(s) {
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _bind = s.length;
  let _tmp = 0;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$2 = s.charCodeAt(_string_index);
        if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind) {
          const _bind$3 = s.charCodeAt(_string_index + 1 | 0);
          if (_bind$3 >= 56320 && _bind$3 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$2;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$2;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      const code = _decoded_char;
      if (code >= 65 && code <= 90) {
        _M0IPB13StringBuilderPB6Logger11write__char(buf, code + 32 | 0);
      } else {
        _M0IPB13StringBuilderPB6Logger11write__char(buf, _decoded_char);
      }
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  return buf.val;
}
function _M0FP27whr77219evaltrace11match__text(haystack, pattern, op, case_insensitive) {
  if (pattern.length === 0) {
    return false;
  }
  const h = case_insensitive ? _M0FP27whr77219evaltrace12ascii__lower(haystack) : haystack;
  const p = case_insensitive ? _M0FP27whr77219evaltrace12ascii__lower(pattern) : pattern;
  switch (op) {
    case 0: {
      return _M0MPC16string6String8contains(h, new _M0TPC16string10StringView(p, 0, p.length));
    }
    case 1: {
      return _M0MPC16string6String11has__prefix(h, new _M0TPC16string10StringView(p, 0, p.length));
    }
    case 2: {
      return _M0MPC16string6String11has__suffix(h, new _M0TPC16string10StringView(p, 0, p.length));
    }
    default: {
      return h === p;
    }
  }
}
function _M0FP27whr77219evaltrace19rule__matches__case(rule, case_id, output, error_text) {
  const _bind = rule.exclude_case_id;
  if (_bind === undefined) {
  } else {
    const _Some = _bind;
    const _excluded = _Some;
    if (_excluded === case_id) {
      return false;
    }
  }
  const _bind$2 = rule.field;
  switch (_bind$2) {
    case 0: {
      return _M0FP27whr77219evaltrace11match__text(output, rule.pattern, rule.op, rule.case_insensitive);
    }
    case 1: {
      return _M0FP27whr77219evaltrace11match__text(error_text, rule.pattern, rule.op, rule.case_insensitive);
    }
    case 2: {
      return _M0FP27whr77219evaltrace11match__text(case_id, rule.pattern, rule.op, rule.case_insensitive);
    }
    default: {
      return _M0FP27whr77219evaltrace11match__text(output, rule.pattern, rule.op, rule.case_insensitive) || _M0FP27whr77219evaltrace11match__text(error_text, rule.pattern, rule.op, rule.case_insensitive);
    }
  }
}
function _M0MP27whr77219evaltrace15AttributionRule11new_2einner(name, category, field, op, pattern, case_insensitive, priority, exclude_case_id) {
  return new _M0TP27whr77219evaltrace15AttributionRule(name, category, field, op, pattern, case_insensitive, priority, exclude_case_id);
}
function _M0MP27whr77219evaltrace15AttributionRule3new(name, category, field, op, pattern, case_insensitive$46$opt, priority$46$opt, exclude_case_id$46$opt) {
  const case_insensitive = case_insensitive$46$opt === -1 ? true : case_insensitive$46$opt;
  let priority;
  if (priority$46$opt === undefined) {
    priority = 100;
  } else {
    const _Some = priority$46$opt;
    priority = _Some;
  }
  let exclude_case_id;
  if (exclude_case_id$46$opt.$tag === 1) {
    const _Some = exclude_case_id$46$opt;
    exclude_case_id = _Some._0;
  } else {
    exclude_case_id = undefined;
  }
  return _M0MP27whr77219evaltrace15AttributionRule11new_2einner(name, category, field, op, pattern, case_insensitive, priority, exclude_case_id);
}
function _M0MP27whr77219evaltrace7RuleSet5empty() {
  return new _M0TP27whr77219evaltrace7RuleSet(new _M0TPB5ArrayGRP27whr77219evaltrace15AttributionRuleE([], 0), new _M0TPB5ArrayGsE([], 0), new _M0TPB5ArrayGsE([], 0), false);
}
function _M0MP27whr77219evaltrace7RuleSet7default() {
  const rules = new _M0TPB5ArrayGRP27whr77219evaltrace15AttributionRuleE([_M0MP27whr77219evaltrace15AttributionRule3new("checker_error", 5, 1, 0, "checker error", -1, _M0MP27whr77219evaltrace7RuleSet7defaultN6constrS3169, _M0DTPC16option6OptionGOsE4None__), _M0MP27whr77219evaltrace15AttributionRule3new("harness_error", 5, 1, 0, "harness error", -1, _M0MP27whr77219evaltrace7RuleSet7defaultN6constrS3170, _M0DTPC16option6OptionGOsE4None__), _M0MP27whr77219evaltrace15AttributionRule3new("verifier_error", 5, 1, 0, "verifier error", -1, _M0MP27whr77219evaltrace7RuleSet7defaultN6constrS3171, _M0DTPC16option6OptionGOsE4None__), _M0MP27whr77219evaltrace15AttributionRule3new("oracle_error", 5, 1, 0, "oracle error", -1, _M0MP27whr77219evaltrace7RuleSet7defaultN6constrS3172, _M0DTPC16option6OptionGOsE4None__), _M0MP27whr77219evaltrace15AttributionRule3new("grader_error", 5, 1, 0, "grader error", -1, _M0MP27whr77219evaltrace7RuleSet7defaultN6constrS3173, _M0DTPC16option6OptionGOsE4None__), _M0MP27whr77219evaltrace15AttributionRule3new("timeout", 4, 1, 0, "timeout", -1, _M0MP27whr77219evaltrace7RuleSet7defaultN6constrS3174, _M0DTPC16option6OptionGOsE4None__), _M0MP27whr77219evaltrace15AttributionRule3new("timed_out", 4, 1, 0, "timed out", -1, _M0MP27whr77219evaltrace7RuleSet7defaultN6constrS3175, _M0DTPC16option6OptionGOsE4None__), _M0MP27whr77219evaltrace15AttributionRule3new("deadline_exceeded", 4, 1, 0, "deadline exceeded", -1, _M0MP27whr77219evaltrace7RuleSet7defaultN6constrS3176, _M0DTPC16option6OptionGOsE4None__), _M0MP27whr77219evaltrace15AttributionRule3new("rate_limit", 4, 1, 0, "rate limit", -1, _M0MP27whr77219evaltrace7RuleSet7defaultN6constrS3177, _M0DTPC16option6OptionGOsE4None__), _M0MP27whr77219evaltrace15AttributionRule3new("http_429", 4, 3, 0, "http 429", -1, _M0MP27whr77219evaltrace7RuleSet7defaultN6constrS3178, _M0DTPC16option6OptionGOsE4None__), _M0MP27whr77219evaltrace15AttributionRule3new("too_many_requests", 4, 1, 0, "too many requests", -1, _M0MP27whr77219evaltrace7RuleSet7defaultN6constrS3179, _M0DTPC16option6OptionGOsE4None__), _M0MP27whr77219evaltrace15AttributionRule3new("context_length_exceeded", 4, 1, 0, "context length", -1, _M0MP27whr77219evaltrace7RuleSet7defaultN6constrS3180, _M0DTPC16option6OptionGOsE4None__), _M0MP27whr77219evaltrace15AttributionRule3new("sandbox_blocked", 4, 3, 0, "sandbox", -1, _M0MP27whr77219evaltrace7RuleSet7defaultN6constrS3181, _M0DTPC16option6OptionGOsE4None__), _M0MP27whr77219evaltrace15AttributionRule3new("permission_denied", 4, 1, 0, "permission denied", -1, _M0MP27whr77219evaltrace7RuleSet7defaultN6constrS3182, _M0DTPC16option6OptionGOsE4None__), _M0MP27whr77219evaltrace15AttributionRule3new("tool_schema_error", 4, 1, 0, "tool call", -1, _M0MP27whr77219evaltrace7RuleSet7defaultN6constrS3183, _M0DTPC16option6OptionGOsE4None__), _M0MP27whr77219evaltrace15AttributionRule3new("max_steps_exceeded", 4, 1, 0, "max steps", -1, _M0MP27whr77219evaltrace7RuleSet7defaultN6constrS3184, _M0DTPC16option6OptionGOsE4None__), _M0MP27whr77219evaltrace15AttributionRule3new("max_iterations_exceeded", 4, 1, 0, "max iterations", -1, _M0MP27whr77219evaltrace7RuleSet7defaultN6constrS3185, _M0DTPC16option6OptionGOsE4None__), _M0MP27whr77219evaltrace15AttributionRule3new("syntax_error", 3, 1, 0, "syntax", -1, _M0MP27whr77219evaltrace7RuleSet7defaultN6constrS3186, _M0DTPC16option6OptionGOsE4None__), _M0MP27whr77219evaltrace15AttributionRule3new("traceback", 3, 3, 0, "traceback (most recent call last)", -1, _M0MP27whr77219evaltrace7RuleSet7defaultN6constrS3187, _M0DTPC16option6OptionGOsE4None__), _M0MP27whr77219evaltrace15AttributionRule3new("type_error", 3, 1, 0, "typeerror", -1, _M0MP27whr77219evaltrace7RuleSet7defaultN6constrS3188, _M0DTPC16option6OptionGOsE4None__), _M0MP27whr77219evaltrace15AttributionRule3new("key_error", 3, 1, 0, "keyerror", -1, _M0MP27whr77219evaltrace7RuleSet7defaultN6constrS3189, _M0DTPC16option6OptionGOsE4None__), _M0MP27whr77219evaltrace15AttributionRule3new("attribute_error", 3, 1, 0, "attributeerror", -1, _M0MP27whr77219evaltrace7RuleSet7defaultN6constrS3190, _M0DTPC16option6OptionGOsE4None__), _M0MP27whr77219evaltrace15AttributionRule3new("index_error", 3, 1, 0, "indexerror", -1, _M0MP27whr77219evaltrace7RuleSet7defaultN6constrS3191, _M0DTPC16option6OptionGOsE4None__), _M0MP27whr77219evaltrace15AttributionRule3new("import_error", 3, 1, 0, "importerror", -1, _M0MP27whr77219evaltrace7RuleSet7defaultN6constrS3192, _M0DTPC16option6OptionGOsE4None__), _M0MP27whr77219evaltrace15AttributionRule3new("module_not_found", 3, 1, 0, "modulenotfounderror", -1, _M0MP27whr77219evaltrace7RuleSet7defaultN6constrS3193, _M0DTPC16option6OptionGOsE4None__), _M0MP27whr77219evaltrace15AttributionRule3new("compile_error", 3, 1, 0, "compile error", -1, _M0MP27whr77219evaltrace7RuleSet7defaultN6constrS3194, _M0DTPC16option6OptionGOsE4None__), _M0MP27whr77219evaltrace15AttributionRule3new("runtime_panic", 3, 1, 0, "panic:", -1, _M0MP27whr77219evaltrace7RuleSet7defaultN6constrS3195, _M0DTPC16option6OptionGOsE4None__), _M0MP27whr77219evaltrace15AttributionRule3new("out_of_memory", 3, 1, 0, "out of memory", -1, _M0MP27whr77219evaltrace7RuleSet7defaultN6constrS3196, _M0DTPC16option6OptionGOsE4None__), _M0MP27whr77219evaltrace15AttributionRule11new_2einner("en_enoent", 0, 3, 0, "enoent", true, 50, _M0MP27whr77219evaltrace7RuleSet7defaultN6constrS3197), _M0MP27whr77219evaltrace15AttributionRule11new_2einner("en_no_such_file", 0, 3, 0, "no such file or directory", true, 51, _M0MP27whr77219evaltrace7RuleSet7defaultN6constrS3198), _M0MP27whr77219evaltrace15AttributionRule11new_2einner("en_file_not_found", 0, 3, 0, "file not found", true, 52, _M0MP27whr77219evaltrace7RuleSet7defaultN6constrS3199), _M0MP27whr77219evaltrace15AttributionRule11new_2einner("en_file_not_found_error", 0, 3, 0, "filenotfounderror", true, 53, _M0MP27whr77219evaltrace7RuleSet7defaultN6constrS3200), _M0MP27whr77219evaltrace15AttributionRule11new_2einner("en_path_does_not_exist", 0, 0, 0, "path does not exist", true, 54, _M0MP27whr77219evaltrace7RuleSet7defaultN6constrS3201), _M0MP27whr77219evaltrace15AttributionRule3new("en_missing_required_arg", 0, 3, 0, "missing required argument", -1, _M0MP27whr77219evaltrace7RuleSet7defaultN6constrS3202, _M0DTPC16option6OptionGOsE4None__), _M0MP27whr77219evaltrace15AttributionRule3new("en_unrecognized_args", 0, 3, 0, "unrecognized arguments", -1, _M0MP27whr77219evaltrace7RuleSet7defaultN6constrS3203, _M0DTPC16option6OptionGOsE4None__), _M0MP27whr77219evaltrace15AttributionRule11new_2einner("en_cannot_open_file", 0, 0, 0, "cannot open file", true, 57, _M0MP27whr77219evaltrace7RuleSet7defaultN6constrS3204), _M0MP27whr77219evaltrace15AttributionRule11new_2einner("zh_file_not_exist", 0, 0, 0, "文件不存在", true, 58, _M0MP27whr77219evaltrace7RuleSet7defaultN6constrS3205), _M0MP27whr77219evaltrace15AttributionRule11new_2einner("zh_cannot_find_file", 0, 0, 0, "找不到指定文件", true, 59, _M0MP27whr77219evaltrace7RuleSet7defaultN6constrS3206), _M0MP27whr77219evaltrace15AttributionRule3new("zh_missing_arg", 0, 0, 0, "缺少必需参数", -1, _M0MP27whr77219evaltrace7RuleSet7defaultN6constrS3207, _M0DTPC16option6OptionGOsE4None__)], 39);
  const fixture_hints = new _M0TPB5ArrayGsE(["sample_", "demo_", "fixture_", "mock_", "dummy_", "stub_", "synthetic_", "self_test_"], 8);
  const path_failure_hints = new _M0TPB5ArrayGsE(["enoent", "no such file or directory", "file not found", "filenotfounderror", "path does not exist", "missing required argument", "cannot open file", "文件不存在", "找不到指定文件"], 9);
  return new _M0TP27whr77219evaltrace7RuleSet(rules, fixture_hints, path_failure_hints, true);
}
function _M0MP27whr77219evaltrace7RuleSet10with__rule(self, rule) {
  const next = _M0MPC15array5Array4copyGRP27whr77219evaltrace15AttributionRuleE(self.rules);
  _M0MPC15array5Array4pushGRP27whr77219evaltrace9TaskDeltaE(next, rule);
  return new _M0TP27whr77219evaltrace7RuleSet(next, self.fixture_hints, self.path_failure_hints, self.detect_peer_overfit);
}
function _M0MP27whr77219evaltrace7RuleSet19with__fixture__hint(self, hint) {
  const next = _M0MPC15array5Array4copyGRP27whr77219evaltrace15AttributionRuleE(self.fixture_hints);
  _M0MPC15array5Array4pushGRP27whr77219evaltrace9TaskDeltaE(next, hint);
  return new _M0TP27whr77219evaltrace7RuleSet(self.rules, next, self.path_failure_hints, self.detect_peer_overfit);
}
function _M0MP27whr77219evaltrace7RuleSet25with__path__failure__hint(self, hint) {
  const next = _M0MPC15array5Array4copyGRP27whr77219evaltrace15AttributionRuleE(self.path_failure_hints);
  _M0MPC15array5Array4pushGRP27whr77219evaltrace9TaskDeltaE(next, hint);
  return new _M0TP27whr77219evaltrace7RuleSet(self.rules, self.fixture_hints, next, self.detect_peer_overfit);
}
function _M0MP27whr77219evaltrace7RuleSet19with__peer__overfit(self, enabled) {
  return new _M0TP27whr77219evaltrace7RuleSet(self.rules, self.fixture_hints, self.path_failure_hints, enabled);
}
function _M0FP27whr77219evaltrace12has__any__ci(text, hints) {
  const low = _M0FP27whr77219evaltrace12ascii__lower(text);
  const _bind = hints.len;
  const _bind$2 = hints.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const h = _bind$2[_];
      let _tmp$2;
      if (h.length > 0) {
        const _bind$3 = _M0FP27whr77219evaltrace12ascii__lower(h);
        _tmp$2 = _M0MPC16string6String8contains(low, new _M0TPC16string10StringView(_bind$3, 0, _bind$3.length));
      } else {
        _tmp$2 = false;
      }
      if (_tmp$2) {
        return h;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return undefined;
}
function _M0FP27whr77219evaltrace11sort__rules(rules) {
  const sorted = _M0MPC15array5Array4copyGRP27whr77219evaltrace15AttributionRuleE(rules);
  _M0MPC15array5Array8sort__byGRP27whr77219evaltrace15AttributionRuleE(sorted, (a, b) => $compare_int(a.priority, b.priority));
  return sorted;
}
function _M0FP27whr77219evaltrace39explain__classification__sorted_2einner(sorted, rules, record, outcome, peer_baseline_pass) {
  const _bind = outcome.error;
  let err_text;
  if (_bind === undefined) {
    const _bind$2 = record.error;
    if (_bind$2 === undefined) {
      err_text = "";
    } else {
      const _Some = _bind$2;
      err_text = _Some;
    }
  } else {
    const _Some = _bind;
    err_text = _Some;
  }
  const _bind$2 = sorted.len;
  const _bind$3 = sorted.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const rule = _bind$3[_];
      if (rule.priority >= 40) {
        break;
      }
      if (_M0FP27whr77219evaltrace19rule__matches__case(rule, outcome.case_id, outcome.output, err_text)) {
        return { _0: rule.category, _1: rule.name };
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (err_text.length === 0) {
    let is_iterative_or_dropped;
    if (record.self_rounds.len > 0) {
      is_iterative_or_dropped = true;
    } else {
      let _tmp$2;
      if (peer_baseline_pass === undefined) {
        _tmp$2 = false;
      } else {
        const _Some = peer_baseline_pass;
        const _bp = _Some;
        _tmp$2 = record.passed_cases < _bp;
      }
      is_iterative_or_dropped = _tmp$2;
    }
    if (is_iterative_or_dropped) {
      const _bind$4 = _M0FP27whr77219evaltrace12has__any__ci(outcome.output, rules.fixture_hints);
      if (_bind$4 === undefined) {
      } else {
        const _Some = _bind$4;
        const _hint = _Some;
        const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p = "fixture_hint:";
        _string_builder.val = `${_string_builder.val}${_p}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, _hint);
        return { _0: 1, _1: _string_builder.val };
      }
      if (rules.detect_peer_overfit) {
        if (peer_baseline_pass === undefined) {
        } else {
          const _Some = peer_baseline_pass;
          const _bp = _Some;
          if (record.passed_cases < _bp) {
            const _bind$5 = _M0FP27whr77219evaltrace12has__any__ci(outcome.output, rules.path_failure_hints);
            if (_bind$5 === undefined) {
            } else {
              return _M0FP27whr77219evaltrace39explain__classification__sorted_2einnerN5tupleS3235;
            }
          }
        }
      }
    }
  }
  const _bind$4 = sorted.len;
  const _bind$5 = sorted.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$4) {
      const rule = _bind$5[_];
      _L: {
        if (rule.priority < 40) {
          break _L;
        }
        if (_M0FP27whr77219evaltrace19rule__matches__case(rule, outcome.case_id, outcome.output, err_text)) {
          return { _0: rule.category, _1: rule.name };
        }
        break _L;
      }
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (err_text.length > 0) {
    return _M0FP27whr77219evaltrace39explain__classification__sorted_2einnerN5tupleS3236;
  }
  return _M0FP27whr77219evaltrace39explain__classification__sorted_2einnerN5tupleS3237;
}
function _M0FP27whr77219evaltrace12escape__html(s) {
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _bind = s.length;
  let _tmp = 0;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$2 = s.charCodeAt(_string_index);
        if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind) {
          const _bind$3 = s.charCodeAt(_string_index + 1 | 0);
          if (_bind$3 >= 56320 && _bind$3 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$2;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$2;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      const code = _decoded_char;
      if (code === 38) {
        const _p = "&amp;";
        buf.val = `${buf.val}${_p}`;
      } else {
        if (code === 60) {
          const _p = "&lt;";
          buf.val = `${buf.val}${_p}`;
        } else {
          if (code === 62) {
            const _p = "&gt;";
            buf.val = `${buf.val}${_p}`;
          } else {
            if (code === 34) {
              const _p = "&quot;";
              buf.val = `${buf.val}${_p}`;
            } else {
              if (code === 39) {
                const _p = "&#39;";
                buf.val = `${buf.val}${_p}`;
              } else {
                if (code < 32 && (code !== 9 && (code !== 10 && code !== 13)) || (code === 127 || (code === 8232 || (code === 8233 || (code === 65534 || code === 65535))))) {
                } else {
                  _M0IPB13StringBuilderPB6Logger11write__char(buf, _decoded_char);
                }
              }
            }
          }
        }
      }
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  return buf.val;
}
function _M0FP27whr77219evaltrace11clamp__rate(v) {
  return !_M0FP27whr77219evaltrace18is__finite__double(v) || v < 0 ? 0 : v > 1 ? 1 : v;
}
function _M0FP27whr77219evaltrace15truncate__label(s, max_cols) {
  const budget = max_cols < 4 ? 4 : max_cols;
  const clean = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  let total_cols = 0;
  const _bind = s.length;
  let _tmp = 0;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$2 = s.charCodeAt(_string_index);
        if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind) {
          const _bind$3 = s.charCodeAt(_string_index + 1 | 0);
          if (_bind$3 >= 56320 && _bind$3 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$2;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$2;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      const norm = _decoded_char === 10 || (_decoded_char === 13 || _decoded_char === 9) ? 32 : _decoded_char;
      _M0IPB13StringBuilderPB6Logger11write__char(clean, norm);
      const _tmp$2 = total_cols;
      const _p = norm;
      total_cols = _tmp$2 + (_p >= 4352 ? 2 : 1) | 0;
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  const normalized = clean.val;
  if (total_cols <= budget) {
    return normalized;
  }
  const keep_cols = budget - 3 | 0;
  const out = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  let used = 0;
  const _bind$2 = normalized.length;
  let _tmp$2 = 0;
  while (true) {
    const _string_index = _tmp$2;
    if (_string_index < _bind$2) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$3 = normalized.charCodeAt(_string_index);
        if (_bind$3 >= 55296 && _bind$3 <= 56319 && (_string_index + 1 | 0) < _bind$2) {
          const _bind$4 = normalized.charCodeAt(_string_index + 1 | 0);
          if (_bind$4 >= 56320 && _bind$4 <= 57343) {
            const _tmp$3 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$3 - 55296 | 0, 1024) | 0) + _bind$4 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$3;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$3 = _string_index + 1 | 0;
            const _p = _bind$3;
            _decoded_next_string_index = _tmp$3;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$3 = _string_index + 1 | 0;
          const _p = _bind$3;
          _decoded_next_string_index = _tmp$3;
          _decoded_char = _p;
          break _L;
        }
      }
      const _p = _decoded_char;
      const w = _p >= 4352 ? 2 : 1;
      if ((used + w | 0) > keep_cols) {
        break;
      }
      _M0IPB13StringBuilderPB6Logger11write__char(out, _decoded_char);
      used = used + w | 0;
      _tmp$2 = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  const _p = "...";
  out.val = `${out.val}${_p}`;
  return out.val;
}
function _M0FP27whr77219evaltrace20slice__rule__pattern(s, max_chars) {
  const trimmed = _M0MPC16string10StringView9to__owned(_M0MPC16string6String4trim(s, undefined));
  let base;
  if (_M0MPC16string6String11has__suffix(trimmed, _M0FP27whr77219evaltrace20slice__rule__patternN6recordS3310) && trimmed.length > 3) {
    const _bind = trimmed.length - 3 | 0;
    const _bind$2 = trimmed.length;
    const _bind$3 = _M0MPC16string6String26unsafe__clamp__end__offset(trimmed, 0, 0, _bind$2, _bind);
    base = _M0MPC16string10StringView9to__owned(new _M0TPC16string10StringView(trimmed, 0, _bind$3));
  } else {
    base = trimmed;
  }
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  let count = 0;
  const _bind = base.length;
  let _tmp = 0;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$2 = base.charCodeAt(_string_index);
        if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind) {
          const _bind$3 = base.charCodeAt(_string_index + 1 | 0);
          if (_bind$3 >= 56320 && _bind$3 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$2;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$2;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      if (count >= max_chars) {
        break;
      }
      if (_decoded_char === 10 || (_decoded_char === 13 || _decoded_char === 9)) {
        _M0IPB13StringBuilderPB6Logger11write__char(buf, 32);
      } else {
        _M0IPB13StringBuilderPB6Logger11write__char(buf, _decoded_char);
      }
      count = count + 1 | 0;
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  return _M0MPC16string10StringView9to__owned(_M0MPC16string6String4trim(buf.val, undefined));
}
function _M0FP27whr77219evaltrace15category__color(cat) {
  switch (cat) {
    case 0: {
      return "#2563eb";
    }
    case 1: {
      return "#b45309";
    }
    case 2: {
      return "#7c3aed";
    }
    case 3: {
      return "#dc2626";
    }
    case 4: {
      return "#0e7490";
    }
    default: {
      return "#475569";
    }
  }
}
function _M0FP27whr77219evaltrace21category__short__name(cat) {
  switch (cat) {
    case 0: {
      return "E1 Path/Input";
    }
    case 1: {
      return "E2 Overfit";
    }
    case 2: {
      return "E3 Logic";
    }
    case 3: {
      return "E4 Runtime";
    }
    case 4: {
      return "E5 Tool/Timeout";
    }
    default: {
      return "E6 Harness";
    }
  }
}
function _M0FP27whr77219evaltrace22sample__to__copy__json(s) {
  const _bind = [];
  const m = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind, 0, 0), undefined);
  const _p = s.line + 0;
  const _p$2 = undefined;
  _M0MPB3Map3setGsRPC14json4JsonE(m, "line", new _M0DTPC14json4Json6Number(_p, _p$2));
  const _p$3 = s.arm;
  _M0MPB3Map3setGsRPC14json4JsonE(m, "arm", new _M0DTPC14json4Json6String(_p$3));
  const _p$4 = s.task_id;
  _M0MPB3Map3setGsRPC14json4JsonE(m, "task_id", new _M0DTPC14json4Json6String(_p$4));
  const _p$5 = s.case_id;
  _M0MPB3Map3setGsRPC14json4JsonE(m, "case_id", new _M0DTPC14json4Json6String(_p$5));
  const _p$6 = _M0MP27whr77219evaltrace15FailureCategory4code(s.category);
  _M0MPB3Map3setGsRPC14json4JsonE(m, "category", new _M0DTPC14json4Json6String(_p$6));
  const _p$7 = s.matched_rule;
  _M0MPB3Map3setGsRPC14json4JsonE(m, "matched_rule", new _M0DTPC14json4Json6String(_p$7));
  const _p$8 = s.excerpt;
  _M0MPB3Map3setGsRPC14json4JsonE(m, "excerpt", new _M0DTPC14json4Json6String(_p$8));
  return _M0MPC14json4Json17stringify_2einner(new _M0DTPC14json4Json6Object(m), false, 0, undefined);
}
function _M0FP27whr77219evaltrace31sample__to__rule__snippet__json(s) {
  const excerpt_pat = _M0FP27whr77219evaltrace20slice__rule__pattern(s.excerpt, 48);
  let field;
  let pattern;
  _L: {
    if (excerpt_pat.length > 0) {
      field = "any";
      pattern = excerpt_pat;
      break _L;
    } else {
      const _bind = _M0MPC16string6String4trim(s.case_id, undefined);
      if ((_bind.end - _bind.start | 0) > 0) {
        field = "case_id";
        pattern = _M0MPC16string10StringView9to__owned(_M0MPC16string6String4trim(s.case_id, undefined));
        break _L;
      } else {
        field = "any";
        pattern = s.matched_rule;
        break _L;
      }
    }
  }
  const _bind = [];
  const m = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind, 0, 0), undefined);
  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "custom_";
  _string_builder.val = `${_string_builder.val}${_p}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder, s.case_id);
  const _p$2 = _string_builder.val;
  _M0MPB3Map3setGsRPC14json4JsonE(m, "name", new _M0DTPC14json4Json6String(_p$2));
  const _p$3 = _M0MP27whr77219evaltrace15FailureCategory4code(s.category);
  _M0MPB3Map3setGsRPC14json4JsonE(m, "category", new _M0DTPC14json4Json6String(_p$3));
  _M0MPB3Map3setGsRPC14json4JsonE(m, "field", new _M0DTPC14json4Json6String(field));
  const _p$4 = "contains";
  _M0MPB3Map3setGsRPC14json4JsonE(m, "op", new _M0DTPC14json4Json6String(_p$4));
  _M0MPB3Map3setGsRPC14json4JsonE(m, "pattern", new _M0DTPC14json4Json6String(pattern));
  const _p$5 = undefined;
  _M0MPB3Map3setGsRPC14json4JsonE(m, "priority", new _M0DTPC14json4Json6Number(18, _p$5));
  return _M0MPC14json4Json17stringify_2einner(new _M0DTPC14json4Json6Object(m), false, 2, undefined);
}
function _M0FP27whr77219evaltrace24render__svg__pass__rates(arms) {
  if (arms.len === 0) {
    return "<div class=\"empty-state\">No arm records available to chart.</div>\n";
  }
  const height = 26 + (arms.len + 0) * 44 + 30;
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "<svg class=\"chart-svg\" viewBox=\"0 0 ";
  _string_builder.val = `${_string_builder.val}${_p}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP27whr77219evaltrace13format__fixed(840, 2));
  const _p$2 = " ";
  _string_builder.val = `${_string_builder.val}${_p$2}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP27whr77219evaltrace13format__fixed(height, 2));
  const _p$3 = "\" role=\"img\" aria-label=\"Per-arm pass rate with 95 percent Wilson confidence intervals\">\n";
  _string_builder.val = `${_string_builder.val}${_p$3}`;
  const _p$4 = _string_builder.val;
  buf.val = `${buf.val}${_p$4}`;
  let ticks_buf = [0, 25, 50, 75, 100];
  let ticks_len = 5;
  const axis_bottom = height - 30;
  const _bind = ticks_len;
  const _bind$2 = ticks_buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const t = _bind$2[_];
      const gx = 190 + 394 * (t + 0) / 100;
      const gx_s = _M0FP27whr77219evaltrace13format__fixed(gx, 2);
      const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$5 = "  <line class=\"grid-line\" x1=\"";
      _string_builder$2.val = `${_string_builder$2.val}${_p$5}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, gx_s);
      const _p$6 = "\" y1=\"";
      _string_builder$2.val = `${_string_builder$2.val}${_p$6}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _M0FP27whr77219evaltrace13format__fixed(20, 2));
      const _p$7 = "\" x2=\"";
      _string_builder$2.val = `${_string_builder$2.val}${_p$7}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, gx_s);
      const _p$8 = "\" y2=\"";
      _string_builder$2.val = `${_string_builder$2.val}${_p$8}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _M0FP27whr77219evaltrace13format__fixed(axis_bottom, 2));
      const _p$9 = "\"/>\n";
      _string_builder$2.val = `${_string_builder$2.val}${_p$9}`;
      const _p$10 = _string_builder$2.val;
      buf.val = `${buf.val}${_p$10}`;
      const _string_builder$3 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$11 = "  <text class=\"axis-label\" x=\"";
      _string_builder$3.val = `${_string_builder$3.val}${_p$11}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, gx_s);
      const _p$12 = "\" y=\"";
      _string_builder$3.val = `${_string_builder$3.val}${_p$12}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _M0FP27whr77219evaltrace13format__fixed(axis_bottom + 16, 2));
      const _p$13 = "\" text-anchor=\"middle\">";
      _string_builder$3.val = `${_string_builder$3.val}${_p$13}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder$3, t);
      const _p$14 = "%</text>\n";
      _string_builder$3.val = `${_string_builder$3.val}${_p$14}`;
      const _p$15 = _string_builder$3.val;
      buf.val = `${buf.val}${_p$15}`;
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$3 = arms.len;
  const _bind$4 = arms.buf;
  let _tmp$2 = 0;
  while (true) {
    const idx = _tmp$2;
    if (idx < _bind$3) {
      const arm = _bind$4[idx];
      const cy = 26 + (idx + 0) * 44 + 22;
      const bar_y = cy - 9;
      const rate = _M0FP27whr77219evaltrace11clamp__rate(arm.pass_rate);
      const ci_lo = _M0FP27whr77219evaltrace11clamp__rate(arm.pass_rate_ci95.lower);
      const raw_hi = _M0FP27whr77219evaltrace11clamp__rate(arm.pass_rate_ci95.upper);
      const ci_hi = raw_hi < ci_lo ? ci_lo : raw_hi;
      const bar_w = 394 * rate;
      const x_lo = 190 + 394 * ci_lo;
      const x_hi = 190 + 394 * ci_hi;
      const x_pt = 190 + bar_w;
      const label = _M0FP27whr77219evaltrace12escape__html(_M0FP27whr77219evaltrace15truncate__label(arm.arm, 22));
      const full_arm = _M0FP27whr77219evaltrace12escape__html(arm.arm);
      const bar_fill = rate >= 0.8 ? "#16a34a" : rate >= 0.5 ? "#2563eb" : "#dc2626";
      const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$5 = "  <text class=\"row-label\" x=\"";
      _string_builder$2.val = `${_string_builder$2.val}${_p$5}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _M0FP27whr77219evaltrace13format__fixed(178, 2));
      const _p$6 = "\" y=\"";
      _string_builder$2.val = `${_string_builder$2.val}${_p$6}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _M0FP27whr77219evaltrace13format__fixed(cy + 4, 2));
      const _p$7 = "\" text-anchor=\"end\">";
      _string_builder$2.val = `${_string_builder$2.val}${_p$7}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, label);
      const _p$8 = "<title>";
      _string_builder$2.val = `${_string_builder$2.val}${_p$8}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, full_arm);
      const _p$9 = "</title></text>\n";
      _string_builder$2.val = `${_string_builder$2.val}${_p$9}`;
      const _p$10 = _string_builder$2.val;
      buf.val = `${buf.val}${_p$10}`;
      const _string_builder$3 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$11 = "  <rect class=\"bar-track\" x=\"";
      _string_builder$3.val = `${_string_builder$3.val}${_p$11}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _M0FP27whr77219evaltrace13format__fixed(190, 2));
      const _p$12 = "\" y=\"";
      _string_builder$3.val = `${_string_builder$3.val}${_p$12}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _M0FP27whr77219evaltrace13format__fixed(bar_y, 2));
      const _p$13 = "\" width=\"";
      _string_builder$3.val = `${_string_builder$3.val}${_p$13}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _M0FP27whr77219evaltrace13format__fixed(394, 2));
      const _p$14 = "\" height=\"";
      _string_builder$3.val = `${_string_builder$3.val}${_p$14}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _M0FP27whr77219evaltrace13format__fixed(18, 2));
      const _p$15 = "\" rx=\"4\"/>\n";
      _string_builder$3.val = `${_string_builder$3.val}${_p$15}`;
      const _p$16 = _string_builder$3.val;
      buf.val = `${buf.val}${_p$16}`;
      if (bar_w > 0) {
        const _string_builder$4 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p$17 = "  <rect x=\"";
        _string_builder$4.val = `${_string_builder$4.val}${_p$17}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, _M0FP27whr77219evaltrace13format__fixed(190, 2));
        const _p$18 = "\" y=\"";
        _string_builder$4.val = `${_string_builder$4.val}${_p$18}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, _M0FP27whr77219evaltrace13format__fixed(bar_y, 2));
        const _p$19 = "\" width=\"";
        _string_builder$4.val = `${_string_builder$4.val}${_p$19}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, _M0FP27whr77219evaltrace13format__fixed(bar_w, 2));
        const _p$20 = "\" height=\"";
        _string_builder$4.val = `${_string_builder$4.val}${_p$20}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, _M0FP27whr77219evaltrace13format__fixed(18, 2));
        const _p$21 = "\" rx=\"4\" fill=\"";
        _string_builder$4.val = `${_string_builder$4.val}${_p$21}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, bar_fill);
        const _p$22 = "\" opacity=\"0.85\"><title>";
        _string_builder$4.val = `${_string_builder$4.val}${_p$22}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, full_arm);
        const _p$23 = ": ";
        _string_builder$4.val = `${_string_builder$4.val}${_p$23}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, _M0FP27whr77219evaltrace11format__pct(rate));
        const _p$24 = " (";
        _string_builder$4.val = `${_string_builder$4.val}${_p$24}`;
        _M0MPB13StringBuilder13write__objectGiE(_string_builder$4, arm.passed_cases);
        const _p$25 = "/";
        _string_builder$4.val = `${_string_builder$4.val}${_p$25}`;
        _M0MPB13StringBuilder13write__objectGiE(_string_builder$4, arm.total_cases);
        const _p$26 = "), 95% Wilson CI [";
        _string_builder$4.val = `${_string_builder$4.val}${_p$26}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, _M0FP27whr77219evaltrace11format__pct(ci_lo));
        const _p$27 = ", ";
        _string_builder$4.val = `${_string_builder$4.val}${_p$27}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, _M0FP27whr77219evaltrace11format__pct(ci_hi));
        const _p$28 = "]</title></rect>\n";
        _string_builder$4.val = `${_string_builder$4.val}${_p$28}`;
        const _p$29 = _string_builder$4.val;
        buf.val = `${buf.val}${_p$29}`;
      }
      const cap_top = _M0FP27whr77219evaltrace13format__fixed(cy - 6, 2);
      const cap_bot = _M0FP27whr77219evaltrace13format__fixed(cy + 6, 2);
      const cy_s = _M0FP27whr77219evaltrace13format__fixed(cy, 2);
      const x_lo_s = _M0FP27whr77219evaltrace13format__fixed(x_lo, 2);
      const x_hi_s = _M0FP27whr77219evaltrace13format__fixed(x_hi, 2);
      const _string_builder$4 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$17 = "  <line class=\"ci-whisker\" x1=\"";
      _string_builder$4.val = `${_string_builder$4.val}${_p$17}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, x_lo_s);
      const _p$18 = "\" y1=\"";
      _string_builder$4.val = `${_string_builder$4.val}${_p$18}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, cy_s);
      const _p$19 = "\" x2=\"";
      _string_builder$4.val = `${_string_builder$4.val}${_p$19}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, x_hi_s);
      const _p$20 = "\" y2=\"";
      _string_builder$4.val = `${_string_builder$4.val}${_p$20}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, cy_s);
      const _p$21 = "\"/>\n";
      _string_builder$4.val = `${_string_builder$4.val}${_p$21}`;
      const _p$22 = _string_builder$4.val;
      buf.val = `${buf.val}${_p$22}`;
      const _string_builder$5 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$23 = "  <line class=\"ci-whisker\" x1=\"";
      _string_builder$5.val = `${_string_builder$5.val}${_p$23}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$5, x_lo_s);
      const _p$24 = "\" y1=\"";
      _string_builder$5.val = `${_string_builder$5.val}${_p$24}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$5, cap_top);
      const _p$25 = "\" x2=\"";
      _string_builder$5.val = `${_string_builder$5.val}${_p$25}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$5, x_lo_s);
      const _p$26 = "\" y2=\"";
      _string_builder$5.val = `${_string_builder$5.val}${_p$26}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$5, cap_bot);
      const _p$27 = "\"/>\n";
      _string_builder$5.val = `${_string_builder$5.val}${_p$27}`;
      const _p$28 = _string_builder$5.val;
      buf.val = `${buf.val}${_p$28}`;
      const _string_builder$6 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$29 = "  <line class=\"ci-whisker\" x1=\"";
      _string_builder$6.val = `${_string_builder$6.val}${_p$29}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$6, x_hi_s);
      const _p$30 = "\" y1=\"";
      _string_builder$6.val = `${_string_builder$6.val}${_p$30}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$6, cap_top);
      const _p$31 = "\" x2=\"";
      _string_builder$6.val = `${_string_builder$6.val}${_p$31}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$6, x_hi_s);
      const _p$32 = "\" y2=\"";
      _string_builder$6.val = `${_string_builder$6.val}${_p$32}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$6, cap_bot);
      const _p$33 = "\"/>\n";
      _string_builder$6.val = `${_string_builder$6.val}${_p$33}`;
      const _p$34 = _string_builder$6.val;
      buf.val = `${buf.val}${_p$34}`;
      const _string_builder$7 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$35 = "  <circle class=\"ci-dot\" cx=\"";
      _string_builder$7.val = `${_string_builder$7.val}${_p$35}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$7, _M0FP27whr77219evaltrace13format__fixed(x_pt, 2));
      const _p$36 = "\" cy=\"";
      _string_builder$7.val = `${_string_builder$7.val}${_p$36}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$7, cy_s);
      const _p$37 = "\" r=\"3.5\"/>\n";
      _string_builder$7.val = `${_string_builder$7.val}${_p$37}`;
      const _p$38 = _string_builder$7.val;
      buf.val = `${buf.val}${_p$38}`;
      const _string_builder$8 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$8, _M0FP27whr77219evaltrace11format__pct(rate));
      const _p$39 = " [";
      _string_builder$8.val = `${_string_builder$8.val}${_p$39}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$8, _M0FP27whr77219evaltrace11format__pct(ci_lo));
      const _p$40 = ", ";
      _string_builder$8.val = `${_string_builder$8.val}${_p$40}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$8, _M0FP27whr77219evaltrace11format__pct(ci_hi));
      const _p$41 = "] (";
      _string_builder$8.val = `${_string_builder$8.val}${_p$41}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder$8, arm.passed_cases);
      const _p$42 = "/";
      _string_builder$8.val = `${_string_builder$8.val}${_p$42}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder$8, arm.total_cases);
      const _p$43 = ")";
      _string_builder$8.val = `${_string_builder$8.val}${_p$43}`;
      const readout = _string_builder$8.val;
      const _string_builder$9 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$44 = "  <text class=\"val-label\" x=\"";
      _string_builder$9.val = `${_string_builder$9.val}${_p$44}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$9, _M0FP27whr77219evaltrace13format__fixed(594, 2));
      const _p$45 = "\" y=\"";
      _string_builder$9.val = `${_string_builder$9.val}${_p$45}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$9, _M0FP27whr77219evaltrace13format__fixed(cy + 4, 2));
      const _p$46 = "\">";
      _string_builder$9.val = `${_string_builder$9.val}${_p$46}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$9, readout);
      const _p$47 = "</text>\n";
      _string_builder$9.val = `${_string_builder$9.val}${_p$47}`;
      const _p$48 = _string_builder$9.val;
      buf.val = `${buf.val}${_p$48}`;
      _tmp$2 = idx + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p$5 = "</svg>\n";
  buf.val = `${buf.val}${_p$5}`;
  return buf.val;
}
function _M0FP27whr77219evaltrace24render__svg__attribution(arms, overall_categories) {
  if (arms.len === 0) {
    return "<div class=\"empty-state\">No failure attribution data available.</div>\n";
  }
  const height = 16 + (arms.len + 0) * 40 + 18;
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "<div class=\"legend-row\">\n";
  buf.val = `${buf.val}${_p}`;
  const _bind = overall_categories.len;
  const _bind$2 = overall_categories.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const item = _bind$2[_];
      const color = _M0FP27whr77219evaltrace15category__color(item.category);
      const code = _M0MP27whr77219evaltrace15FailureCategory4code(item.category);
      const short_name = _M0FP27whr77219evaltrace21category__short__name(item.category);
      const pct = _M0FP27whr77219evaltrace13format__fixed(_M0FP27whr77219evaltrace18is__finite__double(item.share_pct) && item.share_pct >= 0 ? item.share_pct : 0, 1);
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$2 = "  <span class=\"legend-item\" role=\"button\" tabindex=\"0\" data-filter-cat=\"";
      _string_builder.val = `${_string_builder.val}${_p$2}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, code);
      const _p$3 = "\" title=\"Click to filter failure samples by ";
      _string_builder.val = `${_string_builder.val}${_p$3}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, code);
      const _p$4 = "\"><span class=\"swatch\" style=\"background:";
      _string_builder.val = `${_string_builder.val}${_p$4}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, color);
      const _p$5 = "\"></span>";
      _string_builder.val = `${_string_builder.val}${_p$5}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, short_name);
      const _p$6 = ": <strong>";
      _string_builder.val = `${_string_builder.val}${_p$6}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, item.count);
      const _p$7 = "</strong> (";
      _string_builder.val = `${_string_builder.val}${_p$7}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, pct);
      const _p$8 = "%)</span>\n";
      _string_builder.val = `${_string_builder.val}${_p$8}`;
      const _p$9 = _string_builder.val;
      buf.val = `${buf.val}${_p$9}`;
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p$2 = "</div>\n";
  buf.val = `${buf.val}${_p$2}`;
  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$3 = "<svg class=\"chart-svg\" viewBox=\"0 0 ";
  _string_builder.val = `${_string_builder.val}${_p$3}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP27whr77219evaltrace13format__fixed(760, 2));
  const _p$4 = " ";
  _string_builder.val = `${_string_builder.val}${_p$4}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP27whr77219evaltrace13format__fixed(height, 2));
  const _p$5 = "\" role=\"img\" aria-label=\"Failure attribution 100 percent stacked distribution by arm\">\n";
  _string_builder.val = `${_string_builder.val}${_p$5}`;
  const _p$6 = _string_builder.val;
  buf.val = `${buf.val}${_p$6}`;
  const _bind$3 = arms.len;
  const _bind$4 = arms.buf;
  let _tmp$2 = 0;
  while (true) {
    const idx = _tmp$2;
    if (idx < _bind$3) {
      const arm = _bind$4[idx];
      const cy = 16 + (idx + 0) * 40 + 20;
      const bar_y = cy - 10;
      const label = _M0FP27whr77219evaltrace12escape__html(_M0FP27whr77219evaltrace15truncate__label(arm.arm, 22));
      const full_arm = _M0FP27whr77219evaltrace12escape__html(arm.arm);
      const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$7 = "  <text class=\"row-label\" x=\"";
      _string_builder$2.val = `${_string_builder$2.val}${_p$7}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _M0FP27whr77219evaltrace13format__fixed(166, 2));
      const _p$8 = "\" y=\"";
      _string_builder$2.val = `${_string_builder$2.val}${_p$8}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _M0FP27whr77219evaltrace13format__fixed(cy + 4, 2));
      const _p$9 = "\" text-anchor=\"end\">";
      _string_builder$2.val = `${_string_builder$2.val}${_p$9}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, label);
      const _p$10 = "<title>";
      _string_builder$2.val = `${_string_builder$2.val}${_p$10}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, full_arm);
      const _p$11 = "</title></text>\n";
      _string_builder$2.val = `${_string_builder$2.val}${_p$11}`;
      const _p$12 = _string_builder$2.val;
      buf.val = `${buf.val}${_p$12}`;
      if (arm.failed_cases <= 0) {
        const empty_label = arm.total_cases > 0 ? "0 failures (100% pass)" : "0 failures (no cases)";
        const _string_builder$3 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p$13 = "  <rect class=\"zero-fail-bar\" x=\"";
        _string_builder$3.val = `${_string_builder$3.val}${_p$13}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _M0FP27whr77219evaltrace13format__fixed(178, 2));
        const _p$14 = "\" y=\"";
        _string_builder$3.val = `${_string_builder$3.val}${_p$14}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _M0FP27whr77219evaltrace13format__fixed(bar_y, 2));
        const _p$15 = "\" width=\"";
        _string_builder$3.val = `${_string_builder$3.val}${_p$15}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _M0FP27whr77219evaltrace13format__fixed(490, 2));
        const _p$16 = "\" height=\"";
        _string_builder$3.val = `${_string_builder$3.val}${_p$16}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _M0FP27whr77219evaltrace13format__fixed(20, 2));
        const _p$17 = "\" rx=\"4\"/>\n";
        _string_builder$3.val = `${_string_builder$3.val}${_p$17}`;
        const _p$18 = _string_builder$3.val;
        buf.val = `${buf.val}${_p$18}`;
        const _string_builder$4 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p$19 = "  <text class=\"zero-fail-text\" x=\"";
        _string_builder$4.val = `${_string_builder$4.val}${_p$19}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, _M0FP27whr77219evaltrace13format__fixed(423, 2));
        const _p$20 = "\" y=\"";
        _string_builder$4.val = `${_string_builder$4.val}${_p$20}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, _M0FP27whr77219evaltrace13format__fixed(cy + 4, 2));
        const _p$21 = "\" text-anchor=\"middle\">";
        _string_builder$4.val = `${_string_builder$4.val}${_p$21}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, empty_label);
        const _p$22 = "</text>\n";
        _string_builder$4.val = `${_string_builder$4.val}${_p$22}`;
        const _p$23 = _string_builder$4.val;
        buf.val = `${buf.val}${_p$23}`;
      } else {
        let total_cat = 0;
        const _bind$5 = arm.category_counts;
        const _bind$6 = _bind$5.len;
        const _bind$7 = _bind$5.buf;
        let _tmp$3 = 0;
        while (true) {
          const _ = _tmp$3;
          if (_ < _bind$6) {
            const item = _bind$7[_];
            if (item.count > 0) {
              total_cat = total_cat + item.count | 0;
            }
            _tmp$3 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const denom = total_cat > 0 ? total_cat : arm.failed_cases;
        let cursor_x = 178;
        const _bind$8 = arm.category_counts;
        const _bind$9 = _bind$8.len;
        const _bind$10 = _bind$8.buf;
        let _tmp$4 = 0;
        while (true) {
          const _ = _tmp$4;
          if (_ < _bind$9) {
            const item = _bind$10[_];
            _L: {
              if (item.count <= 0) {
                break _L;
              }
              const seg_w = 490 * (item.count + 0) / (denom + 0);
              const pct = (item.count + 0) * 100 / (denom + 0);
              const color = _M0FP27whr77219evaltrace15category__color(item.category);
              const _string_builder$3 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
              const _p$13 = "  <rect x=\"";
              _string_builder$3.val = `${_string_builder$3.val}${_p$13}`;
              _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _M0FP27whr77219evaltrace13format__fixed(cursor_x, 2));
              const _p$14 = "\" y=\"";
              _string_builder$3.val = `${_string_builder$3.val}${_p$14}`;
              _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _M0FP27whr77219evaltrace13format__fixed(bar_y, 2));
              const _p$15 = "\" width=\"";
              _string_builder$3.val = `${_string_builder$3.val}${_p$15}`;
              _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _M0FP27whr77219evaltrace13format__fixed(seg_w, 2));
              const _p$16 = "\" height=\"";
              _string_builder$3.val = `${_string_builder$3.val}${_p$16}`;
              _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _M0FP27whr77219evaltrace13format__fixed(20, 2));
              const _p$17 = "\" fill=\"";
              _string_builder$3.val = `${_string_builder$3.val}${_p$17}`;
              _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, color);
              const _p$18 = "\"><title>";
              _string_builder$3.val = `${_string_builder$3.val}${_p$18}`;
              _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, full_arm);
              const _p$19 = " — ";
              _string_builder$3.val = `${_string_builder$3.val}${_p$19}`;
              _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _M0MP27whr77219evaltrace15FailureCategory4code(item.category));
              const _p$20 = ": ";
              _string_builder$3.val = `${_string_builder$3.val}${_p$20}`;
              _M0MPB13StringBuilder13write__objectGiE(_string_builder$3, item.count);
              const _p$21 = " (";
              _string_builder$3.val = `${_string_builder$3.val}${_p$21}`;
              _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _M0FP27whr77219evaltrace13format__fixed(pct, 1));
              const _p$22 = "%)</title></rect>\n";
              _string_builder$3.val = `${_string_builder$3.val}${_p$22}`;
              const _p$23 = _string_builder$3.val;
              buf.val = `${buf.val}${_p$23}`;
              if (seg_w >= 40) {
                const _string_builder$4 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
                const _p$24 = "  <text class=\"seg-label\" x=\"";
                _string_builder$4.val = `${_string_builder$4.val}${_p$24}`;
                _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, _M0FP27whr77219evaltrace13format__fixed(cursor_x + seg_w / 2, 2));
                const _p$25 = "\" y=\"";
                _string_builder$4.val = `${_string_builder$4.val}${_p$25}`;
                _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, _M0FP27whr77219evaltrace13format__fixed(cy + 4, 2));
                const _p$26 = "\" text-anchor=\"middle\">";
                _string_builder$4.val = `${_string_builder$4.val}${_p$26}`;
                _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, _M0FP27whr77219evaltrace13format__fixed(pct, 0));
                const _p$27 = "%</text>\n";
                _string_builder$4.val = `${_string_builder$4.val}${_p$27}`;
                const _p$28 = _string_builder$4.val;
                buf.val = `${buf.val}${_p$28}`;
              }
              cursor_x = cursor_x + seg_w;
              break _L;
            }
            _tmp$4 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
      }
      const _string_builder$3 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$13 = "  <text class=\"val-label\" x=\"";
      _string_builder$3.val = `${_string_builder$3.val}${_p$13}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _M0FP27whr77219evaltrace13format__fixed(678, 2));
      const _p$14 = "\" y=\"";
      _string_builder$3.val = `${_string_builder$3.val}${_p$14}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _M0FP27whr77219evaltrace13format__fixed(cy + 4, 2));
      const _p$15 = "\">";
      _string_builder$3.val = `${_string_builder$3.val}${_p$15}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder$3, arm.failed_cases);
      const _p$16 = " fail</text>\n";
      _string_builder$3.val = `${_string_builder$3.val}${_p$16}`;
      const _p$17 = _string_builder$3.val;
      buf.val = `${buf.val}${_p$17}`;
      _tmp$2 = idx + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p$7 = "</svg>\n";
  buf.val = `${buf.val}${_p$7}`;
  return buf.val;
}
function _M0FP27whr77219evaltrace19format__signed__int(n) {
  if (n > 0) {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "+";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, n);
    return _string_builder.val;
  } else {
    return _M0MPC13int3Int18to__string_2einner(n, 10);
  }
}
function _M0FP27whr77219evaltrace23render__svg__comparison(cmp) {
  if (cmp.task_deltas.len === 0) {
    return "<div class=\"empty-state\">No shared tasks between baseline and candidate arms.</div>\n";
  }
  const display = new _M0TPB5ArrayGRP27whr77219evaltrace9TaskDeltaE([], 0);
  if (cmp.task_deltas.len <= 30) {
    const _bind = cmp.task_deltas;
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind$2) {
        const td = _bind$3[_];
        _M0MPC15array5Array4pushGRP27whr77219evaltrace9TaskDeltaE(display, td);
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
  } else {
    const _bind = cmp.task_deltas;
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind$2) {
        const td = _bind$3[_];
        if (td.delta < 0 && display.len < 30) {
          _M0MPC15array5Array4pushGRP27whr77219evaltrace9TaskDeltaE(display, td);
        }
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _bind$4 = cmp.task_deltas;
    const _bind$5 = _bind$4.len;
    const _bind$6 = _bind$4.buf;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$5) {
        const td = _bind$6[_];
        if (td.delta > 0 && display.len < 30) {
          _M0MPC15array5Array4pushGRP27whr77219evaltrace9TaskDeltaE(display, td);
        }
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _bind$7 = cmp.task_deltas;
    const _bind$8 = _bind$7.len;
    const _bind$9 = _bind$7.buf;
    let _tmp$3 = 0;
    while (true) {
      const _ = _tmp$3;
      if (_ < _bind$8) {
        const td = _bind$9[_];
        if (td.delta === 0 && display.len < 30) {
          _M0MPC15array5Array4pushGRP27whr77219evaltrace9TaskDeltaE(display, td);
        }
        _tmp$3 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
  }
  let max_abs = 1;
  const _bind = display.len;
  const _bind$2 = display.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const td = _bind$2[_];
      const a = Math.abs(td.delta + 0);
      if (a > max_abs) {
        max_abs = a;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const max_abs_label = _M0FP27whr77219evaltrace13format__fixed(max_abs, 0);
  const height = 24 + (display.len + 0) * 30 + 26;
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  if (cmp.task_deltas.len > 30) {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "<p class=\"hint-note\">Showing top ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, display.len);
    const _p$2 = " of ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, cmp.task_deltas.len);
    const _p$3 = " shared tasks (prioritizing regressed and improved tasks). See the complete pairwise table below.</p>\n";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    const _p$4 = _string_builder.val;
    buf.val = `${buf.val}${_p$4}`;
  }
  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "<svg class=\"chart-svg\" viewBox=\"0 0 ";
  _string_builder.val = `${_string_builder.val}${_p}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP27whr77219evaltrace13format__fixed(780, 2));
  const _p$2 = " ";
  _string_builder.val = `${_string_builder.val}${_p$2}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP27whr77219evaltrace13format__fixed(height, 2));
  const _p$3 = "\" role=\"img\" aria-label=\"Pairwise task delta diverging bar chart\">\n";
  _string_builder.val = `${_string_builder.val}${_p$3}`;
  const _p$4 = _string_builder.val;
  buf.val = `${buf.val}${_p$4}`;
  const axis_bottom = height - 26;
  const cx_s = _M0FP27whr77219evaltrace13format__fixed(437, 2);
  const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$5 = "  <line class=\"grid-line\" x1=\"";
  _string_builder$2.val = `${_string_builder$2.val}${_p$5}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _M0FP27whr77219evaltrace13format__fixed(216, 2));
  const _p$6 = "\" y1=\"";
  _string_builder$2.val = `${_string_builder$2.val}${_p$6}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _M0FP27whr77219evaltrace13format__fixed(20, 2));
  const _p$7 = "\" x2=\"";
  _string_builder$2.val = `${_string_builder$2.val}${_p$7}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _M0FP27whr77219evaltrace13format__fixed(216, 2));
  const _p$8 = "\" y2=\"";
  _string_builder$2.val = `${_string_builder$2.val}${_p$8}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _M0FP27whr77219evaltrace13format__fixed(axis_bottom, 2));
  const _p$9 = "\"/>\n";
  _string_builder$2.val = `${_string_builder$2.val}${_p$9}`;
  const _p$10 = _string_builder$2.val;
  buf.val = `${buf.val}${_p$10}`;
  const _string_builder$3 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$11 = "  <line class=\"zero-axis\" x1=\"";
  _string_builder$3.val = `${_string_builder$3.val}${_p$11}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, cx_s);
  const _p$12 = "\" y1=\"";
  _string_builder$3.val = `${_string_builder$3.val}${_p$12}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _M0FP27whr77219evaltrace13format__fixed(18, 2));
  const _p$13 = "\" x2=\"";
  _string_builder$3.val = `${_string_builder$3.val}${_p$13}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, cx_s);
  const _p$14 = "\" y2=\"";
  _string_builder$3.val = `${_string_builder$3.val}${_p$14}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _M0FP27whr77219evaltrace13format__fixed(axis_bottom, 2));
  const _p$15 = "\"/>\n";
  _string_builder$3.val = `${_string_builder$3.val}${_p$15}`;
  const _p$16 = _string_builder$3.val;
  buf.val = `${buf.val}${_p$16}`;
  const _string_builder$4 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$17 = "  <line class=\"grid-line\" x1=\"";
  _string_builder$4.val = `${_string_builder$4.val}${_p$17}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, _M0FP27whr77219evaltrace13format__fixed(658, 2));
  const _p$18 = "\" y1=\"";
  _string_builder$4.val = `${_string_builder$4.val}${_p$18}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, _M0FP27whr77219evaltrace13format__fixed(20, 2));
  const _p$19 = "\" x2=\"";
  _string_builder$4.val = `${_string_builder$4.val}${_p$19}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, _M0FP27whr77219evaltrace13format__fixed(658, 2));
  const _p$20 = "\" y2=\"";
  _string_builder$4.val = `${_string_builder$4.val}${_p$20}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, _M0FP27whr77219evaltrace13format__fixed(axis_bottom, 2));
  const _p$21 = "\"/>\n";
  _string_builder$4.val = `${_string_builder$4.val}${_p$21}`;
  const _p$22 = _string_builder$4.val;
  buf.val = `${buf.val}${_p$22}`;
  const _string_builder$5 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$23 = "  <text class=\"axis-label\" x=\"";
  _string_builder$5.val = `${_string_builder$5.val}${_p$23}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$5, _M0FP27whr77219evaltrace13format__fixed(216, 2));
  const _p$24 = "\" y=\"";
  _string_builder$5.val = `${_string_builder$5.val}${_p$24}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$5, _M0FP27whr77219evaltrace13format__fixed(axis_bottom + 15, 2));
  const _p$25 = "\" text-anchor=\"middle\">-";
  _string_builder$5.val = `${_string_builder$5.val}${_p$25}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$5, max_abs_label);
  const _p$26 = "</text>\n";
  _string_builder$5.val = `${_string_builder$5.val}${_p$26}`;
  const _p$27 = _string_builder$5.val;
  buf.val = `${buf.val}${_p$27}`;
  const _string_builder$6 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$28 = "  <text class=\"axis-label\" x=\"";
  _string_builder$6.val = `${_string_builder$6.val}${_p$28}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$6, cx_s);
  const _p$29 = "\" y=\"";
  _string_builder$6.val = `${_string_builder$6.val}${_p$29}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$6, _M0FP27whr77219evaltrace13format__fixed(axis_bottom + 15, 2));
  const _p$30 = "\" text-anchor=\"middle\">0</text>\n";
  _string_builder$6.val = `${_string_builder$6.val}${_p$30}`;
  const _p$31 = _string_builder$6.val;
  buf.val = `${buf.val}${_p$31}`;
  const _string_builder$7 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$32 = "  <text class=\"axis-label\" x=\"";
  _string_builder$7.val = `${_string_builder$7.val}${_p$32}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$7, _M0FP27whr77219evaltrace13format__fixed(658, 2));
  const _p$33 = "\" y=\"";
  _string_builder$7.val = `${_string_builder$7.val}${_p$33}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$7, _M0FP27whr77219evaltrace13format__fixed(axis_bottom + 15, 2));
  const _p$34 = "\" text-anchor=\"middle\">+";
  _string_builder$7.val = `${_string_builder$7.val}${_p$34}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$7, max_abs_label);
  const _p$35 = "</text>\n";
  _string_builder$7.val = `${_string_builder$7.val}${_p$35}`;
  const _p$36 = _string_builder$7.val;
  buf.val = `${buf.val}${_p$36}`;
  const _bind$3 = display.len;
  const _bind$4 = display.buf;
  let _tmp$2 = 0;
  while (true) {
    const idx = _tmp$2;
    if (idx < _bind$3) {
      const td = _bind$4[idx];
      const cy = 24 + (idx + 0) * 30 + 15;
      const bar_y = cy - 8;
      const label = _M0FP27whr77219evaltrace12escape__html(_M0FP27whr77219evaltrace15truncate__label(td.task_id, 26));
      const full_tid = _M0FP27whr77219evaltrace12escape__html(td.task_id);
      const _string_builder$8 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$37 = "  <text class=\"row-label\" x=\"";
      _string_builder$8.val = `${_string_builder$8.val}${_p$37}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$8, _M0FP27whr77219evaltrace13format__fixed(204, 2));
      const _p$38 = "\" y=\"";
      _string_builder$8.val = `${_string_builder$8.val}${_p$38}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$8, _M0FP27whr77219evaltrace13format__fixed(cy + 4, 2));
      const _p$39 = "\" text-anchor=\"end\">";
      _string_builder$8.val = `${_string_builder$8.val}${_p$39}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$8, label);
      const _p$40 = "<title>";
      _string_builder$8.val = `${_string_builder$8.val}${_p$40}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$8, full_tid);
      const _p$41 = ": ";
      _string_builder$8.val = `${_string_builder$8.val}${_p$41}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder$8, td.baseline_pass);
      const _p$42 = "/";
      _string_builder$8.val = `${_string_builder$8.val}${_p$42}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder$8, td.total_cases);
      const _p$43 = " &rarr; ";
      _string_builder$8.val = `${_string_builder$8.val}${_p$43}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder$8, td.candidate_pass);
      const _p$44 = "/";
      _string_builder$8.val = `${_string_builder$8.val}${_p$44}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder$8, td.total_cases);
      const _p$45 = " (";
      _string_builder$8.val = `${_string_builder$8.val}${_p$45}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$8, _M0FP27whr77219evaltrace19format__signed__int(td.delta));
      const _p$46 = ")</title></text>\n";
      _string_builder$8.val = `${_string_builder$8.val}${_p$46}`;
      const _p$47 = _string_builder$8.val;
      buf.val = `${buf.val}${_p$47}`;
      if (td.delta > 0) {
        const bw = 221 * (td.delta + 0) / max_abs;
        const _string_builder$9 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p$48 = "  <rect x=\"";
        _string_builder$9.val = `${_string_builder$9.val}${_p$48}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$9, cx_s);
        const _p$49 = "\" y=\"";
        _string_builder$9.val = `${_string_builder$9.val}${_p$49}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$9, _M0FP27whr77219evaltrace13format__fixed(bar_y, 2));
        const _p$50 = "\" width=\"";
        _string_builder$9.val = `${_string_builder$9.val}${_p$50}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$9, _M0FP27whr77219evaltrace13format__fixed(bw, 2));
        const _p$51 = "\" height=\"";
        _string_builder$9.val = `${_string_builder$9.val}${_p$51}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$9, _M0FP27whr77219evaltrace13format__fixed(16, 2));
        const _p$52 = "\" rx=\"3\" fill=\"#16a34a\" opacity=\"0.88\"><title>";
        _string_builder$9.val = `${_string_builder$9.val}${_p$52}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$9, full_tid);
        const _p$53 = ": ";
        _string_builder$9.val = `${_string_builder$9.val}${_p$53}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$9, _M0FP27whr77219evaltrace19format__signed__int(td.delta));
        const _p$54 = "</title></rect>\n";
        _string_builder$9.val = `${_string_builder$9.val}${_p$54}`;
        const _p$55 = _string_builder$9.val;
        buf.val = `${buf.val}${_p$55}`;
      } else {
        if (td.delta < 0) {
          const bw = 221 * Math.abs(td.delta + 0) / max_abs;
          const bx = 437 - bw;
          const _string_builder$9 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          const _p$48 = "  <rect x=\"";
          _string_builder$9.val = `${_string_builder$9.val}${_p$48}`;
          _M0MPB13StringBuilder13write__objectGsE(_string_builder$9, _M0FP27whr77219evaltrace13format__fixed(bx, 2));
          const _p$49 = "\" y=\"";
          _string_builder$9.val = `${_string_builder$9.val}${_p$49}`;
          _M0MPB13StringBuilder13write__objectGsE(_string_builder$9, _M0FP27whr77219evaltrace13format__fixed(bar_y, 2));
          const _p$50 = "\" width=\"";
          _string_builder$9.val = `${_string_builder$9.val}${_p$50}`;
          _M0MPB13StringBuilder13write__objectGsE(_string_builder$9, _M0FP27whr77219evaltrace13format__fixed(bw, 2));
          const _p$51 = "\" height=\"";
          _string_builder$9.val = `${_string_builder$9.val}${_p$51}`;
          _M0MPB13StringBuilder13write__objectGsE(_string_builder$9, _M0FP27whr77219evaltrace13format__fixed(16, 2));
          const _p$52 = "\" rx=\"3\" fill=\"#dc2626\" opacity=\"0.88\"><title>";
          _string_builder$9.val = `${_string_builder$9.val}${_p$52}`;
          _M0MPB13StringBuilder13write__objectGsE(_string_builder$9, full_tid);
          const _p$53 = ": ";
          _string_builder$9.val = `${_string_builder$9.val}${_p$53}`;
          _M0MPB13StringBuilder13write__objectGsE(_string_builder$9, _M0FP27whr77219evaltrace19format__signed__int(td.delta));
          const _p$54 = "</title></rect>\n";
          _string_builder$9.val = `${_string_builder$9.val}${_p$54}`;
          const _p$55 = _string_builder$9.val;
          buf.val = `${buf.val}${_p$55}`;
        } else {
          const _string_builder$9 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          const _p$48 = "  <circle cx=\"";
          _string_builder$9.val = `${_string_builder$9.val}${_p$48}`;
          _M0MPB13StringBuilder13write__objectGsE(_string_builder$9, cx_s);
          const _p$49 = "\" cy=\"";
          _string_builder$9.val = `${_string_builder$9.val}${_p$49}`;
          _M0MPB13StringBuilder13write__objectGsE(_string_builder$9, _M0FP27whr77219evaltrace13format__fixed(cy, 2));
          const _p$50 = "\" r=\"3.5\" fill=\"#94a3b8\"><title>";
          _string_builder$9.val = `${_string_builder$9.val}${_p$50}`;
          _M0MPB13StringBuilder13write__objectGsE(_string_builder$9, full_tid);
          const _p$51 = ": unchanged (0)</title></circle>\n";
          _string_builder$9.val = `${_string_builder$9.val}${_p$51}`;
          const _p$52 = _string_builder$9.val;
          buf.val = `${buf.val}${_p$52}`;
        }
      }
      const _string_builder$9 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$48 = "  <text class=\"val-label\" x=\"";
      _string_builder$9.val = `${_string_builder$9.val}${_p$48}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$9, _M0FP27whr77219evaltrace13format__fixed(668, 2));
      const _p$49 = "\" y=\"";
      _string_builder$9.val = `${_string_builder$9.val}${_p$49}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$9, _M0FP27whr77219evaltrace13format__fixed(cy + 4, 2));
      const _p$50 = "\">";
      _string_builder$9.val = `${_string_builder$9.val}${_p$50}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$9, _M0FP27whr77219evaltrace19format__signed__int(td.delta));
      const _p$51 = " (";
      _string_builder$9.val = `${_string_builder$9.val}${_p$51}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder$9, td.baseline_pass);
      const _p$52 = "&rarr;";
      _string_builder$9.val = `${_string_builder$9.val}${_p$52}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder$9, td.candidate_pass);
      const _p$53 = ")</text>\n";
      _string_builder$9.val = `${_string_builder$9.val}${_p$53}`;
      const _p$54 = _string_builder$9.val;
      buf.val = `${buf.val}${_p$54}`;
      _tmp$2 = idx + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p$37 = "</svg>\n";
  buf.val = `${buf.val}${_p$37}`;
  return buf.val;
}
function _M0FP27whr77219evaltrace19category__count__of(counts, cat) {
  const _bind = counts.len;
  const _bind$2 = counts.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const item = _bind$2[_];
      if (_M0IP27whr77219evaltrace15FailureCategoryPB2Eq5equal(item.category, cat)) {
        return item.count;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return 0;
}
function _M0FP27whr77219evaltrace19format__signed__pct(pct) {
  if (pct > 0) {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "+";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP27whr77219evaltrace13format__fixed(pct, 1));
    const _p$2 = "%";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    return _string_builder.val;
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP27whr77219evaltrace13format__fixed(pct, 1));
    const _p = "%";
    _string_builder.val = `${_string_builder.val}${_p}`;
    return _string_builder.val;
  }
}
function _M0FP27whr77219evaltrace18render__html__body(report, verdict, effective_title) {
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "<header class=\"topbar\">\n";
  buf.val = `${buf.val}${_p}`;
  const _p$2 = "  <div class=\"topbar-left\">\n";
  buf.val = `${buf.val}${_p$2}`;
  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$3 = "    <span class=\"brand-pill\">evaltrace v";
  _string_builder.val = `${_string_builder.val}${_p$3}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP27whr77219evaltrace12escape__html("0.2.0"));
  const _p$4 = "</span>\n";
  _string_builder.val = `${_string_builder.val}${_p$4}`;
  const _p$5 = _string_builder.val;
  buf.val = `${buf.val}${_p$5}`;
  const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$6 = "    <h1>";
  _string_builder$2.val = `${_string_builder$2.val}${_p$6}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _M0FP27whr77219evaltrace12escape__html(effective_title));
  const _p$7 = "</h1>\n";
  _string_builder$2.val = `${_string_builder$2.val}${_p$7}`;
  const _p$8 = _string_builder$2.val;
  buf.val = `${buf.val}${_p$8}`;
  const _p$9 = "  </div>\n";
  buf.val = `${buf.val}${_p$9}`;
  const _p$10 = "  <div class=\"topbar-actions no-print\">\n";
  buf.val = `${buf.val}${_p$10}`;
  const _p$11 = "    <button type=\"button\" id=\"theme-toggle\" class=\"btn\" aria-pressed=\"false\">Toggle Theme</button>\n";
  buf.val = `${buf.val}${_p$11}`;
  const _p$12 = "  </div>\n";
  buf.val = `${buf.val}${_p$12}`;
  const _p$13 = "</header>\n\n";
  buf.val = `${buf.val}${_p$13}`;
  let sec_no = 0;
  if (verdict === undefined) {
  } else {
    const _Some = verdict;
    const _v = _Some;
    const banner_cls = _v.passed ? "gate-banner gate-pass" : "gate-banner gate-fail";
    const badge = _v.passed ? "CI GATE PASS" : "CI GATE FAIL";
    const _bind = _v.evaluated_arm;
    let arm_txt;
    if (_bind === undefined) {
      arm_txt = "";
    } else {
      const _Some$2 = _bind;
      const _a = _Some$2;
      const _string_builder$3 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$14 = " on arm <code>";
      _string_builder$3.val = `${_string_builder$3.val}${_p$14}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _M0FP27whr77219evaltrace12escape__html(_a));
      const _p$15 = "</code>";
      _string_builder$3.val = `${_string_builder$3.val}${_p$15}`;
      arm_txt = _string_builder$3.val;
    }
    const _string_builder$3 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p$14 = "<section class=\"";
    _string_builder$3.val = `${_string_builder$3.val}${_p$14}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, banner_cls);
    const _p$15 = "\">\n";
    _string_builder$3.val = `${_string_builder$3.val}${_p$15}`;
    const _p$16 = _string_builder$3.val;
    buf.val = `${buf.val}${_p$16}`;
    const _p$17 = "  <div class=\"gate-head\">\n";
    buf.val = `${buf.val}${_p$17}`;
    const _string_builder$4 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p$18 = "    <span class=\"gate-badge\">";
    _string_builder$4.val = `${_string_builder$4.val}${_p$18}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, badge);
    const _p$19 = "</span>\n";
    _string_builder$4.val = `${_string_builder$4.val}${_p$19}`;
    const _p$20 = _string_builder$4.val;
    buf.val = `${buf.val}${_p$20}`;
    const _string_builder$5 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p$21 = "    <span class=\"gate-meta\">Evaluated";
    _string_builder$5.val = `${_string_builder$5.val}${_p$21}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder$5, arm_txt);
    const _p$22 = " &middot; ";
    _string_builder$5.val = `${_string_builder$5.val}${_p$22}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder$5, _v.checked_rules);
    const _p$23 = " rule(s) checked &middot; ";
    _string_builder$5.val = `${_string_builder$5.val}${_p$23}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder$5, _v.violations.len);
    const _p$24 = " violation(s)</span>\n";
    _string_builder$5.val = `${_string_builder$5.val}${_p$24}`;
    const _p$25 = _string_builder$5.val;
    buf.val = `${buf.val}${_p$25}`;
    const _p$26 = "  </div>\n";
    buf.val = `${buf.val}${_p$26}`;
    if (!_v.passed) {
      if (_v.violations.len > 0) {
        const _p$27 = "  <div class=\"table-wrap\">\n";
        buf.val = `${buf.val}${_p$27}`;
        const _p$28 = "    <table class=\"data-table\"><thead><tr><th>Rule</th><th>Actual</th><th>Threshold</th><th>Detail</th></tr></thead><tbody>\n";
        buf.val = `${buf.val}${_p$28}`;
        const _bind$2 = _v.violations;
        const _bind$3 = _bind$2.len;
        const _bind$4 = _bind$2.buf;
        let _tmp = 0;
        while (true) {
          const _ = _tmp;
          if (_ < _bind$3) {
            const vio = _bind$4[_];
            const _string_builder$6 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
            const _p$29 = "      <tr><td><code>";
            _string_builder$6.val = `${_string_builder$6.val}${_p$29}`;
            _M0MPB13StringBuilder13write__objectGsE(_string_builder$6, _M0FP27whr77219evaltrace12escape__html(vio.rule));
            const _p$30 = "</code></td><td>";
            _string_builder$6.val = `${_string_builder$6.val}${_p$30}`;
            _M0MPB13StringBuilder13write__objectGsE(_string_builder$6, _M0FP27whr77219evaltrace12escape__html(vio.actual));
            const _p$31 = "</td><td>";
            _string_builder$6.val = `${_string_builder$6.val}${_p$31}`;
            _M0MPB13StringBuilder13write__objectGsE(_string_builder$6, _M0FP27whr77219evaltrace12escape__html(vio.threshold));
            const _p$32 = "</td><td>";
            _string_builder$6.val = `${_string_builder$6.val}${_p$32}`;
            _M0MPB13StringBuilder13write__objectGsE(_string_builder$6, _M0FP27whr77219evaltrace12escape__html(vio.message));
            const _p$33 = "</td></tr>\n";
            _string_builder$6.val = `${_string_builder$6.val}${_p$33}`;
            const _p$34 = _string_builder$6.val;
            buf.val = `${buf.val}${_p$34}`;
            _tmp = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _p$29 = "    </tbody></table>\n";
        buf.val = `${buf.val}${_p$29}`;
        const _p$30 = "  </div>\n";
        buf.val = `${buf.val}${_p$30}`;
      } else {
        const _p$27 = "  <p class=\"gate-note\">CI gate reported failure with no itemized violations.</p>\n";
        buf.val = `${buf.val}${_p$27}`;
      }
    }
    const _p$27 = "</section>\n\n";
    buf.val = `${buf.val}${_p$27}`;
  }
  const overall_rate = _M0FP27whr77219evaltrace11clamp__rate(report.overall_pass_rate);
  const _p$14 = "<section class=\"kpi-grid\">\n";
  buf.val = `${buf.val}${_p$14}`;
  const _string_builder$3 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$15 = "  <div class=\"kpi-card\"><div class=\"kpi-label\">Records Parsed</div><div class=\"kpi-value\">";
  _string_builder$3.val = `${_string_builder$3.val}${_p$15}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder$3, report.total_records);
  const _p$16 = "</div><div class=\"kpi-sub\">";
  _string_builder$3.val = `${_string_builder$3.val}${_p$16}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder$3, report.total_lines);
  const _p$17 = " non-empty lines &middot; ";
  _string_builder$3.val = `${_string_builder$3.val}${_p$17}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder$3, report.arms.len);
  const _p$18 = " arm(s)</div></div>\n";
  _string_builder$3.val = `${_string_builder$3.val}${_p$18}`;
  const _p$19 = _string_builder$3.val;
  buf.val = `${buf.val}${_p$19}`;
  const _string_builder$4 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$20 = "  <div class=\"kpi-card\"><div class=\"kpi-label\">Overall Pass Rate</div><div class=\"kpi-value\">";
  _string_builder$4.val = `${_string_builder$4.val}${_p$20}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, _M0FP27whr77219evaltrace11format__pct(overall_rate));
  const _p$21 = "</div><div class=\"kpi-sub\">";
  _string_builder$4.val = `${_string_builder$4.val}${_p$21}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder$4, report.overall_passed);
  const _p$22 = " / ";
  _string_builder$4.val = `${_string_builder$4.val}${_p$22}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder$4, report.overall_cases);
  const _p$23 = " cases passed</div></div>\n";
  _string_builder$4.val = `${_string_builder$4.val}${_p$23}`;
  const _p$24 = _string_builder$4.val;
  buf.val = `${buf.val}${_p$24}`;
  const _string_builder$5 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$25 = "  <div class=\"kpi-card\"><div class=\"kpi-label\">Failed Cases</div><div class=\"kpi-value\">";
  _string_builder$5.val = `${_string_builder$5.val}${_p$25}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder$5, report.overall_failed);
  const _p$26 = "</div><div class=\"kpi-sub\">Deterministic E1–E6 attributed</div></div>\n";
  _string_builder$5.val = `${_string_builder$5.val}${_p$26}`;
  const _p$27 = _string_builder$5.val;
  buf.val = `${buf.val}${_p$27}`;
  _L: {
    _L$2: {
      const _bind = report.parse_error_count === 0;
      const _bind$2 = report.comparison;
      if (_bind === true) {
        if (_bind$2 === undefined) {
          break _L$2;
        } else {
          const _Some = _bind$2;
          const _cmp = _Some;
          const delta_val_cls = _cmp.net_case_delta > 0 ? "kpi-value text-good" : _cmp.net_case_delta < 0 ? "kpi-value text-danger" : "kpi-value";
          const base_lbl = _M0FP27whr77219evaltrace12escape__html(_M0FP27whr77219evaltrace15truncate__label(_cmp.baseline_arm, 14));
          const cand_lbl = _M0FP27whr77219evaltrace12escape__html(_M0FP27whr77219evaltrace15truncate__label(_cmp.candidate_arm, 14));
          const _string_builder$6 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          const _p$28 = "  <div class=\"kpi-card\"><div class=\"kpi-label\">Ablation Net Delta</div><div class=\"";
          _string_builder$6.val = `${_string_builder$6.val}${_p$28}`;
          _M0MPB13StringBuilder13write__objectGsE(_string_builder$6, delta_val_cls);
          const _p$29 = "\">";
          _string_builder$6.val = `${_string_builder$6.val}${_p$29}`;
          _M0MPB13StringBuilder13write__objectGsE(_string_builder$6, _M0FP27whr77219evaltrace19format__signed__int(_cmp.net_case_delta));
          const _p$30 = "</div><div class=\"kpi-sub\">";
          _string_builder$6.val = `${_string_builder$6.val}${_p$30}`;
          _M0MPB13StringBuilder13write__objectGsE(_string_builder$6, _M0FP27whr77219evaltrace19format__signed__pct(_cmp.pass_rate_delta_pct));
          const _p$31 = " (";
          _string_builder$6.val = `${_string_builder$6.val}${_p$31}`;
          _M0MPB13StringBuilder13write__objectGsE(_string_builder$6, base_lbl);
          const _p$32 = " &rarr; ";
          _string_builder$6.val = `${_string_builder$6.val}${_p$32}`;
          _M0MPB13StringBuilder13write__objectGsE(_string_builder$6, cand_lbl);
          const _p$33 = ")</div></div>\n";
          _string_builder$6.val = `${_string_builder$6.val}${_p$33}`;
          const _p$34 = _string_builder$6.val;
          buf.val = `${buf.val}${_p$34}`;
        }
      } else {
        break _L$2;
      }
      break _L;
    }
    const err_cls = report.parse_error_count > 0 ? "kpi-value text-danger" : "kpi-value";
    const _string_builder$6 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p$28 = "  <div class=\"kpi-card\"><div class=\"kpi-label\">Parse Errors</div><div class=\"";
    _string_builder$6.val = `${_string_builder$6.val}${_p$28}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder$6, err_cls);
    const _p$29 = "\">";
    _string_builder$6.val = `${_string_builder$6.val}${_p$29}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder$6, report.parse_error_count);
    const _p$30 = "</div><div class=\"kpi-sub\">Malformed JSONL lines</div></div>\n";
    _string_builder$6.val = `${_string_builder$6.val}${_p$30}`;
    const _p$31 = _string_builder$6.val;
    buf.val = `${buf.val}${_p$31}`;
  }
  const _p$28 = "</section>\n\n";
  buf.val = `${buf.val}${_p$28}`;
  sec_no = sec_no + 1 | 0;
  const _p$29 = "<section class=\"card\">\n";
  buf.val = `${buf.val}${_p$29}`;
  const _string_builder$6 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$30 = "  <h2>";
  _string_builder$6.val = `${_string_builder$6.val}${_p$30}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder$6, sec_no);
  const _p$31 = ". Arm Pass Rate &amp; 95% Wilson CI</h2>\n";
  _string_builder$6.val = `${_string_builder$6.val}${_p$31}`;
  const _p$32 = _string_builder$6.val;
  buf.val = `${buf.val}${_p$32}`;
  const _p$33 = _M0FP27whr77219evaltrace24render__svg__pass__rates(report.arms);
  buf.val = `${buf.val}${_p$33}`;
  if (report.arms.len > 0) {
    const _p$34 = "  <div class=\"table-wrap\">\n";
    buf.val = `${buf.val}${_p$34}`;
    const _p$35 = "    <table class=\"data-table\"><thead><tr><th>Arm</th><th>Cases</th><th>Pass Rate (95% CI)</th><th>Full-Pass Tasks</th><th>Avg Calls</th><th>Tokens / Cost</th><th>Avg / P50 / P95 Latency</th></tr></thead><tbody>\n";
    buf.val = `${buf.val}${_p$35}`;
    const _bind = report.arms;
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind$2) {
        const arm = _bind$3[_];
        const rate = _M0FP27whr77219evaltrace11clamp__rate(arm.pass_rate);
        const ci_lo = _M0FP27whr77219evaltrace11clamp__rate(arm.pass_rate_ci95.lower);
        const raw_hi = _M0FP27whr77219evaltrace11clamp__rate(arm.pass_rate_ci95.upper);
        const ci_hi = raw_hi < ci_lo ? ci_lo : raw_hi;
        const task_rate = _M0FP27whr77219evaltrace11clamp__rate(arm.task_pass_rate);
        let cost_col;
        if (arm.total_tokens > 0 || _M0FP27whr77219evaltrace18is__finite__double(arm.total_cost_usd) && arm.total_cost_usd > 0) {
          const _string_builder$7 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          _M0MPB13StringBuilder13write__objectGiE(_string_builder$7, arm.total_tokens);
          const _p$36 = " / $";
          _string_builder$7.val = `${_string_builder$7.val}${_p$36}`;
          _M0MPB13StringBuilder13write__objectGsE(_string_builder$7, _M0FP27whr77219evaltrace13format__fixed(arm.total_cost_usd, 4));
          cost_col = _string_builder$7.val;
        } else {
          cost_col = "&mdash;";
        }
        const _string_builder$7 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p$36 = "      <tr><td><code>";
        _string_builder$7.val = `${_string_builder$7.val}${_p$36}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$7, _M0FP27whr77219evaltrace12escape__html(arm.arm));
        const _p$37 = "</code></td><td>";
        _string_builder$7.val = `${_string_builder$7.val}${_p$37}`;
        _M0MPB13StringBuilder13write__objectGiE(_string_builder$7, arm.passed_cases);
        const _p$38 = "/";
        _string_builder$7.val = `${_string_builder$7.val}${_p$38}`;
        _M0MPB13StringBuilder13write__objectGiE(_string_builder$7, arm.total_cases);
        const _p$39 = "</td><td><strong>";
        _string_builder$7.val = `${_string_builder$7.val}${_p$39}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$7, _M0FP27whr77219evaltrace11format__pct(rate));
        const _p$40 = "</strong> [";
        _string_builder$7.val = `${_string_builder$7.val}${_p$40}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$7, _M0FP27whr77219evaltrace11format__pct(ci_lo));
        const _p$41 = ", ";
        _string_builder$7.val = `${_string_builder$7.val}${_p$41}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$7, _M0FP27whr77219evaltrace11format__pct(ci_hi));
        const _p$42 = "]</td><td>";
        _string_builder$7.val = `${_string_builder$7.val}${_p$42}`;
        _M0MPB13StringBuilder13write__objectGiE(_string_builder$7, arm.full_pass_tasks);
        const _p$43 = "/";
        _string_builder$7.val = `${_string_builder$7.val}${_p$43}`;
        _M0MPB13StringBuilder13write__objectGiE(_string_builder$7, arm.total_tasks);
        const _p$44 = " (";
        _string_builder$7.val = `${_string_builder$7.val}${_p$44}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$7, _M0FP27whr77219evaltrace11format__pct(task_rate));
        const _p$45 = ")</td><td>";
        _string_builder$7.val = `${_string_builder$7.val}${_p$45}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$7, _M0FP27whr77219evaltrace13format__fixed(arm.avg_llm_calls, 1));
        const _p$46 = "</td><td>";
        _string_builder$7.val = `${_string_builder$7.val}${_p$46}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$7, cost_col);
        const _p$47 = "</td><td>";
        _string_builder$7.val = `${_string_builder$7.val}${_p$47}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$7, _M0FP27whr77219evaltrace13format__fixed(arm.avg_latency_sec, 1));
        const _p$48 = "s / ";
        _string_builder$7.val = `${_string_builder$7.val}${_p$48}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$7, _M0FP27whr77219evaltrace13format__fixed(arm.p50_latency_sec, 1));
        const _p$49 = "s / ";
        _string_builder$7.val = `${_string_builder$7.val}${_p$49}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$7, _M0FP27whr77219evaltrace13format__fixed(arm.p95_latency_sec, 1));
        const _p$50 = "s</td></tr>\n";
        _string_builder$7.val = `${_string_builder$7.val}${_p$50}`;
        const _p$51 = _string_builder$7.val;
        buf.val = `${buf.val}${_p$51}`;
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$36 = "    </tbody></table>\n";
    buf.val = `${buf.val}${_p$36}`;
    const _p$37 = "  </div>\n";
    buf.val = `${buf.val}${_p$37}`;
  }
  const _p$34 = "</section>\n\n";
  buf.val = `${buf.val}${_p$34}`;
  sec_no = sec_no + 1 | 0;
  const _p$35 = "<section class=\"card\">\n";
  buf.val = `${buf.val}${_p$35}`;
  const _string_builder$7 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$36 = "  <h2>";
  _string_builder$7.val = `${_string_builder$7.val}${_p$36}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder$7, sec_no);
  const _p$37 = ". Deterministic Failure Attribution (E1–E6)</h2>\n";
  _string_builder$7.val = `${_string_builder$7.val}${_p$37}`;
  const _p$38 = _string_builder$7.val;
  buf.val = `${buf.val}${_p$38}`;
  const _p$39 = _M0FP27whr77219evaltrace24render__svg__attribution(report.arms, report.overall_categories);
  buf.val = `${buf.val}${_p$39}`;
  if (report.arms.len > 0) {
    const _p$40 = "  <div class=\"table-wrap\">\n";
    buf.val = `${buf.val}${_p$40}`;
    const _p$41 = "    <table class=\"data-table\"><thead><tr><th>Arm</th><th>Failed</th><th>E1 Path/Input</th><th>E2 Overfit</th><th>E3 Logic</th><th>E4 Runtime</th><th>E5 Tool/Timeout</th><th>E6 Harness</th></tr></thead><tbody>\n";
    buf.val = `${buf.val}${_p$41}`;
    const _bind = report.arms;
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind$2) {
        const arm = _bind$3[_];
        const _string_builder$8 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p$42 = "      <tr><td><code>";
        _string_builder$8.val = `${_string_builder$8.val}${_p$42}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$8, _M0FP27whr77219evaltrace12escape__html(arm.arm));
        const _p$43 = "</code></td><td>";
        _string_builder$8.val = `${_string_builder$8.val}${_p$43}`;
        _M0MPB13StringBuilder13write__objectGiE(_string_builder$8, arm.failed_cases);
        const _p$44 = "</td><td>";
        _string_builder$8.val = `${_string_builder$8.val}${_p$44}`;
        _M0MPB13StringBuilder13write__objectGiE(_string_builder$8, _M0FP27whr77219evaltrace19category__count__of(arm.category_counts, 0));
        const _p$45 = "</td><td>";
        _string_builder$8.val = `${_string_builder$8.val}${_p$45}`;
        _M0MPB13StringBuilder13write__objectGiE(_string_builder$8, _M0FP27whr77219evaltrace19category__count__of(arm.category_counts, 1));
        const _p$46 = "</td><td>";
        _string_builder$8.val = `${_string_builder$8.val}${_p$46}`;
        _M0MPB13StringBuilder13write__objectGiE(_string_builder$8, _M0FP27whr77219evaltrace19category__count__of(arm.category_counts, 2));
        const _p$47 = "</td><td>";
        _string_builder$8.val = `${_string_builder$8.val}${_p$47}`;
        _M0MPB13StringBuilder13write__objectGiE(_string_builder$8, _M0FP27whr77219evaltrace19category__count__of(arm.category_counts, 3));
        const _p$48 = "</td><td>";
        _string_builder$8.val = `${_string_builder$8.val}${_p$48}`;
        _M0MPB13StringBuilder13write__objectGiE(_string_builder$8, _M0FP27whr77219evaltrace19category__count__of(arm.category_counts, 4));
        const _p$49 = "</td><td>";
        _string_builder$8.val = `${_string_builder$8.val}${_p$49}`;
        _M0MPB13StringBuilder13write__objectGiE(_string_builder$8, _M0FP27whr77219evaltrace19category__count__of(arm.category_counts, 5));
        const _p$50 = "</td></tr>\n";
        _string_builder$8.val = `${_string_builder$8.val}${_p$50}`;
        const _p$51 = _string_builder$8.val;
        buf.val = `${buf.val}${_p$51}`;
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$42 = "    </tbody></table>\n";
    buf.val = `${buf.val}${_p$42}`;
    const _p$43 = "  </div>\n";
    buf.val = `${buf.val}${_p$43}`;
  }
  const _p$40 = "</section>\n\n";
  buf.val = `${buf.val}${_p$40}`;
  const _bind = report.comparison;
  if (_bind === undefined) {
  } else {
    const _Some = _bind;
    const _cmp = _Some;
    sec_no = sec_no + 1 | 0;
    const _p$41 = "<section class=\"card\">\n";
    buf.val = `${buf.val}${_p$41}`;
    const _string_builder$8 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p$42 = "  <h2>";
    _string_builder$8.val = `${_string_builder$8.val}${_p$42}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder$8, sec_no);
    const _p$43 = ". Pairwise Ablation Diff (<code>";
    _string_builder$8.val = `${_string_builder$8.val}${_p$43}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder$8, _M0FP27whr77219evaltrace12escape__html(_cmp.baseline_arm));
    const _p$44 = "</code> &rarr; <code>";
    _string_builder$8.val = `${_string_builder$8.val}${_p$44}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder$8, _M0FP27whr77219evaltrace12escape__html(_cmp.candidate_arm));
    const _p$45 = "</code>)</h2>\n";
    _string_builder$8.val = `${_string_builder$8.val}${_p$45}`;
    const _p$46 = _string_builder$8.val;
    buf.val = `${buf.val}${_p$46}`;
    const delta_cls = _cmp.net_case_delta > 0 ? "pill pill-good" : _cmp.net_case_delta < 0 ? "pill pill-bad" : "pill";
    const chi2_val = _M0FP27whr77219evaltrace18is__finite__double(_cmp.mcnemar_chi2_cc) && _cmp.mcnemar_chi2_cc >= 0 ? _cmp.mcnemar_chi2_cc : 0;
    const chi2_hint = chi2_val >= 6.63 ? " (p &lt; 0.01)" : chi2_val >= 3.84 ? " (p &lt; 0.05)" : " (ns)";
    const _p$47 = "  <div class=\"stat-pills\">\n";
    buf.val = `${buf.val}${_p$47}`;
    const _string_builder$9 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p$48 = "    <span class=\"";
    _string_builder$9.val = `${_string_builder$9.val}${_p$48}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder$9, delta_cls);
    const _p$49 = "\">Net Delta: ";
    _string_builder$9.val = `${_string_builder$9.val}${_p$49}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder$9, _M0FP27whr77219evaltrace19format__signed__int(_cmp.net_case_delta));
    const _p$50 = " (";
    _string_builder$9.val = `${_string_builder$9.val}${_p$50}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder$9, _M0FP27whr77219evaltrace19format__signed__pct(_cmp.pass_rate_delta_pct));
    const _p$51 = ")</span>\n";
    _string_builder$9.val = `${_string_builder$9.val}${_p$51}`;
    const _p$52 = _string_builder$9.val;
    buf.val = `${buf.val}${_p$52}`;
    const _string_builder$10 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p$53 = "    <span class=\"pill pill-good\">Improved: ";
    _string_builder$10.val = `${_string_builder$10.val}${_p$53}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder$10, _cmp.improved_tasks);
    const _p$54 = "</span>\n";
    _string_builder$10.val = `${_string_builder$10.val}${_p$54}`;
    const _p$55 = _string_builder$10.val;
    buf.val = `${buf.val}${_p$55}`;
    const _string_builder$11 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p$56 = "    <span class=\"pill pill-bad\">Regressed: ";
    _string_builder$11.val = `${_string_builder$11.val}${_p$56}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder$11, _cmp.regressed_tasks);
    const _p$57 = "</span>\n";
    _string_builder$11.val = `${_string_builder$11.val}${_p$57}`;
    const _p$58 = _string_builder$11.val;
    buf.val = `${buf.val}${_p$58}`;
    const _string_builder$12 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p$59 = "    <span class=\"pill\">Unchanged: ";
    _string_builder$12.val = `${_string_builder$12.val}${_p$59}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder$12, _cmp.unchanged_tasks);
    const _p$60 = "</span>\n";
    _string_builder$12.val = `${_string_builder$12.val}${_p$60}`;
    const _p$61 = _string_builder$12.val;
    buf.val = `${buf.val}${_p$61}`;
    if (_cmp.paired_cases > 0) {
      const _string_builder$13 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$62 = "    <span class=\"pill\">McNemar &chi;&sup2;<sub>cc</sub> = ";
      _string_builder$13.val = `${_string_builder$13.val}${_p$62}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$13, _M0FP27whr77219evaltrace13format__fixed(chi2_val, 2));
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$13, chi2_hint);
      const _p$63 = " (cand-only ";
      _string_builder$13.val = `${_string_builder$13.val}${_p$63}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder$13, _cmp.only_candidate_pass);
      const _p$64 = " vs base-only ";
      _string_builder$13.val = `${_string_builder$13.val}${_p$64}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder$13, _cmp.only_baseline_pass);
      const _p$65 = ")</span>\n";
      _string_builder$13.val = `${_string_builder$13.val}${_p$65}`;
      const _p$66 = _string_builder$13.val;
      buf.val = `${buf.val}${_p$66}`;
    }
    const _p$62 = "  </div>\n";
    buf.val = `${buf.val}${_p$62}`;
    const _p$63 = _M0FP27whr77219evaltrace23render__svg__comparison(_cmp);
    buf.val = `${buf.val}${_p$63}`;
    if (_cmp.task_deltas.len > 0) {
      const _p$64 = "  <div class=\"table-wrap\">\n";
      buf.val = `${buf.val}${_p$64}`;
      const _p$65 = "    <table class=\"data-table\"><thead><tr><th>Task</th><th>Baseline</th><th>Candidate</th><th>Delta</th><th>Status</th></tr></thead><tbody>\n";
      buf.val = `${buf.val}${_p$65}`;
      const _bind$2 = _cmp.task_deltas;
      const _bind$3 = _bind$2.len;
      const _bind$4 = _bind$2.buf;
      let _tmp = 0;
      while (true) {
        const _ = _tmp;
        if (_ < _bind$3) {
          const td = _bind$4[_];
          const _bind$5 = td.status;
          let st_cls;
          switch (_bind$5) {
            case 0: {
              st_cls = "pill pill-good";
              break;
            }
            case 1: {
              st_cls = "pill pill-bad";
              break;
            }
            default: {
              st_cls = "pill";
            }
          }
          const _string_builder$13 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          const _p$66 = "      <tr><td><code>";
          _string_builder$13.val = `${_string_builder$13.val}${_p$66}`;
          _M0MPB13StringBuilder13write__objectGsE(_string_builder$13, _M0FP27whr77219evaltrace12escape__html(td.task_id));
          const _p$67 = "</code></td><td>";
          _string_builder$13.val = `${_string_builder$13.val}${_p$67}`;
          _M0MPB13StringBuilder13write__objectGiE(_string_builder$13, td.baseline_pass);
          const _p$68 = "/";
          _string_builder$13.val = `${_string_builder$13.val}${_p$68}`;
          _M0MPB13StringBuilder13write__objectGiE(_string_builder$13, td.total_cases);
          const _p$69 = "</td><td>";
          _string_builder$13.val = `${_string_builder$13.val}${_p$69}`;
          _M0MPB13StringBuilder13write__objectGiE(_string_builder$13, td.candidate_pass);
          const _p$70 = "/";
          _string_builder$13.val = `${_string_builder$13.val}${_p$70}`;
          _M0MPB13StringBuilder13write__objectGiE(_string_builder$13, td.total_cases);
          const _p$71 = "</td><td>";
          _string_builder$13.val = `${_string_builder$13.val}${_p$71}`;
          _M0MPB13StringBuilder13write__objectGsE(_string_builder$13, _M0FP27whr77219evaltrace19format__signed__int(td.delta));
          const _p$72 = "</td><td><span class=\"";
          _string_builder$13.val = `${_string_builder$13.val}${_p$72}`;
          _M0MPB13StringBuilder13write__objectGsE(_string_builder$13, st_cls);
          const _p$73 = "\">";
          _string_builder$13.val = `${_string_builder$13.val}${_p$73}`;
          _M0MPB13StringBuilder13write__objectGsE(_string_builder$13, _M0MP27whr77219evaltrace11DeltaStatus7as__str(td.status));
          const _p$74 = "</span></td></tr>\n";
          _string_builder$13.val = `${_string_builder$13.val}${_p$74}`;
          const _p$75 = _string_builder$13.val;
          buf.val = `${buf.val}${_p$75}`;
          _tmp = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _p$66 = "    </tbody></table>\n";
      buf.val = `${buf.val}${_p$66}`;
      const _p$67 = "  </div>\n";
      buf.val = `${buf.val}${_p$67}`;
    }
    const _p$64 = "</section>\n\n";
    buf.val = `${buf.val}${_p$64}`;
  }
  if (report.self_repair_regressions.len > 0 || report.overfit_tasks.len > 0) {
    sec_no = sec_no + 1 | 0;
    const _p$41 = "<section class=\"card\">\n";
    buf.val = `${buf.val}${_p$41}`;
    const _string_builder$8 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p$42 = "  <h2>";
    _string_builder$8.val = `${_string_builder$8.val}${_p$42}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder$8, sec_no);
    const _p$43 = ". Self-Repair Regression &amp; Overfit Audit</h2>\n";
    _string_builder$8.val = `${_string_builder$8.val}${_p$43}`;
    const _p$44 = _string_builder$8.val;
    buf.val = `${buf.val}${_p$44}`;
    if (report.self_repair_regressions.len > 0) {
      const _string_builder$9 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$45 = "  <h3>Multi-Round Self-Repair Degradations (";
      _string_builder$9.val = `${_string_builder$9.val}${_p$45}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder$9, report.self_repair_regressions.len);
      const _p$46 = ")</h3>\n";
      _string_builder$9.val = `${_string_builder$9.val}${_p$46}`;
      const _p$47 = _string_builder$9.val;
      buf.val = `${buf.val}${_p$47}`;
      const _p$48 = "  <div class=\"table-wrap\">\n";
      buf.val = `${buf.val}${_p$48}`;
      const _p$49 = "    <table class=\"data-table\"><thead><tr><th>Arm</th><th>Task</th><th>Degradation</th><th>Chosen Round</th><th>Best-of-N Rescue</th><th>Final</th></tr></thead><tbody>\n";
      buf.val = `${buf.val}${_p$49}`;
      const _bind$2 = report.self_repair_regressions;
      const _bind$3 = _bind$2.len;
      const _bind$4 = _bind$2.buf;
      let _tmp = 0;
      while (true) {
        const _ = _tmp;
        if (_ < _bind$3) {
          const ev = _bind$4[_];
          const _bind$5 = ev.chosen_round;
          let cr;
          if (_bind$5 === undefined) {
            cr = "&mdash;";
          } else {
            const _Some = _bind$5;
            const _r = _Some;
            const _string_builder$10 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
            const _p$50 = "R";
            _string_builder$10.val = `${_string_builder$10.val}${_p$50}`;
            _M0MPB13StringBuilder13write__objectGiE(_string_builder$10, _r);
            cr = _string_builder$10.val;
          }
          const rescue_html = ev.rescued_by_best_of_n ? "<span class=\"pill pill-good\">Rescued</span>" : "<span class=\"pill pill-bad\">Unrescued</span>";
          const _string_builder$10 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          const _p$50 = "      <tr><td><code>";
          _string_builder$10.val = `${_string_builder$10.val}${_p$50}`;
          _M0MPB13StringBuilder13write__objectGsE(_string_builder$10, _M0FP27whr77219evaltrace12escape__html(ev.arm));
          const _p$51 = "</code></td><td><code>";
          _string_builder$10.val = `${_string_builder$10.val}${_p$51}`;
          _M0MPB13StringBuilder13write__objectGsE(_string_builder$10, _M0FP27whr77219evaltrace12escape__html(ev.task_id));
          const _p$52 = "</code></td><td>R";
          _string_builder$10.val = `${_string_builder$10.val}${_p$52}`;
          _M0MPB13StringBuilder13write__objectGiE(_string_builder$10, ev.from_round);
          const _p$53 = "(";
          _string_builder$10.val = `${_string_builder$10.val}${_p$53}`;
          _M0MPB13StringBuilder13write__objectGiE(_string_builder$10, ev.from_pass);
          const _p$54 = ") &rarr; R";
          _string_builder$10.val = `${_string_builder$10.val}${_p$54}`;
          _M0MPB13StringBuilder13write__objectGiE(_string_builder$10, ev.to_round);
          const _p$55 = "(";
          _string_builder$10.val = `${_string_builder$10.val}${_p$55}`;
          _M0MPB13StringBuilder13write__objectGiE(_string_builder$10, ev.to_pass);
          const _p$56 = ")</td><td>";
          _string_builder$10.val = `${_string_builder$10.val}${_p$56}`;
          _M0MPB13StringBuilder13write__objectGsE(_string_builder$10, cr);
          const _p$57 = "</td><td>";
          _string_builder$10.val = `${_string_builder$10.val}${_p$57}`;
          _M0MPB13StringBuilder13write__objectGsE(_string_builder$10, rescue_html);
          const _p$58 = "</td><td>";
          _string_builder$10.val = `${_string_builder$10.val}${_p$58}`;
          _M0MPB13StringBuilder13write__objectGiE(_string_builder$10, ev.final_pass);
          const _p$59 = "/";
          _string_builder$10.val = `${_string_builder$10.val}${_p$59}`;
          _M0MPB13StringBuilder13write__objectGiE(_string_builder$10, ev.final_total);
          const _p$60 = "</td></tr>\n";
          _string_builder$10.val = `${_string_builder$10.val}${_p$60}`;
          const _p$61 = _string_builder$10.val;
          buf.val = `${buf.val}${_p$61}`;
          _tmp = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _p$50 = "    </tbody></table>\n";
      buf.val = `${buf.val}${_p$50}`;
      const _p$51 = "  </div>\n";
      buf.val = `${buf.val}${_p$51}`;
    }
    if (report.overfit_tasks.len > 0) {
      const _string_builder$9 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$45 = "  <h3>Candidate Drops vs Baseline (";
      _string_builder$9.val = `${_string_builder$9.val}${_p$45}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder$9, report.overfit_tasks.len);
      const _p$46 = ")</h3>\n";
      _string_builder$9.val = `${_string_builder$9.val}${_p$46}`;
      const _p$47 = _string_builder$9.val;
      buf.val = `${buf.val}${_p$47}`;
      const _p$48 = "  <ul class=\"diag-list\">\n";
      buf.val = `${buf.val}${_p$48}`;
      const _bind$2 = report.overfit_tasks;
      const _bind$3 = _bind$2.len;
      const _bind$4 = _bind$2.buf;
      let _tmp = 0;
      while (true) {
        const _ = _tmp;
        if (_ < _bind$3) {
          const ov = _bind$4[_];
          const _string_builder$10 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          const _p$49 = "    <li><code>";
          _string_builder$10.val = `${_string_builder$10.val}${_p$49}`;
          _M0MPB13StringBuilder13write__objectGsE(_string_builder$10, _M0FP27whr77219evaltrace12escape__html(ov.task_id));
          const _p$50 = "</code>: <code>";
          _string_builder$10.val = `${_string_builder$10.val}${_p$50}`;
          _M0MPB13StringBuilder13write__objectGsE(_string_builder$10, _M0FP27whr77219evaltrace12escape__html(ov.baseline_arm));
          const _p$51 = "</code> ";
          _string_builder$10.val = `${_string_builder$10.val}${_p$51}`;
          _M0MPB13StringBuilder13write__objectGiE(_string_builder$10, ov.baseline_pass);
          const _p$52 = "/";
          _string_builder$10.val = `${_string_builder$10.val}${_p$52}`;
          _M0MPB13StringBuilder13write__objectGiE(_string_builder$10, ov.total_cases);
          const _p$53 = " &rarr; <code>";
          _string_builder$10.val = `${_string_builder$10.val}${_p$53}`;
          _M0MPB13StringBuilder13write__objectGsE(_string_builder$10, _M0FP27whr77219evaltrace12escape__html(ov.candidate_arm));
          const _p$54 = "</code> ";
          _string_builder$10.val = `${_string_builder$10.val}${_p$54}`;
          _M0MPB13StringBuilder13write__objectGiE(_string_builder$10, ov.candidate_pass);
          const _p$55 = "/";
          _string_builder$10.val = `${_string_builder$10.val}${_p$55}`;
          _M0MPB13StringBuilder13write__objectGiE(_string_builder$10, ov.total_cases);
          const _p$56 = "</li>\n";
          _string_builder$10.val = `${_string_builder$10.val}${_p$56}`;
          const _p$57 = _string_builder$10.val;
          buf.val = `${buf.val}${_p$57}`;
          _tmp = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _p$49 = "  </ul>\n";
      buf.val = `${buf.val}${_p$49}`;
    }
    const _p$45 = "</section>\n\n";
    buf.val = `${buf.val}${_p$45}`;
  }
  let total_samples = 0;
  let total_omitted = 0;
  const _bind$2 = report.arms;
  const _bind$3 = _bind$2.len;
  const _bind$4 = _bind$2.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$3) {
      const arm = _bind$4[_];
      total_samples = total_samples + arm.samples.len | 0;
      if (arm.failed_cases > arm.samples.len) {
        total_omitted = total_omitted + (arm.failed_cases - arm.samples.len | 0) | 0;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  sec_no = sec_no + 1 | 0;
  const _p$41 = "<section class=\"card\">\n";
  buf.val = `${buf.val}${_p$41}`;
  const _string_builder$8 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$42 = "  <h2>";
  _string_builder$8.val = `${_string_builder$8.val}${_p$42}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder$8, sec_no);
  const _p$43 = ". Failure Triage Samples</h2>\n";
  _string_builder$8.val = `${_string_builder$8.val}${_p$43}`;
  const _p$44 = _string_builder$8.val;
  buf.val = `${buf.val}${_p$44}`;
  if (total_omitted > 0) {
    const _string_builder$9 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p$45 = "  <div class=\"notice-banner\">Showing ";
    _string_builder$9.val = `${_string_builder$9.val}${_p$45}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder$9, total_samples);
    const _p$46 = " representative failure sample(s); ";
    _string_builder$9.val = `${_string_builder$9.val}${_p$46}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder$9, total_omitted);
    const _p$47 = " additional failure(s) were omitted by <code>max_samples_per_arm</code>. Pass <code>--max-samples</code> to adjust.</div>\n";
    _string_builder$9.val = `${_string_builder$9.val}${_p$47}`;
    const _p$48 = _string_builder$9.val;
    buf.val = `${buf.val}${_p$48}`;
  }
  if (total_samples === 0) {
    const _p$45 = "  <div class=\"empty-state\">No failure samples captured.</div>\n";
    buf.val = `${buf.val}${_p$45}`;
  } else {
    const _p$45 = "  <div class=\"filter-bar no-print\">\n";
    buf.val = `${buf.val}${_p$45}`;
    const _p$46 = "    <label>Arm <select id=\"filter-arm\">\n";
    buf.val = `${buf.val}${_p$46}`;
    const _p$47 = "      <option value=\"\">All arms</option>\n";
    buf.val = `${buf.val}${_p$47}`;
    const _bind$5 = report.arms;
    const _bind$6 = _bind$5.len;
    const _bind$7 = _bind$5.buf;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$6) {
        const arm = _bind$7[_];
        if (arm.samples.len > 0) {
          const a_esc = _M0FP27whr77219evaltrace12escape__html(arm.arm);
          const _string_builder$9 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          const _p$48 = "      <option value=\"";
          _string_builder$9.val = `${_string_builder$9.val}${_p$48}`;
          _M0MPB13StringBuilder13write__objectGsE(_string_builder$9, a_esc);
          const _p$49 = "\">";
          _string_builder$9.val = `${_string_builder$9.val}${_p$49}`;
          _M0MPB13StringBuilder13write__objectGsE(_string_builder$9, a_esc);
          const _p$50 = "</option>\n";
          _string_builder$9.val = `${_string_builder$9.val}${_p$50}`;
          const _p$51 = _string_builder$9.val;
          buf.val = `${buf.val}${_p$51}`;
        }
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$48 = "    </select></label>\n";
    buf.val = `${buf.val}${_p$48}`;
    const _p$49 = "    <label>Category <select id=\"filter-cat\">\n";
    buf.val = `${buf.val}${_p$49}`;
    const _p$50 = "      <option value=\"\">All categories</option>\n";
    buf.val = `${buf.val}${_p$50}`;
    const _bind$8 = _M0MP27whr77219evaltrace15FailureCategory3all();
    const _bind$9 = _bind$8.len;
    const _bind$10 = _bind$8.buf;
    let _tmp$3 = 0;
    while (true) {
      const _ = _tmp$3;
      if (_ < _bind$9) {
        const cat = _bind$10[_];
        const code = _M0MP27whr77219evaltrace15FailureCategory4code(cat);
        const _string_builder$9 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p$51 = "      <option value=\"";
        _string_builder$9.val = `${_string_builder$9.val}${_p$51}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$9, code);
        const _p$52 = "\">";
        _string_builder$9.val = `${_string_builder$9.val}${_p$52}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$9, _M0FP27whr77219evaltrace21category__short__name(cat));
        const _p$53 = "</option>\n";
        _string_builder$9.val = `${_string_builder$9.val}${_p$53}`;
        const _p$54 = _string_builder$9.val;
        buf.val = `${buf.val}${_p$54}`;
        _tmp$3 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$51 = "    </select></label>\n";
    buf.val = `${buf.val}${_p$51}`;
    const _p$52 = "    <label class=\"grow\">Search <input id=\"filter-q\" type=\"search\" placeholder=\"Filter by task, case, rule, or excerpt...\"/></label>\n";
    buf.val = `${buf.val}${_p$52}`;
    const _string_builder$9 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p$53 = "    <span id=\"sample-counter\" class=\"counter\" aria-live=\"polite\">Showing ";
    _string_builder$9.val = `${_string_builder$9.val}${_p$53}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder$9, total_samples);
    const _p$54 = " / ";
    _string_builder$9.val = `${_string_builder$9.val}${_p$54}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder$9, total_samples);
    const _p$55 = "</span>\n";
    _string_builder$9.val = `${_string_builder$9.val}${_p$55}`;
    const _p$56 = _string_builder$9.val;
    buf.val = `${buf.val}${_p$56}`;
    const _p$57 = "  </div>\n";
    buf.val = `${buf.val}${_p$57}`;
    const _p$58 = "  <div class=\"table-wrap\">\n";
    buf.val = `${buf.val}${_p$58}`;
    const _p$59 = "    <table class=\"data-table\" id=\"samples-table\"><thead><tr><th>Line</th><th>Arm</th><th>Task / Case</th><th>Category</th><th>Matched Rule</th><th>Excerpt</th><th class=\"no-print\">Actions</th></tr></thead><tbody>\n";
    buf.val = `${buf.val}${_p$59}`;
    const _bind$11 = report.arms;
    const _bind$12 = _bind$11.len;
    const _bind$13 = _bind$11.buf;
    let _tmp$4 = 0;
    while (true) {
      const _ = _tmp$4;
      if (_ < _bind$12) {
        const arm = _bind$13[_];
        const _bind$14 = arm.samples;
        const _bind$15 = _bind$14.len;
        const _bind$16 = _bind$14.buf;
        let _tmp$5 = 0;
        while (true) {
          const _$2 = _tmp$5;
          if (_$2 < _bind$15) {
            const s = _bind$16[_$2];
            const _string_builder$10 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
            _M0MPB13StringBuilder13write__objectGsE(_string_builder$10, s.arm);
            const _p$60 = " ";
            _string_builder$10.val = `${_string_builder$10.val}${_p$60}`;
            _M0MPB13StringBuilder13write__objectGsE(_string_builder$10, s.task_id);
            const _p$61 = " ";
            _string_builder$10.val = `${_string_builder$10.val}${_p$61}`;
            _M0MPB13StringBuilder13write__objectGsE(_string_builder$10, s.case_id);
            const _p$62 = " ";
            _string_builder$10.val = `${_string_builder$10.val}${_p$62}`;
            _M0MPB13StringBuilder13write__objectGsE(_string_builder$10, _M0MP27whr77219evaltrace15FailureCategory4code(s.category));
            const _p$63 = " ";
            _string_builder$10.val = `${_string_builder$10.val}${_p$63}`;
            _M0MPB13StringBuilder13write__objectGsE(_string_builder$10, s.matched_rule);
            const _p$64 = " ";
            _string_builder$10.val = `${_string_builder$10.val}${_p$64}`;
            _M0MPB13StringBuilder13write__objectGsE(_string_builder$10, s.excerpt);
            const search_raw = _M0FP27whr77219evaltrace12ascii__lower(_string_builder$10.val);
            const copy_json = _M0FP27whr77219evaltrace12escape__html(_M0FP27whr77219evaltrace22sample__to__copy__json(s));
            const rule_json = _M0FP27whr77219evaltrace12escape__html(_M0FP27whr77219evaltrace31sample__to__rule__snippet__json(s));
            const cat_code = _M0MP27whr77219evaltrace15FailureCategory4code(s.category);
            const color = _M0FP27whr77219evaltrace15category__color(s.category);
            const _string_builder$11 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
            const _p$65 = "      <tr data-arm=\"";
            _string_builder$11.val = `${_string_builder$11.val}${_p$65}`;
            _M0MPB13StringBuilder13write__objectGsE(_string_builder$11, _M0FP27whr77219evaltrace12escape__html(s.arm));
            const _p$66 = "\" data-category=\"";
            _string_builder$11.val = `${_string_builder$11.val}${_p$66}`;
            _M0MPB13StringBuilder13write__objectGsE(_string_builder$11, cat_code);
            const _p$67 = "\" data-search=\"";
            _string_builder$11.val = `${_string_builder$11.val}${_p$67}`;
            _M0MPB13StringBuilder13write__objectGsE(_string_builder$11, _M0FP27whr77219evaltrace12escape__html(search_raw));
            const _p$68 = "\">";
            _string_builder$11.val = `${_string_builder$11.val}${_p$68}`;
            const _p$69 = _string_builder$11.val;
            buf.val = `${buf.val}${_p$69}`;
            const _string_builder$12 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
            const _p$70 = "<td>L";
            _string_builder$12.val = `${_string_builder$12.val}${_p$70}`;
            _M0MPB13StringBuilder13write__objectGiE(_string_builder$12, s.line);
            const _p$71 = "</td>";
            _string_builder$12.val = `${_string_builder$12.val}${_p$71}`;
            const _p$72 = _string_builder$12.val;
            buf.val = `${buf.val}${_p$72}`;
            const _string_builder$13 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
            const _p$73 = "<td><code>";
            _string_builder$13.val = `${_string_builder$13.val}${_p$73}`;
            _M0MPB13StringBuilder13write__objectGsE(_string_builder$13, _M0FP27whr77219evaltrace12escape__html(s.arm));
            const _p$74 = "</code></td>";
            _string_builder$13.val = `${_string_builder$13.val}${_p$74}`;
            const _p$75 = _string_builder$13.val;
            buf.val = `${buf.val}${_p$75}`;
            const _string_builder$14 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
            const _p$76 = "<td><code>";
            _string_builder$14.val = `${_string_builder$14.val}${_p$76}`;
            _M0MPB13StringBuilder13write__objectGsE(_string_builder$14, _M0FP27whr77219evaltrace12escape__html(s.task_id));
            const _p$77 = "</code><br/><span class=\"muted\">";
            _string_builder$14.val = `${_string_builder$14.val}${_p$77}`;
            _M0MPB13StringBuilder13write__objectGsE(_string_builder$14, _M0FP27whr77219evaltrace12escape__html(s.case_id));
            const _p$78 = "</span></td>";
            _string_builder$14.val = `${_string_builder$14.val}${_p$78}`;
            const _p$79 = _string_builder$14.val;
            buf.val = `${buf.val}${_p$79}`;
            const _string_builder$15 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
            const _p$80 = "<td><span class=\"cat-badge\" style=\"background:";
            _string_builder$15.val = `${_string_builder$15.val}${_p$80}`;
            _M0MPB13StringBuilder13write__objectGsE(_string_builder$15, color);
            const _p$81 = "\">";
            _string_builder$15.val = `${_string_builder$15.val}${_p$81}`;
            _M0MPB13StringBuilder13write__objectGsE(_string_builder$15, cat_code);
            const _p$82 = "</span></td>";
            _string_builder$15.val = `${_string_builder$15.val}${_p$82}`;
            const _p$83 = _string_builder$15.val;
            buf.val = `${buf.val}${_p$83}`;
            const _string_builder$16 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
            const _p$84 = "<td><code>";
            _string_builder$16.val = `${_string_builder$16.val}${_p$84}`;
            _M0MPB13StringBuilder13write__objectGsE(_string_builder$16, _M0FP27whr77219evaltrace12escape__html(s.matched_rule));
            const _p$85 = "</code></td>";
            _string_builder$16.val = `${_string_builder$16.val}${_p$85}`;
            const _p$86 = _string_builder$16.val;
            buf.val = `${buf.val}${_p$86}`;
            const _string_builder$17 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
            const _p$87 = "<td class=\"excerpt-cell\">";
            _string_builder$17.val = `${_string_builder$17.val}${_p$87}`;
            _M0MPB13StringBuilder13write__objectGsE(_string_builder$17, _M0FP27whr77219evaltrace12escape__html(s.excerpt));
            const _p$88 = "</td>";
            _string_builder$17.val = `${_string_builder$17.val}${_p$88}`;
            const _p$89 = _string_builder$17.val;
            buf.val = `${buf.val}${_p$89}`;
            const _string_builder$18 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
            const _p$90 = "<td class=\"no-print actions-cell\"><button type=\"button\" class=\"btn-sm copy-btn\" data-label=\"Copy\" data-copy=\"";
            _string_builder$18.val = `${_string_builder$18.val}${_p$90}`;
            _M0MPB13StringBuilder13write__objectGsE(_string_builder$18, copy_json);
            const _p$91 = "\" title=\"Copy failure sample JSON\" aria-label=\"Copy failure sample JSON\">Copy</button> <button type=\"button\" class=\"btn-sm copy-btn\" data-action=\"add-rule\" data-label=\"+Rule\" data-copy=\"";
            _string_builder$18.val = `${_string_builder$18.val}${_p$91}`;
            _M0MPB13StringBuilder13write__objectGsE(_string_builder$18, rule_json);
            const _p$92 = "\" title=\"Copy or inject custom --rules JSON snippet\" aria-label=\"Copy or inject custom rules JSON snippet\">+Rule</button></td>";
            _string_builder$18.val = `${_string_builder$18.val}${_p$92}`;
            const _p$93 = _string_builder$18.val;
            buf.val = `${buf.val}${_p$93}`;
            const _p$94 = "</tr>\n";
            buf.val = `${buf.val}${_p$94}`;
            _tmp$5 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _tmp$4 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$60 = "    </tbody></table>\n";
    buf.val = `${buf.val}${_p$60}`;
    const _p$61 = "  </div>\n";
    buf.val = `${buf.val}${_p$61}`;
  }
  const _p$45 = "</section>\n\n";
  buf.val = `${buf.val}${_p$45}`;
  if (report.diagnostics.len > 0) {
    sec_no = sec_no + 1 | 0;
    const _p$46 = "<section class=\"card card-warn\">\n";
    buf.val = `${buf.val}${_p$46}`;
    const _string_builder$9 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p$47 = "  <h2>";
    _string_builder$9.val = `${_string_builder$9.val}${_p$47}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder$9, sec_no);
    const _p$48 = ". Parse Diagnostics (";
    _string_builder$9.val = `${_string_builder$9.val}${_p$48}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder$9, report.diagnostics.len);
    const _p$49 = ")</h2>\n";
    _string_builder$9.val = `${_string_builder$9.val}${_p$49}`;
    const _p$50 = _string_builder$9.val;
    buf.val = `${buf.val}${_p$50}`;
    const _p$51 = "  <ul class=\"diag-list\">\n";
    buf.val = `${buf.val}${_p$51}`;
    const _bind$5 = report.diagnostics;
    const _bind$6 = _bind$5.len;
    const _bind$7 = _bind$5.buf;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$6) {
        const d = _bind$7[_];
        const _string_builder$10 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p$52 = "    <li><strong>Line ";
        _string_builder$10.val = `${_string_builder$10.val}${_p$52}`;
        _M0MPB13StringBuilder13write__objectGiE(_string_builder$10, d.line);
        const _p$53 = "</strong>: ";
        _string_builder$10.val = `${_string_builder$10.val}${_p$53}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$10, _M0FP27whr77219evaltrace12escape__html(d.message));
        const _p$54 = " &mdash; <code>";
        _string_builder$10.val = `${_string_builder$10.val}${_p$54}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$10, _M0FP27whr77219evaltrace12escape__html(d.raw_excerpt));
        const _p$55 = "</code></li>\n";
        _string_builder$10.val = `${_string_builder$10.val}${_p$55}`;
        const _p$56 = _string_builder$10.val;
        buf.val = `${buf.val}${_p$56}`;
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$52 = "  </ul>\n";
    buf.val = `${buf.val}${_p$52}`;
    const _p$53 = "</section>\n\n";
    buf.val = `${buf.val}${_p$53}`;
  }
  const _string_builder$9 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$46 = "<footer class=\"footer\">Generated offline by <strong>evaltrace v";
  _string_builder$9.val = `${_string_builder$9.val}${_p$46}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$9, _M0FP27whr77219evaltrace12escape__html("0.2.0"));
  const _p$47 = "</strong> (pure MoonBit, zero external dependencies).</footer>\n";
  _string_builder$9.val = `${_string_builder$9.val}${_p$47}`;
  const _p$48 = _string_builder$9.val;
  buf.val = `${buf.val}${_p$48}`;
  return buf.val;
}
function _M0FP27whr77219evaltrace20render__html_2einner(report, verdict, title) {
  let effective_title;
  const _bind = _M0MPC16string6String4trim(title, undefined);
  if ((_bind.end - _bind.start | 0) > 0) {
    effective_title = _M0MPC16string10StringView9to__owned(_M0MPC16string6String4trim(title, undefined));
  } else {
    effective_title = "EvalTrace Audit Report";
  }
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n";
  buf.val = `${buf.val}${_p}`;
  const _p$2 = "  <meta charset=\"UTF-8\"/>\n";
  buf.val = `${buf.val}${_p$2}`;
  const _p$3 = "  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"/>\n";
  buf.val = `${buf.val}${_p$3}`;
  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$4 = "  <title>";
  _string_builder.val = `${_string_builder.val}${_p$4}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP27whr77219evaltrace12escape__html(effective_title));
  const _p$5 = "</title>\n";
  _string_builder.val = `${_string_builder.val}${_p$5}`;
  const _p$6 = _string_builder.val;
  buf.val = `${buf.val}${_p$6}`;
  const _p$7 = "  <style>\n";
  buf.val = `${buf.val}${_p$7}`;
  const _p$8 = ":root {\n  --bg: #f8fafc;\n  --surface: #ffffff;\n  --surface-alt: #f1f5f9;\n  --text: #0f172a;\n  --muted: #475569;\n  --border: #e2e8f0;\n  --accent: #2563eb;\n  --good-bg: #dcfce7;\n  --good-fg: #166534;\n  --bad-bg: #fee2e2;\n  --bad-fg: #991b1b;\n  --warn-bg: #fef3c7;\n  --warn-fg: #92400e;\n  --track: #e2e8f0;\n  --grid: #cbd5e1;\n  --whisker: #0f172a;\n}\n@media screen and (prefers-color-scheme: dark) {\n  :root:not([data-theme=\"light\"]) {\n    --bg: #0b1120;\n    --surface: #111827;\n    --surface-alt: #1e293b;\n    --text: #f1f5f9;\n    --muted: #94a3b8;\n    --border: #334155;\n    --accent: #60a5fa;\n    --good-bg: #052e16;\n    --good-fg: #86efac;\n    --bad-bg: #450a0a;\n    --bad-fg: #fca5a5;\n    --warn-bg: #451a03;\n    --warn-fg: #fcd34d;\n    --track: #1e293b;\n    --grid: #334155;\n    --whisker: #e2e8f0;\n  }\n}\n[data-theme=\"dark\"] {\n  --bg: #0b1120;\n  --surface: #111827;\n  --surface-alt: #1e293b;\n  --text: #f1f5f9;\n  --muted: #94a3b8;\n  --border: #334155;\n  --accent: #60a5fa;\n  --good-bg: #052e16;\n  --good-fg: #86efac;\n  --bad-bg: #450a0a;\n  --bad-fg: #fca5a5;\n  --warn-bg: #451a03;\n  --warn-fg: #fcd34d;\n  --track: #1e293b;\n  --grid: #334155;\n  --whisker: #e2e8f0;\n}\n* { box-sizing: border-box; }\nbody {\n  margin: 0;\n  padding: 24px 16px 48px;\n  background: var(--bg);\n  color: var(--text);\n  font-family: -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif;\n  line-height: 1.5;\n}\n.container { max-width: 1120px; margin: 0 auto; }\ncode {\n  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;\n  font-size: 0.9em;\n  background: var(--surface-alt);\n  padding: 1px 5px;\n  border-radius: 4px;\n}\n.topbar {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 12px;\n  flex-wrap: wrap;\n  margin-bottom: 20px;\n}\n.topbar-left { display: flex; align-items: center; gap: 12px; flex-wrap: wrap; }\n.topbar h1 { margin: 0; font-size: 1.5rem; }\n.brand-pill {\n  background: var(--accent);\n  color: #ffffff;\n  font-size: 0.78rem;\n  font-weight: 700;\n  padding: 3px 10px;\n  border-radius: 999px;\n}\n.btn, .btn-sm {\n  background: var(--surface);\n  color: var(--text);\n  border: 1px solid var(--border);\n  border-radius: 6px;\n  cursor: pointer;\n  font-size: 0.85rem;\n  padding: 6px 12px;\n}\n.btn-sm { font-size: 0.76rem; padding: 3px 8px; }\n.btn:hover, .btn-sm:hover { border-color: var(--accent); color: var(--accent); }\n.gate-banner {\n  border-radius: 10px;\n  padding: 14px 18px;\n  margin-bottom: 18px;\n  border: 1px solid var(--border);\n}\n.gate-pass { background: var(--good-bg); color: var(--good-fg); border-color: #22c55e; }\n.gate-fail { background: var(--bad-bg); color: var(--bad-fg); border-color: #ef4444; }\n.gate-head { display: flex; align-items: center; gap: 12px; flex-wrap: wrap; }\n.gate-badge { font-weight: 800; letter-spacing: 0.04em; font-size: 0.95rem; }\n.gate-meta { font-size: 0.9rem; }\n.gate-note { margin: 8px 0 0; font-size: 0.9rem; }\n.kpi-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));\n  gap: 12px;\n  margin-bottom: 20px;\n}\n.kpi-card {\n  background: var(--surface);\n  border: 1px solid var(--border);\n  border-radius: 10px;\n  padding: 14px 16px;\n}\n.kpi-label { font-size: 0.8rem; color: var(--muted); text-transform: uppercase; letter-spacing: 0.04em; }\n.kpi-value { font-size: 1.65rem; font-weight: 700; margin: 4px 0; }\n.kpi-sub { font-size: 0.82rem; color: var(--muted); }\n.text-danger { color: #dc2626; }\n.text-good { color: var(--good-fg); }\n.card {\n  background: var(--surface);\n  border: 1px solid var(--border);\n  border-radius: 10px;\n  padding: 18px 20px;\n  margin-bottom: 18px;\n}\n.card-warn { border-color: #f59e0b; }\n.card h2 { margin: 0 0 14px; font-size: 1.15rem; }\n.card h3 { margin: 16px 0 10px; font-size: 0.98rem; color: var(--muted); }\n.chart-svg { width: 100%; height: auto; display: block; margin-bottom: 14px; }\n.grid-line { stroke: var(--grid); stroke-width: 1; stroke-dasharray: 3 3; }\n.zero-axis { stroke: var(--whisker); stroke-width: 1.5; }\n.axis-label { fill: var(--muted); font-size: 11px; }\n.row-label { fill: var(--text); font-size: 12px; font-weight: 600; }\n.val-label { fill: var(--text); font-size: 11.5px; font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; }\n.bar-track { fill: var(--track); }\n.ci-whisker { stroke: var(--whisker); stroke-width: 1.8; }\n.ci-dot { fill: var(--surface); stroke: var(--whisker); stroke-width: 1.8; }\n.zero-fail-bar { fill: var(--good-bg); stroke: #22c55e; stroke-width: 1; }\n.zero-fail-text { fill: var(--good-fg); font-size: 11.5px; font-weight: 600; }\n.seg-label { fill: #ffffff; font-size: 11px; font-weight: 700; }\n.legend-row { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 10px; font-size: 0.82rem; color: var(--muted); }\n.legend-item { display: inline-flex; align-items: center; gap: 5px; cursor: pointer; padding: 2px 7px; border-radius: 5px; border: 1px solid transparent; user-select: none; }\n.legend-item:hover, .legend-item.is-active { border-color: var(--accent); color: var(--text); background: var(--surface-alt); }\n.swatch { width: 10px; height: 10px; border-radius: 2px; display: inline-block; }\n.stat-pills { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 12px; }\n.pill {\n  display: inline-block;\n  padding: 3px 9px;\n  border-radius: 999px;\n  font-size: 0.8rem;\n  font-weight: 600;\n  background: var(--surface-alt);\n  color: var(--text);\n}\n.pill-good { background: var(--good-bg); color: var(--good-fg); }\n.pill-bad { background: var(--bad-bg); color: var(--bad-fg); }\n.cat-badge {\n  display: inline-block;\n  color: #ffffff;\n  font-size: 0.72rem;\n  font-weight: 700;\n  padding: 2px 7px;\n  border-radius: 4px;\n  white-space: nowrap;\n}\n.table-wrap { overflow-x: auto; }\n.data-table { width: 100%; border-collapse: collapse; font-size: 0.86rem; }\n.data-table th, .data-table td {\n  text-align: left;\n  padding: 8px 10px;\n  border-bottom: 1px solid var(--border);\n  vertical-align: top;\n}\n.data-table th { background: var(--surface-alt); font-weight: 600; white-space: nowrap; }\n.excerpt-cell { max-width: 340px; word-break: break-word; font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; font-size: 0.8rem; }\n.actions-cell { white-space: nowrap; }\n.muted { color: var(--muted); font-size: 0.82rem; }\n.filter-bar { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; margin-bottom: 12px; }\n.filter-bar label { display: flex; align-items: center; gap: 6px; font-size: 0.84rem; color: var(--muted); }\n.filter-bar label.grow { flex: 1 1 220px; }\n.filter-bar select, .filter-bar input {\n  background: var(--surface);\n  color: var(--text);\n  border: 1px solid var(--border);\n  border-radius: 6px;\n  padding: 5px 8px;\n  font-size: 0.84rem;\n}\n.filter-bar input { width: 100%; }\n.counter { font-size: 0.82rem; color: var(--muted); margin-left: auto; }\n.notice-banner {\n  background: var(--warn-bg);\n  color: var(--warn-fg);\n  border-radius: 8px;\n  padding: 10px 14px;\n  margin-bottom: 12px;\n  font-size: 0.86rem;\n}\n.hint-note { font-size: 0.84rem; color: var(--muted); margin: 0 0 8px; }\n.empty-state { padding: 18px; text-align: center; color: var(--muted); background: var(--surface-alt); border-radius: 8px; }\n.diag-list { margin: 8px 0 0; padding-left: 20px; font-size: 0.88rem; }\n.diag-list li { margin-bottom: 4px; }\n.footer { text-align: center; font-size: 0.82rem; color: var(--muted); margin-top: 24px; }\n@media print {\n  :root, :root[data-theme=\"dark\"], :root:not([data-theme=\"light\"]) {\n    --bg: #ffffff;\n    --surface: #ffffff;\n    --surface-alt: #f8fafc;\n    --text: #0f172a;\n    --muted: #475569;\n    --border: #cbd5e1;\n    --accent: #2563eb;\n    --good-bg: #dcfce7;\n    --good-fg: #166534;\n    --bad-bg: #fee2e2;\n    --bad-fg: #991b1b;\n    --warn-bg: #fef3c7;\n    --warn-fg: #92400e;\n    --track: #e2e8f0;\n    --grid: #cbd5e1;\n    --whisker: #0f172a;\n  }\n  body { padding: 0; background: #ffffff; -webkit-print-color-adjust: exact; print-color-adjust: exact; }\n  .no-print { display: none !important; }\n  .kpi-card, .gate-banner, .chart-svg, tr { break-inside: avoid; }\n}";
  buf.val = `${buf.val}${_p$8}`;
  const _p$9 = "\n  </style>\n</head>\n<body>\n<main class=\"container\">\n";
  buf.val = `${buf.val}${_p$9}`;
  const _p$10 = _M0FP27whr77219evaltrace18render__html__body(report, verdict, effective_title);
  buf.val = `${buf.val}${_p$10}`;
  const _p$11 = "</main>\n<script>\n";
  buf.val = `${buf.val}${_p$11}`;
  const _p$12 = "(function () {\n  var root = document.documentElement;\n  try {\n    var saved = localStorage.getItem(\"evaltrace-theme\");\n    if (saved === \"dark\" || saved === \"light\") {\n      root.setAttribute(\"data-theme\", saved);\n    }\n  } catch (_) {}\n  var toggle = document.getElementById(\"theme-toggle\");\n  var isEmbedded = false;\n  try { isEmbedded = window.self !== window.top; } catch (_) { isEmbedded = true; }\n  if (isEmbedded && toggle) { toggle.hidden = true; }\n  var syncToggle = function () {\n    if (!toggle) return;\n    var current = root.getAttribute(\"data-theme\");\n    var prefersDark = window.matchMedia && window.matchMedia(\"(prefers-color-scheme: dark)\").matches;\n    var isDark = current ? current === \"dark\" : prefersDark;\n    toggle.setAttribute(\"aria-pressed\", isDark ? \"true\" : \"false\");\n  };\n  syncToggle();\n  window.addEventListener(\"message\", function (ev) {\n    var data = ev && ev.data;\n    if (data && data.type === \"evaltrace-set-theme\" && (data.theme === \"light\" || data.theme === \"dark\")) {\n      root.setAttribute(\"data-theme\", data.theme);\n      syncToggle();\n    }\n  });\n  if (toggle) {\n    toggle.addEventListener(\"click\", function () {\n      var current = root.getAttribute(\"data-theme\");\n      var prefersDark = window.matchMedia && window.matchMedia(\"(prefers-color-scheme: dark)\").matches;\n      var isDark = current ? current === \"dark\" : prefersDark;\n      var next = isDark ? \"light\" : \"dark\";\n      root.setAttribute(\"data-theme\", next);\n      try { localStorage.setItem(\"evaltrace-theme\", next); } catch (_) {}\n      syncToggle();\n    });\n  }\n  var armSel = document.getElementById(\"filter-arm\");\n  var catSel = document.getElementById(\"filter-cat\");\n  var qInput = document.getElementById(\"filter-q\");\n  var counter = document.getElementById(\"sample-counter\");\n  var table = document.getElementById(\"samples-table\");\n  if (table && armSel && catSel && qInput) {\n    var rows = Array.prototype.slice.call(table.querySelectorAll(\"tbody tr\"));\n    var applyFilter = function () {\n      var a = armSel.value;\n      var c = catSel.value;\n      var q = qInput.value.trim().toLowerCase();\n      var shown = 0;\n      for (var i = 0; i < rows.length; i++) {\n        var tr = rows[i];\n        var okA = !a || tr.getAttribute(\"data-arm\") === a;\n        var okC = !c || tr.getAttribute(\"data-category\") === c;\n        var okQ = !q || (tr.getAttribute(\"data-search\") || \"\").toLowerCase().indexOf(q) !== -1;\n        var visible = okA && okC && okQ;\n        tr.hidden = !visible;\n        if (visible) shown++;\n      }\n      if (counter) counter.textContent = \"Showing \" + shown + \" / \" + rows.length;\n    };\n    var syncLegendActive = function () {\n      var legends = document.querySelectorAll(\".legend-item[data-filter-cat]\");\n      for (var k = 0; k < legends.length; k++) {\n        var code = legends[k].getAttribute(\"data-filter-cat\");\n        if (catSel.value && catSel.value === code) {\n          legends[k].classList.add(\"is-active\");\n        } else {\n          legends[k].classList.remove(\"is-active\");\n        }\n      }\n    };\n    var origApply = applyFilter;\n    applyFilter = function () {\n      origApply();\n      syncLegendActive();\n    };\n    armSel.addEventListener(\"change\", applyFilter);\n    catSel.addEventListener(\"change\", applyFilter);\n    qInput.addEventListener(\"input\", applyFilter);\n    var legends = document.querySelectorAll(\".legend-item[data-filter-cat]\");\n    for (var m = 0; m < legends.length; m++) {\n      (function (item) {\n        var activate = function () {\n          var code = item.getAttribute(\"data-filter-cat\") || \"\";\n          catSel.value = (catSel.value === code) ? \"\" : code;\n          applyFilter();\n          table.scrollIntoView({ behavior: \"smooth\", block: \"nearest\" });\n        };\n        item.addEventListener(\"click\", activate);\n        item.addEventListener(\"keydown\", function (ev) {\n          if (ev.key === \"Enter\" || ev.key === \" \") {\n            ev.preventDefault();\n            activate();\n          }\n        });\n      })(legends[m]);\n    }\n  }\n  function fallbackCopy(text, done) {\n    try {\n      var ta = document.createElement(\"textarea\");\n      ta.value = text;\n      ta.style.position = \"fixed\";\n      ta.style.opacity = \"0\";\n      document.body.appendChild(ta);\n      ta.select();\n      var ok = document.execCommand(\"copy\");\n      document.body.removeChild(ta);\n      done(ok);\n    } catch (_) {\n      done(false);\n    }\n  }\n  function copyText(text, btn) {\n    var orig = btn.getAttribute(\"data-label\") || \"Copy\";\n    if (btn._copyTimer) {\n      window.clearTimeout(btn._copyTimer);\n    }\n    var done = function (ok) {\n      btn.textContent = ok ? \"Copied\" : \"Failed\";\n      btn._copyTimer = window.setTimeout(function () {\n        btn.textContent = orig;\n        btn._copyTimer = null;\n      }, 1200);\n    };\n    if (navigator.clipboard && navigator.clipboard.writeText) {\n      navigator.clipboard.writeText(text).then(function () { done(true); }, function () { fallbackCopy(text, done); });\n      return;\n    }\n    fallbackCopy(text, done);\n  }\n  var buttons = document.querySelectorAll(\".copy-btn\");\n  for (var j = 0; j < buttons.length; j++) {\n    buttons[j].addEventListener(\"click\", function () {\n      var payload = this.getAttribute(\"data-copy\") || \"\";\n      var isAddRule = this.getAttribute(\"data-action\") === \"add-rule\";\n      if (isEmbedded && isAddRule) {\n        try {\n          window.parent.postMessage({ type: \"evaltrace-add-rule\", ruleJson: payload }, \"*\");\n        } catch (_) {}\n      }\n      copyText(payload, this);\n    });\n  }\n})();";
  buf.val = `${buf.val}${_p$12}`;
  const _p$13 = "\n</script>\n</body>\n</html>\n";
  buf.val = `${buf.val}${_p$13}`;
  return buf.val;
}
function _M0FP27whr77219evaltrace16escape__md__cell(s) {
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _bind = s.length;
  let _tmp = 0;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$2 = s.charCodeAt(_string_index);
        if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind) {
          const _bind$3 = s.charCodeAt(_string_index + 1 | 0);
          if (_bind$3 >= 56320 && _bind$3 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$2;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$2;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      const code = _decoded_char;
      if (_decoded_char === 124) {
        const _p = "\\|";
        buf.val = `${buf.val}${_p}`;
      } else {
        if (_decoded_char === 96) {
          _M0IPB13StringBuilderPB6Logger11write__char(buf, 39);
        } else {
          if (_decoded_char === 10 || (_decoded_char === 13 || _decoded_char === 9)) {
            _M0IPB13StringBuilderPB6Logger11write__char(buf, 32);
          } else {
            if (code < 32 || code === 127) {
            } else {
              _M0IPB13StringBuilderPB6Logger11write__char(buf, _decoded_char);
            }
          }
        }
      }
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  return buf.val;
}
function _M0FP27whr77219evaltrace24render__markdown_2einner(report, verdict) {
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "# EvalTrace Audit Report\n\n";
  buf.val = `${buf.val}${_p}`;
  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$2 = "- **Records parsed**: ";
  _string_builder.val = `${_string_builder.val}${_p$2}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder, report.total_records);
  const _p$3 = " (non-empty lines: ";
  _string_builder.val = `${_string_builder.val}${_p$3}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder, report.total_lines);
  const _p$4 = ", parse errors: ";
  _string_builder.val = `${_string_builder.val}${_p$4}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder, report.parse_error_count);
  const _p$5 = ")\n";
  _string_builder.val = `${_string_builder.val}${_p$5}`;
  const _p$6 = _string_builder.val;
  buf.val = `${buf.val}${_p$6}`;
  const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$7 = "- **Overall cases**: ";
  _string_builder$2.val = `${_string_builder$2.val}${_p$7}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder$2, report.overall_passed);
  const _p$8 = "/";
  _string_builder$2.val = `${_string_builder$2.val}${_p$8}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder$2, report.overall_cases);
  const _p$9 = " passed (";
  _string_builder$2.val = `${_string_builder$2.val}${_p$9}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _M0FP27whr77219evaltrace11format__pct(report.overall_pass_rate));
  const _p$10 = "), **";
  _string_builder$2.val = `${_string_builder$2.val}${_p$10}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder$2, report.overall_failed);
  const _p$11 = "** failed\n";
  _string_builder$2.val = `${_string_builder$2.val}${_p$11}`;
  const _p$12 = _string_builder$2.val;
  buf.val = `${buf.val}${_p$12}`;
  if (verdict === undefined) {
  } else {
    const _Some = verdict;
    const _v = _Some;
    const badge = _v.passed ? "PASS" : "FAIL";
    const _bind = _v.evaluated_arm;
    let arm_txt;
    if (_bind === undefined) {
      arm_txt = "";
    } else {
      const _Some$2 = _bind;
      const _a = _Some$2;
      const _string_builder$3 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$13 = " on arm `";
      _string_builder$3.val = `${_string_builder$3.val}${_p$13}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _a);
      const _p$14 = "`";
      _string_builder$3.val = `${_string_builder$3.val}${_p$14}`;
      arm_txt = _string_builder$3.val;
    }
    const _string_builder$3 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p$13 = "- **CI Gate Verdict**: **";
    _string_builder$3.val = `${_string_builder$3.val}${_p$13}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, badge);
    const _p$14 = "**";
    _string_builder$3.val = `${_string_builder$3.val}${_p$14}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, arm_txt);
    const _p$15 = " (";
    _string_builder$3.val = `${_string_builder$3.val}${_p$15}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder$3, _v.checked_rules);
    const _p$16 = " rules checked, ";
    _string_builder$3.val = `${_string_builder$3.val}${_p$16}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder$3, _v.violations.len);
    const _p$17 = " violations)\n";
    _string_builder$3.val = `${_string_builder$3.val}${_p$17}`;
    const _p$18 = _string_builder$3.val;
    buf.val = `${buf.val}${_p$18}`;
  }
  const _p$13 = "\n";
  buf.val = `${buf.val}${_p$13}`;
  const _p$14 = "## 1. Arm Summary\n\n";
  buf.val = `${buf.val}${_p$14}`;
  const _p$15 = "| Arm | Cases Passed | Pass Rate (95% Wilson CI) | Full-Pass Tasks | Avg Calls | Tokens / Cost | Avg / P50 / P95 Latency |\n";
  buf.val = `${buf.val}${_p$15}`;
  const _p$16 = "|---|---|---|---|---|---|---|\n";
  buf.val = `${buf.val}${_p$16}`;
  const _bind = report.arms;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const arm = _bind$3[_];
      const ci_lo = _M0FP27whr77219evaltrace11format__pct(arm.pass_rate_ci95.lower);
      const ci_hi = _M0FP27whr77219evaltrace11format__pct(arm.pass_rate_ci95.upper);
      const avg_l = _M0FP27whr77219evaltrace13format__fixed(arm.avg_latency_sec, 1);
      const p50_l = _M0FP27whr77219evaltrace13format__fixed(arm.p50_latency_sec, 1);
      const p95_l = _M0FP27whr77219evaltrace13format__fixed(arm.p95_latency_sec, 1);
      let cost_col;
      if (arm.total_tokens > 0 || arm.total_cost_usd > 0) {
        const _string_builder$3 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        _M0MPB13StringBuilder13write__objectGiE(_string_builder$3, arm.total_tokens);
        const _p$17 = " / $";
        _string_builder$3.val = `${_string_builder$3.val}${_p$17}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _M0FP27whr77219evaltrace13format__fixed(arm.total_cost_usd, 4));
        cost_col = _string_builder$3.val;
      } else {
        cost_col = "—";
      }
      const _string_builder$3 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$17 = "| `";
      _string_builder$3.val = `${_string_builder$3.val}${_p$17}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _M0FP27whr77219evaltrace16escape__md__cell(arm.arm));
      const _p$18 = "` | ";
      _string_builder$3.val = `${_string_builder$3.val}${_p$18}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder$3, arm.passed_cases);
      const _p$19 = "/";
      _string_builder$3.val = `${_string_builder$3.val}${_p$19}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder$3, arm.total_cases);
      const _p$20 = " | **";
      _string_builder$3.val = `${_string_builder$3.val}${_p$20}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _M0FP27whr77219evaltrace11format__pct(arm.pass_rate));
      const _p$21 = "** [";
      _string_builder$3.val = `${_string_builder$3.val}${_p$21}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, ci_lo);
      const _p$22 = ", ";
      _string_builder$3.val = `${_string_builder$3.val}${_p$22}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, ci_hi);
      const _p$23 = "] | ";
      _string_builder$3.val = `${_string_builder$3.val}${_p$23}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder$3, arm.full_pass_tasks);
      const _p$24 = "/";
      _string_builder$3.val = `${_string_builder$3.val}${_p$24}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder$3, arm.total_tasks);
      const _p$25 = " (";
      _string_builder$3.val = `${_string_builder$3.val}${_p$25}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _M0FP27whr77219evaltrace11format__pct(arm.task_pass_rate));
      const _p$26 = ") | ";
      _string_builder$3.val = `${_string_builder$3.val}${_p$26}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _M0FP27whr77219evaltrace13format__fixed(arm.avg_llm_calls, 1));
      const _p$27 = " | ";
      _string_builder$3.val = `${_string_builder$3.val}${_p$27}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, cost_col);
      const _p$28 = " | ";
      _string_builder$3.val = `${_string_builder$3.val}${_p$28}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, avg_l);
      const _p$29 = "s / ";
      _string_builder$3.val = `${_string_builder$3.val}${_p$29}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, p50_l);
      const _p$30 = "s / ";
      _string_builder$3.val = `${_string_builder$3.val}${_p$30}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, p95_l);
      const _p$31 = "s |\n";
      _string_builder$3.val = `${_string_builder$3.val}${_p$31}`;
      const _p$32 = _string_builder$3.val;
      buf.val = `${buf.val}${_p$32}`;
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p$17 = "\n";
  buf.val = `${buf.val}${_p$17}`;
  const _p$18 = "## 2. Deterministic Failure Attribution\n\n";
  buf.val = `${buf.val}${_p$18}`;
  const _p$19 = "| Arm | Failed | E1 Path/Input | E2 Overfit | E3 Logic/Boundary | E4 Runtime/Syntax | E5 Tool/Timeout | E6 Harness |\n";
  buf.val = `${buf.val}${_p$19}`;
  const _p$20 = "|---|---|---|---|---|---|---|---|\n";
  buf.val = `${buf.val}${_p$20}`;
  const _bind$4 = report.arms;
  const _bind$5 = _bind$4.len;
  const _bind$6 = _bind$4.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$5) {
      const arm = _bind$6[_];
      const _string_builder$3 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$21 = "| `";
      _string_builder$3.val = `${_string_builder$3.val}${_p$21}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _M0FP27whr77219evaltrace16escape__md__cell(arm.arm));
      const _p$22 = "` | ";
      _string_builder$3.val = `${_string_builder$3.val}${_p$22}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder$3, arm.failed_cases);
      const _p$23 = " | ";
      _string_builder$3.val = `${_string_builder$3.val}${_p$23}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder$3, _M0FP27whr77219evaltrace19category__count__of(arm.category_counts, 0));
      const _p$24 = " | ";
      _string_builder$3.val = `${_string_builder$3.val}${_p$24}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder$3, _M0FP27whr77219evaltrace19category__count__of(arm.category_counts, 1));
      const _p$25 = " | ";
      _string_builder$3.val = `${_string_builder$3.val}${_p$25}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder$3, _M0FP27whr77219evaltrace19category__count__of(arm.category_counts, 2));
      const _p$26 = " | ";
      _string_builder$3.val = `${_string_builder$3.val}${_p$26}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder$3, _M0FP27whr77219evaltrace19category__count__of(arm.category_counts, 3));
      const _p$27 = " | ";
      _string_builder$3.val = `${_string_builder$3.val}${_p$27}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder$3, _M0FP27whr77219evaltrace19category__count__of(arm.category_counts, 4));
      const _p$28 = " | ";
      _string_builder$3.val = `${_string_builder$3.val}${_p$28}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder$3, _M0FP27whr77219evaltrace19category__count__of(arm.category_counts, 5));
      const _p$29 = " |\n";
      _string_builder$3.val = `${_string_builder$3.val}${_p$29}`;
      const _p$30 = _string_builder$3.val;
      buf.val = `${buf.val}${_p$30}`;
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p$21 = "\n";
  buf.val = `${buf.val}${_p$21}`;
  const _p$22 = "### Global Failure Share\n\n";
  buf.val = `${buf.val}${_p$22}`;
  const _p$23 = "| Category | Description | Count | Share |\n";
  buf.val = `${buf.val}${_p$23}`;
  const _p$24 = "|---|---|---|---|\n";
  buf.val = `${buf.val}${_p$24}`;
  const _bind$7 = report.overall_categories;
  const _bind$8 = _bind$7.len;
  const _bind$9 = _bind$7.buf;
  let _tmp$3 = 0;
  while (true) {
    const _ = _tmp$3;
    if (_ < _bind$8) {
      const item = _bind$9[_];
      if (item.count > 0) {
        const _string_builder$3 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p$25 = "| `";
        _string_builder$3.val = `${_string_builder$3.val}${_p$25}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _M0MP27whr77219evaltrace15FailureCategory4code(item.category));
        const _p$26 = "` | ";
        _string_builder$3.val = `${_string_builder$3.val}${_p$26}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _M0MP27whr77219evaltrace15FailureCategory5label(item.category));
        const _p$27 = " | ";
        _string_builder$3.val = `${_string_builder$3.val}${_p$27}`;
        _M0MPB13StringBuilder13write__objectGiE(_string_builder$3, item.count);
        const _p$28 = " | ";
        _string_builder$3.val = `${_string_builder$3.val}${_p$28}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _M0FP27whr77219evaltrace13format__fixed(item.share_pct, 1));
        const _p$29 = "% |\n";
        _string_builder$3.val = `${_string_builder$3.val}${_p$29}`;
        const _p$30 = _string_builder$3.val;
        buf.val = `${buf.val}${_p$30}`;
      }
      _tmp$3 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (report.overall_failed === 0) {
    const _p$25 = "| — | No failures observed | 0 | 0.0% |\n";
    buf.val = `${buf.val}${_p$25}`;
  }
  const _p$25 = "\n";
  buf.val = `${buf.val}${_p$25}`;
  let has_samples = false;
  const _bind$10 = report.arms;
  const _bind$11 = _bind$10.len;
  const _bind$12 = _bind$10.buf;
  let _tmp$4 = 0;
  while (true) {
    const _ = _tmp$4;
    if (_ < _bind$11) {
      const arm = _bind$12[_];
      if (arm.samples.len > 0) {
        has_samples = true;
        break;
      }
      _tmp$4 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (has_samples) {
    const _p$26 = "### Failure Triage Samples\n\n";
    buf.val = `${buf.val}${_p$26}`;
    const _p$27 = "| Line | Arm | Task | Case | Category | Matched Rule | Excerpt |\n";
    buf.val = `${buf.val}${_p$27}`;
    const _p$28 = "|---|---|---|---|---|---|---|\n";
    buf.val = `${buf.val}${_p$28}`;
    const _bind$13 = report.arms;
    const _bind$14 = _bind$13.len;
    const _bind$15 = _bind$13.buf;
    let _tmp$5 = 0;
    while (true) {
      const _ = _tmp$5;
      if (_ < _bind$14) {
        const arm = _bind$15[_];
        const _bind$16 = arm.samples;
        const _bind$17 = _bind$16.len;
        const _bind$18 = _bind$16.buf;
        let _tmp$6 = 0;
        while (true) {
          const _$2 = _tmp$6;
          if (_$2 < _bind$17) {
            const s = _bind$18[_$2];
            const _string_builder$3 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
            const _p$29 = "| ";
            _string_builder$3.val = `${_string_builder$3.val}${_p$29}`;
            _M0MPB13StringBuilder13write__objectGiE(_string_builder$3, s.line);
            const _p$30 = " | `";
            _string_builder$3.val = `${_string_builder$3.val}${_p$30}`;
            _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _M0FP27whr77219evaltrace16escape__md__cell(s.arm));
            const _p$31 = "` | `";
            _string_builder$3.val = `${_string_builder$3.val}${_p$31}`;
            _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _M0FP27whr77219evaltrace16escape__md__cell(s.task_id));
            const _p$32 = "` | `";
            _string_builder$3.val = `${_string_builder$3.val}${_p$32}`;
            _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _M0FP27whr77219evaltrace16escape__md__cell(s.case_id));
            const _p$33 = "` | `";
            _string_builder$3.val = `${_string_builder$3.val}${_p$33}`;
            _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _M0MP27whr77219evaltrace15FailureCategory4code(s.category));
            const _p$34 = "` | `";
            _string_builder$3.val = `${_string_builder$3.val}${_p$34}`;
            _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _M0FP27whr77219evaltrace16escape__md__cell(s.matched_rule));
            const _p$35 = "` | ";
            _string_builder$3.val = `${_string_builder$3.val}${_p$35}`;
            _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _M0FP27whr77219evaltrace16escape__md__cell(s.excerpt));
            const _p$36 = " |\n";
            _string_builder$3.val = `${_string_builder$3.val}${_p$36}`;
            const _p$37 = _string_builder$3.val;
            buf.val = `${buf.val}${_p$37}`;
            _tmp$6 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _tmp$5 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$29 = "\n";
    buf.val = `${buf.val}${_p$29}`;
  }
  const _bind$13 = report.comparison;
  if (_bind$13 === undefined) {
  } else {
    const _Some = _bind$13;
    const _cmp = _Some;
    const _string_builder$3 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p$26 = "## 3. Pairwise Ablation Diff (`";
    _string_builder$3.val = `${_string_builder$3.val}${_p$26}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _cmp.baseline_arm);
    const _p$27 = "` -> `";
    _string_builder$3.val = `${_string_builder$3.val}${_p$27}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _cmp.candidate_arm);
    const _p$28 = "`)\n\n";
    _string_builder$3.val = `${_string_builder$3.val}${_p$28}`;
    const _p$29 = _string_builder$3.val;
    buf.val = `${buf.val}${_p$29}`;
    const _string_builder$4 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p$30 = "- **Shared tasks**: ";
    _string_builder$4.val = `${_string_builder$4.val}${_p$30}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder$4, _cmp.shared_tasks);
    const _p$31 = " (Improved: **";
    _string_builder$4.val = `${_string_builder$4.val}${_p$31}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder$4, _cmp.improved_tasks);
    const _p$32 = "**, Regressed: **";
    _string_builder$4.val = `${_string_builder$4.val}${_p$32}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder$4, _cmp.regressed_tasks);
    const _p$33 = "**, Unchanged: ";
    _string_builder$4.val = `${_string_builder$4.val}${_p$33}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder$4, _cmp.unchanged_tasks);
    const _p$34 = ")\n";
    _string_builder$4.val = `${_string_builder$4.val}${_p$34}`;
    const _p$35 = _string_builder$4.val;
    buf.val = `${buf.val}${_p$35}`;
    const _string_builder$5 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p$36 = "- **Net case delta**: **";
    _string_builder$5.val = `${_string_builder$5.val}${_p$36}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder$5, _M0FP27whr77219evaltrace19format__signed__int(_cmp.net_case_delta));
    const _p$37 = "** (";
    _string_builder$5.val = `${_string_builder$5.val}${_p$37}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder$5, _cmp.baseline_cases_passed);
    const _p$38 = " -> ";
    _string_builder$5.val = `${_string_builder$5.val}${_p$38}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder$5, _cmp.candidate_cases_passed);
    const _p$39 = " / ";
    _string_builder$5.val = `${_string_builder$5.val}${_p$39}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder$5, _cmp.shared_total_cases);
    const _p$40 = ", ";
    _string_builder$5.val = `${_string_builder$5.val}${_p$40}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder$5, _M0FP27whr77219evaltrace19format__signed__pct(_cmp.pass_rate_delta_pct));
    const _p$41 = ")\n";
    _string_builder$5.val = `${_string_builder$5.val}${_p$41}`;
    const _p$42 = _string_builder$5.val;
    buf.val = `${buf.val}${_p$42}`;
    if (_cmp.paired_cases > 0) {
      const _string_builder$6 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$43 = "- **Paired-case McNemar contingency**: both_pass=";
      _string_builder$6.val = `${_string_builder$6.val}${_p$43}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder$6, _cmp.both_pass);
      const _p$44 = ", only_baseline=";
      _string_builder$6.val = `${_string_builder$6.val}${_p$44}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder$6, _cmp.only_baseline_pass);
      const _p$45 = ", only_candidate=";
      _string_builder$6.val = `${_string_builder$6.val}${_p$45}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder$6, _cmp.only_candidate_pass);
      const _p$46 = ", both_fail=";
      _string_builder$6.val = `${_string_builder$6.val}${_p$46}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder$6, _cmp.both_fail);
      const _p$47 = ", chi2_cc=";
      _string_builder$6.val = `${_string_builder$6.val}${_p$47}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$6, _M0FP27whr77219evaltrace13format__fixed(_cmp.mcnemar_chi2_cc, 2));
      const _p$48 = "\n";
      _string_builder$6.val = `${_string_builder$6.val}${_p$48}`;
      const _p$49 = _string_builder$6.val;
      buf.val = `${buf.val}${_p$49}`;
    }
    const _p$43 = "\n";
    buf.val = `${buf.val}${_p$43}`;
    const _p$44 = "| Task | Baseline | Candidate | Delta | Status |\n|---|---|---|---|---|\n";
    buf.val = `${buf.val}${_p$44}`;
    const _bind$14 = _cmp.task_deltas;
    const _bind$15 = _bind$14.len;
    const _bind$16 = _bind$14.buf;
    let _tmp$5 = 0;
    while (true) {
      const _ = _tmp$5;
      if (_ < _bind$15) {
        const td = _bind$16[_];
        const _string_builder$6 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p$45 = "| `";
        _string_builder$6.val = `${_string_builder$6.val}${_p$45}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$6, _M0FP27whr77219evaltrace16escape__md__cell(td.task_id));
        const _p$46 = "` | ";
        _string_builder$6.val = `${_string_builder$6.val}${_p$46}`;
        _M0MPB13StringBuilder13write__objectGiE(_string_builder$6, td.baseline_pass);
        const _p$47 = "/";
        _string_builder$6.val = `${_string_builder$6.val}${_p$47}`;
        _M0MPB13StringBuilder13write__objectGiE(_string_builder$6, td.total_cases);
        const _p$48 = " | ";
        _string_builder$6.val = `${_string_builder$6.val}${_p$48}`;
        _M0MPB13StringBuilder13write__objectGiE(_string_builder$6, td.candidate_pass);
        const _p$49 = "/";
        _string_builder$6.val = `${_string_builder$6.val}${_p$49}`;
        _M0MPB13StringBuilder13write__objectGiE(_string_builder$6, td.total_cases);
        const _p$50 = " | ";
        _string_builder$6.val = `${_string_builder$6.val}${_p$50}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$6, _M0FP27whr77219evaltrace19format__signed__int(td.delta));
        const _p$51 = " | ";
        _string_builder$6.val = `${_string_builder$6.val}${_p$51}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$6, _M0MP27whr77219evaltrace11DeltaStatus7as__str(td.status));
        const _p$52 = " |\n";
        _string_builder$6.val = `${_string_builder$6.val}${_p$52}`;
        const _p$53 = _string_builder$6.val;
        buf.val = `${buf.val}${_p$53}`;
        _tmp$5 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$45 = "\n";
    buf.val = `${buf.val}${_p$45}`;
  }
  if (report.self_repair_regressions.len > 0 || report.overfit_tasks.len > 0) {
    const _p$26 = "## 4. Self-Repair Regression & Overfit Audit\n\n";
    buf.val = `${buf.val}${_p$26}`;
    if (report.self_repair_regressions.len > 0) {
      const _string_builder$3 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$27 = "### Multi-Round Self-Repair Degradations (";
      _string_builder$3.val = `${_string_builder$3.val}${_p$27}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder$3, report.self_repair_regressions.len);
      const _p$28 = ")\n\n";
      _string_builder$3.val = `${_string_builder$3.val}${_p$28}`;
      const _p$29 = _string_builder$3.val;
      buf.val = `${buf.val}${_p$29}`;
      const _p$30 = "| Arm | Task | Degradation | Chosen Round | Rescued by Best-of-N | Final Hidden |\n|---|---|---|---|---|---|\n";
      buf.val = `${buf.val}${_p$30}`;
      const _bind$14 = report.self_repair_regressions;
      const _bind$15 = _bind$14.len;
      const _bind$16 = _bind$14.buf;
      let _tmp$5 = 0;
      while (true) {
        const _ = _tmp$5;
        if (_ < _bind$15) {
          const ev = _bind$16[_];
          const _bind$17 = ev.chosen_round;
          let cr;
          if (_bind$17 === undefined) {
            cr = "—";
          } else {
            const _Some = _bind$17;
            const _r = _Some;
            const _string_builder$4 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
            const _p$31 = "R";
            _string_builder$4.val = `${_string_builder$4.val}${_p$31}`;
            _M0MPB13StringBuilder13write__objectGiE(_string_builder$4, _r);
            cr = _string_builder$4.val;
          }
          const rescued = ev.rescued_by_best_of_n ? "Yes" : "No";
          const _string_builder$4 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          const _p$31 = "| `";
          _string_builder$4.val = `${_string_builder$4.val}${_p$31}`;
          _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, _M0FP27whr77219evaltrace16escape__md__cell(ev.arm));
          const _p$32 = "` | `";
          _string_builder$4.val = `${_string_builder$4.val}${_p$32}`;
          _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, _M0FP27whr77219evaltrace16escape__md__cell(ev.task_id));
          const _p$33 = "` | R";
          _string_builder$4.val = `${_string_builder$4.val}${_p$33}`;
          _M0MPB13StringBuilder13write__objectGiE(_string_builder$4, ev.from_round);
          const _p$34 = "(";
          _string_builder$4.val = `${_string_builder$4.val}${_p$34}`;
          _M0MPB13StringBuilder13write__objectGiE(_string_builder$4, ev.from_pass);
          const _p$35 = ") -> R";
          _string_builder$4.val = `${_string_builder$4.val}${_p$35}`;
          _M0MPB13StringBuilder13write__objectGiE(_string_builder$4, ev.to_round);
          const _p$36 = "(";
          _string_builder$4.val = `${_string_builder$4.val}${_p$36}`;
          _M0MPB13StringBuilder13write__objectGiE(_string_builder$4, ev.to_pass);
          const _p$37 = ") | ";
          _string_builder$4.val = `${_string_builder$4.val}${_p$37}`;
          _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, cr);
          const _p$38 = " | ";
          _string_builder$4.val = `${_string_builder$4.val}${_p$38}`;
          _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, rescued);
          const _p$39 = " | ";
          _string_builder$4.val = `${_string_builder$4.val}${_p$39}`;
          _M0MPB13StringBuilder13write__objectGiE(_string_builder$4, ev.final_pass);
          const _p$40 = "/";
          _string_builder$4.val = `${_string_builder$4.val}${_p$40}`;
          _M0MPB13StringBuilder13write__objectGiE(_string_builder$4, ev.final_total);
          const _p$41 = " |\n";
          _string_builder$4.val = `${_string_builder$4.val}${_p$41}`;
          const _p$42 = _string_builder$4.val;
          buf.val = `${buf.val}${_p$42}`;
          _tmp$5 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _p$31 = "\n";
      buf.val = `${buf.val}${_p$31}`;
    }
    if (report.overfit_tasks.len > 0) {
      const _string_builder$3 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$27 = "### Candidate Drops vs Baseline (";
      _string_builder$3.val = `${_string_builder$3.val}${_p$27}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder$3, report.overfit_tasks.len);
      const _p$28 = ")\n\n";
      _string_builder$3.val = `${_string_builder$3.val}${_p$28}`;
      const _p$29 = _string_builder$3.val;
      buf.val = `${buf.val}${_p$29}`;
      const _bind$14 = report.overfit_tasks;
      const _bind$15 = _bind$14.len;
      const _bind$16 = _bind$14.buf;
      let _tmp$5 = 0;
      while (true) {
        const _ = _tmp$5;
        if (_ < _bind$15) {
          const ov = _bind$16[_];
          const _string_builder$4 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          const _p$30 = "- `";
          _string_builder$4.val = `${_string_builder$4.val}${_p$30}`;
          _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, ov.task_id);
          const _p$31 = "`: `";
          _string_builder$4.val = `${_string_builder$4.val}${_p$31}`;
          _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, ov.baseline_arm);
          const _p$32 = "` ";
          _string_builder$4.val = `${_string_builder$4.val}${_p$32}`;
          _M0MPB13StringBuilder13write__objectGiE(_string_builder$4, ov.baseline_pass);
          const _p$33 = "/";
          _string_builder$4.val = `${_string_builder$4.val}${_p$33}`;
          _M0MPB13StringBuilder13write__objectGiE(_string_builder$4, ov.total_cases);
          const _p$34 = " -> `";
          _string_builder$4.val = `${_string_builder$4.val}${_p$34}`;
          _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, ov.candidate_arm);
          const _p$35 = "` ";
          _string_builder$4.val = `${_string_builder$4.val}${_p$35}`;
          _M0MPB13StringBuilder13write__objectGiE(_string_builder$4, ov.candidate_pass);
          const _p$36 = "/";
          _string_builder$4.val = `${_string_builder$4.val}${_p$36}`;
          _M0MPB13StringBuilder13write__objectGiE(_string_builder$4, ov.total_cases);
          const _p$37 = "\n";
          _string_builder$4.val = `${_string_builder$4.val}${_p$37}`;
          const _p$38 = _string_builder$4.val;
          buf.val = `${buf.val}${_p$38}`;
          _tmp$5 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _p$30 = "\n";
      buf.val = `${buf.val}${_p$30}`;
    }
  }
  if (verdict === undefined) {
  } else {
    const _Some = verdict;
    const _v = _Some;
    const _p$26 = "## 5. CI Quality Gate Verdict\n\n";
    buf.val = `${buf.val}${_p$26}`;
    if (_v.passed) {
      const _string_builder$3 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$27 = "All **";
      _string_builder$3.val = `${_string_builder$3.val}${_p$27}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder$3, _v.checked_rules);
      const _p$28 = "** configured gate checks passed.\n\n";
      _string_builder$3.val = `${_string_builder$3.val}${_p$28}`;
      const _p$29 = _string_builder$3.val;
      buf.val = `${buf.val}${_p$29}`;
    } else {
      const _p$27 = "| Rule | Actual | Threshold | Detail |\n|---|---|---|---|\n";
      buf.val = `${buf.val}${_p$27}`;
      const _bind$14 = _v.violations;
      const _bind$15 = _bind$14.len;
      const _bind$16 = _bind$14.buf;
      let _tmp$5 = 0;
      while (true) {
        const _ = _tmp$5;
        if (_ < _bind$15) {
          const vio = _bind$16[_];
          const _string_builder$3 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          const _p$28 = "| `";
          _string_builder$3.val = `${_string_builder$3.val}${_p$28}`;
          _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, vio.rule);
          const _p$29 = "` | ";
          _string_builder$3.val = `${_string_builder$3.val}${_p$29}`;
          _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _M0FP27whr77219evaltrace16escape__md__cell(vio.actual));
          const _p$30 = " | ";
          _string_builder$3.val = `${_string_builder$3.val}${_p$30}`;
          _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _M0FP27whr77219evaltrace16escape__md__cell(vio.threshold));
          const _p$31 = " | ";
          _string_builder$3.val = `${_string_builder$3.val}${_p$31}`;
          _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _M0FP27whr77219evaltrace16escape__md__cell(vio.message));
          const _p$32 = " |\n";
          _string_builder$3.val = `${_string_builder$3.val}${_p$32}`;
          const _p$33 = _string_builder$3.val;
          buf.val = `${buf.val}${_p$33}`;
          _tmp$5 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _p$28 = "\n";
      buf.val = `${buf.val}${_p$28}`;
    }
  }
  if (report.diagnostics.len > 0) {
    const _p$26 = "## Parse Diagnostics\n\n";
    buf.val = `${buf.val}${_p$26}`;
    const _bind$14 = report.diagnostics;
    const _bind$15 = _bind$14.len;
    const _bind$16 = _bind$14.buf;
    let _tmp$5 = 0;
    while (true) {
      const _ = _tmp$5;
      if (_ < _bind$15) {
        const d = _bind$16[_];
        const _string_builder$3 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p$27 = "- Line ";
        _string_builder$3.val = `${_string_builder$3.val}${_p$27}`;
        _M0MPB13StringBuilder13write__objectGiE(_string_builder$3, d.line);
        const _p$28 = ": ";
        _string_builder$3.val = `${_string_builder$3.val}${_p$28}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, d.message);
        const _p$29 = " (`";
        _string_builder$3.val = `${_string_builder$3.val}${_p$29}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, d.raw_excerpt);
        const _p$30 = "`)\n";
        _string_builder$3.val = `${_string_builder$3.val}${_p$30}`;
        const _p$31 = _string_builder$3.val;
        buf.val = `${buf.val}${_p$31}`;
        _tmp$5 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$27 = "\n";
    buf.val = `${buf.val}${_p$27}`;
  }
  return buf.val;
}
function _M0FP27whr77219evaltrace20render__text_2einner(report, verdict) {
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "EvalTrace Summary: ";
  _string_builder.val = `${_string_builder.val}${_p}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder, report.total_records);
  const _p$2 = " records, ";
  _string_builder.val = `${_string_builder.val}${_p$2}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder, report.overall_passed);
  const _p$3 = "/";
  _string_builder.val = `${_string_builder.val}${_p$3}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder, report.overall_cases);
  const _p$4 = " cases passed (";
  _string_builder.val = `${_string_builder.val}${_p$4}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP27whr77219evaltrace11format__pct(report.overall_pass_rate));
  const _p$5 = "), ";
  _string_builder.val = `${_string_builder.val}${_p$5}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder, report.parse_error_count);
  const _p$6 = " parse errors\n";
  _string_builder.val = `${_string_builder.val}${_p$6}`;
  const _p$7 = _string_builder.val;
  buf.val = `${buf.val}${_p$7}`;
  const _bind = report.arms;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const arm = _bind$3[_];
      let cost_suffix;
      if (arm.total_tokens > 0 || arm.total_cost_usd > 0) {
        const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p$8 = ", tokens ";
        _string_builder$2.val = `${_string_builder$2.val}${_p$8}`;
        _M0MPB13StringBuilder13write__objectGiE(_string_builder$2, arm.total_tokens);
        const _p$9 = ", cost $";
        _string_builder$2.val = `${_string_builder$2.val}${_p$9}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _M0FP27whr77219evaltrace13format__fixed(arm.total_cost_usd, 4));
        cost_suffix = _string_builder$2.val;
      } else {
        cost_suffix = "";
      }
      const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$8 = "  - ";
      _string_builder$2.val = `${_string_builder$2.val}${_p$8}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, arm.arm);
      const _p$9 = ": ";
      _string_builder$2.val = `${_string_builder$2.val}${_p$9}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder$2, arm.passed_cases);
      const _p$10 = "/";
      _string_builder$2.val = `${_string_builder$2.val}${_p$10}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder$2, arm.total_cases);
      const _p$11 = " (";
      _string_builder$2.val = `${_string_builder$2.val}${_p$11}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _M0FP27whr77219evaltrace11format__pct(arm.pass_rate));
      const _p$12 = ", 95%CI [";
      _string_builder$2.val = `${_string_builder$2.val}${_p$12}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _M0FP27whr77219evaltrace11format__pct(arm.pass_rate_ci95.lower));
      const _p$13 = ", ";
      _string_builder$2.val = `${_string_builder$2.val}${_p$13}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _M0FP27whr77219evaltrace11format__pct(arm.pass_rate_ci95.upper));
      const _p$14 = "]), tasks ";
      _string_builder$2.val = `${_string_builder$2.val}${_p$14}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder$2, arm.full_pass_tasks);
      const _p$15 = "/";
      _string_builder$2.val = `${_string_builder$2.val}${_p$15}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder$2, arm.total_tasks);
      const _p$16 = ", p95 ";
      _string_builder$2.val = `${_string_builder$2.val}${_p$16}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _M0FP27whr77219evaltrace13format__fixed(arm.p95_latency_sec, 1));
      const _p$17 = "s";
      _string_builder$2.val = `${_string_builder$2.val}${_p$17}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, cost_suffix);
      const _p$18 = "\n";
      _string_builder$2.val = `${_string_builder$2.val}${_p$18}`;
      const _p$19 = _string_builder$2.val;
      buf.val = `${buf.val}${_p$19}`;
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$4 = report.comparison;
  if (_bind$4 === undefined) {
  } else {
    const _Some = _bind$4;
    const _cmp = _Some;
    const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p$8 = "Diff (";
    _string_builder$2.val = `${_string_builder$2.val}${_p$8}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _cmp.baseline_arm);
    const _p$9 = " -> ";
    _string_builder$2.val = `${_string_builder$2.val}${_p$9}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _cmp.candidate_arm);
    const _p$10 = "): delta ";
    _string_builder$2.val = `${_string_builder$2.val}${_p$10}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _M0FP27whr77219evaltrace19format__signed__int(_cmp.net_case_delta));
    const _p$11 = " (";
    _string_builder$2.val = `${_string_builder$2.val}${_p$11}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _M0FP27whr77219evaltrace19format__signed__pct(_cmp.pass_rate_delta_pct));
    const _p$12 = "), improved ";
    _string_builder$2.val = `${_string_builder$2.val}${_p$12}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder$2, _cmp.improved_tasks);
    const _p$13 = ", regressed ";
    _string_builder$2.val = `${_string_builder$2.val}${_p$13}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder$2, _cmp.regressed_tasks);
    const _p$14 = ", McNemar chi2=";
    _string_builder$2.val = `${_string_builder$2.val}${_p$14}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _M0FP27whr77219evaltrace13format__fixed(_cmp.mcnemar_chi2_cc, 2));
    const _p$15 = "\n";
    _string_builder$2.val = `${_string_builder$2.val}${_p$15}`;
    const _p$16 = _string_builder$2.val;
    buf.val = `${buf.val}${_p$16}`;
  }
  if (report.overall_failed > 0) {
    const _p$8 = "Failure Attribution:";
    buf.val = `${buf.val}${_p$8}`;
    const _bind$5 = report.overall_categories;
    const _bind$6 = _bind$5.len;
    const _bind$7 = _bind$5.buf;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$6) {
        const item = _bind$7[_];
        if (item.count > 0) {
          const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          const _p$9 = " ";
          _string_builder$2.val = `${_string_builder$2.val}${_p$9}`;
          _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _M0MP27whr77219evaltrace15FailureCategory4code(item.category));
          const _p$10 = "=";
          _string_builder$2.val = `${_string_builder$2.val}${_p$10}`;
          _M0MPB13StringBuilder13write__objectGiE(_string_builder$2, item.count);
          const _p$11 = "(";
          _string_builder$2.val = `${_string_builder$2.val}${_p$11}`;
          _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _M0FP27whr77219evaltrace13format__fixed(item.share_pct, 1));
          const _p$12 = "%)";
          _string_builder$2.val = `${_string_builder$2.val}${_p$12}`;
          const _p$13 = _string_builder$2.val;
          buf.val = `${buf.val}${_p$13}`;
        }
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$9 = "\n";
    buf.val = `${buf.val}${_p$9}`;
  }
  let has_samples = false;
  const _bind$5 = report.arms;
  const _bind$6 = _bind$5.len;
  const _bind$7 = _bind$5.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$6) {
      const arm = _bind$7[_];
      if (arm.samples.len > 0) {
        has_samples = true;
        break;
      }
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (has_samples) {
    const _p$8 = "Failure Samples:\n";
    buf.val = `${buf.val}${_p$8}`;
    const _bind$8 = report.arms;
    const _bind$9 = _bind$8.len;
    const _bind$10 = _bind$8.buf;
    let _tmp$3 = 0;
    while (true) {
      const _ = _tmp$3;
      if (_ < _bind$9) {
        const arm = _bind$10[_];
        const _bind$11 = arm.samples;
        const _bind$12 = _bind$11.len;
        const _bind$13 = _bind$11.buf;
        let _tmp$4 = 0;
        while (true) {
          const _$2 = _tmp$4;
          if (_$2 < _bind$12) {
            const s = _bind$13[_$2];
            const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
            const _p$9 = "  - L";
            _string_builder$2.val = `${_string_builder$2.val}${_p$9}`;
            _M0MPB13StringBuilder13write__objectGiE(_string_builder$2, s.line);
            const _p$10 = " [";
            _string_builder$2.val = `${_string_builder$2.val}${_p$10}`;
            _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, s.arm);
            const _p$11 = "] ";
            _string_builder$2.val = `${_string_builder$2.val}${_p$11}`;
            _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, s.task_id);
            const _p$12 = "/";
            _string_builder$2.val = `${_string_builder$2.val}${_p$12}`;
            _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, s.case_id);
            const _p$13 = " -> ";
            _string_builder$2.val = `${_string_builder$2.val}${_p$13}`;
            _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _M0MP27whr77219evaltrace15FailureCategory4code(s.category));
            const _p$14 = " (";
            _string_builder$2.val = `${_string_builder$2.val}${_p$14}`;
            _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, s.matched_rule);
            const _p$15 = "): ";
            _string_builder$2.val = `${_string_builder$2.val}${_p$15}`;
            _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, s.excerpt);
            const _p$16 = "\n";
            _string_builder$2.val = `${_string_builder$2.val}${_p$16}`;
            const _p$17 = _string_builder$2.val;
            buf.val = `${buf.val}${_p$17}`;
            _tmp$4 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _tmp$3 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
  }
  if (verdict === undefined) {
  } else {
    const _Some = verdict;
    const _v = _Some;
    const status = _v.passed ? "PASS" : "FAIL";
    const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p$8 = "CI Gate: ";
    _string_builder$2.val = `${_string_builder$2.val}${_p$8}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, status);
    const _p$9 = " (";
    _string_builder$2.val = `${_string_builder$2.val}${_p$9}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder$2, _v.checked_rules);
    const _p$10 = " rules checked, ";
    _string_builder$2.val = `${_string_builder$2.val}${_p$10}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder$2, _v.violations.len);
    const _p$11 = " violations)\n";
    _string_builder$2.val = `${_string_builder$2.val}${_p$11}`;
    const _p$12 = _string_builder$2.val;
    buf.val = `${buf.val}${_p$12}`;
    const _bind$8 = _v.violations;
    const _bind$9 = _bind$8.len;
    const _bind$10 = _bind$8.buf;
    let _tmp$3 = 0;
    while (true) {
      const _ = _tmp$3;
      if (_ < _bind$9) {
        const vio = _bind$10[_];
        const _string_builder$3 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p$13 = "  [FAIL] ";
        _string_builder$3.val = `${_string_builder$3.val}${_p$13}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, vio.rule);
        const _p$14 = ": ";
        _string_builder$3.val = `${_string_builder$3.val}${_p$14}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, vio.message);
        const _p$15 = "\n";
        _string_builder$3.val = `${_string_builder$3.val}${_p$15}`;
        const _p$16 = _string_builder$3.val;
        buf.val = `${buf.val}${_p$16}`;
        _tmp$3 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
  }
  return buf.val;
}
function _M0FP27whr77219evaltrace26category__counts__to__json(counts) {
  const _bind = [];
  const m = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind, 0, 0), undefined);
  const _bind$2 = counts.len;
  const _bind$3 = counts.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const item = _bind$3[_];
      const _tmp$2 = _M0MP27whr77219evaltrace15FailureCategory4code(item.category);
      const _p = item.count + 0;
      const _p$2 = undefined;
      _M0MPB3Map3setGsRPC14json4JsonE(m, _tmp$2, new _M0DTPC14json4Json6Number(_p, _p$2));
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC14json4Json6Object(m);
}
function _M0FP27whr77219evaltrace22arm__summary__to__json(arm) {
  const _bind = [];
  const ci = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind, 0, 0), undefined);
  const _p = _M0FP27whr77219evaltrace9round__to(arm.pass_rate_ci95.lower, 4);
  const _p$2 = undefined;
  _M0MPB3Map3setGsRPC14json4JsonE(ci, "lower", new _M0DTPC14json4Json6Number(_p, _p$2));
  const _p$3 = _M0FP27whr77219evaltrace9round__to(arm.pass_rate_ci95.upper, 4);
  const _p$4 = undefined;
  _M0MPB3Map3setGsRPC14json4JsonE(ci, "upper", new _M0DTPC14json4Json6Number(_p$3, _p$4));
  const sample_arr = new _M0TPB5ArrayGRPC14json4JsonE([], 0);
  const _bind$2 = arm.samples;
  const _bind$3 = _bind$2.len;
  const _bind$4 = _bind$2.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$3) {
      const s = _bind$4[_];
      const _bind$5 = [];
      const sm = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$5, 0, 0), undefined);
      const _p$5 = s.line + 0;
      const _p$6 = undefined;
      _M0MPB3Map3setGsRPC14json4JsonE(sm, "line", new _M0DTPC14json4Json6Number(_p$5, _p$6));
      const _p$7 = s.task_id;
      _M0MPB3Map3setGsRPC14json4JsonE(sm, "task_id", new _M0DTPC14json4Json6String(_p$7));
      const _p$8 = s.case_id;
      _M0MPB3Map3setGsRPC14json4JsonE(sm, "case_id", new _M0DTPC14json4Json6String(_p$8));
      const _p$9 = _M0MP27whr77219evaltrace15FailureCategory4code(s.category);
      _M0MPB3Map3setGsRPC14json4JsonE(sm, "category", new _M0DTPC14json4Json6String(_p$9));
      const _p$10 = s.matched_rule;
      _M0MPB3Map3setGsRPC14json4JsonE(sm, "matched_rule", new _M0DTPC14json4Json6String(_p$10));
      const _p$11 = s.excerpt;
      _M0MPB3Map3setGsRPC14json4JsonE(sm, "excerpt", new _M0DTPC14json4Json6String(_p$11));
      _M0MPC15array5Array4pushGRP27whr77219evaltrace9TaskDeltaE(sample_arr, new _M0DTPC14json4Json6Object(sm));
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$5 = [];
  const m = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$5, 0, 0), undefined);
  const _p$5 = arm.arm;
  _M0MPB3Map3setGsRPC14json4JsonE(m, "arm", new _M0DTPC14json4Json6String(_p$5));
  const _p$6 = arm.record_count + 0;
  const _p$7 = undefined;
  _M0MPB3Map3setGsRPC14json4JsonE(m, "record_count", new _M0DTPC14json4Json6Number(_p$6, _p$7));
  const _p$8 = arm.total_tasks + 0;
  const _p$9 = undefined;
  _M0MPB3Map3setGsRPC14json4JsonE(m, "total_tasks", new _M0DTPC14json4Json6Number(_p$8, _p$9));
  const _p$10 = arm.full_pass_tasks + 0;
  const _p$11 = undefined;
  _M0MPB3Map3setGsRPC14json4JsonE(m, "full_pass_tasks", new _M0DTPC14json4Json6Number(_p$10, _p$11));
  const _p$12 = _M0FP27whr77219evaltrace9round__to(arm.task_pass_rate, 4);
  const _p$13 = undefined;
  _M0MPB3Map3setGsRPC14json4JsonE(m, "task_pass_rate", new _M0DTPC14json4Json6Number(_p$12, _p$13));
  const _p$14 = arm.total_cases + 0;
  const _p$15 = undefined;
  _M0MPB3Map3setGsRPC14json4JsonE(m, "total_cases", new _M0DTPC14json4Json6Number(_p$14, _p$15));
  const _p$16 = arm.passed_cases + 0;
  const _p$17 = undefined;
  _M0MPB3Map3setGsRPC14json4JsonE(m, "passed_cases", new _M0DTPC14json4Json6Number(_p$16, _p$17));
  const _p$18 = arm.failed_cases + 0;
  const _p$19 = undefined;
  _M0MPB3Map3setGsRPC14json4JsonE(m, "failed_cases", new _M0DTPC14json4Json6Number(_p$18, _p$19));
  const _p$20 = _M0FP27whr77219evaltrace9round__to(arm.pass_rate, 4);
  const _p$21 = undefined;
  _M0MPB3Map3setGsRPC14json4JsonE(m, "pass_rate", new _M0DTPC14json4Json6Number(_p$20, _p$21));
  _M0MPB3Map3setGsRPC14json4JsonE(m, "pass_rate_ci95", new _M0DTPC14json4Json6Object(ci));
  const _p$22 = _M0FP27whr77219evaltrace9round__to(arm.runtime_error_rate, 4);
  const _p$23 = undefined;
  _M0MPB3Map3setGsRPC14json4JsonE(m, "runtime_error_rate", new _M0DTPC14json4Json6Number(_p$22, _p$23));
  const _p$24 = arm.total_llm_calls + 0;
  const _p$25 = undefined;
  _M0MPB3Map3setGsRPC14json4JsonE(m, "total_llm_calls", new _M0DTPC14json4Json6Number(_p$24, _p$25));
  const _p$26 = _M0FP27whr77219evaltrace9round__to(arm.avg_llm_calls, 2);
  const _p$27 = undefined;
  _M0MPB3Map3setGsRPC14json4JsonE(m, "avg_llm_calls", new _M0DTPC14json4Json6Number(_p$26, _p$27));
  const _p$28 = arm.total_tokens + 0;
  const _p$29 = undefined;
  _M0MPB3Map3setGsRPC14json4JsonE(m, "total_tokens", new _M0DTPC14json4Json6Number(_p$28, _p$29));
  const _p$30 = _M0FP27whr77219evaltrace9round__to(arm.total_cost_usd, 4);
  const _p$31 = undefined;
  _M0MPB3Map3setGsRPC14json4JsonE(m, "total_cost_usd", new _M0DTPC14json4Json6Number(_p$30, _p$31));
  const _p$32 = _M0FP27whr77219evaltrace9round__to(arm.avg_latency_sec, 3);
  const _p$33 = undefined;
  _M0MPB3Map3setGsRPC14json4JsonE(m, "avg_latency_sec", new _M0DTPC14json4Json6Number(_p$32, _p$33));
  const _p$34 = _M0FP27whr77219evaltrace9round__to(arm.p50_latency_sec, 3);
  const _p$35 = undefined;
  _M0MPB3Map3setGsRPC14json4JsonE(m, "p50_latency_sec", new _M0DTPC14json4Json6Number(_p$34, _p$35));
  const _p$36 = _M0FP27whr77219evaltrace9round__to(arm.p95_latency_sec, 3);
  const _p$37 = undefined;
  _M0MPB3Map3setGsRPC14json4JsonE(m, "p95_latency_sec", new _M0DTPC14json4Json6Number(_p$36, _p$37));
  _M0MPB3Map3setGsRPC14json4JsonE(m, "categories", _M0FP27whr77219evaltrace26category__counts__to__json(arm.category_counts));
  _M0MPB3Map3setGsRPC14json4JsonE(m, "samples", new _M0DTPC14json4Json5Array(sample_arr));
  return new _M0DTPC14json4Json6Object(m);
}
function _M0FP27whr77219evaltrace20comparison__to__json(cmp) {
  const deltas = new _M0TPB5ArrayGRPC14json4JsonE([], 0);
  const _bind = cmp.task_deltas;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const td = _bind$3[_];
      const _bind$4 = [];
      const dm = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$4, 0, 0), undefined);
      const _p = td.task_id;
      _M0MPB3Map3setGsRPC14json4JsonE(dm, "task_id", new _M0DTPC14json4Json6String(_p));
      const _p$2 = td.baseline_pass + 0;
      const _p$3 = undefined;
      _M0MPB3Map3setGsRPC14json4JsonE(dm, "baseline_pass", new _M0DTPC14json4Json6Number(_p$2, _p$3));
      const _p$4 = td.candidate_pass + 0;
      const _p$5 = undefined;
      _M0MPB3Map3setGsRPC14json4JsonE(dm, "candidate_pass", new _M0DTPC14json4Json6Number(_p$4, _p$5));
      const _p$6 = td.total_cases + 0;
      const _p$7 = undefined;
      _M0MPB3Map3setGsRPC14json4JsonE(dm, "total_cases", new _M0DTPC14json4Json6Number(_p$6, _p$7));
      const _p$8 = td.delta + 0;
      const _p$9 = undefined;
      _M0MPB3Map3setGsRPC14json4JsonE(dm, "delta", new _M0DTPC14json4Json6Number(_p$8, _p$9));
      const _p$10 = _M0MP27whr77219evaltrace11DeltaStatus7as__str(td.status);
      _M0MPB3Map3setGsRPC14json4JsonE(dm, "status", new _M0DTPC14json4Json6String(_p$10));
      _M0MPC15array5Array4pushGRP27whr77219evaltrace9TaskDeltaE(deltas, new _M0DTPC14json4Json6Object(dm));
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$4 = [];
  const m = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$4, 0, 0), undefined);
  const _p = cmp.baseline_arm;
  _M0MPB3Map3setGsRPC14json4JsonE(m, "baseline_arm", new _M0DTPC14json4Json6String(_p));
  const _p$2 = cmp.candidate_arm;
  _M0MPB3Map3setGsRPC14json4JsonE(m, "candidate_arm", new _M0DTPC14json4Json6String(_p$2));
  const _p$3 = cmp.shared_tasks + 0;
  const _p$4 = undefined;
  _M0MPB3Map3setGsRPC14json4JsonE(m, "shared_tasks", new _M0DTPC14json4Json6Number(_p$3, _p$4));
  const _p$5 = cmp.improved_tasks + 0;
  const _p$6 = undefined;
  _M0MPB3Map3setGsRPC14json4JsonE(m, "improved_tasks", new _M0DTPC14json4Json6Number(_p$5, _p$6));
  const _p$7 = cmp.regressed_tasks + 0;
  const _p$8 = undefined;
  _M0MPB3Map3setGsRPC14json4JsonE(m, "regressed_tasks", new _M0DTPC14json4Json6Number(_p$7, _p$8));
  const _p$9 = cmp.unchanged_tasks + 0;
  const _p$10 = undefined;
  _M0MPB3Map3setGsRPC14json4JsonE(m, "unchanged_tasks", new _M0DTPC14json4Json6Number(_p$9, _p$10));
  const _p$11 = cmp.net_case_delta + 0;
  const _p$12 = undefined;
  _M0MPB3Map3setGsRPC14json4JsonE(m, "net_case_delta", new _M0DTPC14json4Json6Number(_p$11, _p$12));
  const _p$13 = _M0FP27whr77219evaltrace9round__to(cmp.pass_rate_delta_pct, 2);
  const _p$14 = undefined;
  _M0MPB3Map3setGsRPC14json4JsonE(m, "pass_rate_delta_pct", new _M0DTPC14json4Json6Number(_p$13, _p$14));
  const _p$15 = cmp.paired_cases + 0;
  const _p$16 = undefined;
  _M0MPB3Map3setGsRPC14json4JsonE(m, "paired_cases", new _M0DTPC14json4Json6Number(_p$15, _p$16));
  const _p$17 = cmp.both_pass + 0;
  const _p$18 = undefined;
  _M0MPB3Map3setGsRPC14json4JsonE(m, "both_pass", new _M0DTPC14json4Json6Number(_p$17, _p$18));
  const _p$19 = cmp.only_baseline_pass + 0;
  const _p$20 = undefined;
  _M0MPB3Map3setGsRPC14json4JsonE(m, "only_baseline_pass", new _M0DTPC14json4Json6Number(_p$19, _p$20));
  const _p$21 = cmp.only_candidate_pass + 0;
  const _p$22 = undefined;
  _M0MPB3Map3setGsRPC14json4JsonE(m, "only_candidate_pass", new _M0DTPC14json4Json6Number(_p$21, _p$22));
  const _p$23 = cmp.both_fail + 0;
  const _p$24 = undefined;
  _M0MPB3Map3setGsRPC14json4JsonE(m, "both_fail", new _M0DTPC14json4Json6Number(_p$23, _p$24));
  const _p$25 = _M0FP27whr77219evaltrace9round__to(cmp.mcnemar_chi2_cc, 4);
  const _p$26 = undefined;
  _M0MPB3Map3setGsRPC14json4JsonE(m, "mcnemar_chi2_cc", new _M0DTPC14json4Json6Number(_p$25, _p$26));
  _M0MPB3Map3setGsRPC14json4JsonE(m, "task_deltas", new _M0DTPC14json4Json5Array(deltas));
  return new _M0DTPC14json4Json6Object(m);
}
function _M0FP27whr77219evaltrace17verdict__to__json(v) {
  const vios = new _M0TPB5ArrayGRPC14json4JsonE([], 0);
  const _bind = v.violations;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const vio = _bind$3[_];
      const _bind$4 = [];
      const vm = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$4, 0, 0), undefined);
      const _p = vio.rule;
      _M0MPB3Map3setGsRPC14json4JsonE(vm, "rule", new _M0DTPC14json4Json6String(_p));
      const _p$2 = vio.actual;
      _M0MPB3Map3setGsRPC14json4JsonE(vm, "actual", new _M0DTPC14json4Json6String(_p$2));
      const _p$3 = vio.threshold;
      _M0MPB3Map3setGsRPC14json4JsonE(vm, "threshold", new _M0DTPC14json4Json6String(_p$3));
      const _p$4 = vio.message;
      _M0MPB3Map3setGsRPC14json4JsonE(vm, "message", new _M0DTPC14json4Json6String(_p$4));
      _M0MPC15array5Array4pushGRP27whr77219evaltrace9TaskDeltaE(vios, new _M0DTPC14json4Json6Object(vm));
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$4 = [];
  const m = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$4, 0, 0), undefined);
  const _p = v.passed;
  _M0MPB3Map3setGsRPC14json4JsonE(m, "passed", _p ? _M0DTPC14json4Json4True__ : _M0DTPC14json4Json5False__);
  const _bind$5 = v.evaluated_arm;
  let _tmp$2;
  if (_bind$5 === undefined) {
    _tmp$2 = _M0DTPC14json4Json4Null__;
  } else {
    const _Some = _bind$5;
    const _a = _Some;
    _tmp$2 = new _M0DTPC14json4Json6String(_a);
  }
  _M0MPB3Map3setGsRPC14json4JsonE(m, "evaluated_arm", _tmp$2);
  const _p$2 = v.checked_rules + 0;
  const _p$3 = undefined;
  _M0MPB3Map3setGsRPC14json4JsonE(m, "checked_rules", new _M0DTPC14json4Json6Number(_p$2, _p$3));
  _M0MPB3Map3setGsRPC14json4JsonE(m, "violations", new _M0DTPC14json4Json5Array(vios));
  return new _M0DTPC14json4Json6Object(m);
}
function _M0FP27whr77219evaltrace24report__to__json_2einner(report, verdict) {
  const arm_arr = new _M0TPB5ArrayGRPC14json4JsonE([], 0);
  const _bind = report.arms;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const a = _bind$3[_];
      _M0MPC15array5Array4pushGRP27whr77219evaltrace9TaskDeltaE(arm_arr, _M0FP27whr77219evaltrace22arm__summary__to__json(a));
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const diag_arr = new _M0TPB5ArrayGRPC14json4JsonE([], 0);
  const _bind$4 = report.diagnostics;
  const _bind$5 = _bind$4.len;
  const _bind$6 = _bind$4.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$5) {
      const d = _bind$6[_];
      const _bind$7 = [];
      const dm = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$7, 0, 0), undefined);
      const _p = d.line + 0;
      const _p$2 = undefined;
      _M0MPB3Map3setGsRPC14json4JsonE(dm, "line", new _M0DTPC14json4Json6Number(_p, _p$2));
      const _p$3 = d.message;
      _M0MPB3Map3setGsRPC14json4JsonE(dm, "message", new _M0DTPC14json4Json6String(_p$3));
      const _p$4 = d.raw_excerpt;
      _M0MPB3Map3setGsRPC14json4JsonE(dm, "raw_excerpt", new _M0DTPC14json4Json6String(_p$4));
      _M0MPC15array5Array4pushGRP27whr77219evaltrace9TaskDeltaE(diag_arr, new _M0DTPC14json4Json6Object(dm));
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const reg_arr = new _M0TPB5ArrayGRPC14json4JsonE([], 0);
  const _bind$7 = report.self_repair_regressions;
  const _bind$8 = _bind$7.len;
  const _bind$9 = _bind$7.buf;
  let _tmp$3 = 0;
  while (true) {
    const _ = _tmp$3;
    if (_ < _bind$8) {
      const ev = _bind$9[_];
      const _bind$10 = [];
      const em = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$10, 0, 0), undefined);
      const _p = ev.arm;
      _M0MPB3Map3setGsRPC14json4JsonE(em, "arm", new _M0DTPC14json4Json6String(_p));
      const _p$2 = ev.task_id;
      _M0MPB3Map3setGsRPC14json4JsonE(em, "task_id", new _M0DTPC14json4Json6String(_p$2));
      const _p$3 = ev.from_round + 0;
      const _p$4 = undefined;
      _M0MPB3Map3setGsRPC14json4JsonE(em, "from_round", new _M0DTPC14json4Json6Number(_p$3, _p$4));
      const _p$5 = ev.from_pass + 0;
      const _p$6 = undefined;
      _M0MPB3Map3setGsRPC14json4JsonE(em, "from_pass", new _M0DTPC14json4Json6Number(_p$5, _p$6));
      const _p$7 = ev.to_round + 0;
      const _p$8 = undefined;
      _M0MPB3Map3setGsRPC14json4JsonE(em, "to_round", new _M0DTPC14json4Json6Number(_p$7, _p$8));
      const _p$9 = ev.to_pass + 0;
      const _p$10 = undefined;
      _M0MPB3Map3setGsRPC14json4JsonE(em, "to_pass", new _M0DTPC14json4Json6Number(_p$9, _p$10));
      const _bind$11 = ev.chosen_round;
      let _tmp$4;
      if (_bind$11 === undefined) {
        _tmp$4 = _M0DTPC14json4Json4Null__;
      } else {
        const _Some = _bind$11;
        const _r = _Some;
        const _p$11 = _r + 0;
        const _p$12 = undefined;
        _tmp$4 = new _M0DTPC14json4Json6Number(_p$11, _p$12);
      }
      _M0MPB3Map3setGsRPC14json4JsonE(em, "chosen_round", _tmp$4);
      const _p$11 = ev.rescued_by_best_of_n;
      _M0MPB3Map3setGsRPC14json4JsonE(em, "rescued_by_best_of_n", _p$11 ? _M0DTPC14json4Json4True__ : _M0DTPC14json4Json5False__);
      const _p$12 = ev.final_pass + 0;
      const _p$13 = undefined;
      _M0MPB3Map3setGsRPC14json4JsonE(em, "final_pass", new _M0DTPC14json4Json6Number(_p$12, _p$13));
      const _p$14 = ev.final_total + 0;
      const _p$15 = undefined;
      _M0MPB3Map3setGsRPC14json4JsonE(em, "final_total", new _M0DTPC14json4Json6Number(_p$14, _p$15));
      _M0MPC15array5Array4pushGRP27whr77219evaltrace9TaskDeltaE(reg_arr, new _M0DTPC14json4Json6Object(em));
      _tmp$3 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const ov_arr = new _M0TPB5ArrayGRPC14json4JsonE([], 0);
  const _bind$10 = report.overfit_tasks;
  const _bind$11 = _bind$10.len;
  const _bind$12 = _bind$10.buf;
  let _tmp$4 = 0;
  while (true) {
    const _ = _tmp$4;
    if (_ < _bind$11) {
      const ov = _bind$12[_];
      const sr_arr = new _M0TPB5ArrayGRPC14json4JsonE([], 0);
      const _bind$13 = ov.self_rounds;
      const _bind$14 = _bind$13.len;
      const _bind$15 = _bind$13.buf;
      let _tmp$5 = 0;
      while (true) {
        const _$2 = _tmp$5;
        if (_$2 < _bind$14) {
          const rs = _bind$15[_$2];
          const _bind$16 = [];
          const rm = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$16, 0, 0), undefined);
          const _p = rs.round + 0;
          const _p$2 = undefined;
          _M0MPB3Map3setGsRPC14json4JsonE(rm, "round", new _M0DTPC14json4Json6Number(_p, _p$2));
          const _p$3 = rs.passed + 0;
          const _p$4 = undefined;
          _M0MPB3Map3setGsRPC14json4JsonE(rm, "passed", new _M0DTPC14json4Json6Number(_p$3, _p$4));
          _M0MPC15array5Array4pushGRP27whr77219evaltrace9TaskDeltaE(sr_arr, new _M0DTPC14json4Json6Object(rm));
          _tmp$5 = _$2 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _bind$16 = [];
      const om = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$16, 0, 0), undefined);
      const _p = ov.task_id;
      _M0MPB3Map3setGsRPC14json4JsonE(om, "task_id", new _M0DTPC14json4Json6String(_p));
      const _p$2 = ov.baseline_arm;
      _M0MPB3Map3setGsRPC14json4JsonE(om, "baseline_arm", new _M0DTPC14json4Json6String(_p$2));
      const _p$3 = ov.candidate_arm;
      _M0MPB3Map3setGsRPC14json4JsonE(om, "candidate_arm", new _M0DTPC14json4Json6String(_p$3));
      const _p$4 = ov.baseline_pass + 0;
      const _p$5 = undefined;
      _M0MPB3Map3setGsRPC14json4JsonE(om, "baseline_pass", new _M0DTPC14json4Json6Number(_p$4, _p$5));
      const _p$6 = ov.candidate_pass + 0;
      const _p$7 = undefined;
      _M0MPB3Map3setGsRPC14json4JsonE(om, "candidate_pass", new _M0DTPC14json4Json6Number(_p$6, _p$7));
      const _p$8 = ov.total_cases + 0;
      const _p$9 = undefined;
      _M0MPB3Map3setGsRPC14json4JsonE(om, "total_cases", new _M0DTPC14json4Json6Number(_p$8, _p$9));
      _M0MPB3Map3setGsRPC14json4JsonE(om, "self_rounds", new _M0DTPC14json4Json5Array(sr_arr));
      _M0MPC15array5Array4pushGRP27whr77219evaltrace9TaskDeltaE(ov_arr, new _M0DTPC14json4Json6Object(om));
      _tmp$4 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$13 = [];
  const root = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$13, 0, 0), undefined);
  const _p = report.total_lines + 0;
  const _p$2 = undefined;
  _M0MPB3Map3setGsRPC14json4JsonE(root, "total_lines", new _M0DTPC14json4Json6Number(_p, _p$2));
  const _p$3 = report.total_records + 0;
  const _p$4 = undefined;
  _M0MPB3Map3setGsRPC14json4JsonE(root, "total_records", new _M0DTPC14json4Json6Number(_p$3, _p$4));
  const _p$5 = report.parse_error_count + 0;
  const _p$6 = undefined;
  _M0MPB3Map3setGsRPC14json4JsonE(root, "parse_error_count", new _M0DTPC14json4Json6Number(_p$5, _p$6));
  const _p$7 = report.overall_cases + 0;
  const _p$8 = undefined;
  _M0MPB3Map3setGsRPC14json4JsonE(root, "overall_cases", new _M0DTPC14json4Json6Number(_p$7, _p$8));
  const _p$9 = report.overall_passed + 0;
  const _p$10 = undefined;
  _M0MPB3Map3setGsRPC14json4JsonE(root, "overall_passed", new _M0DTPC14json4Json6Number(_p$9, _p$10));
  const _p$11 = report.overall_failed + 0;
  const _p$12 = undefined;
  _M0MPB3Map3setGsRPC14json4JsonE(root, "overall_failed", new _M0DTPC14json4Json6Number(_p$11, _p$12));
  const _p$13 = _M0FP27whr77219evaltrace9round__to(report.overall_pass_rate, 4);
  const _p$14 = undefined;
  _M0MPB3Map3setGsRPC14json4JsonE(root, "overall_pass_rate", new _M0DTPC14json4Json6Number(_p$13, _p$14));
  _M0MPB3Map3setGsRPC14json4JsonE(root, "overall_categories", _M0FP27whr77219evaltrace26category__counts__to__json(report.overall_categories));
  _M0MPB3Map3setGsRPC14json4JsonE(root, "arms", new _M0DTPC14json4Json5Array(arm_arr));
  const _bind$14 = report.comparison;
  let _tmp$5;
  if (_bind$14 === undefined) {
    _tmp$5 = _M0DTPC14json4Json4Null__;
  } else {
    const _Some = _bind$14;
    const _cmp = _Some;
    _tmp$5 = _M0FP27whr77219evaltrace20comparison__to__json(_cmp);
  }
  _M0MPB3Map3setGsRPC14json4JsonE(root, "comparison", _tmp$5);
  _M0MPB3Map3setGsRPC14json4JsonE(root, "self_repair_regressions", new _M0DTPC14json4Json5Array(reg_arr));
  _M0MPB3Map3setGsRPC14json4JsonE(root, "overfit_tasks", new _M0DTPC14json4Json5Array(ov_arr));
  _M0MPB3Map3setGsRPC14json4JsonE(root, "diagnostics", new _M0DTPC14json4Json5Array(diag_arr));
  if (verdict === undefined) {
  } else {
    const _Some = verdict;
    const _v = _Some;
    _M0MPB3Map3setGsRPC14json4JsonE(root, "gate", _M0FP27whr77219evaltrace17verdict__to__json(_v));
  }
  return new _M0DTPC14json4Json6Object(root);
}
function _M0FP27whr77219evaltrace20render__json_2einner(report, verdict) {
  return _M0MPC14json4Json17stringify_2einner(_M0FP27whr77219evaltrace24report__to__json_2einner(report, verdict), false, 2, undefined);
}
function _M0FP27whr77219evaltrace17truncate__excerpt(s, max_chars) {
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  let count = 0;
  const _bind = s.length;
  let _tmp = 0;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$2 = s.charCodeAt(_string_index);
        if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind) {
          const _bind$3 = s.charCodeAt(_string_index + 1 | 0);
          if (_bind$3 >= 56320 && _bind$3 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$2;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$2;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      if (count >= max_chars) {
        const _p = "...";
        buf.val = `${buf.val}${_p}`;
        break;
      }
      if (_decoded_char === 10 || (_decoded_char === 13 || _decoded_char === 9)) {
        _M0IPB13StringBuilderPB6Logger11write__char(buf, 32);
      } else {
        _M0IPB13StringBuilderPB6Logger11write__char(buf, _decoded_char);
      }
      count = count + 1 | 0;
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  return buf.val;
}
function _M0FP27whr77219evaltrace12split__lines(input) {
  const lines = new _M0TPB5ArrayGsE([], 0);
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  let prev_cr = false;
  const _bind = input.length;
  let _tmp = 0;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$2 = input.charCodeAt(_string_index);
        if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind) {
          const _bind$3 = input.charCodeAt(_string_index + 1 | 0);
          if (_bind$3 >= 56320 && _bind$3 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$2;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$2;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      if (_decoded_char === 13) {
        _M0MPC15array5Array4pushGRP27whr77219evaltrace9TaskDeltaE(lines, buf.val);
        buf.val = "";
        prev_cr = true;
      } else {
        if (_decoded_char === 10) {
          if (prev_cr) {
            prev_cr = false;
          } else {
            _M0MPC15array5Array4pushGRP27whr77219evaltrace9TaskDeltaE(lines, buf.val);
            buf.val = "";
          }
        } else {
          prev_cr = false;
          _M0IPB13StringBuilderPB6Logger11write__char(buf, _decoded_char);
        }
      }
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  const tail = buf.val;
  if (tail.length > 0 || lines.len === 0) {
    _M0MPC15array5Array4pushGRP27whr77219evaltrace9TaskDeltaE(lines, tail);
  }
  return lines;
}
function _M0FP27whr77219evaltrace17json__get__string(obj, keys) {
  const _bind = keys.len;
  const _bind$2 = keys.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const key = _bind$2[_];
      const _bind$3 = _M0MPB3Map3getGsRPC14json4JsonE(obj, key);
      if (_bind$3 === undefined) {
      } else {
        const _Some = _bind$3;
        const _x = _Some;
        if (_x.$tag === 4) {
          const _String = _x;
          const _s = _String._0;
          return _s;
        }
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return undefined;
}
function _M0FP27whr77219evaltrace21json__get__id__string(obj, keys) {
  const _bind = keys.len;
  const _bind$2 = keys.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const key = _bind$2[_];
      const _bind$3 = _M0MPB3Map3getGsRPC14json4JsonE(obj, key);
      if (_bind$3 === undefined) {
      } else {
        const _Some = _bind$3;
        const _x = _Some;
        switch (_x.$tag) {
          case 4: {
            const _String = _x;
            const _s = _String._0;
            const _bind$4 = _M0MPC16string6String4trim(_s, undefined);
            if ((_bind$4.end - _bind$4.start | 0) > 0) {
              return _M0MPC16string10StringView9to__owned(_M0MPC16string6String4trim(_s, undefined));
            }
            break;
          }
          case 3: {
            const _Number = _x;
            const _n = _Number._0;
            if (_M0FP27whr77219evaltrace18is__finite__double(_n)) {
              if (_M0MPC16double6Double5floor(_n) === _n && (_n >= -9007199254740991 && _n <= 9007199254740991)) {
                return _M0MPC15int645Int6418to__string_2einner($i64_trunc_f64(_n), 10);
              } else {
                return String(_n);
              }
            }
            break;
          }
        }
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return undefined;
}
function _M0FP27whr77219evaltrace27json__get__optional__string(obj, keys) {
  const _bind = keys.len;
  const _bind$2 = keys.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const key = _bind$2[_];
      const _bind$3 = _M0MPB3Map3getGsRPC14json4JsonE(obj, key);
      if (_bind$3 === undefined) {
      } else {
        const _Some = _bind$3;
        const _x = _Some;
        switch (_x.$tag) {
          case 4: {
            const _String = _x;
            const _s = _String._0;
            const _bind$4 = _M0MPC16string6String4trim(_s, undefined);
            if ((_bind$4.end - _bind$4.start | 0) > 0) {
              return _s;
            }
            break;
          }
          case 0: {
            break;
          }
          default: {
            return _M0MPC14json4Json17stringify_2einner(_x, false, 0, undefined);
          }
        }
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return undefined;
}
function _M0FP27whr77219evaltrace14json__get__int(obj, keys) {
  const _bind = keys.len;
  const _bind$2 = keys.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const key = _bind$2[_];
      const _bind$3 = _M0MPB3Map3getGsRPC14json4JsonE(obj, key);
      if (_bind$3 === undefined) {
      } else {
        const _Some = _bind$3;
        const _x = _Some;
        if (_x.$tag === 3) {
          const _Number = _x;
          const _n = _Number._0;
          return _M0MPC16double6Double7to__int(_n);
        }
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return undefined;
}
function _M0FP27whr77219evaltrace17json__get__double(obj, keys) {
  const _bind = keys.len;
  const _bind$2 = keys.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const key = _bind$2[_];
      const _bind$3 = _M0MPB3Map3getGsRPC14json4JsonE(obj, key);
      if (_bind$3 === undefined) {
      } else {
        const _Some = _bind$3;
        const _x = _Some;
        if (_x.$tag === 3) {
          const _Number = _x;
          const _n = _Number._0;
          return new _M0DTPC16option6OptionGdE4Some(_n);
        }
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return _M0DTPC16option6OptionGdE4None__;
}
function _M0FP27whr77219evaltrace15json__get__bool(obj, keys) {
  const _bind = keys.len;
  const _bind$2 = keys.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const key = _bind$2[_];
      const _bind$3 = _M0MPB3Map3getGsRPC14json4JsonE(obj, key);
      if (_bind$3 === undefined) {
      } else {
        const _Some = _bind$3;
        const _x = _Some;
        switch (_x.$tag) {
          case 1: {
            return _M0FP27whr77219evaltrace15json__get__boolN6constrS4069;
          }
          case 2: {
            return _M0FP27whr77219evaltrace15json__get__boolN6constrS4070;
          }
        }
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return -1;
}
function _M0FP27whr77219evaltrace22saturating__add__int32(a, b) {
  const _p = BigInt.asUintN(64, BigInt.asUintN(64, BigInt(a)) + BigInt.asUintN(64, BigInt(b)));
  return BigInt.asIntN(64, _p) <= BigInt.asIntN(64, 0n) ? 0 : BigInt.asIntN(64, _p) >= BigInt.asIntN(64, 2147483647n) ? 2147483647 : Number(BigInt.asIntN(32, _p)) | 0;
}
function _M0FP27whr77219evaltrace24json__get__nonneg__int64(obj, keys) {
  const _bind = keys.len;
  const _bind$2 = keys.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const key = _bind$2[_];
      const _bind$3 = _M0MPB3Map3getGsRPC14json4JsonE(obj, key);
      if (_bind$3 === undefined) {
      } else {
        const _Some = _bind$3;
        const _x = _Some;
        if (_x.$tag === 3) {
          const _Number = _x;
          const _n = _Number._0;
          if (!_M0FP27whr77219evaltrace18is__finite__double(_n) || _n <= 0) {
            return _M0FP27whr77219evaltrace24json__get__nonneg__int64N6constrS4084;
          } else {
            if (_n >= 2147483647) {
              return _M0FP27whr77219evaltrace24json__get__nonneg__int64N6constrS4085;
            } else {
              return $i64_trunc_f64(_n);
            }
          }
        }
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return undefined;
}
function _M0FP27whr77219evaltrace21json__extract__tokens(obj) {
  const _bind = _M0FP27whr77219evaltrace24json__get__nonneg__int64(obj, new _M0TPB5ArrayGsE(["total_tokens", "tokens"], 2));
  if (_bind === undefined) {
    const pt = _M0FP27whr77219evaltrace24json__get__nonneg__int64(obj, new _M0TPB5ArrayGsE(["prompt_tokens", "input_tokens"], 2));
    const ct = _M0FP27whr77219evaltrace24json__get__nonneg__int64(obj, new _M0TPB5ArrayGsE(["completion_tokens", "output_tokens"], 2));
    if (pt === undefined) {
      if (ct === undefined) {
        return undefined;
      } else {
        const _Some = ct;
        const _c = _Some;
        return BigInt.asIntN(64, _c) <= BigInt.asIntN(64, 0n) ? 0 : BigInt.asIntN(64, _c) >= BigInt.asIntN(64, 2147483647n) ? 2147483647 : Number(BigInt.asIntN(32, _c)) | 0;
      }
    } else {
      const _Some = pt;
      const _p = _Some;
      if (ct === undefined) {
        return BigInt.asIntN(64, _p) <= BigInt.asIntN(64, 0n) ? 0 : BigInt.asIntN(64, _p) >= BigInt.asIntN(64, 2147483647n) ? 2147483647 : Number(BigInt.asIntN(32, _p)) | 0;
      } else {
        const _Some$2 = ct;
        const _c = _Some$2;
        const _p$2 = BigInt.asUintN(64, _p + _c);
        return BigInt.asIntN(64, _p$2) <= BigInt.asIntN(64, 0n) ? 0 : BigInt.asIntN(64, _p$2) >= BigInt.asIntN(64, 2147483647n) ? 2147483647 : Number(BigInt.asIntN(32, _p$2)) | 0;
      }
    }
  } else {
    const _Some = _bind;
    const _t = _Some;
    return BigInt.asIntN(64, _t) <= BigInt.asIntN(64, 0n) ? 0 : BigInt.asIntN(64, _t) >= BigInt.asIntN(64, 2147483647n) ? 2147483647 : Number(BigInt.asIntN(32, _t)) | 0;
  }
}
function _M0FP27whr77219evaltrace23json__get__pass__status(obj) {
  const _bind = _M0FP27whr77219evaltrace15json__get__bool(obj, new _M0TPB5ArrayGsE(["pass", "passed", "ok", "success", "resolved", "correct"], 6));
  if (_bind === -1) {
    const _bind$2 = _M0FP27whr77219evaltrace17json__get__string(obj, new _M0TPB5ArrayGsE(["status", "outcome", "result"], 3));
    if (_bind$2 === undefined) {
      return -1;
    } else {
      const _Some = _bind$2;
      const _raw = _Some;
      const key = _M0FP27whr77219evaltrace12ascii__lower(_M0MPC16string10StringView9to__owned(_M0MPC16string6String4trim(_raw, undefined)));
      return key === "pass" || (key === "passed" || (key === "ok" || (key === "success" || (key === "succeeded" || (key === "resolved" || key === "correct"))))) ? _M0FP27whr77219evaltrace23json__get__pass__statusN6constrS4110 : key === "fail" || (key === "failed" || (key === "error" || (key === "timeout" || (key === "timed_out" || (key === "unresolved" || key === "incorrect"))))) ? _M0FP27whr77219evaltrace23json__get__pass__statusN6constrS4111 : -1;
    }
  } else {
    const _Some = _bind;
    const _b = _Some;
    return _b;
  }
}
function _M0FP27whr77219evaltrace20parse__case__outcome(item, idx) {
  if (item.$tag === 6) {
    const _Object = item;
    const _obj = _Object._0;
    const _bind = _M0FP27whr77219evaltrace21json__get__id__string(_obj, new _M0TPB5ArrayGsE(["case", "case_id", "name", "id"], 4));
    let case_id;
    if (_bind === undefined) {
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p = "case_";
      _string_builder.val = `${_string_builder.val}${_p}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, idx + 1 | 0);
      case_id = _string_builder.val;
    } else {
      const _Some = _bind;
      case_id = _Some;
    }
    const passed = _M0MPC16option6Option10unwrap__orGbE(_M0FP27whr77219evaltrace23json__get__pass__status(_obj), false);
    const _bind$2 = _M0FP27whr77219evaltrace27json__get__optional__string(_obj, new _M0TPB5ArrayGsE(["out", "output", "response", "actual"], 4));
    let output;
    if (_bind$2 === undefined) {
      output = "";
    } else {
      const _Some = _bind$2;
      output = _Some;
    }
    const error = _M0FP27whr77219evaltrace27json__get__optional__string(_obj, new _M0TPB5ArrayGsE(["error", "err", "exception"], 3));
    return new _M0TP27whr77219evaltrace11CaseOutcome(case_id, passed, output, error);
  } else {
    return undefined;
  }
}
function _M0FP27whr77219evaltrace19parse__self__rounds(obj) {
  const rounds = new _M0TPB5ArrayGRP27whr77219evaltrace10RoundScoreE([], 0);
  const _bind = _M0MPB3Map3getGsRPC14json4JsonE(obj, "self_rounds");
  if (_bind === undefined) {
  } else {
    const _Some = _bind;
    const _x = _Some;
    if (_x.$tag === 5) {
      const _Array = _x;
      const _items = _Array._0;
      const _bind$2 = _items.len;
      const _bind$3 = _items.buf;
      let _tmp = 0;
      while (true) {
        const idx = _tmp;
        if (idx < _bind$2) {
          const item = _bind$3[idx];
          switch (item.$tag) {
            case 5: {
              const _Array$2 = item;
              const _x$2 = _Array$2._0;
              if (_x$2.len === 2) {
                const _x$3 = _x$2.buf[0];
                if (_x$3.$tag === 3) {
                  const _Number = _x$3;
                  const _r = _Number._0;
                  const _x$4 = _x$2.buf[1];
                  if (_x$4.$tag === 3) {
                    const _Number$2 = _x$4;
                    const _p = _Number$2._0;
                    _M0MPC15array5Array4pushGRP27whr77219evaltrace9TaskDeltaE(rounds, new _M0TP27whr77219evaltrace10RoundScore(_M0MPC16double6Double7to__int(_r), _M0MPC16double6Double7to__int(_p)));
                  }
                }
              }
              break;
            }
            case 6: {
              const _Object = item;
              const _ro = _Object._0;
              const round = _M0MPC16option6Option10unwrap__orGiE(_M0FP27whr77219evaltrace14json__get__int(_ro, new _M0TPB5ArrayGsE(["round", "step", "index"], 3)), idx + 1 | 0);
              const passed = _M0MPC16option6Option10unwrap__orGiE(_M0FP27whr77219evaltrace14json__get__int(_ro, new _M0TPB5ArrayGsE(["pass", "passed", "score"], 3)), 0);
              _M0MPC15array5Array4pushGRP27whr77219evaltrace9TaskDeltaE(rounds, new _M0TP27whr77219evaltrace10RoundScore(round, passed));
              break;
            }
          }
          _tmp = idx + 1 | 0;
          continue;
        } else {
          break;
        }
      }
    }
  }
  return rounds;
}
function _M0FP27whr77219evaltrace21parse__record__object(obj, line_no) {
  const _bind = _M0FP27whr77219evaltrace21json__get__id__string(obj, new _M0TPB5ArrayGsE(["task_id", "instance_id", "sample_id", "task", "id", "name"], 6));
  let task_id;
  if (_bind === undefined) {
    return _M0FP27whr77219evaltrace21parse__record__objectN6constrS4157;
  } else {
    const _Some = _bind;
    task_id = _Some;
  }
  const _bind$2 = _M0FP27whr77219evaltrace17json__get__string(obj, new _M0TPB5ArrayGsE(["arm", "variant", "model", "config", "system", "agent"], 6));
  let arm;
  if (_bind$2 === undefined) {
    arm = "default";
  } else {
    const _Some = _bind$2;
    const _s = _Some;
    const _bind$3 = _M0MPC16string6String4trim(_s, undefined);
    if ((_bind$3.end - _bind$3.start | 0) > 0) {
      arm = _M0MPC16string10StringView9to__owned(_M0MPC16string6String4trim(_s, undefined));
    } else {
      arm = "default";
    }
  }
  const error = _M0FP27whr77219evaltrace27json__get__optional__string(obj, new _M0TPB5ArrayGsE(["error", "err", "exception"], 3));
  const raw_calls = _M0MPC16option6Option10unwrap__orGiE(_M0FP27whr77219evaltrace14json__get__int(obj, new _M0TPB5ArrayGsE(["llm_calls", "calls", "steps"], 3)), 0);
  const llm_calls = raw_calls < 0 ? 0 : raw_calls;
  const _bind$3 = _M0FP27whr77219evaltrace17json__get__double(obj, new _M0TPB5ArrayGsE(["elapsed_sec", "latency_sec", "duration_sec"], 3));
  let elapsed_sec;
  if (_bind$3.$tag === 1) {
    const _Some = _bind$3;
    const _s = _Some._0;
    elapsed_sec = !_M0FP27whr77219evaltrace18is__finite__double(_s) || _s < 0 ? 0 : _s;
  } else {
    const _bind$4 = _M0FP27whr77219evaltrace17json__get__double(obj, new _M0TPB5ArrayGsE(["elapsed_ms", "latency_ms", "duration_ms"], 3));
    if (_bind$4.$tag === 1) {
      const _Some = _bind$4;
      const _ms = _Some._0;
      elapsed_sec = !_M0FP27whr77219evaltrace18is__finite__double(_ms) || _ms < 0 ? 0 : _ms / 1000;
    } else {
      elapsed_sec = 0;
    }
  }
  const _bind$4 = _M0FP27whr77219evaltrace21json__extract__tokens(obj);
  let total_tokens;
  if (_bind$4 === undefined) {
    const _bind$5 = _M0MPB3Map3getGsRPC14json4JsonE(obj, "usage");
    if (_bind$5 === undefined) {
      total_tokens = 0;
    } else {
      const _Some = _bind$5;
      const _x = _Some;
      if (_x.$tag === 6) {
        const _Object = _x;
        const _usage = _Object._0;
        total_tokens = _M0MPC16option6Option10unwrap__orGiE(_M0FP27whr77219evaltrace21json__extract__tokens(_usage), 0);
      } else {
        total_tokens = 0;
      }
    }
  } else {
    const _Some = _bind$4;
    total_tokens = _Some;
  }
  const _bind$5 = _M0FP27whr77219evaltrace17json__get__double(obj, new _M0TPB5ArrayGsE(["cost_usd", "cost", "total_cost"], 3));
  let cost_usd;
  if (_bind$5.$tag === 1) {
    const _Some = _bind$5;
    const _c = _Some._0;
    cost_usd = !_M0FP27whr77219evaltrace18is__finite__double(_c) || _c < 0 ? 0 : _c;
  } else {
    const _bind$6 = _M0MPB3Map3getGsRPC14json4JsonE(obj, "usage");
    if (_bind$6 === undefined) {
      cost_usd = 0;
    } else {
      const _Some = _bind$6;
      const _x = _Some;
      if (_x.$tag === 6) {
        const _Object = _x;
        const _usage = _Object._0;
        const _bind$7 = _M0FP27whr77219evaltrace17json__get__double(_usage, new _M0TPB5ArrayGsE(["cost_usd", "cost", "total_cost"], 3));
        if (_bind$7.$tag === 1) {
          const _Some$2 = _bind$7;
          const _c = _Some$2._0;
          cost_usd = !_M0FP27whr77219evaltrace18is__finite__double(_c) || _c < 0 ? 0 : _c;
        } else {
          cost_usd = 0;
        }
      } else {
        cost_usd = 0;
      }
    }
  }
  const chosen_round = _M0FP27whr77219evaltrace14json__get__int(obj, new _M0TPB5ArrayGsE(["chosen_round", "selected_round"], 2));
  const self_rounds = _M0FP27whr77219evaltrace19parse__self__rounds(obj);
  const details = new _M0TPB5ArrayGRP27whr77219evaltrace11CaseOutcomeE([], 0);
  const _bind$6 = _M0MPB3Map3getGsRPC14json4JsonE(obj, "details");
  let details_field;
  if (_bind$6 === undefined) {
    details_field = _M0MPB3Map3getGsRPC14json4JsonE(obj, "cases");
  } else {
    const _Some = _bind$6;
    const _v = _Some;
    details_field = _v;
  }
  if (details_field === undefined) {
  } else {
    const _Some = details_field;
    const _x = _Some;
    if (_x.$tag === 5) {
      const _Array = _x;
      const _arr = _Array._0;
      const _bind$7 = _arr.len;
      const _bind$8 = _arr.buf;
      let _tmp = 0;
      while (true) {
        const idx = _tmp;
        if (idx < _bind$7) {
          const item = _bind$8[idx];
          const _bind$9 = _M0FP27whr77219evaltrace20parse__case__outcome(item, idx);
          if (_bind$9 === undefined) {
          } else {
            const _Some$2 = _bind$9;
            const _c = _Some$2;
            _M0MPC15array5Array4pushGRP27whr77219evaltrace9TaskDeltaE(details, _c);
          }
          _tmp = idx + 1 | 0;
          continue;
        } else {
          break;
        }
      }
    }
  }
  let passed_cases = 0;
  let total_cases = 0;
  if (details.len > 0) {
    let counted_pass = 0;
    const _bind$7 = details.len;
    const _bind$8 = details.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind$7) {
        const c = _bind$8[_];
        if (c.passed) {
          counted_pass = counted_pass + 1 | 0;
        }
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    passed_cases = _M0MPC16option6Option10unwrap__orGiE(_M0FP27whr77219evaltrace14json__get__int(obj, new _M0TPB5ArrayGsE(["hidden_pass", "passed", "pass_count"], 3)), counted_pass);
    total_cases = _M0MPC16option6Option10unwrap__orGiE(_M0FP27whr77219evaltrace14json__get__int(obj, new _M0TPB5ArrayGsE(["hidden_total", "total", "total_cases"], 3)), details.len);
  } else {
    const _bind$7 = _M0FP27whr77219evaltrace23json__get__pass__status(obj);
    if (_bind$7 === -1) {
      passed_cases = _M0MPC16option6Option10unwrap__orGiE(_M0FP27whr77219evaltrace14json__get__int(obj, new _M0TPB5ArrayGsE(["hidden_pass", "passed", "pass_count"], 3)), 0);
      total_cases = _M0MPC16option6Option10unwrap__orGiE(_M0FP27whr77219evaltrace14json__get__int(obj, new _M0TPB5ArrayGsE(["hidden_total", "total", "total_cases"], 3)), error === undefined ? 0 : 1);
    } else {
      const _Some = _bind$7;
      const _ok = _Some;
      const out = _M0MPC16option6Option10unwrap__orGsE(_M0FP27whr77219evaltrace27json__get__optional__string(obj, new _M0TPB5ArrayGsE(["out", "output", "response"], 3)), "");
      _M0MPC15array5Array4pushGRP27whr77219evaltrace9TaskDeltaE(details, new _M0TP27whr77219evaltrace11CaseOutcome("default", _ok, out, error));
      passed_cases = _ok ? 1 : 0;
      total_cases = 1;
    }
  }
  if (total_cases < passed_cases) {
    total_cases = passed_cases;
  }
  return new _M0DTPB6ResultGRP27whr77219evaltrace11TraceRecordsE2Ok(new _M0TP27whr77219evaltrace11TraceRecord(line_no, task_id, arm, passed_cases, total_cases, llm_calls, elapsed_sec, total_tokens, cost_usd, error, chosen_round, self_rounds, details));
}
function _M0FP27whr77219evaltrace12parse__jsonl(input) {
  const raw_lines = _M0FP27whr77219evaltrace12split__lines(input);
  const records = new _M0TPB5ArrayGRP27whr77219evaltrace11TraceRecordE([], 0);
  const diagnostics = new _M0TPB5ArrayGRP27whr77219evaltrace15ParseDiagnosticE([], 0);
  let total_lines = 0;
  const _bind = raw_lines.len;
  const _bind$2 = raw_lines.buf;
  let _tmp = 0;
  while (true) {
    const idx = _tmp;
    if (idx < _bind) {
      const raw_line = _bind$2[idx];
      _L: {
        const line_no = idx + 1 | 0;
        const trimmed = _M0MPC16string6String4trim(raw_line, undefined);
        if ((trimmed.end - trimmed.start | 0) === 0) {
          break _L;
        }
        total_lines = total_lines + 1 | 0;
        let parsed;
        let _try_err;
        _L$2: {
          _L$3: {
            const _bind$3 = _M0FPC14json13parse_2einner(trimmed, 128, false, false);
            let _tmp$2;
            if (_bind$3.$tag === 1) {
              const _ok = _bind$3;
              _tmp$2 = _ok._0;
            } else {
              const _err = _bind$3;
              _try_err = _err._0;
              break _L$3;
            }
            parsed = new _M0DTPB6ResultGRPC14json4JsonsE2Ok(_tmp$2);
            break _L$2;
          }
          parsed = new _M0DTPB6ResultGRPC14json4JsonsE3Err(_M0IP016_24default__implPB4Show10to__stringGRPC14json10ParseErrorE(_try_err));
        }
        if (parsed.$tag === 0) {
          const _Err = parsed;
          const _msg = _Err._0;
          const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          const _p = "JSON syntax error: ";
          _string_builder.val = `${_string_builder.val}${_p}`;
          _M0MPB13StringBuilder13write__objectGsE(_string_builder, _msg);
          _M0MPC15array5Array4pushGRP27whr77219evaltrace9TaskDeltaE(diagnostics, new _M0TP27whr77219evaltrace15ParseDiagnostic(line_no, _string_builder.val, _M0FP27whr77219evaltrace17truncate__excerpt(_M0MPC16string10StringView9to__owned(trimmed), 90)));
        } else {
          const _Ok = parsed;
          const _x = _Ok._0;
          if (_x.$tag === 6) {
            const _Object = _x;
            const _obj = _Object._0;
            const _bind$3 = _M0FP27whr77219evaltrace21parse__record__object(_obj, line_no);
            if (_bind$3.$tag === 1) {
              const _Ok$2 = _bind$3;
              const _rec = _Ok$2._0;
              _M0MPC15array5Array4pushGRP27whr77219evaltrace9TaskDeltaE(records, _rec);
            } else {
              const _Err = _bind$3;
              const _msg = _Err._0;
              _M0MPC15array5Array4pushGRP27whr77219evaltrace9TaskDeltaE(diagnostics, new _M0TP27whr77219evaltrace15ParseDiagnostic(line_no, _msg, _M0FP27whr77219evaltrace17truncate__excerpt(_M0MPC16string10StringView9to__owned(trimmed), 90)));
            }
          } else {
            _M0MPC15array5Array4pushGRP27whr77219evaltrace9TaskDeltaE(diagnostics, new _M0TP27whr77219evaltrace15ParseDiagnostic(line_no, "expected JSON object per JSONL line", _M0FP27whr77219evaltrace17truncate__excerpt(_M0MPC16string10StringView9to__owned(trimmed), 90)));
          }
        }
        break _L;
      }
      _tmp = idx + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0TP27whr77219evaltrace11ParseResult(records, diagnostics, total_lines);
}
function _M0MP27whr77219evaltrace10GatePolicy5empty() {
  return new _M0TP27whr77219evaltrace10GatePolicy(undefined, _M0DTPC16option6OptionGdE4None__, _M0DTPC16option6OptionGdE4None__, undefined, undefined, _M0DTPC16option6OptionGdE4None__, _M0DTPC16option6OptionGdE4None__, undefined, undefined);
}
function _M0MP27whr77219evaltrace10GatePolicy19recommended_2einner(target_arm) {
  return new _M0TP27whr77219evaltrace10GatePolicy(target_arm, _M0MP27whr77219evaltrace10GatePolicy19recommended_2einnerN6constrS4257, _M0DTPC16option6OptionGdE4None__, _M0MP27whr77219evaltrace10GatePolicy19recommended_2einnerN6constrS4258, undefined, _M0MP27whr77219evaltrace10GatePolicy19recommended_2einnerN6constrS4259, _M0DTPC16option6OptionGdE4None__, _M0MP27whr77219evaltrace10GatePolicy19recommended_2einnerN6constrS4260, undefined);
}
function _M0MP27whr77219evaltrace10GatePolicy11recommended(target_arm$46$opt) {
  let target_arm;
  if (target_arm$46$opt.$tag === 1) {
    const _Some = target_arm$46$opt;
    target_arm = _Some._0;
  } else {
    target_arm = undefined;
  }
  return _M0MP27whr77219evaltrace10GatePolicy19recommended_2einner(target_arm);
}
function _M0FP27whr77219evaltrace22select__arm__for__gate(report, requested) {
  if (requested === undefined) {
    const _bind = report.comparison;
    if (_bind === undefined) {
      if (report.arms.len > 0) {
        const _bind$2 = report.arms;
        const _bind$3 = report.arms.len - 1 | 0;
        if (_bind$3 < 0 || _bind$3 >= _bind$2.len) {
          $panic();
        }
        return _bind$2.buf[_bind$3];
      } else {
        return undefined;
      }
    } else {
      const _Some = _bind;
      const _cmp = _Some;
      const _bind$2 = report.arms;
      const _bind$3 = _bind$2.len;
      const _bind$4 = _bind$2.buf;
      let _tmp = 0;
      while (true) {
        const _ = _tmp;
        if (_ < _bind$3) {
          const arm = _bind$4[_];
          if (arm.arm === _cmp.candidate_arm) {
            return arm;
          }
          _tmp = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      if (report.arms.len > 0) {
        const _bind$5 = report.arms;
        const _bind$6 = report.arms.len - 1 | 0;
        if (_bind$6 < 0 || _bind$6 >= _bind$5.len) {
          $panic();
        }
        return _bind$5.buf[_bind$6];
      } else {
        return undefined;
      }
    }
  } else {
    const _Some = requested;
    const _name = _Some;
    const _bind = report.arms;
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind$2) {
        const arm = _bind$3[_];
        if (arm.arm === _name) {
          return arm;
        }
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return undefined;
  }
}
function _M0FP27whr77219evaltrace14evaluate__gate(report, policy) {
  const violations = new _M0TPB5ArrayGRP27whr77219evaltrace13GateViolationE([], 0);
  let checked_rules = 0;
  const _bind = policy.max_parse_errors;
  if (_bind === undefined) {
  } else {
    const _Some = _bind;
    const _max_err = _Some;
    checked_rules = checked_rules + 1 | 0;
    if (report.parse_error_count > _max_err) {
      const _tmp = _M0MPC13int3Int18to__string_2einner(report.parse_error_count, 10);
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p = "<= ";
      _string_builder.val = `${_string_builder.val}${_p}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, _max_err);
      const _tmp$2 = _string_builder.val;
      const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$2 = "JSONL parse error count (";
      _string_builder$2.val = `${_string_builder$2.val}${_p$2}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder$2, report.parse_error_count);
      const _p$3 = ") exceeded limit (";
      _string_builder$2.val = `${_string_builder$2.val}${_p$3}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder$2, _max_err);
      const _p$4 = ")";
      _string_builder$2.val = `${_string_builder$2.val}${_p$4}`;
      _M0MPC15array5Array4pushGRP27whr77219evaltrace9TaskDeltaE(violations, new _M0TP27whr77219evaltrace13GateViolation("max_parse_errors", _tmp, _tmp$2, _string_builder$2.val));
    }
  }
  const selected_arm = _M0FP27whr77219evaltrace22select__arm__for__gate(report, policy.target_arm);
  let evaluated_arm;
  if (selected_arm === undefined) {
    evaluated_arm = policy.target_arm;
  } else {
    const _Some = selected_arm;
    const _a = _Some;
    evaluated_arm = _a.arm;
  }
  const _bind$2 = policy.target_arm;
  if (_bind$2 === undefined) {
  } else {
    const _Some = _bind$2;
    const _name = _Some;
    if (selected_arm === undefined) {
      checked_rules = checked_rules + 1 | 0;
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p = "requested target arm `";
      _string_builder.val = `${_string_builder.val}${_p}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, _name);
      const _p$2 = "` was not found in trace dataset";
      _string_builder.val = `${_string_builder.val}${_p$2}`;
      _M0MPC15array5Array4pushGRP27whr77219evaltrace9TaskDeltaE(violations, new _M0TP27whr77219evaltrace13GateViolation("target_arm_exists", "missing", _name, _string_builder.val));
    }
  }
  if (selected_arm === undefined) {
    const _bind$3 = policy.min_pass_rate;
    let has_arm_rule;
    if (_bind$3.$tag === 1) {
      has_arm_rule = true;
    } else {
      const _bind$4 = policy.min_task_pass_rate;
      if (_bind$4.$tag === 1) {
        has_arm_rule = true;
      } else {
        const _bind$5 = policy.max_runtime_error_rate;
        if (_bind$5.$tag === 1) {
          has_arm_rule = true;
        } else {
          const _bind$6 = policy.max_p95_latency_sec;
          if (_bind$6.$tag === 1) {
            has_arm_rule = true;
          } else {
            has_arm_rule = false;
          }
        }
      }
    }
    if (has_arm_rule) {
      const _bind$4 = policy.target_arm;
      if (_bind$4 === undefined) {
        checked_rules = checked_rules + 1 | 0;
        _M0MPC15array5Array4pushGRP27whr77219evaltrace9TaskDeltaE(violations, _M0FP27whr77219evaltrace14evaluate__gateN6recordS4288);
      }
    }
  } else {
    const _Some = selected_arm;
    const _arm = _Some;
    const _bind$3 = policy.min_pass_rate;
    if (_bind$3.$tag === 1) {
      const _Some$2 = _bind$3;
      const _min_pr = _Some$2._0;
      checked_rules = checked_rules + 1 | 0;
      if (_arm.pass_rate + 1e-007 < _min_pr) {
        const _tmp = _M0FP27whr77219evaltrace11format__pct(_arm.pass_rate);
        const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p = ">= ";
        _string_builder.val = `${_string_builder.val}${_p}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP27whr77219evaltrace11format__pct(_min_pr));
        const _tmp$2 = _string_builder.val;
        const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p$2 = "arm `";
        _string_builder$2.val = `${_string_builder$2.val}${_p$2}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _arm.arm);
        const _p$3 = "` pass rate ";
        _string_builder$2.val = `${_string_builder$2.val}${_p$3}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _M0FP27whr77219evaltrace11format__pct(_arm.pass_rate));
        const _p$4 = " is below ";
        _string_builder$2.val = `${_string_builder$2.val}${_p$4}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _M0FP27whr77219evaltrace11format__pct(_min_pr));
        _M0MPC15array5Array4pushGRP27whr77219evaltrace9TaskDeltaE(violations, new _M0TP27whr77219evaltrace13GateViolation("min_pass_rate", _tmp, _tmp$2, _string_builder$2.val));
      }
    }
    const _bind$4 = policy.min_task_pass_rate;
    if (_bind$4.$tag === 1) {
      const _Some$2 = _bind$4;
      const _min_tpr = _Some$2._0;
      checked_rules = checked_rules + 1 | 0;
      if (_arm.task_pass_rate + 1e-007 < _min_tpr) {
        const _tmp = _M0FP27whr77219evaltrace11format__pct(_arm.task_pass_rate);
        const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p = ">= ";
        _string_builder.val = `${_string_builder.val}${_p}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP27whr77219evaltrace11format__pct(_min_tpr));
        const _tmp$2 = _string_builder.val;
        const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p$2 = "arm `";
        _string_builder$2.val = `${_string_builder$2.val}${_p$2}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _arm.arm);
        const _p$3 = "` full-task pass rate ";
        _string_builder$2.val = `${_string_builder$2.val}${_p$3}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _M0FP27whr77219evaltrace11format__pct(_arm.task_pass_rate));
        const _p$4 = " is below ";
        _string_builder$2.val = `${_string_builder$2.val}${_p$4}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _M0FP27whr77219evaltrace11format__pct(_min_tpr));
        _M0MPC15array5Array4pushGRP27whr77219evaltrace9TaskDeltaE(violations, new _M0TP27whr77219evaltrace13GateViolation("min_task_pass_rate", _tmp, _tmp$2, _string_builder$2.val));
      }
    }
    const _bind$5 = policy.max_runtime_error_rate;
    if (_bind$5.$tag === 1) {
      const _Some$2 = _bind$5;
      const _max_err_rate = _Some$2._0;
      checked_rules = checked_rules + 1 | 0;
      if (_arm.runtime_error_rate > _max_err_rate + 1e-007) {
        const _tmp = _M0FP27whr77219evaltrace11format__pct(_arm.runtime_error_rate);
        const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p = "<= ";
        _string_builder.val = `${_string_builder.val}${_p}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP27whr77219evaltrace11format__pct(_max_err_rate));
        const _tmp$2 = _string_builder.val;
        const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p$2 = "arm `";
        _string_builder$2.val = `${_string_builder$2.val}${_p$2}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _arm.arm);
        const _p$3 = "` runtime/tool error rate ";
        _string_builder$2.val = `${_string_builder$2.val}${_p$3}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _M0FP27whr77219evaltrace11format__pct(_arm.runtime_error_rate));
        const _p$4 = " exceeded ";
        _string_builder$2.val = `${_string_builder$2.val}${_p$4}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _M0FP27whr77219evaltrace11format__pct(_max_err_rate));
        _M0MPC15array5Array4pushGRP27whr77219evaltrace9TaskDeltaE(violations, new _M0TP27whr77219evaltrace13GateViolation("max_runtime_error_rate", _tmp, _tmp$2, _string_builder$2.val));
      }
    }
    const _bind$6 = policy.max_p95_latency_sec;
    if (_bind$6.$tag === 1) {
      const _Some$2 = _bind$6;
      const _max_p95 = _Some$2._0;
      checked_rules = checked_rules + 1 | 0;
      if (_arm.p95_latency_sec > _max_p95 + 1e-007) {
        const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP27whr77219evaltrace13format__fixed(_arm.p95_latency_sec, 2));
        const _p = "s";
        _string_builder.val = `${_string_builder.val}${_p}`;
        const _tmp = _string_builder.val;
        const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p$2 = "<= ";
        _string_builder$2.val = `${_string_builder$2.val}${_p$2}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _M0FP27whr77219evaltrace13format__fixed(_max_p95, 2));
        const _p$3 = "s";
        _string_builder$2.val = `${_string_builder$2.val}${_p$3}`;
        const _tmp$2 = _string_builder$2.val;
        const _string_builder$3 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p$4 = "arm `";
        _string_builder$3.val = `${_string_builder$3.val}${_p$4}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _arm.arm);
        const _p$5 = "` P95 latency ";
        _string_builder$3.val = `${_string_builder$3.val}${_p$5}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _M0FP27whr77219evaltrace13format__fixed(_arm.p95_latency_sec, 2));
        const _p$6 = "s exceeded ";
        _string_builder$3.val = `${_string_builder$3.val}${_p$6}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _M0FP27whr77219evaltrace13format__fixed(_max_p95, 2));
        const _p$7 = "s";
        _string_builder$3.val = `${_string_builder$3.val}${_p$7}`;
        _M0MPC15array5Array4pushGRP27whr77219evaltrace9TaskDeltaE(violations, new _M0TP27whr77219evaltrace13GateViolation("max_p95_latency_sec", _tmp, _tmp$2, _string_builder$3.val));
      }
    }
  }
  const _bind$3 = policy.max_regressions;
  if (_bind$3 === undefined) {
  } else {
    const _Some = _bind$3;
    const _max_reg = _Some;
    checked_rules = checked_rules + 1 | 0;
    const _bind$4 = report.comparison;
    if (_bind$4 === undefined) {
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p = "<= ";
      _string_builder.val = `${_string_builder.val}${_p}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, _max_reg);
      _M0MPC15array5Array4pushGRP27whr77219evaltrace9TaskDeltaE(violations, new _M0TP27whr77219evaltrace13GateViolation("max_regressions", "no_comparison", _string_builder.val, "cannot verify max_regressions: pairwise comparison requires at least two arms"));
    } else {
      const _Some$2 = _bind$4;
      const _cmp = _Some$2;
      if (_cmp.shared_tasks > 0) {
        if (_cmp.regressed_tasks > _max_reg) {
          const _tmp = _M0MPC13int3Int18to__string_2einner(_cmp.regressed_tasks, 10);
          const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          const _p = "<= ";
          _string_builder.val = `${_string_builder.val}${_p}`;
          _M0MPB13StringBuilder13write__objectGiE(_string_builder, _max_reg);
          const _tmp$2 = _string_builder.val;
          const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          const _p$2 = "regressed tasks (";
          _string_builder$2.val = `${_string_builder$2.val}${_p$2}`;
          _M0MPB13StringBuilder13write__objectGiE(_string_builder$2, _cmp.regressed_tasks);
          const _p$3 = ") vs baseline `";
          _string_builder$2.val = `${_string_builder$2.val}${_p$3}`;
          _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _cmp.baseline_arm);
          const _p$4 = "` exceeded limit (";
          _string_builder$2.val = `${_string_builder$2.val}${_p$4}`;
          _M0MPB13StringBuilder13write__objectGiE(_string_builder$2, _max_reg);
          const _p$5 = ")";
          _string_builder$2.val = `${_string_builder$2.val}${_p$5}`;
          _M0MPC15array5Array4pushGRP27whr77219evaltrace9TaskDeltaE(violations, new _M0TP27whr77219evaltrace13GateViolation("max_regressions", _tmp, _tmp$2, _string_builder$2.val));
        }
      } else {
        const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p = "<= ";
        _string_builder.val = `${_string_builder.val}${_p}`;
        _M0MPB13StringBuilder13write__objectGiE(_string_builder, _max_reg);
        const _tmp = _string_builder.val;
        const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p$2 = "cannot verify max_regressions: no shared tasks between `";
        _string_builder$2.val = `${_string_builder$2.val}${_p$2}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _cmp.baseline_arm);
        const _p$3 = "` and `";
        _string_builder$2.val = `${_string_builder$2.val}${_p$3}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _cmp.candidate_arm);
        const _p$4 = "`";
        _string_builder$2.val = `${_string_builder$2.val}${_p$4}`;
        _M0MPC15array5Array4pushGRP27whr77219evaltrace9TaskDeltaE(violations, new _M0TP27whr77219evaltrace13GateViolation("max_regressions", "no_shared_tasks", _tmp, _string_builder$2.val));
      }
    }
  }
  const _bind$4 = policy.max_overfit_tasks;
  if (_bind$4 === undefined) {
  } else {
    const _Some = _bind$4;
    const _max_ov = _Some;
    checked_rules = checked_rules + 1 | 0;
    const _bind$5 = report.comparison;
    if (_bind$5 === undefined) {
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p = "<= ";
      _string_builder.val = `${_string_builder.val}${_p}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, _max_ov);
      _M0MPC15array5Array4pushGRP27whr77219evaltrace9TaskDeltaE(violations, new _M0TP27whr77219evaltrace13GateViolation("max_overfit_tasks", "no_comparison", _string_builder.val, "cannot verify max_overfit_tasks: pairwise comparison requires at least two arms"));
    } else {
      const _Some$2 = _bind$5;
      const _cmp = _Some$2;
      if (_cmp.shared_tasks > 0) {
        const count = report.overfit_tasks.len;
        if (count > _max_ov) {
          const _tmp = _M0MPC13int3Int18to__string_2einner(count, 10);
          const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          const _p = "<= ";
          _string_builder.val = `${_string_builder.val}${_p}`;
          _M0MPB13StringBuilder13write__objectGiE(_string_builder, _max_ov);
          const _tmp$2 = _string_builder.val;
          const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          const _p$2 = "overfit / drop-vs-baseline tasks (";
          _string_builder$2.val = `${_string_builder$2.val}${_p$2}`;
          _M0MPB13StringBuilder13write__objectGiE(_string_builder$2, count);
          const _p$3 = ") exceeded limit (";
          _string_builder$2.val = `${_string_builder$2.val}${_p$3}`;
          _M0MPB13StringBuilder13write__objectGiE(_string_builder$2, _max_ov);
          const _p$4 = ")";
          _string_builder$2.val = `${_string_builder$2.val}${_p$4}`;
          _M0MPC15array5Array4pushGRP27whr77219evaltrace9TaskDeltaE(violations, new _M0TP27whr77219evaltrace13GateViolation("max_overfit_tasks", _tmp, _tmp$2, _string_builder$2.val));
        }
      } else {
        const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p = "<= ";
        _string_builder.val = `${_string_builder.val}${_p}`;
        _M0MPB13StringBuilder13write__objectGiE(_string_builder, _max_ov);
        const _tmp = _string_builder.val;
        const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p$2 = "cannot verify max_overfit_tasks: no shared tasks between `";
        _string_builder$2.val = `${_string_builder$2.val}${_p$2}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _cmp.baseline_arm);
        const _p$3 = "` and `";
        _string_builder$2.val = `${_string_builder$2.val}${_p$3}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _cmp.candidate_arm);
        const _p$4 = "`";
        _string_builder$2.val = `${_string_builder$2.val}${_p$4}`;
        _M0MPC15array5Array4pushGRP27whr77219evaltrace9TaskDeltaE(violations, new _M0TP27whr77219evaltrace13GateViolation("max_overfit_tasks", "no_shared_tasks", _tmp, _string_builder$2.val));
      }
    }
  }
  const _bind$5 = policy.min_net_case_delta;
  if (_bind$5 === undefined) {
  } else {
    const _Some = _bind$5;
    const _min_delta = _Some;
    checked_rules = checked_rules + 1 | 0;
    const _bind$6 = report.comparison;
    if (_bind$6 === undefined) {
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p = ">= ";
      _string_builder.val = `${_string_builder.val}${_p}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, _min_delta);
      _M0MPC15array5Array4pushGRP27whr77219evaltrace9TaskDeltaE(violations, new _M0TP27whr77219evaltrace13GateViolation("min_net_case_delta", "no_comparison", _string_builder.val, "cannot verify min_net_case_delta: pairwise comparison requires at least two arms"));
    } else {
      const _Some$2 = _bind$6;
      const _cmp = _Some$2;
      if (_cmp.shared_tasks > 0) {
        if (_cmp.net_case_delta < _min_delta) {
          const _tmp = _M0MPC13int3Int18to__string_2einner(_cmp.net_case_delta, 10);
          const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          const _p = ">= ";
          _string_builder.val = `${_string_builder.val}${_p}`;
          _M0MPB13StringBuilder13write__objectGiE(_string_builder, _min_delta);
          const _tmp$2 = _string_builder.val;
          const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          const _p$2 = "net case delta (";
          _string_builder$2.val = `${_string_builder$2.val}${_p$2}`;
          _M0MPB13StringBuilder13write__objectGiE(_string_builder$2, _cmp.net_case_delta);
          const _p$3 = ") vs baseline `";
          _string_builder$2.val = `${_string_builder$2.val}${_p$3}`;
          _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _cmp.baseline_arm);
          const _p$4 = "` is below ";
          _string_builder$2.val = `${_string_builder$2.val}${_p$4}`;
          _M0MPB13StringBuilder13write__objectGiE(_string_builder$2, _min_delta);
          _M0MPC15array5Array4pushGRP27whr77219evaltrace9TaskDeltaE(violations, new _M0TP27whr77219evaltrace13GateViolation("min_net_case_delta", _tmp, _tmp$2, _string_builder$2.val));
        }
      } else {
        const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p = ">= ";
        _string_builder.val = `${_string_builder.val}${_p}`;
        _M0MPB13StringBuilder13write__objectGiE(_string_builder, _min_delta);
        const _tmp = _string_builder.val;
        const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p$2 = "cannot verify min_net_case_delta: no shared tasks between `";
        _string_builder$2.val = `${_string_builder$2.val}${_p$2}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _cmp.baseline_arm);
        const _p$3 = "` and `";
        _string_builder$2.val = `${_string_builder$2.val}${_p$3}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _cmp.candidate_arm);
        const _p$4 = "`";
        _string_builder$2.val = `${_string_builder$2.val}${_p$4}`;
        _M0MPC15array5Array4pushGRP27whr77219evaltrace9TaskDeltaE(violations, new _M0TP27whr77219evaltrace13GateViolation("min_net_case_delta", "no_shared_tasks", _tmp, _string_builder$2.val));
      }
    }
  }
  return new _M0TP27whr77219evaltrace11GateVerdict(violations.len === 0, evaluated_arm, checked_rules, violations);
}
function _M0FP27whr77219evaltrace17escape__csv__cell(s) {
  let needs_quote = false;
  const _bind = s.length;
  let _tmp = 0;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$2 = s.charCodeAt(_string_index);
        if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind) {
          const _bind$3 = s.charCodeAt(_string_index + 1 | 0);
          if (_bind$3 >= 56320 && _bind$3 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$2;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$2;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      if (_decoded_char === 44 || (_decoded_char === 34 || (_decoded_char === 10 || _decoded_char === 13))) {
        needs_quote = true;
        break;
      }
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  if (!needs_quote) {
    return s;
  }
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0IPB13StringBuilderPB6Logger11write__char(buf, 34);
  const _bind$2 = s.length;
  let _tmp$2 = 0;
  while (true) {
    const _string_index = _tmp$2;
    if (_string_index < _bind$2) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$3 = s.charCodeAt(_string_index);
        if (_bind$3 >= 55296 && _bind$3 <= 56319 && (_string_index + 1 | 0) < _bind$2) {
          const _bind$4 = s.charCodeAt(_string_index + 1 | 0);
          if (_bind$4 >= 56320 && _bind$4 <= 57343) {
            const _tmp$3 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$3 - 55296 | 0, 1024) | 0) + _bind$4 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$3;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$3 = _string_index + 1 | 0;
            const _p = _bind$3;
            _decoded_next_string_index = _tmp$3;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$3 = _string_index + 1 | 0;
          const _p = _bind$3;
          _decoded_next_string_index = _tmp$3;
          _decoded_char = _p;
          break _L;
        }
      }
      if (_decoded_char === 34) {
        const _p = "\"\"";
        buf.val = `${buf.val}${_p}`;
      } else {
        _M0IPB13StringBuilderPB6Logger11write__char(buf, _decoded_char);
      }
      _tmp$2 = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  _M0IPB13StringBuilderPB6Logger11write__char(buf, 34);
  return buf.val;
}
function _M0FP27whr77219evaltrace15write__csv__row(buf, cells) {
  const _bind = cells.len;
  const _bind$2 = cells.buf;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      const cell = _bind$2[i];
      if (i > 0) {
        _M0IPB13StringBuilderPB6Logger11write__char(buf, 44);
      }
      const _p = _M0FP27whr77219evaltrace17escape__csv__cell(cell);
      buf.val = `${buf.val}${_p}`;
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  _M0IPB13StringBuilderPB6Logger11write__char(buf, 10);
}
function _M0FP27whr77219evaltrace11escape__xml(s) {
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _bind = s.length;
  let _tmp = 0;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$2 = s.charCodeAt(_string_index);
        if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind) {
          const _bind$3 = s.charCodeAt(_string_index + 1 | 0);
          if (_bind$3 >= 56320 && _bind$3 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$2;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$2;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      const code = _decoded_char;
      if (code === 38) {
        const _p = "&amp;";
        buf.val = `${buf.val}${_p}`;
      } else {
        if (code === 60) {
          const _p = "&lt;";
          buf.val = `${buf.val}${_p}`;
        } else {
          if (code === 62) {
            const _p = "&gt;";
            buf.val = `${buf.val}${_p}`;
          } else {
            if (code === 34) {
              const _p = "&quot;";
              buf.val = `${buf.val}${_p}`;
            } else {
              if (code === 39) {
                const _p = "&apos;";
                buf.val = `${buf.val}${_p}`;
              } else {
                if (code < 32 && (code !== 9 && (code !== 10 && code !== 13)) || (code === 127 || (code === 65534 || code === 65535))) {
                } else {
                  _M0IPB13StringBuilderPB6Logger11write__char(buf, _decoded_char);
                }
              }
            }
          }
        }
      }
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  return buf.val;
}
function _M0FP27whr77219evaltrace19render__csv_2einner(report, verdict) {
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0FP27whr77219evaltrace15write__csv__row(buf, new _M0TPB5ArrayGsE(["arm", "record_count", "total_tasks", "full_pass_tasks", "task_pass_rate", "total_cases", "passed_cases", "failed_cases", "pass_rate", "ci95_lower", "ci95_upper", "runtime_error_rate", "total_llm_calls", "avg_llm_calls", "total_tokens", "total_cost_usd", "avg_latency_sec", "p50_latency_sec", "p95_latency_sec", "e1_path_or_input", "e2_fixture_overfit", "e3_logic_or_boundary", "e4_runtime_or_syntax", "e5_tool_or_timeout", "e6_checker_or_harness", "gate_status"], 26));
  const _bind = report.arms;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const arm = _bind$3[_];
      let gate_status;
      if (verdict === undefined) {
        gate_status = "";
      } else {
        const _Some = verdict;
        const _v = _Some;
        const _bind$4 = _v.evaluated_arm;
        if (_bind$4 === undefined) {
          gate_status = "";
        } else {
          const _Some$2 = _bind$4;
          const _eval_arm = _Some$2;
          gate_status = _eval_arm === arm.arm ? (_v.passed ? "PASS" : "FAIL") : "";
        }
      }
      _M0FP27whr77219evaltrace15write__csv__row(buf, new _M0TPB5ArrayGsE([arm.arm, _M0MPC13int3Int18to__string_2einner(arm.record_count, 10), _M0MPC13int3Int18to__string_2einner(arm.total_tasks, 10), _M0MPC13int3Int18to__string_2einner(arm.full_pass_tasks, 10), _M0FP27whr77219evaltrace13format__fixed(arm.task_pass_rate, 4), _M0MPC13int3Int18to__string_2einner(arm.total_cases, 10), _M0MPC13int3Int18to__string_2einner(arm.passed_cases, 10), _M0MPC13int3Int18to__string_2einner(arm.failed_cases, 10), _M0FP27whr77219evaltrace13format__fixed(arm.pass_rate, 4), _M0FP27whr77219evaltrace13format__fixed(arm.pass_rate_ci95.lower, 4), _M0FP27whr77219evaltrace13format__fixed(arm.pass_rate_ci95.upper, 4), _M0FP27whr77219evaltrace13format__fixed(arm.runtime_error_rate, 4), _M0MPC13int3Int18to__string_2einner(arm.total_llm_calls, 10), _M0FP27whr77219evaltrace13format__fixed(arm.avg_llm_calls, 2), _M0MPC13int3Int18to__string_2einner(arm.total_tokens, 10), _M0FP27whr77219evaltrace13format__fixed(arm.total_cost_usd, 4), _M0FP27whr77219evaltrace13format__fixed(arm.avg_latency_sec, 3), _M0FP27whr77219evaltrace13format__fixed(arm.p50_latency_sec, 3), _M0FP27whr77219evaltrace13format__fixed(arm.p95_latency_sec, 3), _M0MPC13int3Int18to__string_2einner(_M0FP27whr77219evaltrace19category__count__of(arm.category_counts, 0), 10), _M0MPC13int3Int18to__string_2einner(_M0FP27whr77219evaltrace19category__count__of(arm.category_counts, 1), 10), _M0MPC13int3Int18to__string_2einner(_M0FP27whr77219evaltrace19category__count__of(arm.category_counts, 2), 10), _M0MPC13int3Int18to__string_2einner(_M0FP27whr77219evaltrace19category__count__of(arm.category_counts, 3), 10), _M0MPC13int3Int18to__string_2einner(_M0FP27whr77219evaltrace19category__count__of(arm.category_counts, 4), 10), _M0MPC13int3Int18to__string_2einner(_M0FP27whr77219evaltrace19category__count__of(arm.category_counts, 5), 10), gate_status], 26));
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return buf.val;
}
function _M0FP27whr77219evaltrace23render__comparison__csv(comparison) {
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0FP27whr77219evaltrace15write__csv__row(buf, new _M0TPB5ArrayGsE(["baseline_arm", "candidate_arm", "task_id", "baseline_pass", "candidate_pass", "total_cases", "delta", "status"], 8));
  const _bind = comparison.task_deltas;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const td = _bind$3[_];
      _M0FP27whr77219evaltrace15write__csv__row(buf, new _M0TPB5ArrayGsE([comparison.baseline_arm, comparison.candidate_arm, td.task_id, _M0MPC13int3Int18to__string_2einner(td.baseline_pass, 10), _M0MPC13int3Int18to__string_2einner(td.candidate_pass, 10), _M0MPC13int3Int18to__string_2einner(td.total_cases, 10), _M0MPC13int3Int18to__string_2einner(td.delta, 10), _M0MP27whr77219evaltrace11DeltaStatus7as__str(td.status)], 8));
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return buf.val;
}
function _M0FP27whr77219evaltrace20render__samples__csv(report) {
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0FP27whr77219evaltrace15write__csv__row(buf, new _M0TPB5ArrayGsE(["line", "arm", "task_id", "case_id", "category", "matched_rule", "excerpt"], 7));
  const _bind = report.arms;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const arm = _bind$3[_];
      const _bind$4 = arm.samples;
      const _bind$5 = _bind$4.len;
      const _bind$6 = _bind$4.buf;
      let _tmp$2 = 0;
      while (true) {
        const _$2 = _tmp$2;
        if (_$2 < _bind$5) {
          const s = _bind$6[_$2];
          _M0FP27whr77219evaltrace15write__csv__row(buf, new _M0TPB5ArrayGsE([_M0MPC13int3Int18to__string_2einner(s.line, 10), s.arm, s.task_id, s.case_id, _M0MP27whr77219evaltrace15FailureCategory4code(s.category), s.matched_rule, s.excerpt], 7));
          _tmp$2 = _$2 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return buf.val;
}
function _M0FP27whr77219evaltrace20write__xml__property(buf, name, value) {
  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "      <property name=\"";
  _string_builder.val = `${_string_builder.val}${_p}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP27whr77219evaltrace11escape__xml(name));
  const _p$2 = "\" value=\"";
  _string_builder.val = `${_string_builder.val}${_p$2}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP27whr77219evaltrace11escape__xml(value));
  const _p$3 = "\"/>\n";
  _string_builder.val = `${_string_builder.val}${_p$3}`;
  const _p$4 = _string_builder.val;
  buf.val = `${buf.val}${_p$4}`;
}
function _M0FP27whr77219evaltrace26render__junit__xml_2einner(report, verdict, suite_name) {
  let effective_suite;
  const _bind = _M0MPC16string6String4trim(suite_name, undefined);
  if ((_bind.end - _bind.start | 0) > 0) {
    effective_suite = _M0MPC16string10StringView9to__owned(_M0MPC16string6String4trim(suite_name, undefined));
  } else {
    effective_suite = "evaltrace";
  }
  const suites_buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  let total_tests = 0;
  let total_failures = 0;
  let total_errors = 0;
  let total_time = 0;
  const _bind$2 = report.arms;
  const _bind$3 = _bind$2.len;
  const _bind$4 = _bind$2.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$3) {
      const arm = _bind$4[_];
      let suite_tests = 0;
      let suite_failures = 0;
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, effective_suite);
      const _p = ".arm.";
      _string_builder.val = `${_string_builder.val}${_p}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, arm.arm);
      const arm_suite_name = _string_builder.val;
      const raw_arm_time = arm.avg_latency_sec * (arm.record_count + 0);
      const arm_time = _M0FP27whr77219evaltrace18is__finite__double(raw_arm_time) && raw_arm_time > 0 ? raw_arm_time : 0;
      total_time = total_time + arm_time;
      const cases_buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _bind$5 = [];
      const seen_case_keys = _M0MPB3Map3MapGsiE(new _M0TPB9ArrayViewGUsiEE(_bind$5, 0, 0), undefined);
      const _bind$6 = arm.samples;
      const _bind$7 = _bind$6.len;
      const _bind$8 = _bind$6.buf;
      let _tmp$2 = 0;
      while (true) {
        const _$2 = _tmp$2;
        if (_$2 < _bind$7) {
          const s = _bind$8[_$2];
          suite_tests = suite_tests + 1 | 0;
          suite_failures = suite_failures + 1 | 0;
          const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, effective_suite);
          const _p$2 = ".";
          _string_builder$2.val = `${_string_builder$2.val}${_p$2}`;
          _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, arm.arm);
          const _p$3 = ".";
          _string_builder$2.val = `${_string_builder$2.val}${_p$3}`;
          _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, s.task_id);
          const classname = _string_builder$2.val;
          const _string_builder$3 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, classname);
          const _p$4 = "\u0000";
          _string_builder$3.val = `${_string_builder$3.val}${_p$4}`;
          _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, s.case_id);
          const dedup_key = _string_builder$3.val;
          const prev_cnt = _M0MPC16option6Option10unwrap__orGiE(_M0MPB3Map3getGsiE(seen_case_keys, dedup_key), 0);
          _M0MPB3Map3setGsiE(seen_case_keys, dedup_key, prev_cnt + 1 | 0);
          let case_name;
          if (prev_cnt === 0) {
            case_name = s.case_id;
          } else {
            const _string_builder$4 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
            _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, s.case_id);
            const _p$5 = "#L";
            _string_builder$4.val = `${_string_builder$4.val}${_p$5}`;
            _M0MPB13StringBuilder13write__objectGiE(_string_builder$4, s.line);
            case_name = _string_builder$4.val;
          }
          const _string_builder$4 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          const _p$5 = "    <testcase classname=\"";
          _string_builder$4.val = `${_string_builder$4.val}${_p$5}`;
          _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, _M0FP27whr77219evaltrace11escape__xml(classname));
          const _p$6 = "\" name=\"";
          _string_builder$4.val = `${_string_builder$4.val}${_p$6}`;
          _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, _M0FP27whr77219evaltrace11escape__xml(case_name));
          const _p$7 = "\">\n";
          _string_builder$4.val = `${_string_builder$4.val}${_p$7}`;
          const _p$8 = _string_builder$4.val;
          cases_buf.val = `${cases_buf.val}${_p$8}`;
          const _string_builder$5 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          const _p$9 = "      <failure type=\"";
          _string_builder$5.val = `${_string_builder$5.val}${_p$9}`;
          _M0MPB13StringBuilder13write__objectGsE(_string_builder$5, _M0FP27whr77219evaltrace11escape__xml(_M0MP27whr77219evaltrace15FailureCategory4code(s.category)));
          const _p$10 = "\" message=\"";
          _string_builder$5.val = `${_string_builder$5.val}${_p$10}`;
          _M0MPB13StringBuilder13write__objectGsE(_string_builder$5, _M0FP27whr77219evaltrace11escape__xml(s.matched_rule));
          const _p$11 = "\">Line ";
          _string_builder$5.val = `${_string_builder$5.val}${_p$11}`;
          _M0MPB13StringBuilder13write__objectGiE(_string_builder$5, s.line);
          const _p$12 = ": ";
          _string_builder$5.val = `${_string_builder$5.val}${_p$12}`;
          _M0MPB13StringBuilder13write__objectGsE(_string_builder$5, _M0FP27whr77219evaltrace11escape__xml(s.excerpt));
          const _p$13 = "</failure>\n";
          _string_builder$5.val = `${_string_builder$5.val}${_p$13}`;
          const _p$14 = _string_builder$5.val;
          cases_buf.val = `${cases_buf.val}${_p$14}`;
          const _p$15 = "    </testcase>\n";
          cases_buf.val = `${cases_buf.val}${_p$15}`;
          _tmp$2 = _$2 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const remaining_failures = arm.failed_cases - arm.samples.len | 0;
      if (remaining_failures > 0) {
        suite_tests = suite_tests + 1 | 0;
        suite_failures = suite_failures + 1 | 0;
        const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        _M0MPB13StringBuilder13write__objectGiE(_string_builder$2, remaining_failures);
        const _p$2 = " additional failure(s) omitted by max_samples_per_arm";
        _string_builder$2.val = `${_string_builder$2.val}${_p$2}`;
        const msg = _string_builder$2.val;
        const _string_builder$3 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p$3 = "    <testcase classname=\"";
        _string_builder$3.val = `${_string_builder$3.val}${_p$3}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _M0FP27whr77219evaltrace11escape__xml(arm_suite_name));
        const _p$4 = "\" name=\"truncated_failures_summary\">\n";
        _string_builder$3.val = `${_string_builder$3.val}${_p$4}`;
        const _p$5 = _string_builder$3.val;
        cases_buf.val = `${cases_buf.val}${_p$5}`;
        const _string_builder$4 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p$6 = "      <failure type=\"TRUNCATED_FAILURES\" message=\"";
        _string_builder$4.val = `${_string_builder$4.val}${_p$6}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, _M0FP27whr77219evaltrace11escape__xml(msg));
        const _p$7 = "\">arm=";
        _string_builder$4.val = `${_string_builder$4.val}${_p$7}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, _M0FP27whr77219evaltrace11escape__xml(arm.arm));
        const _p$8 = ", total_failed=";
        _string_builder$4.val = `${_string_builder$4.val}${_p$8}`;
        _M0MPB13StringBuilder13write__objectGiE(_string_builder$4, arm.failed_cases);
        const _p$9 = ", shown_samples=";
        _string_builder$4.val = `${_string_builder$4.val}${_p$9}`;
        _M0MPB13StringBuilder13write__objectGiE(_string_builder$4, arm.samples.len);
        const _p$10 = "</failure>\n";
        _string_builder$4.val = `${_string_builder$4.val}${_p$10}`;
        const _p$11 = _string_builder$4.val;
        cases_buf.val = `${cases_buf.val}${_p$11}`;
        const _p$12 = "    </testcase>\n";
        cases_buf.val = `${cases_buf.val}${_p$12}`;
      }
      if (arm.passed_cases > 0 || suite_tests === 0) {
        suite_tests = suite_tests + 1 | 0;
        const summary_name = arm.passed_cases > 0 ? "passed_cases_summary" : "arm_summary";
        const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p$2 = "    <testcase classname=\"";
        _string_builder$2.val = `${_string_builder$2.val}${_p$2}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _M0FP27whr77219evaltrace11escape__xml(arm_suite_name));
        const _p$3 = "\" name=\"";
        _string_builder$2.val = `${_string_builder$2.val}${_p$3}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, summary_name);
        const _p$4 = "\" time=\"";
        _string_builder$2.val = `${_string_builder$2.val}${_p$4}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _M0FP27whr77219evaltrace13format__fixed(arm.avg_latency_sec, 3));
        const _p$5 = "\"/>\n";
        _string_builder$2.val = `${_string_builder$2.val}${_p$5}`;
        const _p$6 = _string_builder$2.val;
        cases_buf.val = `${cases_buf.val}${_p$6}`;
      }
      total_tests = total_tests + suite_tests | 0;
      total_failures = total_failures + suite_failures | 0;
      const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$2 = "  <testsuite name=\"";
      _string_builder$2.val = `${_string_builder$2.val}${_p$2}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _M0FP27whr77219evaltrace11escape__xml(arm_suite_name));
      const _p$3 = "\" tests=\"";
      _string_builder$2.val = `${_string_builder$2.val}${_p$3}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder$2, suite_tests);
      const _p$4 = "\" failures=\"";
      _string_builder$2.val = `${_string_builder$2.val}${_p$4}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder$2, suite_failures);
      const _p$5 = "\" errors=\"0\" time=\"";
      _string_builder$2.val = `${_string_builder$2.val}${_p$5}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _M0FP27whr77219evaltrace13format__fixed(arm_time, 3));
      const _p$6 = "\">\n";
      _string_builder$2.val = `${_string_builder$2.val}${_p$6}`;
      const _p$7 = _string_builder$2.val;
      suites_buf.val = `${suites_buf.val}${_p$7}`;
      const _p$8 = "    <properties>\n";
      suites_buf.val = `${suites_buf.val}${_p$8}`;
      _M0FP27whr77219evaltrace20write__xml__property(suites_buf, "arm", arm.arm);
      _M0FP27whr77219evaltrace20write__xml__property(suites_buf, "pass_rate", _M0FP27whr77219evaltrace13format__fixed(arm.pass_rate, 4));
      _M0FP27whr77219evaltrace20write__xml__property(suites_buf, "ci95_lower", _M0FP27whr77219evaltrace13format__fixed(arm.pass_rate_ci95.lower, 4));
      _M0FP27whr77219evaltrace20write__xml__property(suites_buf, "ci95_upper", _M0FP27whr77219evaltrace13format__fixed(arm.pass_rate_ci95.upper, 4));
      _M0FP27whr77219evaltrace20write__xml__property(suites_buf, "full_pass_tasks", _M0MPC13int3Int18to__string_2einner(arm.full_pass_tasks, 10));
      _M0FP27whr77219evaltrace20write__xml__property(suites_buf, "total_tasks", _M0MPC13int3Int18to__string_2einner(arm.total_tasks, 10));
      _M0FP27whr77219evaltrace20write__xml__property(suites_buf, "passed_cases", _M0MPC13int3Int18to__string_2einner(arm.passed_cases, 10));
      _M0FP27whr77219evaltrace20write__xml__property(suites_buf, "total_cases", _M0MPC13int3Int18to__string_2einner(arm.total_cases, 10));
      _M0FP27whr77219evaltrace20write__xml__property(suites_buf, "failed_cases", _M0MPC13int3Int18to__string_2einner(arm.failed_cases, 10));
      _M0FP27whr77219evaltrace20write__xml__property(suites_buf, "p50_latency_sec", _M0FP27whr77219evaltrace13format__fixed(arm.p50_latency_sec, 3));
      _M0FP27whr77219evaltrace20write__xml__property(suites_buf, "p95_latency_sec", _M0FP27whr77219evaltrace13format__fixed(arm.p95_latency_sec, 3));
      _M0FP27whr77219evaltrace20write__xml__property(suites_buf, "total_tokens", _M0MPC13int3Int18to__string_2einner(arm.total_tokens, 10));
      _M0FP27whr77219evaltrace20write__xml__property(suites_buf, "total_cost_usd", _M0FP27whr77219evaltrace13format__fixed(arm.total_cost_usd, 4));
      const _p$9 = "    </properties>\n";
      suites_buf.val = `${suites_buf.val}${_p$9}`;
      const _p$10 = cases_buf.val;
      suites_buf.val = `${suites_buf.val}${_p$10}`;
      const _p$11 = "  </testsuite>\n";
      suites_buf.val = `${suites_buf.val}${_p$11}`;
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (report.diagnostics.len > 0) {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, effective_suite);
    const _p = ".parse";
    _string_builder.val = `${_string_builder.val}${_p}`;
    const parse_suite = _string_builder.val;
    const parse_cnt = report.diagnostics.len;
    total_tests = total_tests + parse_cnt | 0;
    total_errors = total_errors + parse_cnt | 0;
    const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p$2 = "  <testsuite name=\"";
    _string_builder$2.val = `${_string_builder$2.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _M0FP27whr77219evaltrace11escape__xml(parse_suite));
    const _p$3 = "\" tests=\"";
    _string_builder$2.val = `${_string_builder$2.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder$2, parse_cnt);
    const _p$4 = "\" failures=\"0\" errors=\"";
    _string_builder$2.val = `${_string_builder$2.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder$2, parse_cnt);
    const _p$5 = "\">\n";
    _string_builder$2.val = `${_string_builder$2.val}${_p$5}`;
    const _p$6 = _string_builder$2.val;
    suites_buf.val = `${suites_buf.val}${_p$6}`;
    const _bind$5 = report.diagnostics;
    const _bind$6 = _bind$5.len;
    const _bind$7 = _bind$5.buf;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$6) {
        const d = _bind$7[_];
        const _string_builder$3 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p$7 = "    <testcase classname=\"";
        _string_builder$3.val = `${_string_builder$3.val}${_p$7}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _M0FP27whr77219evaltrace11escape__xml(parse_suite));
        const _p$8 = "\" name=\"line_";
        _string_builder$3.val = `${_string_builder$3.val}${_p$8}`;
        _M0MPB13StringBuilder13write__objectGiE(_string_builder$3, d.line);
        const _p$9 = "\">\n";
        _string_builder$3.val = `${_string_builder$3.val}${_p$9}`;
        const _p$10 = _string_builder$3.val;
        suites_buf.val = `${suites_buf.val}${_p$10}`;
        const _string_builder$4 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p$11 = "      <error type=\"PARSE_ERROR\" message=\"";
        _string_builder$4.val = `${_string_builder$4.val}${_p$11}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, _M0FP27whr77219evaltrace11escape__xml(d.message));
        const _p$12 = "\">Line ";
        _string_builder$4.val = `${_string_builder$4.val}${_p$12}`;
        _M0MPB13StringBuilder13write__objectGiE(_string_builder$4, d.line);
        const _p$13 = ": ";
        _string_builder$4.val = `${_string_builder$4.val}${_p$13}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, _M0FP27whr77219evaltrace11escape__xml(d.raw_excerpt));
        const _p$14 = "</error>\n";
        _string_builder$4.val = `${_string_builder$4.val}${_p$14}`;
        const _p$15 = _string_builder$4.val;
        suites_buf.val = `${suites_buf.val}${_p$15}`;
        const _p$16 = "    </testcase>\n";
        suites_buf.val = `${suites_buf.val}${_p$16}`;
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$7 = "  </testsuite>\n";
    suites_buf.val = `${suites_buf.val}${_p$7}`;
  }
  if (verdict === undefined) {
  } else {
    const _Some = verdict;
    const _v = _Some;
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, effective_suite);
    const _p = ".gate";
    _string_builder.val = `${_string_builder.val}${_p}`;
    const gate_suite = _string_builder.val;
    if (_v.passed) {
      total_tests = total_tests + 1 | 0;
      const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$2 = "  <testsuite name=\"";
      _string_builder$2.val = `${_string_builder$2.val}${_p$2}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _M0FP27whr77219evaltrace11escape__xml(gate_suite));
      const _p$3 = "\" tests=\"1\" failures=\"0\" errors=\"0\">\n";
      _string_builder$2.val = `${_string_builder$2.val}${_p$3}`;
      const _p$4 = _string_builder$2.val;
      suites_buf.val = `${suites_buf.val}${_p$4}`;
      const _p$5 = "    <properties>\n";
      suites_buf.val = `${suites_buf.val}${_p$5}`;
      _M0FP27whr77219evaltrace20write__xml__property(suites_buf, "checked_rules", _M0MPC13int3Int18to__string_2einner(_v.checked_rules, 10));
      const _bind$5 = _v.evaluated_arm;
      if (_bind$5 === undefined) {
      } else {
        const _Some$2 = _bind$5;
        const _a = _Some$2;
        _M0FP27whr77219evaltrace20write__xml__property(suites_buf, "evaluated_arm", _a);
      }
      const _p$6 = "    </properties>\n";
      suites_buf.val = `${suites_buf.val}${_p$6}`;
      const _string_builder$3 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$7 = "    <testcase classname=\"";
      _string_builder$3.val = `${_string_builder$3.val}${_p$7}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _M0FP27whr77219evaltrace11escape__xml(gate_suite));
      const _p$8 = "\" name=\"ci_gate_verdict\"/>\n";
      _string_builder$3.val = `${_string_builder$3.val}${_p$8}`;
      const _p$9 = _string_builder$3.val;
      suites_buf.val = `${suites_buf.val}${_p$9}`;
      const _p$10 = "  </testsuite>\n";
      suites_buf.val = `${suites_buf.val}${_p$10}`;
    } else {
      const vio_cnt = _v.violations.len;
      const effective_fails = vio_cnt > 0 ? vio_cnt : 1;
      total_tests = total_tests + effective_fails | 0;
      total_failures = total_failures + effective_fails | 0;
      const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$2 = "  <testsuite name=\"";
      _string_builder$2.val = `${_string_builder$2.val}${_p$2}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _M0FP27whr77219evaltrace11escape__xml(gate_suite));
      const _p$3 = "\" tests=\"";
      _string_builder$2.val = `${_string_builder$2.val}${_p$3}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder$2, effective_fails);
      const _p$4 = "\" failures=\"";
      _string_builder$2.val = `${_string_builder$2.val}${_p$4}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder$2, effective_fails);
      const _p$5 = "\" errors=\"0\">\n";
      _string_builder$2.val = `${_string_builder$2.val}${_p$5}`;
      const _p$6 = _string_builder$2.val;
      suites_buf.val = `${suites_buf.val}${_p$6}`;
      const _p$7 = "    <properties>\n";
      suites_buf.val = `${suites_buf.val}${_p$7}`;
      _M0FP27whr77219evaltrace20write__xml__property(suites_buf, "checked_rules", _M0MPC13int3Int18to__string_2einner(_v.checked_rules, 10));
      const _bind$5 = _v.evaluated_arm;
      if (_bind$5 === undefined) {
      } else {
        const _Some$2 = _bind$5;
        const _a = _Some$2;
        _M0FP27whr77219evaltrace20write__xml__property(suites_buf, "evaluated_arm", _a);
      }
      const _p$8 = "    </properties>\n";
      suites_buf.val = `${suites_buf.val}${_p$8}`;
      if (vio_cnt > 0) {
        const _bind$6 = _v.violations;
        const _bind$7 = _bind$6.len;
        const _bind$8 = _bind$6.buf;
        let _tmp$2 = 0;
        while (true) {
          const _ = _tmp$2;
          if (_ < _bind$7) {
            const vio = _bind$8[_];
            const _string_builder$3 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
            const _p$9 = "    <testcase classname=\"";
            _string_builder$3.val = `${_string_builder$3.val}${_p$9}`;
            _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _M0FP27whr77219evaltrace11escape__xml(gate_suite));
            const _p$10 = "\" name=\"";
            _string_builder$3.val = `${_string_builder$3.val}${_p$10}`;
            _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _M0FP27whr77219evaltrace11escape__xml(vio.rule));
            const _p$11 = "\">\n";
            _string_builder$3.val = `${_string_builder$3.val}${_p$11}`;
            const _p$12 = _string_builder$3.val;
            suites_buf.val = `${suites_buf.val}${_p$12}`;
            const _string_builder$4 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
            const _p$13 = "      <failure type=\"GATE_VIOLATION\" message=\"";
            _string_builder$4.val = `${_string_builder$4.val}${_p$13}`;
            _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, _M0FP27whr77219evaltrace11escape__xml(vio.message));
            const _p$14 = "\">actual=";
            _string_builder$4.val = `${_string_builder$4.val}${_p$14}`;
            _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, _M0FP27whr77219evaltrace11escape__xml(vio.actual));
            const _p$15 = ", threshold=";
            _string_builder$4.val = `${_string_builder$4.val}${_p$15}`;
            _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, _M0FP27whr77219evaltrace11escape__xml(vio.threshold));
            const _p$16 = "</failure>\n";
            _string_builder$4.val = `${_string_builder$4.val}${_p$16}`;
            const _p$17 = _string_builder$4.val;
            suites_buf.val = `${suites_buf.val}${_p$17}`;
            const _p$18 = "    </testcase>\n";
            suites_buf.val = `${suites_buf.val}${_p$18}`;
            _tmp$2 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
      } else {
        const _string_builder$3 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p$9 = "    <testcase classname=\"";
        _string_builder$3.val = `${_string_builder$3.val}${_p$9}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _M0FP27whr77219evaltrace11escape__xml(gate_suite));
        const _p$10 = "\" name=\"ci_gate_verdict\">\n";
        _string_builder$3.val = `${_string_builder$3.val}${_p$10}`;
        const _p$11 = _string_builder$3.val;
        suites_buf.val = `${suites_buf.val}${_p$11}`;
        const _p$12 = "      <failure type=\"GATE_VIOLATION\" message=\"CI gate failed\">passed=false</failure>\n";
        suites_buf.val = `${suites_buf.val}${_p$12}`;
        const _p$13 = "    </testcase>\n";
        suites_buf.val = `${suites_buf.val}${_p$13}`;
      }
      const _p$9 = "  </testsuite>\n";
      suites_buf.val = `${suites_buf.val}${_p$9}`;
    }
  }
  const out = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n";
  out.val = `${out.val}${_p}`;
  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$2 = "<testsuites name=\"";
  _string_builder.val = `${_string_builder.val}${_p$2}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP27whr77219evaltrace11escape__xml(effective_suite));
  const _p$3 = "\" tests=\"";
  _string_builder.val = `${_string_builder.val}${_p$3}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder, total_tests);
  const _p$4 = "\" failures=\"";
  _string_builder.val = `${_string_builder.val}${_p$4}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder, total_failures);
  const _p$5 = "\" errors=\"";
  _string_builder.val = `${_string_builder.val}${_p$5}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder, total_errors);
  const _p$6 = "\" time=\"";
  _string_builder.val = `${_string_builder.val}${_p$6}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP27whr77219evaltrace13format__fixed(total_time, 3));
  const _p$7 = "\">\n";
  _string_builder.val = `${_string_builder.val}${_p$7}`;
  const _p$8 = _string_builder.val;
  out.val = `${out.val}${_p$8}`;
  const _p$9 = suites_buf.val;
  out.val = `${out.val}${_p$9}`;
  const _p$10 = "</testsuites>\n";
  out.val = `${out.val}${_p$10}`;
  return out.val;
}
function _M0FP27whr77219evaltrace23build__category__counts(counts, total_failed) {
  const cats = _M0MP27whr77219evaltrace15FailureCategory3all();
  const out = new _M0TPB5ArrayGRP27whr77219evaltrace13CategoryCountE([], 0);
  const _bind = cats.len;
  const _bind$2 = cats.buf;
  let _tmp = 0;
  while (true) {
    const idx = _tmp;
    if (idx < _bind) {
      const cat = _bind$2[idx];
      if (idx < 0 || idx >= counts.len) {
        $panic();
      }
      const cnt = counts.buf[idx];
      const share_pct = total_failed > 0 ? (cnt + 0) * 100 / (total_failed + 0) : 0;
      _M0MPC15array5Array4pushGRP27whr77219evaltrace9TaskDeltaE(out, new _M0TP27whr77219evaltrace13CategoryCount(cat, cnt, share_pct));
      _tmp = idx + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out;
}
function _M0FP27whr77219evaltrace15category__index(cat) {
  switch (cat) {
    case 0: {
      return 0;
    }
    case 1: {
      return 1;
    }
    case 2: {
      return 2;
    }
    case 3: {
      return 3;
    }
    case 4: {
      return 4;
    }
    default: {
      return 5;
    }
  }
}
function _M0FP27whr77219evaltrace20compare__pass__rates(b_pass, b_total, c_pass, c_total) {
  if (b_total === c_total || (b_total <= 0 || c_total <= 0)) {
    return $compare_int(c_pass, b_pass);
  } else {
    const lhs = BigInt.asUintN(64, BigInt.asUintN(64, BigInt(c_pass)) * BigInt.asUintN(64, BigInt(b_total)));
    const rhs = BigInt.asUintN(64, BigInt.asUintN(64, BigInt(b_pass)) * BigInt.asUintN(64, BigInt(c_total)));
    return $compare_int64(lhs, rhs);
  }
}
function _M0FP27whr77219evaltrace13compare__arms(records, baseline_arm, candidate_arm) {
  const _bind = [];
  const base_by_task = _M0MPB3Map3MapGsRPB5ArrayGRP27whr77219evaltrace11TraceRecordEE(new _M0TPB9ArrayViewGUsRPB5ArrayGRP27whr77219evaltrace11TraceRecordEEE(_bind, 0, 0), undefined);
  const _bind$2 = [];
  const cand_by_task = _M0MPB3Map3MapGsRPB5ArrayGRP27whr77219evaltrace11TraceRecordEE(new _M0TPB9ArrayViewGUsRPB5ArrayGRP27whr77219evaltrace11TraceRecordEEE(_bind$2, 0, 0), undefined);
  const task_order = new _M0TPB5ArrayGsE([], 0);
  const _bind$3 = [];
  const seen_task = _M0MPB3Map3MapGsbE(new _M0TPB9ArrayViewGUsbEE(_bind$3, 0, 0), undefined);
  const _bind$4 = records.len;
  const _bind$5 = records.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$4) {
      const rec = _bind$5[_];
      if (!_M0MPB3Map8containsGsbE(seen_task, rec.task_id)) {
        _M0MPB3Map3setGsbE(seen_task, rec.task_id, true);
        _M0MPC15array5Array4pushGRP27whr77219evaltrace9TaskDeltaE(task_order, rec.task_id);
      }
      if (rec.arm === baseline_arm) {
        const _bind$6 = _M0MPB3Map3getGsRPB5ArrayGRP27whr77219evaltrace11TraceRecordEE(base_by_task, rec.task_id);
        if (_bind$6 === undefined) {
          _M0MPB3Map3setGsRPB5ArrayGRP27whr77219evaltrace11TraceRecordEE(base_by_task, rec.task_id, new _M0TPB5ArrayGRP27whr77219evaltrace11TraceRecordE([rec], 1));
        } else {
          const _Some = _bind$6;
          const _arr = _Some;
          _M0MPC15array5Array4pushGRP27whr77219evaltrace9TaskDeltaE(_arr, rec);
        }
      }
      if (rec.arm === candidate_arm) {
        const _bind$6 = _M0MPB3Map3getGsRPB5ArrayGRP27whr77219evaltrace11TraceRecordEE(cand_by_task, rec.task_id);
        if (_bind$6 === undefined) {
          _M0MPB3Map3setGsRPB5ArrayGRP27whr77219evaltrace11TraceRecordEE(cand_by_task, rec.task_id, new _M0TPB5ArrayGRP27whr77219evaltrace11TraceRecordE([rec], 1));
        } else {
          const _Some = _bind$6;
          const _arr = _Some;
          _M0MPC15array5Array4pushGRP27whr77219evaltrace9TaskDeltaE(_arr, rec);
        }
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  let shared_tasks = 0;
  let improved_tasks = 0;
  let regressed_tasks = 0;
  let unchanged_tasks = 0;
  let baseline_cases_passed = 0;
  let candidate_cases_passed = 0;
  let shared_total_cases = 0;
  let paired_cases = 0;
  let both_pass = 0;
  let only_baseline_pass = 0;
  let only_candidate_pass = 0;
  let both_fail = 0;
  const task_deltas = new _M0TPB5ArrayGRP27whr77219evaltrace9TaskDeltaE([], 0);
  const _bind$6 = task_order.len;
  const _bind$7 = task_order.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$6) {
      const tid = _bind$7[_];
      const _bind$8 = _M0MPB3Map3getGsRPB5ArrayGRP27whr77219evaltrace11TraceRecordEE(base_by_task, tid);
      const _bind$9 = _M0MPB3Map3getGsRPB5ArrayGRP27whr77219evaltrace11TraceRecordEE(cand_by_task, tid);
      if (_bind$8 === undefined) {
      } else {
        const _Some = _bind$8;
        const _b_recs = _Some;
        if (_bind$9 === undefined) {
        } else {
          const _Some$2 = _bind$9;
          const _c_recs = _Some$2;
          shared_tasks = shared_tasks + 1 | 0;
          let b_pass = 0;
          let b_total = 0;
          const _bind$10 = _b_recs.len;
          const _bind$11 = _b_recs.buf;
          let _tmp$3 = 0;
          while (true) {
            const _$2 = _tmp$3;
            if (_$2 < _bind$10) {
              const b = _bind$11[_$2];
              b_pass = b_pass + b.passed_cases | 0;
              b_total = b_total + b.total_cases | 0;
              _tmp$3 = _$2 + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          let c_pass = 0;
          let c_total = 0;
          const _bind$12 = _c_recs.len;
          const _bind$13 = _c_recs.buf;
          let _tmp$4 = 0;
          while (true) {
            const _$2 = _tmp$4;
            if (_$2 < _bind$12) {
              const c = _bind$13[_$2];
              c_pass = c_pass + c.passed_cases | 0;
              c_total = c_total + c.total_cases | 0;
              _tmp$4 = _$2 + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          const total = c_total >= b_total ? c_total : b_total;
          const delta = c_pass - b_pass | 0;
          const rate_cmp = _M0FP27whr77219evaltrace20compare__pass__rates(b_pass, b_total, c_pass, c_total);
          let status;
          if (rate_cmp > 0) {
            improved_tasks = improved_tasks + 1 | 0;
            status = 0;
          } else {
            if (rate_cmp < 0) {
              regressed_tasks = regressed_tasks + 1 | 0;
              status = 1;
            } else {
              unchanged_tasks = unchanged_tasks + 1 | 0;
              status = 2;
            }
          }
          baseline_cases_passed = baseline_cases_passed + b_pass | 0;
          candidate_cases_passed = candidate_cases_passed + c_pass | 0;
          shared_total_cases = shared_total_cases + total | 0;
          _M0MPC15array5Array4pushGRP27whr77219evaltrace9TaskDeltaE(task_deltas, new _M0TP27whr77219evaltrace9TaskDelta(tid, b_pass, c_pass, total, delta, status));
          const paired_runs = _b_recs.len < _c_recs.len ? _b_recs.len : _c_recs.len;
          let _tmp$5 = 0;
          while (true) {
            const run_idx = _tmp$5;
            if (run_idx < paired_runs) {
              if (run_idx < 0 || run_idx >= _b_recs.len) {
                $panic();
              }
              const b = _b_recs.buf[run_idx];
              if (run_idx < 0 || run_idx >= _c_recs.len) {
                $panic();
              }
              const c = _c_recs.buf[run_idx];
              const _bind$14 = [];
              const b_cases = _M0MPB3Map3MapGsbE(new _M0TPB9ArrayViewGUsbEE(_bind$14, 0, 0), undefined);
              const _bind$15 = b.details;
              const _bind$16 = _bind$15.len;
              const _bind$17 = _bind$15.buf;
              let _tmp$6 = 0;
              while (true) {
                const _$2 = _tmp$6;
                if (_$2 < _bind$16) {
                  const d = _bind$17[_$2];
                  _M0MPB3Map3setGsbE(b_cases, d.case_id, d.passed);
                  _tmp$6 = _$2 + 1 | 0;
                  continue;
                } else {
                  break;
                }
              }
              const _bind$18 = c.details;
              const _bind$19 = _bind$18.len;
              const _bind$20 = _bind$18.buf;
              let _tmp$7 = 0;
              while (true) {
                const _$2 = _tmp$7;
                if (_$2 < _bind$19) {
                  const d = _bind$20[_$2];
                  const _bind$21 = _M0MPB3Map3getGsbE(b_cases, d.case_id);
                  if (_bind$21 === -1) {
                  } else {
                    const _Some$3 = _bind$21;
                    const _bp = _Some$3;
                    paired_cases = paired_cases + 1 | 0;
                    const _bind$22 = d.passed;
                    if (_bp === true) {
                      if (_bind$22 === true) {
                        both_pass = both_pass + 1 | 0;
                      } else {
                        only_baseline_pass = only_baseline_pass + 1 | 0;
                      }
                    } else {
                      if (_bind$22 === true) {
                        only_candidate_pass = only_candidate_pass + 1 | 0;
                      } else {
                        both_fail = both_fail + 1 | 0;
                      }
                    }
                  }
                  _tmp$7 = _$2 + 1 | 0;
                  continue;
                } else {
                  break;
                }
              }
              _tmp$5 = run_idx + 1 | 0;
              continue;
            } else {
              break;
            }
          }
        }
      }
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const net_case_delta = candidate_cases_passed - baseline_cases_passed | 0;
  const pass_rate_delta_pct = shared_total_cases > 0 ? (net_case_delta + 0) * 100 / (shared_total_cases + 0) : 0;
  const chi2 = _M0FP27whr77219evaltrace17mcnemar__chi2__cc(only_baseline_pass, only_candidate_pass);
  return new _M0TP27whr77219evaltrace13ArmComparison(baseline_arm, candidate_arm, shared_tasks, improved_tasks, regressed_tasks, unchanged_tasks, baseline_cases_passed, candidate_cases_passed, shared_total_cases, net_case_delta, pass_rate_delta_pct, paired_cases, both_pass, only_baseline_pass, only_candidate_pass, both_fail, chi2, task_deltas);
}
function _M0FP27whr77219evaltrace26detect__default__arm__pair(arm_order) {
  const n = arm_order.len;
  if (n < 2) {
    return undefined;
  }
  const _bind = n - 2 | 0;
  if (_bind < 0 || _bind >= arm_order.len) {
    $panic();
  }
  const _tmp = arm_order.buf[_bind];
  const _bind$2 = n - 1 | 0;
  if (_bind$2 < 0 || _bind$2 >= arm_order.len) {
    $panic();
  }
  return { _0: _tmp, _1: arm_order.buf[_bind$2] };
}
function _M0FP27whr77219evaltrace24analyze__records_2einner(records, diagnostics, total_lines, rules, baseline_arm, candidate_arm, max_samples_per_arm) {
  const arm_order = new _M0TPB5ArrayGsE([], 0);
  const _bind = [];
  const arm_seen = _M0MPB3Map3MapGsbE(new _M0TPB9ArrayViewGUsbEE(_bind, 0, 0), undefined);
  const _bind$2 = records.len;
  const _bind$3 = records.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const rec = _bind$3[_];
      if (!_M0MPB3Map8containsGsbE(arm_seen, rec.arm)) {
        _M0MPB3Map3setGsbE(arm_seen, rec.arm, true);
        _M0MPC15array5Array4pushGRP27whr77219evaltrace9TaskDeltaE(arm_order, rec.arm);
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  let resolved_pair;
  if (baseline_arm === undefined) {
    if (candidate_arm === undefined) {
      resolved_pair = _M0FP27whr77219evaltrace26detect__default__arm__pair(arm_order);
    } else {
      const _Some = candidate_arm;
      const _c = _Some;
      let picked = undefined;
      const _bind$4 = arm_order.len;
      const _bind$5 = arm_order.buf;
      let _tmp$2 = 0;
      while (true) {
        const _ = _tmp$2;
        if (_ < _bind$4) {
          const a = _bind$5[_];
          if (!(a === _c)) {
            picked = a;
            break;
          }
          _tmp$2 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _bind$6 = picked;
      if (_bind$6 === undefined) {
        resolved_pair = undefined;
      } else {
        const _Some$2 = _bind$6;
        const _b = _Some$2;
        resolved_pair = { _0: _b, _1: _c };
      }
    }
  } else {
    const _Some = baseline_arm;
    const _b = _Some;
    if (candidate_arm === undefined) {
      let picked = undefined;
      const _bind$4 = arm_order.len;
      const _bind$5 = arm_order.buf;
      let _tmp$2 = 0;
      while (true) {
        const _ = _tmp$2;
        if (_ < _bind$4) {
          const a = _bind$5[_];
          if (!(a === _b)) {
            picked = a;
          }
          _tmp$2 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _bind$6 = picked;
      if (_bind$6 === undefined) {
        resolved_pair = undefined;
      } else {
        const _Some$2 = _bind$6;
        const _c = _Some$2;
        resolved_pair = { _0: _b, _1: _c };
      }
    } else {
      const _Some$2 = candidate_arm;
      const _c = _Some$2;
      resolved_pair = { _0: _b, _1: _c };
    }
  }
  const sorted_rules = _M0FP27whr77219evaltrace11sort__rules(rules.rules);
  const _bind$4 = [];
  const peer_baseline_sum = _M0MPB3Map3MapGsiE(new _M0TPB9ArrayViewGUsiEE(_bind$4, 0, 0), undefined);
  const _bind$5 = [];
  const peer_baseline_total = _M0MPB3Map3MapGsiE(new _M0TPB9ArrayViewGUsiEE(_bind$5, 0, 0), undefined);
  const _bind$6 = [];
  const peer_baseline_cnt = _M0MPB3Map3MapGsiE(new _M0TPB9ArrayViewGUsiEE(_bind$6, 0, 0), undefined);
  const _bind$7 = [];
  const peer_baseline_scores = _M0MPB3Map3MapGsiE(new _M0TPB9ArrayViewGUsiEE(_bind$7, 0, 0), undefined);
  let peer_baseline_name;
  if (resolved_pair === undefined) {
    peer_baseline_name = undefined;
  } else {
    const _Some = resolved_pair;
    const _x = _Some;
    const _b = _x._0;
    peer_baseline_name = _b;
  }
  let peer_candidate_name;
  if (resolved_pair === undefined) {
    peer_candidate_name = undefined;
  } else {
    const _Some = resolved_pair;
    const _x = _Some;
    const _c = _x._1;
    peer_candidate_name = _c;
  }
  if (peer_baseline_name === undefined) {
  } else {
    const _Some = peer_baseline_name;
    const _bname = _Some;
    const _bind$8 = records.len;
    const _bind$9 = records.buf;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$8) {
        const rec = _bind$9[_];
        if (rec.arm === _bname) {
          const prev_sum = _M0MPC16option6Option10unwrap__orGiE(_M0MPB3Map3getGsiE(peer_baseline_sum, rec.task_id), 0);
          const prev_total = _M0MPC16option6Option10unwrap__orGiE(_M0MPB3Map3getGsiE(peer_baseline_total, rec.task_id), 0);
          const prev_cnt = _M0MPC16option6Option10unwrap__orGiE(_M0MPB3Map3getGsiE(peer_baseline_cnt, rec.task_id), 0);
          _M0MPB3Map3setGsiE(peer_baseline_sum, rec.task_id, prev_sum + rec.passed_cases | 0);
          _M0MPB3Map3setGsiE(peer_baseline_total, rec.task_id, prev_total + rec.total_cases | 0);
          _M0MPB3Map3setGsiE(peer_baseline_cnt, rec.task_id, prev_cnt + 1 | 0);
        }
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _it = _M0MPB3Map5iter2GsiE(peer_baseline_sum);
    while (true) {
      const _bind$10 = _M0MPB5Iter24nextGsiE(_it);
      if (_bind$10 === undefined) {
        break;
      } else {
        const _Some$2 = _bind$10;
        const _x = _Some$2;
        const _tid = _x._0;
        const _sum = _x._1;
        const cnt = _M0MPC16option6Option10unwrap__orGiE(_M0MPB3Map3getGsiE(peer_baseline_cnt, _tid), 1);
        _M0MPB3Map3setGsiE(peer_baseline_scores, _tid, cnt > 0 ? (_sum + (cnt / 2 | 0) | 0) / cnt | 0 : _sum);
        continue;
      }
    }
  }
  const overall_cat_counts = new _M0TPB5ArrayGiE([0, 0, 0, 0, 0, 0], 6);
  let overall_cases = 0;
  let overall_passed = 0;
  let overall_failed = 0;
  const self_repair_regressions = new _M0TPB5ArrayGRP27whr77219evaltrace15RegressionEventE([], 0);
  const overfit_tasks = new _M0TPB5ArrayGRP27whr77219evaltrace11OverfitTaskE([], 0);
  const cand_task_order = new _M0TPB5ArrayGsE([], 0);
  const _bind$8 = [];
  const cand_task_pass = _M0MPB3Map3MapGsiE(new _M0TPB9ArrayViewGUsiEE(_bind$8, 0, 0), undefined);
  const _bind$9 = [];
  const cand_task_total = _M0MPB3Map3MapGsiE(new _M0TPB9ArrayViewGUsiEE(_bind$9, 0, 0), undefined);
  const _bind$10 = [];
  const cand_task_rounds = _M0MPB3Map3MapGsRPB5ArrayGRP27whr77219evaltrace10RoundScoreEE(new _M0TPB9ArrayViewGUsRPB5ArrayGRP27whr77219evaltrace10RoundScoreEEE(_bind$10, 0, 0), undefined);
  const arms = new _M0TPB5ArrayGRP27whr77219evaltrace10ArmSummaryE([], 0);
  const _bind$11 = arm_order.len;
  const _bind$12 = arm_order.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$11) {
      const arm_name = _bind$12[_];
      let record_count = 0;
      let total_cases = 0;
      let passed_cases = 0;
      let failed_cases = 0;
      let error_records = 0;
      let total_llm_calls = 0;
      let total_tokens = 0;
      let total_cost_usd = 0;
      let total_latency = 0;
      const latencies = new _M0TPB5ArrayGdE([], 0);
      const cat_counts = new _M0TPB5ArrayGiE([0, 0, 0, 0, 0, 0], 6);
      const samples = new _M0TPB5ArrayGRP27whr77219evaltrace13FailureSampleE([], 0);
      const _bind$13 = [];
      const task_all_passed = _M0MPB3Map3MapGsbE(new _M0TPB9ArrayViewGUsbEE(_bind$13, 0, 0), undefined);
      const _bind$14 = records.len;
      const _bind$15 = records.buf;
      let _tmp$3 = 0;
      while (true) {
        const _$2 = _tmp$3;
        if (_$2 < _bind$14) {
          const rec = _bind$15[_$2];
          _L: {
            const _p = rec.arm;
            if (!(_p === arm_name)) {
              break _L;
            }
            record_count = record_count + 1 | 0;
            const rec_full_pass = rec.total_cases > 0 && rec.passed_cases >= rec.total_cases;
            const _bind$16 = _M0MPB3Map3getGsbE(task_all_passed, rec.task_id);
            if (_bind$16 === -1) {
              _M0MPB3Map3setGsbE(task_all_passed, rec.task_id, rec_full_pass);
            } else {
              const _Some = _bind$16;
              const _prev = _Some;
              _M0MPB3Map3setGsbE(task_all_passed, rec.task_id, _prev && rec_full_pass);
            }
            total_cases = total_cases + rec.total_cases | 0;
            passed_cases = passed_cases + rec.passed_cases | 0;
            total_llm_calls = total_llm_calls + rec.llm_calls | 0;
            total_tokens = _M0FP27whr77219evaltrace22saturating__add__int32(total_tokens, rec.total_tokens);
            total_cost_usd = total_cost_usd + rec.cost_usd;
            total_latency = total_latency + rec.elapsed_sec;
            _M0MPC15array5Array4pushGdE(latencies, rec.elapsed_sec);
            if (rec.self_rounds.len >= 2) {
              const _bind$17 = rec.self_rounds;
              if (0 >= _bind$17.len) {
                $panic();
              }
              let max_round_pass = _bind$17.buf[0].passed;
              const _bind$18 = rec.self_rounds.len;
              let _tmp$4 = 1;
              while (true) {
                const i = _tmp$4;
                if (i < _bind$18) {
                  const _bind$19 = rec.self_rounds;
                  const _bind$20 = i - 1 | 0;
                  if (_bind$20 < 0 || _bind$20 >= _bind$19.len) {
                    $panic();
                  }
                  const prev = _bind$19.buf[_bind$20];
                  const _bind$21 = rec.self_rounds;
                  if (i < 0 || i >= _bind$21.len) {
                    $panic();
                  }
                  const curr = _bind$21.buf[i];
                  if (curr.passed < prev.passed) {
                    const _bind$22 = rec.chosen_round;
                    let rescued;
                    if (_bind$22 === undefined) {
                      rescued = false;
                    } else {
                      const _Some = _bind$22;
                      const _cr = _Some;
                      let chosen_score = curr.passed;
                      const _bind$23 = rec.self_rounds;
                      const _bind$24 = _bind$23.len;
                      const _bind$25 = _bind$23.buf;
                      let _tmp$5 = 0;
                      while (true) {
                        const _$3 = _tmp$5;
                        if (_$3 < _bind$24) {
                          const rs = _bind$25[_$3];
                          if (rs.round === _cr) {
                            chosen_score = rs.passed;
                          }
                          _tmp$5 = _$3 + 1 | 0;
                          continue;
                        } else {
                          break;
                        }
                      }
                      rescued = chosen_score > curr.passed && chosen_score >= max_round_pass;
                    }
                    _M0MPC15array5Array4pushGRP27whr77219evaltrace9TaskDeltaE(self_repair_regressions, new _M0TP27whr77219evaltrace15RegressionEvent(arm_name, rec.task_id, prev.round, prev.passed, curr.round, curr.passed, rec.chosen_round, rescued, rec.passed_cases, rec.total_cases));
                  }
                  if (curr.passed > max_round_pass) {
                    max_round_pass = curr.passed;
                  }
                  _tmp$4 = i + 1 | 0;
                  continue;
                } else {
                  break;
                }
              }
            }
            if (peer_candidate_name === undefined) {
            } else {
              const _Some = peer_candidate_name;
              const _cname = _Some;
              if (arm_name === _cname) {
                if (!_M0MPB3Map8containsGsiE(cand_task_pass, rec.task_id)) {
                  _M0MPC15array5Array4pushGRP27whr77219evaltrace9TaskDeltaE(cand_task_order, rec.task_id);
                  _M0MPB3Map3setGsiE(cand_task_pass, rec.task_id, rec.passed_cases);
                  _M0MPB3Map3setGsiE(cand_task_total, rec.task_id, rec.total_cases);
                  _M0MPB3Map3setGsRPB5ArrayGRP27whr77219evaltrace10RoundScoreEE(cand_task_rounds, rec.task_id, rec.self_rounds);
                } else {
                  _M0MPB3Map3setGsiE(cand_task_pass, rec.task_id, _M0MPC16option6Option10unwrap__orGiE(_M0MPB3Map3getGsiE(cand_task_pass, rec.task_id), 0) + rec.passed_cases | 0);
                  _M0MPB3Map3setGsiE(cand_task_total, rec.task_id, _M0MPC16option6Option10unwrap__orGiE(_M0MPB3Map3getGsiE(cand_task_total, rec.task_id), 0) + rec.total_cases | 0);
                  if (rec.self_rounds.len > 0) {
                    _M0MPB3Map3setGsRPB5ArrayGRP27whr77219evaltrace10RoundScoreEE(cand_task_rounds, rec.task_id, rec.self_rounds);
                  }
                }
              }
            }
            let peer_bp;
            _L$2: {
              _L$3: {
                if (peer_candidate_name === undefined) {
                  break _L$3;
                } else {
                  const _Some = peer_candidate_name;
                  const _cname = _Some;
                  if (arm_name === _cname) {
                    peer_bp = _M0MPB3Map3getGsiE(peer_baseline_scores, rec.task_id);
                  } else {
                    break _L$3;
                  }
                }
                break _L$2;
              }
              peer_bp = undefined;
            }
            _L$3: {
              _L$4: {
                const _bind$17 = rec.error;
                if (_bind$17 === undefined) {
                  break _L$4;
                } else {
                  if (rec.details.len === 0) {
                    error_records = error_records + 1 | 0;
                    const n_fail = rec.total_cases > rec.passed_cases ? rec.total_cases - rec.passed_cases | 0 : 1;
                    const synthetic = new _M0TP27whr77219evaltrace11CaseOutcome("record_error", false, "", rec.error);
                    const _bind$18 = _M0FP27whr77219evaltrace39explain__classification__sorted_2einner(sorted_rules, rules, rec, synthetic, peer_bp);
                    const _cat = _bind$18._0;
                    const _rule_name = _bind$18._1;
                    const ci = _M0FP27whr77219evaltrace15category__index(_cat);
                    if (ci < 0 || ci >= cat_counts.len) {
                      $panic();
                    }
                    const _bind$19 = cat_counts.buf[ci] + n_fail | 0;
                    if (ci < 0 || ci >= cat_counts.len) {
                      $panic();
                    }
                    cat_counts.buf[ci] = _bind$19;
                    if (ci < 0 || ci >= overall_cat_counts.len) {
                      $panic();
                    }
                    const _bind$20 = overall_cat_counts.buf[ci] + n_fail | 0;
                    if (ci < 0 || ci >= overall_cat_counts.len) {
                      $panic();
                    }
                    overall_cat_counts.buf[ci] = _bind$20;
                    failed_cases = failed_cases + n_fail | 0;
                    if (samples.len < max_samples_per_arm) {
                      _M0MPC15array5Array4pushGRP27whr77219evaltrace9TaskDeltaE(samples, new _M0TP27whr77219evaltrace13FailureSample(rec.line, rec.task_id, arm_name, "record_error", _cat, _rule_name, _M0FP27whr77219evaltrace17truncate__excerpt(_M0MPC16option6Option10unwrap__orGsE(rec.error, ""), 100)));
                    }
                  } else {
                    break _L$4;
                  }
                }
                break _L$3;
              }
              const _bind$17 = rec.error;
              let had_runtime_err = !(_bind$17 === undefined);
              let recorded_failures = 0;
              const _bind$18 = rec.details;
              const _bind$19 = _bind$18.len;
              const _bind$20 = _bind$18.buf;
              let _tmp$4 = 0;
              while (true) {
                const _$3 = _tmp$4;
                if (_$3 < _bind$19) {
                  const d = _bind$20[_$3];
                  _L$5: {
                    if (d.passed) {
                      break _L$5;
                    }
                    recorded_failures = recorded_failures + 1 | 0;
                    const _bind$21 = _M0FP27whr77219evaltrace39explain__classification__sorted_2einner(sorted_rules, rules, rec, d, peer_bp);
                    const _cat = _bind$21._0;
                    const _rule_name = _bind$21._1;
                    if (_M0IP27whr77219evaltrace15FailureCategoryPB2Eq5equal(_cat, 3) || _M0IP27whr77219evaltrace15FailureCategoryPB2Eq5equal(_cat, 4)) {
                      had_runtime_err = true;
                    }
                    const ci = _M0FP27whr77219evaltrace15category__index(_cat);
                    if (ci < 0 || ci >= cat_counts.len) {
                      $panic();
                    }
                    const _bind$22 = cat_counts.buf[ci] + 1 | 0;
                    if (ci < 0 || ci >= cat_counts.len) {
                      $panic();
                    }
                    cat_counts.buf[ci] = _bind$22;
                    if (ci < 0 || ci >= overall_cat_counts.len) {
                      $panic();
                    }
                    const _bind$23 = overall_cat_counts.buf[ci] + 1 | 0;
                    if (ci < 0 || ci >= overall_cat_counts.len) {
                      $panic();
                    }
                    overall_cat_counts.buf[ci] = _bind$23;
                    failed_cases = failed_cases + 1 | 0;
                    if (samples.len < max_samples_per_arm) {
                      const _bind$24 = d.error;
                      let raw_text;
                      if (_bind$24 === undefined) {
                        raw_text = d.output;
                      } else {
                        const _Some = _bind$24;
                        raw_text = _Some;
                      }
                      _M0MPC15array5Array4pushGRP27whr77219evaltrace9TaskDeltaE(samples, new _M0TP27whr77219evaltrace13FailureSample(rec.line, rec.task_id, arm_name, d.case_id, _cat, _rule_name, _M0FP27whr77219evaltrace17truncate__excerpt(raw_text, 100)));
                    }
                    break _L$5;
                  }
                  _tmp$4 = _$3 + 1 | 0;
                  continue;
                } else {
                  break;
                }
              }
              if (had_runtime_err) {
                error_records = error_records + 1 | 0;
              }
              const missing_fail = (rec.total_cases - rec.passed_cases | 0) - recorded_failures | 0;
              if (missing_fail > 0) {
                const ci = _M0FP27whr77219evaltrace15category__index(2);
                if (ci < 0 || ci >= cat_counts.len) {
                  $panic();
                }
                const _bind$21 = cat_counts.buf[ci] + missing_fail | 0;
                if (ci < 0 || ci >= cat_counts.len) {
                  $panic();
                }
                cat_counts.buf[ci] = _bind$21;
                if (ci < 0 || ci >= overall_cat_counts.len) {
                  $panic();
                }
                const _bind$22 = overall_cat_counts.buf[ci] + missing_fail | 0;
                if (ci < 0 || ci >= overall_cat_counts.len) {
                  $panic();
                }
                overall_cat_counts.buf[ci] = _bind$22;
                failed_cases = failed_cases + missing_fail | 0;
              }
            }
            break _L;
          }
          _tmp$3 = _$2 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const total_tasks = task_all_passed.size;
      let full_pass_tasks = 0;
      const _it = _M0MPB3Map5iter2GsbE(task_all_passed);
      while (true) {
        const _bind$16 = _M0MPB5Iter24nextGsbE(_it);
        if (_bind$16 === undefined) {
          break;
        } else {
          const _Some = _bind$16;
          const _x = _Some;
          const _all_ok = _x._1;
          if (_all_ok) {
            full_pass_tasks = full_pass_tasks + 1 | 0;
          }
          continue;
        }
      }
      const _p = passed_cases;
      const _p$2 = total_cases;
      const pass_rate = _p$2 <= 0 ? 0 : (_p + 0) / (_p$2 + 0);
      const _p$3 = full_pass_tasks;
      const task_pass_rate = total_tasks <= 0 ? 0 : (_p$3 + 0) / (total_tasks + 0);
      const _bind$16 = _M0FP27whr77219evaltrace15category__index(3);
      if (_bind$16 < 0 || _bind$16 >= cat_counts.len) {
        $panic();
      }
      const _tmp$4 = cat_counts.buf[_bind$16];
      const _bind$17 = _M0FP27whr77219evaltrace15category__index(4);
      if (_bind$17 < 0 || _bind$17 >= cat_counts.len) {
        $panic();
      }
      const runtime_failures = _tmp$4 + cat_counts.buf[_bind$17] | 0;
      const _p$4 = total_cases;
      const runtime_error_rate = _p$4 <= 0 ? 0 : (runtime_failures + 0) / (_p$4 + 0);
      const _p$5 = total_llm_calls;
      const _p$6 = record_count;
      const avg_llm_calls = _p$6 <= 0 ? 0 : (_p$5 + 0) / (_p$6 + 0);
      const avg_latency_sec = record_count > 0 ? total_latency / (record_count + 0) : 0;
      const p50_latency_sec = _M0FP27whr77219evaltrace10percentile(latencies, 50);
      const p95_latency_sec = _M0FP27whr77219evaltrace10percentile(latencies, 95);
      const pass_rate_ci95 = _M0FP27whr77219evaltrace12wilson__ci95(passed_cases, total_cases);
      _M0MPC15array5Array4pushGRP27whr77219evaltrace9TaskDeltaE(arms, new _M0TP27whr77219evaltrace10ArmSummary(arm_name, record_count, total_tasks, full_pass_tasks, task_pass_rate, total_cases, passed_cases, failed_cases, pass_rate, pass_rate_ci95, error_records, runtime_error_rate, total_llm_calls, avg_llm_calls, total_tokens, total_cost_usd, avg_latency_sec, p50_latency_sec, p95_latency_sec, _M0FP27whr77219evaltrace23build__category__counts(cat_counts, failed_cases), samples));
      overall_cases = overall_cases + total_cases | 0;
      overall_passed = overall_passed + passed_cases | 0;
      overall_failed = overall_failed + failed_cases | 0;
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  let comparison;
  if (resolved_pair === undefined) {
    comparison = undefined;
  } else {
    const _Some = resolved_pair;
    const _x = _Some;
    const _b = _x._0;
    const _c = _x._1;
    comparison = _M0FP27whr77219evaltrace13compare__arms(records, _b, _c);
  }
  if (peer_baseline_name === undefined) {
  } else {
    const _Some = peer_baseline_name;
    const _bname = _Some;
    if (peer_candidate_name === undefined) {
    } else {
      const _Some$2 = peer_candidate_name;
      const _cname = _Some$2;
      const _bind$13 = cand_task_order.len;
      const _bind$14 = cand_task_order.buf;
      let _tmp$3 = 0;
      while (true) {
        const _ = _tmp$3;
        if (_ < _bind$13) {
          const tid = _bind$14[_];
          const _bind$15 = _M0MPB3Map3getGsiE(peer_baseline_sum, tid);
          const _bind$16 = _M0MPB3Map3getGsiE(cand_task_pass, tid);
          if (_bind$15 === undefined) {
          } else {
            const _Some$3 = _bind$15;
            const _bp = _Some$3;
            if (_bind$16 === undefined) {
            } else {
              const _Some$4 = _bind$16;
              const _cp = _Some$4;
              const bt = _M0MPC16option6Option10unwrap__orGiE(_M0MPB3Map3getGsiE(peer_baseline_total, tid), 0);
              const ct = _M0MPC16option6Option10unwrap__orGiE(_M0MPB3Map3getGsiE(cand_task_total, tid), 0);
              if (_M0FP27whr77219evaltrace20compare__pass__rates(_bp, bt, _cp, ct) < 0) {
                const unified_total = ct >= bt ? ct : bt;
                _M0MPC15array5Array4pushGRP27whr77219evaltrace9TaskDeltaE(overfit_tasks, new _M0TP27whr77219evaltrace11OverfitTask(tid, _bname, _cname, _bp, _cp, unified_total, _M0MPC16option6Option10unwrap__orGsE(_M0MPB3Map3getGsRPB5ArrayGRP27whr77219evaltrace10RoundScoreEE(cand_task_rounds, tid), new _M0TPB5ArrayGRP27whr77219evaltrace10RoundScoreE([], 0))));
              }
            }
          }
          _tmp$3 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
    }
  }
  const effective_lines = total_lines > 0 ? total_lines : records.len + diagnostics.len | 0;
  const _tmp$3 = records.len;
  const _tmp$4 = diagnostics.len;
  const _tmp$5 = overall_cases;
  const _tmp$6 = overall_passed;
  const _tmp$7 = overall_failed;
  const _p = overall_passed;
  const _p$2 = overall_cases;
  return new _M0TP27whr77219evaltrace11AuditReport(effective_lines, _tmp$3, _tmp$4, diagnostics, _tmp$5, _tmp$6, _tmp$7, _p$2 <= 0 ? 0 : (_p + 0) / (_p$2 + 0), _M0FP27whr77219evaltrace23build__category__counts(overall_cat_counts, overall_failed), arms, comparison, self_repair_regressions, overfit_tasks);
}
function _M0FP27whr77219evaltrace22analyze__jsonl_2einner(input, rules, baseline_arm, candidate_arm, max_samples_per_arm) {
  const parsed = _M0FP27whr77219evaltrace12parse__jsonl(input);
  return _M0FP27whr77219evaltrace24analyze__records_2einner(parsed.records, parsed.diagnostics, parsed.total_lines, rules, baseline_arm, candidate_arm, max_samples_per_arm);
}
function _M0FP27whr77219evaltrace20parse__category__str(raw) {
  const key = _M0FP27whr77219evaltrace12ascii__lower(_M0MPC16string10StringView9to__owned(_M0MPC16string6String4trim(raw, undefined)));
  if (key === "e1_path_or_input" || (key === "e1" || key === "path_or_input")) {
    return _M0FP27whr77219evaltrace20parse__category__strN6constrS4871;
  } else {
    if (key === "e2_fixture_overfit" || (key === "e2" || key === "fixture_overfit")) {
      return _M0FP27whr77219evaltrace20parse__category__strN6constrS4872;
    } else {
      if (key === "e3_logic_or_boundary" || (key === "e3" || key === "logic_or_boundary")) {
        return _M0FP27whr77219evaltrace20parse__category__strN6constrS4873;
      } else {
        if (key === "e4_runtime_or_syntax" || (key === "e4" || key === "runtime_or_syntax")) {
          return _M0FP27whr77219evaltrace20parse__category__strN6constrS4874;
        } else {
          if (key === "e5_tool_or_timeout" || (key === "e5" || key === "tool_or_timeout")) {
            return _M0FP27whr77219evaltrace20parse__category__strN6constrS4875;
          } else {
            if (key === "e6_checker_or_harness" || (key === "e6" || key === "checker_or_harness")) {
              return _M0FP27whr77219evaltrace20parse__category__strN6constrS4876;
            } else {
              const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
              const _p = "unknown failure category `";
              _string_builder.val = `${_string_builder.val}${_p}`;
              _M0MPB13StringBuilder13write__objectGsE(_string_builder, raw);
              const _p$2 = "` (expected E1_PATH_OR_INPUT..E6_CHECKER_OR_HARNESS)";
              _string_builder.val = `${_string_builder.val}${_p$2}`;
              return new _M0DTPB6ResultGRP27whr77219evaltrace15FailureCategorysE3Err(_string_builder.val);
            }
          }
        }
      }
    }
  }
}
function _M0FP27whr77219evaltrace23parse__rule__field__str(raw) {
  const key = _M0FP27whr77219evaltrace12ascii__lower(_M0MPC16string10StringView9to__owned(_M0MPC16string6String4trim(raw, undefined)));
  if (key === "output") {
    return _M0FP27whr77219evaltrace23parse__rule__field__strN6constrS4880;
  } else {
    if (key === "error" || (key === "error_text" || key === "errortext")) {
      return _M0FP27whr77219evaltrace23parse__rule__field__strN6constrS4881;
    } else {
      if (key === "case_id" || (key === "caseid" || key === "case")) {
        return _M0FP27whr77219evaltrace23parse__rule__field__strN6constrS4882;
      } else {
        if (key === "any" || (key === "any_text" || key === "anytext")) {
          return _M0FP27whr77219evaltrace23parse__rule__field__strN6constrS4883;
        } else {
          const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          const _p = "unknown rule field `";
          _string_builder.val = `${_string_builder.val}${_p}`;
          _M0MPB13StringBuilder13write__objectGsE(_string_builder, raw);
          const _p$2 = "` (expected output, error, case_id, or any)";
          _string_builder.val = `${_string_builder.val}${_p$2}`;
          return new _M0DTPB6ResultGRP27whr77219evaltrace9RuleFieldsE3Err(_string_builder.val);
        }
      }
    }
  }
}
function _M0FP27whr77219evaltrace21parse__match__op__str(raw) {
  const key = _M0FP27whr77219evaltrace12ascii__lower(_M0MPC16string10StringView9to__owned(_M0MPC16string6String4trim(raw, undefined)));
  if (key === "contains") {
    return _M0FP27whr77219evaltrace21parse__match__op__strN6constrS4887;
  } else {
    if (key === "starts_with" || key === "startswith") {
      return _M0FP27whr77219evaltrace21parse__match__op__strN6constrS4888;
    } else {
      if (key === "ends_with" || key === "endswith") {
        return _M0FP27whr77219evaltrace21parse__match__op__strN6constrS4889;
      } else {
        if (key === "equals" || key === "eq") {
          return _M0FP27whr77219evaltrace21parse__match__op__strN6constrS4890;
        } else {
          const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          const _p = "unknown match operator `";
          _string_builder.val = `${_string_builder.val}${_p}`;
          _M0MPB13StringBuilder13write__objectGsE(_string_builder, raw);
          const _p$2 = "` (expected contains, starts_with, ends_with, or equals)";
          _string_builder.val = `${_string_builder.val}${_p$2}`;
          return new _M0DTPB6ResultGRP27whr77219evaltrace7MatchOpsE3Err(_string_builder.val);
        }
      }
    }
  }
}
function _M0FP27whr77219evaltrace24parse__json__int__strict(val, field_name) {
  if (val.$tag === 3) {
    const _Number = val;
    const _n = _Number._0;
    if (_M0MPC16double6Double5floor(_n) !== _n) {
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p = "field `";
      _string_builder.val = `${_string_builder.val}${_p}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, field_name);
      const _p$2 = "` must be an integer";
      _string_builder.val = `${_string_builder.val}${_p$2}`;
      return new _M0DTPB6ResultGisE3Err(_string_builder.val);
    } else {
      return new _M0DTPB6ResultGisE2Ok(_M0MPC16double6Double7to__int(_n));
    }
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "field `";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, field_name);
    const _p$2 = "` must be an integer";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    return new _M0DTPB6ResultGisE3Err(_string_builder.val);
  }
}
function _M0FP27whr77219evaltrace27parse__json__double__strict(val, field_name) {
  if (val.$tag === 3) {
    const _Number = val;
    const _n = _Number._0;
    return new _M0DTPB6ResultGdsE2Ok(_n);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "field `";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, field_name);
    const _p$2 = "` must be a number";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    return new _M0DTPB6ResultGdsE3Err(_string_builder.val);
  }
}
function _M0FP27whr77219evaltrace20parse__string__array(val, field_name) {
  if (val.$tag === 5) {
    const _Array = val;
    const _items = _Array._0;
    const out = new _M0TPB5ArrayGsE([], 0);
    const _bind = _items.len;
    const _bind$2 = _items.buf;
    let _tmp = 0;
    while (true) {
      const idx = _tmp;
      if (idx < _bind) {
        const item = _bind$2[idx];
        if (item.$tag === 4) {
          const _String = item;
          const _s = _String._0;
          if (_s.length > 0) {
            _M0MPC15array5Array4pushGRP27whr77219evaltrace9TaskDeltaE(out, _s);
          } else {
            const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
            const _p = "`";
            _string_builder.val = `${_string_builder.val}${_p}`;
            _M0MPB13StringBuilder13write__objectGsE(_string_builder, field_name);
            const _p$2 = "[";
            _string_builder.val = `${_string_builder.val}${_p$2}`;
            _M0MPB13StringBuilder13write__objectGiE(_string_builder, idx);
            const _p$3 = "]` must be a non-empty string";
            _string_builder.val = `${_string_builder.val}${_p$3}`;
            return new _M0DTPB6ResultGRPB5ArrayGsEsE3Err(_string_builder.val);
          }
        } else {
          const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          const _p = "`";
          _string_builder.val = `${_string_builder.val}${_p}`;
          _M0MPB13StringBuilder13write__objectGsE(_string_builder, field_name);
          const _p$2 = "[";
          _string_builder.val = `${_string_builder.val}${_p$2}`;
          _M0MPB13StringBuilder13write__objectGiE(_string_builder, idx);
          const _p$3 = "]` must be a string";
          _string_builder.val = `${_string_builder.val}${_p$3}`;
          return new _M0DTPB6ResultGRPB5ArrayGsEsE3Err(_string_builder.val);
        }
        _tmp = idx + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return new _M0DTPB6ResultGRPB5ArrayGsEsE2Ok(out);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "field `";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, field_name);
    const _p$2 = "` must be an array of strings";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    return new _M0DTPB6ResultGRPB5ArrayGsEsE3Err(_string_builder.val);
  }
}
function _M0FP27whr77219evaltrace29parse__attribution__rule__obj(val, idx) {
  if (val.$tag === 6) {
    const _Object = val;
    const _obj = _Object._0;
    let name;
    _L: {
      _L$2: {
        const _bind = _M0MPB3Map3getGsRPC14json4JsonE(_obj, "name");
        if (_bind === undefined) {
          break _L$2;
        } else {
          const _Some = _bind;
          const _x = _Some;
          if (_x.$tag === 4) {
            const _String = _x;
            const _s = _String._0;
            const _bind$2 = _M0MPC16string6String4trim(_s, undefined);
            if ((_bind$2.end - _bind$2.start | 0) > 0) {
              name = _M0MPC16string10StringView9to__owned(_M0MPC16string6String4trim(_s, undefined));
            } else {
              break _L$2;
            }
          } else {
            break _L$2;
          }
        }
        break _L;
      }
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p = "`rules[";
      _string_builder.val = `${_string_builder.val}${_p}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, idx);
      const _p$2 = "].name` must be a non-empty string";
      _string_builder.val = `${_string_builder.val}${_p$2}`;
      return new _M0DTPB6ResultGRP27whr77219evaltrace15AttributionRulesE3Err(_string_builder.val);
    }
    let category;
    _L$2: {
      _L$3: {
        const _bind = _M0MPB3Map3getGsRPC14json4JsonE(_obj, "category");
        if (_bind === undefined) {
          break _L$3;
        } else {
          const _Some = _bind;
          const _x = _Some;
          if (_x.$tag === 4) {
            const _String = _x;
            const _s = _String._0;
            const _bind$2 = _M0FP27whr77219evaltrace20parse__category__str(_s);
            if (_bind$2.$tag === 1) {
              const _Ok = _bind$2;
              category = _Ok._0;
            } else {
              const _Err = _bind$2;
              const _msg = _Err._0;
              const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
              const _p = "`rules[";
              _string_builder.val = `${_string_builder.val}${_p}`;
              _M0MPB13StringBuilder13write__objectGiE(_string_builder, idx);
              const _p$2 = "].category`: ";
              _string_builder.val = `${_string_builder.val}${_p$2}`;
              _M0MPB13StringBuilder13write__objectGsE(_string_builder, _msg);
              return new _M0DTPB6ResultGRP27whr77219evaltrace15AttributionRulesE3Err(_string_builder.val);
            }
          } else {
            break _L$3;
          }
        }
        break _L$2;
      }
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p = "`rules[";
      _string_builder.val = `${_string_builder.val}${_p}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, idx);
      const _p$2 = "].category` must be a string";
      _string_builder.val = `${_string_builder.val}${_p$2}`;
      return new _M0DTPB6ResultGRP27whr77219evaltrace15AttributionRulesE3Err(_string_builder.val);
    }
    const _bind = _M0MPB3Map3getGsRPC14json4JsonE(_obj, "field");
    let field;
    if (_bind === undefined) {
      field = 3;
    } else {
      const _Some = _bind;
      const _x = _Some;
      if (_x.$tag === 4) {
        const _String = _x;
        const _s = _String._0;
        const _bind$2 = _M0FP27whr77219evaltrace23parse__rule__field__str(_s);
        if (_bind$2.$tag === 1) {
          const _Ok = _bind$2;
          field = _Ok._0;
        } else {
          const _Err = _bind$2;
          const _msg = _Err._0;
          const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          const _p = "`rules[";
          _string_builder.val = `${_string_builder.val}${_p}`;
          _M0MPB13StringBuilder13write__objectGiE(_string_builder, idx);
          const _p$2 = "].field`: ";
          _string_builder.val = `${_string_builder.val}${_p$2}`;
          _M0MPB13StringBuilder13write__objectGsE(_string_builder, _msg);
          return new _M0DTPB6ResultGRP27whr77219evaltrace15AttributionRulesE3Err(_string_builder.val);
        }
      } else {
        const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p = "`rules[";
        _string_builder.val = `${_string_builder.val}${_p}`;
        _M0MPB13StringBuilder13write__objectGiE(_string_builder, idx);
        const _p$2 = "].field` must be a string";
        _string_builder.val = `${_string_builder.val}${_p$2}`;
        return new _M0DTPB6ResultGRP27whr77219evaltrace15AttributionRulesE3Err(_string_builder.val);
      }
    }
    const _bind$2 = _M0MPB3Map3getGsRPC14json4JsonE(_obj, "op");
    let op;
    if (_bind$2 === undefined) {
      op = 0;
    } else {
      const _Some = _bind$2;
      const _x = _Some;
      if (_x.$tag === 4) {
        const _String = _x;
        const _s = _String._0;
        const _bind$3 = _M0FP27whr77219evaltrace21parse__match__op__str(_s);
        if (_bind$3.$tag === 1) {
          const _Ok = _bind$3;
          op = _Ok._0;
        } else {
          const _Err = _bind$3;
          const _msg = _Err._0;
          const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          const _p = "`rules[";
          _string_builder.val = `${_string_builder.val}${_p}`;
          _M0MPB13StringBuilder13write__objectGiE(_string_builder, idx);
          const _p$2 = "].op`: ";
          _string_builder.val = `${_string_builder.val}${_p$2}`;
          _M0MPB13StringBuilder13write__objectGsE(_string_builder, _msg);
          return new _M0DTPB6ResultGRP27whr77219evaltrace15AttributionRulesE3Err(_string_builder.val);
        }
      } else {
        const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p = "`rules[";
        _string_builder.val = `${_string_builder.val}${_p}`;
        _M0MPB13StringBuilder13write__objectGiE(_string_builder, idx);
        const _p$2 = "].op` must be a string";
        _string_builder.val = `${_string_builder.val}${_p$2}`;
        return new _M0DTPB6ResultGRP27whr77219evaltrace15AttributionRulesE3Err(_string_builder.val);
      }
    }
    let pattern;
    _L$3: {
      _L$4: {
        const _bind$3 = _M0MPB3Map3getGsRPC14json4JsonE(_obj, "pattern");
        if (_bind$3 === undefined) {
          break _L$4;
        } else {
          const _Some = _bind$3;
          const _x = _Some;
          if (_x.$tag === 4) {
            const _String = _x;
            const _s = _String._0;
            if (_s.length > 0) {
              pattern = _s;
            } else {
              break _L$4;
            }
          } else {
            break _L$4;
          }
        }
        break _L$3;
      }
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p = "`rules[";
      _string_builder.val = `${_string_builder.val}${_p}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, idx);
      const _p$2 = "].pattern` must be a non-empty string";
      _string_builder.val = `${_string_builder.val}${_p$2}`;
      return new _M0DTPB6ResultGRP27whr77219evaltrace15AttributionRulesE3Err(_string_builder.val);
    }
    const _bind$3 = _M0MPB3Map3getGsRPC14json4JsonE(_obj, "case_insensitive");
    let case_insensitive;
    if (_bind$3 === undefined) {
      case_insensitive = true;
    } else {
      const _Some = _bind$3;
      const _x = _Some;
      switch (_x.$tag) {
        case 1: {
          case_insensitive = true;
          break;
        }
        case 2: {
          case_insensitive = false;
          break;
        }
        default: {
          const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          const _p = "`rules[";
          _string_builder.val = `${_string_builder.val}${_p}`;
          _M0MPB13StringBuilder13write__objectGiE(_string_builder, idx);
          const _p$2 = "].case_insensitive` must be a boolean";
          _string_builder.val = `${_string_builder.val}${_p$2}`;
          return new _M0DTPB6ResultGRP27whr77219evaltrace15AttributionRulesE3Err(_string_builder.val);
        }
      }
    }
    const _bind$4 = _M0MPB3Map3getGsRPC14json4JsonE(_obj, "priority");
    let priority;
    if (_bind$4 === undefined) {
      priority = 100;
    } else {
      const _Some = _bind$4;
      const _v = _Some;
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p = "rules[";
      _string_builder.val = `${_string_builder.val}${_p}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, idx);
      const _p$2 = "].priority";
      _string_builder.val = `${_string_builder.val}${_p$2}`;
      const _bind$5 = _M0FP27whr77219evaltrace24parse__json__int__strict(_v, _string_builder.val);
      if (_bind$5.$tag === 1) {
        const _Ok = _bind$5;
        priority = _Ok._0;
      } else {
        const _Err = _bind$5;
        const _msg = _Err._0;
        return new _M0DTPB6ResultGRP27whr77219evaltrace15AttributionRulesE3Err(_msg);
      }
    }
    let exclude_case_id;
    _L$4: {
      _L$5: {
        _L$6: {
          _L$7: {
            const _bind$5 = _M0MPB3Map3getGsRPC14json4JsonE(_obj, "exclude_case_id");
            if (_bind$5 === undefined) {
              break _L$7;
            } else {
              const _Some = _bind$5;
              const _x = _Some;
              switch (_x.$tag) {
                case 4: {
                  const _String = _x;
                  const _s = _String._0;
                  if (_s.length > 0) {
                    exclude_case_id = _s;
                  } else {
                    break _L$5;
                  }
                  break;
                }
                case 0: {
                  break _L$7;
                }
                default: {
                  break _L$5;
                }
              }
            }
            break _L$6;
          }
          exclude_case_id = undefined;
        }
        break _L$4;
      }
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p = "`rules[";
      _string_builder.val = `${_string_builder.val}${_p}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, idx);
      const _p$2 = "].exclude_case_id` must be a non-empty string or null";
      _string_builder.val = `${_string_builder.val}${_p$2}`;
      return new _M0DTPB6ResultGRP27whr77219evaltrace15AttributionRulesE3Err(_string_builder.val);
    }
    return new _M0DTPB6ResultGRP27whr77219evaltrace15AttributionRulesE2Ok(new _M0TP27whr77219evaltrace15AttributionRule(name, category, field, op, pattern, case_insensitive, priority, exclude_case_id));
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "`rules[";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, idx);
    const _p$2 = "]` must be a JSON object";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    return new _M0DTPB6ResultGRP27whr77219evaltrace15AttributionRulesE3Err(_string_builder.val);
  }
}
function _M0FP27whr77219evaltrace20parse__ruleset__json(input) {
  let parsed;
  let _try_err;
  _L: {
    _L$2: {
      const _bind = _M0FPC14json13parse_2einner(new _M0TPC16string10StringView(input, 0, input.length), 128, false, false);
      let _tmp;
      if (_bind.$tag === 1) {
        const _ok = _bind;
        _tmp = _ok._0;
      } else {
        const _err = _bind;
        _try_err = _err._0;
        break _L$2;
      }
      parsed = new _M0DTPB6ResultGRPC14json4JsonsE2Ok(_tmp);
      break _L;
    }
    parsed = new _M0DTPB6ResultGRPC14json4JsonsE3Err(_M0IP016_24default__implPB4Show10to__stringGRPC14json10ParseErrorE(_try_err));
  }
  let root;
  if (parsed.$tag === 1) {
    const _Ok = parsed;
    const _x = _Ok._0;
    if (_x.$tag === 6) {
      const _Object = _x;
      root = _Object._0;
    } else {
      return _M0FP27whr77219evaltrace20parse__ruleset__jsonN6constrS5002;
    }
  } else {
    const _Err = parsed;
    const _msg = _Err._0;
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "invalid rules JSON: ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, _msg);
    return new _M0DTPB6ResultGRP27whr77219evaltrace7RuleSetsE3Err(_string_builder.val);
  }
  const _it = _M0MPB3Map5iter2GsRPC14json4JsonE(root);
  while (true) {
    const _bind = _M0MPB5Iter24nextGsRPC14json4JsonE(_it);
    if (_bind === undefined) {
      break;
    } else {
      const _Some = _bind;
      const _x = _Some;
      const _k = _x._0;
      let _tmp;
      const _p = "extends_default";
      if (!(_k === _p)) {
        let _tmp$2;
        const _p$2 = "detect_peer_overfit";
        if (!(_k === _p$2)) {
          let _tmp$3;
          const _p$3 = "fixture_hints";
          if (!(_k === _p$3)) {
            let _tmp$4;
            const _p$4 = "path_failure_hints";
            if (!(_k === _p$4)) {
              const _p$5 = "rules";
              _tmp$4 = !(_k === _p$5);
            } else {
              _tmp$4 = false;
            }
            _tmp$3 = _tmp$4;
          } else {
            _tmp$3 = false;
          }
          _tmp$2 = _tmp$3;
        } else {
          _tmp$2 = false;
        }
        _tmp = _tmp$2;
      } else {
        _tmp = false;
      }
      if (_tmp) {
        const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p$2 = "unknown rules config field `";
        _string_builder.val = `${_string_builder.val}${_p$2}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, _k);
        const _p$3 = "`";
        _string_builder.val = `${_string_builder.val}${_p$3}`;
        return new _M0DTPB6ResultGRP27whr77219evaltrace7RuleSetsE3Err(_string_builder.val);
      }
      continue;
    }
  }
  const _bind = _M0MPB3Map3getGsRPC14json4JsonE(root, "extends_default");
  let extends_default;
  if (_bind === undefined) {
    extends_default = true;
  } else {
    const _Some = _bind;
    const _x = _Some;
    switch (_x.$tag) {
      case 1: {
        extends_default = true;
        break;
      }
      case 2: {
        extends_default = false;
        break;
      }
      default: {
        return _M0FP27whr77219evaltrace20parse__ruleset__jsonN6constrS5003;
      }
    }
  }
  let ruleset = extends_default ? _M0MP27whr77219evaltrace7RuleSet7default() : _M0MP27whr77219evaltrace7RuleSet5empty();
  const _bind$2 = _M0MPB3Map3getGsRPC14json4JsonE(root, "detect_peer_overfit");
  if (_bind$2 === undefined) {
  } else {
    const _Some = _bind$2;
    const _x = _Some;
    switch (_x.$tag) {
      case 1: {
        ruleset = _M0MP27whr77219evaltrace7RuleSet19with__peer__overfit(ruleset, true);
        break;
      }
      case 2: {
        ruleset = _M0MP27whr77219evaltrace7RuleSet19with__peer__overfit(ruleset, false);
        break;
      }
      default: {
        return _M0FP27whr77219evaltrace20parse__ruleset__jsonN6constrS5004;
      }
    }
  }
  const _bind$3 = _M0MPB3Map3getGsRPC14json4JsonE(root, "fixture_hints");
  if (_bind$3 === undefined) {
  } else {
    const _Some = _bind$3;
    const _v = _Some;
    const _bind$4 = _M0FP27whr77219evaltrace20parse__string__array(_v, "fixture_hints");
    if (_bind$4.$tag === 1) {
      const _Ok = _bind$4;
      const _hints = _Ok._0;
      const _bind$5 = _hints.len;
      const _bind$6 = _hints.buf;
      let _tmp = 0;
      while (true) {
        const _ = _tmp;
        if (_ < _bind$5) {
          const h = _bind$6[_];
          ruleset = _M0MP27whr77219evaltrace7RuleSet19with__fixture__hint(ruleset, h);
          _tmp = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
    } else {
      const _Err = _bind$4;
      const _msg = _Err._0;
      return new _M0DTPB6ResultGRP27whr77219evaltrace7RuleSetsE3Err(_msg);
    }
  }
  const _bind$4 = _M0MPB3Map3getGsRPC14json4JsonE(root, "path_failure_hints");
  if (_bind$4 === undefined) {
  } else {
    const _Some = _bind$4;
    const _v = _Some;
    const _bind$5 = _M0FP27whr77219evaltrace20parse__string__array(_v, "path_failure_hints");
    if (_bind$5.$tag === 1) {
      const _Ok = _bind$5;
      const _hints = _Ok._0;
      const _bind$6 = _hints.len;
      const _bind$7 = _hints.buf;
      let _tmp = 0;
      while (true) {
        const _ = _tmp;
        if (_ < _bind$6) {
          const h = _bind$7[_];
          ruleset = _M0MP27whr77219evaltrace7RuleSet25with__path__failure__hint(ruleset, h);
          _tmp = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
    } else {
      const _Err = _bind$5;
      const _msg = _Err._0;
      return new _M0DTPB6ResultGRP27whr77219evaltrace7RuleSetsE3Err(_msg);
    }
  }
  const _bind$5 = _M0MPB3Map3getGsRPC14json4JsonE(root, "rules");
  if (_bind$5 === undefined) {
  } else {
    const _Some = _bind$5;
    const _x = _Some;
    if (_x.$tag === 5) {
      const _Array = _x;
      const _items = _Array._0;
      const _bind$6 = _items.len;
      const _bind$7 = _items.buf;
      let _tmp = 0;
      while (true) {
        const idx = _tmp;
        if (idx < _bind$6) {
          const item = _bind$7[idx];
          const _bind$8 = _M0FP27whr77219evaltrace29parse__attribution__rule__obj(item, idx);
          if (_bind$8.$tag === 1) {
            const _Ok = _bind$8;
            const _rule = _Ok._0;
            ruleset = _M0MP27whr77219evaltrace7RuleSet10with__rule(ruleset, _rule);
          } else {
            const _Err = _bind$8;
            const _msg = _Err._0;
            return new _M0DTPB6ResultGRP27whr77219evaltrace7RuleSetsE3Err(_msg);
          }
          _tmp = idx + 1 | 0;
          continue;
        } else {
          break;
        }
      }
    } else {
      return _M0FP27whr77219evaltrace20parse__ruleset__jsonN6constrS5005;
    }
  }
  return new _M0DTPB6ResultGRP27whr77219evaltrace7RuleSetsE2Ok(ruleset);
}
function _M0FP27whr77219evaltrace16parse__rate__opt(obj, key, current) {
  const _bind = _M0MPB3Map3getGsRPC14json4JsonE(obj, key);
  if (_bind === undefined) {
    return new _M0DTPB6ResultGOdsE2Ok(current);
  } else {
    const _Some = _bind;
    const _x = _Some;
    if (_x.$tag === 0) {
      return new _M0DTPB6ResultGOdsE2Ok(_M0DTPC16option6OptionGdE4None__);
    } else {
      const _bind$2 = _M0FP27whr77219evaltrace27parse__json__double__strict(_x, key);
      if (_bind$2.$tag === 1) {
        const _Ok = _bind$2;
        const _r = _Ok._0;
        if (_r >= 0 && _r <= 1) {
          return new _M0DTPB6ResultGOdsE2Ok(new _M0DTPC16option6OptionGdE4Some(_r));
        } else {
          const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          const _p = "field `";
          _string_builder.val = `${_string_builder.val}${_p}`;
          _M0MPB13StringBuilder13write__objectGsE(_string_builder, key);
          const _p$2 = "` must be in [0.0, 1.0]";
          _string_builder.val = `${_string_builder.val}${_p$2}`;
          return new _M0DTPB6ResultGOdsE3Err(_string_builder.val);
        }
      } else {
        const _Err = _bind$2;
        const _msg = _Err._0;
        return new _M0DTPB6ResultGOdsE3Err(_msg);
      }
    }
  }
}
function _M0FP27whr77219evaltrace23parse__nonneg__int__opt(obj, key, current) {
  const _bind = _M0MPB3Map3getGsRPC14json4JsonE(obj, key);
  if (_bind === undefined) {
    return new _M0DTPB6ResultGOisE2Ok(current);
  } else {
    const _Some = _bind;
    const _x = _Some;
    if (_x.$tag === 0) {
      return new _M0DTPB6ResultGOisE2Ok(undefined);
    } else {
      const _bind$2 = _M0FP27whr77219evaltrace24parse__json__int__strict(_x, key);
      if (_bind$2.$tag === 1) {
        const _Ok = _bind$2;
        const _n = _Ok._0;
        if (_n >= 0) {
          return new _M0DTPB6ResultGOisE2Ok(_n);
        } else {
          const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          const _p = "field `";
          _string_builder.val = `${_string_builder.val}${_p}`;
          _M0MPB13StringBuilder13write__objectGsE(_string_builder, key);
          const _p$2 = "` must be >= 0";
          _string_builder.val = `${_string_builder.val}${_p$2}`;
          return new _M0DTPB6ResultGOisE3Err(_string_builder.val);
        }
      } else {
        const _Err = _bind$2;
        const _msg = _Err._0;
        return new _M0DTPB6ResultGOisE3Err(_msg);
      }
    }
  }
}
function _M0FP27whr77219evaltrace25parse__gate__policy__json(input) {
  let parsed;
  let _try_err;
  _L: {
    _L$2: {
      const _bind = _M0FPC14json13parse_2einner(new _M0TPC16string10StringView(input, 0, input.length), 128, false, false);
      let _tmp;
      if (_bind.$tag === 1) {
        const _ok = _bind;
        _tmp = _ok._0;
      } else {
        const _err = _bind;
        _try_err = _err._0;
        break _L$2;
      }
      parsed = new _M0DTPB6ResultGRPC14json4JsonsE2Ok(_tmp);
      break _L;
    }
    parsed = new _M0DTPB6ResultGRPC14json4JsonsE3Err(_M0IP016_24default__implPB4Show10to__stringGRPC14json10ParseErrorE(_try_err));
  }
  let root;
  if (parsed.$tag === 1) {
    const _Ok = parsed;
    const _x = _Ok._0;
    if (_x.$tag === 6) {
      const _Object = _x;
      root = _Object._0;
    } else {
      return _M0FP27whr77219evaltrace25parse__gate__policy__jsonN6constrS5097;
    }
  } else {
    const _Err = parsed;
    const _msg = _Err._0;
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "invalid gate policy JSON: ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, _msg);
    return new _M0DTPB6ResultGRP27whr77219evaltrace10GatePolicysE3Err(_string_builder.val);
  }
  const _it = _M0MPB3Map5iter2GsRPC14json4JsonE(root);
  while (true) {
    const _bind = _M0MPB5Iter24nextGsRPC14json4JsonE(_it);
    if (_bind === undefined) {
      break;
    } else {
      const _Some = _bind;
      const _x = _Some;
      const _k = _x._0;
      let _tmp;
      const _p = "base";
      if (!(_k === _p)) {
        let _tmp$2;
        const _p$2 = "target_arm";
        if (!(_k === _p$2)) {
          let _tmp$3;
          const _p$3 = "min_pass_rate";
          if (!(_k === _p$3)) {
            let _tmp$4;
            const _p$4 = "min_task_pass_rate";
            if (!(_k === _p$4)) {
              let _tmp$5;
              const _p$5 = "max_regressions";
              if (!(_k === _p$5)) {
                let _tmp$6;
                const _p$6 = "max_overfit_tasks";
                if (!(_k === _p$6)) {
                  let _tmp$7;
                  const _p$7 = "max_runtime_error_rate";
                  if (!(_k === _p$7)) {
                    let _tmp$8;
                    const _p$8 = "max_p95_latency_sec";
                    if (!(_k === _p$8)) {
                      let _tmp$9;
                      const _p$9 = "max_parse_errors";
                      if (!(_k === _p$9)) {
                        const _p$10 = "min_net_case_delta";
                        _tmp$9 = !(_k === _p$10);
                      } else {
                        _tmp$9 = false;
                      }
                      _tmp$8 = _tmp$9;
                    } else {
                      _tmp$8 = false;
                    }
                    _tmp$7 = _tmp$8;
                  } else {
                    _tmp$7 = false;
                  }
                  _tmp$6 = _tmp$7;
                } else {
                  _tmp$6 = false;
                }
                _tmp$5 = _tmp$6;
              } else {
                _tmp$5 = false;
              }
              _tmp$4 = _tmp$5;
            } else {
              _tmp$4 = false;
            }
            _tmp$3 = _tmp$4;
          } else {
            _tmp$3 = false;
          }
          _tmp$2 = _tmp$3;
        } else {
          _tmp$2 = false;
        }
        _tmp = _tmp$2;
      } else {
        _tmp = false;
      }
      if (_tmp) {
        const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p$2 = "unknown gate policy field `";
        _string_builder.val = `${_string_builder.val}${_p$2}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, _k);
        const _p$3 = "`";
        _string_builder.val = `${_string_builder.val}${_p$3}`;
        return new _M0DTPB6ResultGRP27whr77219evaltrace10GatePolicysE3Err(_string_builder.val);
      }
      continue;
    }
  }
  const _bind = _M0MPB3Map3getGsRPC14json4JsonE(root, "base");
  let base_policy;
  if (_bind === undefined) {
    base_policy = _M0MP27whr77219evaltrace10GatePolicy5empty();
  } else {
    const _Some = _bind;
    const _x = _Some;
    if (_x.$tag === 4) {
      const _String = _x;
      const _s = _String._0;
      const key = _M0FP27whr77219evaltrace12ascii__lower(_M0MPC16string10StringView9to__owned(_M0MPC16string6String4trim(_s, undefined)));
      if (key === "empty") {
        base_policy = _M0MP27whr77219evaltrace10GatePolicy5empty();
      } else {
        if (key === "recommended") {
          base_policy = _M0MP27whr77219evaltrace10GatePolicy11recommended(_M0DTPC16option6OptionGOsE4None__);
        } else {
          const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          const _p = "field `base` must be \"empty\" or \"recommended\" (got `";
          _string_builder.val = `${_string_builder.val}${_p}`;
          _M0MPB13StringBuilder13write__objectGsE(_string_builder, _s);
          const _p$2 = "`)";
          _string_builder.val = `${_string_builder.val}${_p$2}`;
          return new _M0DTPB6ResultGRP27whr77219evaltrace10GatePolicysE3Err(_string_builder.val);
        }
      }
    } else {
      return _M0FP27whr77219evaltrace25parse__gate__policy__jsonN6constrS5098;
    }
  }
  let target_arm;
  _L$2: {
    _L$3: {
      const _bind$2 = _M0MPB3Map3getGsRPC14json4JsonE(root, "target_arm");
      if (_bind$2 === undefined) {
        target_arm = base_policy.target_arm;
      } else {
        const _Some = _bind$2;
        const _x = _Some;
        switch (_x.$tag) {
          case 0: {
            target_arm = undefined;
            break;
          }
          case 4: {
            const _String = _x;
            const _s = _String._0;
            const _bind$3 = _M0MPC16string6String4trim(_s, undefined);
            if ((_bind$3.end - _bind$3.start | 0) > 0) {
              target_arm = _M0MPC16string10StringView9to__owned(_M0MPC16string6String4trim(_s, undefined));
            } else {
              break _L$3;
            }
            break;
          }
          default: {
            break _L$3;
          }
        }
      }
      break _L$2;
    }
    return _M0FP27whr77219evaltrace25parse__gate__policy__jsonN6constrS5099;
  }
  const _bind$2 = _M0FP27whr77219evaltrace16parse__rate__opt(root, "min_pass_rate", base_policy.min_pass_rate);
  let min_pass_rate;
  if (_bind$2.$tag === 1) {
    const _Ok = _bind$2;
    min_pass_rate = _Ok._0;
  } else {
    const _Err = _bind$2;
    const _msg = _Err._0;
    return new _M0DTPB6ResultGRP27whr77219evaltrace10GatePolicysE3Err(_msg);
  }
  const _bind$3 = _M0FP27whr77219evaltrace16parse__rate__opt(root, "min_task_pass_rate", base_policy.min_task_pass_rate);
  let min_task_pass_rate;
  if (_bind$3.$tag === 1) {
    const _Ok = _bind$3;
    min_task_pass_rate = _Ok._0;
  } else {
    const _Err = _bind$3;
    const _msg = _Err._0;
    return new _M0DTPB6ResultGRP27whr77219evaltrace10GatePolicysE3Err(_msg);
  }
  const _bind$4 = _M0FP27whr77219evaltrace16parse__rate__opt(root, "max_runtime_error_rate", base_policy.max_runtime_error_rate);
  let max_runtime_error_rate;
  if (_bind$4.$tag === 1) {
    const _Ok = _bind$4;
    max_runtime_error_rate = _Ok._0;
  } else {
    const _Err = _bind$4;
    const _msg = _Err._0;
    return new _M0DTPB6ResultGRP27whr77219evaltrace10GatePolicysE3Err(_msg);
  }
  const _bind$5 = _M0FP27whr77219evaltrace23parse__nonneg__int__opt(root, "max_regressions", base_policy.max_regressions);
  let max_regressions;
  if (_bind$5.$tag === 1) {
    const _Ok = _bind$5;
    max_regressions = _Ok._0;
  } else {
    const _Err = _bind$5;
    const _msg = _Err._0;
    return new _M0DTPB6ResultGRP27whr77219evaltrace10GatePolicysE3Err(_msg);
  }
  const _bind$6 = _M0FP27whr77219evaltrace23parse__nonneg__int__opt(root, "max_overfit_tasks", base_policy.max_overfit_tasks);
  let max_overfit_tasks;
  if (_bind$6.$tag === 1) {
    const _Ok = _bind$6;
    max_overfit_tasks = _Ok._0;
  } else {
    const _Err = _bind$6;
    const _msg = _Err._0;
    return new _M0DTPB6ResultGRP27whr77219evaltrace10GatePolicysE3Err(_msg);
  }
  const _bind$7 = _M0FP27whr77219evaltrace23parse__nonneg__int__opt(root, "max_parse_errors", base_policy.max_parse_errors);
  let max_parse_errors;
  if (_bind$7.$tag === 1) {
    const _Ok = _bind$7;
    max_parse_errors = _Ok._0;
  } else {
    const _Err = _bind$7;
    const _msg = _Err._0;
    return new _M0DTPB6ResultGRP27whr77219evaltrace10GatePolicysE3Err(_msg);
  }
  const _bind$8 = _M0MPB3Map3getGsRPC14json4JsonE(root, "max_p95_latency_sec");
  let max_p95_latency_sec;
  if (_bind$8 === undefined) {
    max_p95_latency_sec = base_policy.max_p95_latency_sec;
  } else {
    const _Some = _bind$8;
    const _x = _Some;
    if (_x.$tag === 0) {
      max_p95_latency_sec = _M0DTPC16option6OptionGdE4None__;
    } else {
      const _bind$9 = _M0FP27whr77219evaltrace27parse__json__double__strict(_x, "max_p95_latency_sec");
      if (_bind$9.$tag === 1) {
        const _Ok = _bind$9;
        const _d = _Ok._0;
        if (_d >= 0) {
          max_p95_latency_sec = new _M0DTPC16option6OptionGdE4Some(_d);
        } else {
          return _M0FP27whr77219evaltrace25parse__gate__policy__jsonN6constrS5100;
        }
      } else {
        const _Err = _bind$9;
        const _msg = _Err._0;
        return new _M0DTPB6ResultGRP27whr77219evaltrace10GatePolicysE3Err(_msg);
      }
    }
  }
  const _bind$9 = _M0MPB3Map3getGsRPC14json4JsonE(root, "min_net_case_delta");
  let min_net_case_delta;
  if (_bind$9 === undefined) {
    min_net_case_delta = base_policy.min_net_case_delta;
  } else {
    const _Some = _bind$9;
    const _x = _Some;
    if (_x.$tag === 0) {
      min_net_case_delta = undefined;
    } else {
      const _bind$10 = _M0FP27whr77219evaltrace24parse__json__int__strict(_x, "min_net_case_delta");
      if (_bind$10.$tag === 1) {
        const _Ok = _bind$10;
        const _n = _Ok._0;
        min_net_case_delta = _n;
      } else {
        const _Err = _bind$10;
        const _msg = _Err._0;
        return new _M0DTPB6ResultGRP27whr77219evaltrace10GatePolicysE3Err(_msg);
      }
    }
  }
  return new _M0DTPB6ResultGRP27whr77219evaltrace10GatePolicysE2Ok(new _M0TP27whr77219evaltrace10GatePolicy(target_arm, min_pass_rate, min_task_pass_rate, max_regressions, max_overfit_tasks, max_runtime_error_rate, max_p95_latency_sec, max_parse_errors, min_net_case_delta));
}
function _M0FP37whr77219evaltrace7js__api12ascii__lower(s) {
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _bind = s.length;
  let _tmp = 0;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$2 = s.charCodeAt(_string_index);
        if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind) {
          const _bind$3 = s.charCodeAt(_string_index + 1 | 0);
          if (_bind$3 >= 56320 && _bind$3 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$2;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$2;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      const code = _decoded_char;
      if (code >= 65 && code <= 90) {
        _M0IPB13StringBuilderPB6Logger11write__char(buf, code + 32 | 0);
      } else {
        _M0IPB13StringBuilderPB6Logger11write__char(buf, _decoded_char);
      }
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  return buf.val;
}
function _M0FP37whr77219evaltrace7js__api17normalize__format(raw) {
  const key = _M0FP37whr77219evaltrace7js__api12ascii__lower(raw);
  return key === "html" || key === "htm" ? _M0FP37whr77219evaltrace7js__api17normalize__formatN6constrS5194 : key === "md" || key === "markdown" ? _M0FP37whr77219evaltrace7js__api17normalize__formatN6constrS5195 : key === "json" ? _M0FP37whr77219evaltrace7js__api17normalize__formatN6constrS5196 : key === "text" || key === "txt" ? _M0FP37whr77219evaltrace7js__api17normalize__formatN6constrS5197 : key === "csv" ? _M0FP37whr77219evaltrace7js__api17normalize__formatN6constrS5198 : key === "comparison_csv" ? _M0FP37whr77219evaltrace7js__api17normalize__formatN6constrS5199 : key === "samples_csv" ? _M0FP37whr77219evaltrace7js__api17normalize__formatN6constrS5200 : key === "junit" || (key === "junit-xml" || key === "xml") ? _M0FP37whr77219evaltrace7js__api17normalize__formatN6constrS5201 : key === "none" ? _M0FP37whr77219evaltrace7js__api17normalize__formatN6constrS5202 : undefined;
}
function _M0FP37whr77219evaltrace7js__api23is__known__request__key(k) {
  return k === "jsonl" || (k === "rules_json" || (k === "policy_json" || (k === "baseline_arm" || (k === "candidate_arm" || (k === "max_samples" || (k === "title" || (k === "suite_name" || k === "format")))))));
}
function _M0FP37whr77219evaltrace7js__api17make__error__json(stage, message) {
  const _bind = [];
  const root = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind, 0, 0), undefined);
  _M0MPB3Map3setGsRPC14json4JsonE(root, "ok", _M0DTPC14json4Json5False__);
  _M0MPB3Map3setGsRPC14json4JsonE(root, "error_stage", new _M0DTPC14json4Json6String(stage));
  _M0MPB3Map3setGsRPC14json4JsonE(root, "error", new _M0DTPC14json4Json6String(message));
  const _p = "0.2.0";
  _M0MPB3Map3setGsRPC14json4JsonE(root, "version", new _M0DTPC14json4Json6String(_p));
  return _M0MPC14json4Json17stringify_2einner(new _M0DTPC14json4Json6Object(root), false, 0, undefined);
}
function _M0FP37whr77219evaltrace7js__api25get__opt__trimmed__string(obj, key) {
  _L: {
    const _bind = _M0MPB3Map3getGsRPC14json4JsonE(obj, key);
    if (_bind === undefined) {
      break _L;
    } else {
      const _Some = _bind;
      const _x = _Some;
      switch (_x.$tag) {
        case 0: {
          break _L;
        }
        case 4: {
          const _String = _x;
          const _s = _String._0;
          const t = _M0MPC16string10StringView9to__owned(_M0MPC16string6String4trim(_s, undefined));
          return t.length === 0 ? new _M0DTPB6ResultGOssE2Ok(undefined) : new _M0DTPB6ResultGOssE2Ok(t);
        }
        default: {
          const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          const _p = "field `";
          _string_builder.val = `${_string_builder.val}${_p}`;
          _M0MPB13StringBuilder13write__objectGsE(_string_builder, key);
          const _p$2 = "` must be a string or null";
          _string_builder.val = `${_string_builder.val}${_p$2}`;
          return new _M0DTPB6ResultGOssE3Err(_string_builder.val);
        }
      }
    }
  }
  return new _M0DTPB6ResultGOssE2Ok(undefined);
}
function _M0FP37whr77219evaltrace7js__api21get__opt__raw__string(obj, key) {
  _L: {
    const _bind = _M0MPB3Map3getGsRPC14json4JsonE(obj, key);
    if (_bind === undefined) {
      break _L;
    } else {
      const _Some = _bind;
      const _x = _Some;
      switch (_x.$tag) {
        case 0: {
          break _L;
        }
        case 4: {
          const _String = _x;
          const _s = _String._0;
          const _bind$2 = _M0MPC16string6String4trim(_s, undefined);
          if ((_bind$2.end - _bind$2.start | 0) === 0) {
            return new _M0DTPB6ResultGOssE2Ok(undefined);
          } else {
            return new _M0DTPB6ResultGOssE2Ok(_s);
          }
        }
        default: {
          const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          const _p = "field `";
          _string_builder.val = `${_string_builder.val}${_p}`;
          _M0MPB13StringBuilder13write__objectGsE(_string_builder, key);
          const _p$2 = "` must be a string or null";
          _string_builder.val = `${_string_builder.val}${_p$2}`;
          return new _M0DTPB6ResultGOssE3Err(_string_builder.val);
        }
      }
    }
  }
  return new _M0DTPB6ResultGOssE2Ok(undefined);
}
function _M0FP37whr77219evaltrace7js__api22get__opt__max__samples(obj) {
  _L: {
    const _bind = _M0MPB3Map3getGsRPC14json4JsonE(obj, "max_samples");
    if (_bind === undefined) {
      break _L;
    } else {
      const _Some = _bind;
      const _x = _Some;
      switch (_x.$tag) {
        case 0: {
          break _L;
        }
        case 3: {
          const _Number = _x;
          const _n = _Number._0;
          return _n !== _n || (_n > _M0FPB18double__max__value || _n < _M0FPB18double__min__value || _M0MPC16double6Double5floor(_n) !== _n) ? _M0FP37whr77219evaltrace7js__api22get__opt__max__samplesN6constrS5231 : _n < 0 || _n > 1000 ? _M0FP37whr77219evaltrace7js__api22get__opt__max__samplesN6constrS5232 : new _M0DTPB6ResultGisE2Ok(_M0MPC16double6Double7to__int(_n));
        }
        default: {
          return _M0FP37whr77219evaltrace7js__api22get__opt__max__samplesN6constrS5233;
        }
      }
    }
  }
  return _M0FP37whr77219evaltrace7js__api22get__opt__max__samplesN6constrS5230;
}
function _M0FP37whr77219evaltrace7js__api18evaltrace__version() {
  return "0.2.0";
}
function _M0FP37whr77219evaltrace7js__api32evaltrace__sample__coding__jsonl() {
  return _M0FP27whr77219evaltrace23sample__ablation__jsonl();
}
function _M0FP37whr77219evaltrace7js__api20evaltrace__run__json(request_json) {
  let parsed;
  let _try_err;
  _L: {
    _L$2: {
      const _bind = _M0FPC14json13parse_2einner(new _M0TPC16string10StringView(request_json, 0, request_json.length), 128, false, false);
      let _tmp;
      if (_bind.$tag === 1) {
        const _ok = _bind;
        _tmp = _ok._0;
      } else {
        const _err = _bind;
        _try_err = _err._0;
        break _L$2;
      }
      parsed = new _M0DTPB6ResultGRPC14json4JsonsE2Ok(_tmp);
      break _L;
    }
    parsed = new _M0DTPB6ResultGRPC14json4JsonsE3Err(_M0IP016_24default__implPB4Show10to__stringGRPC14json10ParseErrorE(_try_err));
  }
  let root;
  if (parsed.$tag === 1) {
    const _Ok = parsed;
    const _x = _Ok._0;
    if (_x.$tag === 6) {
      const _Object = _x;
      root = _Object._0;
    } else {
      return _M0FP37whr77219evaltrace7js__api17make__error__json("request", "request root must be a JSON object");
    }
  } else {
    const _Err = parsed;
    const _msg = _Err._0;
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "invalid request JSON: ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, _msg);
    return _M0FP37whr77219evaltrace7js__api17make__error__json("request", _string_builder.val);
  }
  const _it = _M0MPB3Map5iter2GsRPC14json4JsonE(root);
  while (true) {
    const _bind = _M0MPB5Iter24nextGsRPC14json4JsonE(_it);
    if (_bind === undefined) {
      break;
    } else {
      const _Some = _bind;
      const _x = _Some;
      const _k = _x._0;
      if (!_M0FP37whr77219evaltrace7js__api23is__known__request__key(_k)) {
        const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p = "unknown request field `";
        _string_builder.val = `${_string_builder.val}${_p}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, _k);
        const _p$2 = "`";
        _string_builder.val = `${_string_builder.val}${_p$2}`;
        return _M0FP37whr77219evaltrace7js__api17make__error__json("request", _string_builder.val);
      }
      continue;
    }
  }
  let jsonl;
  _L$2: {
    _L$3: {
      const _bind = _M0MPB3Map3getGsRPC14json4JsonE(root, "jsonl");
      if (_bind === undefined) {
        break _L$3;
      } else {
        const _Some = _bind;
        const _x = _Some;
        if (_x.$tag === 4) {
          const _String = _x;
          jsonl = _String._0;
        } else {
          break _L$3;
        }
      }
      break _L$2;
    }
    return _M0FP37whr77219evaltrace7js__api17make__error__json("request", "missing required string field `jsonl`");
  }
  const _bind = _M0FP37whr77219evaltrace7js__api21get__opt__raw__string(root, "rules_json");
  let rules_raw;
  if (_bind.$tag === 1) {
    const _Ok = _bind;
    rules_raw = _Ok._0;
  } else {
    const _Err = _bind;
    const _msg = _Err._0;
    return _M0FP37whr77219evaltrace7js__api17make__error__json("request", _msg);
  }
  const _bind$2 = _M0FP37whr77219evaltrace7js__api21get__opt__raw__string(root, "policy_json");
  let policy_raw;
  if (_bind$2.$tag === 1) {
    const _Ok = _bind$2;
    policy_raw = _Ok._0;
  } else {
    const _Err = _bind$2;
    const _msg = _Err._0;
    return _M0FP37whr77219evaltrace7js__api17make__error__json("request", _msg);
  }
  const _bind$3 = _M0FP37whr77219evaltrace7js__api25get__opt__trimmed__string(root, "baseline_arm");
  let baseline_arm;
  if (_bind$3.$tag === 1) {
    const _Ok = _bind$3;
    baseline_arm = _Ok._0;
  } else {
    const _Err = _bind$3;
    const _msg = _Err._0;
    return _M0FP37whr77219evaltrace7js__api17make__error__json("request", _msg);
  }
  const _bind$4 = _M0FP37whr77219evaltrace7js__api25get__opt__trimmed__string(root, "candidate_arm");
  let candidate_arm;
  if (_bind$4.$tag === 1) {
    const _Ok = _bind$4;
    candidate_arm = _Ok._0;
  } else {
    const _Err = _bind$4;
    const _msg = _Err._0;
    return _M0FP37whr77219evaltrace7js__api17make__error__json("request", _msg);
  }
  if (baseline_arm === undefined) {
  } else {
    const _Some = baseline_arm;
    const _b = _Some;
    if (candidate_arm === undefined) {
    } else {
      const _Some$2 = candidate_arm;
      const _c = _Some$2;
      if (_b === _c) {
        return _M0FP37whr77219evaltrace7js__api17make__error__json("request", "baseline_arm and candidate_arm must be different arms");
      }
    }
  }
  const _bind$5 = _M0FP37whr77219evaltrace7js__api22get__opt__max__samples(root);
  let max_samples;
  if (_bind$5.$tag === 1) {
    const _Ok = _bind$5;
    max_samples = _Ok._0;
  } else {
    const _Err = _bind$5;
    const _msg = _Err._0;
    return _M0FP37whr77219evaltrace7js__api17make__error__json("request", _msg);
  }
  const _bind$6 = _M0FP37whr77219evaltrace7js__api25get__opt__trimmed__string(root, "title");
  let title;
  if (_bind$6.$tag === 1) {
    const _Ok = _bind$6;
    const _x = _Ok._0;
    if (_x === undefined) {
      title = "EvalTrace Audit Report";
    } else {
      const _Some = _x;
      title = _Some;
    }
  } else {
    const _Err = _bind$6;
    const _msg = _Err._0;
    return _M0FP37whr77219evaltrace7js__api17make__error__json("request", _msg);
  }
  const _bind$7 = _M0FP37whr77219evaltrace7js__api25get__opt__trimmed__string(root, "suite_name");
  let suite_name;
  if (_bind$7.$tag === 1) {
    const _Ok = _bind$7;
    const _x = _Ok._0;
    if (_x === undefined) {
      suite_name = "evaltrace";
    } else {
      const _Some = _x;
      suite_name = _Some;
    }
  } else {
    const _Err = _bind$7;
    const _msg = _Err._0;
    return _M0FP37whr77219evaltrace7js__api17make__error__json("request", _msg);
  }
  const _bind$8 = _M0FP37whr77219evaltrace7js__api25get__opt__trimmed__string(root, "format");
  let raw_fmt;
  if (_bind$8.$tag === 1) {
    const _Ok = _bind$8;
    const _x = _Ok._0;
    if (_x === undefined) {
      raw_fmt = "html";
    } else {
      const _Some = _x;
      raw_fmt = _Some;
    }
  } else {
    const _Err = _bind$8;
    const _msg = _Err._0;
    return _M0FP37whr77219evaltrace7js__api17make__error__json("request", _msg);
  }
  const _bind$9 = _M0FP37whr77219evaltrace7js__api17normalize__format(raw_fmt);
  let fmt;
  if (_bind$9 === undefined) {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "unsupported format `";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, raw_fmt);
    const _p$2 = "` (expected html, md, json, text, csv, comparison_csv, samples_csv, junit, or none)";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    return _M0FP37whr77219evaltrace7js__api17make__error__json("request", _string_builder.val);
  } else {
    const _Some = _bind$9;
    fmt = _Some;
  }
  let rules;
  if (rules_raw === undefined) {
    rules = _M0MP27whr77219evaltrace7RuleSet7default();
  } else {
    const _Some = rules_raw;
    const _text = _Some;
    const _bind$10 = _M0FP27whr77219evaltrace20parse__ruleset__json(_text);
    if (_bind$10.$tag === 1) {
      const _Ok = _bind$10;
      rules = _Ok._0;
    } else {
      const _Err = _bind$10;
      const _msg = _Err._0;
      return _M0FP37whr77219evaltrace7js__api17make__error__json("rules", _msg);
    }
  }
  let policy;
  if (policy_raw === undefined) {
    policy = undefined;
  } else {
    const _Some = policy_raw;
    const _text = _Some;
    const _bind$10 = _M0FP27whr77219evaltrace25parse__gate__policy__json(_text);
    if (_bind$10.$tag === 1) {
      const _Ok = _bind$10;
      const _pol = _Ok._0;
      policy = _pol;
    } else {
      const _Err = _bind$10;
      const _msg = _Err._0;
      return _M0FP37whr77219evaltrace7js__api17make__error__json("policy", _msg);
    }
  }
  const report = _M0FP27whr77219evaltrace22analyze__jsonl_2einner(jsonl, rules, baseline_arm, candidate_arm, max_samples);
  let verdict;
  if (policy === undefined) {
    verdict = undefined;
  } else {
    const _Some = policy;
    const _pol = _Some;
    verdict = _M0FP27whr77219evaltrace14evaluate__gate(report, _pol);
  }
  let rendered;
  if (fmt === "html") {
    rendered = _M0FP27whr77219evaltrace20render__html_2einner(report, verdict, title);
  } else {
    if (fmt === "md") {
      rendered = _M0FP27whr77219evaltrace24render__markdown_2einner(report, verdict);
    } else {
      if (fmt === "json") {
        rendered = _M0FP27whr77219evaltrace20render__json_2einner(report, verdict);
      } else {
        if (fmt === "text") {
          rendered = _M0FP27whr77219evaltrace20render__text_2einner(report, verdict);
        } else {
          if (fmt === "csv") {
            rendered = _M0FP27whr77219evaltrace19render__csv_2einner(report, verdict);
          } else {
            if (fmt === "comparison_csv") {
              const _bind$10 = report.comparison;
              if (_bind$10 === undefined) {
                rendered = "";
              } else {
                const _Some = _bind$10;
                const _cmp = _Some;
                rendered = _M0FP27whr77219evaltrace23render__comparison__csv(_cmp);
              }
            } else {
              rendered = fmt === "samples_csv" ? _M0FP27whr77219evaltrace20render__samples__csv(report) : fmt === "junit" ? _M0FP27whr77219evaltrace26render__junit__xml_2einner(report, verdict, suite_name) : "";
            }
          }
        }
      }
    }
  }
  const arm_names = new _M0TPB5ArrayGRPC14json4JsonE([], 0);
  const _bind$10 = report.arms;
  const _bind$11 = _bind$10.len;
  const _bind$12 = _bind$10.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$11) {
      const a = _bind$12[_];
      const _p = a.arm;
      _M0MPC15array5Array4pushGRP27whr77219evaltrace9TaskDeltaE(arm_names, new _M0DTPC14json4Json6String(_p));
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$13 = [];
  const cat_map = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$13, 0, 0), undefined);
  const _bind$14 = report.overall_categories;
  const _bind$15 = _bind$14.len;
  const _bind$16 = _bind$14.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$15) {
      const item = _bind$16[_];
      const _tmp$3 = _M0MP27whr77219evaltrace15FailureCategory4code(item.category);
      const _p = item.count + 0;
      const _p$2 = undefined;
      _M0MPB3Map3setGsRPC14json4JsonE(cat_map, _tmp$3, new _M0DTPC14json4Json6Number(_p, _p$2));
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$17 = [];
  const summary = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$17, 0, 0), undefined);
  const _p = report.total_lines + 0;
  const _p$2 = undefined;
  _M0MPB3Map3setGsRPC14json4JsonE(summary, "total_lines", new _M0DTPC14json4Json6Number(_p, _p$2));
  const _p$3 = report.total_records + 0;
  const _p$4 = undefined;
  _M0MPB3Map3setGsRPC14json4JsonE(summary, "total_records", new _M0DTPC14json4Json6Number(_p$3, _p$4));
  const _p$5 = report.parse_error_count + 0;
  const _p$6 = undefined;
  _M0MPB3Map3setGsRPC14json4JsonE(summary, "parse_error_count", new _M0DTPC14json4Json6Number(_p$5, _p$6));
  const _p$7 = report.overall_cases + 0;
  const _p$8 = undefined;
  _M0MPB3Map3setGsRPC14json4JsonE(summary, "overall_cases", new _M0DTPC14json4Json6Number(_p$7, _p$8));
  const _p$9 = report.overall_passed + 0;
  const _p$10 = undefined;
  _M0MPB3Map3setGsRPC14json4JsonE(summary, "overall_passed", new _M0DTPC14json4Json6Number(_p$9, _p$10));
  const _p$11 = report.overall_failed + 0;
  const _p$12 = undefined;
  _M0MPB3Map3setGsRPC14json4JsonE(summary, "overall_failed", new _M0DTPC14json4Json6Number(_p$11, _p$12));
  const _p$13 = _M0FP27whr77219evaltrace9round__to(report.overall_pass_rate, 4);
  const _p$14 = undefined;
  _M0MPB3Map3setGsRPC14json4JsonE(summary, "overall_pass_rate", new _M0DTPC14json4Json6Number(_p$13, _p$14));
  _M0MPB3Map3setGsRPC14json4JsonE(summary, "overall_categories", new _M0DTPC14json4Json6Object(cat_map));
  if (verdict === undefined) {
    _M0MPB3Map3setGsRPC14json4JsonE(summary, "gate_evaluated", _M0DTPC14json4Json5False__);
    _M0MPB3Map3setGsRPC14json4JsonE(summary, "gate_passed", _M0DTPC14json4Json4Null__);
    const _p$15 = undefined;
    _M0MPB3Map3setGsRPC14json4JsonE(summary, "gate_checked_rules", new _M0DTPC14json4Json6Number(0, _p$15));
    const _p$16 = undefined;
    _M0MPB3Map3setGsRPC14json4JsonE(summary, "gate_violations", new _M0DTPC14json4Json6Number(0, _p$16));
    _M0MPB3Map3setGsRPC14json4JsonE(summary, "evaluated_arm", _M0DTPC14json4Json4Null__);
  } else {
    const _Some = verdict;
    const _v = _Some;
    _M0MPB3Map3setGsRPC14json4JsonE(summary, "gate_evaluated", _M0DTPC14json4Json4True__);
    const _p$15 = _v.passed;
    _M0MPB3Map3setGsRPC14json4JsonE(summary, "gate_passed", _p$15 ? _M0DTPC14json4Json4True__ : _M0DTPC14json4Json5False__);
    const _p$16 = _v.checked_rules + 0;
    const _p$17 = undefined;
    _M0MPB3Map3setGsRPC14json4JsonE(summary, "gate_checked_rules", new _M0DTPC14json4Json6Number(_p$16, _p$17));
    const _p$18 = _v.violations.len + 0;
    const _p$19 = undefined;
    _M0MPB3Map3setGsRPC14json4JsonE(summary, "gate_violations", new _M0DTPC14json4Json6Number(_p$18, _p$19));
    const _bind$18 = _v.evaluated_arm;
    let _tmp$3;
    if (_bind$18 === undefined) {
      _tmp$3 = _M0DTPC14json4Json4Null__;
    } else {
      const _Some$2 = _bind$18;
      const _a = _Some$2;
      _tmp$3 = new _M0DTPC14json4Json6String(_a);
    }
    _M0MPB3Map3setGsRPC14json4JsonE(summary, "evaluated_arm", _tmp$3);
  }
  const _bind$18 = report.comparison;
  let comp_pair;
  if (_bind$18 === undefined) {
    comp_pair = _M0DTPC14json4Json4Null__;
  } else {
    const _Some = _bind$18;
    const _cmp = _Some;
    const _bind$19 = [];
    const cm = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$19, 0, 0), undefined);
    const _p$15 = _cmp.baseline_arm;
    _M0MPB3Map3setGsRPC14json4JsonE(cm, "baseline_arm", new _M0DTPC14json4Json6String(_p$15));
    const _p$16 = _cmp.candidate_arm;
    _M0MPB3Map3setGsRPC14json4JsonE(cm, "candidate_arm", new _M0DTPC14json4Json6String(_p$16));
    const _p$17 = _cmp.shared_tasks + 0;
    const _p$18 = undefined;
    _M0MPB3Map3setGsRPC14json4JsonE(cm, "shared_tasks", new _M0DTPC14json4Json6Number(_p$17, _p$18));
    const _p$19 = _cmp.net_case_delta + 0;
    const _p$20 = undefined;
    _M0MPB3Map3setGsRPC14json4JsonE(cm, "net_case_delta", new _M0DTPC14json4Json6Number(_p$19, _p$20));
    const _p$21 = _M0FP27whr77219evaltrace9round__to(_cmp.mcnemar_chi2_cc, 4);
    const _p$22 = undefined;
    _M0MPB3Map3setGsRPC14json4JsonE(cm, "mcnemar_chi2_cc", new _M0DTPC14json4Json6Number(_p$21, _p$22));
    comp_pair = new _M0DTPC14json4Json6Object(cm);
  }
  const _bind$19 = [];
  const out = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$19, 0, 0), undefined);
  _M0MPB3Map3setGsRPC14json4JsonE(out, "ok", _M0DTPC14json4Json4True__);
  const _p$15 = "0.2.0";
  _M0MPB3Map3setGsRPC14json4JsonE(out, "version", new _M0DTPC14json4Json6String(_p$15));
  _M0MPB3Map3setGsRPC14json4JsonE(out, "format", new _M0DTPC14json4Json6String(fmt));
  _M0MPB3Map3setGsRPC14json4JsonE(out, "arms", new _M0DTPC14json4Json5Array(arm_names));
  const _bind$20 = report.comparison;
  const _p$16 = !(_bind$20 === undefined);
  _M0MPB3Map3setGsRPC14json4JsonE(out, "has_comparison", _p$16 ? _M0DTPC14json4Json4True__ : _M0DTPC14json4Json5False__);
  _M0MPB3Map3setGsRPC14json4JsonE(out, "comparison_pair", comp_pair);
  _M0MPB3Map3setGsRPC14json4JsonE(out, "summary", new _M0DTPC14json4Json6Object(summary));
  _M0MPB3Map3setGsRPC14json4JsonE(out, "rendered", new _M0DTPC14json4Json6String(rendered));
  return _M0MPC14json4Json17stringify_2einner(new _M0DTPC14json4Json6Object(out), false, 0, undefined);
}
export { _M0FP37whr77219evaltrace7js__api18evaltrace__version as evaltrace_version, _M0FP37whr77219evaltrace7js__api32evaltrace__sample__coding__jsonl as evaltrace_sample_coding_jsonl, _M0FP37whr77219evaltrace7js__api20evaltrace__run__json as evaltrace_run_json }
