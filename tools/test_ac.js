// Unit checks for the autocomplete engine (pure functions only): node test_ac.js
const fs = require('fs'), path = require('path');
const rd = p => fs.readFileSync(path.join(__dirname, p), 'utf8');
const api = new Function('esc', '$', rd('src/ui2.js') + rd('src/ac.js') +
  '\nreturn { acContext, acCands, acRank, acPlan, partnerIndent, canOvertype, maskLine, openCall };')(s => String(s), () => null);
let bad = 0, n = 0;
const ok = (cond, msg) => { n++; if (!cond) { bad++; console.log('FAIL:', msg); } };
// Code with | marking the caret -> ranked labels (null when nothing is suggested).
function sugg(src) {
  const caret = src.indexOf('|'), v = src.replace('|', ''), ctx = api.acContext(v, caret);
  if (!ctx) return null;
  const items = api.acRank(api.acCands(ctx, v), ctx.word, ctx);
  return { ctx, items, w: items.map(i => i.w) };
}
function top(src, want, k = 1) {
  const r = sugg(src);
  ok(r && want.every((w, i) => r.w[i] === w), `${JSON.stringify(src)} -> top ${JSON.stringify(r && r.w.slice(0, 6))}, wanted ${JSON.stringify(want)}`);
  return r;
}
const has = (src, w, yes = true) => { const r = sugg(src); ok(r && r.w.includes(w) === yes, `${JSON.stringify(src)} ${yes ? 'should' : 'should not'} offer ${w}: ${JSON.stringify(r && r.w.slice(0, 8))}`); };
const none = src => { const r = sugg(src); ok(r === null, `${JSON.stringify(src)} should suggest nothing, got ${JSON.stringify(r && r.w.slice(0, 5))}`); };

top('pr|', ['print']);
top('n = in|', ['int(input())', 'int', 'input']);
has('n = in|', 'in', false);
top('n = int(in|', ['input']);
has('n = int(in|', 'int(input())', false);
top('if n % 2 == 0 an|', ['and']);
top('for i i|', ['in']);
has('for i i|', 'int', false);
top('if x > 0 o|', ['or']);
top('s = input()\nprint(s.|)', ['split', 'strip']);
top('s = input().strip()\ns.u|', ['upper']);
top('w = input().split()\nw.|', ['append']);
top('"-".j|', ['join']);
top('import math\nx = math.s|', ['sqrt']);
top('import math\nx = math.|', ['sqrt', 'isqrt', 'gcd']);
top('import m|', ['math']);
const fr = top('from math import s|', ['sqrt']);
ok(fr && fr.ctx.from === true, 'from-import context is marked');
top('from math |', ['import']);
none('# pr|');
none('print("pr|');
none('x = 3.|');
none('if ..|');
none('x = ...|');
none('x = .|');
none('x = 1e|');
none('def |');
none('def f(a|');
none('for |');
none('for a, |');
has('print(x, e|', 'end');
has('print(x, s|', 'sep');
has('x = e|', 'end', false);
top('total = 0\nfor i in range(5):\n    to|', ['total']);
top('if x:\n    y = 1\n    el|', ['else', 'elif']);
top('x = a if b el|', ['else']);
const ex = sugg('else|');
ok(ex && ex.w.length === 1 && ex.w[0] === 'else', 'typing else in full leaves only the exact match: ' + JSON.stringify(ex && ex.w));
const un = sugg('x.|');
ok(un && un.w.includes('split') && un.w.includes('append') && un.w.includes('get'), 'unknown type offers text, list and dict methods');
ok(un && un.items.find(i => i.w === 'count').dt === 'text · list', 'shared method shows both types');
top('n = int(input())\nn.|', ['bit_length']);
top('import sys\nsys.stdin.r|', ['readline']);
top('import sys\nsys.|', ['stdin']);
top('s = input()\nprint(s[0].u|)', ['upper']);
top('[1, 2].a|', ['append']);
top('s = input()\nfor ch in s:\n    ch.is|', ['isdigit']);
top('d = {}\nd.g|', ['get']);
top('f|', ['for i in range(…):', 'for']);
has('x = f|', 'for i in range(…):', false);
has('x = f|', 'for', false);
top('def solve(n):\n    return n\nprint(so|)', ['solve']);
ok(sugg('def solve(n):\n    return n\nprint(so|)').items[0].t === 'solve(§)', 'own function gets parentheses');
top('x = abs(-3)\ny = x.|', ['bit_length']); // abs gives a number
top('nums = [3, 1]\nnums.s|', ['sort']);
top('print(x, end="")\ne|', ['else', 'elif']); // end= is not a variable
top('prnt|', ['print']); // letters in order
has('x = t|', 'True');
has('t|', 'True', false); // a statement doesn't start with True
top('n = int(input())\nif n > 0:\n    print(n)\nel|', ['else', 'elif']);

