
// ===================== Tokenizer =====================
const KEYWORDS = new Set(['False', 'None', 'True', 'and', 'as', 'assert', 'async', 'await', 'break', 'class', 'continue', 'def', 'del', 'elif', 'else', 'except', 'finally', 'for', 'from', 'global', 'if', 'import', 'in', 'is', 'lambda', 'nonlocal', 'not', 'or', 'pass', 'raise', 'return', 'try', 'while', 'with', 'yield']);
const OPS3 = ['**=', '//=', '>>=', '<<=', '...'];
const OPS2 = ['**', '//', '==', '!=', '<=', '>=', '+=', '-=', '*=', '/=', '%=', '&=', '|=', '^=', '@=', '->', '<<', '>>', ':=', '<>'];
const OPS1 = '+-*/%<>=()[]{},:.;@&|^~!';
const NUM_RE = /0[xX][0-9a-fA-F_]+|0[oO][0-7_]+|0[bB][01_]+|(?:\d[\d_]*\.?[\d_]*|\.\d[\d_]*)(?:[eE][+-]?\d[\d_]*)?/y;
// A name in the source: the letters and digits of every language. The second pattern is slow, so it is only used where it is needed.
const WORD_RE = /[A-Za-z_][A-Za-z0-9_]*/y, WORD_ANY_RE = /[\p{XID_Start}_]\p{XID_Continue}*/uy;
function wordAt(src, pos) {
  WORD_RE.lastIndex = pos;
  let m = WORD_RE.exec(src);
  if (src.charCodeAt(pos + (m ? m[0].length : 0)) > 127) { WORD_ANY_RE.lastIndex = pos; m = WORD_ANY_RE.exec(src); }
  return m ? m[0] : '';
}
// Signs that come with text copied from a book or a web page, and what Python has for them.
const LOOKALIKES = {
  '×': '*', '·': '*', '⋅': '*', '∗': '*', '＊': '*', '÷': '/', '∕': '/', '／': '/', '–': '-', '—': '-', '−': '-', '‐': '-', '－': '-', '＋': '+', '≤': '<=', '⩽': '<=', '≥': '>=', '⩾': '>=', '≠': '!=', '＝': '=', '＜': '<', '＞': '>',
  '（': '(', '）': ')', '［': '[', '］': ']', '｛': '{', '｝': '}', '，': ',', '、': ',', '；': ';', '：': ':', '．': '.', '…': '...', '％': '%', '＃': '#', '²': '** 2', '³': '** 3', '＂': '"', '＇': "'", '«': '"', '»': '"', '„': '"', '´': "'",
};
function strangeChar(c) { // the text of the error for a character that cannot stand in a program
  const code = 'U+' + c.codePointAt(0).toString(16).toUpperCase().padStart(4, '0');
  if (!/[^\p{C}\p{Z}]/u.test(c)) return `invalid non-printable character ${code}`;
  return `invalid character '${c}' (${code})${LOOKALIKES[c] ? ` — write ${LOOKALIKES[c]} instead` : ''}`;
}
const AUG_OPS = new Set(['+=', '-=', '*=', '/=', '//=', '%=', '**=', '&=', '|=', '^=', '<<=', '>>=', '@=']);
const CMP_OPS = new Set(['<', '>', '==', '>=', '<=', '!=']);
// A few names for \N{...} escapes (Python knows every Unicode name; these are the ones people use).
const UNI_NAMES = {
  'BULLET': '•', 'DEGREE SIGN': '°', 'EM DASH': '—', 'EN DASH': '–', 'HORIZONTAL ELLIPSIS': '…', 'NO-BREAK SPACE': ' ',
  'MULTIPLICATION SIGN': '×', 'DIVISION SIGN': '÷', 'PLUS-MINUS SIGN': '±', 'INFINITY': '∞', 'SQUARE ROOT': '√',
  'NOT EQUAL TO': '≠', 'LESS-THAN OR EQUAL TO': '≤', 'GREATER-THAN OR EQUAL TO': '≥', 'ALMOST EQUAL TO': '≈',
  'GREEK SMALL LETTER PI': 'π', 'GREEK SMALL LETTER ALPHA': 'α', 'GREEK SMALL LETTER BETA': 'β', 'GREEK SMALL LETTER THETA': 'θ',
  'GREEK CAPITAL LETTER DELTA': 'Δ', 'GREEK CAPITAL LETTER SIGMA': 'Σ', 'GREEK CAPITAL LETTER OMEGA': 'Ω', 'MICRO SIGN': 'µ',
  'COPYRIGHT SIGN': '©', 'REGISTERED SIGN': '®', 'TRADE MARK SIGN': '™', 'EURO SIGN': '€', 'POUND SIGN': '£', 'YEN SIGN': '¥',
  'CENT SIGN': '¢', 'SECTION SIGN': '§', 'PILCROW SIGN': '¶', 'MIDDLE DOT': '·', 'CHECK MARK': '✓', 'HEAVY CHECK MARK': '✔',
  'BALLOT X': '✗', 'BLACK STAR': '★', 'WHITE STAR': '☆', 'BLACK HEART SUIT': '♥', 'SNOWMAN': '☃', 'WHITE SMILING FACE': '☺',
  'RIGHTWARDS ARROW': '→', 'LEFTWARDS ARROW': '←', 'UPWARDS ARROW': '↑', 'DOWNWARDS ARROW': '↓', 'FULL BLOCK': '█',
  'LIGHT SHADE': '░', 'BOX DRAWINGS LIGHT HORIZONTAL': '─', 'BOX DRAWINGS LIGHT VERTICAL': '│',
  'LATIN SMALL LETTER E WITH ACUTE': 'é', 'LATIN SMALL LETTER A WITH GRAVE': 'à', 'LATIN SMALL LETTER N WITH TILDE': 'ñ',
  'LATIN SMALL LETTER SHARP S': 'ß', 'GRINNING FACE': '😀', 'THUMBS UP SIGN': '👍', 'FIRE': '🔥',
  'SPARKLES': '✨', 'PARTY POPPER': '🎉', 'ROCKET': '🚀', 'RED APPLE': '🍎', 'ROBOT FACE': '🤖',
  'SPACE': ' ', 'LINE FEED': '\n', 'CHARACTER TABULATION': '\t', 'NULL': '\0', 'SNAKE': '🐍', 'HEAVY BLACK HEART': '❤',
};

// Backslash escapes in a str or bytes literal (not raw). Bytes come back as an array of numbers.
function decodeEscapes(s, isBytes, line) {
  const bad = what => err('SyntaxError', `(unicode error) can't decode ${what}`, line);
  let out = '';
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (c !== '\\') {
      if (isBytes && c.charCodeAt(0) > 127) throw err('SyntaxError', 'bytes can only contain ASCII literal characters', line);
      out += c; continue;
    }
    const d = s[++i];
    switch (d) {
      case '\n': break;
      case 'n': out += '\n'; break;
      case 't': out += '\t'; break;
      case 'r': out += '\r'; break;
      case '\\': out += '\\'; break;
      case "'": out += "'"; break;
      case '"': out += '"'; break;
      case 'a': out += '\x07'; break;
      case 'b': out += '\b'; break;
      case 'f': out += '\f'; break;
      case 'v': out += '\v'; break;
      case 'x': {
        const h = s.substr(i + 1, 2);
        if (!/^[0-9a-fA-F]{2}$/.test(h)) throw bad('a truncated \\xXX escape');
        out += String.fromCharCode(parseInt(h, 16)); i += 2; break;
      }
      case 'u': case 'U': {
        if (isBytes) { out += '\\' + d; break; }
        const len = d === 'u' ? 4 : 8, h = s.substr(i + 1, len);
        if (!new RegExp(`^[0-9a-fA-F]{${len}}$`).test(h)) throw bad(`a truncated \\${d} escape`);
        const cp = parseInt(h, 16);
        if (cp > 0x10ffff) throw bad('an illegal Unicode character');
        out += String.fromCodePoint(cp); i += len; break;
      }
      case 'N': {
        if (isBytes) { out += '\\N'; break; }
        const m = /^\{([^}]*)\}/.exec(s.slice(i + 1));
        if (!m) throw bad('a malformed \\N character escape');
        const ch = UNI_NAMES[m[1].toUpperCase()];
        if (ch === undefined) throw bad(`the character name '${m[1]}' (this game knows only common names)`);
        out += ch; i += m[0].length; break;
      }
      default:
        if (d >= '0' && d <= '7') {
          let j = i, v = 0;
          while (j < s.length && j < i + 3 && s[j] >= '0' && s[j] <= '7') v = v * 8 + (s.charCodeAt(j++) - 48);
          out += String.fromCharCode(v); i = j - 1; break;
        }
        out += '\\' + (d === undefined ? '' : d);
    }
  }
  if (!isBytes) return out;
  const arr = [];
  for (let i = 0; i < out.length; i++) arr.push(out.charCodeAt(i) & 255);
  return arr;
}

