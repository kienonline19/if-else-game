
// ===================== Native modules, part 2 =====================
const C_MODULE = { operator: '_operator.', heapq: '_heapq.', bisect: '_bisect.', itertools: '', _functools: '' }; // as errors call them (itertools.count is a type)
const defn = (ns, name, fn) => { ns[name] = SB(name, fn); const m = ns.__name__; if (m) ns[name].of = C_MODULE[m] !== undefined ? C_MODULE[m] : m + '.'; };
// The functions of a module that take so many arguments: sized(ns, '1 neg pos,2 is_ concat').
function sized(ns, text) {
  const sizes = callSizes(text);
  for (const k in sizes) {
    const b = ns[k], fn = b.fn, [lo, hi] = sizes[k], check = a => { if (a.length < lo || a.length > hi) nargs(b.of + k, a, lo, hi); };
    b.fn = fn.length < 2 ? a => { check(a); return fn(a); } : (a, kw) => { check(a); return fn(a, kw); };
  }
}
const lt2 = (a, b) => ((typeof a === 'bigint' && typeof b === 'bigint') || (typeof a === 'number' && typeof b === 'number') ? a < b : lessOp('<', a, b));
const optKey = v => (v === undefined || v === null ? null : v);
const kwOnly = (fname, kw, names) => {
  const out = {};
  if (kw) for (const k in kw) { if (!names.includes(k)) throw wrongKw(fname, k, names); out[k] = kw[k]; }
  return out;
};
const asList = (v, fname) => { if (!Array.isArray(v)) throw err('TypeError', `${fname}() argument 1 must be list, not ${typeName(v)}`); return v; };

