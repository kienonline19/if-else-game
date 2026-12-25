// Run every reference solution through PyMini and compare with CPython's expected output. On a wrong input (e) it must stop
// with an error.
// Also checks that every new level's starter code compiles and that the map order is complete.
const fs = require('fs'), path = require('path');
const rd = p => fs.readFileSync(path.join(__dirname, p), 'utf8');
const PyMini = require('./pymini.js');
eval(rd('gen.js').replace('const TESTS', 'global.TESTS').replace('const NEWL', 'global.NEWL').replace('const ORDER', 'global.ORDER'));
const sols = JSON.parse(rd('sols.json'));
const norm = s => s.split(/\s+/).filter(Boolean).join(' ');
let bad = 0, total = 0, maxMs = 0, slowest = '', maxSteps = 0;
for (const id of Object.keys(TESTS)) {
  const ast = PyMini.compile(sols[id]);
  for (const t of TESTS[id]) {
    total++;
    const r = PyMini.execute(ast, t.i);
    if (r.ms > maxMs) { maxMs = r.ms; slowest = id + ' ' + JSON.stringify(t.i); }
    maxSteps = Math.max(maxSteps, r.steps);
    if (t.e ? r.status !== 're' : r.status !== 'ok' || norm(r.stdout) !== norm(t.o)) { bad++; console.log('Level', id, JSON.stringify(t.i), 'expected', t.e ? 'an error' : t.o, 'got', r.status, JSON.stringify(r.stdout), r.error); }
  }
}
for (const [k, L] of Object.entries(NEWL)) {
  try { PyMini.compile(L.code); } catch (e) { bad++; console.log('Starter code of', k, 'does not compile:', e.message); }
}
// Every level must have tests of these kinds (see p_extra.py).
for (const [k, list] of Object.entries(TESTS)) for (const c of ['odd', 'bad', 'miss']) if (!list.some(t => t.c === c)) { bad++; console.log('Level', k, 'has no test of the kind', c); }
const keys = ORDER.flat();
if (keys.length !== 130 || new Set(keys).size !== 130 || keys.some(k => !TESTS[k])) { bad++; console.log('ORDER is broken'); }
console.log(`${total} tests checked with PyMini, ${bad} problems, slowest ${maxMs.toFixed(1)}ms (${slowest}), most steps ${maxSteps}`);
