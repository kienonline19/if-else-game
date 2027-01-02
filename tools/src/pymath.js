// ===================== The functions of math, right to the last digit =====================
// JavaScript's own functions are off by one in the last digit every now and then, Python's hardly ever: Math.hypot(2, 3)
// ends in 9896 and math.hypot(2, 3) in 989. So each result is worked out here with twice the digits and rounded only once.
// A number with twice the digits is hi + lo: a function that ends in DD returns hi and leaves lo in LO (and in EX a power
// of two, or a quarter of a circle). test_math.py works them out with whole numbers and compares.
let LO = 0, EX = 0;
// a * b - p, exactly, where p = a * b
function mulErr(a, b, p) {
  let t = 134217729 * a;
  const ah = t - (t - a), al = a - ah;
  t = 134217729 * b;
  const bh = t - (t - b), bl = b - bh;
  return ((ah * bh - p) + ah * bl + al * bh) + al * bl;
}
// the same for any finite numbers, rounded once where floats are sparse (below 2.2e-308)
function mulRest(a, b, p) {
  if (!Number.isFinite(p)) return NaN;
  const big = Math.max(Math.abs(a), Math.abs(b));
  if (big < 2 ** 995 && (Math.abs(p) > 2 ** -900 || p === 0 && (a === 0 || b === 0))) return mulErr(a, b, p);
  return mulAdd(bitsOf(a), bitsOf(b), bitsOf(-p));
}
// a float as a whole number times a power of two
function bitsOf(v) {
  let e = 0;
  while (!Number.isInteger(v)) { v *= 2 ** 60; e -= 60; }
  return [BigInt(v), e];
}
// a * b + c, each one a whole number times a power of two; too large a result is infinite
function mulAdd([a, ea], [b, eb], [c, ec]) {
  const e = Math.min(ea + eb, ec), sum = (a * b << BigInt(ea + eb - e)) + (c << BigInt(ec - e));
  const size = bitLen(sum);
  if (size + e < -1000) return intTrueDiv(sum, 1n << BigInt(-e));
  const cut = BigInt(Math.max(0, size - 64)), top = sum >> cut; // 64 bits are enough, the last one says that there is more
  return timesPow2(Number(top << cut === sum ? top : top | 1n), Number(cut) + e);
}
function addDD(h, l) { const s = h + l, v = s - h; LO = (h - (s - v)) + (l - v); return s; }
function divDD(ah, al, bh, bl) { const q = ah / bh, p = q * bh; return addDD(q, (((ah - p) - mulErr(q, bh, p)) + al - q * bl) / bh); }
function sqrtDD(h, l) { h = addDD(h, l); l = LO; if (h === 0) return 0; const q = Math.sqrt(h), p = q * q; return addDD(q, (((h - p) - mulErr(q, q, p)) + l) / (2 * q)); }
// v * 2^k
function timesPow2(v, k) {
  while (k > 1000) { v *= 2 ** 1000; k -= 1000; }
  while (k < -1000) { v *= 2 ** -900; k += 900; }
  return v * 2 ** k;
}
// (h + l) * 2^k for an h below 2, rounded once: the smallest floats have fewer digits
function scaleDD(h, l, k) {
  if (k > -1022 || (k === -1022 && h >= 1)) return timesPow2(h + l, k);
  const c = 2 ** (-1022 - k), s = addDD(c, h); // the last digit of c + h is the one that the result ends with
  return timesPow2(s + (LO + l) - c, k);
}