// ----- random: CPython's Mersenne Twister, so a seeded program prints the same numbers -----
function icbrt(n) { let x = 1n << BigInt(Math.ceil(bitLen(n) / 3) + 1); for (;;) { const y = (2n * x + n / (x * x)) / 3n; if (y >= x) return x; x = y; } }
let SHA_K = null, SHA_H = null;
function sha512(bytes) {
  const M = (1n << 64n) - 1n;
  if (!SHA_K) {
    const primes = [];
    for (let n = 2; primes.length < 80; n++) if (primes.every(p => n % p)) primes.push(n);
    SHA_K = primes.map(p => icbrt(BigInt(p) << 192n) & M);
    SHA_H = primes.slice(0, 8).map(p => isqrt(BigInt(p) << 128n) & M);
  }
  const rotr = (x, n) => ((x >> BigInt(n)) | (x << BigInt(64 - n))) & M;
  const msg = bytes.slice(), bits = BigInt(bytes.length) * 8n;
  msg.push(0x80);
  while (msg.length % 128 !== 112) msg.push(0);
  for (let i = 15; i >= 0; i--) msg.push(Number((bits >> BigInt(i * 8)) & 0xffn));
  const H = SHA_H.slice(), W = new Array(80);
  for (let off = 0; off < msg.length; off += 128) {
    for (let t = 0; t < 16; t++) { let w = 0n; for (let b = 0; b < 8; b++) w = (w << 8n) | BigInt(msg[off + t * 8 + b]); W[t] = w; }
    for (let t = 16; t < 80; t++) {
      const s0 = rotr(W[t - 15], 1) ^ rotr(W[t - 15], 8) ^ (W[t - 15] >> 7n);
      const s1 = rotr(W[t - 2], 19) ^ rotr(W[t - 2], 61) ^ (W[t - 2] >> 6n);
      W[t] = (W[t - 16] + s0 + W[t - 7] + s1) & M;
    }
    let [a, b, c, d, e, f, g, h] = H;
    for (let t = 0; t < 80; t++) {
      const t1 = (h + (rotr(e, 14) ^ rotr(e, 18) ^ rotr(e, 41)) + ((e & f) ^ (~e & M & g)) + SHA_K[t] + W[t]) & M;
      const t2 = ((rotr(a, 28) ^ rotr(a, 34) ^ rotr(a, 39)) + ((a & b) ^ (a & c) ^ (b & c))) & M;
      h = g; g = f; f = e; e = (d + t1) & M; d = c; c = b; b = a; a = (t1 + t2) & M;
    }
    [a, b, c, d, e, f, g, h].forEach((v, i) => { H[i] = (H[i] + v) & M; });
  }
  const out = [];
  for (const v of H) for (let i = 7; i >= 0; i--) out.push(Number((v >> BigInt(i * 8)) & 0xffn));
  return out;
}
function mtSeedArray(mt, key) {
  mt[0] = 19650218;
  for (let i = 1; i < 624; i++) mt[i] = (Math.imul(1812433253, mt[i - 1] ^ (mt[i - 1] >>> 30)) + i) >>> 0;
  let i = 1, j = 0;
  for (let k = Math.max(624, key.length); k; k--) {
    mt[i] = ((mt[i] ^ Math.imul(mt[i - 1] ^ (mt[i - 1] >>> 30), 1664525)) + key[j] + j) >>> 0;
    i++; j++;
    if (i >= 624) { mt[0] = mt[623]; i = 1; }
    if (j >= key.length) j = 0;
  }
  for (let k = 623; k; k--) {
    mt[i] = ((mt[i] ^ Math.imul(mt[i - 1] ^ (mt[i - 1] >>> 30), 1566083941)) - i) >>> 0;
    i++;
    if (i >= 624) { mt[0] = mt[623]; i = 1; }
  }
  mt[0] = 0x80000000;
}
function mtNext(st) {
  const mt = st.mt;
  if (st.i >= 624) {
    let kk = 0, y;
    for (; kk < 227; kk++) { y = (mt[kk] & 0x80000000) | (mt[kk + 1] & 0x7fffffff); mt[kk] = mt[kk + 397] ^ (y >>> 1) ^ (y & 1 ? 0x9908b0df : 0); }
    for (; kk < 623; kk++) { y = (mt[kk] & 0x80000000) | (mt[kk + 1] & 0x7fffffff); mt[kk] = mt[kk - 227] ^ (y >>> 1) ^ (y & 1 ? 0x9908b0df : 0); }
    y = (mt[623] & 0x80000000) | (mt[0] & 0x7fffffff);
    mt[623] = mt[396] ^ (y >>> 1) ^ (y & 1 ? 0x9908b0df : 0);
    st.i = 0;
  }
  let y = mt[st.i++];
  y ^= y >>> 11; y ^= (y << 7) & 0x9d2c5680; y ^= (y << 15) & 0xefc60000; y ^= y >>> 18;
  return y >>> 0;
}
const mtRandom = st => ((mtNext(st) >>> 5) * 67108864 + (mtNext(st) >>> 6)) / 9007199254740992;
// k random bits as numbers of 32 bits, the lowest first.
function mtWords(st, k) {
  if (k > 4e7) throw err('MemoryError', 'that would be way too long!');
  const out = [];
  for (; k > 0; k -= 32) out.push(k < 32 ? mtNext(st) >>> (32 - k) : mtNext(st));
  return out;
}
const bitCount = v => { const k = sizeArg(v, 'Python int too large for C uint64_t'); if (k < 0) throw err('ValueError', 'Cannot convert negative int'); return k; };
function mtBits(st, k) {
  if (k === 0) return 0n;
  if (k <= 32) return BigInt(mtNext(st) >>> (32 - k));
  if (k > 512) return BigInt('0x' + mtWords(st, k).reverse().map(w => w.toString(16).padStart(8, '0')).join(''));
  let r = 0n, shift = 0n;
  for (let left = k; left > 0; left -= 32, shift += 32n) {
    let w = mtNext(st);
    if (left < 32) w >>>= 32 - left;
    r |= BigInt(w) << shift;
  }
  return r;
}
function mtBelow(st, n) { // 0 <= r < n, for n > 0 (a BigInt)
  const k = bitLen(n);
  let r = mtBits(st, k);
  while (r >= n) r = mtBits(st, k);
  return r;
}
function mtSeed(st, a) {
  let n;
  a = plain(a);
  if (a === null || a === undefined) n = BigInt(Math.floor(Math.random() * 2 ** 52)) * 4096n + BigInt(Date.now() % 4096);
  else if (isIntLike(a)) n = absBig(toBig(a));
  else if (typeof a === 'number' || a instanceof PyComplex) n = BigInt.asUintN(64, pyHash(a));
  else if (typeof a === 'string' || a instanceof PyBytes) {
    const b = typeof a === 'string' ? encodeStr(a, 'utf-8', 'surrogatepass') : a.a.slice();
    n = 0n;
    for (const x of b.concat(sha512(b))) n = (n << 8n) | BigInt(x);
  } else throw err('TypeError', 'The only supported seed types are:\nNone, int, float, str, bytes, and bytearray.');
  const key = [];
  do { key.push(Number(n & 0xffffffffn)); n >>= 32n; } while (n > 0n);
  mtSeedArray(st.mt, key);
  st.i = 624;
  st.gauss = null;
}
const newMT = () => ({ mt: new Uint32Array(624), i: 625, gauss: null });
function randrange(st, a) {
  const [start, stop, step] = a;
  const ix = (v, what) => { const b = toIndex(v); if (b === null) throw err('TypeError', `'${typeName(v)}' object cannot be interpreted as an integer`); return b; };
  const istart = ix(start);
  if (stop === undefined || stop === null) {
    if (step !== undefined && step !== 1n) throw err('TypeError', 'Missing a non-None stop argument');
    if (istart > 0n) return mtBelow(st, istart);
    throw err('ValueError', 'empty range for randrange()');
  }
  const istop = ix(stop), width = istop - istart, istep = step === undefined ? 1n : ix(step);
  if (istep === 1n) {
    if (width > 0n) return istart + mtBelow(st, width);
    throw err('ValueError', `empty range in randrange(${pyRepr(start)}, ${pyRepr(stop)})`);
  }
  let n;
  if (istep > 0n) n = floorDiv(width + istep - 1n, istep);
  else if (istep < 0n) n = floorDiv(width + istep + 1n, istep);
  else throw err('ValueError', 'zero step for randrange()');
  if (n <= 0n) throw err('ValueError', `empty range in randrange(${pyRepr(start)}, ${pyRepr(stop)}, ${pyRepr(step)})`);
  return istart + istep * mtBelow(st, n);
}
function bisectRight(arr, x, lo, hi) { while (lo < hi) { const mid = (lo + hi) >> 1; if (lt2(x, arr[mid])) hi = mid; else lo = mid + 1; } return lo; }
const RandomCls = nativeClass('Random', 'random', {
  __init__: named('Random.__init__(self, x=)', a => { a[0].st = newMT(); mtSeed(a[0].st, a[1] === undefined ? null : a[1]); return null; }),
  seed: named('Random.seed(self, a=, version=)', a => { mtSeed(a[0].st, a[1] === undefined ? null : a[1]); return null; }),
  random: a => { if (a.length > 1) nargs('Random.random', a.slice(1), 0, 0); return mtRandom(a[0].st); },
  getrandbits: a => { nargs('Random.getrandbits', a.slice(1), 1, 1); return mtBits(a[0].st, bitCount(a[1])); },
  randbytes: named('Random.randbytes(self, n)', a => { const n = bitCount(a[1]), w = mtWords(a[0].st, n * 8), out = []; for (let i = 0; i < n; i++) out.push((w[i >> 2] >>> (8 * (i & 3))) & 255); return new PyBytes(out, false); }),
  randrange: named('Random.randrange(self, start, stop=, step=)', a => randrange(a[0].st, a.slice(1))),
  randint: named('Random.randint(self, a, b)', a => {
    const [x, y] = a.slice(1).map(v => { const b = toIndex(v); if (b === null) throw err('TypeError', `'${typeName(v)}' object cannot be interpreted as an integer`); return b; });
    if (y < x) throw err('ValueError', `empty range in randint(${x}, ${y})`);
    return x + mtBelow(a[0].st, y - x + 1n);
  }),
  choice: named('Random.choice(self, seq)', a => {
    const seq = a[1];
    if (seq instanceof PySet || seq instanceof PyDict) { if (!seq.m.size) throw err('IndexError', 'Cannot choose from an empty sequence'); }
    const n = lenOf(seq);
    if (n === 0n) throw err('IndexError', 'Cannot choose from an empty sequence');
    return getItem(seq, mtBelow(a[0].st, n));
  }),
  shuffle: named('Random.shuffle(self, x)', a => {
    const x = a[1], st = a[0].st;
    if (Array.isArray(x) && !x.cls) {
      for (let i = x.length - 1; i > 0; i--) { const j = Number(mtBelow(st, BigInt(i + 1))); const t = x[i]; x[i] = x[j]; x[j] = t; }
      return null;
    }
    for (let i = Number(lenOf(x)) - 1; i > 0; i--) {
      const j = mtBelow(st, BigInt(i + 1)), bi = BigInt(i), t = getItem(x, bi);
      setItem(x, bi, getItem(x, j)); setItem(x, j, t);
    }
    return null;
  }),
  sample: named('Random.sample(self, population, k, *, counts=)', (a, o) => {
    const st = a[0].st;
    const [, pop, k0] = a, { counts } = o;
    if (pop instanceof PySet || pop instanceof PyDict || !(Array.isArray(pop) || pop instanceof PyTuple || typeof pop === 'string' || pop instanceof PyRange || pop instanceof PyBytes || userish(pop))) {
      throw err('TypeError', 'Population must be a sequence.  For dicts or sets, use sorted(d).');
    }
    const n = Number(lenOf(pop)), k = idxArg(k0);
    if (counts !== null) {
      const cum = [];
      let tot = 0n;
      for (const c of toArray(counts)) { tot = binop('+', tot, c); cum.push(tot); }
      if (cum.length !== n) throw err('ValueError', 'The number of counts does not match the population');
      const total = cum.length ? cum.pop() : 0n;
      if (!isIntLike(total)) throw err('TypeError', 'Counts must be integers');
      if (total < 0n) throw err('ValueError', 'Counts must be non-negative');
      const sel = callMethod(a[0], 'sample', [new PyRange(0n, toBig(total), 1n), BigInt(k)], null);
      return sel.map(s => getItem(pop, BigInt(bisectRight(cum, s, 0, cum.length))));
    }
    if (!(k >= 0 && k <= n)) throw err('ValueError', 'Sample larger than population or is negative');
    const result = new Array(k);
    let setsize = 21;
    if (k > 5) setsize += 4 ** Math.ceil(Math.log(k * 3) / Math.log(4));
    if (n <= setsize) {
      const pool = toArray(pop);
      for (let i = 0; i < k; i++) {
        const j = Number(mtBelow(st, BigInt(n - i)));
        result[i] = pool[j];
        pool[j] = pool[n - i - 1];
      }
    } else {
      const selected = new Set();
      for (let i = 0; i < k; i++) {
        let j = Number(mtBelow(st, BigInt(n)));
        while (selected.has(j)) j = Number(mtBelow(st, BigInt(n)));
        selected.add(j);
        result[i] = getItem(pop, BigInt(j));
      }
    }
    return result;
  }),
  choices: named('Random.choices(self, population, weights=, *, cum_weights=, k=)', (a, o) => {
    const st = a[0].st;
    const [, pop, weights] = a, k = o.k === null ? 1 : idxArg(o.k);
    let cum = o.cum_weights;
    const n = Number(lenOf(pop));
    if (cum === null) {
      if (weights === undefined || weights === null) {
        const out = [];
        for (let i = 0; i < k; i++) out.push(getItem(pop, BigInt(Math.floor(mtRandom(st) * n))));
        return out;
      }
      cum = [];
      let t = null;
      for (const w of toArray(weights)) { t = t === null ? w : binop('+', t, w); cum.push(t); }
    } else if (weights !== undefined && weights !== null) throw err('TypeError', 'Cannot specify both weights and cumulative weights');
    cum = toArray(cum);
    if (cum.length !== n) throw err('ValueError', 'The number of weights does not match the population');
    const total = fnum(cum[cum.length - 1]) + 0;
    if (total <= 0) throw err('ValueError', 'Total of weights must be greater than zero');
    if (!Number.isFinite(total)) throw err('ValueError', 'Total of weights must be finite');
    const out = [];
    for (let i = 0; i < k; i++) out.push(getItem(pop, BigInt(bisectRight(cum, mtRandom(st) * total, 0, n - 1))));
    return out;
  }),
  uniform: named('Random.uniform(self, a, b)', a => { const x = fnum(a[1]), y = fnum(a[2]); return x + (y - x) * mtRandom(a[0].st); }),
  triangular: named('Random.triangular(self, low=, high=, mode=)', a => {
    const [, lo0, hi0, mode] = a;
    let low = lo0 === undefined ? 0 : fnum(lo0), high = hi0 === undefined ? 1 : fnum(hi0);
    let u = mtRandom(a[0].st), c;
    if (high === low) return low;
    c = mode === undefined || mode === null ? 0.5 : (fnum(mode) - low) / (high - low);
    if (u > c) { u = 1 - u; c = 1 - c; const t = low; low = high; high = t; }
    return low + (high - low) * Math.sqrt(u * c);
  }),
  gauss: named('Random.gauss(self, mu=, sigma=)', a => {
    const [, mu, sigma] = a;
    const st = a[0].st;
    let z = st.gauss;
    st.gauss = null;
    if (z === null) {
      const x2pi = mtRandom(st) * 2 * Math.PI, g2rad = Math.sqrt(-2 * logOf(1 - mtRandom(st)));
      z = cosOf(x2pi) * g2rad;
      st.gauss = sinOf(x2pi) * g2rad;
    }
    return (mu === undefined ? 0 : fnum(mu)) + z * (sigma === undefined ? 1 : fnum(sigma));
  }),
  normalvariate: named('Random.normalvariate(self, mu=, sigma=)', a => {
    const [, mu, sigma] = a;
    const st = a[0].st, NV = 4 * expOf(-0.5) / Math.sqrt(2);
    let z;
    for (;;) {
      const u1 = mtRandom(st), u2 = 1 - mtRandom(st);
      z = NV * (u1 - 0.5) / u2;
      if (z * z / 4 <= -logOf(u2)) break;
    }
    return (mu === undefined ? 0 : fnum(mu)) + z * (sigma === undefined ? 1 : fnum(sigma));
  }),
  lognormvariate: named('Random.lognormvariate(self, mu, sigma)', a => expOf(callMethod(a[0], 'normalvariate', a.slice(1).filter(x => x !== undefined), null))),
  expovariate: named('Random.expovariate(self, lambd=)', a => -logOf(1 - mtRandom(a[0].st)) / (a[1] === undefined ? 1 : fnum(a[1]))),
  paretovariate: named('Random.paretovariate(self, alpha)', a => powOf(1 - mtRandom(a[0].st), -1 / fnum(a[1]))),
  weibullvariate: named('Random.weibullvariate(self, alpha, beta)', a => fnum(a[1]) * powOf(-logOf(1 - mtRandom(a[0].st)), 1 / fnum(a[2]))),
  getstate: named('Random.getstate(self)', a => new PyTuple([3n, new PyTuple([...a[0].st.mt].map(BigInt).concat([BigInt(a[0].st.i)])), a[0].st.gauss])),
  setstate: named('Random.setstate(self, state)', a => {
    const s = toArray(a[1]), inner = toArray(s[1]), st = a[0].st;
    for (let i = 0; i < 624; i++) st.mt[i] = Number(toBig(inner[i]));
    st.i = Number(toBig(inner[624]));
    st.gauss = s[2];
    return null;
  }),
});
nativeModule('random', ns => {
  const inst = new PyInstance(RandomCls);
  inst.st = newMT();
  mtSeed(inst.st, null);
  ns.Random = RandomCls;
  for (const k of Object.keys(RandomCls.d)) if (!k.startsWith('_')) ns[k] = new PyMethod(inst, RandomCls.d[k]);
  ns.SystemRandom = RandomCls;
});

