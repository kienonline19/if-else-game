// Run every way to solve every level (sx_*.py, through solx.json) in PyMini, the game's own Python: node test_sols.js
// Each way runs on every test exactly as the judge runs a submission.
// A way marked slow must print the right answer on every test it finishes, and the judge must stop it on at least one.
// Every other way must pass every test, with room to spare under the time limit. A wrong input (e) must stop it with an error.
// The ways are shared out among a few threads, the slow ones first.
const fs = require('fs'), path = require('path'), os = require('os');
const { Worker, isMainThread, parentPort } = require('worker_threads');
const rd = p => fs.readFileSync(path.join(__dirname, p), 'utf8');
const solx = JSON.parse(rd('solx.json'));
// What the judge compares: the words, and in the levels that draw something (L.lines) also which line they are on.
const words = (s, lines) => lines ? String(s).trim().split('\n').map(x => words(x)).join('\n') : String(s).trim().split(/\s+/).join(' ');
const PROBE = 2.1e6; // a slow way is tried with this many steps first; only one test per way runs to the real limit

if (isMainThread) {
  const jobs = Object.entries(solx).flatMap(([k, list]) => list.map((w, j) => [k, j, w.s === 'slow'])).sort((a, b) => b[2] - a[2]);
  let next = 0, left = jobs.length, bad = 0, worst = [0, ''];
  const took = [];
  const done = () => {
    console.log(`${jobs.length - bad} of ${jobs.length} ways to solve ${Object.keys(solx).length} levels passed (most steps for a way that is not slow: ${worst[0]}, ${worst[1]})`);
    if (process.argv.includes('--time')) console.log(took.sort((a, b) => b[0] - a[0]).slice(0, 25).map(t => (t[0] / 1000).toFixed(1) + ' s ' + t[1]).join('\n'));
    process.exit(bad ? 1 : 0);
  };
  for (let t = 0; t < Math.max(1, Math.min(8, os.cpus().length - 4)); t++) {
    const th = new Worker(__filename), give = () => { if (next < jobs.length) th.postMessage(jobs[next++]); else th.terminate(); };
    th.on('message', m => {
      if (m.fails.length) bad++;
      for (const f of m.fails) console.log('FAIL ' + f);
      if (m.steps[0] > worst[0]) worst = m.steps;
      took.push(m.took);
      if (!--left) done(); else give();
    });
    th.on('error', e => { console.error(e); process.exit(1); });
    give();
  }
} else {
  const PyMini = require('./pymini.js');
  const { TESTS, NEWL } = new Function(rd('gen.js') + '\nreturn { TESTS, NEWL };')();
  // The threads slow each other down, so the clock is generous here. The number of steps is what counts.
  const run = (ast, input, maxSteps) => PyMini.execute(ast, input, maxSteps ? { maxSteps, maxMs: 60000 } : { maxMs: 60000 });
  const check = (k, j) => {
    const w = solx[k][j], slow = w.s === 'slow', lines = NEWL[k] && NEWL[k].lines, m = { fails: [], steps: [0, ''] }, who = `level ${k}, way ${j + 1}`;
    const fail = msg => { m.fails.push(`${who}: ${msg}`); return m; };
    let ast, stopped = 0;
    try { ast = PyMini.compile(w.c); } catch (e) { return fail(`does not compile: ${e.message} (line ${e.line})`); }
    for (const tc of TESTS[k]) {
      let r = run(ast, tc.i, slow ? PROBE : 0);
      if (slow && r.status === 'tle') {
        if (stopped) { stopped++; continue; } // already confirmed on an earlier test
        r = run(ast, tc.i); // the judge's own number of steps
        if (r.status === 'tle') { stopped++; continue; }
      }
      if (tc.e) { if (r.status !== 're') return fail(`${r.status} on ${JSON.stringify(tc.i)}, which should stop it with an error`); continue; }
      if (r.status !== 'ok') return fail(`${r.status} on ${JSON.stringify(tc.i)}${r.error ? ': ' + r.error.msg : ''}`);
      if (words(r.stdout, lines) !== words(tc.o, lines)) return fail(`prints ${JSON.stringify(words(r.stdout, lines))} for ${JSON.stringify(tc.i)}, not ${JSON.stringify(tc.o)}`);
      if (!slow && r.steps > m.steps[0]) m.steps = [r.steps, who];
      if (!slow && r.steps > 4e6) fail(`needs ${r.steps} steps on ${JSON.stringify(tc.i)}: too close to the limit for a way that is not slow`);
    }
    if (slow && !stopped) fail('is marked slow, but the judge never stops it');
    return m;
  };
  parentPort.on('message', ([k, j]) => {
    const t = Date.now(), m = check(k, j);
    m.took = [Date.now() - t, `level ${k}, way ${j + 1}`];
    parentPort.postMessage(m);
  });
}