// ----- tables, worked out once with whole numbers that have 200 bits after the point -----
const fixDD = v => { const h = Number(v); LO = Number(v - BigInt(h)) * 2 ** -200; return h * 2 ** -200; };
let TWOS = null, CIRCLE = null, PI_LONG = null, PI_ROOT = null; // 2^(j/128); sin and cos of j/64; pi with 1300 bits, its root with 640
function tableOf(list) { const t = new Float64Array(2 * list.length); list.forEach((v, i) => { t[2 * i] = fixDD(v); t[2 * i + 1] = LO; }); return t; }
function makeTwos() {
  let root = 2n << 200n;
  for (let i = 0; i < 7; i++) root = isqrt(root << 200n);
  const list = [1n << 200n];
  while (list.length < 128) list.push(list[list.length - 1] * root >> 200n);
  TWOS = tableOf(list);
}
function makeCircle() {
  const list = [];
  for (let j = 0n; j < 52n; j++) for (const first of [1n, 0n]) { // the sine, then the cosine
    const t = (j << 200n) / 64n;
    let term = first ? t : 1n << 200n, sum = term;
    for (let n = first + 1n; term; n += 2n) { term = -(term * t >> 200n) * t / (n * (n + 1n)) >> 200n; if (term === -1n) term = 0n; sum += term; }
    list.push(sum);
  }
  CIRCLE = tableOf(list);
}
function piLong() {
  const one = 1n << 1320n, atan = n => { let t = one / n, s = t; for (let k = 3n; t; k += 2n) { t = -t / (n * n); s += t / k; } return s; };
  return PI_LONG || (PI_LONG = (16n * atan(5n) - 4n * atan(239n)) >> 20n);
}
// x = m * 2^e with a whole number m
function wholeOf(x) {
  let e = 0;
  if (Math.abs(x) >= 2 ** 53) while (Math.abs(x) >= 2 ** 53) { x /= 2; e++; } else while (!Number.isInteger(x)) { const k = Math.abs(x) < 2 ** -50 ? 50 : 1; x *= 2 ** k; e -= k; }
  return [BigInt(x), e];
}

// ----- e to the power x + lo: (hi + LO) * 2^EX -----
function expDD(x, lo) {
  if (TWOS === null) makeTwos();
  const k = Math.round(x * 184.6649652337873), r = x - k * 0.0054152123475432745, rl = lo - k * 5.812982117197185e-13; // x = k * ln(2) / 128 + r
  const s = r + rl, v = s - r, e = (r - (s - v)) + (rl - v), j = (k & 127) * 2, th = TWOS[j], tl = TWOS[j + 1];
  const q = s * s, z = q / 2, p = th * s, w = th * z, h = th + p, g = h + w; // e^s = 1 + s + z + ...
  const c = q * s * (1 / 6 + s * (1 / 24 + s * (1 / 120 + s / 720))) + mulErr(s, s, q) / 2 + e + e * s;
  EX = (k - (k & 127)) / 128;
  LO = (p - (h - th)) + (w - (g - h)) + (mulErr(th, s, p) + mulErr(th, z, w) + tl + tl * (s + z) + th * c);
  return g;
}
function expOf(x) {
  if (!(x > -746 && x < 710)) return x > 0 ? Infinity : x < 0 ? 0 : NaN;
  const h = expDD(x, 0);
  return scaleDD(h, LO, EX);
}
function expm1Of(x) {
  if (!(x > -50 && x < 700)) return x < 0 ? -1 : expOf(x);
  if (Math.abs(x) < 0.001) { if (x === 0) return x; const p = x * x, s = addDD(x, p / 2); return s + (LO + mulErr(x, x, p) / 2 + p * x * (1 / 6 + x * (1 / 24 + x / 120))); }
  let h = expDD(x, 0), l = LO;
  const m = 2 ** EX;
  h *= m; l *= m;
  const s = addDD(h, -1);
  return s + (LO + l);
}

// ----- logarithms: what is missing in JavaScript's comes from x * e^-log(x), which is nearly 1 -----
function logDD(x) {
  if (x < 2.3e-308) { const h = logDD(x * 2 ** 60), l = LO, p = 60 * 0.6931471805599453, s = addDD(h, -p); LO += l - mulErr(60, 0.6931471805599453, p) - 60 * 2.3190468138462996e-17; return s; }
  const f = x - 1;
  if (f > -0.001 && f < 0.001) { // the series of log(1 + f)
    const p = f * f, h = f - p / 2;
    LO = ((f - h) - p / 2) + (f * p * (1 / 3 - f * (1 / 4 - f * (1 / 5 - f * (1 / 6 - f / 7)))) - mulErr(f, f, p) / 2);
    return h;
  }
  const y = Math.log(x), h = expDD(-y, 0), l = LO, z = timesPow2(x, EX), p = z * h;
  LO = (p - 1) + (mulErr(z, h, p) + z * l);
  return y;
}
const logOf = x => (x === Infinity ? x : logDD(x) + LO);
function logTimes(x, hi, lo) { // log(x) * (hi + lo)
  if (x === Infinity) return x;
  const h = logDD(x), l = LO, p = h * hi;
  return p + (mulErr(h, hi, p) + h * lo + l * hi);
}
const log2Of = x => logTimes(x, 1.4426950408889634, 2.0355273740931033e-17);
const log10Of = x => logTimes(x, 0.4342944819032518, 1.098319650216765e-17);
function log1pOf(x) {
  if (x === Infinity || Math.abs(x) < 1e-17) return x;
  const s = addDD(1, x), l = LO, h = logDD(s);
  return h + (LO + l / s);
}
function logSum(h, l) { const s = addDD(h, l), r = LO, y = logDD(s); LO += r / s; return y; } // log(h + l)

