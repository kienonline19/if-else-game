
// ===================== Formatting: format(), f-strings, str.format() and the % operator =====================
const SPEC_RE = /^(?:([\s\S])?([<>=^]))?([-+ ])?(z)?(#)?(0)?(\d+)?([_,])?(?:\.(\d*)([_,])?)?([bcdeEfFgGnosxX%])?$/u;
function specOf(spec, tname, usual) { // usual: the type letter when none is given
  const m = SPEC_RE.exec(spec);
  if (!m) throw badSpec(spec, tname);
  const f = {
    fill: m[1] === undefined ? null : m[1], align: m[2] || null, sign: m[3] || null, z: !!m[4], alt: !!m[5], zero: !!m[6],
    width: m[7] ? +m[7] : 0, group: m[8] || null, prec: m[9] === undefined ? null : m[9] === '' ? -1 : +m[9], fgroup: m[10] || null, type: m[11] || '',
  };
  if (f.prec === -1) { if (!f.fgroup) throw err('ValueError', 'Format specifier missing precision'); f.prec = null; }
  if (f.zero && f.fill === null) f.fill = '0';
  if (f.fill === null) f.fill = ' ';
  if (f.width > 4000000 || (f.prec !== null && f.prec > 4000000)) throw err('ValueError', 'Too many decimal digits in format string');
  if (f.group) groupFits(f.group, f.type || usual || 'd');
  if (f.fgroup && f.type === 'n') throw err('ValueError', `Cannot specify '${f.fgroup}' with 'n'.`);
  return f;
}
const typeText = t => (t > ' ' && t <= '~' ? t : '\\x' + t.codePointAt(0).toString(16)); // a type letter in an error
function groupFits(group, t) { if (!'defgEG%F'.includes(t) && !('boxX'.includes(t) && group === '_')) throw err('ValueError', `Cannot specify '${group}' with '${typeText(t)}'.`); }
// A spec that does not fit: read as CPython reads it, for the same error.
function badSpec(spec, tname) {
  const s = Array.from(spec), is = (i, set) => i < s.length && set.includes(s[i]);
  let i = is(1, '<>=^') ? 2 : is(0, '<>=^') ? 1 : 0;
  for (const c of ['-+ ', 'z', '#']) if (is(i, c)) i++;
  const digits = () => { const st = i; while (is(i, '0123456789')) i++; return i - st; };
  const separator = () => {
    let c = '';
    if (is(i, ',')) c = s[i++];
    if (is(i, '_')) { if (c) throw err('ValueError', "Cannot specify both ',' and '_'."); c = s[i++]; }
    if (c === '_' && is(i, ',')) throw err('ValueError', "Cannot specify both ',' and '_'.");
    return c;
  };
  digits();
  const group = separator();
  if (is(i, '.')) { i++; const n = digits(); if (!separator() && !n) return err('ValueError', 'Format specifier missing precision'); }
  if (s.length - i !== 1) return err('ValueError', `Invalid format specifier '${spec}' for object of type '${tname}'`);
  if (group) groupFits(group, s[i]);
  return err('ValueError', `Unknown format code '${typeText(s[i])}' for object of type '${tname}'`);
}
function padTo(body, width, fill, align) {
  const n = strLen(body);
  if (n >= width) return body;
  const k = width - n;
  if (align === '<') return body + fill.repeat(k);
  if (align === '^') { const l = k >> 1; return fill.repeat(l) + body + fill.repeat(k - l); }
  return fill.repeat(k) + body;
}
// Groups digits from the right: n digits a group; with minWidth, pads with zeros (and separators) up to it.
function groupDigits(ds, sep, n, minWidth) {
  let out = '', cnt = 0, i = ds.length;
  for (;;) {
    if (i > 0) { if (cnt === n) { out = sep + out; cnt = 0; } out = ds[--i] + out; cnt++; continue; }
    if (out.length >= minWidth) break;
    if (cnt === n) { out = sep + out; cnt = 0; if (out.length >= minWidth) { out = '0' + out; break; } }
    out = '0' + out; cnt++;
  }
  return out;
}
function numPad(f, sign, prefix, ds, rest, align) {
  if (align === '=') {
    const used = sign.length + prefix.length + ds.length + strLen(rest);
    return sign + prefix + (f.width > used ? f.fill.repeat(f.width - used) : '') + ds + rest;
  }
  return padTo(sign + prefix + ds + rest, f.width, f.fill, align);
}
const signOf = (neg, f) => (neg ? '-' : f.sign === '+' ? '+' : f.sign === ' ' ? ' ' : '');
// ----- exact decimal digits of doubles (CPython rounds half to even on the exact binary value) -----
// Returns q with x ~ q * 10**-n, rounded half to even. x >= 0 and finite.
function scaledDigits(x, n) {
  const [mant, e] = floatParts(x);
  let num = mant, den = 1n;
  if (e > 0) num <<= BigInt(e); else if (e < 0) den <<= BigInt(-e);
  if (n > 0) num *= 10n ** BigInt(n); else if (n < 0) den *= 10n ** BigInt(-n);
  let q = num / den;
  const r2 = (num - q * den) * 2n;
  if (r2 > den || (r2 === den && (q & 1n))) q += 1n;
  return q;
}
// The exponent of the lowest set bit of x (finite, not 0).
function lowBitExp(x) {
  F64.setFloat64(0, x);
  const hi = F64.getUint32(0), lo = F64.getUint32(4), be = (hi >>> 20) & 0x7ff;
  const e = (be || 1) - 1075;
  if (lo !== 0) return e + 31 - Math.clz32(lo & -lo);
  const m = (hi & 0xfffff) | (be ? 0x100000 : 0);
  return e + 63 - Math.clz32(m & -m);
}
// p significant digits of x > 0: [digit string, decimal point position].
function sigDigits(x, p) {
  let k = Math.floor(Math.log10(x));
  const hi = 10n ** BigInt(p), lo = hi / 10n;
  let q = scaledDigits(x, p - 1 - k);
  if (q >= hi) { k++; q = scaledDigits(x, p - 1 - k); }
  else if (q < lo) { k--; q = scaledDigits(x, p - 1 - k); if (q >= hi) { k++; q = scaledDigits(x, p - 1 - k); } }
  return [q.toString(), k + 1];
}
function fixedStr(ax, p, alt) {
  let s;
  if (ax < 1e21 && p <= 100 && (ax === 0 || lowBitExp(ax) !== -(p + 1))) s = ax.toFixed(p);
  else {
    const q = scaledDigits(ax, p).toString().padStart(p + 1, '0');
    s = p > 0 ? q.slice(0, q.length - p) + '.' + q.slice(q.length - p) : q;
  }
  return alt && p === 0 ? s + '.' : s;
}
const expPart = e => 'e' + (e < 0 ? '-' : '+') + String(Math.abs(e)).padStart(2, '0');
function expStr(ax, p, alt) {
  let ds, e = 0;
  if (ax === 0) ds = '0'.repeat(p + 1);
  else { const r = sigDigits(ax, p + 1); ds = r[0]; e = r[1] - 1; }
  return ds[0] + (p > 0 ? '.' + ds.slice(1) : alt ? '.' : '') + expPart(e);
}
// 'g' (and, with addDot0, the precision-only format of floats)
function gStr(ax, p, alt, addDot0) {
  if (p === 0) p = 1;
  let ds = '0', decpt = 1;
  if (ax !== 0) [ds, decpt] = sigDigits(ax, p);
  ds = alt ? ds.padEnd(p, '0') : ds.replace(/0+$/, '') || '0';
  if (decpt <= -4 || decpt > (addDot0 ? p - 1 : p)) return ds[0] + (ds.length > 1 ? '.' + ds.slice(1) : alt ? '.' : '') + expPart(decpt - 1);
  if (decpt <= 0) return '0.' + '0'.repeat(-decpt) + ds;
  if (decpt >= ds.length) return ds + '0'.repeat(decpt - ds.length) + (alt ? '.' : addDot0 ? '.0' : '');
  return ds.slice(0, decpt) + '.' + ds.slice(decpt);
}
function formatValue(v, spec) {
  if (typeof spec !== 'string') spec = formatArg(spec);
  if (v !== null && typeof v === 'object' && v.cls) {
    const f = classLookup(v.cls, '__format__');
    if (f !== undefined && !f.dflt) {
      const r = callDunder(f, v, [spec]);
      if (typeof r !== 'string') throw err('TypeError', `__format__ must return a str, not ${typeName(r)}`);
      return r;
    }
  }
  switch (typeof v) {
    case 'string': return spec === '' ? v : formatStr(v, spec);
    case 'bigint': return spec === '' ? intStr(v) : formatInt(v, spec, 'int');
    case 'boolean': return spec === '' ? (v ? 'True' : 'False') : formatInt(v ? 1n : 0n, spec, 'bool');
    case 'number': return spec === '' ? floatRepr(v) : formatFloatSpec(v, specOf(spec, 'float'));
  }
  if (spec === '') return pyStr(v);
  if (v instanceof PyBoxed) return formatValue(v.v, spec);
  if (v instanceof PyComplex) return formatComplex(v, spec);
  throw err('TypeError', `unsupported format string passed to ${typeName(v)}.__format__`);
}
function formatStr(s, spec) {
  const f = specOf(spec, 'str', 's');
  if (f.type && f.type !== 's') throw err('ValueError', `Unknown format code '${f.type}' for object of type 'str'`);
  if (f.sign) throw err('ValueError', `${f.sign === ' ' ? 'Space' : 'Sign'} not allowed in string format specifier`);
  if (f.alt) throw err('ValueError', 'Alternate form (#) not allowed in string format specifier');
  if (f.z) throw err('ValueError', 'Negative zero coercion (z) not allowed in format specifier');
  if (f.align === '=') throw err('ValueError', "'=' alignment not allowed in string format specifier");
  return padTo(f.prec !== null ? cpSlice(s, 0, f.prec) : s, f.width, f.fill, f.align || '<');
}
const INT_BASES = { b: 2, o: 8, x: 16, X: 16, d: 10, n: 10, '': 10 };
function formatInt(x, spec, tname) {
  const f = specOf(spec, tname), t = f.type;
  if (t && 'eEfFgG%'.includes(t)) return formatFloatSpec(toFloat(x), f);
  if (t === 's') throw err('ValueError', `Unknown format code 's' for object of type '${tname}'`);
  if (f.prec !== null) throw err('ValueError', 'Precision not allowed in integer format specifier');
  if (f.z) throw err('ValueError', 'Negative zero coercion (z) not allowed in integer format specifier');
  const align = f.align || (f.zero ? '=' : '>');
  if (t === 'c') {
    if (f.sign) throw err('ValueError', "Sign not allowed with integer format specifier 'c'");
    if (f.alt) throw err('ValueError', "Alternate form (#) not allowed with integer format specifier 'c'");
    if (isHuge(x)) throw err('OverflowError', 'Python int too large to convert to C long');
    if (x < 0n || x > 0x10ffffn) throw err('OverflowError', '%c arg not in range(0x110000)');
    return padTo(String.fromCodePoint(Number(x)), f.width, f.fill, align === '=' ? '>' : align);
  }
  const base = INT_BASES[t], neg = x < 0n, ax = neg ? -x : x;
  let ds = base === 10 ? intStr(ax) : ax.toString(base);
  if (t === 'X') ds = ds.toUpperCase();
  const sign = signOf(neg, f), prefix = f.alt && base !== 10 ? '0' + t : '';
  if (f.group) ds = groupDigits(ds, f.group, base === 10 ? 3 : 4, f.fill === '0' && align === '=' ? f.width - sign.length - prefix.length : 0);
  return numPad(f, sign, prefix, ds, '', align);
}
function formatFloatSpec(x, f) {
  const t = f.type, p = f.prec;
  if (t && 'bcdoxXs'.includes(t)) throw err('ValueError', `Unknown format code '${t}' for object of type 'float'`);
  let neg = x < 0 || Object.is(x, -0), body;
  const ax = Math.abs(t === '%' ? x * 100 : x);
  if (!Number.isFinite(ax)) {
    body = Number.isNaN(x) ? 'nan' : 'inf';
    if (Number.isNaN(x)) neg = false;
    if (t === 'E' || t === 'F' || t === 'G') body = body.toUpperCase();
    if (t === '%') body += '%';
  } else {
    switch (t) {
      case 'f': case 'F': body = fixedStr(ax, p === null ? 6 : p, f.alt); break;
      case '%': body = fixedStr(ax, p === null ? 6 : p, f.alt) + '%'; break;
      case 'e': case 'E': body = expStr(ax, p === null ? 6 : p, f.alt); if (t === 'E') body = body.toUpperCase(); break;
      case 'g': case 'G': case 'n': body = gStr(ax, p === null ? 6 : p, f.alt, false); if (t === 'G') body = body.toUpperCase(); break;
      default: body = p === null ? floatRepr(ax) : gStr(ax, p, f.alt, true);
    }
  }
  if (neg && f.z && !/[1-9]/.test(body)) neg = false;
  const sign = signOf(neg, f), align = f.align || (f.zero ? '=' : '>');
  const m = /^(\d*)([\s\S]*)$/.exec(body);
  let ds = m[1], rest = m[2];
  if (f.fgroup) rest = rest.replace(/^\.(\d+)/, (_, d) => '.' + d.replace(/(\d{3})(?=\d)/g, '$1' + f.fgroup));
  if (f.group && ds) ds = groupDigits(ds, f.group, 3, f.fill === '0' && align === '=' ? f.width - sign.length - rest.length : 0);
  return numPad(f, sign, '', ds, rest, align);
}
function formatComplex(c, spec) {
  if (spec === '') return complexRepr(c);
  const f = specOf(spec, 'complex'), t = f.type;
  if (f.zero) throw err('ValueError', 'Zero padding is not allowed in complex format specifier');
  if (f.align === '=') throw err('ValueError', "'=' alignment flag is not allowed in complex format specifier");
  if (t && !'eEfFgGn'.includes(t)) throw err('ValueError', `Unknown format code '${t}' for object of type 'complex'`);
  const p = f.prec === null ? 6 : f.prec;
  const part = v => {
    const a = Math.abs(v);
    if (Number.isNaN(v)) return 'nan';
    if (a === Infinity) return 'inf';
    if (!t) return f.prec !== null ? gStr(a, f.prec, f.alt, false) : f.alt ? shortRepr(a).replace(/^\d+(?=e|$)/, '$&.') : shortRepr(a);
    if (t === 'f' || t === 'F') return fixedStr(a, p, f.alt);
    if (t === 'e' || t === 'E') return expStr(a, p, f.alt);
    return gStr(a, p, f.alt, false);
  };
  const re = part(c.re), im = part(c.im), skipRe = !t && c.re === 0 && !Object.is(c.re, -0);
  const isNeg = (v, text) => (v < 0 || Object.is(v, -0)) && !(f.z && /^[0.e+]+$/.test(text)); // z: no minus before zeros
  let s = skipRe ? '' : signOf(isNeg(c.re, re), f) + re;
  s += (isNeg(c.im, im) ? '-' : skipRe ? signOf(false, f) : '+') + im + 'j';
  if (!t && !skipRe) s = '(' + s + ')';
  if (t === 'E' || t === 'F' || t === 'G') s = s.toUpperCase().replace('J', 'j');
  return padTo(s, f.width, f.fill, f.align || '>');
}
// ----- printf-style formatting: '%5.2f' % x -----
function percentFormat(fmt, args, isBytes) {
  const isTuple = args instanceof PyTuple, items = isTuple ? args.items : null;
  const isMap = !isTuple && (args instanceof PyDict || Array.isArray(args) || args instanceof PyRange || args instanceof PyBytes || (userish(args) && userLookup(args.cls, '__getitem__') !== undefined));
  let argi = 0, out = '', i = 0;
  const n = fmt.length;
  const nextArg = () => {
    if (isTuple) { if (argi >= items.length) throw err('TypeError', 'not enough arguments for format string'); return items[argi++]; }
    if (argi > 0) throw err('TypeError', 'not enough arguments for format string');
    argi = 1;
    return args;
  };
  while (i < n) {
    const j = fmt.indexOf('%', i);
    if (j < 0) { out += fmt.slice(i); break; }
    out += fmt.slice(i, j);
    i = j + 1;
    if (i >= n) throw err('ValueError', 'incomplete format');
    if (fmt[i] === '%') { out += '%'; i++; continue; }
    let v, hasV = false;
    if (fmt[i] === '(') {
      if (!isMap) throw err('TypeError', 'format requires a mapping');
      let depth = 1, k = i + 1;
      while (k < n && depth) { if (fmt[k] === '(') depth++; else if (fmt[k] === ')') depth--; k++; }
      if (depth) throw err('ValueError', 'incomplete format key');
      const key = fmt.slice(i + 1, k - 1);
      v = getItem(args, isBytes ? new PyBytes(Array.from(key, ch => ch.charCodeAt(0)), false) : key);
      hasV = true;
      i = k;
    }
    let flags = '';
    while (i < n && '-+ #0'.includes(fmt[i])) flags += fmt[i++];
    let width = 0;
    if (fmt[i] === '*') {
      const w = plain(nextArg());
      if (!isIntLike(w)) throw err('TypeError', '* wants int');
      if (isHuge(toBig(w))) throw err('OverflowError', 'Python int too large to convert to C ssize_t');
      width = Number(toBig(w));
      if (width < 0) { flags += '-'; width = -width; }
      i++;
    } else { const st = i; while (i < n && fmt[i] >= '0' && fmt[i] <= '9') i++; if (i > st) width = +fmt.slice(st, i); }
    let prec = null;
    if (fmt[i] === '.') {
      i++;
      if (fmt[i] === '*') {
        const pv = plain(nextArg());
        if (!isIntLike(pv)) throw err('TypeError', '* wants int');
        if (toBig(pv) > 2147483647n || toBig(pv) < -2147483648n) throw err('OverflowError', 'Python int too large to convert to C int');
        prec = Math.max(0, Number(toBig(pv)));
        i++;
      } else { const st = i; while (i < n && fmt[i] >= '0' && fmt[i] <= '9') i++; prec = i > st ? +fmt.slice(st, i) : 0; }
    }
    while (i < n && 'hlL'.includes(fmt[i])) i++;
    if (i >= n) throw err('ValueError', 'incomplete format');
    const t = fmt[i++];
    if (!hasV) v = nextArg();
    out += pctOne(t, v, flags, width, prec, isBytes, i - 1);
  }
  if ((isTuple && argi < items.length) || (!isTuple && !isMap && argi === 0)) throw err('TypeError', `not all arguments converted during ${isBytes ? 'bytes' : 'string'} formatting`);
  return out;
}
function pctOne(t, v, flags, width, prec, isBytes, idx) {
  const left = flags.includes('-'), zero = flags.includes('0') && !left;
  const plus = flags.includes('+'), space = flags.includes(' '), alt = flags.includes('#');
  let body, sign = '', prefix = '';
  if (v instanceof PyBoxed && !'sra'.includes(t)) v = v.v;
  const padS = s => { const k = width - strLen(s); return k > 0 ? (left ? s + ' '.repeat(k) : ' '.repeat(k) + s) : s; };
  switch (t) {
    case 's': case 'r': case 'a': case 'b': {
      if (isBytes && (t === 's' || t === 'b')) {
        if (!(v instanceof PyBytes)) throw err('TypeError', `%b requires a bytes-like object, or an object that implements __bytes__, not '${typeName(v)}'`);
        body = latin1(v.a);
      } else if (t === 'b') throw err('ValueError', `unsupported format character 'b' (0x62) at index ${idx}`);
      else body = t === 's' ? pyStr(v) : t === 'r' || isBytes ? asciiRepr(v) : asciiRepr(v);
      if (t === 'r' && !isBytes) body = pyRepr(v);
      if (prec !== null) body = cpSlice(body, 0, prec);
      return padS(body);
    }
    case 'c': {
      if (isIntLike(v)) {
        const c = toBig(v);
        if (c < 0n || c > (isBytes ? 255n : 0x10ffffn)) throw err('OverflowError', `%c arg not in range(${isBytes ? 256 : '0x110000'})`);
        body = String.fromCodePoint(Number(c));
      } else if (typeof v === 'string' && !isBytes && strLen(v) === 1) body = v;
      else if (isBytes && v instanceof PyBytes && v.a.length === 1) body = String.fromCharCode(v.a[0]);
      else throw err('TypeError', isBytes ? '%c requires an integer in range(256) or a single byte' : `%c requires an int or a unicode character, not ${typeof v === 'string' ? 'a string of length ' + strLen(v) : typeName(v)}`);
      return padS(body);
    }
    case 'd': case 'i': case 'u': case 'x': case 'X': case 'o': {
      let x = null;
      if (isIntLike(v)) x = toBig(v);
      else if (typeof v === 'number' && 'diu'.includes(t)) {
        if (!Number.isFinite(v)) throw err(Number.isNaN(v) ? 'ValueError' : 'OverflowError', `cannot convert float ${Number.isNaN(v) ? 'NaN' : 'infinity'} to integer`);
        x = BigInt(Math.trunc(v));
      } else if (userish(v)) {
        x = toIndex(v);
        if (x === null && 'diu'.includes(t)) { const g = userLookup(v.cls, '__int__'); if (g !== undefined) x = toBig(callDunder(g, v, [])); }
      }
      if (x === null) throw err('TypeError', `%${t} format: ${'diu'.includes(t) ? 'a real number' : 'an integer'} is required, not ${typeName(v)}`);
      const neg = x < 0n, ax = neg ? -x : x;
      body = t === 'x' ? ax.toString(16) : t === 'X' ? ax.toString(16).toUpperCase() : t === 'o' ? ax.toString(8) : intStr(ax);
      if (prec !== null && body.length < prec) body = '0'.repeat(prec - body.length) + body;
      if (alt && 'xXo'.includes(t)) prefix = '0' + t;
      sign = neg ? '-' : plus ? '+' : space ? ' ' : '';
      break;
    }
    case 'e': case 'E': case 'f': case 'F': case 'g': case 'G': {
      let x;
      if (typeof v === 'number') x = v;
      else if (isNumber(v)) x = toFloat(v);
      else if (userish(v) && userLookup(v.cls, '__float__') !== undefined) x = toFloat(callDunder(userLookup(v.cls, '__float__'), v, []));
      else throw err('TypeError', `must be real number, not ${typeName(v)}`);
      const p = prec === null ? 6 : prec, ax = Math.abs(x);
      if (!Number.isFinite(x)) body = Number.isNaN(x) ? 'nan' : 'inf';
      else if (t === 'f' || t === 'F') body = fixedStr(ax, p, alt);
      else if (t === 'e' || t === 'E') body = expStr(ax, p, alt);
      else body = gStr(ax, p, alt, false);
      if (t === 'E' || t === 'F' || t === 'G') body = body.toUpperCase();
      sign = (x < 0 || Object.is(x, -0)) && !Number.isNaN(x) ? '-' : plus ? '+' : space ? ' ' : '';
      break;
    }
    default:
      throw err('ValueError', `unsupported format character '${t}' (0x${t.codePointAt(0).toString(16)}) at index ${idx}`);
  }
  const len = sign.length + prefix.length + body.length;
  if (width <= len) return sign + prefix + body;
  if (left) return sign + prefix + body + ' '.repeat(width - len);
  if (zero) return sign + prefix + '0'.repeat(width - len) + body;
  return ' '.repeat(width - len) + sign + prefix + body;
}
// ----- str.format() -----
// str.format(), read as CPython reads it. map: the mapping of format_map(). num counts the fields without a name, those in a spec, too: '{:>{}}'
const BRACE = /[{}]/g;
function strFormat(fmt, args, kw, map, depth = 2, num = { next: 0, mode: 0 }) {
  if (depth <= 0) throw err('ValueError', 'Max string recursion exceeded');
  const n = fmt.length;
  let out = '', i = 0;
  while (i < n) {
    BRACE.lastIndex = i;
    const m = BRACE.exec(fmt);
    if (!m) return out + fmt.slice(i);
    const c = m[0], from = m.index + 1;
    if (fmt[from] === c) { out += fmt.slice(i, from); i = from + 1; continue; } // {{ or }}
    if (c === '}' || from >= n) throw err('ValueError', `Single '${c}' encountered in format string`);
    out += fmt.slice(i, from - 1);
    let k = from, d = '', conv = '', spec = '', nested = false;
    for (; k < n; k++) {
      d = fmt[k];
      if (d === '{') throw err('ValueError', "unexpected '{' in field name");
      if (d === '[') while (k < n && fmt[k] !== ']') k++;
      else if (d === '}' || d === ':' || d === '!') break;
    }
    if (k >= n) throw err('ValueError', "expected '}' before end of string");
    const name = fmt.slice(from, k);
    if (d === '!') {
      if (++k >= n) throw err('ValueError', 'end of string while looking for conversion specifier');
      conv = String.fromCodePoint(fmt.codePointAt(k));
      k += conv.length;
      d = k < n ? fmt[k] : ':';
      if (d !== '}' && d !== ':') throw err('ValueError', "expected ':' after conversion specifier");
    }
    if (d === ':') {
      const at = ++k;
      for (let level = 1; k < n; k++) { if (fmt[k] === '{') { nested = true; level++; } else if (fmt[k] === '}' && --level === 0) break; }
      if (k >= n) throw err('ValueError', "unmatched '{' in format spec");
      spec = fmt.slice(at, k);
    }
    i = k + 1;
    let v = fieldValue(name, args, kw, map, num);
    if (conv === 'r') v = pyRepr(v);
    else if (conv === 's') v = pyStr(v);
    else if (conv === 'a') v = asciiRepr(v);
    else if (conv) throw err('ValueError', `Unknown conversion specifier ${typeText(conv)}`);
    if (nested) spec = strFormat(spec, args, kw, map, depth - 1, num);
    out += formatValue(v, spec);
  }
  return out;
}
// The value of a field: {} {0} {name} {0.attribute} {name[key]}
function fieldValue(name, args, kw, map, num) {
  const at = name.search(/[.[]/), first = at < 0 ? name : name.slice(0, at), mode = first === '' ? 1 : /^\d+$/.test(first) ? 2 : 0;
  let v;
  if (mode) {
    if (!num.mode) num.mode = mode;
    if (num.mode !== mode) throw err('ValueError', mode === 1 ? 'cannot switch from manual field specification to automatic field numbering' : 'cannot switch from automatic field numbering to manual field specification');
    const ix = mode === 1 ? num.next++ : +first;
    if (!Number.isSafeInteger(ix)) throw err('ValueError', 'Too many decimal digits in format string');
    if (map !== undefined) throw err('ValueError', 'Format string contains positional fields');
    if (ix >= args.length) throw err('IndexError', `Replacement index ${ix} out of range for positional args tuple`);
    v = args[ix];
  } else if (map !== undefined) v = getItem(map, first);
  else {
    v = kw ? kw[first] : undefined;
    if (v === undefined) throw keyError(first);
  }
  for (let rest = at < 0 ? '' : name.slice(at); rest;) {
    const m = rest[0] === '.' ? /^\.([^.[]*)/.exec(rest) : rest[0] === '[' ? /^\[([^\]]*)\]/.exec(rest) : null;
    if (!m) throw err('ValueError', rest[0] === '[' ? "Missing ']' in format string" : "Only '.' or '[' may follow ']' in format field specifier");
    if (!m[1]) throw err('ValueError', 'Empty attribute in format string');
    v = rest[0] === '.' ? getAttr(v, m[1]) : getItem(v, /^\d+$/.test(m[1]) ? BigInt(m[1]) : m[1]);
    rest = rest.slice(m[0].length);
  }
  return v;
}

// ===================== Methods of the built-in types =====================
// Each method is fn(self, args, kw); kw is a namespace (EMPTY_KW when there are none).
// CPython names a function (not a type) with no or just one argument in full (str.upper), and the others by their own name alone.
function nargs(name, a, min, max, type) { // type: it makes an object, like cycle([1, 2])
  const n = a.length;
  if (n >= min && n <= max) return;
  if (min === max && max < 2 && !T[name] && !type) throw err('TypeError', `${name}() takes ${min ? 'exactly one argument' : 'no arguments'} (${n} given)`);
  const k = n < min ? min : max;
  throw err('TypeError', `${name.slice(name.lastIndexOf('.') + 1)} expected ${min === max ? '' : n < min ? 'at least ' : 'at most '}${k} argument${k > 1 ? 's' : ''}, got ${n}`);
}
// For functions whose other arguments go by name only: n arguments without a name, all with the others.
function posOnly(name, a, n, all) {
  if (a.length > all) throw err('TypeError', `${name}() takes at most ${all} arguments (${a.length} given)`);
  if (a.length !== n) throw err('TypeError', `${name}() takes exactly ${n} positional argument${n > 1 ? 's' : ''} (${a.length} given)`);
}
// Positional and keyword arguments by name: [v0, v1, ...] (undefined when not given).
// pos: how many of the first ones cannot be given by name; max: how many can be given without one.
function getArgs(fname, a, kw, names, minArgs, pos = 0, max = names.length) {
  const given = a.length + (kw === EMPTY_KW ? 0 : Object.keys(kw).length);
  if (given > names.length) throw err('TypeError', `${fname}() takes at most ${names.length} ${a.length ? '' : 'keyword '}argument${names.length === 1 ? '' : 's'} (${given} given)`);
  if (a.length > max) throw err('TypeError', `${fname}() takes ${(minArgs || 0) < max ? 'at most' : 'exactly'} ${max} positional argument${max === 1 ? '' : 's'} (${a.length} given)`);
  if (a.length < pos) throw err('TypeError', `${fname}() takes ${pos < names.length ? 'at least' : 'exactly'} ${pos} positional argument${pos === 1 ? '' : 's'} (${a.length} given)`);
  const out = a.slice();
  let wrong = null;
  out.length = names.length;
  if (kw !== EMPTY_KW) for (const k in kw) {
    const i = names.indexOf(k);
    if (i < pos) { wrong = k; continue; }
    if (out[i] !== undefined) throw err('TypeError', `argument for ${fname}() given by name ('${k}') and position (${i + 1})`);
    out[i] = kw[k];
  }
  for (let i = 0; i < (minArgs || 0); i++) if (out[i] === undefined) throw err('TypeError', `${fname}() missing required argument '${names[i]}' (pos ${i + 1})`);
  if (wrong !== null) throw wrongKw(fname, wrong, names.slice(pos));
  return out;
}
// What an error calls a wrong argument: functions written in C say None, not NoneType.
const argName = v => (v === null ? 'None' : typeName(v));
const reqStr = (v, what) => { if (typeof v !== 'string') throw err('TypeError', `${what}${what ? ' ' : ''}must be str, not ${/\(\) argument/.test(what) ? argName(v) : typeName(v)}`); return v; };
const formatArg = v => reqStr(bare(v), '__format__() argument');
// An index-like argument as a JS number (big values are clamped, which is fine for positions).
function idxArg(v) {
  if (typeof v === 'bigint') return v > 9007199254740991n ? 9007199254740991 : v < -9007199254740991n ? -9007199254740991 : Number(v);
  const b = toIndex(v);
  if (b === null) throw err('TypeError', `'${typeName(v)}' object cannot be interpreted as an integer`);
  return idxArg(b);
}
const argInt = idxArg;
// The same for a size: a number that fits no list is an error.
function sizeArg(v, text = "cannot fit 'int' into an index-sized integer") {
  const b = toIndex(v);
  if (b !== null && (b > 9223372036854775807n || b < -9223372036854775808n)) throw err('OverflowError', text);
  return idxArg(v);
}
// ----- strings, counting code points -----
function cpSlice(s, a, b) {
  const arr = cpArr(s);
  if (!arr) return s.slice(a, Math.max(a, b));
  return arr.slice(a, Math.max(a, b)).join('');
}
const toJs = (s, cp) => { const a = cpArr(s); return a ? a.slice(0, cp).join('').length : cp; };
const toCp = (s, js) => (cpArr(s) ? Array.from(s.slice(0, js)).length : js);
// [start, end] for s.find(sub, start, end) and friends, as code point positions.
function spanArgs(len, a, i, none = 'None or ') {
  const at = v => { if (typeof v !== 'bigint' && toIndex(v) === null) throw err('TypeError', `slice indices must be integers or ${none}have an __index__ method`); return idxArg(v); };
  let start = a.length > i && (a[i] !== null || !none) ? at(a[i]) : 0;
  let end = a.length > i + 1 && (a[i + 1] !== null || !none) ? at(a[i + 1]) : len;
  if (end > len) end = len; else if (end < 0) { end += len; if (end < 0) end = 0; }
  if (start < 0) { start += len; if (start < 0) start = 0; }
  return [start, end];
}
function strFind(s, a, name, rev) {
  nargs(name, a, 1, 3);
  const sub = a[0];
  if (typeof sub !== 'string') throw err('TypeError', `${name}() argument 1 must be str, not ${argName(sub)}`);
  const len = strLen(s), [start, end] = spanArgs(len, a, 1);
  if (start > len || end - start < strLen(sub)) return -1;
  const j0 = toJs(s, start), j1 = toJs(s, end);
  const r = rev ? s.lastIndexOf(sub, j1 - sub.length) : s.indexOf(sub, j0);
  if (r < 0 || r < j0 || r + sub.length > j1) return -1;
  return toCp(s, r);
}
function strCount(s, a) {
  nargs('count', a, 1, 3);
  const sub = a[0];
  if (typeof sub !== 'string') throw err('TypeError', `count() argument 1 must be str, not ${argName(sub)}`);
  const len = strLen(s), [st, en] = spanArgs(len, a, 1);
  if (st > len || en - st < strLen(sub)) return 0n;
  if (sub === '') return BigInt(en - st + 1);
  const t = st === 0 && en === len ? s : cpSlice(s, st, en);
  let c = 0, i = 0;
  while ((i = t.indexOf(sub, i)) >= 0) { c++; i += sub.length; }
  return BigInt(c);
}
function startsEnds(s, a, name, ends) {
  nargs(name, a, 1, 3);
  const len = strLen(s), [st, en] = spanArgs(len, a, 1);
  const subs = a[0] instanceof PyTuple ? a[0].items.map(plain) : [a[0]];
  for (const p of subs) {
    if (typeof p !== 'string') throw err('TypeError', `${name} first arg must be str or a tuple of str, not ${typeName(p)}`);
    if (st > len || en - st < strLen(p)) continue;
    const t = st === 0 && en === len ? s : cpSlice(s, st, en);
    if (ends ? t.endsWith(p) : t.startsWith(p)) return true;
  }
  return false;
}
const WS_CLASS = '\\t-\\r \\x1c-\\x1f\\x85\\xa0\\u1680\\u2000-\\u200a\\u2028\\u2029\\u202f\\u205f\\u3000';
const WS_RUN = new RegExp(`[${WS_CLASS}]+`), WS_EDGES = new RegExp(`^[${WS_CLASS}]+|[${WS_CLASS}]+$`, 'g');
const WS_ONE = new RegExp(`[${WS_CLASS}]`), WS_ALL = new RegExp(`^[${WS_CLASS}]+$`);
function wsSplit(s, max, rev) {
  if (max < 0) { const t = s.replace(WS_EDGES, ''); return t === '' ? [] : t.split(WS_RUN); }
  const out = [], n = s.length;
  if (!rev) {
    let i = 0;
    for (;;) {
      while (i < n && WS_ONE.test(s[i])) i++;
      if (i >= n) break;
      if (out.length === max) { out.push(s.slice(i).replace(WS_EDGES, '')); break; }
      let j = i; while (j < n && !WS_ONE.test(s[j])) j++;
      out.push(s.slice(i, j)); i = j;
    }
    return out;
  }
  let i = n;
  for (;;) {
    while (i > 0 && WS_ONE.test(s[i - 1])) i--;
    if (i <= 0) break;
    if (out.length === max) { out.push(s.slice(0, i).replace(WS_EDGES, '')); break; }
    let j = i; while (j > 0 && !WS_ONE.test(s[j - 1])) j--;
    out.push(s.slice(j, i)); i = j;
  }
  return out.reverse();
}
function strSplit(s, a, kw, rev) {
  const [sep, ms] = getArgs(rev ? 'rsplit' : 'split', a, kw, ['sep', 'maxsplit']);
  const max = ms === undefined ? -1 : sizeArg(ms, 'Python int too large to convert to C ssize_t');
  if (sep === undefined || sep === null) return wsSplit(s, max, rev);
  if (typeof sep !== 'string') throw err('TypeError', `must be str or None, not ${typeName(sep)}`);
  if (sep === '') throw err('ValueError', 'empty separator');
  if (max < 0) return s.split(sep);
  const out = [];
  if (!rev) {
    let i = 0;
    while (out.length < max) { const j = s.indexOf(sep, i); if (j < 0) break; out.push(s.slice(i, j)); i = j + sep.length; }
    out.push(s.slice(i));
    return out;
  }
  let i = s.length;
  while (out.length < max && i - sep.length >= 0) { const j = s.lastIndexOf(sep, i - sep.length); if (j < 0) break; out.push(s.slice(j + sep.length, i)); i = j; }
  out.push(s.slice(0, i));
  return out.reverse();
}
function stripChars(s, chars, left, right, name) {
  if (chars === undefined || chars === null) {
    if (left && right) return s.replace(WS_EDGES, '');
    return left ? s.replace(new RegExp(`^[${WS_CLASS}]+`), '') : s.replace(new RegExp(`[${WS_CLASS}]+$`), '');
  }
  if (typeof chars !== 'string') throw err('TypeError', `${name} arg must be None or str`);
  const set = new Set(Array.from(chars)), a = Array.from(s);
  let i = 0, j = a.length;
  if (left) while (i < j && set.has(a[i])) i++;
  if (right) while (j > i && set.has(a[j - 1])) j--;
  return i === 0 && j === a.length ? s : a.slice(i, j).join('');
}
function splitLines(s, keep) {
  const out = [], n = s.length;
  let i = 0, st = 0;
  while (i < n) {
    const c = s.charCodeAt(i);
    let eol = 0;
    if (c === 13) eol = s.charCodeAt(i + 1) === 10 ? 2 : 1;
    else if (c === 10 || c === 11 || c === 12 || c === 28 || c === 29 || c === 30 || c === 0x85 || c === 0x2028 || c === 0x2029) eol = 1;
    if (eol) { out.push(s.slice(st, keep ? i + eol : i)); i += eol; st = i; } else i++;
  }
  if (st < n) out.push(s.slice(st));
  return out;
}
function strReplace(s, old, nw, cnt) {
  if (cnt === 0) return s;
  if (old === '') {
    const a = Array.from(s);
    if (cnt < 0 || cnt > a.length) return nw + a.join(nw) + (a.length ? nw : '');
    return nw + a.slice(0, cnt).join(nw) + a.slice(cnt).join('');
  }
  if (cnt < 0) return s.split(old).join(nw);
  let out = '', i = 0;
  while (cnt-- > 0) { const j = s.indexOf(old, i); if (j < 0) break; out += s.slice(i, j) + nw; i = j + old.length; }
  return out + s.slice(i);
}
function cInt(v) { const n = idxArg(v); if (n > 2147483647 || n < -2147483648) throw err('OverflowError', 'Python int too large to convert to C int'); return n; }
function fillChar(v) {
  if (typeof v !== 'string') throw err('TypeError', `The fill character must be a unicode character, not ${typeName(v)}`);
  if (strLen(v) !== 1) throw err('TypeError', 'The fill character must be exactly one character long');
  return v;
}
function expandTabs(s, ts) {
  let out = '', col = 0;
  for (const ch of s) {
    if (ch === '\t') { if (ts > 0) { const k = ts - (col % ts); out += ' '.repeat(k); col += k; } }
    else { out += ch; col = ch === '\n' || ch === '\r' ? 0 : col + 1; }
  }
  return out;
}
const CASED_RE = /[\p{Lowercase}\p{Uppercase}\p{Lt}]/u, UPPER_RE = /[\p{Uppercase}\p{Lt}]/u, LOWER_RE = /\p{Lowercase}/u;
const TITLE_SPECIAL = { 'ǆ': 'ǅ', 'Ǆ': 'ǅ', 'ǉ': 'ǈ', 'Ǉ': 'ǈ', 'ǌ': 'ǋ', 'Ǌ': 'ǋ', 'ǳ': 'ǲ', 'Ǳ': 'ǲ', 'ß': 'Ss', 'ﬀ': 'Ff', 'ﬁ': 'Fi', 'ﬂ': 'Fl', 'ﬃ': 'Ffi', 'ﬄ': 'Ffl', 'ﬅ': 'St', 'ﬆ': 'St' };
const titleChar = ch => TITLE_SPECIAL[ch] || ch.toUpperCase();
function titleCase(s) {
  if (/^[\x00-\x7f]*$/.test(s)) return s.toLowerCase().replace(/(^|[^a-z])([a-z])/g, (m, p, c) => p + c.toUpperCase());
  let out = '', prev = false;
  for (const ch of s) {
    const cased = CASED_RE.test(ch);
    out += prev ? ch.toLowerCase() : titleChar(ch);
    prev = cased;
  }
  return out;
}
function isTitle(s) {
  let prev = false, cased = false;
  for (const ch of s) {
    if (UPPER_RE.test(ch)) { if (prev) return false; prev = cased = true; }
    else if (LOWER_RE.test(ch)) { if (!prev) return false; prev = cased = true; }
    else prev = false;
  }
  return cased;
}
const RE_DIGIT = /^[\p{Nd}²³¹፩-፱᧚⁰⁴-⁹₀-₉①-⑨⑴-⑼⒈-⒐⓪⓵-⓽⓿❶-❾➀-➈➊-➒]+$/u;
const RE_NUMERIC = /^[\p{N}〇一七万三九二五八六十千四百萬億兆零壹貳參肆伍陸柒捌玖拾佰仟]+$/u;
const RE_IDENT = /^[\p{L}\p{Nl}_][\p{L}\p{Nl}\p{Mn}\p{Mc}\p{Nd}\p{Pc}··፩-፱᧚‌‍]*$/u;
function encodeStr(s, enc, errors) {
  if (enc !== undefined) reqStr(enc, "encode() argument 'encoding'");
  if (errors !== undefined) reqStr(errors, "encode() argument 'errors'");
  const e = (enc === undefined ? 'utf-8' : enc).toLowerCase().replace(/[-_ ]/g, '');
  const strict = !errors || errors === 'strict';
  if (e === 'utf8') {
    const out = [];
    for (const ch of s) {
      let c = ch.codePointAt(0);
      if (c >= 0xd800 && c <= 0xdfff) {
        if (strict) throw err('UnicodeEncodeError', `'utf-8' codec can't encode character '\\u${c.toString(16)}': surrogates not allowed`);
        if (errors === 'ignore') continue;
        c = 0x3f;
      }
      if (c < 0x80) out.push(c);
      else if (c < 0x800) out.push(0xc0 | (c >> 6), 0x80 | (c & 63));
      else if (c < 0x10000) out.push(0xe0 | (c >> 12), 0x80 | ((c >> 6) & 63), 0x80 | (c & 63));
      else out.push(0xf0 | (c >> 18), 0x80 | ((c >> 12) & 63), 0x80 | ((c >> 6) & 63), 0x80 | (c & 63));
    }
    return out;
  }
  const lim = e === 'ascii' || e === 'usascii' ? 128 : e === 'latin1' || e === 'iso88591' || e === 'l1' ? 256 : 0;
  if (!lim) throw err('LookupError', `unknown encoding: ${enc}`);
  const out = [];
  let pos = 0;
  for (const ch of s) {
    const c = ch.codePointAt(0);
    if (c < lim) out.push(c);
    else if (strict) throw err('UnicodeEncodeError', `'${lim === 128 ? 'ascii' : 'latin-1'}' codec can't encode character ${strRepr(ch).replace(/^'|'$/g, "'")} in position ${pos}: ordinal not in range(${lim})`);
    else if (errors === 'replace') out.push(63);
    else if (errors !== 'ignore') out.push(...Array.from(`\\x${c.toString(16)}`, x => x.charCodeAt(0)));
    pos++;
  }
  return out;
}
function decodeBytes(a, enc, errors) {
  if (enc !== undefined) reqStr(enc, "decode() argument 'encoding'");
  if (errors !== undefined) reqStr(errors, "decode() argument 'errors'");
  const e = (enc === undefined ? 'utf-8' : enc).toLowerCase().replace(/[-_ ]/g, '');
  const strict = !errors || errors === 'strict';
  if (e === 'utf8' || e === 'utf8sig') {
    let s = '', i = e === 'utf8sig' && a[0] === 0xef && a[1] === 0xbb && a[2] === 0xbf ? 3 : 0;
    while (i < a.length) {
      const b = a[i];
      let c = -1, n = 0;
      if (b < 0x80) { c = b; n = 1; }
      else if (b >= 0xc2 && b < 0xe0 && (a[i + 1] & 0xc0) === 0x80) { c = ((b & 31) << 6) | (a[i + 1] & 63); n = 2; }
      else if (b >= 0xe0 && b < 0xf0 && (a[i + 1] & 0xc0) === 0x80 && (a[i + 2] & 0xc0) === 0x80) { c = ((b & 15) << 12) | ((a[i + 1] & 63) << 6) | (a[i + 2] & 63); n = 3; if (c < 0x800 || (c >= 0xd800 && c <= 0xdfff)) c = -1; }
      else if (b >= 0xf0 && b < 0xf5 && (a[i + 1] & 0xc0) === 0x80 && (a[i + 2] & 0xc0) === 0x80 && (a[i + 3] & 0xc0) === 0x80) { c = ((b & 7) << 18) | ((a[i + 1] & 63) << 12) | ((a[i + 2] & 63) << 6) | (a[i + 3] & 63); n = 4; if (c < 0x10000 || c > 0x10ffff) c = -1; }
      if (c < 0) {
        if (strict) throw err('UnicodeDecodeError', `'utf-8' codec can't decode byte 0x${b.toString(16).padStart(2, '0')} in position ${i}: invalid start byte`);
        if (errors === 'replace') s += '�';
        i++;
        continue;
      }
      s += String.fromCodePoint(c);
      i += n;
    }
    return s;
  }
  if (e === 'ascii' || e === 'usascii') {
    let s = '';
    for (let i = 0; i < a.length; i++) {
      if (a[i] < 128) s += String.fromCharCode(a[i]);
      else if (strict) throw err('UnicodeDecodeError', `'ascii' codec can't decode byte 0x${a[i].toString(16)} in position ${i}: ordinal not in range(128)`);
      else if (errors === 'replace') s += '�';
    }
    return s;
  }
  if (e === 'latin1' || e === 'iso88591' || e === 'l1') return latin1(a);
  throw err('LookupError', `unknown encoding: ${enc}`);
}
function makeTrans(a) {
  const d = new PyDict();
  if (a.length === 1) {
    if (!(a[0] instanceof PyDict)) throw err('TypeError', 'if you give only one argument to maketrans it must be a dict');
    for (const [key, v] of a[0].m.values()) {
      const k = plain(key);
      if (typeof k === 'string') { if (strLen(k) !== 1) throw err('ValueError', 'string keys in translatetable must be of length 1'); dictSet(d, BigInt(k.codePointAt(0)), v); }
      else if (isIntLike(k)) dictSet(d, toBig(k), v);
      else throw err('TypeError', 'keys in translate table must be strings or integers');
    }
    return d;
  }
  nargs('maketrans', a, 1, 3);
  const x = Array.from(reqStr(a[0], 'maketrans() argument 1')), y = Array.from(reqStr(a[1], 'maketrans() argument 2'));
  if (x.length !== y.length) throw err('ValueError', 'the first two maketrans arguments must have equal length');
  for (let i = 0; i < x.length; i++) dictSet(d, BigInt(x[i].codePointAt(0)), BigInt(y[i].codePointAt(0)));
  if (a.length > 2) for (const ch of reqStr(a[2], 'maketrans() argument 3')) dictSet(d, BigInt(ch.codePointAt(0)), null);
  return d;
}
function translateStr(s, table) {
  let out = '';
  for (const ch of s) {
    let v;
    try { v = plain(getItem(table, BigInt(ch.codePointAt(0)))); }
    catch (x) { if (x instanceof PyError && excMatches(x, T.LookupError)) { out += ch; continue; } throw x; }
    if (v === null) continue;
    if (typeof v === 'string') out += v;
    else if (isIntLike(v)) out += String.fromCodePoint(Number(toBig(v)));
    else throw err('TypeError', 'character mapping must return integer, None or str');
  }
  return out;
}
const STR_M = {
  split: (s, a, kw) => strSplit(s, a, kw, false),
  rsplit: (s, a, kw) => strSplit(s, a, kw, true),
  splitlines: (s, a, kw) => { const [k] = getArgs('splitlines', a, kw, ['keepends']); return splitLines(s, k !== undefined && truthy(k)); },
  strip: (s, a) => { nargs('strip', a, 0, 1); return stripChars(s, a[0], true, true, 'strip'); },
  lstrip: (s, a) => { nargs('lstrip', a, 0, 1); return stripChars(s, a[0], true, false, 'lstrip'); },
  rstrip: (s, a) => { nargs('rstrip', a, 0, 1); return stripChars(s, a[0], false, true, 'rstrip'); },
  lower: (s, a) => { nargs('str.lower', a, 0, 0); return s.toLowerCase(); },
  upper: (s, a) => { nargs('str.upper', a, 0, 0); return s.toUpperCase(); },
  casefold: (s, a) => { nargs('str.casefold', a, 0, 0); return /^[\x00-\x7f]*$/.test(s) ? s.toLowerCase() : s.toUpperCase().toLowerCase(); },
  title: (s, a) => { nargs('str.title', a, 0, 0); return titleCase(s); },
  capitalize: (s, a) => { nargs('str.capitalize', a, 0, 0); if (!s) return s; const c = String.fromCodePoint(s.codePointAt(0)); return titleChar(c) + s.slice(c.length).toLowerCase(); },
  swapcase: (s, a) => { nargs('str.swapcase', a, 0, 0); let o = ''; for (const c of s) o += UPPER_RE.test(c) ? c.toLowerCase() : LOWER_RE.test(c) ? c.toUpperCase() : c; return o; },
  isdigit: s => s !== '' && RE_DIGIT.test(s),
  isnumeric: s => s !== '' && RE_NUMERIC.test(s),
  isdecimal: s => /^\p{Nd}+$/u.test(s),
  isalpha: s => /^\p{L}+$/u.test(s),
  isalnum: s => /^[\p{L}\p{N}]+$/u.test(s),
  isascii: s => /^[\x00-\x7f]*$/.test(s),
  isspace: s => WS_ALL.test(s),
  isupper: s => /\p{Uppercase}/u.test(s) && !/[\p{Lowercase}\p{Lt}]/u.test(s),
  islower: s => LOWER_RE.test(s) && !UPPER_RE.test(s),
  istitle: s => isTitle(s),
  isidentifier: s => RE_IDENT.test(s),
  isprintable: s => !/[\p{C}\p{Z}]/u.test(s.replace(/ /g, '')),
  startswith: (s, a) => startsEnds(s, a, 'startswith', false),
  endswith: (s, a) => startsEnds(s, a, 'endswith', true),
  removeprefix: (s, a) => { nargs('str.removeprefix', a, 1, 1); const p = reqStr(a[0], 'removeprefix() argument'); return p && s.startsWith(p) ? s.slice(p.length) : s; },
  removesuffix: (s, a) => { nargs('str.removesuffix', a, 1, 1); const p = reqStr(a[0], 'removesuffix() argument'); return p && s.endsWith(p) ? s.slice(0, s.length - p.length) : s; },
  replace: (s, a, kw) => {
    const [old, nw, cnt] = getArgs('replace', a, kw, ['old', 'new', 'count'], 2, 2);
    if (typeof old !== 'string') throw err('TypeError', `replace() argument 1 must be str, not ${argName(old)}`);
    if (typeof nw !== 'string') throw err('TypeError', `replace() argument 2 must be str, not ${argName(nw)}`);
    return strReplace(s, old, nw, cnt === undefined ? -1 : idxArg(cnt));
  },
  find: (s, a) => BigInt(strFind(s, a, 'find', false)),
  rfind: (s, a) => BigInt(strFind(s, a, 'rfind', true)),
  index: (s, a) => { const i = strFind(s, a, 'index', false); if (i < 0) throw err('ValueError', 'substring not found'); return BigInt(i); },
  rindex: (s, a) => { const i = strFind(s, a, 'rindex', true); if (i < 0) throw err('ValueError', 'substring not found'); return BigInt(i); },
  count: (s, a) => strCount(s, a),
  join: (s, a) => {
    nargs('str.join', a, 1, 1);
    let items;
    try { items = eachItem(a[0]); } catch (x) { throw x instanceof PyError && x.message === `'${typeName(a[0])}' object is not iterable` ? err('TypeError', 'can only join an iterable') : x; }
    if (BOXES) items = items.map(plain);
    for (let i = 0; i < items.length; i++) if (typeof items[i] !== 'string') throw err('TypeError', `sequence item ${i}: expected str instance, ${typeName(items[i])} found`);
    return items.join(s);
  },
  partition: (s, a) => {
    nargs('str.partition', a, 1, 1);
    const sep = reqStr(a[0], '');
    if (!sep) throw err('ValueError', 'empty separator');
    const i = s.indexOf(sep);
    return new PyTuple(i < 0 ? [s, '', ''] : [s.slice(0, i), sep, s.slice(i + sep.length)]);
  },
  rpartition: (s, a) => {
    nargs('str.rpartition', a, 1, 1);
    const sep = reqStr(a[0], '');
    if (!sep) throw err('ValueError', 'empty separator');
    const i = s.lastIndexOf(sep);
    return new PyTuple(i < 0 ? ['', '', s] : [s.slice(0, i), sep, s.slice(i + sep.length)]);
  },
  zfill: (s, a) => {
    nargs('str.zfill', a, 1, 1);
    const w = sizeArg(a[0], 'Python int too large to convert to C ssize_t'), n = strLen(s);
    if (n >= w) return s;
    const sg = s[0] === '+' || s[0] === '-' ? s[0] : '';
    return sg + '0'.repeat(w - n) + s.slice(sg.length);
  },
  rjust: (s, a) => { nargs('rjust', a, 1, 2); const w = sizeArg(a[0], 'Python int too large to convert to C ssize_t'), f = a.length > 1 ? fillChar(a[1]) : ' ', n = strLen(s); return n >= w ? s : f.repeat(w - n) + s; },
  ljust: (s, a) => { nargs('ljust', a, 1, 2); const w = sizeArg(a[0], 'Python int too large to convert to C ssize_t'), f = a.length > 1 ? fillChar(a[1]) : ' ', n = strLen(s); return n >= w ? s : s + f.repeat(w - n); },
  center: (s, a) => {
    nargs('center', a, 1, 2);
    const w = sizeArg(a[0], 'Python int too large to convert to C ssize_t'), f = a.length > 1 ? fillChar(a[1]) : ' ', n = strLen(s);
    if (n >= w) return s;
    const marg = w - n, left = (marg >> 1) + (marg & w & 1);
    return f.repeat(left) + s + f.repeat(marg - left);
  },
  expandtabs: (s, a, kw) => { const [t] = getArgs('expandtabs', a, kw, ['tabsize']); return expandTabs(s, t === undefined ? 8 : cInt(t)); },
  encode: (s, a, kw) => { const [enc, errs] = getArgs('encode', a, kw, ['encoding', 'errors']); return new PyBytes(encodeStr(s, enc, errs), false); },
  format: (s, a, kw) => strFormat(s, a, kw),
  format_map: (s, a) => { nargs('str.format_map', a, 1, 1); return strFormat(s, [], null, a[0]); },
  translate: (s, a) => { nargs('str.translate', a, 1, 1); return translateStr(s, a[0]); },
  maketrans: (s, a) => makeTrans(a),
};
// ----- lists -----
function itemEq(item, x) { return item === x || pyEq(item, x); }
function seqIndex(arr, a, what) {
  nargs('index', a, 1, 3);
  const [st, en] = spanArgs(arr.length, a, 1, '');
  for (let i = st; i < en && i < arr.length; i++) if (itemEq(arr[i], a[0])) { ticks(i - st); return BigInt(i); }
  ticks(Math.max(0, Math.min(en, arr.length) - st));
  throw err('ValueError', `${what}.index(x): x not in ${what}`);
}
function seqCount(arr, x) { let c = 0; ticks(arr.length); for (let i = 0; i < arr.length; i++) if (itemEq(arr[i], x)) c++; return BigInt(c); }
// Sorts in place, like CPython: stable, only '<' comparisons, and reverse keeps equal items in order.
function sortList(l, key, reverse) {
  const items = l.slice();
  l.length = 0; // the list looks empty while it is sorted
  try {
    const keyed = key !== null && key !== undefined;
    const keys = keyed ? items.map(x => callValue(key, [x], null)) : items;
    if (reverse) { keys.reverse(); if (keyed) items.reverse(); }
    let order = null;
    const n = keys.length;
    if (n > 1) {
      let kind = typeof keys[0];
      for (let i = 1; i < n && kind !== 'mixed'; i++) {
        const t = typeof keys[i];
        if (t !== kind) kind = (t === 'bigint' || t === 'number') && (kind === 'bigint' || kind === 'number') ? 'num' : 'mixed';
      }
      const fast = kind === 'bigint' || kind === 'number' || kind === 'num' || kind === 'string';
      if (keyed) {
        order = Array.from(keys, (_, i) => i);
        order.sort(fast ? (i, j) => (keys[i] < keys[j] ? -1 : 0) : (i, j) => (lessOp('<', keys[i], keys[j]) ? -1 : 0));
      } else keys.sort(fast ? (x, y) => (x < y ? -1 : 0) : (x, y) => (lessOp('<', x, y) ? -1 : 0));
    }
    if (l.length) throw err('ValueError', 'list modified during sort');
    const out = order ? order.map(i => items[i]) : keyed ? items : keys;
    if (reverse) out.reverse();
    for (let i = 0; i < out.length; i++) l.push(out[i]);
  } catch (x) {
    if (!l.length) for (const v of items) l.push(v);
    throw x;
  }
}
function sortArgs(name, a, kw) {
  const all = a.length + Object.keys(kw || {}).length;
  if (name === 'sort' && all > 2) throw err('TypeError', `sort() takes at most 2 ${a.length ? '' : 'keyword '}arguments (${all} given)`);
  if (a.length) throw err('TypeError', `${name}() takes no positional arguments`);
  let key = null, rev = false;
  for (const k in kw) {
    if (k === 'key') key = kw.key;
    else if (k === 'reverse') rev = truthy(kw.reverse);
    else throw wrongKw(name, k, ['key', 'reverse']);
  }
  return [key, rev];
}
const LIST_M = {
  append: (l, a) => { if (a.length !== 1) nargs('list.append', a, 1, 1); l.push(a[0]); return null; },
  extend: (l, a) => { nargs('list.extend', a, 1, 1); const add = seqItems(a[0]); for (let i = 0, n = add.length; i < n; i++) l.push(add[i]); return null; },
  insert: (l, a) => {
    nargs('insert', a, 2, 2);
    let i = idxArg(a[0]);
    if (i < 0) { i += l.length; if (i < 0) i = 0; } else if (i > l.length) i = l.length;
    l.splice(i, 0, a[1]);
    return null;
  },
  pop: (l, a) => {
    nargs('pop', a, 0, 1);
    if (!l.length && !a.length) throw err('IndexError', 'pop from empty list');
    if (!a.length) return l.pop();
    let i = sizeArg(a[0], 'Python int too large to convert to C ssize_t');
    if (!l.length) throw err('IndexError', 'pop from empty list');
    if (i < 0) i += l.length;
    if (i < 0 || i >= l.length) throw err('IndexError', 'pop index out of range');
    return i === l.length - 1 ? l.pop() : l.splice(i, 1)[0];
  },
  remove: (l, a) => {
    nargs('list.remove', a, 1, 1);
    for (let i = 0; i < l.length; i++) if (itemEq(l[i], a[0])) { ticks(i); l.splice(i, 1); return null; }
    ticks(l.length);
    throw err('ValueError', 'list.remove(x): x not in list');
  },
  index: (l, a) => seqIndex(l, a, 'list'),
  count: (l, a) => { nargs('list.count', a, 1, 1); return seqCount(l, a[0]); },
  sort: (l, a, kw) => { const [key, rev] = sortArgs('sort', a, kw); sortList(l, key, rev); return null; },
  reverse: (l, a) => { nargs('list.reverse', a, 0, 0); l.reverse(); return null; },
  clear: (l, a) => { nargs('list.clear', a, 0, 0); l.length = 0; return null; },
  copy: (l, a) => { nargs('list.copy', a, 0, 0); return l.slice(); },
};
const TUPLE_M = {
  index: (t, a) => seqIndex(t.items, a, 'tuple'),
  count: (t, a) => { nargs('tuple.count', a, 1, 1); return seqCount(t.items, a[0]); },
};
// ----- dicts -----
function dictUpdate(d, a, kw, name) {
  nargs(name, a, 0, 1);
  if (a.length) {
    const src = a[0];
    if (src instanceof PyDict || (userish(src) && hasAttr(src, 'keys'))) mergeMapping(d, src);
    else {
      const next = getIter(src);
      let i = 0;
      for (let p = next(); p !== DONE; p = next(), i++) {
        let kv;
        try { kv = unpackItems(p, 2); } catch (x) {
          if (!(x instanceof PyError && x.pyType === 'TypeError')) throw x;
          const e = err('TypeError', 'object is not iterable');
          excOf(e).notes = [`Cannot convert dictionary update sequence element #${i} to a sequence`];
          throw e;
        }
        if (kv.length !== 2) throw err('ValueError', `dictionary update sequence element #${i} has length ${kv.length}; 2 is required`);
        dictSet(d, kv[0], kv[1]);
      }
    }
  }
  for (const k in kw) dictSet(d, k, kw[k]);
}
const DICT_M = {
  get: (d, a) => { nargs('get', a, 1, 2); const v = dictGet(d, a[0]); return v !== undefined ? v : a.length > 1 ? a[1] : null; },
  keys: (d, a) => { nargs('dict.keys', a, 0, 0); return new PyDictView(d, 'keys'); },
  values: (d, a) => { nargs('dict.values', a, 0, 0); return new PyDictView(d, 'values'); },
  items: (d, a) => { nargs('dict.items', a, 0, 0); return new PyDictView(d, 'items'); },
  pop: (d, a) => {
    nargs('pop', a, 1, 2);
    const v = dictGet(d, a[0]);
    if (v === undefined) { if (a.length > 1) return a[1]; throw keyError(a[0]); }
    dictDel(d, a[0]);
    return v;
  },
  popitem: (d, a) => {
    nargs('dict.popitem', a, 0, 0);
    if (!d.m.size) throw keyError('popitem(): dictionary is empty');
    let last;
    for (const k of d.m.keys()) last = k;
    const e = d.m.get(last), pair = new PyTuple([e[0], e[1]]);
    d.m.delete(last);
    return pair;
  },
  setdefault: (d, a) => {
    nargs('setdefault', a, 1, 2);
    const v = dictGet(d, a[0]);
    if (v !== undefined) return v;
    const dv = a.length > 1 ? a[1] : null;
    dictSet(d, a[0], dv);
    return dv;
  },
  update: (d, a, kw) => { dictUpdate(d, a, kw, 'update'); return null; },
  clear: (d, a) => { nargs('dict.clear', a, 0, 0); d.m.clear(); if (d.m.hc) d.m.hc.clear(); return null; },
  copy: (d, a) => { nargs('dict.copy', a, 0, 0); return dictCopy(d); },
  fromkeys: (d, a) => dictFromKeys(typeOf(d), a),
  __reversed__: d => { const ks = [...d.m.values()].map(e => e[0]).reverse(); let i = 0; return new PyIter(() => (i < ks.length ? ks[i++] : DONE), 'dict_reversekeyiterator'); },
};
function dictFromKeys(cls, a) {
  nargs('fromkeys', a, 1, 2);
  const v = a.length > 1 ? a[1] : null;
  const d = cls === T.dict ? new PyDict() : callValue(cls, [], null);
  const next = getIter(a[0]);
  for (let k = next(); k !== DONE; k = next()) { if (d instanceof PyDict && !d.cls) dictSet(d, k, v); else setItem(d, k, v); }
  return d;
}
const VIEW_M = {
  isdisjoint: (v, a) => { nargs('dict_keys.isdisjoint', a, 1, 1); const next = getIter(a[0]); for (let x = next(); x !== DONE; x = next()) if (contains(v, x)) return false; return true; },
};
// ----- sets -----
const setArg = v => (v instanceof PySet ? v : setFrom(v, false));
const SET_M = {
  add: (s, a) => { nargs('set.add', a, 1, 1); setAdd(s, a[0]); return null; },
  remove: (s, a) => { nargs('set.remove', a, 1, 1); if (!setDiscard(s, a[0])) throw keyError(a[0]); return null; },
  discard: (s, a) => { nargs('set.discard', a, 1, 1); setDiscard(s, a[0]); return null; },
  pop: (s, a) => { nargs('set.pop', a, 0, 0); return setPop(s); },
  clear: (s, a) => { nargs('set.clear', a, 0, 0); setClear(s); return null; },
  copy: s => setCopy(s, s.frozen),
  update: (s, a) => { for (const o of a) setUpdate(s, o); return null; },
  union: (s, a) => { const r = setCopy(s, s.frozen); for (const o of a) setUpdate(r, o); return r; },
  intersection: (s, a) => { let r = setCopy(s, s.frozen); for (const o of a) r = setIntersect(r, o, s.frozen); return r; },
  intersection_update: (s, a) => {
    let r = s;
    for (const o of a) r = setIntersect(r, o, false);
    if (r !== s) { setClear(s); setMerge(s, r); }
    return null;
  },
  difference: (s, a) => {
    if (!a.length) return setCopy(s, s.frozen);
    const r = setDifference(s, a[0], s.frozen);
    for (let i = 1; i < a.length; i++) setDiffUpdate(r, a[i]);
    return r;
  },
  difference_update: (s, a) => { for (const o of a) setDiffUpdate(s, o); return null; },
  symmetric_difference: (s, a) => { const r = setFrom(a[0], s.frozen); setSymDiffUpdate(r, s); return r; },
  symmetric_difference_update: (s, a) => { nargs('set.symmetric_difference_update', a, 1, 1); setSymDiffUpdate(s, a[0] instanceof PySet ? a[0] : setFrom(a[0], false)); return null; },
  issubset: (s, a) => { const o = a[0] instanceof PySet ? a[0] : setIntersect(s, a[0], false); return s.m.size <= o.m.size && setSubset(s, o); },
  issuperset: (s, a) => { const o = setArg(a[0]); return setSubset(o, s); },
  isdisjoint: (s, a) => {
    const next = getIter(a[0]);
    for (let x = next(); x !== DONE; x = next()) if (s.m.has(skey(s.m, x, false))) return false;
    return true;
  },
};
const FROZENSET_M = {};
for (const k of ['copy', 'union', 'intersection', 'difference', 'symmetric_difference', 'issubset', 'issuperset', 'isdisjoint']) FROZENSET_M[k] = SET_M[k];
for (const [type, tbl] of [['set', SET_M], ['frozenset', FROZENSET_M]]) for (const k of ['symmetric_difference', 'issubset', 'issuperset', 'isdisjoint']) {
  const f = tbl[k], name = `${type}.${k}`;
  tbl[k] = (s, a) => { nargs(name, a, 1, 1); return f(s, a); };
}
// ----- numbers -----
function intToBytes(v, a, kw) {
  const [lenA, order, signedA] = getArgs('to_bytes', a, kw, ['length', 'byteorder', 'signed']);
  const len = lenA === undefined ? 1 : sizeArg(lenA, 'Python int too large to convert to C ssize_t'), little = order === 'little';
  if (len < 0) throw err('ValueError', 'length argument must be non-negative');
  if (len > 4e6) throw err('MemoryError', 'that would be way too long!');
  if (order !== undefined && order !== 'big' && order !== 'little') throw err('ValueError', "byteorder must be either 'little' or 'big'");
  const signed = signedA !== undefined && truthy(signedA);
  let x = toBig(v);
  if (x < 0n && !signed) throw err('OverflowError', "can't convert negative int to unsigned");
  if (x < 0n) x += 1n << BigInt(8 * len);
  const out = [];
  for (let i = 0; i < len; i++) { out.push(Number(x & 255n)); x >>= 8n; }
  if (x !== 0n || (signed && toBig(v) >= 0n && len > 0 && out[len - 1] >= 128) || (signed && toBig(v) < 0n && len > 0 && out[len - 1] < 128)) throw err('OverflowError', 'int too big to convert');
  return new PyBytes(little ? out : out.reverse(), false);
}
function intFromBytes(cls, a, kw) {
  const [b, order, signedA] = getArgs('from_bytes', a, kw, ['bytes', 'byteorder', 'signed'], 1);
  if (order !== undefined) reqStr(order, "from_bytes() argument 'byteorder'");
  if (order !== undefined && order !== 'big' && order !== 'little') throw err('ValueError', "byteorder must be either 'little' or 'big'");
  const raw = plain(b);
  if (!(raw instanceof PyBytes || Array.isArray(raw) || raw instanceof PyTuple || (raw !== null && typeof raw === 'object' && hasAttr(raw, '__iter__')))) throw err('TypeError', `cannot convert '${typeName(b)}' object to bytes`);
  const arr = bytesOf(raw instanceof PyBytes ? raw : toArray(raw)), little = order === 'little';
  let x = 0n;
  const seq = little ? arr.slice().reverse() : arr;
  for (const c of seq) x = (x << 8n) | BigInt(c);
  if (signedA !== undefined && truthy(signedA) && arr.length && seq[0] >= 128) x -= 1n << BigInt(8 * arr.length);
  return x;
}
function floatRatio(x) {
  if (!Number.isFinite(x)) throw err(Number.isNaN(x) ? 'ValueError' : 'OverflowError', `cannot convert ${Number.isNaN(x) ? 'NaN' : 'Infinity'} to integer ratio`);
  let [m, e] = floatParts(x);
  if (m === 0n) return [0n, 1n];
  while ((m & 1n) === 0n) { m >>= 1n; e++; }
  return e >= 0 ? [m << BigInt(e), 1n] : [m, 1n << BigInt(-e)];
}
function floatHex(x) {
  if (Number.isNaN(x)) return 'nan';
  if (!Number.isFinite(x)) return x > 0 ? 'inf' : '-inf';
  const sign = x < 0 || Object.is(x, -0) ? '-' : '';
  if (x === 0) return sign + '0x0.0p+0';
  F64.setFloat64(0, x);
  const hi = F64.getUint32(0), lo = F64.getUint32(4), be = (hi >>> 20) & 0x7ff;
  const frac = ((hi & 0xfffff).toString(16).padStart(5, '0') + lo.toString(16).padStart(8, '0'));
  const e = be ? be - 1023 : -1022;
  return `${sign}0x${be ? 1 : 0}.${frac}p${e < 0 ? '' : '+'}${e}`;
}
function floatFromHex(a) {
  nargs('float.fromhex', a, 1, 1);
  if (typeof plain(a[0]) !== 'string') throw err('TypeError', 'bad argument type for built-in operation');
  const t = plain(a[0]).trim().toLowerCase();
  const m = /^([+-])?(?:0x)?([0-9a-f]*)(?:\.([0-9a-f]*))?(?:p([+-]?\d+))?$/.exec(t);
  if (/^[+-]?inf(inity)?$/.test(t)) return t[0] === '-' ? -Infinity : Infinity;
  if (/^[+-]?nan$/.test(t)) return NaN;
  if (!m || (!m[2] && !m[3])) throw err('ValueError', 'invalid hexadecimal floating-point string');
  const digits = (m[2] || '') + (m[3] || '');
  let v = 0;
  for (const c of digits) v = v * 16 + parseInt(c, 16);
  v *= Math.pow(2, (m[4] ? +m[4] : 0) - 4 * (m[3] || '').length);
  return m[1] === '-' ? -v : v;
}
const INT_M = {
  bit_length: v => BigInt(bitLen(toBig(v))),
  bit_count: v => { let x = absBig(toBig(v)), c = 0; while (x) { c += x & 1n ? 1 : 0; x >>= 1n; } return BigInt(c); },
  to_bytes: (v, a, kw) => intToBytes(v, a, kw),
  from_bytes: (v, a, kw) => intFromBytes(T.int, a, kw),
  as_integer_ratio: v => new PyTuple([toBig(v), 1n]),
  conjugate: v => toBig(v),
  is_integer: () => true,
};
const FLOAT_M = {
  is_integer: x => Number.isInteger(x),
  as_integer_ratio: x => new PyTuple(floatRatio(x)),
  hex: x => floatHex(x),
  fromhex: (x, a) => floatFromHex(a),
  conjugate: x => x,
};
const COMPLEX_M = { conjugate: c => new PyComplex(c.re, -c.im) };
const RANGE_M = {
  count: (r, a) => { nargs('range.count', a, 1, 1); return contains(r, a[0]) ? (isIntLike(a[0]) ? 1n : seqCount(toArray(r), a[0])) : 0n; },
  index: (r, a) => {
    nargs('range.index', a, 1, 1);
    if (!contains(r, a[0])) throw err('ValueError', isIntLike(a[0]) ? 'range.index(x): x not in range' : 'sequence.index(x): x not in sequence');
    if (isIntLike(a[0])) return (toBig(a[0]) - r.start) / r.step;
    return seqIndex(toArray(r), a, 'list');
  },
};
// ----- bytes and bytearray: the str methods on latin-1 text -----
const toLatin = v => {
  if (v instanceof PyBytes) return latin1(v.a);
  if (isIntLike(v)) return String.fromCharCode(Number(toBig(v)) & 255);
  if (v instanceof PyTuple) return new PyTuple(v.items.map(toLatin));
  if (v === null || v === undefined) return v;
  throw err('TypeError', `a bytes-like object is required, not '${typeName(v)}'`);
};
const fromLatin = (s, mut) => new PyBytes(Array.from(s, c => c.charCodeAt(0)), mut);
function bytesVia(name, wrapResult) {
  return (b, a, kw) => {
    if (STR_M[name].length < 3) noKw(`${typeName(b)}.${name}`, kw);
    const r = STR_M[name](latin1(b.a), a.map(x => (typeof x === 'bigint' && !['center', 'ljust', 'rjust', 'zfill', 'expandtabs', 'split', 'rsplit', 'replace', 'find', 'rfind', 'index', 'rindex', 'count', 'startswith', 'endswith'].includes(name) ? x : x instanceof PyBytes || x instanceof PyTuple ? toLatin(x) : x)), kw);
    if (!wrapResult) return r;
    if (typeof r === 'string') return fromLatin(r, b.mut);
    if (Array.isArray(r)) return r.map(s => fromLatin(s, b.mut));
    if (r instanceof PyTuple) return new PyTuple(r.items.map(s => fromLatin(s, b.mut)));
    return r;
  };
}
const ASCII_PRED = {
  isdigit: /^[0-9]+$/, isalpha: /^[A-Za-z]+$/, isalnum: /^[A-Za-z0-9]+$/, isspace: /^[ \t\n\r\x0b\x0c]+$/,
};
const BYTES_M = {
  decode: (b, a, kw) => { const [enc, errs] = getArgs('decode', a, kw, ['encoding', 'errors']); return decodeBytes(b.a, enc, errs); },
  hex: (b, a) => { const sep = a.length ? pyStr(a[0]) : ''; return b.a.map(c => c.toString(16).padStart(2, '0')).join(sep); },
  fromhex: (b, a) => bytesFromHex(a[0], b.mut),
  join: (b, a) => {
    nargs('bytes.join', a, 1, 1);
    const out = [];
    toArray(a[0]).forEach((x, i) => {
      if (!(x instanceof PyBytes)) throw err('TypeError', `sequence item ${i}: expected a bytes-like object, ${typeName(x)} found`);
      if (i) out.push(...b.a);
      out.push(...x.a);
    });
    return new PyBytes(out, b.mut);
  },
  upper: b => new PyBytes(b.a.map(c => (c >= 97 && c <= 122 ? c - 32 : c)), b.mut),
  lower: b => new PyBytes(b.a.map(c => (c >= 65 && c <= 90 ? c + 32 : c)), b.mut),
  isupper: b => b.a.some(c => c >= 65 && c <= 90) && !b.a.some(c => c >= 97 && c <= 122),
  islower: b => b.a.some(c => c >= 97 && c <= 122) && !b.a.some(c => c >= 65 && c <= 90),
  isascii: b => b.a.every(c => c < 128),
  count: (b, a) => { const s = latin1(b.a); return strCount(s, [toLatin(a[0]), ...a.slice(1)]); },
  find: (b, a) => BigInt(strFind(latin1(b.a), [toLatin(a[0]), ...a.slice(1)], 'find', false)),
  rfind: (b, a) => BigInt(strFind(latin1(b.a), [toLatin(a[0]), ...a.slice(1)], 'rfind', true)),
  index: (b, a) => { const i = strFind(latin1(b.a), [toLatin(a[0]), ...a.slice(1)], 'index', false); if (i < 0) throw err('ValueError', 'subsection not found'); return BigInt(i); },
  rindex: (b, a) => { const i = strFind(latin1(b.a), [toLatin(a[0]), ...a.slice(1)], 'rindex', true); if (i < 0) throw err('ValueError', 'subsection not found'); return BigInt(i); },
};
for (const k of ['split', 'rsplit', 'strip', 'lstrip', 'rstrip', 'replace', 'partition', 'rpartition', 'center', 'ljust', 'rjust', 'zfill', 'removeprefix', 'removesuffix', 'expandtabs', 'splitlines', 'title', 'capitalize', 'swapcase']) BYTES_M[k] = bytesVia(k, true);
for (const k of ['startswith', 'endswith']) BYTES_M[k] = bytesVia(k, false);
for (const k in ASCII_PRED) BYTES_M[k] = b => ASCII_PRED[k].test(latin1(b.a));
function bytesFromHex(s, mut) {
  const text = plain(s);
  if (typeof text !== 'string') throw err('TypeError', `fromhex() argument must be str or bytes-like, not ${typeName(s)}`);
  const t = text.replace(/\s+/g, ''), wrong = /^(?:\s*[0-9a-fA-F]{2})*\s*(?:[0-9a-fA-F](?=[^]))?/.exec(text)[0].length;
  if (/^[0-9a-fA-F]*$/.test(t) && t.length % 2) throw err('ValueError', 'fromhex() arg must contain an even number of hexadecimal digits');
  if (!/^([0-9a-fA-F]{2})*$/.test(t)) throw err('ValueError', `non-hexadecimal number found in fromhex() arg at position ${wrong}`);
  const out = [];
  for (let i = 0; i < t.length; i += 2) out.push(parseInt(t.slice(i, i + 2), 16));
  return new PyBytes(out, mut);
}
const byteArg = v => { const b = toIndex(v); if (b === null) throw err('TypeError', `'${typeName(v)}' object cannot be interpreted as an integer`); if (b < 0n || b > 255n) throw err('ValueError', 'byte must be in range(0, 256)'); return Number(b); };
const BYTEARRAY_M = Object.assign({}, BYTES_M, {
  append: (b, a) => { nargs('bytearray.append', a, 1, 1); b.a.push(byteArg(a[0])); return null; },
  extend: (b, a) => { nargs('bytearray.extend', a, 1, 1); for (const x of bytesOf(a[0])) b.a.push(x); return null; },
  pop: (b, a) => {
    if (!b.a.length) throw err('IndexError', 'pop from empty bytearray');
    let i = a.length ? idxArg(a[0]) : b.a.length - 1;
    if (i < 0) i += b.a.length;
    if (i < 0 || i >= b.a.length) throw err('IndexError', 'pop index out of range');
    return BigInt(b.a.splice(i, 1)[0]);
  },
  insert: (b, a) => { let i = idxArg(a[0]); if (i < 0) i = Math.max(0, i + b.a.length); b.a.splice(Math.min(i, b.a.length), 0, byteArg(a[1])); return null; },
  remove: (b, a) => { const i = b.a.indexOf(byteArg(a[0])); if (i < 0) throw err('ValueError', 'value not found in bytearray'); b.a.splice(i, 1); return null; },
  reverse: b => { b.a.reverse(); return null; },
  clear: b => { b.a.length = 0; return null; },
  copy: b => new PyBytes(b.a.slice(), true),
});
// ----- generators and iterators -----
const GEN_M = {
  send: (g, a) => { nargs('generator.send', a, 1, 1); return genSend(g, a[0]); },
  throw: (g, a) => {
    nargs('throw', a, 1, 3);
    let v = a[0];
    if (v instanceof PyClass) v = callValue(v, a.length > 1 && a[1] !== null ? [a[1]] : [], null);
    if (!(v instanceof PyInstance && isSubclass(v.cls, T.BaseException))) throw err('TypeError', 'exceptions must be classes or instances deriving from BaseException, not ' + typeName(v));
    return genThrow(g, pyErrOf(v, CTX.line));
  },
  close: g => genClose(g),
};
const AGEN_M = {
  __aiter__: g => g,
  __anext__: g => agenAwait(g, 0, null, '__anext__'),
  asend: (g, a) => { nargs('async_generator.asend', a, 1, 1); return agenAwait(g, 0, a[0], 'asend'); },
  athrow: (g, a) => {
    nargs('athrow', a, 1, 3);
    let v = a[0];
    if (v instanceof PyClass) v = callValue(v, a.length > 1 && a[1] !== null ? [a[1]] : [], null);
    if (!(v instanceof PyInstance && isSubclass(v.cls, T.BaseException))) throw err('TypeError', 'exceptions must be classes or instances deriving from BaseException, not ' + typeName(v));
    return agenAwait(g, 1, pyErrOf(v, CTX.line), 'athrow');
  },
  aclose: g => new PyGen(null, g.env, 'coro', () => agenClose(g), 'aclose'),
};
// The method table of a built-in value, or null.
// A method whose JavaScript looks at the object alone takes no arguments.
for (const [type, tbl] of Object.entries({ str: STR_M, int: INT_M, float: FLOAT_M, complex: COMPLEX_M, frozenset: FROZENSET_M, set: SET_M, bytes: BYTES_M, bytearray: BYTEARRAY_M, generator: GEN_M })) {
  for (const k in tbl) { const f = tbl[k]; if (f.length < 2 && k[0] !== '_') tbl[k] = (v, a) => { if (a && a.length) nargs(`${type}.${k}`, a, 0, 0); return f(v); }; }
}
function methodsOf(v) {
  switch (typeof v) {
    case 'string': return STR_M;
    case 'bigint': case 'boolean': return INT_M;
    case 'number': return FLOAT_M;
  }
  if (v === null || v === undefined) return null;
  if (Array.isArray(v)) return LIST_M;
  if (v instanceof PyDict) return DICT_M;
  if (v instanceof PySet) return v.frozen ? FROZENSET_M : SET_M;
  if (v instanceof PyTuple) return TUPLE_M;
  if (v instanceof PyGen) return v.kind === 'agen' ? AGEN_M : GEN_M;
  if (v instanceof PyBytes) return v.mut ? BYTEARRAY_M : BYTES_M;
  if (v instanceof PyDictView) return VIEW_M;
  if (v instanceof PyRange) return RANGE_M;
  if (v instanceof PyComplex) return COMPLEX_M;
  return null;
}
