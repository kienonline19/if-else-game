
// ===================== Tokenizer =====================
const KEYWORDS = new Set(['False', 'None', 'True', 'and', 'as', 'assert', 'async', 'await', 'break', 'class', 'continue', 'def', 'del', 'elif', 'else', 'except', 'finally', 'for', 'from', 'global', 'if', 'import', 'in', 'is', 'lambda', 'nonlocal', 'not', 'or', 'pass', 'raise', 'return', 'try', 'while', 'with', 'yield']);
const OPS3 = ['**=', '//=', '>>=', '<<=', '...'];
const OPS2 = ['**', '//', '==', '!=', '<=', '>=', '+=', '-=', '*=', '/=', '%=', '&=', '|=', '^=', '->', '<<', '>>', ':=', '<>'];
const OPS1 = '+-*/%<>=()[]{},:.;@&|^~!';
const NUM_RE = /0[xX][0-9a-fA-F_]+|0[oO][0-7_]+|0[bB][01_]+|(?:\d[\d_]*\.?[\d_]*|\.\d[\d_]*)(?:[eE][+-]?\d+)?/y;
const ID_RE = /[A-Za-z_À-￿][A-Za-z0-9_À-￿]*/y;
const AUG_OPS = new Set(['+=', '-=', '*=', '/=', '//=', '%=', '**=', '&=', '|=', '^=', '<<=', '>>=']);
const CMP_OPS = new Set(['<', '>', '==', '>=', '<=', '!=']);