// ----- sines and cosines -----
// x without whole quarters of a circle, as hi + LO; EX: how many quarters
function quarterDD(x) {
  const ax = Math.abs(x);
  if (ax < 0.7853981633974483) { EX = 0; LO = 0; return x; }
  if (ax < 1e6) {
    const k = Math.round(x * 0.6366197723675814), a = x - k * 1.5707963267341256, w = k * 6.077100506303966e-11; // pi/2 in parts of 33 bits
    const b = a - w, v = b - a, e = (a - (b - v)) - (w + v), y = k * 2.0222662487111665e-21, c = b - y, u = c - b;
    EX = k & 3;
    return addDD(c, ((b - (c - u)) - (y + u)) + (e - k * 8.4784276603689e-32));
  }
  const [m, e] = wholeOf(ax), half = piLong() >> 1n, all = m << BigInt(1300 + e), q = (2n * all + half) / (2n * half), r = (all - q * half) >> 1100n;
  EX = Number(x < 0 ? -q & 3n : q & 3n);
  return fixDD(x < 0 ? -r : r);
}
function sinDD0(h, l) { // for |h| < 0.79
  const a = Math.abs(h);
  if (a < 0.0078) { // h - h^3 / 6 + ...
    const z = h * h, c = h * z, t = c * -0.16666666666666666;
    return sumDD(h, t, l + c * z * (1 / 120 - z / 5040) + mulErr(c, -0.16666666666666666, t) - c * 9.25185853854297e-18 - (mulErr(h, z, c) + h * mulErr(h, h, z)) / 6);
  }
  const r = circleDD(a, h < 0 ? -l : l, 0);
  if (h < 0) { LO = -LO; return -r; }
  return r;
}
const cosDD0 = (h, l) => circleDD(Math.abs(h), h < 0 ? -l : l, 1);
const sumDD = (h, t, l) => { const s = addDD(h, t); return addDD(s, LO + l); };
// The sine (or, with co = 1, the cosine) of a + l, from the table's entry next to it: sin(u + s) = S + C * s - S * s^2 / 2 - C * s^3 / 6 ...
function circleDD(a, l, co) {
  if (CIRCLE === null) makeCircle();
  const j = Math.round(a * 64), i = 4 * j + 2 * co, k = 4 * j + 2 - 2 * co, s = a - j / 64, A = CIRCLE[i], B = co ? -CIRCLE[k] : CIRCLE[k], al = CIRCLE[i + 1], bl = co ? -CIRCLE[k + 1] : CIRCLE[k + 1];
  const q = s * s, z = -q / 2, p = B * s, w = A * z, h = A + p, g = h + w;
  const c = A * (q * q * (1 / 24 - q / 720) - mulErr(s, s, q) / 2 - s * l) + B * (l - s * q * (1 / 6 - q * (1 / 120 - q / 5040)));
  const e = (p - (h - A)) + (w - (g - h)) + (mulErr(B, s, p) + mulErr(A, z, w) + al + bl * s + c);
  return addDD(g, e);
}
function turnDD(x, k) { // the sine of x + k quarters of a circle
  const h = quarterDD(x), q = (EX + k) & 3, r = q & 1 ? cosDD0(h, LO) : sinDD0(h, LO);
  if (q < 2) return r;
  LO = -LO;
  return -r;
}
const sinOf = x => (x === 0 || !Number.isFinite(x) ? (x === 0 ? x : NaN) : turnDD(x, 0) + LO);
const cosOf = x => (Number.isFinite(x) ? turnDD(x, 1) + LO : NaN);
function tanOf(x) {
  if (x === 0 || !Number.isFinite(x)) return x === 0 ? x : NaN;
  const s = turnDD(x, 0), sl = LO, c = turnDD(x, 1), cl = LO;
  return divDD(s, sl, c, cl) + LO;
}
// The inverse functions: JavaScript's angle t, and what its sine or cosine still lacks.
function asinOf(x) {
  const t = Math.asin(x);
  if (!(Math.abs(t) > 1e-8)) return t;
  const s = turnDD(t, 0);
  return t + ((x - s) - LO) / Math.cos(t);
}
function acosOf(x) {
  const t = Math.acos(x);
  if (!(t > 0)) return t;
  const c = turnDD(t, 1);
  return t + ((c - x) + LO) / Math.sin(t);
}
function atan2Of(y, x) {
  const t = Math.atan2(y, x);
  if (x === 0 || y === 0 || !Number.isFinite(x) || !Number.isFinite(y) || Math.abs(t) < 1e-290) return t;
  const k = -Math.floor(Math.log2(Math.max(Math.abs(x), Math.abs(y))));
  x = timesPow2(x, k); y = timesPow2(y, k);
  const s = turnDD(t, 0), sl = LO, c = turnDD(t, 1), cl = LO, p = y * c, q = x * s;
  return t + ((p - q) + ((mulErr(y, c, p) - mulErr(x, s, q)) + (y * cl - x * sl))) / (x * c + y * s);
}