// ----- heapq: the same sift steps as CPython, so heaps hold their items in the same order -----
function siftDown(h, start, pos, less) {
  const item = h[pos];
  while (pos > start) {
    const pp = (pos - 1) >> 1, parent = h[pp];
    if (less(item, parent)) { h[pos] = parent; pos = pp; continue; }
    break;
  }
  h[pos] = item;
}
function siftUp(h, pos, less) {
  const end = h.length, start = pos, item = h[pos];
  let child = 2 * pos + 1;
  while (child < end) {
    const right = child + 1;
    if (right < end && !less(h[child], h[right])) child = right;
    h[pos] = h[child]; pos = child; child = 2 * pos + 1;
  }
  h[pos] = item;
  siftDown(h, start, pos, less);
}
const gt2 = (a, b) => lt2(b, a);
nativeModule('heapq', ns => {
  for (const [sfx, less] of [['', lt2], ['_max', gt2]]) {
    defn(ns, 'heappush' + sfx, a => { nargs('_heapq.heappush' + sfx, a, 2, 2); const h = asList(a[0], 'heappush' + sfx); h.push(a[1]); siftDown(h, 0, h.length - 1, less); return null; });
    defn(ns, 'heappop' + sfx, a => {
      nargs('_heapq.heappop' + sfx, a, 1, 1);
      const h = asList(a[0], 'heappop' + sfx);
      if (!h.length) throw err('IndexError', 'index out of range');
      const last = h.pop();
      if (!h.length) return last;
      const r = h[0]; h[0] = last; siftUp(h, 0, less);
      return r;
    });
    defn(ns, 'heapreplace' + sfx, a => {
      nargs('_heapq.heapreplace' + sfx, a, 2, 2);
      const h = asList(a[0], 'heapreplace' + sfx);
      if (!h.length) throw err('IndexError', 'index out of range');
      const r = h[0]; h[0] = a[1]; siftUp(h, 0, less);
      return r;
    });
    defn(ns, 'heappushpop' + sfx, a => {
      nargs('_heapq.heappushpop' + sfx, a, 2, 2);
      const h = asList(a[0], 'heappushpop' + sfx);
      if (h.length && less(h[0], a[1])) { const r = h[0]; h[0] = a[1]; siftUp(h, 0, less); return r; }
      return a[1];
    });
    defn(ns, 'heapify' + sfx, a => { nargs('_heapq.heapify' + sfx, a, 1, 1); const h = asList(a[0], 'heapify' + sfx); for (let i = (h.length >> 1) - 1; i >= 0; i--) { tick(); siftUp(h, i, less); } return null; });
  }
  for (const k of ['heappop_max', 'heapreplace_max', 'heapify_max', 'heappush_max', 'heappushpop_max']) ns['_' + k] = ns[k];
  const nbest = (name, rev) => named(name + '(n, iterable, key=)', a => {
    const n = idxArg(a[0]), items = toArray(a[1]);
    if (n <= 0) return [];
    sortList(items, optKey(a[2]), rev);
    return items.slice(0, n);
  });
  defn(ns, 'nsmallest', nbest('nsmallest', false));
  defn(ns, 'nlargest', nbest('nlargest', true));
  defn(ns, 'merge', (a, kw) => {
    const o = kwOnly('merge', kw, ['key', 'reverse']), key = optKey(o.key), rev = o.reverse !== undefined && truthy(o.reverse);
    const heads = a.map(() => DONE), keys = [];
    let its = null;
    const pull = i => { heads[i] = its[i](); if (heads[i] !== DONE) keys[i] = key === null ? heads[i] : callValue(key, [heads[i]], null); };
    return new PyIter(() => {
      if (its === null) { its = a.map(getIter); for (let i = 0; i < its.length; i++) pull(i); }
      let best = -1;
      for (let i = 0; i < its.length; i++) {
        if (heads[i] === DONE) continue;
        if (best < 0 || (rev ? lt2(keys[best], keys[i]) : lt2(keys[i], keys[best]))) best = i;
      }
      if (best < 0) return DONE;
      const v = heads[best];
      pull(best);
      return v;
    }, 'generator');
  });
});

