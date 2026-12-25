// Measure every solution of the practice problems: node ex_measure.js, then python ex_time.py. Both write ex_meas.json.
// For a problem with a longest input (big in ex.json) it picks the size N the judge uses: the largest one that the
// limits allow and that keeps the fastest solution under 1.4 million steps and 150,000 characters of output, so that it
// is quick on a slow phone too. Then it runs every solution at three sizes up to N and notes
//   steps  how many steps the page's Python takes: the lines it runs, and the items that built-in functions go through.
//          This is exact: the same program and the same input always take the same number.
// null: more than the 12 million steps the judge allows. For the other problems, the input is the test that takes the most steps.
// ex_time.py adds the times in CPython, and checks the claimed complexities. (How long the page's own Python takes depends
// on the browser and on how warmed up it is, so the page measures that itself, on the reader's device.)
const fs = require('fs'), path = require('path'), os = require('os');
const { Worker, isMainThread, parentPort } = require('worker_threads');
const rd = p => fs.readFileSync(path.join(__dirname, p), 'utf8');

if (isMainThread) {
  const { ex } = JSON.parse(rd('ex.json'));
  const only = new Set(process.argv.slice(2));
  const jobs = ex.map((X, i) => i).filter(i => !only.size || only.has(ex[i].id));
  const pool = (threads, make, done) => new Promise(ok => {
    let next = 0, busy = 0;
    for (let w = 0; w < Math.min(threads, jobs.length); w++) {
      const th = new Worker(__filename);
      const give = () => { if (next < jobs.length) { busy++; th.postMessage(make(jobs[next++])); } else { th.terminate(); if (!busy) ok(); } };
      th.on('message', m => { busy--; done(m); give(); });
      th.on('error', e => { console.error(e); process.exit(1); });
      give();
    }
  });
  (async () => {
    const old = fs.existsSync(path.join(__dirname, 'ex_meas.json')) && only.size ? JSON.parse(rd('ex_meas.json')) : {};
    const out = {}, all = {}, t0 = Date.now();
    await pool(Math.max(1, Math.min(8, os.cpus().length - 3)), i => i, m => { out[ex[m.i].id] = m.rec; });
    console.log(`steps counted in ${((Date.now() - t0) / 1000).toFixed(0)} s`);
    for (const X of ex) { const r = out[X.id] || old[X.id]; if (r) all[X.id] = r; }
    fs.writeFileSync(path.join(__dirname, 'ex_meas.json'), '{\n' + Object.entries(all).map(([k, v]) => `${JSON.stringify(k)}: ${JSON.stringify(v)}`).join(',\n') + '\n}\n');
    const v = Object.values(out);
    console.log(`${v.length} problems, ${v.filter(r => r.N).length} with a longest input; without a size: ${ex.filter(X => out[X.id] && out[X.id].bad).map(X => X.id).join(' ') || 'none'}`);
    console.log('smaller than the limit: ' + ex.filter(X => out[X.id] && out[X.id].N && out[X.id].N < X.big.max).map(X => `${X.id} ${out[X.id].N}/${X.big.max}`).join(', '));
    console.log('too slow for the longest input: ' + ex.flatMap(X => out[X.id] && out[X.id].steps ? out[X.id].steps.map((s, j) => s[s.length - 1] === null ? `${X.id} way ${j + 1} ${X.sols[j].time}` : '').filter(Boolean) : []).join(', '));
  })();
} else {
  const PyMini = require('./pymini.js');
  const { exLong } = new Function(rd('src/exjudge.js') + '\nreturn { exLong };')();
  const { ex } = JSON.parse(rd('ex.json'));
  const STEPS = 1.4e6, OUT = 150000, FAST = { maxSteps: STEPS, maxMs: 30000 }, JUDGE = { maxSteps: 12000000, maxMs: 60000 }; // only steps count: the clock depends on what else runs
  const run = (ast, input, lim = JUDGE) => PyMini.execute(ast, input && !input.endsWith('\n') ? input + '\n' : input, lim);
  // A single number: which one near n is the hardest? Try n itself, a prime, a square, a number with many divisors...
  const isPrime = n => { if (n < 4) return n > 1; if (n % 2 === 0) return false; for (let d = 3; d * d <= n; d += 2) if (n % d === 0) return false; return true; };
  const HIGHLY = [1, 2, 4, 6, 12, 24, 36, 48, 60, 120, 180, 240, 360, 720, 840, 1260, 1680, 2520, 5040, 7560, 10080, 15120, 20160, 25200, 27720, 45360, 50400, 55440, 83160, 110880, 166320, 221760, 277200, 332640, 498960, 554400, 665280, 720720, 1081080, 1441440, 2162160, 2882880, 3603600, 4324320, 6486480, 7207200, 8648640, 10810800, 14414400, 17297280, 21621600, 32432400, 36756720, 43243200, 61261200, 73513440, 110270160, 122522400, 147026880, 183783600, 245044800, 294053760, 367567200, 551350800, 698377680, 735134400];
  function near(n) {
    if (n > 4e9) return [n, n - 1]; // digit questions: as many digits as fit, or all nines
    const c = [n, n - 1, n - 2], r = Math.floor(Math.sqrt(n)), two = 2 ** Math.floor(Math.log2(n));
    let p = n;
    while (p > 2 && !isPrime(p)) p--;
    c.push(p, r * r, r * r - 1, HIGHLY.filter(h => h <= n).pop(), two, two - 1);
    return [...new Set(c)].filter(v => v >= 1);
  }
  const sizes = max => { const s = new Set([max]); for (let p = 10 ** Math.floor(Math.log10(max) + 1e-9); p >= 1; p /= 10) for (const m of [5, 2, 1]) if (m * p < max) s.add(m * p); return [...s].sort((a, b) => b - a); };
  const fine = r => r.status === 'ok' && r.stdout.length <= OUT;
  function count(X) {
    const asts = X.sols.map(s => PyMini.compile(s.c)), rec = {};
    let inputs;
    if (X.big) {
      rec.N = sizes(X.big.max).find(size => { const inp = exLong(X, size); return asts.some(a => fine(run(a, inp, FAST))); });
      if (!rec.N) return { bad: 1 };
      const N = rec.N;
      rec.n = [...new Set((N >= 1000 ? [N / 100, N / 10, N] : N >= 8 ? [N / 4, N / 2, N] : [N]).map(Math.round))];
      if (X.big.plain) {
        // the hardest number up to each size, for the solution that takes the fewest steps
        inputs = rec.n.map(size => {
          let best = null;
          for (const v of near(size)) {
            const inp = exLong(X, v), ok = asts.map(a => run(a, inp, FAST)).filter(fine).map(r => r.steps);
            if (ok.length && (!best || Math.min(...ok) > best[0])) best = [Math.min(...ok), inp];
          }
          return best ? best[1] : exLong(X, size);
        });
        rec.inp = inputs;
      } else inputs = rec.n.map(size => exLong(X, size));
    } else {
      // no size to vary: the test that takes the solutions the most steps in all
      let best = [-1, 0];
      X.tests.forEach((tc, k) => { if (tc.e) return; const st = asts.reduce((a, s) => a + run(s, tc.i).steps, 0); if (st > best[0]) best = [st, k]; });
      rec.test = best[1];
      inputs = [X.tests[best[1]].i];
    }
    rec.steps = asts.map(a => { let over = false; return inputs.map(inp => { if (over) return null; const r = run(a, inp); over = r.status !== 'ok'; return over ? null : r.steps; }); });
    const last = inputs.length - 1;
    rec.ref = -1;
    rec.steps.forEach((s, j) => { if (s[last] !== null && (rec.ref < 0 || s[last] < rec.steps[rec.ref][last])) rec.ref = j; });
    return rec;
  }
  parentPort.on('message', i => parentPort.postMessage({ i, rec: count(ex[i]) }));
}