// The source as the tokenizer reads it: \n line ends, and outside strings tabs as 4 spaces, no-break spaces as spaces and curly
// quotes, which phones type, as plain ones. A string between plain quotes keeps its characters: print("“Hi”")
// Every length stays the same except line ends and tabs, so the debugger finds an expression's place in this text.
const PLAIN = { '\t': '    ', '\u00a0': ' ', '“': '"', '”': '"', '‘': "'", '’': "'" };
function tidySource(src) {
  src = String(src).replace(/\r\n?/g, '\n');
  return /[\t\u00a0“”‘’]/.test(src) ? tidyCode(src) : src;
}
function tidyCode(s) {
  const n = s.length, plain = c => PLAIN[c] || c;
  // Code from i on, in an f-string's braces up to the } that closes them. Gives the text and where it ends.
  const code = (i, braces) => {
    let out = '', depth = 0;
    while (i < n) {
      const c = s[i], p = plain(c);
      if (p === '"' || p === "'") { const r = (c === p && string(i, false)) || string(i, true) || rest(i); out += r[0]; i = r[1]; continue; }
      if (c === '#' && !braces) { const r = rest(i); out += r[0]; i = r[1]; continue; }
      if (braces && '([{'.includes(c)) depth++;
      if (braces && ')]}'.includes(c) && depth-- === 0) return [out, i];
      out += p; i++;
    }
    return braces ? null : [out, i];
  };
  // A string from its first quote on. loose: curly quotes begin or end it, and those in it become plain, too.
  const string = (i, loose) => {
    const q = plain(s[i]), ends = c => c === q || (loose && PLAIN[c] === q), triple = ends(s[i + 1]) && ends(s[i + 2]), w = triple ? 3 : 1;
    const isF = /(?:^|[^A-Za-z0-9_])(?:f|rf|fr)$/i.test(s.slice(Math.max(0, i - 3), i));
    const inside = c => (loose && '“”‘’'.includes(c) ? PLAIN[c] : c);
    let out = q.repeat(w), j = i + w;
    while (j < n && (triple || s[j] !== '\n')) {
      const c = s[j];
      if (ends(c) && (!triple || (ends(s[j + 1]) && ends(s[j + 2])))) return [out + q.repeat(w), j + w];
      if (c === '\\' && j + 1 < n) { out += c + inside(s[j + 1]); j += 2; continue; }
      if (isF && c === '{' && s[j + 1] === '{') { out += '{{'; j += 2; continue; }
      if (isF && c === '{') { const r = code(j + 1, true); if (!r) return null; out += c + r[0]; j = r[1]; if (s[j] === '}') { out += '}'; j++; } continue; }
      out += inside(c); j++;
    }
    return null;
  };
  const rest = i => { const j = s.indexOf('\n', i); return [s.slice(i, j < 0 ? n : j), j < 0 ? n : j]; }; // a comment, or a string without an end
  return code(0, false)[0];
}
function tokenize(src) {
  src = tidySource(src);
  if (!src.endsWith('\n')) src += '\n';
  const toks = [], indents = [0], brackets = [];
  const n = src.length;
  let pos = 0, line = 1, lineStart = true, ts = 0; // ts: where the token being read starts
  // p and q: where a token starts and ends in the tidied source (the debugger uses them to find an expression in the code)
  const add = (type, value, ln = line) => toks.push({ type, value, line: ln, p: ts, q: pos });
  const syntax = (msg, ln = line) => err('SyntaxError', msg, ln);
  const unterminated = ln => err('SyntaxError', 'unterminated string literal (a closing quote is missing)', ln);

  // Skips a string inside an f-string's {...}, which may use the same quotes (Python 3.12+).
  function skipNested() {
    const q = src[pos], triple = src.substr(pos, 3) === q + q + q;
    pos += triple ? 3 : 1;
    for (;;) {
      if (pos >= n) throw unterminated(line);
      const c = src[pos];
      if (c === '\\') { pos += 2; continue; }
      if (triple ? src.substr(pos, 3) === q + q + q : c === q) { pos += triple ? 3 : 1; return; }
      if (c === '\n') { if (!triple) throw unterminated(line); line++; }
      pos++;
    }
  }
  function readString(prefix) {
    const q = src[pos], triple = src.substr(pos, 3) === q + q + q, startLine = line;
    const raw = prefix.includes('r'), isF = prefix.includes('f'), isB = prefix.includes('b');
    pos += triple ? 3 : 1;
    const start = pos;
    let depth = 0, body;
    for (;;) {
      if (pos >= n) throw depth > 0 ? err('SyntaxError', "f-string: '{' was never closed", startLine) : unterminated(startLine);
      const c = src[pos];
      if (depth > 0) { // inside an f-string's {...}
        if (c === '"' || c === "'") {
          const at = pos, now = line;
          // The quote that should have ended the f-string begins a text in the {...} that has no end: the } is missing.
          try { skipNested(); } catch (x) { throw src.startsWith(src.slice(start - (triple ? 3 : 1), start), at) ? err('SyntaxError', "f-string: expecting '}' — a closing } is missing", now) : x; }
          continue;
        }
        if (c === '{' || c === '[' || c === '(') depth++;
        else if (c === '}' || c === ']' || c === ')') depth--;
        else if (c === '\n') line++;
        pos++; continue;
      }
      if (triple ? src.substr(pos, 3) === q + q + q : c === q) { body = src.slice(start, pos); pos += triple ? 3 : 1; break; }
      if (c === '\n') { if (!triple) throw unterminated(startLine); line++; }
      if (c === '\\') { if (src[pos + 1] === '\n') line++; pos += 2; continue; }
      if (isF && c === '{') {
        if (src[pos + 1] === '{') { pos += 2; continue; }
        depth = 1;
      } else if (isF && c === '}' && src[pos + 1] === '}') { pos += 2; continue; }
      pos++;
    }
    if (isF) add('FSTR', { text: body, raw, at: start }, startLine);
    else if (isB) add('BYTES', raw ? Array.from(body, ch => ch.charCodeAt(0) & 255) : decodeEscapes(body, true, startLine), startLine);
    else add('STR', raw ? body : decodeEscapes(body, false, startLine), startLine);
  }

  while (pos < n) {
    if (lineStart) {
      lineStart = false;
      let col = 0, p = pos;
      while (p < n && (src[p] === ' ' || src[p] === '\f')) { if (src[p] === ' ') col++; p++; }
      if (p >= n) { pos = p; break; }
      if (src[p] === '\n' || src[p] === '#') {
        while (p < n && src[p] !== '\n') p++;
        pos = p + 1; line++; lineStart = true; continue;
      }
      if (src[p] === '\\' && src[p + 1] === '\n') { pos = p; } // a continuation line starting a line: no indentation change
      else {
        const top = indents[indents.length - 1];
        if (col > top) { indents.push(col); add('INDENT', col); }
        else if (col < top) {
          while (col < indents[indents.length - 1]) { indents.pop(); add('DEDENT', col); }
          if (col !== indents[indents.length - 1]) throw err('IndentationError', 'unindent does not match any outer indentation level', line);
        }
        pos = p;
        continue;
      }
    }
    ts = pos;
    const ch = src[pos];
    if (ch === '\n') {
      if (brackets.length === 0) { add('NEWLINE', ''); lineStart = true; }
      pos++; line++;
      continue;
    }
    if (ch === ' ' || ch === '\f') { pos++; continue; }
    if (ch === '#') { while (pos < n && src[pos] !== '\n') pos++; continue; }
    if (ch === '\\') {
      if (pos + 2 >= n) throw syntax('unexpected EOF while parsing (the \\ at the end joins the next line, but there is none)');
      if (src[pos + 1] === '\n') { pos += 2; line++; continue; }
      throw syntax('unexpected character after line continuation character');
    }
    if ((ch >= '0' && ch <= '9') || (ch === '.' && src[pos + 1] >= '0' && src[pos + 1] <= '9')) {
      NUM_RE.lastIndex = pos;
      const text = NUM_RE.exec(src)[0];
      pos += text.length;
      if (text.includes('_') && (/^0[xob]/i.test(text) ? /__|_$/ : /__|_$|_\.|\._|_e|e[+-]?_/i).test(text)) throw syntax(`invalid number '${text}' — a _ may only stand between two digits`);
      const clean = text.replace(/_/g, '');
      if ((src[pos] === 'j' || src[pos] === 'J') && !/[A-Za-z0-9_]/.test(src[pos + 1] || '') && !/^0[xob]/i.test(clean)) {
        pos++;
        add('IMAG', parseFloat(clean));
        continue;
      }
      const after = wordAt(src, pos);
      if (after && !KEYWORDS.has(after))
        throw syntax(`invalid number '${text}${after}' — did you forget a * between ${text} and ${after}?`);
      if (/^0[xob]/i.test(clean)) {
        if (clean.length < 3) throw syntax(`invalid number '${text}'`);
        add('NUM', BigInt(clean));
      } else if (/[.eE]/.test(clean)) add('NUM', parseFloat(clean));
      else {
        if (clean.length > 1 && clean[0] === '0' && /[1-9]/.test(clean)) throw syntax('leading zeros in numbers are not allowed (write 7 instead of 07)');
        add('NUM', BigInt(clean));
      }
      continue;
    }
    const word = wordAt(src, pos);
    if (word) {
      const nx = src[pos + word.length];
      if ((nx === '"' || nx === "'") && /^(?:[rRuUbBfF]|[rR][fFbB]|[fFbB][rR])$/.test(word)) {
        pos += word.length;
        readString(word.toLowerCase());
        continue;
      }
      pos += word.length;
      add(KEYWORDS.has(word) ? 'KW' : 'NAME', /[^\x00-\x7f]/.test(word) ? word.normalize('NFKC') : word); // ô typed as o + ^ is the same letter
      continue;
    }
    if (ch === '"' || ch === "'") { readString(''); continue; }
    let op = null;
    const s3 = src.substr(pos, 3), s2 = src.substr(pos, 2);
    if (OPS3.includes(s3)) op = s3; else if (OPS2.includes(s2)) op = s2; else if (OPS1.includes(ch)) op = ch;
    if (!op) {
      if (ch === '$' || ch === '?' || ch === '`') throw syntax(`invalid character '${ch}' — Python doesn't use it`);
      throw syntax(strangeChar(String.fromCodePoint(src.codePointAt(pos))));
    }
    if (s2 === '&&' || s2 === '||') throw syntax(`invalid syntax — Python writes '${s2 === '&&' ? 'and' : 'or'}', not '${s2}'`);
    if (op === '<>') throw syntax("invalid syntax — use != for 'not equal'");
    if (op === '!') throw syntax("invalid syntax — Python uses 'not' (and != for 'not equal'), not '!'");
    if ('([{'.includes(op)) brackets.push({ ch: op, line });
    else if (')]}'.includes(op)) {
      const open = brackets.pop();
      const want = { ')': '(', ']': '[', '}': '{' }[op];
      if (!open) throw syntax(`unmatched '${op}' — there is no opening bracket for it`);
      if (open.ch !== want) throw syntax(`closing bracket '${op}' does not match opening bracket '${open.ch}'${open.line !== line ? ' on line ' + open.line : ''}`);
    }
    pos += op.length;
    add('OP', op);
  }
  if (brackets.length) { const b = brackets[brackets.length - 1]; throw err('SyntaxError', `'${b.ch}' was never closed`, b.line); }
  const last = toks[toks.length - 1];
  if (last && last.type !== 'NEWLINE' && last.type !== 'DEDENT') add('NEWLINE', '');
  while (indents.length > 1) { indents.pop(); add('DEDENT', 0); }
  add('EOF', '');
  return toks;
}