function tokenize(src) {
  src = src.replace(/\r\n?/g, '\n').replace(/\t/g, '    ').replace(/ /g, ' ')
    .replace(/[“”]/g, '"').replace(/[‘’]/g, "'");
  if (!src.endsWith('\n')) src += '\n';
  const toks = [], indents = [0], brackets = [];
  const n = src.length;
  let pos = 0, line = 1, lineStart = true;
  const add = (type, value, ln = line) => toks.push({ type, value, line: ln });
  const syntax = (msg, ln = line) => err('SyntaxError', msg, ln);

  function readString(prefix) {
    const q = src[pos], triple = src.substr(pos, 3) === q + q + q, startLine = line;
    const raw = prefix.includes('r'), isF = prefix.includes('f');
    pos += triple ? 3 : 1;
    let out = '';
    for (;;) {
      if (pos >= n) throw err('SyntaxError', 'unterminated string literal (a closing quote is missing)', startLine);
      const c = src[pos];
      if (triple ? src.substr(pos, 3) === q + q + q : c === q) { pos += triple ? 3 : 1; break; }
      if (c === '\n') {
        if (!triple) throw err('SyntaxError', 'unterminated string literal (a closing quote is missing)', startLine);
        line++;
      }
      if (c === '\\') {
        const d = src[pos + 1];
        pos += 2;
        if (raw) { out += '\\' + (d || ''); if (d === '\n') line++; continue; }
        switch (d) {
          case 'n': out += '\n'; break;
          case 't': out += '\t'; break;
          case 'r': out += '\r'; break;
          case '\\': out += '\\'; break;
          case "'": out += "'"; break;
          case '"': out += '"'; break;
          case '0': out += '\0'; break;
          case 'a': out += '\x07'; break;
          case 'b': out += '\b'; break;
          case '\n': line++; break;
          default: out += '\\' + (d || '');
        }
        continue;
      }
      out += c; pos++;
    }
    add(isF ? 'FSTR' : 'STR', out, startLine);
  }

  while (pos < n) {
    if (lineStart) {
      lineStart = false;
      let col = 0, p = pos;
      while (p < n && src[p] === ' ') { col++; p++; }
      if (p >= n) { pos = p; break; }
      if (src[p] === '\n' || src[p] === '#') {
        while (p < n && src[p] !== '\n') p++;
        pos = p + 1; line++; lineStart = true; continue;
      }
      const top = indents[indents.length - 1];
      if (col > top) { indents.push(col); add('INDENT', col); }
      else if (col < top) {
        while (col < indents[indents.length - 1]) { indents.pop(); add('DEDENT', col); }
        if (col !== indents[indents.length - 1]) throw err('IndentationError', 'unindent does not match any outer indentation level', line);
      }
      pos = p;
      continue;
    }
    const ch = src[pos];
    if (ch === '\n') {
      if (brackets.length === 0) { add('NEWLINE', ''); lineStart = true; }
      pos++; line++;
      continue;
    }
    if (ch === ' ') { pos++; continue; }
    if (ch === '#') { while (pos < n && src[pos] !== '\n') pos++; continue; }
    if (ch === '\\') {
      if (src[pos + 1] === '\n') { pos += 2; line++; continue; }
      throw syntax('unexpected character after line continuation character');
    }
    if ((ch >= '0' && ch <= '9') || (ch === '.' && src[pos + 1] >= '0' && src[pos + 1] <= '9')) {
      NUM_RE.lastIndex = pos;
      const text = NUM_RE.exec(src)[0];
      pos += text.length;
      ID_RE.lastIndex = pos;
      const after = ID_RE.exec(src);
      if (after && after.index === pos && !KEYWORDS.has(after[0]))
        throw syntax(`invalid number '${text}${after[0]}' — did you forget a * between ${text} and ${after[0]}?`);
      const clean = text.replace(/_/g, '');
      if (/^0[xob]/i.test(clean)) add('NUM', BigInt(clean));
      else if (/[.eE]/.test(clean)) add('NUM', parseFloat(clean));
      else {
        if (clean.length > 1 && clean[0] === '0' && /[1-9]/.test(clean)) throw syntax('leading zeros in numbers are not allowed (write 7 instead of 07)');
        add('NUM', BigInt(clean));
      }
      continue;
    }
    if (/[A-Za-z_À-￿]/.test(ch)) {
      ID_RE.lastIndex = pos;
      const word = ID_RE.exec(src)[0];
      const nx = src[pos + word.length];
      if ((nx === '"' || nx === "'") && /^(?:[rRuUbBfF]|[rR][fFbB]|[fFbB][rR])$/.test(word)) {
        pos += word.length;
        readString(word.toLowerCase());
        continue;
      }
      pos += word.length;
      add(KEYWORDS.has(word) ? 'KW' : 'NAME', word);
      continue;
    }
    if (ch === '"' || ch === "'") { readString(''); continue; }
    let op = null;
    const s3 = src.substr(pos, 3), s2 = src.substr(pos, 2);
    if (OPS3.includes(s3)) op = s3; else if (OPS2.includes(s2)) op = s2; else if (OPS1.includes(ch)) op = ch;
    if (!op) throw syntax(`invalid character '${ch}' in your code`);
    if (op === '<>') throw syntax("invalid syntax — use != for 'not equal'");
    if (op === '!') throw syntax("invalid syntax — Python uses 'not' (and != for 'not equal'), not '!'");
    if ('([{'.includes(op)) brackets.push({ ch: op, line });
    else if (')]}'.includes(op)) {
      const open = brackets.pop();
      const want = { ')': '(', ']': '[', '}': '{' }[op];
      if (!open) throw syntax(`unmatched '${op}' — there is no opening bracket for it`);
      if (open.ch !== want) throw syntax(`closing bracket '${op}' does not match opening bracket '${open.ch}'${open.line !== line ? ' on line ' + open.line : ''}`);
    }
    add('OP', op);
    pos += op.length;
  }
  if (brackets.length) { const b = brackets[brackets.length - 1]; throw err('SyntaxError', `'${b.ch}' was never closed`, b.line); }
  const last = toks[toks.length - 1];
  if (last && last.type !== 'NEWLINE' && last.type !== 'DEDENT') add('NEWLINE', '');
  while (indents.length > 1) { indents.pop(); add('DEDENT', 0); }
  add('EOF', '');
  return toks;
}

