// Run every way to solve every level (sx_*.py, through solx.json) in PyMini, the game's own Python: node test_sols.js
// Each way runs on every test exactly as the judge runs a submission.
// A way marked slow must print the right answer on every test it finishes, and the judge must stop it on at least one.
// Every other way must pass every test, with room to spare under the time limit.
const fs = require('fs'), path = require('path');
const rd = p => fs.readFileSync(path.join(__dirname, p), 'utf8');
const PyMini = require('./pymini.js');
const { TESTS } = new Function(rd('gen.js') + '\nreturn { TESTS };')();
const solx = JSON.parse(rd('solx.json'));
const words = s => String(s).trim().split(/\s+/).join(' ');
const PROBE = 3e6; // a slow way is tried with this many steps first; only one test per way runs to the real limit
let bad = 0, n = 0, worst = [0, ''];
const fail = (k, j, msg) => { bad++; console.log(`FAIL level ${k}, way ${j + 1}: ${msg}`); };
for (const [k, list] of Object.entries(solx)) list.forEach((w, j) => {
  n++;
  let ast;
  try { ast = PyMini.compile(w.c); } catch (e) { fail(k, j, `does not compile: ${e.message} (line ${e.line})`); return; }
  let stopped = 0;
  for (const tc of TESTS[k]) {
    const slow = w.s === 'slow';
    let r = PyMini.execute(ast, tc.i, slow ? { maxSteps: PROBE, maxMs: 60000 } : {});
    if (slow && r.status === 'tle') {
      if (stopped) { stopped++; continue; } // already confirmed on an earlier test
      r = PyMini.execute(ast, tc.i); // the judge's own limits
      if (r.status === 'tle') { stopped++; continue; }
    }
    if (r.status !== 'ok') { fail(k, j, `${r.status} on ${JSON.stringify(tc.i)}${r.error ? ': ' + r.error.msg : ''}`); return; }
    if (words(r.stdout) !== words(tc.o)) { fail(k, j, `prints ${JSON.stringify(words(r.stdout))} for ${JSON.stringify(tc.i)}, not ${JSON.stringify(tc.o)}`); return; }
    if (!slow && r.steps > worst[0]) worst = [r.steps, `level ${k}, way ${j + 1}`];
    if (!slow && r.steps > 4e6) fail(k, j, `needs ${r.steps} steps on ${JSON.stringify(tc.i)}: too close to the limit for a way that is not slow`);
  }
  if (w.s === 'slow' && !stopped) fail(k, j, 'is marked slow, but the judge never stops it');
});
console.log(`${n - bad} of ${n} ways to solve ${Object.keys(solx).length} levels passed (most steps for a way that is not slow: ${worst[0]}, ${worst[1]})`);
process.exit(bad ? 1 : 0);