// ===================== f-strings =====================
// Finds the first top-level char in `stops`, skipping brackets and strings (which may hold escapes).
function scanTop(s, i, stops) {
  let depth = 0;
  for (; i < s.length; i++) {
    const d = s[i];
    if (d === '"' || d === "'") {
      const triple = s.substr(i, 3) === d + d + d;
      i += triple ? 3 : 1;
      while (i < s.length && !(triple ? s.substr(i, 3) === d + d + d : s[i] === d)) i += s[i] === '\\' ? 2 : 1;
      if (triple) i += 2;
      continue;
    }
    if ('([{'.includes(d)) depth++;
    else if (depth > 0 && ')]}'.includes(d)) depth--;
    else if (depth === 0 && stops(d, i)) return i;
  }
  return -1;
}
// at: where text starts in the source.
function parseFString(text, raw, line, at, fns, depth = 0) {
  if (depth > 2) throw err('SyntaxError', 'f-string: expressions nested too deeply', line);
  const parts = [];
  let i = 0, lit = '';
  const flush = () => { if (lit) { parts.push(raw ? lit : decodeEscapes(lit, false, line)); lit = ''; } };
  while (i < text.length) {
    const c = text[i];
    if (c === '\\' && !raw) {
      if (text[i + 1] === 'N' && text[i + 2] === '{') { const j = text.indexOf('}', i); lit += text.slice(i, j + 1); i = j + 1; continue; }
      lit += text.substr(i, 2); i += 2; continue;
    }
    if (c === '{') {
      if (text[i + 1] === '{') { lit += '{'; i += 2; continue; }
      const j = scanTop(text, i + 1, d => d === '}');
      if (j < 0) throw err('SyntaxError', "f-string: expecting '}'", line);
      const inner = text.slice(i + 1, j);
      let k = scanTop(inner, 0, (d, at) => d === ':' || (d === '!' && inner[at + 1] !== '='));
      if (k < 0) k = inner.length;
      let exprText = inner.slice(0, k), rest = inner.slice(k), conv = '', spec = '', specAt = k;
      if (rest[0] === '!') {
        conv = rest[1];
        if (!'rsa'.includes(conv || '?')) throw err('SyntaxError', "f-string: invalid conversion character (use !r, !s or !a)", line);
        const gap = /^\s*/.exec(rest.slice(2))[0].length;
        rest = rest.slice(2 + gap); specAt += 2 + gap;
        if (rest && rest[0] !== ':') throw err('SyntaxError', "f-string: expecting ':' or '}' after !" + conv, line);
      }
      if (rest[0] === ':') { spec = rest.slice(1); specAt++; }
      let selfDoc = '';
      const mEq = /^(.*[^=!<>])=(\s*)$/s.exec(exprText);
      if (mEq) { selfDoc = exprText; exprText = mEq[1]; if (!conv && !spec) conv = 'r'; }
      if (!exprText.trim()) throw err('SyntaxError', 'f-string: empty expression not allowed', line);
      if (selfDoc) lit += selfDoc;
      flush();
      parts.push({ e: parseExpressionText(exprText, line, at + i + 1, fns), conv,
        spec: spec.includes('{') ? parseFString(spec, raw, line, at + i + 1 + specAt, fns, depth + 1) : (raw ? spec : decodeEscapes(spec, false, line)) });
      i = j + 1;
    } else if (c === '}') {
      if (text[i + 1] === '}') { lit += '}'; i += 2; continue; }
      throw err('SyntaxError', "f-string: single '}' is not allowed", line);
    } else { lit += c; i++; }
  }
  flush();
  return parts;
}
function parseExpressionText(text, line, at, fns) {
  const inF = at !== undefined;
  let toks;
  try { toks = tokenize(`(${text}${inF ? '' : '\n'})`); } catch (x) { // eval('5 # five') works, f'{5 # five}' does not
    throw inF && x instanceof PyError && /^'\(' was never closed/.test(x.message) ? err('SyntaxError', "f-string: a comment (#) in {...} hides the closing }", line) : x;
  }
  for (const t of toks) { t.line = line; t.p += at - 1; t.q += at - 1; } // the ( added in front is not in the source
  // Nor is the ) at the end: an error calls it what the player sees there.
  toks[0].added = true;
  toks.findLast(t => t.type === 'OP' && t.value === ')').shown = at === undefined ? 'the end of the expression' : "'}'";
  const p = new Parser(toks);
  if (fns) p.fns = fns; // the functions around an f-string: await and yield may stand in it
  const e = p.parseStarList(true);
  if (p.tok.type !== 'NEWLINE' && p.tok.type !== 'EOF') throw err('SyntaxError', 'f-string: invalid expression', line);
  if (e.k === 'Comp' && e.kind === 'gen' && !text.trimStart().startsWith('(')) throw err('SyntaxError', `${inF ? 'f-string: ' : ''}a generator expression needs its own brackets: (x for x in y)`, line);
  // The brackets added around the text are not in the source: the expression is the text, without spaces at its ends.
  e.p = at + text.length - text.trimStart().length; e.q = at + text.trimEnd().length;
  return e;
}

// ===================== Parser =====================
// What makes a case match everything, so that nothing after it can: _ or a plain name.
function catchAll(p) {
  return p.p === 'wild' ? 'wildcard' : p.p === 'capture' ? `name capture '${p.name}'` : p.p === 'as' ? catchAll(p.pat) : p.p === 'or' ? catchAll(p.alts[p.alts.length - 1]) : null;
}
const unreachable = (all, line) => err('SyntaxError', `${all} makes remaining patterns unreachable`, line);
// The names that a pattern stores. No name twice, and the same names in every part of a | b.
function patternNames(p, line) {
  const names = [], bad = text => err('SyntaxError', text, line);
  const once = (list, x, text) => { if (list.includes(x)) throw bad(text); list.push(x); };
  const add = n => { if (n) once(names, n, `multiple assignments to name '${n}' in pattern`); }, inside = q => patternNames(q, line).forEach(add);
  if (p.p === 'capture' || p.p === 'star') add(p.name);
  else if (p.p === 'as') { inside(p.pat); add(p.name); }
  else if (p.p === 'seq') {
    if (p.items.filter(x => x.p === 'star').length > 1) throw bad('multiple starred names in sequence pattern');
    p.items.forEach(inside);
  } else if (p.p === 'map') {
    const keys = [];
    for (const k of p.keys) if (k.k === 'Num' || k.k === 'Str' || k.k === 'Const') once(keys, typeof k.v === 'string' ? 's' + k.v : k.v === null ? 'None' : Number(k.v), `mapping pattern checks duplicate key (${pyRepr(k.v)})`);
    p.pats.forEach(inside); add(p.rest);
  } else if (p.p === 'class') {
    const given = [];
    for (const k of p.kwargs) once(given, k.name, `attribute name repeated in class pattern: ${k.name}`);
    p.args.forEach(inside); p.kwargs.forEach(k => inside(k.pat));
  } else if (p.p === 'or') {
    const all = p.alts.map(a => patternNames(a, line));
    if (all.some(a => a.length !== all[0].length || a.some(n => !all[0].includes(n)))) throw bad('alternative patterns bind different names');
    all[0].forEach(add);
  }
  return names;
}
// Marks the nodes that hold a yield or an await (not counting nested functions and classes),
// so a generator runs only those parts step by step.
const SCOPE_KINDS = new Set(['Def', 'Lambda', 'Class', 'Comp']);
function markYields(node) {
  if (!node || typeof node !== 'object') return false;
  if (Array.isArray(node)) { let any = false; for (const x of node) if (markYields(x)) any = true; return any; }
  if (node.k === 'Yield' || node.k === 'YieldFrom' || node.k === 'Await') { markYields(node.e); node.y = true; return true; }
  if (node.k === 'Comp') { // [x async for x in ...] or [await f(x) for x in ...] runs as part of the coroutine
    let any = false;
    for (const g of node.gens) { if (g.isAsync) any = true; if (markYields(g.iter)) any = true; if (markYields(g.ifs)) any = true; }
    if (markYields(node.elt)) any = true;
    if (node.value && markYields(node.value)) any = true;
    if (node.kind === 'gen') any = markYields(node.gens[0].iter); // the rest runs later, in a generator of its own
    if (any) node.y = true;
    return any;
  }
  if (SCOPE_KINDS.has(node.k)) { // only what is worked out outside the new function or class
    const P = node.params || {};
    const any = [node.decorators, node.bases, node.keywords, P.args, P.kwonly].map(markYields).includes(true);
    if (any) node.y = true;
    return any;
  }
  let any = (node.k === 'With' || node.k === 'For') && node.isAsync === true; // async with / async for wait on their own
  for (const key in node) {
    if (key === 'line' || key === 'k' || key === 'y') continue;
    const v = node[key];
    if (v && typeof v === 'object' && markYields(v)) any = true;
  }
  if (any && node.k) node.y = true;
  return any;
}