const atanOf = x => (Math.abs(x) < 1e-8 || !Number.isFinite(x) ? Math.atan(x) : atan2Of(x, 1));

// ----- sinh, cosh, tanh and their inverses, from e^x and the logarithm -----
function halfExp(x, sign) { // (e^x + sign * e^-x) / 2 for x > 0, as hi + LO (times 2^EX)
  const a = expDD(x, 0), h = addDD(a, LO), l = LO, e = EX;
  if (x > 40) { EX = e - 1; return h; }
  const q = divDD(1, 0, h, l), m = sign * 2 ** (-2 * e), r = LO * m, s = addDD(h, q * m);
  EX = e - 1;
  return addDD(s, LO + (l + r));
}
function sinhOf(x) {
  const a = Math.abs(x), z = x * x;
  if (a < 0.001 || !(a < 711)) return a < 0.001 ? x + x * z * (1 / 6 + z / 120) : x < 0 ? -Infinity : x > 0 ? Infinity : x;
  const h = halfExp(a, -1);
  return timesPow2(x < 0 ? -(h + LO) : h + LO, EX);
}
function coshOf(x) {
  if (!(Math.abs(x) < 711)) return Number.isNaN(x) ? x : Infinity;
  const h = halfExp(Math.abs(x), 1);
  return timesPow2(h + LO, EX);
}
function tanhOf(x) {
  const a = Math.abs(x), z = x * x;
  if (!(a < 22) || x === 0) return a >= 22 ? Math.sign(x) : x;
  if (a < 0.001) return x - x * z * (1 / 3 - z * 2 / 15);
  const s = halfExp(a, -1), sl = LO, c = halfExp(a, 1), r = divDD(s, sl, c, LO) + LO;
  return x < 0 ? -r : r;
}
function asinhOf(x) {
  const a = Math.abs(x);
  if (a < 1e-8 || !Number.isFinite(x)) return x;
  let r;
  if (a > 1e10) { const h = logDD(a), l = LO, s = addDD(h, 0.6931471805599453); r = s + (LO + l + 2.3190468138462996e-17); } else {
    const p = a * a, e = mulErr(a, a, p), t = addDD(p, 1), q = sqrtDD(t, LO + e), l = LO, s = addDD(a, q);
    r = logSum(s, LO + l) + LO;
  }
  return x < 0 ? -r : r;
}
function acoshOf(x) {
  if (!(x > 1)) return x === 1 ? 0 : NaN;
  if (x > 1e10) { if (x === Infinity) return x; const h = logDD(x), l = LO, s = addDD(h, 0.6931471805599453); return s + (LO + l + 2.3190468138462996e-17); }
  const p = x * x, e = mulErr(x, x, p), t = addDD(p, -1), q = sqrtDD(t, LO + e), l = LO, s = addDD(x, q);
  return logSum(s, LO + l) + LO;
}
function atanhOf(x) {
  const a = Math.abs(x);
  if (a < 1e-8 || !(a < 1)) return a < 1e-8 ? x : a === 1 ? x * Infinity : NaN;
  const n = addDD(1, a), nl = LO, d = addDD(1, -a), q = divDD(n, nl, d, LO), r = (logSum(q, LO) + LO) / 2;
  return x < 0 ? -r : r;
}

