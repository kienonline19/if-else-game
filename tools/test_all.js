// Solve every level and every practice problem on the built site, in a real browser: node test_all.js [numbers, such as 5 or 077…]
// It opens a task as a player does and looks at what the page shows:
// - there are examples, each with an input and an output, and each is a case of the Try it tab, with the output it expects;
// - Run with a correct program says Accepted, and every case is right;
// - Submit says that all tests passed, the wrong inputs and the longest input, too.
// Whether the expected answers are right is checked elsewhere: gen.py, ex_gen.py and ex_second.py.
const os = require('os'), { serve, launch } = require('./browser.js'), J = JSON.stringify, want = process.argv.slice(2);
const READY = "S.view === 'level' && cur && !judging && !running && typeof PyMini !== 'undefined' && typeof ED !== 'undefined' && !!ED.view && !$('#levelView').hidden";

// Solve one task. It gives back what is wrong with it, or ''.
async function solve(P, { hash, id }) {
  await P.eval(`closeModal(true); location.hash = ${J(hash)}`);
  await P.until(`${READY} && String(cur.id) === ${J(id)}`);
  const shown = await P.eval(`(() => {
    const ex = cur.tests.filter(tc => tc.s), text = $('#prob').innerText.replace(/\\s+/g, ' '), flat = s => String(s).trim().replace(/\\s+/g, ' ');
    return { tests: cur.tests.length, right: cur.tests.filter(tc => !tc.e).length, n: ex.length, cases: cases.length,
      missing: ex.filter(tc => !text.includes(flat(tc.i)) || !text.includes(flat(tc.o))).length,
      expected: cases.filter(s => { const e = expected(s); return e && (e.err || e.o != null); }).length };
  })()`);
  if (shown.n < 2) return `only ${shown.n} examples`;
  if (shown.missing) return `${shown.missing} examples are not on the page`;
  if (shown.cases !== shown.n || shown.expected !== shown.n) return `${shown.n} examples, but ${shown.cases} cases to try, ${shown.expected} of them with an expected output`;
  if (shown.right < 5) return `only ${shown.right} tests have an answer`;
  await P.eval('setCode(cur.x ? exSols(cur).list[exSols(cur).ref].c : unpack(SOLS[cur.k]))');
  await P.click('#runBtn');
  await P.until('!running && !!runSum', 60000);
  const ran = await P.eval("({ v: runSum.v, ok: runs.filter(r => r && r.ok).length, says: $('#runSum').innerText, out: $('#console').innerText })");
  if (ran.v !== 'ac' || ran.ok !== shown.cases || !/Accepted/.test(ran.says)) return `Run: ${ran.ok} of ${shown.cases} examples are right (${ran.says.trim()}): ${ran.out.slice(0, 200)}`;
  await P.click('#submitBtn');
  await P.until("!judging && (judgeView === 'pass' || judgeView === 'test' || judgeView === 'compile')", 180000);
  const judged = await P.eval("({ view: judgeView, ok: results.filter(r => r && r.ok).length, n: cur.tests.length, title: $('#judgeTitle').innerText, bad: results.map((r, i) => r && !r.ok ? i + 1 : 0).filter(Boolean) })");
  if (judged.view !== 'pass' || judged.ok !== judged.n || !judged.title.includes(`All ${judged.n} tests passed`)) return `Submit: ${judged.ok} of ${judged.n} tests are right (${judged.title.trim()}), not test ${judged.bad.slice(0, 5)}`;
  return '';
}

(async () => {
  const t0 = Date.now(), web = await serve(), b = await launch('ifelse-quest-all'), n = { tasks: 0, tests: 0, bad: 0 };
  let todo = null; // the tasks that are left, for all the pages
  const worker = async () => {
    const P = await b.page(1360, 820, false);
    await P.send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
    await P.nav(web.url + '#/');
    await P.eval("S.seenHelp = true; S.sound = false; S.lang = 'en'; SECS.forEach((s, i) => { for (const L of inSec(i)) { S.solved[L.k] = 3; if (!isLast(L.id)) unlock(L.id + 1); } }); save(true)"); // every gate is open
    await P.nav(web.url + '?all#/problems');
    todo ||= P.eval("[...LEVELS.map(L => ({ hash: '#/levels/' + L.id, id: String(L.id), name: 'Level ' + L.id + ' ' + L.t })), ...XS.map(X => ({ hash: '#/problems/' + X.id, id: X.id, name: 'Problem ' + X.id + ' ' + X.t }))]")
      .then(all => want.length ? all.filter(x => want.some(w => x.hash.endsWith('/' + w))) : all); // the first page asks for the list
    const list = await todo;
    for (let x; (x = list.shift());) {
      let bad;
      try { bad = await solve(P, x); } catch (e) { bad = String(e.message).slice(0, 300); }
      if (!bad && P.errors.length) bad = 'an error on the page: ' + P.errors[0].slice(0, 300);
      P.errors.length = 0;
      const k = bad ? 0 : await P.eval('cur.tests.length');
      n.tasks++; n.tests += k;
      if (bad) { n.bad++; console.log(`FAIL  ${x.name}: ${bad}`); }
      if (n.tasks % 100 === 0) console.log(`${n.tasks} tasks, ${((Date.now() - t0) / 1000).toFixed(0)} s`);
    }
    await P.close();
  };
  await Promise.all(Array.from({ length: Math.max(1, Math.min(8, os.cpus().length - 4)) }, worker));
  await b.close();
  web.close();
  console.log(`${n.tasks - n.bad} of ${n.tasks} tasks have examples and cases to try, and accept a correct program (${n.tests} tests) in ${((Date.now() - t0) / 1000).toFixed(0)} s`);
  process.exit(n.bad || !n.tasks ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