// ===================== f-strings =====================
function scanTop(s, i, stops) { // find first top-level char in `stops`, skipping brackets and quotes
  let depth = 0, q = null;
  for (; i < s.length; i++) {
    const d = s[i];
    if (q) { if (d === q) q = null; continue; }
    if (d === '"' || d === "'") { q = d; continue; }
    if ('([{'.includes(d)) depth++;
    else if (depth > 0 && ')]}'.includes(d)) depth--;
    else if (depth === 0 && stops(d, i)) return i;
  }
  return -1;
}
function parseFString(text, line) {
  const parts = [];
  let i = 0, lit = '';
  while (i < text.length) {
    const c = text[i];
    if (c === '{') {
      if (text[i + 1] === '{') { lit += '{'; i += 2; continue; }
      const j = scanTop(text, i + 1, d => d === '}');
      if (j < 0) throw err('SyntaxError', "f-string: expecting '}'", line);
      const inner = text.slice(i + 1, j);
      let k = scanTop(inner, 0, (d, at) => d === ':' || (d === '!' && inner[at + 1] !== '='));
      if (k < 0) k = inner.length;
      let exprText = inner.slice(0, k), rest = inner.slice(k), conv = '', spec = '';
      if (rest[0] === '!') { conv = rest[1]; rest = rest.slice(2); }
      if (rest[0] === ':') spec = rest.slice(1);
      let selfDoc = '';
      const mEq = /^(.*[^=!<>])=(\s*)$/s.exec(exprText);
      if (mEq) { selfDoc = exprText; exprText = mEq[1]; if (!conv && !spec) conv = 'r'; }
      if (!exprText.trim()) throw err('SyntaxError', 'f-string: empty expression not allowed', line);
      if (lit || selfDoc) { parts.push(lit + selfDoc); lit = ''; }
      parts.push({ e: parseExpressionText(exprText, line), conv, spec: spec.includes('{') ? parseFString(spec, line) : spec });
      i = j + 1;
    } else if (c === '}') {
      if (text[i + 1] === '}') { lit += '}'; i += 2; continue; }
      throw err('SyntaxError', "f-string: single '}' is not allowed", line);
    } else { lit += c; i++; }
  }
  if (lit) parts.push(lit);
  return parts;
}
function parseExpressionText(text, line) {
  const toks = tokenize('(' + text + ')');
  for (const t of toks) t.line = line;
  const p = new Parser(toks);
  const e = p.parseTestList();
  if (p.tok.type !== 'NEWLINE' && p.tok.type !== 'EOF') throw err('SyntaxError', 'f-string: invalid expression', line);
  return e;
}

