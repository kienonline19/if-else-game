// Trace every reference solution on every test (or only the examples: node test_trace.js samples).
// The traced run must print the right answer, and the steps must add up: their outputs make the whole
// output, their inputs are read in order, and a condition's last stage agrees with its True/False.
const fs = require('fs'), path = require('path');
const rd = p => fs.readFileSync(path.join(__dirname, p), 'utf8');
const PyMini = require('./pymini.js');
eval(rd('gen.js').replace('const TESTS', 'global.TESTS').replace('const NEWL', 'global.NEWL').replace('const ORDER', 'global.ORDER'));
const sols = JSON.parse(rd('sols.json'));
const norm = s => s.split(/\s+/).filter(Boolean).join(' ');
const only = process.argv[2] === 'samples', show = process.argv[3];
let bad = 0, n = 0, maxEv = 0, maxAt = '', maxSample = 0, maxSampleAt = '', slow = 0, slowAt = '', sumSample = 0, nSample = 0, condOdd = 0;
const kinds = {}, oddEx = [];
const say = (...a) => { if (bad < 15) console.log(...a); bad++; };
for (const id of Object.keys(TESTS)) {
  for (const t of TESTS[id]) {
    if (only && !t.s) continue;
    n++;
    const r = PyMini.trace(sols[id], t.i);
    if (r.status !== 'ok' || norm(r.out) !== norm(t.o)) { say('Level', id, JSON.stringify(t.i).slice(0, 60), 'expected', t.o, 'got', r.status, JSON.stringify(r.out).slice(0, 60), r.error); continue; }
    if (r.steps.map(e => e.o || '').join('') !== r.out) say('Level', id, JSON.stringify(t.i).slice(0, 40), ': step outputs do not add up');
    let at = 0;
    for (const e of r.steps) {
      kinds[e.k] = (kinds[e.k] || 0) + 1;
      if (e.i) { if (e.i[0] !== at) say('Level', id, ': input read out of order'); at = e.i[1]; }
      if ((e.k === 'if' || e.k === 'elif' || e.k === 'while') && e.st) {
        const last = e.st[e.st.length - 1];
        if (last !== (e.res ? 'True' : 'False')) { condOdd++; if (oddEx.length < 6) oddEx.push(`${id}: ${e.st.join(' → ')} (${e.res})`); }
      }
      if (!e.ln || (e.st && !e.st.length)) say('Level', id, ': a step without a line or stages', JSON.stringify(e));
    }
    if (r.steps.length > maxEv) { maxEv = r.steps.length; maxAt = id + ' ' + JSON.stringify(t.i).slice(0, 40); }
    if (t.s) { nSample++; sumSample += r.steps.length; if (r.steps.length > maxSample) { maxSample = r.steps.length; maxSampleAt = id; } }
    if (r.ms > slow) { slow = r.ms; slowAt = id + ' ' + JSON.stringify(t.i).slice(0, 40); }
  }
}
console.log(`${n} runs traced, ${bad} problems. Steps: most ${maxEv} (${maxAt}); examples average ${(sumSample / Math.max(1, nSample)).toFixed(1)}, most ${maxSample} (${maxSampleAt}). Slowest ${slow.toFixed(1)}ms (${slowAt}).`);
console.log('kinds', JSON.stringify(kinds));
console.log(`${condOdd} conditions whose last stage is not True/False`, oddEx);
if (show) for (const id of show.split(',')) {
  const t = TESTS[id].find(x => x.s), r = PyMini.trace(sols[id], t.i);
  console.log(`\n== ${id} input ${JSON.stringify(t.i)}\n${sols[id]}`);
  for (const e of r.steps) {
    const extra = Object.entries(e).filter(([k]) => !['k', 'ln', 'st'].includes(k)).map(([k, v]) => `${k}=${JSON.stringify(v)}`).join(' ');
    console.log(`  ${e.k.padEnd(7)} L${e.ln} ${e.st ? e.st.join('  →  ') : ''}  ${extra}`);
  }
}
