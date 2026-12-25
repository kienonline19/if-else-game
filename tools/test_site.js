// Check the built site in a real browser: node test_site.js [part of a test's name]
// It serves the repo's root on a port of its own and opens it in Chrome or Edge, without a window. There it does what a
// player does: it clicks, types, goes Back, changes the language, leaves a page while a program runs, and so on. Every page
// starts with empty storage, and an error on a page fails its test. Build the site first; this takes about a minute.
const { spawn } = require('child_process'), fs = require('fs'), http = require('http'), os = require('os'), path = require('path');
const ROOT = path.join(__dirname, '..'), only = process.argv[2] || '';
const sleep = ms => new Promise(r => setTimeout(r, ms)), J = JSON.stringify;

// ---------- the site and the browser ----------
function serve() {
  const TYPE = { html: 'text/html', js: 'text/javascript', css: 'text/css' };
  return new Promise(ok => {
    const s = http.createServer((q, r) => {
      const f = path.join(ROOT, decodeURIComponent(new URL(q.url, 'http://x').pathname).replace(/\/$/, '/index.html'));
      fs.readFile(f, (e, d) => {
        r.writeHead(e ? 404 : 200, { 'content-type': (TYPE[f.split('.').pop()] || 'text/plain') + '; charset=utf-8' });
        r.end(e ? 'not found' : d);
      });
    });
    s.listen(0, '127.0.0.1', 1000, () => ok({ url: `http://127.0.0.1:${s.address().port}/`, close() { s.closeAllConnections(); s.close(); } }));
  });
}
// The browser is driven over its DevTools protocol, with a profile of its own that never holds anything.
async function launch() {
  const places = [process.env.CHROME, process.env.ProgramFiles + '/Google/Chrome/Application/chrome.exe', process.env['ProgramFiles(x86)'] + '/Microsoft/Edge/Application/msedge.exe',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser'];
  const exe = places.find(p => p && fs.existsSync(p));
  if (!exe) throw new Error('no Chrome or Edge found: put its path in the environment variable CHROME');
  const p = spawn(exe, ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${path.join(os.tmpdir(), 'ifelse-quest-check')}`, '--no-first-run',
    '--no-default-browser-check', '--disable-extensions', '--disable-sync', '--disable-background-networking', '--disable-component-update', '--mute-audio',
    '--hide-scrollbars', '--disable-gpu', '--disable-background-timer-throttling', '--disable-renderer-backgrounding', '--disable-backgrounding-occluded-windows', 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] });
  const port = await new Promise((ok, no) => {
    let s = '';
    p.stderr.on('data', d => { s += d; const m = /ws:\/\/127\.0\.0\.1:(\d+)\//.exec(s); if (m) ok(m[1]); });
    p.on('exit', () => no(new Error('the browser closed (is another check running?): ' + s)));
    setTimeout(() => no(new Error('the browser does not answer: ' + s)), 20000);
  });
  const top = await connect((await (await fetch(`http://127.0.0.1:${port}/json/version`)).json()).webSocketDebuggerUrl, true), pages = [top];
  return {
    async page(w, h, mobile) { // in a context of its own: nothing is shared with the other pages
      const { browserContextId } = await top.send('Target.createBrowserContext');
      const { targetId } = await top.send('Target.createTarget', { url: 'about:blank', browserContextId });
      const P = await connect(`ws://127.0.0.1:${port}/devtools/page/${targetId}`);
      pages.push(P);
      await P.size(w, h, mobile);
      return P;
    },
    async close() { await Promise.race([top.send('Browser.close').catch(() => {}), sleep(1500)]); for (const P of pages) P.ws.close(); },
  };
}
async function connect(url, bare) {
  const ws = new WebSocket(url), wait = new Map(), errors = [];
  let id = 0;
  await new Promise((ok, no) => { ws.onopen = ok; ws.onerror = no; });
  ws.onmessage = e => {
    const m = JSON.parse(e.data);
    if (m.id) { const w = wait.get(m.id); wait.delete(m.id); if (m.error) w.no(new Error(m.error.message)); else w.ok(m.result); }
    else if (m.method === 'Runtime.exceptionThrown') errors.push('exception: ' + (m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text));
    else if (m.method === 'Runtime.consoleAPICalled' && m.params.type === 'error') errors.push('console: ' + m.params.args.map(a => a.value ?? a.description).join(' '));
  };
  const send = (method, params = {}) => new Promise((ok, no) => { wait.set(++id, { ok, no }); ws.send(J({ id, method, params })); });
  if (!bare) { await send('Runtime.enable'); await send('Page.enable'); }
  const P = {
    ws, send, errors,
    async size(width, height, mobile = false) {
      await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile });
      await send('Emulation.setTouchEmulationEnabled', { enabled: mobile });
    },
    async eval(expr) {
      const r = await send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true, replMode: true });
      if (r.exceptionDetails) throw new Error((r.exceptionDetails.exception?.description || r.exceptionDetails.text) + '\n  in ' + expr.slice(0, 300));
      return r.result.value;
    },
    async until(expr, ms = 30000) {
      for (const t0 = Date.now(); ; await sleep(40)) {
        let v = null, err = null;
        try { v = await P.eval(expr); } catch (e) { err = e; } // the page may still be loading
        if (v) return v;
        if (Date.now() - t0 > ms) throw err || new Error('waited too long for: ' + expr);
      }
    },
    async nav(u) { await send('Page.navigate', { url: u }); await sleep(60); await P.until("document.readyState === 'complete' && typeof S !== 'undefined' && !!S"); },
    async click(sel) { // a real click in the middle of an element, once it stands still (the page may be scrolling)
      const b = await P.eval(`await (async () => { const e = document.querySelector(${J(sel)}); if (!e) return null; e.scrollIntoView({ block: 'nearest' });
        for (let i = 0, old = [], r; ; i++) { r = e.getBoundingClientRect(); if (i > 90 || r.x === old[0] && r.y === old[1]) return [r.x + r.width / 2, r.y + r.height / 2];
          old = [r.x, r.y]; await new Promise(f => setTimeout(f, 30)); } })()`);
      if (!b) throw new Error('no element ' + sel);
      for (const type of ['mouseMoved', 'mousePressed', 'mouseReleased']) await send('Input.dispatchMouseEvent', { type, x: b[0], y: b[1], button: type === 'mouseMoved' ? 'none' : 'left', clickCount: 1 });
    },
    type: text => send('Input.insertText', { text }),
    async key(key, vk, modifiers = 0) { // 2: Ctrl, 8: Shift
      for (const type of ['keyDown', 'keyUp']) await send('Input.dispatchKeyEvent', { type, key, code: key, modifiers, windowsVirtualKeyCode: vk, ...(type === 'keyDown' && key === 'Enter' && !modifiers ? { text: '\r' } : {}) });
    },
  };
  return P;
}