// ===================== Parser =====================
class Parser {
  constructor(toks) { this.toks = toks; this.i = 0; this.loops = 0; this.funcs = 0; }
  get tok() { return this.toks[this.i]; }
  peek(k = 1) { return this.toks[Math.min(this.i + k, this.toks.length - 1)]; }
  next() { return this.toks[this.i++]; }
  isOp(v) { const t = this.tok; return t.type === 'OP' && t.value === v; }
  isKw(v) { const t = this.tok; return t.type === 'KW' && t.value === v; }
  eatOp(v) { if (this.isOp(v)) { this.i++; return true; } return false; }
  eatKw(v) { if (this.isKw(v)) { this.i++; return true; } return false; }
  fail(msg, t = this.tok) { return err('SyntaxError', msg, t.line); }
  expectOp(v, msg) { if (!this.eatOp(v)) throw this.fail(msg || `expected '${v}'`); }
  expectName(what = 'a name') {
    const t = this.tok;
    if (t.type === 'NAME') { this.i++; return t.value; }
    if (t.type === 'KW') throw this.fail(`'${t.value}' is a Python keyword, so it can't be used as a name`);
    throw this.fail(`expected ${what} here`);
  }
  describe(t) {
    if (t.type === 'NEWLINE') return 'the end of the line';
    if (t.type === 'EOF') return 'the end of the program';
    if (t.type === 'STR' || t.type === 'FSTR') return 'a string';
    if (t.type === 'NUM') return `the number ${t.value}`;
    return `'${t.value}'`;
  }
  unexpected() {
    const t = this.tok;
    if (t.type === 'INDENT') return err('IndentationError', 'unexpected indent (this line has extra spaces at the start)', t.line);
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
    if (t.type === 'KW') {
      switch (t.value) {
        case 'if': return [this.parseIf()];
        case 'while': return [this.parseWhile()];
        case 'for': return [this.parseFor()];
        case 'def': return [this.parseDef()];
        case 'elif': case 'else':
          throw this.fail(`'${t.value}' without a matching 'if' — it must line up exactly under its 'if' (same number of spaces)`);
        case 'class': case 'try': case 'with': case 'except': case 'finally': case 'yield': case 'async':
        case 'await': case 'raise': case 'del': case 'assert': case 'nonlocal':
          throw this.fail(`'${t.value}' is not available in this game (it only knows the Python you need for the puzzles)`);
      }
    }
    return this.parseSimpleLine();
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
  parseSmall() {
    const t = this.tok, line = t.line;
    if (t.type === 'KW') {
      switch (t.value) {
        case 'pass': this.i++; return { k: 'Pass', line };
        case 'break': case 'continue':
          this.i++;
          if (!this.loops) throw this.fail(`'${t.value}' can only be used inside a loop`, t);
          return { k: t.value === 'break' ? 'Break' : 'Continue', line };
        case 'return': {
          this.i++;
          if (!this.funcs) throw this.fail("'return' can only be used inside a function (def)", t);
          const end = this.tok.type === 'NEWLINE' || this.tok.type === 'EOF' || this.isOp(';');
          return { k: 'Return', value: end ? null : this.parseTestList(), line };
        }
        case 'global': {
          this.i++;
          const names = [this.expectName()];
          while (this.eatOp(',')) names.push(this.expectName());
          return { k: 'Global', names, line };
        }
        case 'import': {
          this.i++;
          const names = [];
          do {
            const name = this.expectName('a module name');
            const as = this.eatKw('as') ? this.expectName() : null;
            names.push({ name, as });
          } while (this.eatOp(','));
          return { k: 'Import', names, line };
        }
        case 'from': {
          this.i++;
          const mod = this.expectName('a module name');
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
            if (paren) this.expectOp(')');
          }
          return { k: 'ImportFrom', mod, names, line };
        }
      }
    }
    if (t.type === 'NAME' && t.value === 'print' && ['STR', 'NAME', 'NUM', 'FSTR'].includes(this.peek().type))
      throw this.fail("Missing parentheses in call to 'print'. Write it like print(...)");
    const first = this.parseTestList();
    if (this.isOp('=')) {
      const targets = [first];
      while (this.eatOp('=')) targets.push(this.parseTestList());
      const value = targets.pop();
      for (const tg of targets) this.checkTarget(tg);
      return { k: 'Assign', targets, value, line };
    }
    const t2 = this.tok;
    if (t2.type === 'OP' && AUG_OPS.has(t2.value)) {
      this.i++;
      this.checkTarget(first, true);
      return { k: 'AugAssign', target: first, op: t2.value.slice(0, -1), value: this.parseTestList(), line };
    }
    if (this.isOp(':')) throw this.fail("unexpected ':' — only lines that start with if, elif, else, while, for or def end with ':'");
    return { k: 'Expr', e: first, line };
  }
  checkTarget(e, aug) {
    if (e.k === 'Name' || e.k === 'Index' || e.k === 'Attr') return;
    if (!aug && (e.k === 'Tuple' || e.k === 'List')) { e.items.forEach(x => this.checkTarget(x)); return; }
    if (e.k === 'Call') throw err('SyntaxError', "can't assign to a function call — did you mean '==' to compare?", e.line);
    if (e.k === 'Const' || e.k === 'Num' || e.k === 'Str' || e.k === 'FStr')
      throw err('SyntaxError', "can't assign to a literal — put the variable name on the LEFT of '=' (like x = 5)", e.line);
    throw err('SyntaxError', "can't assign to this expression — maybe you meant '==' to compare?", e.line);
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
    const test = this.parseTest();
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
    const test = this.parseTest();
    const body = this.parseLoopBody('while', line);
    return { k: 'While', test, body, orelse: this.parseLoopElse(), line };
  }
  parseFor() {
    const line = this.next().line;
    const target = this.parseTargetList();
    if (!this.eatKw('in')) throw this.fail("expected 'in' after the loop variable (like: for i in range(5):)");
    const iter = this.parseTestList();
    const body = this.parseLoopBody('for', line);
    return { k: 'For', target, iter, body, orelse: this.parseLoopElse(), line };
  }
  parseTargetList() {
    const items = [this.parseTarget()];
    let comma = false;
    while (this.isOp(',')) { comma = true; this.i++; if (this.isKw('in') || this.isOp('=')) break; items.push(this.parseTarget()); }
    return comma ? { k: 'Tuple', items, line: items[0].line } : items[0];
  }
  parseTarget() {
    if (this.isOp('(') || this.isOp('[')) {
      const close = this.isOp('(') ? ')' : ']', line = this.next().line;
      const inner = this.parseTargetList();
      this.expectOp(close);
      return inner.k === 'Tuple' ? inner : { k: 'Tuple', items: [inner], line };
    }
    const e = this.parseAtomExpr();
    this.checkTarget(e);
    return e;
  }
  parseDef() {
    const line = this.next().line;
    const name = this.expectName('a function name');
    this.expectOp('(', "expected '(' after the function name");
    const params = [];
    let seenDefault = false;
    while (!this.isOp(')')) {
      if (this.isOp('*') || this.isOp('**')) throw this.fail('*args and **kwargs are not available in this game');
      const pname = this.expectName('a parameter name');
      if (this.eatOp(':')) this.parseTest();
      let def = null;
      if (this.eatOp('=')) { def = this.parseTest(); seenDefault = true; }
      else if (seenDefault) throw this.fail('a parameter without a default value cannot follow one with a default value');
      params.push({ name: pname, def });
      if (!this.eatOp(',')) break;
    }
    this.expectOp(')', "expected ')' to close the parameter list");
    if (this.eatOp('->')) this.parseTest();
    const savedLoops = this.loops;
    this.loops = 0; this.funcs++;
    try { return { k: 'Def', name, params, body: this.parseBlock('def', line), line }; }
    finally { this.loops = savedLoops; this.funcs--; }
  }