// ----- bisect -----
nativeModule('bisect', ns => {
  const span = (fname, a, kw) => {
    const [arr, x, lo0, hi, key] = getArgs(fname, a, kw || EMPTY_KW, ['a', 'x', 'lo', 'hi', 'key'], 2, 0, 4), lo = lo0 === undefined ? 0 : idxArg(lo0);
    if (lo < 0) throw err('ValueError', 'lo must be non-negative');
    const to = hi === undefined || hi === null ? Number(lenOf(arr)) : idxArg(hi), d = plain(arr);
    if (d instanceof PyDict) throw err('TypeError', `${typeName(arr)} is not a sequence`);
    if (!(typeof d === 'string' || Array.isArray(d) || d instanceof PyTuple || d instanceof PyRange || d instanceof PyBytes) && !hasAttr(arr, '__getitem__')) throw err('TypeError', `'${typeName(arr)}' object does not support indexing`);
    return [arr, x, lo, to, optKey(key)];
  };
  const search = (arr, x, lo, hi, key, right) => {
    const fast = Array.isArray(arr) && !arr.cls;
    while (lo < hi) {
      const mid = Math.floor((lo + hi) / 2);
      if (fast && mid >= arr.length) throw err('IndexError', 'list index out of range');
      let v = fast ? arr[mid] : getItem(arr, BigInt(mid));
      if (key !== null) v = callValue(key, [v], null);
      if (right ? lt2(x, v) : lt2(v, x)) { if (right) hi = mid; else lo = mid + 1; } else if (right) lo = mid + 1; else hi = mid;
    }
    return lo;
  };
  for (const [name, right] of [['bisect_left', false], ['bisect_right', true]]) {
    defn(ns, name, (a, kw) => { const [arr, x, lo, hi, key] = span(name, a, kw); return BigInt(search(arr, x, lo, hi, key, right)); });
  }
  for (const [name, right] of [['insort_left', false], ['insort_right', true]]) {
    defn(ns, name, (a, kw) => {
      const [arr, x, lo, hi, key] = span(name, a, kw);
      const i = search(arr, key === null ? x : callValue(key, [x], null), lo, hi, key, right);
      if (Array.isArray(arr) && !arr.cls) arr.splice(i, 0, x); else callMethod(arr, 'insert', [BigInt(i), x], null);
      return null;
    });
  }
  ns.bisect = ns.bisect_right; ns.insort = ns.insort_right;
});