// ---------- what the tests have in common ----------
const TESTS = [];
// opt: w, h, mob (the size of the page, and whether it is a phone), motion: false (without animations)
const test = (name, opt, f) => TESTS.push({ name, opt, f });
const ok = (v, what) => { if (!v) throw new Error(what); };
const eq = (a, b, what) => ok(J(a) === J(b), `${what}: ${(J(a) || 'nothing').slice(0, 300)}, not ${(J(b) || 'nothing').slice(0, 300)}`);
const has = (s, re, what) => ok(re.test(s), `${what}: ${J(s).slice(0, 500)} has no ${re}`);
const READY = "S.view === 'level' && cur && !judging && !running && typeof PyMini !== 'undefined' && typeof ED !== 'undefined' && !!ED.view && !$('#levelView').hidden";
const LIST = "S.view === 'list' && !!$('#xFound') && !!$('#xFound').textContent";
const READ = 'import sys\n\ndata = sys.stdin.read().split()\nn = int(data[0])\na = list(map(int, data[1:n + 1]))\n';
// Load the site from scratch at an address, with some progress saved before.
async function open(P, U, hash = '', st = null) {
  if (st || !P.opened) {
    await P.nav(U + '?blank#/');
    P.opened = true;
    await P.eval(`Object.assign(S, ${J({ seenHelp: true, ...st })}); save(true)`);
  }
  await P.send('Page.navigate', { url: 'about:blank' });
  await sleep(30);
  await P.nav(U + (hash ? '?p' + hash : ''));
  if (/#\/(problems|levels)\/[^?]/.test(hash)) await P.until(READY);
  else if (/#\/problems/.test(hash)) await P.until(LIST);
}
const go = async (P, hash, id) => { await P.eval(`location.hash = ${J(hash)}`); await P.until(READY + (id ? ` && String(cur.id) === '${id}'` : '')); };
const code = (P, src) => P.eval(`setCode(${J(src)})`);
const good = (P, i = -1) => P.eval(`exSols(cur).list[${i < 0 ? 'exSols(cur).ref' : i}].c`); // one of the problem's solutions
const change = (P, sel, v, type = 'change') => P.eval(`{ const e = $(${J(sel)}); e.value = ${J(v)}; e.dispatchEvent(new Event('${type}', { bubbles: true })); }`);
async function run(P) {
  await P.click('#runBtn');
  await P.until('!running && !!runSum', 30000);
  return P.eval("({ sum: $('#runSum').innerText, exp: $('#expOut').innerText, out: $('#console').innerText, note: $('#runNote').innerText, cases: runs.map(r => r && r.ok) })");
}
async function submit(P) {
  await P.click('#submitBtn');
  await P.until("!judging && (judgeView === 'pass' || judgeView === 'test' || judgeView === 'compile')", 40000);
  return P.eval("({ view: judgeView, title: $('#judgeTitle').innerText, text: $('#verdict').innerText, ok: results.filter(x => x && x.ok).length, n: cur.tests.length })");
}
const allUnits = P => P.eval("for (let u = 1; u <= 14; u++) await need('ex-' + String(u).padStart(2, '0')); 1");

// ---------- the list of problems ----------
test('list: groups, counts, filters, addresses', {}, async (P, U) => {
  await open(P, U, '#/problems');
  const rows = () => P.eval("$$('.xrow').length"), hash = () => P.eval('location.hash');
  eq([await rows(), await P.eval("$$('.xgroup').length")], [752, 14], 'problems and units');
  eq(await P.eval("$$('#xUnits .xu b').reduce((a, b) => a + +b.innerText.split('/')[1], 0)"), 752, 'sum of the units');
  eq(await P.eval("$$('.xlv b').reduce((a, b) => a + +b.innerText.split('/')[1], 0)"), 752, 'sum of the difficulties');
  await P.click('#xTopics [data-xact=topics]');
  const topics = await P.eval("$$('#xTopics [data-xf]').slice(1).map(a => [a.dataset.xf, +a.querySelector('b').innerText])");
  ok(topics.length > 25, 'all topics are shown');
  const got = await P.eval(`${J(topics)}.map(([f]) => { $('#xTopics [data-xf="' + f + '"]').click();
    return [f, $$('.xrow').length, /^#\\/problems\\?topic=[a-z-]+$/.test(location.hash), xRead(location.hash.split('?')[1]).topic]; })`);
  eq(got, topics.map(([f, n]) => [f, n, true, f.slice(6)]), 'each topic: as many rows as it says, and its own address');
  await P.eval("$('#xTopics [data-xf=\"topic:\"]').click()");
  eq([await rows(), await hash()], [752, '#/problems'], 'all topics again');
  await P.click('#xProg [data-xf="level:hard"]');
  eq([await rows(), await hash()], [10, '#/problems?level=hard'], 'the hard ones');
  await P.click('#xUnits [data-xf="unit:5"]');
  eq(await hash(), '#/problems?level=hard&unit=5', 'two filters');
  ok(await rows() < 10, 'fewer rows');
  await P.click('#xClear');
  eq([await rows(), await P.eval("$('#xClear').hidden")], [752, true], 'cleared');
  // search
  await P.click('#xq');
  await P.type('077');
  eq(await P.eval("$$('.xrow .xn').map(x => x.innerText)"), ['077.'], 'a number');
  await change(P, '#xq', '', 'input');
  await P.click('#xq');
  await P.type('sum matrix');
  const found = await P.eval("$$('.xrow').map(r => r.textContent)");
  ok(found.length > 1 && found.length < 100 && found.every(s => /sum/i.test(s) && /matri/i.test(s)), 'two words: ' + found.slice(0, 5));
  eq(await hash(), '#/problems?q=sum+matrix', 'the search is in the address');
  await P.send('Page.reload');
  await sleep(100);
  await P.until(LIST + " && $$('.xrow').length > 0");
  eq(await P.eval("$('#xq').value"), 'sum matrix', 'and still there after a reload');
  await change(P, '#xq', 'zzzz', 'input');
  eq(await rows(), 0, 'nothing found');
  has(await P.eval("$('#xRows').innerText"), /No problem/i, 'and it says so');
  await P.click('#xClear');
  // order
  for (const [v, check] of [['easy', 'a.d <= b.d'], ['hard', 'a.d >= b.d'], ['name', 'a.t.localeCompare(b.t) <= 0']]) {
    await change(P, '[data-xs=sort]', v);
    ok(await P.eval(`{ const r = $$('.xrow').map(r => XK[r.dataset.x]); r.length === 752 && r.every((b, i) => { const a = r[i - 1]; return !a || ${check}; }) }`), 'order: ' + v);
    eq(await hash(), '#/problems?sort=' + v, 'the order is in the address');
  }
  await change(P, '[data-xs=sort]', 'topic');
  ok(await rows() === 752 && await P.eval("$$('.xgroup').length > 20"), 'by topic');
  return 'drawing the list takes ' + await P.eval("{ const t = performance.now(); for (let i = 0; i < 11; i++) { XF.q = i % 2 ? 'a' : ''; xDraw(); document.body.offsetHeight; } Math.round((performance.now() - t) / 11) }") + ' ms';
});
test('list: status, progress and "Pick one for me"', {}, async (P, U) => {
  await open(P, U, '#/problems', { solved: { x001: 1, x129: 1, xF01: 1, 1: 3 }, tries: { x002: 1 } });
  eq(await P.eval("[$('#starCount').innerText, $('.xring b').innerText, $$('.xrow.solved').length, $$('.xrow.tried').length]"), ['3 / 752', '3', 3, 1], 'progress and marks');
  for (const [v, n] of [['solved', 3], ['tried', 1], ['todo', 749]]) { await change(P, '[data-xs=status]', v); eq(await P.eval("$$('.xrow').length"), n, 'status: ' + v); }
  await change(P, '[data-xs=status]', '');
  await P.eval("$('[data-xf=\"topic:series\"]').click()");
  await P.click('[data-xact=pick]');
  await P.until(READY);
  ok(await P.eval("cur.tp.includes('series') && !S.solved[cur.k]"), 'a random unsolved problem of the topic');
  has(await P.eval('location.hash'), /^#\/problems\/[a-z0-9-]+$/, 'its address');
  await P.eval("showList(); xSet({ topic: '', status: 'solved' })");
  await P.click('[data-xact=pick]');
  await P.until(READY);
  has(await P.eval("$('#toast').innerText"), /solved/i, 'all solved: it says so');
});
test('list: open a row, Back and Forward, keyboard', {}, async (P, U) => {
  await open(P, U, '#/problems?topic=matrix');
  await P.eval('window.scrollTo(0, 3000)');
  await sleep(80);
  const row = await P.eval("$$('.xrow').find(r => r.getBoundingClientRect().top > 200).dataset.x"), y = await P.eval('scrollY');
  await P.click(`.xrow[data-x="${row}"]`);
  await P.until(READY);
  eq(await P.eval('cur.k'), row, 'the row that was clicked');
  await P.eval('history.back()');
  await P.until(LIST);
  await sleep(150);
  eq(await P.eval("[location.hash, $$('.xrow').length, document.activeElement.dataset.x]"), ['#/problems?topic=matrix', 167, row], 'Back: the same list, on the same row');
  ok(Math.abs(await P.eval('scrollY') - y) < 60, 'Back: scrolled to the same place');
  await P.eval('history.forward()');
  await P.until(READY);
  eq(await P.eval('cur.k'), row, 'Forward');
  await P.click('#listLink');
  await P.until(LIST);
  eq(await P.eval('location.hash'), '#/problems?topic=matrix', 'the header link leads to the same list');
  await P.eval("$('.xrow').focus()");
  await P.key('Enter', 13);
  await P.until(READY + ' && cur.k === xShown[0].k');
  await P.click('#ltools [data-act=next]');
  await P.until(READY + ' && cur === xShown[1]');
  await P.click('#mapLink');
  await P.until("S.view === 'map'");
  eq(await P.eval("[$('#mapView').hidden, $('#listView').hidden, $('#levelView').hidden, $('#mapLink').getAttribute('aria-current'), $('#listLink').getAttribute('aria-current')]"), [false, true, true, 'true', null], 'the levels');
  has(await P.eval("$('#starCount').innerText"), /^\d+ \/ 390$/, 'the header counts stars again');
  await P.click('#exCard');
  await P.until(LIST);
  eq(await P.eval('location.hash'), '#/problems', 'the card on the levels page');
});

// ---------- all pages ----------
for (let part = 0; part < 4; part++) test(`all pages ${part + 1}/4`, {}, async (P, U) => {
  await open(P, U, '#/problems/001');
  await allUnits(P);
  const r = await P.eval(`{ const bad = [], seen = { formulas: 0 }, odd = s => (s.match(/undefined|NaN|\\[object|\\bnull\\b/g) || []).length;
    for (const X of XS.filter((_, i) => i % 4 === ${part})) for (const lang of ['en', 'vi']) {
      LANG = S.lang = lang;
      openEx(X, false, 'none');
      while (cur !== X) await new Promise(r => setTimeout(r, 0));
      const box = $('#prob'), text = box.textContent, cats = $$('.xcat', box), say = m => bad.push(X.id + ' ' + lang + ': ' + m);
      if (odd(text) && !odd([X.text, X.inp, X.out, X.lim, ...X.tests.map(tc => tc.n)].join(' '))) say('strange text'); // "Division by zero is undefined" is the exercise's own
      if (/[∑Σ∏]|&sum;/.test(box.innerHTML)) say('a sigma sign');
      if (/[⟦⟧]/.test(text)) say('the recipe of an input');
      if ($$('.exc', box).length !== 3) say('examples ' + $$('.exc', box).length);
      if (!cats.length || X.big && !X.big.plain && !box.querySelector('.xcat.long')) say('edge cases');
      if (X.math) { seen.formulas++; if (!box.querySelector('.xmath math') || box.querySelector('.xmath').scrollWidth < 40) say('no formula'); }
      if (box.querySelector('h1').textContent !== X.id + '. ' + X.t || document.title !== X.id + '. ' + X.t + ' · If-Else Quest') say('title');
      if (!isStarter(X, X.code) || !isStarter(X, X.vi.code) || edText() !== (lang === 'vi' ? X.vi.code : X.code)) say('starter code');
      if (box.scrollWidth > box.clientWidth + 1) say('too wide');
      if (lang === 'en') for (const c of cats) seen[c.dataset.c] = (seen[c.dataset.c] || 0) + 1;
    }
    ({ bad: bad.slice(0, 12), n: bad.length, seen }) }`);
  eq(r.bad, [], r.n + ' pages');
  return J(r.seen).replace(/["{}]/g, '');
});

// ---------- Run ----------
test('run: examples, edge cases, text for a number, layouts', {}, async (P, U) => {
  await open(P, U, '#/problems/129');
  let r = await run(P);
  eq(r.cases, [false, false, false], 'the starter prints nothing');
  has(r.note, /print/i, 'and is told so');
  await code(P, await good(P));
  r = await run(P);
  eq(r.cases, [true, true, true], 'the solution');
  has(r.sum, /Accepted/, 'accepted');
  await P.eval("$$('.xcat').forEach(d => d.open = true)");
  await P.click('.xcat.bad [data-act=xtry]');
  eq(await P.eval('[cases.length, csel]'), [4, 3], 'an edge case becomes a test case');
  has(await P.eval("$('#expOut').innerText"), /ValueError/, 'expected: an error');
  r = await run(P);
  eq(r.cases, [true, true, true, true], 'stopping with a ValueError is right');
  await code(P, "import sys\ntry:\n    data = sys.stdin.read().split()\n    n = int(data[0])\n    print(*map(int, data[1:n + 1]))\nexcept ValueError:\n    print('bad input')\n");
  r = await run(P);
  eq(r.cases, [true, true, true, false], 'catching the error is wrong');
  has(r.note, /ValueError/, 'and it says why');
  await code(P, await good(P));
  for (const [input, want] of [['3 7 -8 9', '7 -8 9'], ['3\n7\n\n-8\n9\n', '7 -8 9'], ['  3\t7  -8\n 9  \n\n', '7 -8 9'], ['1 -999999999999999999999999', '-999999999999999999999999']]) {
    await change(P, '#stdin', input, 'input');
    r = await run(P);
    eq([r.exp.trim(), r.cases[3]], [want, true], 'the input ' + J(input));
  }
  await change(P, '#stdin', '3\n1 2', 'input');
  ok((await run(P)).exp.trim(), 'fewer numbers than promised: something is said');
});

// ---------- the judge ----------
test('judge: wrong, crash, error in the code, too slow, too much', { motion: false }, async (P, U) => {
  await open(P, U, '#/problems/129');
  const kinds = [];
  const wrong = async (src, re, what) => { if (src) await code(P, src); const r = await submit(P); kinds.unshift(await P.eval('S.subs[cur.k][0].v')); has(r.text, re, what); return r; };
  let r = await wrong(null, /nothing/i, 'the starter');
  ok(r.view === 'test' && r.ok > 0, 'it still stops with a ValueError where it should');
  await wrong(READ + 'print(*a[::-1])\n', /wrong answer/, 'wrong');
  eq(await P.eval("{ const d = $$('.dot').map(d => Math.round(d.getBoundingClientRect().width)); [!!$('.dot.sel'), Math.max(...d) - Math.min(...d)] }"), [true, 0], 'the circle of the test on show is as wide as the others');
  await wrong(READ + 'print(a[n])\n', /IndexError/, 'crash');
  ok(await P.eval("!!$('.cm-line[class*=err], .cm-errLine, .cm-errline')"), 'the line of the error is marked');
  await wrong(READ + 'print(*a\n', /SyntaxError|never closed/, 'an error in the code');
  await wrong(READ + 'while True:\n    n += 1\n', /12 million steps/, 'too slow');
  await wrong(READ + 'for i in range(300000):\n    print(i)\n', /too much/i, 'too much output');
  r = await wrong('n = int(input())\nprint(*list(map(int, input().split())))\n', /EOFError|ValueError|wrong/, 'input() needs one layout');
  has(r.text, /One line or many|layout|laid out/i, 'the kind of the test');
  eq(kinds, [/Error/.test(r.text) ? 're' : 'wa', 'ole', 'tle', 'ce', 're', 'wa', 'wa'], 'submissions');
  await P.click('#tab-subs');
  eq(await P.eval("[$$('#subs .sub').length, location.hash]"), [7, '#/problems/read-integers/submissions'], 'the list of submissions and its address');
});
test('judge: accepted, growth, solutions, measuring, copy, retry', {}, async (P, U) => {
  await open(P, U, '#/problems/021/solutions');
  has(await P.eval("$('#sols').innerText"), /Solve this problem|locked|unlock/i, 'solutions are locked');
  ok(await P.eval("!$('#sols .codeblk')"), 'and show no code');
  await code(P, await good(P, 0));
  let r = await submit(P);
  eq([r.view, r.ok], ['pass', r.n], 'accepted');
  await P.until('!!xRun && !!xRun.rows', 20000);
  r = await P.eval("$('#verdict').innerText");
  has(r, /Accepted![\s\S]*999,999[\s\S]*grow[s]? [\d.]+ times/, 'the sizes, and how the steps grow');
  eq(await P.eval("[$$('#verdict tbody tr').length, S.solved.x021, $('#starCount').innerText, !!$('.xok'), $('#modal').hidden]"), [3, 1, '1 / 752', true, true], 'solved, without a dialog');
  await P.click('.dot');
  has(await P.eval("$('#verdict').innerText"), /passed/i, 'a circle shows its test');
  await P.click('.dot');
  has(await P.eval("$('#verdict').innerText"), /Accepted!/, 'and goes back');
  await P.click('#verdict [data-jact=sols]');
  eq(await P.eval('[pane, location.hash]'), ['sols', '#/problems/divisor-sum/solutions'], 'to the solutions');
  const n = await P.eval('exSols(cur).list.length');
  eq(await P.eval("['.appr', '.codeblk', 'table'].map(s => $$('#sols ' + s).length)"), [n, n, n], 'each solution has code and a table');
  has(await P.eval("$('#sols').innerText"), /O\(√n\)|O\(n\)/, 'complexity');
  await P.eval("navigator.clipboard.writeText = s => { window.copied = s; return Promise.resolve(); }; 1");
  await P.click('#sols [data-act=copy]');
  await sleep(200);
  eq(await P.eval('window.copied'), await good(P, 0), 'Copy');
  await P.click('[data-act=xmeasure]');
  await P.until("!!xHere[cur.k] && $$('#sols th').some(x => /device/i.test(x.innerText))", 30000);
  ok(await P.eval('xHere[cur.k].flat().some(v => v > 0)'), 'measured on this device');
  await code(P, 'print(1)\n');
  await P.click(`#sols [data-act=trysol][data-i="${n - 1}"]`);
  eq(await P.eval('edText()'), await good(P, n - 1), 'a solution goes into the editor');
  await P.click('#tab-subs');
  has(await P.eval("$('#subs').innerText"), /Accepted[\s\S]*ms/, 'the submission and its time');
  await P.click('#tab-desc');
  await P.click('#prob [data-act=retry]');
  await P.until("!$('#modal').hidden");
  await P.click('#mcard [data-yes]');
  await sleep(150);
  eq(await P.eval("[isStarter(cur, edText()), $('#modal').hidden, S.solved.x021, !!S.code.x021]"), [true, true, 1, false], 'Re-attempt: the starter again, still solved');
  await P.click('#ltools [data-act=next]');
  await P.until(READY + " && cur.id === '022'");
});
for (let part = 0; part < 3; part++) test(`judge: right answers of every kind of problem ${part + 1}/3`, { motion: false }, async (P, U) => {
  await open(P, U, '#/problems');
  await allUnits(P);
  const ids = ['024', '066', '113', '118', '234', '239', '310', '391', '455', '596', '709', 'S01', 'S08', 'F13', 'F17', 'L01', 'P03', ...await P.eval('XS.filter(X => EX_BODY[X.u][X.id].ck).map(X => X.id)')];
  for (const id of [...new Set(ids)].filter((_, i) => i % 3 === part)) {
    await go(P, '#/problems/' + id, id);
    await code(P, await good(P));
    const r = await submit(P);
    eq([id, r.view, r.ok], [id, 'pass', r.n], 'accepted');
  }
});
test('judge: messages for text, decimals and wrong input', { motion: false }, async (P, U) => {
  await open(P, U, '#/problems/003'); // decimal answers
  const src = await good(P);
  await code(P, src + 'print("x")\n');
  has((await submit(P)).text, /wrong answer/, 'an extra word');
  await code(P, src.replace(/print\((.*)\)\s*$/, 'print($1 + 0.01)\n'));
  has((await submit(P)).text, /0\.000001|close|far/i, 'decimals: how close they must be');
  await code(P, 'import sys\ndata = sys.stdin.read().split()\ntry:\n    n = int(data[0])\nexcept ValueError:\n    n = 1\n' + src.split('\n').slice(4).join('\n'));
  has((await submit(P)).text, /ValueError/, 'text for a number must raise');
  await go(P, '#/problems/F01', 'F01'); // a text, where spaces and lines count
  await code(P, "import sys\ntext = sys.stdin.read()\nprint(' '.join(text.split()) or 'EMPTY')\n");
  has((await submit(P)).text, /line|space/i, 'spaces and lines');
});

// ---------- the second thread (src/run.js) ----------
// Problem 310, first way: trial division, about 7 million steps on the longest input.
test('second thread: the page keeps moving during a heavy test', { motion: false }, async (P, U) => {
  await open(P, U, '#/problems/310');
  await P.until('!!pyW');
  await code(P, await good(P, 0));
  await P.eval('window.gaps = []; window.last = performance.now(); setInterval(() => { const n = performance.now(); gaps.push(n - last); last = n; }, 10); 1');
  const r = await submit(P), gap = await P.eval('Math.max(...gaps)');
  eq([r.view, r.ok], ['pass', r.n], 'accepted');
  ok(gap < 600, 'the page stood still for ' + gap);
  await P.until('!!xRun.rows', 30000);
  return `longest pause of the page ${gap.toFixed(0)} ms`;
});
test('second thread: leaving a page while a program runs', { motion: false }, async (P, U) => {
  const last = "judging && $$('.dot').pop().classList.contains('run')"; // the longest input is running
  await open(P, U, '#/problems/310');
  await code(P, await good(P, 0));
  await P.click('#submitBtn');
  await P.until(last, 30000);
  await go(P, '#/problems/129', '129');
  eq(await P.eval("[$('#submitBtn').disabled, judgeView, (S.subs.x310 || []).length, S.solved.x310 || 0]"), [false, 'idle', 0, 0], 'stopped, nothing recorded');
  await code(P, await good(P));
  eq((await run(P)).cases, [true, true, true], 'the next problem runs at once');
  eq((await submit(P)).view, 'pass', 'and is judged');
  await go(P, '#/problems/310', '310');
  await P.click('#submitBtn');
  await P.until(last, 30000);
  await P.click('#listLink');
  await P.until("S.view === 'list' && !judging && $('.xrow[data-x=x310]').classList.contains('solved')", 30000);
  eq(await P.eval("[S.solved.x310, $('#starCount').innerText, $('#modal').hidden]"), [1, '2 / 752', true], 'to the list: the judge goes on, and the list shows the result');
  await go(P, '#/problems/129', '129');
  await code(P, 'while True:\n    pass\n');
  await P.click('#runBtn');
  await P.until("running && /Running/.test($('#console').innerText)");
  await P.click('#langBtn');
  has(await P.eval("$('#console').innerText"), /Đang chạy/, 'another language during a run');
  await P.until('!running && !!runSum', 30000);
  has(await P.eval("$('#console').innerText"), /12 triệu bước/, 'too slow');
  eq(await P.eval("[$('#runBtn').disabled, runs.map(x => !!x.skip)]"), [false, [false, true, true]], 'the other cases are skipped');
});
test('second thread: deep calls, one endless step, changes during a run', { motion: false }, async (P, U) => {
  await open(P, U, '#/problems/129');
  await P.until('!!pyW');
  const py = (src, ms = 0) => P.eval(`await pyRun(${J(src)}, '', ${ms})`);
  let r = await py('def f(n):\n    return 0 if n == 0 else 1 + f(n - 1)\nprint(f(950))\n');
  eq([r.status, r.stdout], ['ok', '950\n'], '950 calls inside each other'); // more than a worker has room for: it ran again on the page
  r = await py('def f(n):\n    return f(n + 1)\nf(0)\n');
  eq([r.status, r.error.type, r.error.line], ['re', 'RecursionError', 2], 'calls without an end');
  const t0 = Date.now();
  r = await py('x = 7 ** 90000000\nprint(len(str(x)))\n', 100);
  ok(/tle|re/.test(r.status) && Date.now() - t0 < 15000, 'one endless step is stopped');
  eq([(await py('print(1)')).stdout, await P.eval('!!pyW && !pyOff')], ['1\n', true], 'and the next program runs');
  await code(P, 'import sys\ns = 0\nfor i in range(1500000):\n    s += i\ndata = sys.stdin.read().split()\nprint(*data[1:])\n');
  await P.click('#runBtn');
  await P.until('running');
  await change(P, '#stdin', '1 5', 'input');
  await P.until('!running && !!runSum', 30000);
  eq(await P.eval('[runs[0], runs[1].ok, cases[0]]'), [null, true, '1 5'], 'an input that changed during the run has no result');
});
for (const [how, js] of [['no workers', 'window.Worker = undefined'],
  ['workers are refused', 'window.Worker = class { constructor() { throw new DOMException("no", "SecurityError"); } }'],
  ['the worker does not load', 'const W = Worker; window.Worker = class { constructor() { return new W("js/none.js"); } }']]) test('second thread: ' + how, { motion: false }, async (P, U) => {
  await P.send('Page.addScriptToEvaluateOnNewDocument', { source: js });
  await open(P, U, '#/problems/129');
  await code(P, await good(P));
  eq((await run(P)).cases, [true, true, true], 'run');
  eq([(await submit(P)).view, await P.eval('pyOff')], ['pass', true], 'accepted, on the page itself');
  await P.until('!!xRun.rows', 30000);
  await go(P, '#/levels/1', '1');
  await code(P, 'while True:\n    pass\n');
  has((await submit(P)).text, /12 million steps/, 'a level, too slow');
});

// ---------- editor, debugger, languages, settings, addresses ----------
test('editor: typing, saving, reload, reset, shortcuts', {}, async (P, U) => {
  await open(P, U, '#/problems/077');
  eq(await P.eval('S.code[cur.k] === undefined'), true, 'the starter is not stored');
  await P.click('.cm-content');
  await P.eval('ED.view.dispatch({ selection: { anchor: ED.view.state.doc.length } })');
  await P.type('print(n * (n + 1) // 2)');
  await sleep(450);
  has(await P.eval('S.code.x077'), /print\(n \* \(n \+ 1\) \/\/ 2\)$/, 'typed');
  await P.send('Page.reload');
  await sleep(150);
  await P.until(READY);
  has(await P.eval('edText()'), /print\(n \* \(n \+ 1\) \/\/ 2\)$/, 'still there after a reload');
  await P.click('.cm-content');
  await P.key('Enter', 13, 2);
  await P.until('!running && !!runSum');
  eq(await P.eval('runs.map(r => r.ok)'), [true, true, true], 'Ctrl+Enter runs');
  await P.click('.cm-content');
  await P.key('Enter', 13, 10);
  await P.until("!judging && judgeView === 'pass'", 30000);
  await P.click('#resetBtn');
  await sleep(200);
  if (await P.eval("!$('#modal').hidden")) { await P.click('#mcard [data-yes]'); await sleep(200); }
  eq(await P.eval('[isStarter(cur, edText()), S.code.x077 === undefined]'), [true, true], 'Reset');
});
test('debugger on a problem', {}, async (P, U) => {
  await open(P, U, '#/problems/001');
  await code(P, await good(P, 0));
  await P.click('#dbgBtn');
  await P.until("!!DBG && !$('#dbgBar').hidden");
  for (let i = 0; i < 5; i++) { await P.click('[data-dbg=over]'); await sleep(60); }
  has(await P.eval("$('#dockDbg').innerText"), /data[\s\S]*\bn\b/, 'variables');
  await P.click('[data-dbg=stop]');
  await P.until('!DBG');
});
test('languages, titles and tabs', {}, async (P, U) => {
  await open(P, U, '#/problems/129');
  const names = () => P.eval("[$('#tab-desc').innerText.trim(), $('#ltools [data-act=next]').title]");
  eq(await names(), ['Description', 'Next problem'], 'English');
  await P.click('#langBtn');
  await sleep(250);
  eq(await names(), ['Đề bài', 'Bài sau'], 'Vietnamese');
  has(await P.eval("$('#prob').innerText"), /Trường hợp đặc biệt/, 'edge cases');
  has(await P.eval('edText()'), /Viết code/, 'the starter follows the language');
  has((await submit(P)).text, /test/i, 'verdict');
  await P.click('#listLink');
  await P.until(LIST);
  has(await P.eval("$('#listView').innerText"), /Bài tập[\s\S]*Mảng/, 'the list');
  await P.click('#xq');
  await P.type('ma tran');
  ok(await P.eval("$$('.xrow').length > 100"), 'a search without accents');
  await P.click('#langBtn');
  await sleep(200);
  has(await P.eval("$('#listView').innerText"), /Problems[\s\S]*Your progress/, 'English again');
  eq(await P.eval("$('#xq').value"), 'ma tran', 'the search stays');
  await P.click('#mapLink');
  await P.until("S.view === 'map'");
  await P.eval('openLevel(1)');
  await P.until(READY);
  eq([...await names(), await P.eval('document.title')], ['Puzzle', 'Next level', 'Sign Spotter · If-Else Quest'], 'a level');
});
test('settings: counts, start over, undo; storage full', {}, async (P, U) => {
  await open(P, U, '#/problems', { solved: { 1: 3, x001: 1, x129: 1 }, code: { x129: 'print(1)' } });
  await P.click('#setBtn');
  await P.until("!$('#modal').hidden");
  has(await P.eval("$('#mcard').innerText"), /1 level solved, 3 stars, 2 practice problems solved, and 1 program/, 'counts');
  await P.click('#mcard [data-reset]');
  await sleep(120);
  await P.click('#mcard [data-yes]');
  await sleep(250);
  const now = () => P.eval("[Object.keys(S.solved).length, S.view, $('#starCount').innerText]");
  eq(await now(), [0, 'list', '0 / 752'], 'erased');
  await P.eval("$('#toast button').click()");
  await sleep(200);
  eq(await now(), [3, 'list', '2 / 752'], 'undone');
  const r = await P.eval(`{ const big = 'x'.repeat(4000);
    for (let i = 1; i <= 80; i++) S.subs['x' + String(i).padStart(3, '0')] = Array.from({ length: 20 }, (_, j) => ({ t: 1e12 + i * 100 - j, v: 'wa', c: big + i + '-' + j, p: 1, n: 9 }));
    S.code.x050 = 'print("keep me")';
    save(true);
    const back = JSON.parse(localStorage.getItem(STORE));
    ({ code: back.code.x050, subs: Object.values(back.subs).map(l => l.length), solved: Object.keys(back.solved).length }) }`);
  eq([r.code, r.solved], ['print("keep me")', 3], 'the code is saved even when the storage is full');
  ok(r.subs.length === 80 && r.subs.every(n => n >= 1) && r.subs.some(n => n < 20), 'the oldest submissions went');
});
test('addresses and coming back', {}, async (P, U) => {
  await open(P, U, '#/problems/Read-Integers/Submissions');
  eq(await P.eval('[cur.id, pane, location.hash]'), ['129', 'subs', '#/problems/read-integers/submissions'], 'a tab');
  await open(P, U, '#/problems/f13');
  eq(await P.eval('[cur.id, location.hash]'), ['F13', '#/problems/search-file-lines'], 'a number');
  await open(P, U);
  await P.until(READY);
  eq(await P.eval('cur.id'), 'F13', 'comes back to the problem');
  await P.eval('history.back()');
  await P.until(LIST);
  eq(await P.eval('location.hash'), '#/problems', 'Back: the list');
  await sleep(450);
  await open(P, U);
  await P.until(LIST + " && $$('.xrow').length > 0");
  eq(await P.eval('location.hash'), '#/problems', 'comes back to the list');
  await P.send('Page.navigate', { url: 'about:blank' });
  await sleep(30);
  await P.nav(U + '?p#/problems/no-such-problem');
  await P.until(LIST + " && !$('#toast').hidden");
  eq(await P.eval('location.hash'), '#/problems', 'no such problem: it says so and shows the list');
  await open(P, U, '#/problems/129');
  await open(P, U, '#/');
  eq(await P.eval('S.view'), 'map', 'the address of the levels');
  await open(P, U, '#/problems?topic=nonsense&level=HARD&unit=99&sort=zz');
  eq(await P.eval('location.hash'), '#/problems?level=hard', 'nonsense is left out');
  ok(await P.eval('new Set(XS.map(X => X.slug)).size === 752 && XS.every(X => exFind(X.slug) === X && exFind(X.id) === X && /^[a-z0-9]+(-[a-z0-9]+)*$/.test(X.slug))'), 'every problem has its own address');
});
test('the levels still work', {}, async (P, U) => {
  await open(P, U, '#/levels/1');
  eq(await P.eval("[cur.id, $('#mapLink').getAttribute('aria-current'), $('#starCount').innerText]"), [1, 'true', '0 / 390'], 'level 1');
  await code(P, 'print("x")\n');
  has((await submit(P)).text, /wrong answer/, 'wrong');
  await code(P, await P.eval('unpack(SOLS[cur.k])'));
  has((await run(P)).sum, /Accepted/, 'run');
  eq((await submit(P)).view, 'pass', 'accepted');
  await P.until("!$('#modal').hidden", 8000);
  has(await P.eval("$('#mcard').innerText"), /password/i, 'the password');
  eq(await P.eval('S.solved[1]'), 2, 'stars after one mistake');
  await P.eval('closeModal(true)');
  await P.click('#tab-sols');
  await P.until("$$('#sols .appr').length > 0", 9000);
  ok(await P.eval("!$('#sols .xtable')"), 'the level’s own solutions');
  await P.click('#homeBtn');
  await P.until("S.view === 'map'");
  eq(await P.eval("$('#starCount').innerText"), '2 / 390', 'stars');
  has(await P.eval("$('#exCardText').innerText"), /752/, 'the card about the problems');
});
test('header links and Escape', {}, async (P, U) => {
  await open(P, U, '#/problems');
  eq(await P.eval("$$('.hnav a').map(a => a.getAttribute('href'))"), ['#/', '#/problems'], 'links');
  for (const id of ['#bookBtn', '#helpBtn', '#setBtn']) {
    await P.click(id);
    await P.until("!$('#modal').hidden");
    await P.key('Escape', 27);
    await P.until("$('#modal').hidden");
    eq(await P.eval('S.view'), 'list', 'still the list after ' + id);
  }
  await P.click('#helpBtn');
  await P.until("!$('#modal').hidden");
  has(await P.eval("$('#mcard').innerText"), /752 more Python exercises/, 'Help tells about the problems');
});

// ---------- sizes: nothing sticks out, nothing covers anything ----------
const FITS = `{ const W = document.documentElement.clientWidth, out = [];
  if (document.documentElement.scrollWidth > W) out.push('page ' + document.documentElement.scrollWidth);
  for (const [s, kids] of [['.top', ':scope > *, .hnav a'], ['.ed-bar', ':scope > *'], ['.xbar', ':scope > *'], ['.xfound', ':scope > *'], ['.xlv', ':scope > *'], ['.sechead', ':scope > *'], ['.xcat summary', ':scope > *'], ['#dots', ':scope > *']]) for (const box of $$(s)) {
    const b = box.getBoundingClientRect(), name = e => e.id || e.className || e.tagName;
    if (!b.width) continue;
    const list = [...box.querySelectorAll(kids)].map(e => [e, e.getBoundingClientRect()]).filter(([e, r]) => r.width > 1);
    for (const [e, r] of list) if (r.right > b.right + 1.5 || r.left < b.left - 1.5) out.push(s + ' overflows: ' + name(e));
    for (const [e, r] of list) for (const [f, q] of list) if (e !== f && !e.contains(f) && !f.contains(e) && r.left < q.left && r.right > q.left + 1.5 && r.top < q.bottom - 2 && r.bottom > q.top + 2) out.push(s + ': ' + name(e) + ' covers ' + name(f));
    for (const [e, r] of list) if (e.matches('button, a, .file') && e.scrollWidth > e.clientWidth + 2 && getComputedStyle(e).overflow === 'visible') out.push(s + ': text sticks out of ' + name(e));
  }
  [...new Set(out)].slice(0, 6) }`;
for (const [w, lang, size] of [[320, 'en', 14], [360, 'vi', 14], [390, 'en', 14], [390, 'vi', 20], [320, 'vi', 20], [768, 'vi', 14], [1024, 'en', 14], [1360, 'en', 20]]) test(`sizes: ${w} px wide, ${lang}, font ${size}`, { w, h: 800, mob: w < 700, motion: false }, async (P, U) => {
  await open(P, U, '#/problems', { lang, fs: size, solved: { x021: 1, x139: 1, x455: 1 }, theme: w === 768 ? 'light' : 'dark' });
  const fits = async what => eq(await P.eval(FITS), [], what);
  await fits('the list');
  for (const id of ['021', '139', '455', '074', 'F13']) {
    await go(P, '#/problems/' + id, id);
    await P.eval("$$('.xcat').forEach(d => d.open = true)");
    await fits(id);
    if (S_HAS_SOLS.includes(id)) { await P.eval("showPane('sols')"); await fits(id + ', solutions'); }
  }
  await go(P, '#/problems/074', '074'); // a long formula
  if (w >= 360 && size === 14) ok(await P.eval("$$('.xmath math').every(m => m.scrollWidth <= m.clientWidth + 1)"), 'the formula fits its card');
  if (w < 700) { // the page scrolls under the header: what scrolls into view must not be behind it
    await P.eval("$('.ed-card').scrollIntoView(); 1");
    ok(await P.eval("{ const b = $('#submitBtn'), r = b.getBoundingClientRect(), e = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2); b === e || b.contains(e) }"), 'nothing covers Submit');
  }
  await submit(P);
  await fits('a verdict');
  await go(P, '#/levels/1', '1');
  await fits('a level');
  await P.eval('showMap()');
  await fits('the levels');
});
const S_HAS_SOLS = ['021', '139', '455'];

// ---------- run them ----------
(async () => {
  const t0 = Date.now(), web = await serve(), b = await launch(), long = x => /right answers|addresses|all pages|accepted|second/.test(x.name) ? 0 : 1;
  const todo = TESTS.filter(x => x.name.includes(only)).sort((x, y) => long(x) - long(y)), n = todo.length; // the long ones first
  let failed = 0;
  const worker = async () => {
    for (let x; (x = todo.shift());) {
      const s = Date.now(), took = () => `(${((Date.now() - s) / 1000).toFixed(1)} s)`;
      let P = null;
      try {
        P = await b.page(x.opt.w || 1360, x.opt.h || 820, !!x.opt.mob);
        if (x.opt.motion === false) await P.send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
        const note = await x.f(P, web.url);
        if (P.errors.length) throw new Error('errors on the page');
        console.log(`ok    ${x.name} ${took()} ${note || ''}`);
      } catch (e) {
        failed++;
        console.log(`FAIL  ${x.name} ${took()}\n      ${String(e.message).slice(0, 900)}` + (P ? P.errors.slice(0, 3).map(s => '\n      ' + s.slice(0, 300)).join('') : ''));
      }
      if (P) P.ws.close();
    }
  };
  await Promise.all(Array.from({ length: Math.max(1, Math.min(5, os.cpus().length >> 1)) }, worker));
  await b.close();
  web.close();
  console.log(`${n - failed} of ${n} checks of the site passed in ${((Date.now() - t0) / 1000).toFixed(0)} s`);
  process.exit(failed || !n ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