class Parser {
  constructor(toks) { this.toks = toks; this.i = 0; this.loops = 0; this.fns = []; this.exStar = 0; }
  get tok() { return this.toks[this.i]; }
  peek(k = 1) { return this.toks[Math.min(this.i + k, this.toks.length - 1)]; }
  next() { return this.toks[this.i++]; }
  isOp(v) { const t = this.tok; return t.type === 'OP' && t.value === v; }
  isKw(v) { const t = this.tok; return t.type === 'KW' && t.value === v; }
  isName(v) { const t = this.tok; return t.type === 'NAME' && t.value === v; }
  isCompFor() { return this.isKw('for') || (this.isKw('async') && this.peek().type === 'KW' && this.peek().value === 'for'); }
  eatOp(v) { if (this.isOp(v)) { this.i++; return true; } return false; }
  eatKw(v) { if (this.isKw(v)) { this.i++; return true; } return false; }
  fail(msg, t = this.tok) { return err('SyntaxError', msg, t.line); }
  // An expression's place in the source: from p to the end of the last token read.
  span(node, p) { node.p = p; node.q = this.toks[this.i - 1].q; return node; }
  expectOp(v, msg) { if (!this.eatOp(v)) throw this.fail(msg || `expected '${v}'`); }
  expectName(what = 'a name') {
    const t = this.tok;
    if (t.type === 'NAME') { this.i++; return t.value; }
    if (t.type === 'KW') throw this.fail(`'${t.value}' is a Python keyword, so it can't be used as a name`);
    throw this.fail(`expected ${what} here`);
  }
  // The function (def or lambda) the parser is inside, skipping class bodies; null at the top level.
  curFunc() { for (let j = this.fns.length - 1; j >= 0; j--) if (this.fns[j].kind !== 'class') return this.fns[j]; return null; }
  describe(t) {
    if (t.shown) return t.shown;
    if (t.type === 'NEWLINE') return 'the end of the line';
    if (t.type === 'EOF') return 'the end of the program';
    if (t.type === 'STR' || t.type === 'FSTR' || t.type === 'BYTES') return 'a string';
    if (t.type === 'NUM' || t.type === 'IMAG') return `the number ${t.value}`;
    return `'${t.value}'`;
  }
  // i++ and i-- from other languages, when the next token does not fit.
  plusPlus() {
    const a = this.toks[this.i - 2], b = this.toks[this.i - 1];
    if (!a || a.type !== 'OP' || b.type !== 'OP' || a.value !== b.value || !/^[+-]$/.test(a.value) || a.q !== b.p) return '';
    return `invalid syntax — Python has no '${a.value}${a.value}'. Write ${a.value}= 1 instead (like: i ${a.value}= 1)`;
  }
  unexpected() {
    const t = this.tok;
    if (t.type === 'INDENT') return err('IndentationError', 'unexpected indent (this line has extra spaces at the start)', t.line);
    if (this.plusPlus()) return this.fail(this.plusPlus());
    if (t.type === 'OP' && t.value === '=') return this.fail("invalid syntax — '=' stores a value; to compare two things use '=='");
    if (t.type === 'NAME' || t.type === 'NUM' || t.type === 'STR' || t.type === 'FSTR')
      return this.fail(`invalid syntax near ${this.describe(t)} — maybe a comma, an operator or a bracket is missing?`);
    return this.fail(`invalid syntax near ${this.describe(t)}`);
  }