// ----- roots, lengths and powers -----
function cbrtOf(x) {
  const t = Math.cbrt(x);
  if (x === 0 || !Number.isFinite(x)) return t;
  if (Math.abs(x) < 1e-280 || Math.abs(x) > 1e280) return Math.abs(x) < 1 ? cbrtOf(x * 2 ** 900) * 2 ** -300 : cbrtOf(x * 2 ** -900) * 2 ** 300;
  const p = t * t, e = mulErr(t, t, p), q = p * t;
  return t + ((x - q) - (mulErr(p, t, q) + e * t)) / (3 * p);
}
function hypotOf(list) { // the length of a vector
  let most = 0, nan = false;
  for (const x of list) { const a = Math.abs(x); if (a > most) most = a; else if (a !== a) nan = true; }
  if (most === Infinity) return most;
  if (nan || most === 0 || list.length < 2) return nan ? NaN : most;
  const k = most > 1e140 || most < 1e-140 ? -Math.floor(Math.log2(most)) : 0;
  let h = 0, l = 0;
  for (let x of list) { if (k) x = timesPow2(x, k); const p = x * x; h = addDD(h, p); l += LO + mulErr(x, x, p); }
  h = sqrtDD(h, l);
  return k ? timesPow2(h + LO, -k) : h + LO;
}
function powOf(x, y) {
  if (x === 1 || y === 0 || (x === -1 && Math.abs(y) === Infinity)) return 1;
  if (y === 2) return x * x;
  if (y === 0.5 && x > 0) return Math.sqrt(x);
  const r = Math.pow(x, y), n = Math.abs(y);
  if (n > 1024 || n < 1 || !Number.isInteger(y) || !(Math.abs(r) > 1e-280 && Math.abs(r) < 1e280)) return r;
  let h = 1, l = 0, b = x, bl = 0; // a whole exponent: multiply
  for (let k = n; ; b = addDD(b, bl), bl = LO) {
    if (k & 1) { const p = h * b; l = mulErr(h, b, p) + (h * bl + l * b); h = addDD(p, l); l = LO; }
    k >>= 1;
    if (!k) break;
    const p = b * b;
    bl = mulErr(b, b, p) + 2 * b * bl; b = p;
  }
  if (y < 0) { h = divDD(1, 0, h, l); l = LO; }
  return Number.isFinite(h + l) ? h + l : r;
}