  // ----- expressions -----
  atExprEnd() {
    const t = this.tok;
    return t.type === 'NEWLINE' || t.type === 'EOF' || (t.type === 'OP' && (')]}=;:'.includes(t.value) || AUG_OPS.has(t.value)));
  }
  parseTestList() {
    const line = this.tok.line;
    const first = this.parseTestStar();
    if (!this.isOp(',')) return first;
    const items = [first];
    while (this.eatOp(',')) { if (this.atExprEnd()) break; items.push(this.parseTestStar()); }
    return { k: 'Tuple', items, line };
  }
  parseTestStar() {
    if (this.isOp('*')) throw this.fail("a '*' can't be used here");
    return this.parseTest();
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
    const line = this.next().line, params = [];
    while (!this.isOp(':')) {
      const name = this.expectName('a parameter name');
      params.push({ name, def: this.eatOp('=') ? this.parseTest() : null });
      if (!this.eatOp(',')) break;
    }
    this.expectOp(':');
    return { k: 'Lambda', params, body: this.parseTest(), line };
  }
  parseOr() {
    let l = this.parseAnd();
    while (this.isKw('or')) { const line = this.next().line; l = { k: 'BoolOp', op: 'or', l, r: this.parseAnd(), line }; }
    return l;
  }
  parseAnd() {
    let l = this.parseNot();
    while (this.isKw('and')) { const line = this.next().line; l = { k: 'BoolOp', op: 'and', l, r: this.parseNot(), line }; }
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
      if (t.value === '@') throw this.fail("'@' is not supported here");
      l = { k: 'BinOp', op: t.value, l, r: this.parseBin(level + 1), line: t.line };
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
    const base = this.parseAtomExpr();
    if (this.isOp('**')) { const t = this.next(); return { k: 'BinOp', op: '**', l: base, r: this.parseFactor(), line: t.line }; }
    return base;
  }
  parseAtomExpr() {
    let e = this.parseAtom();
    for (;;) {
      const t = this.tok;
      if (t.type !== 'OP') break;
      if (t.value === '(') { this.i++; e = this.parseCall(e, t.line); }
      else if (t.value === '[') { this.i++; e = { k: 'Index', obj: e, idx: this.parseSubscript(), line: t.line }; this.expectOp(']', "expected ']'"); }
      else if (t.value === '.') { this.i++; e = { k: 'Attr', obj: e, name: this.expectName('a name after the dot'), line: t.line }; }
      else break;
    }
    return e;
  }
  parseCall(fn, line) {
    const args = [], kwargs = [];
    while (!this.isOp(')')) {
      if (this.eatOp('*')) args.push({ star: true, e: this.parseTest() });
      else if (this.isOp('**')) throw this.fail('**kwargs is not available in this game');
      else if (this.tok.type === 'NAME' && this.peek().type === 'OP' && this.peek().value === '=') {
        const name = this.next().value; this.i++;
        kwargs.push({ name, e: this.parseTest() });
      } else {
        if (kwargs.length) throw this.fail('a positional argument cannot come after a keyword argument');
        let e = this.parseTest();
        if (this.isKw('for')) e = this.parseComprehension(e, 'gen');
        args.push({ e });
      }
      if (!this.eatOp(',')) break;
    }
    if (!this.isOp(')')) {
      if (this.isOp('=')) throw this.fail("invalid syntax — use '==' to compare inside brackets");
      throw this.fail("expected ')' — did you forget a comma between the values, or a closing bracket?");
    }
    this.i++;
    return { k: 'Call', fn, args, kwargs, line };
  }
  parseSubscript() {
    let lo = null, hi = null, step = null;
    if (!this.isOp(':')) { lo = this.parseTest(); if (!this.isOp(':')) return lo; }
    this.i++;
    if (!this.isOp(']') && !this.isOp(':')) hi = this.parseTest();
    if (this.eatOp(':') && !this.isOp(']')) step = this.parseTest();
    return { k: 'Slice', lo, hi, step };
  }
  parseComprehension(elt, kind) {
    const gens = [];
    while (this.isKw('for')) {
      this.i++;
      const target = this.parseTargetList();
      if (!this.eatKw('in')) throw this.fail("expected 'in'");
      const iter = this.parseOr(), ifs = [];
      while (this.isKw('if')) { this.i++; ifs.push(this.parseOr()); }
      gens.push({ target, iter, ifs });
    }
    return { k: 'Comp', kind, elt, gens, line: elt.line };
  }
  parseAtom() {
    const t = this.tok, line = t.line;
    switch (t.type) {
      case 'NUM': this.i++; return { k: 'Num', v: t.value, line };
      case 'NAME': this.i++; return { k: 'Name', id: t.value, line };
      case 'STR': case 'FSTR': {
        const parts = []; let hasF = false;
        while (this.tok.type === 'STR' || this.tok.type === 'FSTR') {
          const s = this.next();
          if (s.type === 'STR') parts.push(s.value);
          else { hasF = true; parts.push(...parseFString(s.value, s.line)); }
        }
        return hasF ? { k: 'FStr', parts, line } : { k: 'Str', v: parts.join(''), line };
      }
      case 'KW':
        if (t.value === 'True' || t.value === 'False' || t.value === 'None') {
          this.i++;
          return { k: 'Const', v: t.value === 'None' ? null : t.value === 'True', line };
        }
        if (t.value === 'else' || t.value === 'elif') throw this.fail(`'${t.value}' must start its own line`);
        throw this.fail(`'${t.value}' can't be used here`);
      case 'OP':
        if (t.value === '(') {
          this.i++;
          if (this.eatOp(')')) return { k: 'Tuple', items: [], line };
          const first = this.parseTest();
          if (this.isKw('for')) { const c = this.parseComprehension(first, 'gen'); this.expectOp(')'); return c; }
          if (this.eatOp(')')) return first;
          const items = [first];
          while (this.eatOp(',')) { if (this.isOp(')')) break; items.push(this.parseTest()); }
          this.expectOp(')', "expected ')' — did you forget a comma or a closing bracket?");
          return { k: 'Tuple', items, line };
        }
        if (t.value === '[') {
          this.i++;
          if (this.eatOp(']')) return { k: 'List', items: [], line };
          const first = this.parseTest();
          if (this.isKw('for')) { const c = this.parseComprehension(first, 'list'); this.expectOp(']'); return c; }
          const items = [first];
          while (this.eatOp(',')) { if (this.isOp(']')) break; items.push(this.parseTest()); }
          this.expectOp(']', "expected ']' — did you forget a comma between list items?");
          return { k: 'List', items, line };
        }
        if (t.value === '{') {
          this.i++;
          const keys = [], vals = [];
          if (this.eatOp('}')) return { k: 'Dict', keys, vals, line };
          do {
            if (this.isOp('}')) break;
            keys.push(this.parseTest());
            if (!this.isOp(':')) throw this.fail('sets are not available in this game — use a list [ ] instead');
            this.i++;
            vals.push(this.parseTest());
            if (this.isKw('for')) throw this.fail('dict comprehensions are not available in this game');
          } while (this.eatOp(','));
          this.expectOp('}');
          return { k: 'Dict', keys, vals, line };
        }
        if (t.value === '=') throw this.fail("invalid syntax — unexpected '='. To compare, use '=='");
        break;
      case 'NEWLINE': case 'EOF':
        throw this.fail('invalid syntax — the line ended, but something is missing at the end');
      case 'INDENT':
        throw err('IndentationError', 'unexpected indent', line);
    }
    throw this.unexpected();
  }
}