// ----- itertools -----
nativeModule('itertools', ns => {
  const it = (name, next, rep) => { const o = new PyIter(next, 'itertools.' + name); if (rep) o.rep = rep; return o; };
  defn(ns, 'count', (a, kw) => {
    const [st, sp] = getArgs('count', a, kw || EMPTY_KW, ['start', 'step']);
    let c = st === undefined ? 0n : st;
    const step = sp === undefined ? 1n : sp;
    if (!isNumber(c) && !(c instanceof PyComplex) && !userish(c)) throw err('TypeError', 'a number is required');
    const o = it('count', () => { const r = c; c = typeof c === 'bigint' && typeof step === 'bigint' ? c + step : binop('+', c, step); return r; });
    o.rep = () => `count(${pyRepr(c)}${sp === undefined || step === 1n ? '' : ', ' + pyRepr(step)})`;
    return o;
  });
  defn(ns, 'cycle', a => {
    nargs('cycle', a, 1, 1, true);
    const next = getIter(a[0]), saved = [];
    let i = -1;
    return it('cycle', () => {
      if (i < 0) { const x = next(); if (x !== DONE) { saved.push(x); return x; } if (!saved.length) return DONE; i = 0; }
      if (!saved.length) return DONE;
      const x = saved[i]; i = (i + 1) % saved.length; return x;
    });
  });
  defn(ns, 'repeat', (a, kw) => {
    const [obj, times] = getArgs('repeat', a, kw || EMPTY_KW, ['object', 'times'], 1);
    let n = times === undefined ? -1 : Math.max(0, idxArg(times));
    const o = it('repeat', () => { if (n === 0) return DONE; if (n > 0) n--; return obj; });
    o.rep = () => `repeat(${pyRepr(obj)}${times === undefined ? '' : ', ' + n})`;
    return o;
  });
  defn(ns, 'accumulate', (a, kw) => {
    const [src, f, initial] = getArgs('accumulate', a, kw || EMPTY_KW, ['iterable', 'func', 'initial'], 1, 0, 2), func = optKey(f), next = getIter(src);
    let total = initial === undefined ? null : initial, first = true;
    return it('accumulate', () => {
      if (first) {
        first = false;
        if (total === null) { total = next(); return total; }
        return total;
      }
      if (total === DONE) return DONE;
      const x = next();
      if (x === DONE) return DONE;
      total = func === null ? binop('+', total, x) : callValue(func, [total, x], null);
      return total;
    });
  });
  defn(ns, 'batched', (a, kw) => {
    const [src, n0, strict] = getArgs('batched', a, kw || EMPTY_KW, ['iterable', 'n', 'strict'], 2, 0, 2);
    const n = idxArg(n0), next = getIter(src);
    if (n < 1) throw err('ValueError', 'n must be at least one');
    return it('batched', () => {
      const b = [];
      while (b.length < n) { const x = next(); if (x === DONE) break; b.push(x); }
      if (!b.length) return DONE;
      if (strict !== undefined && truthy(strict) && b.length !== n) throw err('ValueError', 'batched(): incomplete batch');
      return new PyTuple(b);
    });
  });
  const chainOf = srcs => {
    const outer = getIter(srcs);
    let cur = null;
    return it('chain', () => {
      for (;;) {
        if (cur === null) { const s = outer(); if (s === DONE) return DONE; cur = getIter(s); }
        const x = cur();
        if (x !== DONE) return x;
        cur = null;
      }
    });
  };
  defn(ns, 'chain', a => chainOf(a));
  ns.chain.d = new NS();
  ns.chain.d.from_iterable = SB('from_iterable', a => { nargs('from_iterable', a, 1, 1); return chainOf(a[0]); });
  defn(ns, 'compress', (args, kw) => {
    const a = getArgs('compress', args, kw || EMPTY_KW, ['data', 'selectors'], 2);
    const d = getIter(a[0]), s = getIter(a[1]);
    return it('compress', () => { for (;;) { const x = d(), c = s(); if (x === DONE || c === DONE) return DONE; if (truthy(c)) return x; } });
  });
  defn(ns, 'dropwhile', a => {
    nargs('dropwhile', a, 2, 2);
    const next = getIter(a[1]);
    let dropping = true;
    return it('dropwhile', () => {
      for (;;) { const x = next(); if (x === DONE) return DONE; if (dropping && truthy(callValue(a[0], [x], null))) continue; dropping = false; return x; }
    });
  });
  defn(ns, 'takewhile', a => {
    nargs('takewhile', a, 2, 2);
    const next = getIter(a[1]);
    let done = false;
    return it('takewhile', () => { if (done) return DONE; const x = next(); if (x === DONE) return DONE; if (truthy(callValue(a[0], [x], null))) return x; done = true; return DONE; });
  });
  defn(ns, 'filterfalse', a => {
    nargs('filterfalse', a, 2, 2);
    const next = getIter(a[1]);
    return it('filterfalse', () => { for (;;) { const x = next(); if (x === DONE) return DONE; if (!truthy(a[0] === null ? x : callValue(a[0], [x], null))) return x; } });
  });
  defn(ns, 'groupby', (a, kw) => {
    const [src, k] = getArgs('groupby', a, kw || EMPTY_KW, ['iterable', 'key'], 1);
    const key = optKey(k), next = getIter(src), NONE = {};
    let tgt = NONE, curKey = NONE, curVal = NONE, gid = 0, ended = false;
    const keyOfV = v => (key === null ? v : callValue(key, [v], null));
    const advance = () => { const v = next(); if (v === DONE) { ended = true; return false; } curVal = v; curKey = keyOfV(v); return true; };
    const same = (x, y) => x !== NONE && y !== NONE && pyEq(x, y);
    return it('groupby', () => {
      gid++;
      if (ended) return DONE;
      while (curKey === NONE || same(curKey, tgt)) { if (!advance()) return DONE; }
      tgt = curKey;
      const myId = gid, myKey = tgt;
      let first = true;
      const grp = it('_grouper', () => {
        if (myId !== gid || ended) return DONE;
        if (first) { first = false; if (!same(curKey, myKey)) return DONE; return curVal; }
        if (!advance()) return DONE;
        if (!same(curKey, myKey)) return DONE;
        return curVal;
      });
      return new PyTuple([tgt, grp]);
    });
  });
  defn(ns, 'islice', a => {
    nargs('islice', a, 2, 4);
    const chk = (v, what) => {
      if (v === null) return null;
      const b = toIndex(v);
      if (b === null || b < 0n || b > 9223372036854775807n) throw err('ValueError', what);
      return Number(b);
    };
    let start = 0, stop, step = 1;
    if (a.length === 2) stop = chk(a[1], 'Stop argument for islice() must be None or an integer: 0 <= x <= sys.maxsize.');
    else {
      start = chk(a[1], 'Indices for islice() must be None or an integer: 0 <= x <= sys.maxsize.') || 0;
      stop = chk(a[2], 'Stop argument for islice() must be None or an integer: 0 <= x <= sys.maxsize.');
      if (a.length > 3 && a[3] !== null) { const s = toIndex(a[3]); if (s === null || s < 1n) throw err('ValueError', 'Step for islice() must be a positive integer or None.'); step = Number(s); }
    }
    const next = getIter(a[0]);
    let i = 0, nexti = start;
    return it('islice', () => {
      if (stop !== null && nexti >= stop) {
        while (i < stop) { if (next() === DONE) break; i++; }
        return DONE;
      }
      for (;;) {
        const x = next();
        if (x === DONE) { nexti = Infinity; return DONE; }
        const cur = i++;
        if (cur === nexti) { nexti += step; return x; }
      }
    });
  });
  defn(ns, 'pairwise', a => {
    nargs('pairwise', a, 1, 1, true);
    const next = getIter(a[0]);
    let prev = DONE, started = false;
    return it('pairwise', () => {
      if (!started) { started = true; prev = next(); }
      if (prev === DONE) return DONE;
      const x = next();
      if (x === DONE) { prev = DONE; return DONE; }
      const r = new PyTuple([prev, x]); prev = x; return r;
    });
  });
  defn(ns, 'starmap', a => {
    nargs('starmap', a, 2, 2);
    const next = getIter(a[1]);
    return it('starmap', () => { const x = next(); return x === DONE ? DONE : callValue(a[0], toArray(x), null); });
  });
  defn(ns, 'tee', a => {
    nargs('tee', a, 1, 2);
    const n = a.length > 1 ? idxArg(a[1]) : 2;
    if (n < 0) throw err('ValueError', 'n must be >= 0');
    const next = getIter(a[0]), buf = [], pos = new Array(n).fill(0);
    let base = 0;
    const out = [];
    for (let k = 0; k < n; k++) {
      out.push(it('_tee', () => {
        const idx = pos[k] - base;
        if (idx >= buf.length) { const x = next(); if (x === DONE) return DONE; buf.push(x); }
        const v = buf[pos[k] - base];
        pos[k]++;
        const m = Math.min(...pos) - base;
        if (m > 64) { buf.splice(0, m); base += m; }
        return v;
      }));
    }
    return new PyTuple(out);
  });
  ns.tee.of = 'itertools.'; // the only function here
  defn(ns, 'zip_longest', (a, kw) => {
    const { fillvalue } = kwOnly('zip_longest', kw, ['fillvalue']);
    const fill = fillvalue === undefined ? null : fillvalue, its = a.map(getIter), live = its.map(() => true);
    let n = its.length;
    return it('zip_longest', () => {
      if (!n) return DONE;
      const row = [];
      for (let i = 0; i < its.length; i++) {
        if (!live[i]) { row.push(fill); continue; }
        const x = its[i]();
        if (x === DONE) { live[i] = false; n--; if (!n) return DONE; row.push(fill); } else row.push(x);
      }
      return new PyTuple(row);
    });
  });
  defn(ns, 'product', (a, kw) => {
    const { repeat } = kwOnly('product', kw, ['repeat']);
    const r = repeat === undefined ? 1 : idxArg(repeat);
    if (r < 0) throw err('ValueError', 'repeat argument cannot be negative');
    const base = a.map(toArray), pools = [];
    for (let i = 0; i < r; i++) pools.push(...base);
    const idx = new Array(pools.length).fill(0);
    let done = pools.some(p => !p.length), first = true;
    return it('product', () => {
      if (done) return DONE;
      if (first) first = false;
      else {
        let i = pools.length - 1;
        for (; i >= 0; i--) { idx[i]++; if (idx[i] < pools[i].length) break; idx[i] = 0; }
        if (i < 0) { done = true; return DONE; }
      }
      tick();
      return new PyTuple(pools.map((p, i) => p[idx[i]]));
    });
  });
  defn(ns, 'permutations', (a, kw) => {
    const [src, r0] = getArgs('permutations', a, kw || EMPTY_KW, ['iterable', 'r'], 1);
    const pool = toArray(src), n = pool.length, r = r0 === undefined || r0 === null ? n : idxArg(r0);
    if (r < 0) throw err('ValueError', 'r must be non-negative');
    const indices = [...Array(n).keys()], cycles = [];
    for (let i = n; i > n - r; i--) cycles.push(i);
    let first = true, done = r > n;
    return it('permutations', () => {
      if (done) return DONE;
      if (first) { first = false; return new PyTuple(indices.slice(0, r).map(i => pool[i])); }
      tick();
      for (let i = r - 1; i >= 0; i--) {
        cycles[i]--;
        if (cycles[i] === 0) {
          const moved = indices.splice(i, 1)[0];
          indices.push(moved);
          cycles[i] = n - i;
        } else {
          const j = cycles[i], t = indices[i];
          indices[i] = indices[n - j]; indices[n - j] = t;
          return new PyTuple(indices.slice(0, r).map(k => pool[k]));
        }
      }
      done = true;
      return DONE;
    });
  });
  const combos = (name, repl) => (a, kw) => {
    const [src, r0] = getArgs(name, a, kw || EMPTY_KW, ['iterable', 'r'], 2);
    const pool = toArray(src), n = pool.length, r = idxArg(r0);
    if (r < 0) throw err('ValueError', 'r must be non-negative');
    const idx = repl ? new Array(r).fill(0) : [...Array(r).keys()];
    let first = true, done = repl ? (!n && r > 0) : r > n;
    return it(name, () => {
      if (done) return DONE;
      if (first) { first = false; return new PyTuple(idx.map(i => pool[i])); }
      tick();
      let i = r - 1;
      if (repl) {
        while (i >= 0 && idx[i] === n - 1) i--;
        if (i < 0) { done = true; return DONE; }
        const v = idx[i] + 1;
        for (let j = i; j < r; j++) idx[j] = v;
      } else {
        while (i >= 0 && idx[i] === i + n - r) i--;
        if (i < 0) { done = true; return DONE; }
        idx[i]++;
        for (let j = i + 1; j < r; j++) idx[j] = idx[j - 1] + 1;
      }
      return new PyTuple(idx.map(k => pool[k]));
    });
  };
  defn(ns, 'combinations', combos('combinations', false));
  defn(ns, 'combinations_with_replacement', combos('combinations_with_replacement', true));
});

