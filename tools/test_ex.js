// Check every practice problem in PyMini, the page's own Python: node test_ex.js [ids…]
// It takes the problems packed as the page loads them (ex_pack.js), opens them with the page's own code
// (src/exjudge.js) and judges with it, as the page does with a submission. Every solution must
// - give the right answer on every test, well inside the limits, and stop with an error on every wrong input;
// - give the right answer on the longest input too, unless ex_meas.json says it needs too many steps for it: then the
//   judge must stop it.
// The starter code of every problem must compile, must stop with an error on every wrong input, must read every other test
// without one, and must not pass. (For a few problems, marked own, finding the wrong inputs is part of the task.) Every
// problem needs wrong inputs: values outside the limits, and missing parts (unless it takes an empty input). Every case in
// one of the groups on the page needs a name in Vietnamese, too.
// The problems are shared out among a few threads.
const fs = require('fs'), path = require('path'), os = require('os');
const { Worker, isMainThread, parentPort } = require('worker_threads');
const rd = p => fs.readFileSync(path.join(__dirname, p), 'utf8');
function load() {
  const { index, parts } = require('./ex_pack.js')(JSON.parse(rd('ex.json')), JSON.parse(rd('ex_meas.json')));
  return new Function(index + rd('src/exjudge.js') + '\n' + parts.join('') + `
    const list = EX_ROWS.map(([id, t, u, d, tp]) => exOpen({ id, t, u, d, tp }, EX_BODY[u][id]));
    return { list, exPassed, exRight, exReady, exStdin };`)();
}

if (isMainThread) {
  const want = new Set(process.argv.slice(2)), { list } = load(), t0 = Date.now();
  const jobs = list.map((X, i) => i).filter(i => !want.size || want.has(list[i].id));
  const sum = { sols: 0, runs: 0, long: 0, stopped: 0, bad: 0, steps: [0, ''], ms: [0, ''] };
  let next = 0, left = jobs.length;
  const names = rd('src/i18n_ex.js'), viet = new Function(names.slice(names.indexOf('const EX_NOTES = {')) + `
    return n => !!EX_NOTES[n] || EX_NOTES2.some(([re]) => re.test(n)) || /^\\S+ [<=>] 0(, \\S+ [<=>] 0)*$/.test(n);`)();      // a > 0, b < 0 says the same in both
  for (const X of jobs.map(i => list[i])) for (const tc of X.tests) if (tc.c && tc.c !== 'long' && !viet(tc.n)) { sum.bad++; console.log(`FAIL ${X.id} ${X.t}: the case “${tc.n}” has no Vietnamese name`); }
  const done = () => {
    console.log(`${jobs.length} problems, ${sum.sols} solutions, ${sum.runs} runs (${sum.long} on a longest input, ${sum.stopped} of them stopped as too slow), ${sum.bad} problems found in ${((Date.now() - t0) / 1000).toFixed(0)} s`);
    console.log(`most steps ${sum.steps[0]} (${sum.steps[1]}), slowest ${sum.ms[0].toFixed(0)} ms (${sum.ms[1]})`);
    process.exit(sum.bad ? 1 : 0);
  };
  if (!left) { console.log('no such problem'); process.exit(1); }
  for (let w = 0; w < Math.min(jobs.length, Math.max(1, Math.min(7, os.cpus().length - 4))); w++) {
    const th = new Worker(__filename), give = () => { if (next < jobs.length) th.postMessage(jobs[next++]); else th.terminate(); };
    th.on('message', m => {
      for (const k of ['sols', 'runs', 'long', 'stopped']) sum[k] += m[k];
      for (const k of ['steps', 'ms']) if (m[k][0] > sum[k][0]) sum[k] = m[k];
      for (const f of m.fails) if (++sum.bad <= 60) console.log('FAIL ' + f);
      if (!--left) done(); else give();
    });
    th.on('error', e => { console.error(e); process.exit(1); });
    give();
  }
} else {
  const PyMini = require('./pymini.js'), { list, exPassed, exReady, exStdin } = load();
  const unpack = b64 => Buffer.from(b64, 'base64').reverse().toString('utf8');
  const clip = s => { s = JSON.stringify(s) || 'nothing'; return s.length > 160 ? s.slice(0, 160) + '…' : s; };
  // The threads slow each other down, so the clock is generous here. The number of steps is what counts.
  const run = (ast, input) => PyMini.execute(ast, exStdin(input), { maxMs: 60000 });
  parentPort.on('message', i => {
    const X = list[i], m = { sols: 0, runs: 0, long: 0, stopped: 0, steps: [0, ''], ms: [0, ''], fails: [] };
    const fail = (who, msg) => m.fails.push(`${X.id} ${X.t}, ${who}: ${msg}`);
    const S = JSON.parse(unpack(X.pack));
    const answer = (code, input) => { const r = run(PyMini.compile(code), input); if (r.status !== 'ok') fail('the solution for right answers', `${r.status} on ${clip(input)}`); return r.stdout.replace(/\n+$/, ''); };
    if (X.tests.slice(0, 3).some(tc => tc.o === null || tc.e || !tc.s)) fail('examples', 'the first three tests must be examples with an answer');
    X.tests.forEach(tc => exReady(X, tc, S, answer));
    for (const c of ['out', 'miss']) if (!X.tests.some(tc => tc.c === c && tc.e) && !(c === 'miss' && X.tests.some(tc => tc.i === '' && !tc.e))) fail('tests', `no wrong input of the kind ${c}`);
    if (X.tests.some(tc => tc.e !== +['bad', 'out', 'miss', 'over'].includes(tc.c))) fail('tests', 'the kind of a test does not fit its answer');
    S.list.forEach((s, j) => {
      m.sols++;
      const who = `solution ${j + 1}`;
      let ast;
      try { ast = PyMini.compile(s.c); } catch (e) { fail(who, `does not compile: ${e.message} (line ${e.line})`); return; }
      for (const tc of X.tests) {
        const r = run(ast, tc.i), long = tc.c === 'long', name = long ? 'the longest input' : tc.n;
        m.runs++;
        if (long) m.long++;
        if (long && s.steps[s.steps.length - 1] === null) { if (r.status === 'tle') m.stopped++; else fail(who, `should be too slow for the longest input, but ends with ${r.status}`); continue; }
        if (r.steps > m.steps[0]) m.steps = [r.steps, `${X.id} solution ${j + 1}, ${name}`];
        if (r.ms > m.ms[0]) m.ms = [r.ms, `${X.id} solution ${j + 1}, ${name}`];
        if (!exPassed(X, tc, r)) { fail(who, `${name}: ${clip(tc.i)} gives ${r.status} ${r.error ? `${r.error.type}: ${r.error.msg} (line ${r.error.line})` : clip(r.stdout)}, not ${tc.e ? 'an error' : clip(tc.o)}`); break; }
      }
    });
    try {
      const ast = PyMini.compile(X.rd + '\n# Write your code here\n'), rs = X.tests.map(tc => run(ast, tc.i));
      m.runs += rs.length;
      if (X.tests.every((tc, k) => exPassed(X, tc, rs[k]))) fail('starter code', 'passes every test');
      X.tests.forEach((tc, k) => { if (tc.e ? !exPassed(X, tc, rs[k]) && !X.own : rs[k].status !== 'ok') fail('starter code', `${rs[k].status} ${rs[k].error ? rs[k].error.type : ''} on ${tc.n}: ${clip(tc.i)}`); });
    } catch (e) { fail('starter code', `does not compile: ${e.message} (line ${e.line})`); }
    parentPort.postMessage(m);
  });
}
