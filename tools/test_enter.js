// What the Enter key does in the editor: node test_enter.js [n]   (n: look at every n-th place of the solutions; 1 takes a minute)
// First a table: code with | for the caret, and the code after Enter. The rules are those of VS Code with its Python add-ons.
// Then every solution of the site, with Enter at every place: inside brackets the program must stay the same program, and
// after a statement the new line must be one where the next statement can go.
const fs = require('fs'), path = require('path');
const rd = p => fs.readFileSync(path.join(__dirname, p), 'utf8');
const api = new Function('esc', '$', rd('src/ui2.js') + rd('src/ac.js') + '\nreturn { enterPlan, pyAround };')(s => String(s), () => null);
let bad = 0, n = 0;
const ok = (v, msg) => { n++; if (!v && ++bad < 30) console.log('FAIL:', msg); };
const press = (v, from, to = from) => { const p = api.enterPlan(v, from, to), out = v.slice(0, p.from) + p.text + v.slice(p.to); return { p, out, s: out.slice(0, p.caret) + '|' + out.slice(p.caret) }; };
// ‹ and › in place of |: selected text
function enter(src) {
  const i = src.search(/[|‹]/), j = src.indexOf('›');
  return j < 0 ? press(src.slice(0, i) + src.slice(i + 1), i).s : press(src.slice(0, i) + src.slice(i + 1, j) + src.slice(j + 1), i, j - 1).s;
}
const T = [
  // between two brackets: a line of its own, 4 spaces further in
  ['print(|)', 'print(\n    |\n)'],
  ['x = [|]', 'x = [\n    |\n]'],
  ['x = {|}', 'x = {\n    |\n}'],
  ['x = [  |  ]', 'x = [\n    |\n]'],
  ['foo(bar(|))', 'foo(bar(\n    |\n))'],
  ['x = [[|]]', 'x = [[\n    |\n]]'],
  ['if (|):', 'if (\n    |\n):'],
  ['class A(|):', 'class A(\n    |\n):'],
  ['def f():\n    return [|]', 'def f():\n    return [\n        |\n    ]'],
  ['x = {\n    "a": [|],\n}', 'x = {\n    "a": [\n        |\n    ],\n}'],
  ['x = [\n    [|],\n]', 'x = [\n    [\n        |\n    ],\n]'],
  ['print("(", [|])', 'print("(", [\n    |\n])'],
  ['x = foo(1)[|]', 'x = foo(1)[\n    |\n]'],
  ['foo(‹a, b›)', 'foo(\n    |\n)'],
  ['\tfoo(|)', '\tfoo(\n\t    |\n\t)'],
  // the parameters of a function stand 8 spaces in, so they don't look like its body (PEP 8)
  ['def f(|):', 'def f(\n        |\n):'],
  ['async def f(|):', 'async def f(\n        |\n):'],
  ['class A:\n    def f(|):', 'class A:\n    def f(\n            |\n    ):'],
  ['def f(a=(|)):', 'def f(a=(\n    |\n)):'],
  // right after a bracket, with something behind the caret
  ['print(|x)', 'print(\n    |x)'],
  ['x = [|1, 2]', 'x = [\n    |1, 2]'],
  ['x = [| 1, 2]', 'x = [\n    |1, 2]'],
  ['foo(|', 'foo(\n    |'],
  ['foo(  # why|', 'foo(  # why\n    |'],
  // further on in brackets: under the first thing after the bracket
  ['print(x|)', 'print(x\n      |)'],
  ['print("a", |b)', 'print("a", \n      |b)'],
  ['print("a",| b)', 'print("a",\n      |b)'],
  ['x = [1, 2, |3]', 'x = [1, 2, \n     |3]'],
  ['foo(a, bar(b, |c))', 'foo(a, bar(b, \n           |c))'],
  ['foo(a, bar(b), |c)', 'foo(a, bar(b), \n    |c)'],
  ['def f(a, |b):', 'def f(a, \n      |b):'],
  ['for i in range(n|):', 'for i in range(n\n               |):'],
  ['if x:\n    print(max(a,|b))', 'if x:\n    print(max(a,\n              |b))'],
  // in brackets that are open since an earlier line: like the line before
  ['x = {\n    "a": 1,|\n}', 'x = {\n    "a": 1,\n    |\n}'],
  ['x = [1,\n     2,|', 'x = [1,\n     2,\n     |'],
  ['x = [\n  1,|\n]', 'x = [\n  1,\n  |\n]'],
  ['foo(\n    a|)', 'foo(\n    a\n    |)'],
  ['foo(\n    |\n)', 'foo(\n\n    |\n)'],
  ['foo(a,\n    bar(1,\n        2), |b)', 'foo(a,\n    bar(1,\n        2), \n    |b)'],
  ['print(max(1,\n          2), |3)', 'print(max(1,\n          2), \n      |3)'],
  ['x = {\n    "a": [\n        1,\n    ],|\n}', 'x = {\n    "a": [\n        1,\n    ],\n    |\n}'],
  ['x = [\n    # the first\n    1,  # one|\n]', 'x = [\n    # the first\n    1,  # one\n    |\n]'],
  // texts in triple quotes: the next line starts where this one does, and the closing quotes go down with the caret
  ['"""|"""', '"""\n|"""'],
  ["'''|'''", "'''\n|'''"],
  ['```|```', '```\n|```'],
  ['def f():\n    """|"""', 'def f():\n    """\n    |"""'],
  ['def f():\n    """|\n    """', 'def f():\n    """\n    |\n    """'],
  ['def f():\n    """\n    Hello|\n    """', 'def f():\n    """\n    Hello\n    |\n    """'],
  ['def f():\n    """\n    Hello\n    |"""', 'def f():\n    """\n    Hello\n\n    |"""'],
  ['s = """(|)"""', 's = """(\n|)"""'],
  ['s = """one| two"""', 's = """one\n| two"""'],
  ['s = f"""{a}|"""', 's = f"""{a}\n|"""'],
  ['print("""|""")', 'print("""\n|""")'],
  ['s = """a\n    b"""|', 's = """a\n    b"""\n|'],
  ['    s = """a\nb"""|', '    s = """a\nb"""\n    |'],
  ['"""a\\"""|"""', '"""a\\"""\n|"""'],
  // a text in single quotes breaks where the caret is, as in VS Code
  ['x = "He|llo"', 'x = "He\n|llo"'],
  ['print("Hello|")', 'print("Hello\n      |")'],
  ['print("(|)")', 'print("(\n      |)")'],
  ['x = "It\'s [|]"', 'x = "It\'s [\n|]"'],
  // after a statement
  ['x = 1|', 'x = 1\n|'],
  ['    x = 1|', '    x = 1\n    |'],
  ['x = |1', 'x = \n|1'],
  ['a = 1; b| = 2', 'a = 1; b\n|= 2'],
  ['if x > 0:|', 'if x > 0:\n    |'],
  ['if x > 0|:', 'if x > 0:\n    |'],
  ['while |:  # wait', 'while :  # wait\n    |'],
  ['if x > 0:  # yes|', 'if x > 0:  # yes\n    |'],
  ['if x > 0: |print(1)', 'if x > 0: \n    |print(1)'],
  ['else:|', 'else:\n    |'],
  ['    else:|', '    else:\n        |'],
  ['if (a and\n        b):|', 'if (a and\n        b):\n    |'],
  ['if a and \\\n        b:|', 'if a and \\\n        b:\n    |'],
  ['def f(\n        a,\n):|', 'def f(\n        a,\n):\n    |'],
  ['if x == ":"|', 'if x == ":"\n|'],
  ['if x[1:|', 'if x[1:\n     |'],
  ['x = {"a":|', 'x = {"a":\n     |'],
  ['x = [1,\n     2]|', 'x = [1,\n     2]\n|'],
  ['    x = foo(\n        1,\n    )|', '    x = foo(\n        1,\n    )\n    |'],
  ['x = 1 + \\|', 'x = 1 + \\\n|'],
  ['    x = 1 + \\\n        2|', '    x = 1 + \\\n        2\n    |'],
  // the end of a block: back to the block around it
  ['def f():\n    return 1|', 'def f():\n    return 1\n|'],
  ['def f():\n    return|', 'def f():\n    return\n|'],
  ['def f():\n    return [1,\n            2]|', 'def f():\n    return [1,\n            2]\n|'],
  ['def f():\n    return foo(1, |2)', 'def f():\n    return foo(1, \n               |2)'],
  ['for i in x:\n    if i:\n        break|', 'for i in x:\n    if i:\n        break\n    |'],
  ['for i in x:\n    if i:\n        continue  # next|', 'for i in x:\n    if i:\n        continue  # next\n    |'],
  ['for i in x:\n  if i:\n    pass|', 'for i in x:\n  if i:\n    pass\n  |'],
  ['if x:\n    s = """\nzero\n"""\n    pass|', 'if x:\n    s = """\nzero\n"""\n    pass\n|'],
  ['if x:\n    raise ValueError("no")|', 'if x:\n    raise ValueError("no")\n|'],
  ['if x: return|', 'if x: return\n|'],
  ['    if x: return|', '    if x: return\n    |'],
  ['    return_value = 1|', '    return_value = 1\n    |'],
  ['pass|', 'pass\n|'],
  // comments go on as comments
  ['# one |two', '# one \n# |two'],
  ['# one| two', '# one\n# |two'],
  ['    # one|', '    # one\n    |'],
  ['    # one |two', '    # one \n    # |two'],
  ['x = 1  # one |two', 'x = 1  # one \n# |two'],
  ['if x:\n    pass\n# note|', 'if x:\n    pass\n# note\n|'],
  ['# if x:|', '# if x:\n|'],
  ['# print(|)', '# print(\n# |)'],
  // empty lines, and in front of a line
  ['|', '\n|'],
  ['    |', '\n    |'],
  ['|x = 1', '\n|x = 1'],
  ['    |x = 1', '\n    |x = 1'],
  ['  |  x = 1', '\n  |  x = 1'],
  ['if x:\n    |\n    y = 1', 'if x:\n\n    |\n    y = 1'],
  ['x = 1\n‹y = 2\n›z = 3', 'x = 1\n\n|z = 3'],
  ['x = ‹1\ny = ›2', 'x = \n|2'],
];
for (const [src, want] of T) { const got = enter(src); ok(got === want, `${JSON.stringify(src)}\n   gives ${JSON.stringify(got)}\n   not   ${JSON.stringify(want)}`); }
const table = n;