// ----- gamma (CPython's way: Lanczos' sum) and erf -----
const LANCZOS = [23531376880.41075968857200767445163675473076, 42919803642.64909876895789904700198885093263, 35711959237.35566804944018545154716670596104, 17921034426.03720969991975575445893111267140, 6039542586.352028005064291644307297921069938, 1439720407.311721673663223072794912393971549, 248874557.8620541565114603864132294232163, 31426415.58540019438061423162831820536287, 2876370.628935372441225409051620849613599, 186056.2653952234950402949897160456992822, 8071.672002365816210638002902272250613822, 210.8242777515793458725097339207133627117, 2.506628274631000270164908177133837338626];
const LANCZOS_BELOW = [0, 39916800, 120543840, 150917976, 105258076, 45995730, 13339535, 2637558, 357423, 32670, 1925, 66, 1];
const LANCZOS_G = 6.024680040776729583740234375;
function lanczos(x) {
  let a = 0, b = 0;
  if (x < 5) for (let i = 12; i >= 0; i--) { a = a * x + LANCZOS[i]; b = b * x + LANCZOS_BELOW[i]; } else for (let i = 0; i < 13; i++) { a = a / x + LANCZOS[i]; b = b / x + LANCZOS_BELOW[i]; }
  return a / b;
}
function sinPi(x) { // sin(pi * x)
  const y = Math.abs(x) % 2, n = Math.round(2 * y), r = n === 0 ? sinOf(Math.PI * y) : n === 1 ? cosOf(Math.PI * (y - 0.5)) : n === 2 ? sinOf(Math.PI * (1 - y)) : n === 3 ? -cosOf(Math.PI * (y - 1.5)) : sinOf(Math.PI * (y - 2));
  return x < 0 ? -r : r;
}
function gammaOf(x) { // not for 0 and negative whole numbers; Infinity: too big
  if (!Number.isFinite(x)) return x;
  if (Number.isInteger(x) && x <= 23) { let r = 1; for (let i = 2; i < x; i++) r *= i; return r; }
  const a = Math.abs(x), y = a + (LANCZOS_G - 0.5);
  if (a < 1e-20) return 1 / x;
  if (a > 200) return x > 0 ? Infinity : 0 / sinPi(x);
  const z = (a > LANCZOS_G - 0.5 ? (y - a) - (LANCZOS_G - 0.5) : (y - (LANCZOS_G - 0.5)) - a) * LANCZOS_G / y, half = a < 140 ? 0 : powOf(y, a / 2 - 0.25);
  let r = x < 0 ? -Math.PI / sinPi(a) / a * expOf(y) / lanczos(a) : lanczos(a) / expOf(y);
  r += x < 0 ? -z * r : z * r;
  if (x < 0) return half ? r / half / half : r / powOf(y, a - 0.5);
  return half ? r * half * half : r * powOf(y, a - 0.5);
}
function lgammaOf(x) { // the logarithm of |gamma(x)|
  if (!Number.isFinite(x)) return Number.isNaN(x) ? x : Infinity;
  if (x === 1 || x === 2) return 0;
  const a = Math.abs(x);
  if (a < 1e-20) return -logOf(a);
  const r = logOf(lanczos(a)) - LANCZOS_G + (a - 0.5) * (logOf(a + LANCZOS_G - 0.5) - 1);
  return x < 0 ? 1.1447298858494002 - logOf(Math.abs(sinPi(a))) - logOf(a) - r : r;
}
function erfLong(x) { // erf(x) with 320 bits after the point, for |x| < 7
  const [m, e] = wholeOf(x), v = m << BigInt(320 + e), w = v * v >> 320n;
  let t = v, s = v;
  for (let n = 1n; t > 0n || t < -1n; n++) { t = -t * w / n >> 320n; s += t / (2n * n + 1n); }
  return 2n * s * (1n << 640n) / (PI_ROOT || (PI_ROOT = isqrt(piLong() >> 20n)));
}
function erfOf(x) {
  if (Math.abs(x) >= 6) return Math.sign(x);
  if (!(Math.abs(x) > 1e-20)) { // x * 2 / sqrt(pi)
    if (!x) return x;
    const k = Math.floor(Math.log2(Math.abs(x))) + 1, y = timesPow2(Math.abs(x), -k), p = y * 1.1283791670955126;
    return Math.sign(x) * scaleDD(p, mulErr(y, 1.1283791670955126, p) + y * 1.533545961316588e-17, k);
  }
  return Number(erfLong(x)) * 2 ** -320;
}
function erfcOf(x) {
  if (!(x > -7)) return Number.isNaN(x) ? x : 2;
  if (x < 6) return Math.abs(x) < 1e-20 ? 1 : Number((1n << 320n) - erfLong(x)) * 2 ** -320;
  if (x > 27.3) return 0;
  let f = x, l = 0; // a continued fraction: x + 1/2 / (x + 1 / (x + 3/2 / (x + ...)))
  for (let n = 60; n >= 1; n--) { const q = divDD(n / 2, 0, f, l), r = LO; f = addDD(x, q); l = LO + r; }
  const p = x * x, h = expDD(-p, -mulErr(x, x, p)), hl = LO, e = EX, q = divDD(h, hl, f, l), ql = LO, r = q * 0.5641895835477563; // 1 / sqrt(pi)
  return scaleDD(r * 64, (mulErr(q, 0.5641895835477563, r) + q * 7.66772980658294e-18 + ql * 0.5641895835477563) * 64, e - 6);
}