  parseProgram() {
    const body = [];
    while (this.tok.type !== 'EOF') {
      if (this.tok.type === 'NEWLINE') { this.i++; continue; }
      body.push(...this.parseStatement());
    }
    return body;
  }
  parseStatement() {
    const t = this.tok;
    if (t.type === 'INDENT') throw err('IndentationError', 'unexpected indent (this line has extra spaces at the start)', t.line);
    if (t.type === 'OP' && t.value === '@') return [this.parseDecorated()];
    if (t.type === 'KW') {
      switch (t.value) {
        case 'if': return [this.parseIf()];
        case 'while': return [this.parseWhile()];
        case 'for': return [this.parseFor(false)];
        case 'def': return [this.parseDef([], false)];
        case 'class': return [this.parseClass([])];
        case 'try': return [this.parseTry()];
        case 'with': return [this.parseWith(false)];
        case 'async': {
          const nx = this.peek();
          if (nx.type === 'KW' && nx.value === 'def') { this.i++; return [this.parseDef([], true)]; }
          if (nx.type === 'KW' && (nx.value === 'for' || nx.value === 'with')) {
            const f = this.curFunc();
            if (!f || !f.async) throw this.fail(`'async ${nx.value}' can only be used inside an 'async def' function`);
            this.i++;
            return [nx.value === 'for' ? this.parseFor(true) : this.parseWith(true)];
          }
          throw this.fail("'async' must be followed by def, for or with");
        }
        case 'elif': case 'else':
          throw this.fail(`'${t.value}' without a matching 'if' — it must line up exactly under its 'if' (same number of spaces)`);
        case 'except': case 'finally':
          throw this.fail(`'${t.value}' without a matching 'try' — it must line up exactly under its 'try' (same number of spaces)`);
      }
    }
    if (t.type === 'NAME' && t.value === 'match' && this.isMatchStmt()) return [this.parseMatch()];
    return this.parseSimpleLine();
  }
  // 'match' is a keyword only when its line ends with ':' and an indented 'case' follows.
  isMatchStmt() {
    const nx = this.peek();
    if (nx.type === 'NEWLINE' || (nx.type === 'OP' && '=.,)]}:'.includes(nx.value) && nx.value !== '(' && nx.value !== '[' && nx.value !== '{')) {
      if (!(nx.type === 'OP' && (nx.value === '(' || nx.value === '[' || nx.value === '{' || nx.value === '-'))) return false;
    }
    let j = this.i + 1;
    while (j < this.toks.length && this.toks[j].type !== 'NEWLINE' && this.toks[j].type !== 'EOF') j++;
    const last = this.toks[j - 1], a = this.toks[j + 1], b = this.toks[j + 2];
    return !!(last && last.type === 'OP' && last.value === ':' && a && a.type === 'INDENT' && b && b.type === 'NAME' && b.value === 'case');
  }
  parseSimpleLine() {
    const stmts = [this.parseSmall()];
    while (this.eatOp(';')) {
      if (this.tok.type === 'NEWLINE' || this.tok.type === 'EOF') break;
      stmts.push(this.parseSmall());
    }
    if (this.tok.type === 'NEWLINE') this.i++;
    else if (this.tok.type !== 'EOF') throw this.unexpected();
    return stmts;
  }
  dotted(what) {
    let name = this.expectName(what);
    while (this.eatOp('.')) name += '.' + this.expectName(what);
    return name;
  }
  parseSmall() {
    const t = this.tok, line = t.line;
    if (t.type === 'KW') {
      switch (t.value) {
        case 'pass': this.i++; return { k: 'Pass', line };
        case 'break': case 'continue':
          this.i++;
          this.notInStar(t, this.exStar && !this.loops);
          if (!this.loops) throw this.fail(`'${t.value}' can only be used inside a loop`, t);
          return { k: t.value === 'break' ? 'Break' : 'Continue', line };
        case 'return': {
          this.i++;
          const f = this.curFunc();
          if (!f || this.fns[this.fns.length - 1].kind === 'class') throw this.fail("'return' can only be used inside a function (def)", t);
          this.notInStar(t, this.exStar);
          if (this.tok.type === 'NEWLINE' || this.tok.type === 'EOF' || this.isOp(';')) return { k: 'Return', value: null, line };
          const value = this.parseStarList(false);
          if (value.k === 'Starred') throw err('SyntaxError', "can't use starred expression here", line);
          f.gives = line;
          return { k: 'Return', value, line };
        }
        case 'global': case 'nonlocal': {
          this.i++;
          if (t.value === 'nonlocal' && !this.curFunc()) throw this.fail('nonlocal declaration not allowed at module level', t);
          const names = [this.expectName()];
          while (this.eatOp(',')) names.push(this.expectName());
          return { k: t.value === 'global' ? 'Global' : 'Nonlocal', names, line };
        }
        case 'import': {
          this.i++;
          const names = [];
          do {
            const name = this.dotted('a module name');
            const as = this.eatKw('as') ? this.expectName() : null;
            names.push({ name, as });
          } while (this.eatOp(','));
          return { k: 'Import', names, line };
        }
        case 'from': {
          this.i++;
          let level = 0;
          while (this.isOp('.') || this.isOp('...')) { level += this.tok.value.length; this.i++; }
          const mod = level && this.isKw('import') ? '' : this.dotted('a module name');
          if (!this.eatKw('import')) throw this.fail("expected 'import' (like: from math import sqrt)");
          const names = [];
          if (this.eatOp('*')) names.push({ name: '*', as: null });
          else {
            const paren = this.eatOp('(');
            do {
              if (paren && this.isOp(')')) break;
              const name = this.expectName();
              const as = this.eatKw('as') ? this.expectName() : null;
              names.push({ name, as });
            } while (this.eatOp(','));
            if (!names.length) throw this.unexpected();
            if (paren) this.expectOp(')');
          }
          return { k: 'ImportFrom', mod, level, names, line };
        }
        case 'raise': {
          this.i++;
          if (this.tok.type === 'NEWLINE' || this.tok.type === 'EOF' || this.isOp(';')) return { k: 'Raise', exc: null, cause: null, line };
          const exc = this.parseTest();
          const cause = this.eatKw('from') ? this.parseTest() : null;
          return { k: 'Raise', exc, cause, line };
        }
        case 'del': {
          this.i++;
          const targets = [];
          do {
            if (this.tok.type === 'NEWLINE' || this.isOp(';')) break;
            const e = this.parseOr();
            this.checkDel(e);
            targets.push(e);
          } while (this.eatOp(','));
          if (!targets.length) throw this.fail("'del' needs something to delete (like: del a[0])");
          return { k: 'Del', targets, line };
        }
        case 'assert': {
          this.i++;
          const test = this.parseTest();
          const msg = this.eatOp(',') ? this.parseTest() : null;
          return { k: 'Assert', test, msg, line };
        }
      }
    }
    if (t.type === 'NAME' && t.value === 'type' && this.peek().type === 'NAME' && this.peek(2).type === 'OP' && (this.peek(2).value === '=' || this.peek(2).value === '[')) {
      this.i++;
      const name = this.expectName();
      const tparams = this.isOp('[') ? this.parseTypeParams() : null;
      this.expectOp('=');
      return { k: 'TypeAlias', name, tparams, value: this.parseTest(), line };
    }
    if (t.type === 'NAME' && t.value === 'print' && ['STR', 'NAME', 'NUM', 'FSTR'].includes(this.peek().type))
      throw this.fail("Missing parentheses in call to 'print'. Write it like print(...)");
    const first = this.isKw('yield') ? this.parseYield() : this.parseStarList(false);
    if (this.isOp('=')) {
      const targets = [first];
      while (this.eatOp('=')) targets.push(this.isKw('yield') ? this.parseYield() : this.parseStarList(false));
      const value = targets.pop();
      for (const tg of targets) this.checkTarget(tg, false, true);
      if (value.k === 'Starred') throw err('SyntaxError', "can't use a starred expression here", value.line);
      return { k: 'Assign', targets, value, line };
    }
    if (this.isOp(':')) {
      if (first.k !== 'Name' && first.k !== 'Attr' && first.k !== 'Index')
        throw this.fail("only a single name (or x.attr, x[i]) can have a type annotation like 'x: int'");
      this.i++;
      const ann = this.parseTest();
      const value = this.eatOp('=') ? (this.isKw('yield') ? this.parseYield() : this.parseStarList(false)) : null;
      return { k: 'AnnAssign', target: first, ann, value, line };
    }
    const t2 = this.tok;
    if (t2.type === 'OP' && AUG_OPS.has(t2.value)) {
      this.i++;
      this.checkTarget(first, true);
      return { k: 'AugAssign', target: first, op: t2.value.slice(0, -1), value: this.isKw('yield') ? this.parseYield() : this.parseStarList(false), line };
    }
    if (first.k === 'Starred') throw err('SyntaxError', "can't use a starred expression here", first.line);
    return { k: 'Expr', e: first, line };
  }
  // Type parameters (Python 3.12): def f[T](...), class C[T]: and type A[T] = ..., like [T, U: int, *Ts, **P, V = int].
  parseTypeParams() {
    this.expectOp('[');
    const out = [], seen = new Set();
    while (!this.isOp(']')) {
      const kind = this.eatOp('**') ? '**' : this.eatOp('*') ? '*' : '';
      const name = this.expectName('a type parameter name');
      if (seen.has(name)) throw this.fail(`duplicate type parameter '${name}'`);
      seen.add(name);
      const p = { name, kind, bound: null, dflt: null };
      if (this.eatOp(':')) {
        if (kind) throw this.fail(`cannot use bound with ${kind === '*' ? 'TypeVarTuple' : 'ParamSpec'}`);
        p.bound = this.parseTest();
      }
      if (this.eatOp('=')) { if (kind === '*' && this.isOp('*')) this.i++; p.dflt = this.parseTest(); }
      out.push(p);
      if (!this.eatOp(',')) break;
    }
    if (!out.length) throw this.fail('Type parameter list cannot be empty');
    this.expectOp(']', "expected ']' to close the type parameters");
    return out;
  }
  checkTarget(e, aug, top) {
    if (e.k === 'Name' || e.k === 'Index' || e.k === 'Attr') {
      if (e.k === 'Name' && e.id === '__debug__') throw err('SyntaxError', 'cannot assign to __debug__', e.line);
      return;
    }
    if (!aug && (e.k === 'Tuple' || e.k === 'List')) {
      let stars = 0;
      for (const x of e.items) {
        if (x.k === 'Starred') { if (++stars > 1) throw err('SyntaxError', 'multiple starred expressions in assignment', e.line); this.checkTarget(x.e); }
        else this.checkTarget(x);
      }
      return;
    }
    if (e.k === 'Starred') throw err('SyntaxError', 'a starred assignment target must be in a list or tuple (like: a, *b = ...)', e.line);
    if (e.k === 'Call') throw err('SyntaxError', "can't assign to a function call — did you mean '==' to compare?", e.line);
    if (e.k === 'Num' || e.k === 'Str' || e.k === 'FStr' || e.k === 'Bytes' || e.k === 'Imag' || (e.k === 'Const' && top))
      throw err('SyntaxError', "can't assign to a literal — put the variable name on the LEFT of '=' (like x = 5)", e.line);
    if (e.k === 'Const') throw err('SyntaxError', `cannot assign to ${e.v === null ? 'None' : e.v === true ? 'True' : e.v === false ? 'False' : 'Ellipsis'}`, e.line);
    if (e.k === 'Compare') throw err('SyntaxError', "can't assign to a comparison — did you mean '==' to compare?", e.line);
    if (aug && (e.k === 'Tuple' || e.k === 'List')) throw err('SyntaxError', "'+=' and the like work on one variable at a time", e.line);
    throw err('SyntaxError', "can't assign to this expression — maybe you meant '==' to compare?", e.line);
  }
  checkDel(e) {
    if (e.k === 'Name' || e.k === 'Index' || e.k === 'Attr') return;
    if (e.k === 'Tuple' || e.k === 'List') { e.items.forEach(x => this.checkDel(x)); return; }
    throw err('SyntaxError', "can't delete this — 'del' works on names, items like a[0], and attributes", e.line);
  }
  expectColon(kw) {
    if (this.eatOp(':')) return;
    if (this.isOp('=')) throw this.fail("invalid syntax — to compare use '==' (a single '=' stores a value)");
    throw this.fail(`expected ':' at the end of the '${kw}' line`);
  }
  parseBlock(kw, headLine) {
    this.expectColon(kw);
    if (this.tok.type === 'NEWLINE') {
      this.i++;
      if (this.tok.type !== 'INDENT')
        throw err('IndentationError', `expected an indented block after '${kw}' on line ${headLine} (add 4 spaces at the start of the next line)`, this.tok.line);
      this.i++;
      const body = [];
      while (this.tok.type !== 'DEDENT' && this.tok.type !== 'EOF') {
        if (this.tok.type === 'NEWLINE') { this.i++; continue; }
        body.push(...this.parseStatement());
      }
      if (this.tok.type === 'DEDENT') this.i++;
      return body;
    }
    return this.parseSimpleLine();
  }
  parseIf() {
    const head = this.next(), line = head.line;
    if (this.isOp(':')) throw this.fail(`the '${head.value}' needs a condition before the ':' (like: ${head.value} x > 0:)`);
    const test = this.parseNamed();
    const body = this.parseBlock(head.value, line);
    let orelse = [];
    if (this.isKw('elif')) orelse = [this.parseIf()];
    else if (this.isKw('else')) {
      const l2 = this.next().line;
      if (!this.isOp(':')) throw this.fail("'else' never has a condition — just write 'else:' (use 'elif' if you need a condition)");
      orelse = this.parseBlock('else', l2);
    }
    return { k: 'If', test, body, orelse, line };
  }
  parseLoopBody(kw, line) { this.loops++; try { return this.parseBlock(kw, line); } finally { this.loops--; } }
  parseLoopElse() { if (!this.isKw('else')) return []; const l2 = this.next().line; return this.parseBlock('else', l2); }
  parseWhile() {
    const line = this.next().line;
    if (this.isOp(':')) throw this.fail("the 'while' needs a condition before the ':' (like: while x > 0:)");
    const test = this.parseNamed();
    const body = this.parseLoopBody('while', line);
    return { k: 'While', test, body, orelse: this.parseLoopElse(), line };
  }
  parseFor(isAsync) {
    const line = this.next().line;
    const target = this.parseTargetList();
    if (!this.eatKw('in')) throw this.fail("expected 'in' after the loop variable (like: for i in range(5):)");
    const iter = this.parseStarList(false);
    const body = this.parseLoopBody('for', line);
    return { k: 'For', target, iter, body, orelse: this.parseLoopElse(), isAsync, line };
  }
  parseTargetList() {
    const items = [this.parseTargetItem()];
    let comma = false;
    while (this.isOp(',')) { comma = true; this.i++; if (this.isKw('in') || this.isOp('=')) break; items.push(this.parseTargetItem()); }
    if (!comma) { if (items[0].k === 'Starred') throw err('SyntaxError', 'a starred target must be in a list or tuple', items[0].line); return items[0]; }
    const tup = { k: 'Tuple', items, line: items[0].line };
    this.checkTarget(tup);
    return tup;
  }
  parseTargetItem() {
    if (this.isOp('*')) { const line = this.next().line; return { k: 'Starred', e: this.parseTargetItem(), line }; }
    if (this.isOp('(') || this.isOp('[')) {
      const open = this.tok.value, close = open === '(' ? ')' : ']', line = this.next().line;
      const items = [];
      let comma = false;
      while (!this.isOp(close)) {
        items.push(this.parseTargetItem());
        if (!this.eatOp(',')) break;
        comma = true;
      }
      this.expectOp(close);
      if (open === '(' && !comma && items.length === 1) return items[0];
      const e = { k: open === '(' ? 'Tuple' : 'List', items, line };
      this.checkTarget(e);
      return e;
    }
    const e = this.parseAtomExpr();
    this.checkTarget(e);
    return e;
  }
  parseParams(close, annotations) {
    const P = { args: [], posonly: 0, vararg: null, kwonly: [], kwarg: null };
    const names = new Set();
    const addName = n => { if (names.has(n)) throw this.fail(`duplicate parameter '${n}' in the function definition`); names.add(n); };
    const ann = name => { if (annotations && this.eatOp(':')) { if (this.isOp('*')) this.i++; (P.ann || (P.ann = [])).push({ name, e: this.parseTest() }); } };
    let seenStar = false, seenDefault = false;
    while (!this.isOp(close)) {
      if (P.kwarg) throw this.fail('nothing can come after **kwargs');
      if (this.eatOp('/')) {
        if (seenStar || P.posonly || !P.args.length) throw this.fail("'/' must come after at least one parameter and before '*'");
        P.posonly = P.args.length;
      } else if (this.eatOp('**')) {
        P.kwarg = this.expectName('a parameter name');
        addName(P.kwarg);
        ann(P.kwarg);
      } else if (this.eatOp('*')) {
        if (seenStar) throw this.fail("'*' can appear only once among the parameters");
        seenStar = true;
        if (this.tok.type === 'NAME') {
          P.vararg = this.next().value;
          addName(P.vararg);
          ann(P.vararg);
        }
      } else {
        const name = this.expectName('a parameter name');
        addName(name);
        ann(name);
        let def = null;
        if (this.eatOp('=')) def = this.parseTest();
        if (seenStar) P.kwonly.push({ name, def });
        else {
          if (def) seenDefault = true;
          else if (seenDefault) throw this.fail('a parameter without a default value cannot follow one with a default value');
          P.args.push({ name, def });
        }
      }
      if (!this.eatOp(',')) break;
    }
    if (seenStar && !P.vararg && !P.kwonly.length) throw this.fail("a bare '*' must be followed by keyword-only parameters");
    return P;
  }
  parseDef(decorators, isAsync) {
    const line = this.next().line;
    const name = this.expectName('a function name');
    const tparams = this.isOp('[') ? this.parseTypeParams() : null;
    this.expectOp('(', "expected '(' after the function name");
    const params = this.parseParams(')', true);
    this.expectOp(')', "expected ')' to close the parameter list");
    if (this.eatOp('->')) (params.ann || (params.ann = [])).push({ name: 'return', e: this.parseTest() });
    const savedLoops = this.loops, fn = { kind: 'def', gen: false, async: isAsync };
    this.loops = 0; this.fns.push(fn);
    let body;
    try { body = this.parseBlock('def', line); } finally { this.loops = savedLoops; this.fns.pop(); }
    if (isAsync && fn.yields && fn.gives) throw err('SyntaxError', "'return' with value in async generator", fn.gives);
    const node = { k: 'Def', name, params, body, decorators, isGen: fn.gen, isAsync, line, doc: docOf(body), tparams };
    if (fn.gen || isAsync) markYields(body);
    return node;
  }
  parseClass(decorators) {
    const line = this.next().line;
    const name = this.expectName('a class name');
    const tparams = this.isOp('[') ? this.parseTypeParams() : null;
    let bases = [], keywords = [];
    if (this.eatOp('(')) { const c = this.parseCallArgs(line); bases = c.args; keywords = c.kwargs; }
    const savedLoops = this.loops;
    this.loops = 0; this.fns.push({ kind: 'class' });
    let body;
    try { body = this.parseBlock('class', line); } finally { this.loops = savedLoops; this.fns.pop(); }
    return { k: 'Class', name, bases, keywords, body, decorators, line, doc: docOf(body), tparams };
  }
  parseDecorated() {
    const decorators = [];
    while (this.isOp('@')) {
      this.i++;
      decorators.push(this.parseNamed());
      if (this.tok.type !== 'NEWLINE') throw this.fail('expected a new line after the decorator');
      while (this.tok.type === 'NEWLINE') this.i++;
    }
    if (this.isKw('def')) return this.parseDef(decorators, false);
    if (this.isKw('async') && this.peek().type === 'KW' && this.peek().value === 'def') { this.i++; return this.parseDef(decorators, true); }
    if (this.isKw('class')) return this.parseClass(decorators);
    throw this.fail("a decorator (@...) must be followed by 'def' or 'class'");
  }
  // except* blocks must not be left by break, continue or return. exStar: how many functions were open around such a block, plus 1.
  notInStar(t, inside) { if (inside && this.exStar === this.fns.length + 1) throw this.fail("'break', 'continue' and 'return' cannot appear in an except* block", t); }
  parseTry() {
    const line = this.next().line;
    const body = this.parseBlock('try', line);
    const handlers = [];
    let orelse = [], finalbody = [], bare = false;
    while (this.isKw('except')) {
      const hl = this.next().line;
      const star = this.eatOp('*');
      let type = null, name = null;
      if (handlers.length && handlers[0].star !== star) throw this.fail("cannot have both 'except' and 'except*' on the same 'try'");
      if (star && this.isOp(':')) throw this.fail('expected one or more exception types');
      if (!this.isOp(':')) {
        if (bare) throw this.fail("a plain 'except:' must be the last one");
        type = this.parseTest();
        if (this.isOp(',')) {
          const items = [type];
          while (this.eatOp(',')) items.push(this.parseTest());
          type = { k: 'Tuple', items, line: hl };
          if (this.isKw('as')) throw this.fail("multiple exception types must be parenthesized when using 'as' (like: except (A, B) as e:)");
        }
        if (this.eatKw('as')) name = this.expectName();
      } else bare = true;
      const { loops, exStar } = this;
      if (star) { this.loops = 0; this.exStar = this.fns.length + 1; }
      handlers.push({ type, name, body: this.parseBlock('except', hl), line: hl, star });
      this.loops = loops; this.exStar = exStar;
    }
    if (this.isKw('else')) {
      if (!handlers.length) throw this.fail("an 'else' after 'try' needs an 'except' before it");
      const l2 = this.next().line;
      orelse = this.parseBlock('else', l2);
    }
    if (this.isKw('finally')) { const l2 = this.next().line; finalbody = this.parseBlock('finally', l2); }
    if (!handlers.length && !finalbody.length) throw this.fail("expected 'except' or 'finally' after the 'try' block");
    return { k: 'Try', body, handlers, orelse, finalbody, line };
  }
  parseWithItem() {
    const ctx = this.parseTest();
    const target = this.eatKw('as') ? this.parseTargetItem() : null;
    return { ctx, target };
  }
  parseWith(isAsync) {
    const line = this.next().line;
    let items = null;
    if (this.isOp('(')) { // with (a as b, c as d):
      const save = this.i;
      try {
        this.i++;
        items = [];
        while (!this.isOp(')')) { items.push(this.parseWithItem()); if (!this.eatOp(',')) break; }
        this.expectOp(')');
        if (!this.isOp(':') || !items.length) throw 0;
      } catch (x) { this.i = save; items = null; }
    }
    if (!items) { items = [this.parseWithItem()]; while (this.eatOp(',')) items.push(this.parseWithItem()); }
    return { k: 'With', items, body: this.parseBlock('with', line), isAsync, line };
  }