// else / elif line up under their if
const pi = (src, cur) => { const v = src, ls = v.length; return api.partnerIndent(v + '', ls, cur); };
ok(pi('if a:\n    x = 1\n', 4) === 0, 'else after an if body goes to 0');
ok(pi('for i in range(3):\n    if i:\n        print(i)\n', 8) === 4, 'nested if: 4');
ok(pi('if a:\n    if b:\n        x\n', 4) === 4, 'inner if at 4 stays 4');
ok(pi('if a:\n    if b:\n        x\n', 8) === 4, 'from 8 back to the inner if');
ok(pi('y = 2\n', 4) === null, 'no if: no change');
ok(pi('if a:\n    pass\nfor i in x:\n    y = i\n', 4) === null, 'an if above a for is not a partner');

// stepping over ) and closing quotes, deleting empty pairs
const ov = (src, ch) => { const s = src.indexOf('|'); return api.canOvertype(src.replace('|', ''), s, ch); };
ok(ov('print(x|)', ')') === true, 'step over ) when balanced');
ok(ov('print(int(x|)', ')') === false, 'type ) when one is missing');
ok(ov('print("a|")', '"') === true, 'step over the closing quote');
ok(ov('s = "a" + |"b"', '"') === false, 'opening a new string is not a step-over');
ok(ov('print(")|")', ')') === false, ') inside a string is typed');
ok(ov('if x > 0|:', ':') === true, 'step over the colon that ends the line');
ok(ov('x = a[1|:2]', ':') === false, 'a slice colon is typed');
ok(ov('d = {"a"|: 1}', ':') === false, 'a dict colon is typed');
ok(ov('print("a\\|")', '"') === false, 'an escaped quote is typed');
ok(ov('foo(\n    1,\n|)', ')') === true, 'step over ) on a line of its own when no bracket is missing');
ok(ov('foo(bar(\n    1,\n|)', ')') === false, 'type ) on a line of its own when one is missing');
ok(ov('x = [\n    1, 2|]', ']') === true, 'step over ] that closes a bracket of an earlier line');
// the closing quotes of a text on several lines: each of the three is stepped over
for (const c of ['"""|"""', '"""\nHi\n|"""', '"""\nHi\n"|""', '"""\nHi\n""|"', '"""Hi|"""']) ok(ov(c, '"') === true, 'step over a closing quote: ' + JSON.stringify(c));
ok(ov('"""\nHe said |"yes"\n"""', '"') === false, 'a quote inside a text in triple quotes is typed');
ok(ov("'''\nIt|'s\n'''", "'") === false, 'an apostrophe inside a text in triple quotes is typed');
ok(ov('"""\nHi\n"""\n|"a"', '"') === false, 'after a text in triple quotes, a new text starts');
// no suggestions for the words of a text on several lines, and again after it
none('"""\nThis pr|');
none("def f():\n    '''\n    Return the li|\n    '''");
top('"""\nThis\n"""\npr|', ['print']);
// Accepting a suggestion: code with | for the caret, the label to accept -> the code after, with | for the new caret.
function accept(src, label) {
  const caret = src.indexOf('|'), v = src.replace('|', ''), ctx = api.acContext(v, caret);
  if (!ctx) return null;
  const it = api.acRank(api.acCands(ctx, v), ctx.word, ctx).find(x => x.w === label);
  if (!it) return 'no ' + label;
  const p = api.acPlan(v, caret, ctx, it), out = v.slice(0, p.from) + p.text + v.slice(p.to);
  return out.slice(0, p.caret) + '|' + out.slice(p.caret);
}
const eqA = (src, label, want, msg) => { const got = accept(src, label); ok(got === want, `${msg}: got ${JSON.stringify(got)}`); };
eqA('pri|', 'print', 'print(|)', 'print puts the caret inside its brackets');
eqA('n = in|', 'int', 'n = int(|)', 'int in an expression');
eqA('pr|(x)', 'print', 'print|(x)', 'the ( that is already there is kept');
eqA('pri|nt(x)', 'print', 'print|(x)', 'the whole word is replaced, even with the caret inside it');
eqA('n = int(input())\nif n > 0:\n    print(1)\n    el|', 'else', 'n = int(input())\nif n > 0:\n    print(1)\nelse:|', 'else moves back under its if');
eqA('x = 1 if a el|', 'else', 'x = 1 if a else |', 'else inside an expression is just the word');
eqA('wh|', 'while', 'while |:', 'a block header on its own line');
console.log(`${n - bad} of ${n} autocomplete checks passed`);
process.exit(bad ? 1 : 0);
