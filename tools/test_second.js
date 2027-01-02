// The second answers of ex_second.py (ex2_*.py), run by the site's own Python on every test and judged as the page judges
// a player's program: node test_second.js [units or problems, such as 5 or 077]
// test_ex.js does the same with the site's solutions. These answers were written without them and in another style (classes,
// fractions, regular expressions, decimals), so they also try much more of the site's Python. Needs ex.json and a build.
const fs = require('fs'), os = require('os'), path = require('path');
const { Worker, isMainThread, parentPort } = require('worker_threads');
const read = f => fs.readFileSync(path.join(__dirname, f), 'utf8');
const only = process.argv.slice(2);
const MODULES = ['ex2_core', 'ex2_01', 'ex2_05', 'ex2_06', 'ex2_08', 'ex2_09'];
// Reads [problem, input, input, ...] and prints each answer, or #wrong for an input that breaks the rules.
// #any: the problem accepts many answers, and ex_second.py has checked the expected one.
const MAIN = `import json, sys
import ${MODULES.slice(1).join(', ')}
from ex2_core import Rows, Text, Wrong, answer

def word(v):
    if isinstance(v, str):
        return str(v)
    return str(int(v)) if v == int(v) else repr(float(v))

def show(v):
    if callable(v):
        return '#any'
    if isinstance(v, Text):
        return str(v)
    if isinstance(v, Rows):
        return '\\n'.join(' '.join(map(word, r)) for r in v) or 'EMPTY'
    if isinstance(v, (list, tuple)):
        return ' '.join(map(word, v)) or 'EMPTY'
    return word(v)

xid, *inputs = json.loads(sys.stdin.read())
for s in inputs:
    try:
        out = show(answer(xid, s))
    except Wrong as e:
        out = '#wrong ' + str(e)
    print(out, end='\\x02')
`;
const wanted = X => !only.length || only.some(a => a === X.id || a === String(X.u));

if (isMainThread) {
  const list = JSON.parse(read('ex.json')).ex.map((X, i) => (wanted(X) ? i : -1)).filter(i => i >= 0);
  const t0 = Date.now(), slow = [], threads = Math.min(list.length, Math.max(1, os.cpus().length - 4));
  let next = 0, answers = 0, tests = 0, bad = 0, left = threads;
  const end = () => {
    slow.sort((a, b) => b[0] - a[0]);
    console.log(`${answers} second answers in the site's Python on ${tests} tests: ${bad} wrong (${((Date.now() - t0) / 1000).toFixed(0)} s, slowest ${slow.slice(0, 3).map(([ms, id]) => `${id} ${(ms / 1000).toFixed(1)} s`).join(', ')})`);
    process.exitCode = bad || answers !== list.length ? 1 : 0;
  };
  for (let i = 0; i < threads; i++) {
    const w = new Worker(__filename, { argv: only });
    w.on('message', m => {
      if (m.id) {
        answers++; tests += m.tests; slow.push([m.ms, m.id]);
        for (const b of m.bad) if (++bad <= 40) console.log(b);
      }
      if (next < list.length) w.postMessage(list[next++]); else w.terminate();
    });
    w.on('error', x => { console.log(String(x)); bad++; });
    w.on('exit', () => { if (!--left) end(); });
  }
} else {
  // the interpreter with the answers as library modules
  const holder = { exports: {} };
  new Function('module', read('pymini.js').replace(/return \{ ?compile/, 'return { PY_SRC, compile'))(holder);
  const PyMini = holder.exports;
  for (const m of MODULES) PyMini.PY_SRC[m] = read(m + '.py').replace(/\r/g, '');
  const ex = JSON.parse(read('ex.json')).ex, main = PyMini.compile(MAIN);
  const { exRight, exExpand } = new Function(read('src/exjudge.js') + '\nreturn { exRight, exExpand };')();
  parentPort.on('message', k => {
    const X = ex[k], t0 = Date.now(), inputs = X.tests.map(t => exExpand(t.i)), bad = [];
    const r = PyMini.execute(main, JSON.stringify([X.id, ...inputs]), { maxSteps: 4e9, maxMs: 300000 });
    const rules = { ...X, txt: !!X.txt, real: X.real || 0, check: X.check || '' };
    const say = (i, got) => bad.push(`${X.id} ${X.t}, test ${i + 1} ${JSON.stringify(X.tests[i].i.slice(0, 60))}: ${JSON.stringify(got.slice(0, 80))}, not ${X.tests[i].e ? 'an error' : JSON.stringify(X.tests[i].o.slice(0, 80))}`);
    if (r.status !== 'ok') bad.push(`${X.id} ${X.t}: ${r.status} ${JSON.stringify(r.error)} ${r.stderr.slice(-300)}`);
    else {
      r.stdout.split('\x02').slice(0, -1).forEach((out, i) => {
        const t = X.tests[i], wrong = out.startsWith('#wrong');
        if (out !== '#any' && !(t.e ? wrong : !wrong && exRight(rules, inputs[i], out + '\n', t.o))) say(i, out);
      });
    }
    parentPort.postMessage({ id: X.id, tests: X.tests.length, bad, ms: Date.now() - t0 });
  });
  parentPort.postMessage({});
}