// ---------- every solution, Enter at every place ----------
// PyMini's own tokens say where the brackets and texts are, so the two ways to read a program check each other.
const Py = require('./pymini.js'), srcs = [...Object.values(JSON.parse(rd('solx.json'))).flat().map(w => w.c), ...JSON.parse(rd('ex.json')).ex.flatMap(X => X.sols.map(s => s.c))];
const every = +process.argv[2] || 8, toks = v => Py.tokenize(v), says = ts => ts.map(t => t.type + ':' + (t.type === 'FSTR' ? t.type : String(t.value))).join('\n');
const did = { brackets: 0, texts: 0, comments: 0, blanks: 0, statements: 0 };
let turn = 0;
for (const v of srcs) {
  const ts = toks(v), same = says(ts);
  let depth = 0, k = 0;
  for (let at = 0; at <= v.length; at++) {
    for (; k < ts.length && ts[k].q <= at && ts[k].type !== 'EOF'; k++) if (ts[k].type === 'OP') depth += '([{'.includes(ts[k].value) ? 1 : ')]}'.includes(ts[k].value) ? -1 : 0;
    if (++turn % every) continue;
    const t = ts[k], inside = t && t.p < at && at < t.q, a = api.pyAround(v, at), where = () => JSON.stringify(v.slice(Math.max(0, at - 60), at) + '|' + v.slice(at, at + 30));
    if (inside && !/STR/.test(t.type)) { if (/NAME|KW|NUM|OP/.test(t.type)) continue; } // in the middle of a word
    const text = inside && /STR/.test(t.type) ? /^[a-zA-Z]*("""|\'\'\'|"|\')/.exec(v.slice(t.p, t.q)) : null;
    if (text && (at < t.p + text[0].length || at > t.q - text[1].length)) continue; // among the quotes
    ok(a.open.length === depth && (a.q || '') === (text ? text[1] : ''), `brackets ${a.open.length}, not ${depth}, or text ${a.q}, not ${text && text[1]}: ${where()}`);
    const r = press(v, at), rest = v.slice(at, (v.indexOf('\n', at) + 1 || v.length + 1) - 1), before = v.slice(v.lastIndexOf('\n', at - 1) + 1, at);
    ok(r.out.replace(/\s|#/g, '') === v.replace(/\s|#/g, '') && r.p.caret <= r.out.length, `Enter changed more than blanks: ${where()}`);
    if (text) {
      if (text[1].length === 1) continue; // broken, as asked
      did.texts++;
      ok(says(toks(r.out)).replace(/\s/g, '') === same.replace(/\s/g, ''), `the text is not the same: ${where()}`);
    } else if (a.com || depth || !before.trim()) {
      did[a.com ? 'comments' : depth ? 'brackets' : 'blanks']++;
      ok(says(toks(r.out)) === same, `not the same program: ${where()} -> ${JSON.stringify(r.s.slice(Math.max(0, r.p.caret - 60), r.p.caret + 30))}`);
    } else if (/^\s*(:?\s*(#.*)?)$/.test(rest)) { // the end of a statement: another one fits there, except in front of else and the like
      const more = r.out.slice(0, r.p.caret) + 'pass' + r.out.slice(r.p.caret), then = v.slice(at).replace(/^[^\n]*\n/, '').match(/^(?:\s*(?:#[^\n]*)?\n)*[ \t]*(\w*)/)[1];
      if (/^(else|elif|except|finally|case)$/.test(then) || before.trimStart()[0] === '@') continue; // (a decorator needs its def or class)
      did.statements++;
      let err = null;
      try { Py.compile(more); } catch (e) { err = e; }
      ok(!err, `a statement does not fit on the new line (${err && err.message}): ${where()} -> ${JSON.stringify(r.s.slice(Math.max(0, r.p.caret - 60), r.p.caret + 30))}`);
    }
  }
}
console.log(`${srcs.length} programs: Enter ${Object.entries(did).map(([w, c]) => `${c} times in ${w}`).join(', ')}`);
console.log(`${n - bad} of ${n} checks passed (${table} in the table)`);
process.exit(bad ? 1 : 0);