// ----- functools (the native half; functools.py adds the rest) -----
const PartialCls = nativeClass('partial', 'functools', {
  __call__: (a, kw) => {
    const p = a[0], k = new NS();
    for (const n in p.kw) k[n] = p.kw[n];
    if (kw) for (const n in kw) k[n] = kw[n];
    return callValue(p.func, p.args.concat(a.slice(1)), hasKeys(k) ? k : null);
  },
  __repr__: a => {
    const p = a[0], parts = [pyRepr(p.func), ...p.args.map(pyRepr)];
    for (const n in p.kw) parts.push(`${n}=${pyRepr(p.kw[n])}`);
    return `functools.partial(${parts.join(', ')})`;
  },
  func: prop('func', o => o.func),
  args: prop('args', o => new PyTuple(o.args.slice())),
  keywords: prop('keywords', o => nsToDict(o.kw)),
});
function makePartial(func, args, kw) {
  if (!isCallable(func)) throw err('TypeError', 'the first argument must be callable');
  if (func instanceof PyInstance && func.cls === PartialCls) { args = func.args.concat(args); const k = Object.assign(new NS(), func.kw); if (kw) Object.assign(k, kw); kw = k; func = func.func; }
  return nativeObj(PartialCls, { func, args, kw: kw || new NS() });
}
const KeyCls = nativeClass('KeyWrapper', 'functools', {});
for (const [op, nm] of [['<', '__lt__'], ['>', '__gt__'], ['<=', '__le__'], ['>=', '__ge__'], ['==', '__eq__'], ['!=', '__ne__']]) {
  KeyCls.d[nm] = MB(nm, a => {
    const x = a[0], y = a[1];
    if (!(y instanceof PyInstance && y.cls === KeyCls)) throw err('TypeError', 'other argument must be K instance');
    const r = callValue(x.cmp, [x.obj, y.obj], null);
    return compareOp(op, r, 0n);
  });
}
KeyCls.d.__hash__ = null;
function makeLru(func, maxsize, typed) {
  if (!isCallable(func)) throw err('TypeError', 'the first argument must be callable');
  const cache = new PyDict();
  let hits = 0n, misses = 0n;
  const keyOfCall = (args, kw) => {
    const parts = args.slice();
    if (kw && hasKeys(kw)) { parts.push(KW_MARK); for (const k in kw) parts.push(k, kw[k]); }
    if (typed) for (const x of args) parts.push(typeOf(x));
    return parts.length === 1 && (typeof parts[0] === 'bigint' || typeof parts[0] === 'string') ? parts[0] : new PyTuple(parts);
  };
  const w = new PyBuiltin(func.name || 'wrapper', (args, kw) => {
    const key = keyOfCall(args, kw);
    const hit = dictGet(cache, key);
    if (hit !== undefined) {
      hits++;
      if (maxsize !== null) { dictDel(cache, key); dictSet(cache, key, hit); }
      return hit;
    }
    misses++;
    const v = func instanceof PyFunc ? callFunc(func, args, kw) : callValue(func, args, kw); // one frame less in deep recursion
    if (maxsize === null || maxsize > 0) {
      if (maxsize !== null && cache.m.size >= maxsize && !dictHas(cache, key)) cache.m.delete(cache.m.keys().next().value);
      dictSet(cache, key, v);
    }
    return v;
  }, false);
  w.d = new NS();
  w.d.__wrapped__ = func;
  w.d.__name__ = func instanceof PyFunc ? func.name : pyStr(getAttr(func, '__name__'));
  w.d.cache_info = SB('cache_info', () => makeCacheInfo(hits, misses, maxsize === null ? null : BigInt(maxsize), BigInt(cache.m.size)));
  w.d.cache_clear = SB('cache_clear', () => { tableClear(cache.m); hits = 0n; misses = 0n; return null; });
  w.d.cache_parameters = SB('cache_parameters', () => newDict([['maxsize', maxsize === null ? null : BigInt(maxsize)], ['typed', typed]]));
  w.bind = true;
  return w;
}
const KW_MARK = new PySingleton('<kwd_mark>', 'object');
let CacheInfoCls = null;
const makeCacheInfo = (h, m, mx, cur) => {
  if (!CacheInfoCls) CacheInfoCls = makeNamedTuple('CacheInfo', ['hits', 'misses', 'maxsize', 'currsize'], [], 'functools');
  const t = new PyTuple([h, m, mx, cur]); t.cls = CacheInfoCls; return t;
};
// For the modules decimal and fractions: they work out the digits, and this lays them out as a format spec asks.
nativeModule('_numtext', ns => {
  // the digits of a whole number that is not negative, how many they are, and the number they stand for (of any length)
  const digitsOf = (name, a) => { nargs(name, a, 1, 1); if (typeof a[0] !== 'bigint') throw err('TypeError', `'${typeName(a[0])}' object cannot be interpreted as an integer`); return a[0].toString(); };
  const textOf = (name, a) => { nargs(name, a, 1, 1); if (typeof a[0] !== 'string') throw err('TypeError', `expected a text, got '${typeName(a[0])}'`); return a[0]; };
  defn(ns, 'digits', a => digitsOf('digits', a));
  defn(ns, 'size', a => BigInt(digitsOf('size', a).length));
  defn(ns, 'number', a => { const s = asciiDigits(textOf('number', a)); if (!/^\d+$/.test(s)) throw err('ValueError', `not a number: ${pyRepr(s)}`); return BigInt(s); });
  // an ordinary decimal number: (sign, digits, power of ten), None for any other text
  defn(ns, 'read', a => {
    const m = /^([+-]?)(\d*)(?:\.(\d*))?(?:[eE]([+-]?\d{1,9}))?$/.exec(textOf('read', a)), part = m && m[3] || '';
    return m && (m[2] || part) ? new PyTuple([m[1] === '-' ? 1n : 0n, BigInt(m[2] + part), BigInt(Number(m[4] || 0) - part.length)]) : null;
  });
  // (fill, align, sign, z, #, 0, width, separator, precision, separator after the point, letter), or None for a wrong spec
  defn(ns, 'parse', ([spec]) => {
    const m = SPEC_RE.exec(bare(spec));
    if (!m || (m[9] === '' && !m[10])) return null;
    if ((m[7] || '').length > 18 || (m[9] || '').length > 18) throw err('OverflowError', "cannot fit 'int' into an index-sized integer");
    return new PyTuple([m[1] || null, m[2] || null, m[3] || '', !!m[4], !!m[5], !!m[6], BigInt(m[7] || 0), m[8] || '', m[9] ? BigInt(m[9]) : null, m[10] || '', m[11] || '']);
  });
  defn(ns, 'layout', ([p, minus, whole, frac, tail]) => {
    const [fill, al, sg, , alt, zero, width, group, , fgroup] = p.items, digits = /^\d/.test(whole); // not for NaN and Infinity
    const f = { fill: fill || (zero && digits ? '0' : ' '), sign: sg, width: Number(width) }, align = al || (zero && digits ? '=' : '>'), sign = signOf(truthy(minus), f);
    if (f.width > 4000000) throw err('MemoryError', '');
    if (fgroup) frac = frac.replace(/(\d{3})(?=\d)/g, '$1' + fgroup);
    const rest = (frac || (alt && digits) ? '.' : '') + frac + tail;
    if (group && digits) whole = groupDigits(whole, group, 3, zero && align === '=' ? f.width - sign.length - rest.length : 0);
    return numPad(f, sign, '', whole, rest, align);
  });
});
nativeModule('_functools', ns => {
  defn(ns, 'reduce', (args, kw) => {
    const a = getArgs('reduce', args, kw || EMPTY_KW, ['', '', 'initial'], 2, 2);
    let next;
    try { next = getIter(a[1]); } catch (x) { throw x instanceof PyError && x.pyType === 'TypeError' ? err('TypeError', 'reduce() arg 2 must support iteration') : x; }
    let acc = a[2] !== undefined ? a[2] : next();
    if (acc === DONE) throw err('TypeError', 'reduce() of empty iterable with no initial value');
    for (let x = next(); x !== DONE; x = next()) { tick(); acc = callValue(a[0], [acc, x], null); }
    return acc;
  });
  ns.partial = PartialCls;
  PartialCls.fast = (a, kw) => { if (!a.length) throw err('TypeError', 'type \'partial\' takes at least one argument'); return makePartial(a[0], a.slice(1), kw); };
  defn(ns, 'cmp_to_key', (args, kw) => {
    const a = getArgs('cmp_to_key', args, kw || EMPTY_KW, ['mycmp'], 1);
    const cmp = a[0];
    return new PyBuiltin('K', b => nativeObj(KeyCls, { cmp, obj: b[0] }));
  });
  defn(ns, 'lru_cache', named('lru_cache(maxsize=, typed=)', ([mx, typed]) => {
    if (mx !== undefined && mx !== null && !isIntLike(mx)) {
      if (isCallable(mx)) return makeLru(mx, 128, false);
      throw err('TypeError', 'Expected first argument to be an integer, a callable, or None');
    }
    const maxsize = mx === undefined ? 128 : mx === null ? null : Math.max(0, idxArg(mx));
    typed = typed !== undefined && truthy(typed);
    return SB('decorating_function', b => makeLru(b[0], maxsize, typed));
  }));
  defn(ns, 'cache', named('cache(user_function)', a => makeLru(a[0], null, false)));
});