  // ----- match / case -----
  parseMatch() {
    const line = this.next().line;
    const subject = this.parseStarList(true);
    this.expectColon('match');
    if (this.tok.type !== 'NEWLINE') throw this.unexpected();
    this.i++;
    if (this.tok.type !== 'INDENT') throw err('IndentationError', `expected an indented block after 'match' on line ${line}`, this.tok.line);
    this.i++;
    const cases = [];
    while (this.tok.type !== 'DEDENT' && this.tok.type !== 'EOF') {
      if (this.tok.type === 'NEWLINE') { this.i++; continue; }
      if (!this.isName('case')) throw this.fail("expected 'case' inside the 'match' block");
      const cl = this.next().line;
      const pattern = this.parsePatterns();
      const guard = this.eatKw('if') ? this.parseNamed() : null;
      cases.push({ pattern, guard, body: this.parseBlock('case', cl), line: cl });
    }
    if (this.tok.type === 'DEDENT') this.i++;
    if (!cases.length) throw this.fail("a 'match' needs at least one 'case'");
    cases.forEach((c, i) => { patternNames(c.pattern, c.line); const all = catchAll(c.pattern); if (all && !c.guard && i < cases.length - 1) throw unreachable(all, c.line); });
    return { k: 'Match', subject, cases, line };
  }
  parsePatterns() {
    const p = this.parseStarPattern();
    if (!this.isOp(',')) { if (p.p === 'star') throw this.fail('a star pattern must be inside a sequence pattern'); return p; }
    const items = [p];
    while (this.eatOp(',')) { if (this.isOp(':') || this.isKw('if')) break; items.push(this.parseStarPattern()); }
    return { p: 'seq', items };
  }
  parseStarPattern() {
    if (this.eatOp('*')) { const name = this.expectName(); return { p: 'star', name: name === '_' ? null : name }; }
    return this.parsePattern();
  }
  parsePattern() {
    let p = this.parseOrPattern();
    if (this.eatKw('as')) { if (this.isName('_')) throw this.fail("cannot use '_' as a target"); const name = this.expectName(); p = { p: 'as', pat: p, name }; }
    return p;
  }
  parseOrPattern() {
    const alts = [this.parseClosedPattern()];
    while (this.eatOp('|')) alts.push(this.parseClosedPattern());
    for (const a of alts.slice(0, -1)) if (catchAll(a)) throw unreachable(catchAll(a), this.tok.line);
    return alts.length === 1 ? alts[0] : { p: 'or', alts };
  }
  parseLiteralPattern() {
    const t = this.tok, line = t.line;
    let e;
    if (this.isOp('-')) {
      this.i++;
      const u = this.tok;
      if (u.type === 'NUM') { this.i++; e = { k: 'Num', v: -u.value, line }; }
      else if (u.type === 'IMAG') { this.i++; e = { k: 'Imag', v: -u.value, line }; }
      else throw this.fail('expected a number after - in the pattern');
    } else if (t.type === 'NUM') { this.i++; e = { k: 'Num', v: t.value, line }; }
    else if (t.type === 'IMAG') { this.i++; e = { k: 'Imag', v: t.value, line }; }
    if ((this.isOp('+') || this.isOp('-')) && this.peek().type === 'IMAG') {
      const op = this.next().value, im = this.next();
      e = { k: 'BinOp', op, l: e, r: { k: 'Imag', v: im.value, line }, line };
    }
    return e;
  }
  parseClosedPattern() {
    const t = this.tok, line = t.line;
    if (t.type === 'NUM' || t.type === 'IMAG' || this.isOp('-')) return { p: 'lit', e: this.parseLiteralPattern() };
    if (t.type === 'STR' || t.type === 'BYTES') return { p: 'lit', e: this.parseAtom() };
    if (t.type === 'FSTR') throw this.fail("an f-string can't be used as a pattern");
    if (t.type === 'KW' && (t.value === 'None' || t.value === 'True' || t.value === 'False')) {
      this.i++;
      return { p: 'single', v: t.value === 'None' ? null : t.value === 'True' };
    }
    if (t.type === 'NAME') {
      this.i++;
      let e = { k: 'Name', id: t.value, line };
      let dotted = false;
      while (this.eatOp('.')) { dotted = true; e = { k: 'Attr', obj: e, name: this.expectName(), line }; }
      if (this.isOp('(')) {
        this.i++;
        const args = [], kwargs = [];
        while (!this.isOp(')')) {
          if (this.tok.type === 'NAME' && this.peek().type === 'OP' && this.peek().value === '=') {
            const name = this.next().value; this.i++;
            kwargs.push({ name, pat: this.parsePattern() });
          } else {
            if (kwargs.length) throw this.fail('positional patterns must come before keyword patterns');
            args.push(this.parsePattern());
          }
          if (!this.eatOp(',')) break;
        }
        this.expectOp(')');
        return { p: 'class', cls: e, args, kwargs };
      }
      if (dotted) return { p: 'value', e };
      if (t.value === '_') return { p: 'wild' };
      return { p: 'capture', name: t.value };
    }
    if (this.isOp('(') || this.isOp('[')) {
      const open = this.next().value, close = open === '(' ? ')' : ']';
      const items = [];
      let comma = false;
      while (!this.isOp(close)) {
        items.push(this.parseStarPattern());
        if (!this.eatOp(',')) break;
        comma = true;
      }
      this.expectOp(close);
      if (open === '(' && items.length === 1 && !comma) { if (items[0].p === 'star') throw this.fail('a star pattern must be inside a sequence'); return items[0]; }
      return { p: 'seq', items };
    }
    if (this.isOp('{')) {
      this.i++;
      const keys = [], pats = [];
      let rest = null;
      while (!this.isOp('}')) {
        if (this.eatOp('**')) { if (this.isName('_')) throw this.unexpected(); rest = this.expectName(); this.eatOp(','); break; }
        let key;
        const k = this.tok;
        if (k.type === 'NUM' || k.type === 'IMAG' || this.isOp('-')) key = this.parseLiteralPattern();
        else if (k.type === 'STR' || k.type === 'BYTES') key = this.parseAtom();
        else if (k.type === 'KW' && (k.value === 'None' || k.value === 'True' || k.value === 'False')) { this.i++; key = { k: 'Const', v: k.value === 'None' ? null : k.value === 'True', line: k.line }; }
        else if (k.type === 'NAME') {
          this.i++;
          key = { k: 'Name', id: k.value, line: k.line };
          if (!this.isOp('.')) throw this.fail('a mapping pattern key must be a literal or a dotted name like Color.RED');
          while (this.eatOp('.')) key = { k: 'Attr', obj: key, name: this.expectName(), line: k.line };
        } else throw this.fail('a mapping pattern key must be a literal or a dotted name');
        this.expectOp(':');
        keys.push(key); pats.push(this.parsePattern());
        if (!this.eatOp(',')) break;
      }
      this.expectOp('}');
      return { p: 'map', keys, pats, rest };
    }
    throw this.fail(`invalid pattern near ${this.describe(t)}`);
  }