// ----- operator -----
nativeModule('operator', ns => {
  const ops2 = { add: '+', sub: '-', mul: '*', truediv: '/', floordiv: '//', mod: '%', pow: '**', and_: '&', or_: '|', xor: '^', lshift: '<<', rshift: '>>', matmul: '@' };
  for (const k in ops2) {
    defn(ns, k, a => { nargs(k, a, 2, 2); return binop(ops2[k], a[0], a[1]); });
    const ik = 'i' + k.replace(/_$/, '');
    defn(ns, ik, a => { nargs(ik, a, 2, 2); return augOp(ops2[k], a[0], a[1]); });
    ns[`__${k.replace(/_$/, '')}__`] = ns[k];
  }
  const cmps = { lt: '<', le: '<=', eq: '==', ne: '!=', gt: '>', ge: '>=' };
  for (const k in cmps) { defn(ns, k, a => { nargs(k, a, 2, 2); return compareOp(cmps[k], a[0], a[1]); }); ns[`__${k}__`] = ns[k]; }
  defn(ns, 'neg', a => unaryOp('-', a[0]));
  defn(ns, 'pos', a => unaryOp('+', a[0]));
  defn(ns, 'invert', a => unaryOp('~', a[0]));
  defn(ns, 'not_', a => !truthy(a[0]));
  defn(ns, 'truth', a => truthy(a[0]));
  defn(ns, 'abs', a => callValue(BUILTINS.abs, a, null));
  defn(ns, 'index', a => { const b = toIndex(a[0]); if (b === null) throw err('TypeError', `'${typeName(a[0])}' object cannot be interpreted as an integer`); return b; });
  defn(ns, 'is_', a => isSame(a[0], a[1]));
  defn(ns, 'is_not', a => !isSame(a[0], a[1]));
  defn(ns, 'is_none', a => a[0] === null);
  defn(ns, 'is_not_none', a => a[0] !== null);
  defn(ns, 'contains', a => contains(a[0], a[1]));
  defn(ns, 'countOf', a => { let c = 0n; const next = getIter(a[0]); for (let x = next(); x !== DONE; x = next()) if (itemEq(x, a[1])) c++; return c; });
  defn(ns, 'indexOf', a => { let i = 0n; const next = getIter(a[0]); for (let x = next(); x !== DONE; x = next(), i++) if (itemEq(x, a[1])) return i; throw err('ValueError', 'sequence.index(x): x not in sequence'); });
  const joins = v => { v = plain(v); return typeof v === 'string' || Array.isArray(v) || v instanceof PyTuple || v instanceof PyBytes || (userish(v) && hasAttr(v, '__getitem__') && !(v instanceof PyDict)); };
  defn(ns, 'concat', a => { if (!joins(a[0])) throw err('TypeError', `'${typeName(a[0])}' object can't be concatenated`); return binop('+', a[0], a[1]); });
  defn(ns, 'getitem', a => getItem(a[0], a[1]));
  defn(ns, 'setitem', a => { setItem(a[0], a[1], a[2]); return null; });
  defn(ns, 'delitem', a => { delItem(a[0], a[1]); return null; });
  defn(ns, 'length_hint', a => { try { return lenOf(a[0]); } catch (x) { return a.length > 1 ? a[1] : 0n; } });
  defn(ns, 'call', (a, kw) => callValue(a[0], a.slice(1), kw));
  defn(ns, 'itemgetter', a => {
    if (!a.length) throw err('TypeError', 'itemgetter expected 1 argument, got 0');
    const keys = a.slice();
    const g = new PyBuiltin('itemgetter', b => (keys.length === 1 ? getItem(b[0], keys[0]) : new PyTuple(keys.map(k => getItem(b[0], k)))));
    g.repr = () => `operator.itemgetter(${keys.map(pyRepr).join(', ')})`;
    return g;
  });
  const dotted = (o, path) => { for (const p of path.split('.')) o = getAttr(o, p); return o; };
  defn(ns, 'attrgetter', a => {
    if (!a.length) throw err('TypeError', 'attrgetter expected 1 argument, got 0');
    const names = a.map(x => reqStr(x, 'attribute name'));
    return new PyBuiltin('attrgetter', b => (names.length === 1 ? dotted(b[0], names[0]) : new PyTuple(names.map(n => dotted(b[0], n)))));
  });
  defn(ns, 'methodcaller', (a, kw) => {
    const name = reqStr(a[0], 'method name'), args = a.slice(1);
    return new PyBuiltin('methodcaller', b => callMethod(b[0], name, args, kw));
  });
  for (const k of ['itemgetter', 'attrgetter', 'methodcaller']) ns[k].of = ''; // types
  sized(ns, '1 neg pos invert not_ truth abs index is_none is_not_none,2 is_ is_not contains countOf indexOf concat getitem delitem,3 setitem,1-2 length_hint');
  ns.inv = SB('inv', ns.invert.fn); ns.inv.of = ns.invert.of;
});