  // ----- expressions -----
  atExprEnd() {
    const t = this.tok;
    return t.type === 'NEWLINE' || t.type === 'EOF' || (t.type === 'OP' && (')]}=;:'.includes(t.value) || AUG_OPS.has(t.value)));
  }
  // A comma-separated list where *items are allowed; more than one item (or a trailing comma) makes a tuple.
  parseStarList(named) {
    const line = this.tok.line;
    const first = this.parseStarItem(named);
    if (!this.isOp(',')) return first;
    const items = [first];
    while (this.eatOp(',')) { if (this.atExprEnd() || this.isKw('in')) break; items.push(this.parseStarItem(named)); }
    return { k: 'Tuple', items, line };
  }
  // Kept for code that reads a plain list of values.
  parseTestList() { return this.parseStarList(false); }
  parseStarItem(named) {
    if (this.isOp('*')) { const line = this.next().line; return { k: 'Starred', e: this.parseBin(0), line }; }
    return named ? this.parseNamed() : this.parseTest();
  }
  parseNamed() {
    const t = this.tok;
    if (t.type === 'NAME' && this.peek().type === 'OP' && this.peek().value === ':=') {
      this.i += 2;
      return { k: 'NamedExpr', target: { k: 'Name', id: t.value, line: t.line }, value: this.parseTest(), line: t.line };
    }
    const e = this.parseTest();
    if (this.isOp(':=')) throw this.fail("only a plain name can go on the left of ':=' (like: (n := len(a)))");
    return e;
  }
  parseYield() {
    const t = this.next();
    const f = this.curFunc();
    if (!f || this.fns[this.fns.length - 1].kind === 'class') throw this.fail("'yield' can only be used inside a function (def)", t);
    if (f.kind === 'lambda') throw this.fail("'yield' inside a lambda is not supported in this game", t);
    f.gen = f.yields = true;
    if (this.eatKw('from')) {
      if (f.async) throw this.fail("'yield from' can't be used inside an 'async def' function", t);
      return { k: 'YieldFrom', e: this.parseTest(), line: t.line };
    }
    if (this.atExprEnd() || this.isOp(')')) return { k: 'Yield', e: null, line: t.line };
    return { k: 'Yield', e: this.parseStarList(false), line: t.line };
  }
  parseTest() {
    if (this.isKw('lambda')) return this.parseLambda();
    const line = this.tok.line;
    const e = this.parseOr();
    if (this.isKw('if')) {
      this.i++;
      const test = this.parseOr();
      if (!this.eatKw('else')) throw this.fail("expected 'else' (a one-line if looks like: a if condition else b)");
      return { k: 'IfExp', test, body: e, orelse: this.parseTest(), line };
    }
    return e;
  }
  parseLambda() {
    const line = this.next().line;
    const params = this.parseParams(':', false);
    this.expectOp(':');
    this.fns.push({ kind: 'lambda' });
    let body;
    try { body = this.parseTest(); } finally { this.fns.pop(); }
    return { k: 'Lambda', params, body, line };
  }
  parseOr() {
    let l = this.parseAnd();
    while (this.isKw('or')) { const line = this.next().line; l = this.span({ k: 'BoolOp', op: 'or', l, r: this.parseAnd(), line }, l.p); }
    return l;
  }
  parseAnd() {
    let l = this.parseNot();
    while (this.isKw('and')) { const line = this.next().line; l = this.span({ k: 'BoolOp', op: 'and', l, r: this.parseNot(), line }, l.p); }
    return l;
  }
  parseNot() {
    if (this.isKw('not')) { const line = this.next().line; return { k: 'Unary', op: 'not', e: this.parseNot(), line }; }
    return this.parseComparison();
  }
  parseComparison() {
    const line = this.tok.line;
    const first = this.parseBin(0);
    const ops = [], rest = [];
    for (;;) {
      const t = this.tok;
      let op = null;
      if (t.type === 'OP' && CMP_OPS.has(t.value)) { op = t.value; this.i++; }
      else if (t.type === 'OP' && t.value === '=' && this.peek().type === 'OP' && this.peek().value === '<')
        throw this.fail("'=<' is not an operator — write '<=' instead");
      else if (t.type === 'OP' && t.value === '=' && this.peek().type === 'OP' && this.peek().value === '>' && this.peek().p === t.q)
        throw this.fail("'=>' is not an operator — write '>=' instead");
      else if (t.type === 'KW' && t.value === 'in') { op = 'in'; this.i++; }
      else if (t.type === 'KW' && t.value === 'not' && this.peek().type === 'KW' && this.peek().value === 'in') { op = 'not in'; this.i += 2; }
      else if (t.type === 'KW' && t.value === 'is') { this.i++; op = this.eatKw('not') ? 'is not' : 'is'; }
      else break;
      ops.push(op);
      rest.push(this.parseBin(0));
    }
    return ops.length ? { k: 'Compare', first, ops, rest, line } : first;
  }
  parseBin(level) { // precedence climbing for | ^ & << >> + - * / // % @
    const LEVELS = [['|'], ['^'], ['&'], ['<<', '>>'], ['+', '-'], ['*', '/', '//', '%', '@']];
    if (level === LEVELS.length) return this.parseFactor();
    let l = this.parseBin(level + 1);
    for (;;) {
      const t = this.tok;
      if (t.type !== 'OP' || !LEVELS[level].includes(t.value)) return l;
      this.i++;
      l = this.span({ k: 'BinOp', op: t.value, l, r: this.parseBin(level + 1), line: t.line }, l.p);
    }
  }
  parseFactor() {
    if (this.isOp('-') || this.isOp('+') || this.isOp('~')) {
      const t = this.next(), e = this.parseFactor();
      if (t.value === '-' && e.k === 'Num') return { k: 'Num', v: -e.v, line: t.line };
      return { k: 'Unary', op: t.value, e, line: t.line };
    }
    return this.parsePower();
  }
  parsePower() {
    let base;
    if (this.isKw('await')) {
      const t = this.next(), f = this.curFunc();
      if (!f || !f.async) throw this.fail("'await' can only be used inside an 'async def' function", t);
      f.gen = true;
      base = this.span({ k: 'Await', e: this.parseAtomExpr(), line: t.line }, t.p);
    } else base = this.parseAtomExpr();
    if (this.isOp('**')) { const t = this.next(); return { k: 'BinOp', op: '**', l: base, r: this.parseFactor(), line: t.line }; }
    return base;
  }
  parseAtomExpr() {
    let e = this.parseAtom();
    for (;;) {
      const t = this.tok;
      if (t.type !== 'OP') break;
      if (t.value === '(') { this.i++; const c = this.parseCallArgs(t.line); e = this.span({ k: 'Call', fn: e, args: c.args, kwargs: c.kwargs, line: t.line }, e.p); }
      else if (t.value === '[') { this.i++; e = { k: 'Index', obj: e, idx: this.parseSubscript(), line: t.line }; this.expectOp(']', "expected ']'"); this.span(e, e.obj.p); }
      else if (t.value === '.') { this.i++; e = { k: 'Attr', obj: e, name: this.expectName('a name after the dot'), line: t.line }; this.span(e, e.obj.p); }
      else break;
    }
    return e;
  }
  // After '(' of a call (or of a class's bases): returns { args: [{e, star}], kwargs: [{name, e}] } (name null for **),
  // and eats the ')'.
  parseCallArgs(line) {
    const args = [], kwargs = [];
    let sawDoubleStar = false;
    while (!this.isOp(')')) {
      if (this.eatOp('*')) {
        if (sawDoubleStar) throw this.fail('*iterable must come before **mapping in a call');
        args.push({ star: true, e: this.parseTest() });
      } else if (this.eatOp('**')) { sawDoubleStar = true; kwargs.push({ name: null, e: this.parseTest() }); }
      else if (this.tok.type === 'NAME' && this.peek().type === 'OP' && this.peek().value === '=') {
        const name = this.next().value; this.i++;
        if (kwargs.some(k => k.name === name)) throw this.fail(`keyword argument repeated: ${name}`);
        kwargs.push({ name, e: this.parseTest() });
      } else {
        if (kwargs.length) throw this.fail(sawDoubleStar ? 'a positional argument cannot come after **kwargs' : 'a positional argument cannot come after a keyword argument');
        let e = this.parseNamed();
        if (this.isCompFor()) {
          e = this.span(this.parseComprehension(e, 'gen'), e.p);
          if (args.length || this.isOp(',')) throw this.fail('a generator expression must be in its own brackets when the call has more arguments');
        }
        args.push({ e });
      }
      if (!this.eatOp(',')) break;
    }
    if (!this.isOp(')')) {
      if (this.isOp('=')) throw this.fail("invalid syntax — use '==' to compare inside brackets");
      throw this.fail("expected ')' — did you forget a comma between the values, or a closing bracket?");
    }
    this.i++;
    return { args, kwargs };
  }
  parseSlicePart() {
    const line = this.tok.line;
    let lo = null, hi = null, step = null;
    if (!this.isOp(':')) {
      const open = this.isOp('(');
      lo = this.isOp('*') ? this.parseStarItem(true) : this.parseNamed();
      if (!this.isOp(':')) return lo;
      if (lo.k === 'Starred' || (lo.k === 'NamedExpr' && !open)) throw this.unexpected();
    }
    this.i++;
    if (!this.isOp(']') && !this.isOp(':') && !this.isOp(',')) hi = this.parseTest();
    if (this.eatOp(':') && !this.isOp(']') && !this.isOp(',')) step = this.parseTest();
    return { k: 'Slice', lo, hi, step, line };
  }
  parseSubscript() {
    const line = this.tok.line;
    const first = this.parseSlicePart();
    if (!this.isOp(',')) return first;
    const items = [first];
    while (this.eatOp(',')) { if (this.isOp(']')) break; items.push(this.parseSlicePart()); }
    return { k: 'Tuple', items, line };
  }
  parseComprehension(elt, kind, value) {
    const gens = [];
    while (this.isKw('for') || (this.isKw('async') && this.peek().type === 'KW' && this.peek().value === 'for')) {
      const isAsync = this.eatKw('async'), f = this.curFunc();
      if (isAsync && !(f && f.async)) throw this.fail('asynchronous comprehension outside of an asynchronous function');
      this.i++;
      const target = this.parseTargetList();
      if (!this.eatKw('in')) throw this.fail("expected 'in'");
      const iter = this.parseOr(), ifs = [];
      while (this.isKw('if')) { this.i++; ifs.push(this.parseOr()); }
      gens.push({ target, iter, ifs, isAsync });
    }
    const c = { k: 'Comp', kind, elt, gens, line: elt.line };
    if (value) c.value = value;
    return c;
  }
  parseStrings() {
    const line = this.tok.line;
    const parts = [];
    let hasF = false, bytes = null, strs = 0;
    while (this.tok.type === 'STR' || this.tok.type === 'FSTR' || this.tok.type === 'BYTES') {
      const s = this.next();
      if (s.type === 'BYTES') { bytes = (bytes || []).concat(s.value); continue; }
      strs++;
      if (s.type === 'STR') parts.push(s.value);
      else { hasF = true; parts.push(...parseFString(s.value.text, s.value.raw, s.line, s.value.at, this.fns)); }
    }
    if (bytes && strs) throw err('SyntaxError', 'cannot mix bytes and nonbytes literals', line);
    if (bytes) return { k: 'Bytes', v: bytes, line };
    if (!hasF) return { k: 'Str', v: parts.join(''), line };
    const merged = [];
    for (const p of parts) {
      if (typeof p === 'string' && typeof merged[merged.length - 1] === 'string') merged[merged.length - 1] += p;
      else merged.push(p);
    }
    return { k: 'FStr', parts: merged.filter(p => p !== ''), line };
  }
  parseAtom() {
    const t = this.tok, line = t.line;
    switch (t.type) {
      case 'NUM': this.i++; return { k: 'Num', v: t.value, line };
      case 'IMAG': this.i++; return { k: 'Imag', v: t.value, line };
      case 'NAME': this.i++; return { k: 'Name', id: t.value, line };
      case 'STR': case 'FSTR': case 'BYTES': return this.parseStrings();
      case 'KW':
        if (t.value === 'True' || t.value === 'False' || t.value === 'None') {
          this.i++;
          return { k: 'Const', v: t.value === 'None' ? null : t.value === 'True', line };
        }
        if (t.value === 'lambda') throw this.fail('a lambda inside a longer expression needs its own brackets: (lambda x: ...)');
        if (t.value === 'yield') throw this.fail("a 'yield' inside an expression needs brackets around it: (yield x)");
        if (t.value === 'else' || t.value === 'elif') throw this.fail(`'${t.value}' must start its own line`);
        throw this.fail(`'${t.value}' can't be used here`);
      case 'OP':
        if (t.value === '...') { this.i++; return { k: 'Const', v: ELLIPSIS, line }; }
        if (t.value === '(') {
          this.i++;
          if (this.eatOp(')')) return { k: 'Tuple', items: [], line };
          if (this.isKw('yield')) { const y = this.parseYield(); this.expectOp(')'); return y; }
          const first = this.parseStarItem(true);
          if (this.isKw('for') || (this.isKw('async') && this.peek().value === 'for')) {
            if (first.k === 'Starred') throw this.fail("a starred expression can't be used in a generator expression");
            const c = this.parseComprehension(first, 'gen'); this.expectOp(')'); return c;
          }
          if (this.eatOp(')')) {
            if (first.k === 'Starred') throw err('SyntaxError', "can't use a starred expression here", first.line);
            return first.k === 'NamedExpr' ? first : this.span(Object.assign({}, first, { paren: true }), t.p); // the brackets are part of it
          }
          const items = [first];
          while (this.eatOp(',')) { if (this.isOp(')')) break; items.push(this.parseStarItem(true)); }
          if (t.added && !this.isOp(')')) throw this.unexpected();
          this.expectOp(')', "expected ')' — did you forget a comma or a closing bracket?");
          return { k: 'Tuple', items, line };
        }
        if (t.value === '[') {
          this.i++;
          if (this.eatOp(']')) return { k: 'List', items: [], line };
          const first = this.parseStarItem(true);
          if (this.isKw('for') || (this.isKw('async') && this.peek().value === 'for')) {
            if (first.k === 'Starred') throw this.fail("a starred expression can't be used in a list comprehension");
            const c = this.parseComprehension(first, 'list'); this.expectOp(']'); return c;
          }
          const items = [first];
          while (this.eatOp(',')) { if (this.isOp(']')) break; items.push(this.parseStarItem(true)); }
          this.expectOp(']', "expected ']' — did you forget a comma between list items?");
          return { k: 'List', items, line };
        }
        if (t.value === '{') {
          this.i++;
          if (this.eatOp('}')) return { k: 'Dict', keys: [], vals: [], line };
          // dict: {k: v, **d}  set: {a, *b}
          if (this.isOp('**')) return this.parseDictRest(line, [], []);
          const open = this.isOp('('), first = this.parseStarItem(true);
          if (first.k === 'NamedExpr' && !open && this.isOp(':')) throw this.unexpected();
          if (first.k !== 'Starred' && this.eatOp(':')) {
            const v = this.parseTest();
            if (this.isCompFor()) { const c = this.parseComprehension(first, 'dict', v); this.expectOp('}'); return c; }
            return this.parseDictRest(line, [first], [v]);
          }
          if (this.isCompFor()) {
            if (first.k === 'Starred') throw this.fail("a starred expression can't be used in a set comprehension");
            const c = this.parseComprehension(first, 'set'); this.expectOp('}'); return c;
          }
          const items = [first];
          while (this.eatOp(',')) { if (this.isOp('}')) break; items.push(this.parseStarItem(true)); }
          this.expectOp('}', "expected '}' — did you forget a comma, or a ':' between a key and its value?");
          return { k: 'Set', items, line };
        }
        if (t.value === '=') throw this.fail("invalid syntax — unexpected '='. To compare, use '=='");
        if (t.value === '*') throw this.fail("a '*' can't be used here");
        break;
      case 'NEWLINE': case 'EOF':
        throw this.fail(this.plusPlus() || 'invalid syntax — the line ended, but something is missing at the end');
      case 'INDENT':
        throw err('IndentationError', 'unexpected indent', line);
    }
    throw this.unexpected();
  }
  parseDictRest(line, keys, vals) {
    if (keys.length && !this.eatOp(',')) { this.expectOp('}', "expected '}' or a comma"); return { k: 'Dict', keys, vals, line }; }
    while (!this.isOp('}')) {
      if (this.eatOp('**')) { keys.push(null); vals.push(this.parseBin(0)); }
      else {
        const k = this.parseTest();
        if (!this.isOp(':')) throw this.fail("expected ':' between the key and its value");
        this.i++;
        keys.push(k); vals.push(this.parseTest());
        if (this.isKw('for')) throw this.fail('a dict comprehension must have just one key: value before the for');
      }
      if (!this.eatOp(',')) break;
    }
    this.expectOp('}', "expected '}' — did you forget a comma between the pairs?");
    return { k: 'Dict', keys, vals, line };
  }
}
// Every expression the parser reads gets its place in the source (p to q), from its first token to its last.
// A node made inside one of these methods and returned by it gets the place here; nodes made in a loop got theirs above.
for (const m of ['parseStarList', 'parseStarItem', 'parseNamed', 'parseYield', 'parseTest', 'parseLambda', 'parseOr', 'parseAnd', 'parseNot',
  'parseComparison', 'parseBin', 'parseFactor', 'parsePower', 'parseAtomExpr', 'parseSlicePart', 'parseSubscript', 'parseStrings', 'parseAtom']) {
  const read = Parser.prototype[m];
  Parser.prototype[m] = function (a, b) {
    const i = this.i, e = read.call(this, a, b);
    if (e && e.p === undefined && this.i > i) { e.p = this.toks[i].p; e.q = this.toks[this.i - 1].q; }
    return e;
  };
}
// The docstring of a function or class: a string as its first statement.
function docOf(body) { const s = body[0]; return s && s.k === 'Expr' && s.e.k === 'Str' ? s.e.v : null; }
