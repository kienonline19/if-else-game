// Check the built site in a real browser: node test_site.js [parts of the tests' names]
// It serves the repo's root on a port of its own and opens it in Chrome or Edge, without a window. There it does what a
// player does: it clicks, types, goes Back, changes the language, leaves a page while a program runs, and so on. Every page
// starts with empty storage, and an error on a page, or a file that is not there, fails its test. Build the site first; this takes about a minute.
const fs = require('fs'), os = require('os'), path = require('path'), { serve, launch, sleep } = require('./browser.js');
const ROOT = path.join(__dirname, '..'), only = process.argv.slice(2), J = JSON.stringify;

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
// Press Run, do something while the program runs, and return what the page shows then. A run can be over in a moment, so the page
// itself looks out for the right one.
const duringRun = (P, when, js) => P.eval(`await new Promise(done => {
  const end = Date.now() + 30000, look = setInterval(() => {
    const now = running && (${when});
    if (!now && Date.now() < end) return;
    clearInterval(look);
    if (now) { ${js} }
    done(now ? $('#console').innerText : 'not seen: ' + ${J(when)});
  }, 5);
  $('#runBtn').click();
})`);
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
  eq(await P.eval("$$('.xrow .xn').map(x => x.textContent.trim())"), ['077.'], 'a number');
  await change(P, '#xq', '', 'input');
  await P.click('#xq');
  await P.type('sum matrix');
  const found = await P.eval("$$('.xrow').map(r => r.textContent)");
  ok(found.length > 1 && found.length < 100 && found.every(s => /sum/i.test(s) && /matri/i.test(s)), 'two words: ' + found.slice(0, 5));
  await P.until("location.hash === '#/problems?q=sum+matrix'", 2000); // the search is in the address, after a short pause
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
  has(await P.eval("$('#starCount').innerText"), /^\d+ \/ 702$/, 'the header counts stars again');
  await P.click('[data-isle=hall]');
  await P.until(LIST);
  eq(await P.eval('location.hash'), '#/problems?topic=matrix', 'the island of the practice problems leads there, too');
});

// ---------- all pages ----------
// What is wrong with the References tab of an exercise: its lessons, their examples and links. This runs on the page.
const REFS_BAD = `window.refsBad = (L, lang) => {
  showPane('refs');
  const box = $('#refs'), text = box.textContent, list = refsOf(L), cards = $$('.ref', box), links = $$('.rlinks a', box), out = [], v = lang === 'vi' ? 1 : 0;
  if (list.length < 3 || cards.length !== list.length + 1) out.push(cards.length + ' cards in References');
  if (/undefined|\\[object|\\bnull\\b/.test(text)) out.push('strange text in References');
  if (!list.every((c, i) => cards[i].querySelector('h3 span').textContent === c[1][v] && $$('.codebox .cl', cards[i]).length === c[3].split('\\n').length && cards[i].querySelector('.refout pre').textContent === c[4])) out.push('a lesson is not shown as it is');
  if (!cards.every(c => c.querySelector('.rlinks a'))) out.push('a lesson without a link');
  if (!links.every(a => /^https:/.test(a.href) && a.target === '_blank' && /noopener/.test(a.rel) && a.querySelector('.vh').textContent.trim())) out.push('a bad link');
  if (lang === 'en' && links.some(a => a.hreflang === 'vi')) out.push('a Vietnamese page on the English site');
  if (box.scrollWidth > box.clientWidth + 1 || $$('.codeblk', box).some(c => c.scrollWidth > c.clientWidth + 1)) out.push('References are too wide');
  if (document.scrollingElement.scrollHeight > innerHeight) out.push('References make the page scroll');
  if (edText().includes(list[0][3])) out.push('an example is in the editor');
  showPane('desc');
  return out;
}; 1`;
for (let part = 0; part < 4; part++) test(`all pages ${part + 1}/4`, {}, async (P, U) => {
  await open(P, U, '#/problems/001');
  await allUnits(P);
  await P.eval("await need('refs'); 1");
  await P.eval(REFS_BAD);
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
      if (box.querySelector('h1').textContent !== X.id + '. ' + X.t || document.title !== X.id + '. ' + X.t + (lang === 'vi' ? ' · Luyện thi Tin học' : ' · Informatics Exam Practice')) say('title');
      if (!isStarter(X, X.code) || !isStarter(X, X.vi.code) || edText() !== (lang === 'vi' ? X.vi.code : X.code)) say('starter code');
      if (box.scrollWidth > box.clientWidth + 1) say('too wide');
      for (const m of refsBad(X, lang)) say(m);
      if (lang === 'en') for (const c of cats) seen[c.dataset.c] = (seen[c.dataset.c] || 0) + 1;
    }
    ({ bad: bad.slice(0, 12), n: bad.length, seen }) }`);
  eq(r.bad, [], r.n + ' pages');
  return J(r.seen).replace(/["{}]/g, '');
});

for (const s of [0, 1]) test(`all pages: the levels ${s + 1}/2`, {}, async (P, U) => {
  await open(P, U, '#/levels/1');
  await P.eval(`await needAll('refs', SECS[${s}].part); 1`);
  await P.eval(REFS_BAD);
  const r = await P.eval(`{ const bad = [], seen = {};
    for (const L of LEVELS) S.unlocked.push(L.k);
    for (const L of inSec(${s})) for (const lang of ['en', 'vi']) {
      LANG = S.lang = lang;
      openLevel(L.id, false, 'none');
      const box = $('#prob'), text = box.innerText, say = m => bad.push(L.k + ' ' + lang + ': ' + m), kinds = new Set(L.tests.map(tc => tc.c)), zero = L.tests.find(tc => tc.c === 'zero');
      if (cur !== L || /undefined|NaN|\\[object|\\bnull\\b/.test(box.textContent)) say('strange text');
      if (!['odd', 'bad', 'miss'].every(c => kinds.has(c))) say('no wrong input');
      if (!(lang === 'en' ? /Wrong input[\\s\\S]*must stop with an error/ : /Đầu vào sai[\\s\\S]*phải dừng với một lỗi/).test(text)) say('does not tell about wrong input');
      if (/31/.test(box.querySelector('.io').innerText) !== kinds.has('big')) say('giant numbers');
      if (zero && !(lang === 'en' ? 'if ' + zero.v + ' is 0' : zero.v + ' bằng 0').split(' ').every(w => box.querySelector('.io').innerText.includes(w))) say('division by zero');
      if (L.tests.some(tc => !testNote(tc) && !tc.s || !tc.e && !testWhy(tc))) say('a test without a note or a reason');
      if (document.title !== lt(L, 't') + (lang === 'vi' ? ' · Luyện thi Tin học' : ' · Informatics Exam Practice')) say('title');
      if (isRow(L) !== /list\\(map\\(int/.test(text)) say('a row of numbers');
      if (box.scrollWidth > box.clientWidth + 1) say('too wide');
      for (const m of refsBad(L, lang)) say(m);
      if (lang === 'en') for (const tc of L.tests) seen[tc.c || 'own'] = (seen[tc.c || 'own'] || 0) + 1;
    }
    ({ bad: bad.slice(0, 12), n: bad.length, seen }) }`);
  eq(r.bad, [], r.n + ' pages');
  return J(r.seen).replace(/["{}]/g, '');
});

// ---------- References ----------
test('references: the tab, its address, Copy, languages, keyboard', {}, async (P, U) => {
  await open(P, U, '#/problems/031');
  await P.click('#tab-refs');
  await P.until("$$('#refs .ref').length > 3");
  eq(await P.eval("[pane, location.hash, $('#refs').hidden, $('#prob').hidden, $('#tab-refs').getAttribute('aria-selected')]"), ['refs', '#/problems/primality/references', false, true, 'true'], 'the tab');
  has(await P.eval("$('#refs').textContent"), /References[\s\S]*Prime numbers[\s\S]*It prints[\s\S]*Read more[\s\S]*Real Python[\s\S]*Always useful[\s\S]*The Python Tutorial/, 'lessons and links');
  ok(await P.eval("$$('#refs a').some(a => a.href.startsWith('https://docs.python.org/3/')) && $$('#refs a').some(a => a.href.startsWith('https://realpython.com/'))"), 'the Python documentation and Real Python');
  await P.eval("navigator.clipboard.writeText = s => { window.copied = s; return Promise.resolve(); }; 1");
  await P.click('#refs .ref:nth-of-type(2) [data-act=copy]');
  await sleep(200);
  eq(await P.eval('window.copied.trim() === refsOf(cur)[1][3].trim()'), true, 'Copy');
  await P.click('#langBtn');
  await sleep(300);
  has(await P.eval("$('#refs').textContent"), /Tài liệu tham khảo[\s\S]*Số nguyên tố[\s\S]*Kết quả in ra[\s\S]*Đọc thêm[\s\S]*Lúc nào cũng hữu ích/, 'Vietnamese');
  eq(await P.eval("[pane, $('#refs .rlinks a').hreflang, $$('#refs a').some(a => a.hreflang === 'en')]"), ['refs', 'vi', true], 'pages in Vietnamese come first');
  await P.eval("$('#tab-refs').focus()");
  await P.key('ArrowRight', 39);
  eq(await P.eval('[pane, document.activeElement.id, location.hash]'), ['sols', 'tab-sols', '#/problems/primality/solutions'], 'the arrow keys');
  await open(P, U, '#/levels/1/references');
  await P.until("$$('#refs .ref').length > 3");
  eq(await P.eval('[pane, location.hash]'), ['refs', '#/levels/sign-spotter/references'], 'a level');
  await P.click('#mapLink');
  await P.until("S.view === 'map'");
  await P.eval('openLevel(1)');
  await P.until(READY);
  eq(await P.eval("[pane, location.hash]"), ['desc', '#/levels/sign-spotter'], 'a level opens on its puzzle');
});
test('references: the part does not load, then it does', {}, async (P, U) => {
  await P.send('Network.enable');
  await P.send('Network.setBlockedURLs', { urls: ['*refs.js*'] });
  await open(P, U, '#/problems/129');
  await P.click('#tab-refs');
  await P.until("/did not load/.test($('#refs').textContent)", 9000);
  await P.send('Network.setBlockedURLs', { urls: [] });
  await P.click('#tab-desc');
  await P.click('#tab-refs');
  await P.until("$$('#refs .ref').length > 3", 9000);
  P.errors.length = 0; // the browser reports the blocked file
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
  for (const [input, want] of [['3 7 -8 9', '7 -8 9'], ['3\n7\n\n-8\n9\n', '7 -8 9'], ['  3\t7  -8\n 9  \n\n', '7 -8 9'], ['1 -10000', '-10000'], ['1 -999999999999999999999999', 'An error\nThis input breaks the rules, so the program must stop with an error, such as a ValueError.']]) {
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
  eq(await P.eval("[!!$('#verdict .xstart'), $('#verdict .xstart').open]"), [true, false], 'the starter code is at hand');
  await P.eval("navigator.clipboard.writeText = s => { window.copied = s; return Promise.resolve(); }; $('#verdict .xstart').open = true; 1");
  await P.click('#verdict .xstart [data-act=copy]');
  await sleep(200);
  eq(await P.eval('window.copied.trim() === cur.rd.trim() && /raise ValueError/.test(window.copied)'), true, 'and can be copied');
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
  has(await duringRun(P, "/Running/.test($('#console').innerText)", "$('#langBtn').click();"), /Đang chạy/, 'another language during a run');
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
  const shown = await duringRun(P, 'true', "const e = $('#stdin'); e.value = '1 5'; e.dispatchEvent(new Event('input', { bubbles: true }));");
  ok(!/^not seen/.test(shown), shown);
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
test('editor: Enter between brackets and quotes, as in VS Code', {}, async (P, U) => {
  await open(P, U, '#/problems/101');
  const put = (v, at = v.length) => P.eval(`ED.view.dispatch({ changes: { from: 0, to: ED.view.state.doc.length, insert: ${J(v)} }, selection: { anchor: ${at} } }); ED.view.focus(); 1`);
  const now = () => P.eval("(() => { const s = ED.view.state, v = s.doc.toString(), h = s.selection.main.head; return v.slice(0, h) + '|' + v.slice(h); })()");
  // typed key by key, with ⏎ for Enter; the editor adds the closing brackets and quotes by itself
  for (const [keys, want] of [
    ['print(⏎1,⏎2', 'print(\n    1,\n    2|\n)'],
    ['x = [⏎[⏎1', 'x = [\n    [\n        1|\n    ]\n]'],
    ['d = {⏎"a": 1,⏎"b": 2', 'd = {\n    "a": 1,\n    "b": 2|\n}'],
    ['print(10,⏎20)', 'print(10,\n      20)|'],
    ['"""⏎Hi⏎"""⏎x = 1', '"""\nHi\n"""\nx = 1|'],
    ["'''⏎Hi⏎'''", "'''\nHi\n'''|"],
    ['def f(n):⏎"""⏎Print the numb⏎"""⏎return [⏎n', 'def f(n):\n    """\n    Print the numb\n    """\n    return [\n        n|\n    ]'],
  ]) {
    await put('numbers = 1\n');
    for (const k of keys) { if (k === '⏎') { await sleep(130); await P.key('Enter', 13); } else await P.type(k); await sleep(12); } // (a suggestion would show after 100 ms)
    eq(await now(), 'numbers = 1\n' + want, 'typed ' + J(keys));
  }
  for (const [src, want] of [['print(|)', 'print(\n    |\n)'], ['"""|"""', '"""\n|"""'], ['print(1, |2)', 'print(1, \n      |2)']]) {
    const at = src.indexOf('|');
    await put(src.replace('|', ''), at);
    await sleep(600); // a pause, so that Enter is a step of its own for Undo
    await P.key('Enter', 13);
    eq(await now(), want, 'Enter in ' + src);
    await P.key('z', 90, 2);
    eq(await now(), src, 'Ctrl+Z takes it back in one step');
    await P.key('Enter', 13, 8);
    eq(await now(), want, 'Shift+Enter in ' + src);
  }
  await put('x = [[], []]');
  await P.eval('ED.view.dispatch({ selection: CM.EditorSelection.create([CM.EditorSelection.cursor(6), CM.EditorSelection.cursor(10)]) })');
  await P.key('Enter', 13);
  eq(await P.eval('edText()'), 'x = [[\n    \n], [\n    \n]]', 'two carets');
});
// Every text and every box must keep its place while a divider moves: the pane stays under the pointer, and a scrollbar pushes nothing.
test('dividers: follow the pointer, keys, double-click, limits, a dock that was shut', {}, async (P, U) => {
  const load = st => open(P, U, '#/problems/101', st), frame = 'await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)))';
  const mid = sel => P.eval(`(() => { const r = $('${sel}').getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })()`);
  const mouse = (type, x, y, down, n = 1) => P.send('Input.dispatchMouseEvent', { type, x, y, button: down ? 'left' : 'none', buttons: down && type !== 'mouseReleased' ? 1 : 0, clickCount: type === 'mouseMoved' ? 0 : n });
  const sizes = () => P.eval("({ left: $('#lpane').offsetWidth, dock: $('#dock').offsetHeight, code: $('#edHost').offsetHeight, x: S.ws.x, y: S.ws.y })");
  const edges = "['#prob h1', '.io', '#cases', '#stdin', '#console'].map(e => { const r = $(e).getBoundingClientRect(), o = $(e).closest('.pane').getBoundingClientRect(); return [e, Math.round((r.left - o.left) * 10), e === '#console' || e === '#prob h1' ? Math.round((o.right - r.right) * 10) : 0]; })";
  // drag along a path of [dx, dy], counted from the middle of the divider; it is taken 2 px next to its middle
  const drag = async (sel, path, free) => {
    const [x, y] = await mid(sel), before = J(await P.eval(edges));
    await mouse('mouseMoved', x + 2, y + 2);
    await mouse('mousePressed', x + 2, y + 2, true);
    for (const [dx, dy] of path) {
      await mouse('mouseMoved', x + 2 + dx, y + 2 + dy, true);
      await P.eval(frame);
      const [a, b] = await mid(sel);
      if (free) continue;
      ok(Math.abs(sel === '#splitX' ? a - x - dx : b - y - dy) <= 1, `${sel} moved by ${a - x}, ${b - y} when the pointer moved by ${dx}, ${dy}`);
      if (sel === '#splitY') eq(J(await P.eval(edges)), before, `the edges of the texts, ${sel} moved by ${dy}`);
    }
    await mouse('mouseReleased', x + 2 + path.at(-1)[0], y + 2 + path.at(-1)[1], true);
    await P.eval(frame);
    eq(await P.eval("$$('.split.drag').length"), 0, 'let go');
  };
  await load({ ws: { x: 44, y: 18 } });
  eq((await sizes()).y, 36, 'the place where the dock ended up in older versions is forgotten');
  await run(P);
  let was = await sizes();
  await drag('#splitY', [[0, -1], [0, -30], [0, -200], [0, -90], [0, 40], [0, 90], [0, 130]]);
  let is = await sizes();
  ok(Math.abs(was.dock - 130 - is.dock) <= 1, `the dock went from ${was.dock} to ${is.dock}`);
  ok(await P.eval("$('.dbody').offsetWidth > $('.dbody').clientWidth"), 'the dock is short now, so it has a scrollbar');
  eq(await P.eval("[$('#rcol').style.cssText.includes('36%'), getComputedStyle($('#dock')).getPropertyValue('--bh')]"), [false, '36%'], 'nothing inside the dock inherits its size');
  was = is;
  await drag('#splitX', [[1, 0], [-50, 0], [-150, 0], [20, 0], [200, 0], [120, 0]]);
  is = await sizes();
  ok(Math.abs(was.left + 120 - is.left) <= 1 && is.dock === was.dock, `the left pane went from ${was.left} to ${is.left}`);
  eq(await P.eval("[$('#prob').offsetWidth === $('#lpane').offsetWidth, $('#dockRun').offsetWidth === $('#dock').offsetWidth]"), [true, true], 'the text is as wide as its pane, scrollbar or not');
  await sleep(450);
  await load();
  eq(await sizes(), is, 'after a reload');
  // the limits; a dock that is shut opens for a result
  await drag('#splitY', [[0, 200], [0, 700]], true);
  eq(await P.eval("$('#dock').offsetHeight === $('#dock .tabs').offsetHeight"), true, 'only the tabs of the dock are left');
  await sleep(450);
  await load();
  eq(await P.eval("$('#dock').offsetHeight === $('#dock .tabs').offsetHeight"), true, 'still shut after a reload');
  await run(P);
  ok((await sizes()).dock > 200, 'Run opens it');
  await drag('#splitY', [[0, -300], [0, -700]], true);
  ok((await sizes()).code >= 72, 'a few lines of code are left above it');
  await P.click('#dbgBtn');
  await P.until('!!DBG');
  await P.eval(frame);
  ok((await sizes()).code >= 72, 'and also under the buttons of the debugger');
  await P.click('[data-dbg=stop]');
  // double-click and keys
  for (const sel of ['#splitX', '#splitY']) {
    const [x, y] = await mid(sel);
    for (const n of [1, 2]) { await mouse('mousePressed', x, y, true, n); await mouse('mouseReleased', x, y, true, n); }
  }
  is = await sizes();
  eq([is.x, is.y], [44, 36], 'double-click');
  const part = (await sizes()).dock / await P.eval("$('#rcol').offsetHeight") * 100;
  await P.eval("$('#splitY').focus()");
  await P.key('ArrowUp', 38);
  await P.key('ArrowUp', 38);
  await P.key('ArrowDown', 40);
  is = await sizes();
  ok(Math.abs(is.y - part - 2) < .2 && await P.eval("$('#splitY').getAttribute('aria-valuenow')") === String(Math.round(is.y)), `arrow keys: from ${part} to ${is.y}`);
  await P.key('End', 35);
  ok((await sizes()).code >= 72, 'End');
  await P.key('Enter', 13);
  eq((await sizes()).y, 36, 'Enter');
  // in a low window, such as a school laptop's, a failed test fits in the dock: its input, both answers and what is wrong
  for (const h of [640, 768]) {
    await P.size(1366, h);
    await go(P, '#/levels/1', '1');
    await code(P, 'n = int(input())\nprint(n)\n');
    await submit(P);
    ok(await P.eval("{ const d = $('#dockJudge').closest('.dbody').getBoundingClientRect(), r = $('#verdict .diff').getBoundingClientRect(), q = $('#verdict .diag').getBoundingClientRect(); r.top >= d.top && r.bottom <= d.bottom && q.top + 24 <= d.bottom }"), `a failed test in a window ${h} px high`);
  }
  await P.size(390, 760, true);
  eq(await P.eval("$$('.split').map(e => e.offsetHeight)"), [0, 0], 'no dividers on a phone');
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
  has(await P.eval("$('#listView').innerText"), /Problems[\s\S]*Your progress/i, 'English again');
  eq(await P.eval("$('#xq').value"), 'ma tran', 'the search stays');
  await P.click('#mapLink');
  await P.until("S.view === 'map'");
  await P.eval('openLevel(1)');
  await P.until(READY);
  eq([...await names(), await P.eval('document.title')], ['Puzzle', 'Next level', 'Sign Spotter · Informatics Exam Practice'], 'a level');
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
  eq(await P.eval("[cur.id, $('#mapLink').getAttribute('aria-current'), $('#starCount').innerText]"), [1, 'true', '0 / 702'], 'level 1');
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
  eq(await P.eval("$('#starCount').innerText"), '2 / 702', 'stars');
});
// A player with these many levels solved in each of the two sections of the map.
const played = (a, b, view = '#/') => async (P, U) => {
  await open(P, U, '#/');
  await P.eval(`SECS.forEach((s, i) => { for (const L of inSec(i).slice(0, [${a}, ${b}][i])) { S.solved[L.k] = 3; if (!isLast(L.id)) unlock(L.id + 1); } }); save(true)`);
  await open(P, U, view);
};
test('levels about loops: rows in the answer, rows in the input', { motion: false }, async (P, U) => {
  await played(0, 17)(P, U);
  await go(P, '#/levels/star-flag', '144');
  await code(P, 'n = int(input())\nprint(*["*" * i for i in list(range(1, n)) + list(range(n, 0, -1))])\n');
  let r = await submit(P);
  eq(r.view, 'test', 'all stars on one line');
  has(r.text, /The values are right, but not the lines[\s\S]*5 lines, and yours has 1/, 'and is told why');
  has((await run(P)).note, /values are right, but not the lines/, 'on Run, too');
  await code(P, 'n = int(input())\nfor i in list(range(1, n)) + list(range(n, 0, -1)):\n    print("*" * i, end="  \\n")\nprint()\n');
  eq((await submit(P)).view, 'pass', 'spaces at the end of a line, and an empty line at the end of all, do not matter');
  await P.eval('closeModal(true)');
  // a row of numbers
  await go(P, '#/levels/147', '147');
  has(await P.eval("$('#prob').innerText"), /If a line is missing or something in the input is not a whole number[\s\S]*list\(map\(int, input\(\)\.split\(\)\)\)/, 'the task tells about wrong input');
  await code(P, 'n = int(input())\na = int(input())\nprint(a)\n');
  has((await submit(P)).text, /ValueError[\s\S]*A line with several numbers must be cut into pieces first/, 'a tip for int() of a whole row');
  await code(P, 'n = int(input())\na = []\nfor p in input().split():\n    if p.lstrip("+-").isdigit():\n        a.append(int(p))\nprint(sum(1 for x in a if x * len(a) > sum(a)))\n');
  r = await submit(P);
  eq(await P.eval("[...new Set(results.map((x, k) => x && !x.ok ? cur.tests[k].c || 'own' : '').filter(Boolean))]"), ['bad'], 'a program that leaves out what is not a number');
  has(r.text, /An error[\s\S]*also the row/, 'and is told why');
  await code(P, await P.eval('unpack(SOLS[cur.k])'));
  await change(P, '#stdin', '4\n1 2 3 10', 'input');
  r = await run(P);
  eq([r.exp.trim(), r.cases[0]], ['1', true], 'the right answer for an input of my own');
  eq((await submit(P)).view, 'pass', 'accepted');
});
test('sections: from Level 130 to the loops, two champion codes, the passwords', { motion: false }, async (P, U) => {
  await played(129, 0, '#/levels/130')(P, U);
  const win = async () => { await P.until("!$('#modal').hidden && $('#mcard .pw').textContent.length > 8", 9000); return P.eval("$('#mcard').innerText"); };
  const book = async () => { await P.click('#bookBtn'); await P.until("!$('#modal').hidden"); const s = await P.eval("$$('#mcard details').forEach(d => { d.open = true; }); $('#mcard').innerText"); await P.key('Escape', 27); return s; };
  await code(P, await P.eval('unpack(SOLS[cur.k])'));
  eq((await submit(P)).view, 'pass', 'Level 130');
  let s = await win();
  has(s, /You beat the Sequence Oracle![\s\S]*Champion code[\s\S]*If-Else Champion[\s\S]*all 130 puzzles of “If-else”[\s\S]*390[\s\S]*On to Loops: Level 131/i, 'the end of the first section');
  eq(await P.eval("$('#mcard .pw').textContent === PW.champ && PW.champ !== PW.champ2"), true, 'its champion code');
  await P.click('#mcard .wNext');
  await P.until(READY + ' && cur.id === 131');
  eq(await P.eval('[cur.t, S.sec, location.hash]'), ['Ticket Roll', 1, '#/levels/ticket-roll'], 'the first level about loops');
  s = await book();
  has(s, /Gate 130 [\s\S]*Champion code · If-Else Champion\s+[A-Z]+-[\s\S]*Gate 132 [^\n]*not won yet[\s\S]*Champion code · Loop Champion\s+not won yet/, 'the passwords');
  ok(!/Gate 1 |Gate 131 /.test(s), 'the first levels of the sections need none');
  await P.eval("openLevel(132)");
  await P.until("!$('#modal').hidden");
  await P.eval("{ const i = $('.gForm input'); i.value = PW.champ; i.form.requestSubmit(); }");
  has(await P.eval("$('.gMsg').textContent"), /champion code/, 'a champion code opens no gate');
  await P.key('Escape', 27);
  // the last level of all, with one level of its section left out
  await P.eval("inSec(1).forEach(L => { if (L.id < 234 && L.id !== 200) S.solved[L.k] = 1; if (L.id > 131) unlock(L.id); }); save(true)");
  await go(P, '#/levels/234', '234');
  await code(P, await P.eval('unpack(SOLS[cur.k])'));
  eq((await submit(P)).view, 'pass', 'Level 234');
  s = await win();
  has(s, /You opened the Olympiad Gate![\s\S]*Champion code[\s\S]*1 more level to solve before you win the title Loop Champion/i, 'the end of the second section');
  eq(await P.eval("[$('#mcard .pw').textContent === PW.champ2, $('#mcard .wNext').hidden]"), [true, true], 'its champion code; there is no next level');
  await P.eval('closeModal(true)');
  await go(P, '#/levels/200', '200');
  await code(P, await P.eval('unpack(SOLS[cur.k])'));
  eq((await submit(P)).view, 'pass', 'the level left out');
  await win();
  await P.eval('closeModal(true)');
  has(await book(), /If-Else Champion[\s\S]*Loop Champion[\s\S]*all 104 puzzles of “Loops”/, 'champion of both');
  await open(P, U, '#/');
  has(await P.eval("$('#hero').innerText"), /You solved every puzzle![\s\S]*Replay Level 1\s[\s\S]*130\/130[\s\S]*Replay Level 131[\s\S]*104\/104/, 'the card on the map');
});
test('levels: wrong input, odd spellings, division by zero, giant numbers', { motion: false }, async (P, U) => {
  await open(P, U, '#/levels/8', { unlocked: ['1', '3'] });
  eq(await P.eval('cur.k'), '3', 'Divisible Door');
  const kinds = () => P.eval("results.map((x, k) => x && !x.ok ? cur.tests[k].c || 'own' : '').filter(Boolean)"), read = 'a = int(input())\nb = int(input())\n', print = 'print("YES" if a % b == 0 else "NO")\n';
  await code(P, 'try:\n    a = int(input())\n    b = int(input())\nexcept (ValueError, EOFError):\n    a = b = 1\n' + print);
  let r = await submit(P);
  eq(await kinds(), ['bad', 'bad', 'miss', 'miss'], 'a program that hides the errors');
  has(r.text, /Text instead of a number[\s\S]*An error[\s\S]*must stop with an error[\s\S]*int\(input\(\)\)/, 'and is told why');
  await code(P, read + 'print("YES" if b != 0 and a % b == 0 else "NO")\n');
  has((await submit(P)).text, /Division by zero[\s\S]*ZeroDivisionError/, 'zero');
  eq(await kinds(), ['zero'], 'only the zero');
  await code(P, read + 'print("YES" if a / b == int(a / b) else "NO")\n');
  has((await submit(P)).text, /Giant numbers[\s\S]*31 digits[\s\S]*\/\//, 'giant numbers and floats');
  eq(await kinds(), ['big'], 'only the giant numbers');
  await code(P, 'a = input()\nb = input()\nif a[0] == "+" or a[0] == " ":\n    print("?")\nelse:\n    a = int(a)\n    b = int(b)\n    ' + print);
  has((await submit(P)).text, /another way[\s\S]*\+05/, 'odd spellings');
  eq(await kinds(), ['odd'], 'only the odd spellings');
  for (const [input, want, good] of [['12\n0', /An error/, true], ['x\n5', /An error/, true], ['12', /An error/, true], [' +12 \n007', /^NO$/, true], ['1000000000000000000000000000001\n10000000001', /^YES$/, true]]) {
    await code(P, read + print);
    await change(P, '#stdin', input, 'input');
    r = await run(P);
    has(r.exp.trim(), want, 'expected for ' + J(input));
    eq(r.cases[0], good, 'and right for ' + J(input));
  }
  r = await submit(P);
  eq([r.view, r.ok], ['pass', r.n], 'the plain program passes everything');
  await P.eval('closeModal(true)');
  await P.eval("$$('#dots .dot')[cur.tests.findIndex(tc => tc.c === 'bad')].click()");
  has(await P.eval("$('#verdict').innerText"), /passed[\s\S]*stopped with ValueError, as it should/, 'a passed test shows the error');
});
test('header links and Escape', {}, async (P, U) => {
  await open(P, U, '#/problems');
  eq(await P.eval("$$('.hnav a').map(a => a.getAttribute('href'))"), ['#/', '#/problems'], 'links');
  const names = () => P.eval("$$('.hnav a, .ib').filter(e => e.checkVisibility()).map(e => { const r = e.getBoundingClientRect(); return e.innerText.trim().replace(/\\s+/g, ' ') + (r.top < 0 || r.bottom > innerHeight || e.scrollWidth > e.clientWidth ? ' does not fit' : ''); })");
  for (const [w, h] of [[1360, 820], [1366, 620], [1000, 560]]) {
    await P.size(w, h);
    eq(await names(), ['Map', 'Problems', 'Passwords', 'Help', 'ENVI', 'Dark theme', 'Sound is on', 'Settings'], `the bar at the left, ${w} × ${h}`);
    ok(await P.eval("{ const r = $('#pill').getBoundingClientRect(); r.height > 30 && r.bottom <= innerHeight }"), 'and how many are solved, below');
  }
  await P.size(1360, 820);
  await P.eval("setLang('vi')");
  eq(await names(), ['Bản đồ', 'Bài tập', 'Mật khẩu', 'Trợ giúp', 'ENVI', 'Nền tối', 'Tiếng: bật', 'Cài đặt'], 'in Vietnamese');
  await P.eval("setLang('en')");
  eq(await P.eval("$$('.hnav [aria-current]').map(a => a.id)"), ['listLink'], 'the page that is open is marked');
  for (const id of ['#bookBtn', '#helpBtn', '#setBtn']) {
    await P.click(id);
    await P.until("!$('#modal').hidden");
    await P.key('Escape', 27);
    await P.until("$('#modal').hidden");
    eq(await P.eval('S.view'), 'list', 'still the list after ' + id);
  }
  await P.click('#helpBtn');
  await P.until("!$('#modal').hidden");
  eq(await P.eval("$$('.hsteps b').filter(b => /^\\d\\./.test(b.textContent)).map(b => b.textContent)"), ['1. Pick a level', '2. Write a program', '3. Run, then Submit', '4. Win the password'], 'Help: four steps');
  ok(!/752/.test(await P.eval("$('#mcard').innerText")), 'and topics, all folded');
  await P.eval("[...$$('#mcard summary')].find(e => /Practice problems/.test(e.textContent)).id = 'hx'");
  await P.click('#hx');
  has(await P.eval("$('#mcard').innerText"), /752 more Python exercises/, 'a click unfolds one');
  await P.click('#mcard .btn.go');
  await P.until("$('#modal').hidden");
});

// ---------- the map, its islands and the look ----------
const ISLES = ['sprout-meadow', 'divisor-desert', 'arithmetic-archipelago', 'geometric-galaxy', 'logic-castle', 'carousel-park', 'windmill-valley', 'prime-volcano', 'olympiad-peak'];
test('map: the card, the islands, their pages, Back', {}, async (P, U) => {
  await open(P, U, '#/', { solved: { 1: 3, x001: 1 }, unlocked: ['1', 'a1'] });
  const card = () => P.eval("$('#mapView').classList.contains('hello')"), view = () => P.eval('[S.view, location.hash, document.title]');
  const next = await P.eval('[nextLevel(0), LV(nextLevel(0)).t]');
  eq(await card(), true, 'the card is in front of the map');
  has(await P.eval("$('#hero').innerText"), /You have solved 1 of 234 puzzles[\s\S]*If-else[\s\S]*130 puzzles on 5 islands[\s\S]*Continue: Level 2[\s\S]*1\/130[\s\S]*Loops[\s\S]*104 puzzles on 4 islands[\s\S]*Start Level 131[\s\S]*0\/104[\s\S]*Practice problems[\s\S]*1\/752/, 'what it says');
  eq(await P.eval("$$('#hero img').map(i => [i.complete, i.naturalWidth > 0])"), [[true, true], [true, true], [true, true]], 'its pictures');
  await P.click('#tourBtn');
  eq([await card(), await P.eval("document.activeElement.dataset.isle")], [false, 'meadow'], 'put away; the keyboard goes on at the island');
  eq(await P.eval("[$$('.go2').map(b => b.offsetWidth > 0), $$('#hero .gl').map(e => e.innerText)]"), [[true, true, true], ['If-else: Level 2', 'Loops: Level 131', 'Practice problems']], 'its three buttons stay');
  // the orange button: Level 1 for a new player, then the way the player took last
  for (const [st, n, what] of [[{}, 0, 'a new player'], [{ solved: { 1: 3 }, sec: 1, cur: await P.eval('LV(SECS[1].first).k') }, 1, 'after a level about loops'], [{ solved: { 1: 3 }, sec: 1, cur: 'x001' }, 2, 'after a problem'],
    [{ solved: await P.eval("Object.fromEntries(inSec(0).map(L => [L.k, 3]))"), sec: 0, cur: '1' }, 1, 'all of the first section is solved']]) {
    await open(P, U, '#/', st);
    eq(await P.eval("$$('.go2').map(b => b.classList.contains('next'))"), [0, 1, 2].map(i => i === n), 'the orange button: ' + what);
  }
  for (const how of ['a click on the water', 'Escape']) {
    await open(P, U, '#/', { solved: { 1: 3, x001: 1 }, unlocked: ['1', 'a1'] });
    eq(await card(), true, 'the site opens with the card again');
    if (how === 'Escape') await P.key('Escape', 27); else for (const type of ['mousePressed', 'mouseReleased']) await P.send('Input.dispatchMouseEvent', { type, x: P.w - 60, y: 20, button: 'left', clickCount: 1 });
    eq(await card(), false, how + ' puts it away');
  }
  // the islands: links with their names, how many levels are solved, and a lock where nobody has been
  eq(await P.eval("$$('.isle').map(a => [a.dataset.isle, a.getAttribute('href'), a.classList.contains('shut'), a.classList.contains('cur')])"),
    ['meadow', 'desert', 'sea', 'space', 'castle', 'park', 'mill', 'volcano', 'peak'].map((k, w) => [k, '#/worlds/' + ISLES[w], w !== 0 && w !== 5, w === 0]).concat([['hall', '#/problems', false, false]]), 'the islands');
  eq(await P.eval("$$('.rname').map(h => [...h.children].map(e => e.textContent))"), [['If-else', 'Levels 1–130'], ['Loops', 'Levels 131–234']], 'the two sections');
  eq(await P.eval("[$$('.isle .pc').map(x => x.textContent), $$('.isle .yah').filter(x => x.textContent).length, $$('.isle .me svg').length]"), [['1/26', '0/26', '1/752'], 1, 1], 'their numbers, and one place where you are');
  has(await P.eval("$('[data-isle=meadow]').getAttribute('aria-label')"), /Sprout Meadow.*You are here/, 'for screen readers');
  eq(await P.eval("{ const s = $('#sea').getBoundingClientRect(); [$$('#way path').length, $$('#way path.on').length, $$('.isle').every(a => { const r = a.getBoundingClientRect(); return r.left >= s.left - 9 && r.right <= s.right + 9 && r.top >= s.top - 9 && r.bottom <= s.bottom + 9; }), $$('.isle').every(a => { const r = a.getBoundingClientRect(), s = a.closest('.reg').getBoundingClientRect(); return r.top >= s.top - 9 && r.bottom <= s.bottom + 9; })] }"), [9, 2, true, true], 'the routes, and all islands on the map, each in its section');
  // an island
  await P.click('[data-isle=meadow]');
  await P.until("S.view === 'world'");
  eq(await view(), ['world', '#/worlds/sprout-meadow', 'Sprout Meadow · Informatics Exam Practice'], 'its page');
  eq(await P.eval("[$$('.stone').map(b => +b.dataset.id), ['done', 'open', 'locked'].map(c => $$('.stone.' + c).length), $('.stone.cur').dataset.id, $('.wpic').classList.contains('shut'), !!$('.wshut')]"), [Array.from({ length: 26 }, (_, i) => i + 1), [1, 1, 24], '2', false, false], 'its levels');
  await P.click('.stone[data-id="2"]');
  await P.until(READY);
  eq(await P.eval('cur.id'), 2, 'a level opens');
  await P.click('#prob a.chip');
  await P.until("S.view === 'world'");
  eq((await view())[1], '#/worlds/sprout-meadow', 'the tag of a level leads to its island');
  await P.eval('history.back()');
  await P.until(READY);
  await P.eval('history.back()');
  await P.until("S.view === 'world'");
  await P.eval('history.back()');
  await P.until("S.view === 'map'");
  eq([await card(), (await view())[1]], [false, '#/'], 'Back to the map, without the card');
  // from island to island, and back to the map
  await P.click('[data-isle=desert]');
  await P.until("S.view === 'world' && S.w === 1");
  has(await P.eval("$('.wshut').innerText"), /No one has reached this island yet\. Solve Level 26/, 'an island nobody has reached');
  eq(await P.eval("$$('.wgo').map(a => a.innerText.trim())"), ['Sprout Meadow', 'Arithmetic Archipelago'], 'the islands before and after it');
  for (let w = 2; w < 9; w++) { await P.click('.wgo.next'); await P.until(`S.view === 'world' && S.w === ${w}`); eq((await view())[1], '#/worlds/' + ISLES[w], 'the next island'); }
  eq(await P.eval("$$('.wgo').map(a => a.innerText.trim())"), ['Prime Volcano'], 'there is none after the last one');
  await P.send('Page.reload');
  await sleep(100);
  await P.until("S.view === 'world' && !!$('.stone')");
  eq((await view())[1], '#/worlds/olympiad-peak', 'the same island after a reload');
  await P.click('.tomap');
  await P.until("S.view === 'map'");
  eq(await P.eval("[scrollY, $('.isle.cur').dataset.isle]"), [0, 'meadow'], 'the first section');
  await P.click('#hero [data-go="0"]');
  await P.until(READY);
  eq(await P.eval('[cur.id, cur.t]'), next, 'Continue');
  await P.eval('history.back()');
  await P.until("S.view === 'map'");
  await P.click('#hero [data-go="1"]');
  await P.until(READY);
  eq(await P.eval('[cur.id, cur.t]'), [131, 'Ticket Roll'], 'the loops are open from the start');
  await P.eval('history.back()');
  await P.until("S.view === 'map' && $('.isle.cur').dataset.isle === 'park' && Math.abs($('.reg:last-child').getBoundingClientRect().top) < 3", 5000); // the map shows the section the player is in
  // addresses
  for (const [hash, want] of [['#/worlds/3', '#/worlds/arithmetic-archipelago'], ['#/worlds/Divisor-Desert', '#/worlds/divisor-desert']]) { await open(P, U, hash); await P.until("S.view === 'world'"); eq((await view())[1], want, hash); }
  await sleep(400);
  await open(P, U, '#/worlds/10');
  eq((await view()).slice(0, 2), ['world', '#/worlds/divisor-desert'], 'no such island: the site opens where it was left');
});
test('map: gates and passwords', {}, async (P, U) => {
  await open(P, U, '#/worlds/1', { solved: { 1: 3 } });
  await P.click('.stone.key');
  await P.until("!$('#modal').hidden");
  has(await P.eval("$('#mcard').innerText"), /Gate 2 is locked[\s\S]*You won the password of this gate by solving Level 1[\s\S]*Use my password [A-Z]+-[A-Z]+-\d\d[\s\S]*Or type it in/, 'a gate whose password is won');
  await P.until("document.activeElement.matches('.gUse')");
  await P.key('Enter', 13);
  await P.until("!!$('.gGo .btn')");
  eq(await P.eval("[isOpen(2), S.unlocked.length, !!$('.gMine')]"), [true, 3, false], 'one key, or one click, opens it');
  await P.click('.gGo .btn');
  await P.until(READY + ' && cur.id === 2');
  // a gate whose password is not won yet
  await P.eval("showWorld(0); gate(3)");
  await P.until("!$('#modal').hidden");
  has(await P.eval("$('#mcard').innerText"), /Gate 3 is locked/, 'the gate');
  ok(await P.eval("$('.gMine').hidden && !/[A-Z]+-[A-Z]+-\\d\\d/.test($('#mcard').innerText.replace(/WORD-WORD-00/g, ''))"), 'it does not tell the password');
  ok(await P.eval("{ const c = $('.lockart .case').getBoundingClientRect(); c.height > c.width * .6 }"), 'the padlock is drawn as it should be');
  await P.until("document.activeElement.matches('.gForm input')");
  await P.type('nonsense');
  await P.key('Enter', 13);
  await P.until("$('.gMsg').classList.contains('bad')");
  await P.eval("{ const i = $('.gForm input'); i.value = PW[LV(3).k].toLowerCase(); i.form.requestSubmit(); }");
  await P.until("!!$('.gGo .btn')");
  eq(await P.eval("[isOpen(3), $('.stone[data-id=\"3\"]').classList.contains('open')]"), [true, true], 'the right password opens it');
  await P.key('Escape', 27);
  await P.until("$('#modal').hidden");
  eq(await P.eval("$('.stone[data-id=\"3\"]').classList.contains('fresh')"), true, 'and the level lights up');
  // the address of a locked level: its gate, in front of its island
  await P.send('Page.navigate', { url: 'about:blank' });
  await sleep(30);
  await P.nav(U + '?p#/levels/30');
  await P.until("!$('#modal').hidden");
  eq(await P.eval("[S.view, S.w, location.hash]"), ['world', 1, '#/worlds/divisor-desert'], 'a locked level');
  has(await P.eval("$('#mcard').innerText"), /Gate 30 is locked/, 'its gate');
  // the last level of an island: the way leads over the map
  await open(P, U, '#/levels/1', { solved: { 1: 3 }, unlocked: await P.eval('LEVELS.slice(0, 26).map(L => L.k)') });
  await go(P, '#/levels/26', '26');
  await code(P, await P.eval('unpack(SOLS[cur.k])'));
  eq((await submit(P)).view, 'pass', 'accepted');
  await P.until("!$('#modal').hidden", 8000);
  has(await P.eval("$('#mcard').innerText"), /Divisor Desert/, 'the password of the next island');
  await P.click('#mcard .wMap');
  await P.until("S.view === 'map'");
  await P.click('[data-isle=desert]');
  await P.until("S.view === 'world'");
  has(await P.eval("$('.wshut').innerText"), /won the password of this island/, 'the next island waits for it');
});
test('look: day for everybody once, then as chosen; clouds; font size', {}, async (P, U) => {
  await open(P, U, '#/');
  eq(await P.eval('[S.theme, document.documentElement.dataset.theme]'), ['light', 'light'], 'a new player');
  const put = st => P.eval(`clearTimeout(saveTimer); save = () => {}; localStorage.setItem(STORE, ${J(J(st))}); 1`), old = { v: 2, unlocked: ['1', '3'], solved: { 1: 2 }, seenHelp: true, theme: 'dark', size: 18, cur: '1', view: 'map' };
  await put(old);
  await open(P, U, '#/');
  eq(await P.eval('[S.theme, S.look, S.size, S.solved[1], document.documentElement.dataset.theme]'), ['light', 2, 18, 2, 'light'], 'saved before the site had its islands: the new look once, everything else as it was');
  await P.click('#thmBtn');
  eq(await P.eval("[document.documentElement.dataset.theme, $('#thmBtn span').textContent]"), ['dark', 'Light theme'], 'the button in the bar');
  await sleep(400);
  // before the scripts run, the page has the theme and the font size already
  await P.send('Network.enable');
  await P.send('Network.setBlockedURLs', { urls: ['*/js/*'] });
  await P.send('Page.navigate', { url: U + '?early' });
  await sleep(400);
  eq(await P.eval("[document.documentElement.dataset.theme, document.documentElement.style.fontSize, typeof S]"), ['dark', '120%', 'undefined'], 'the first paint');
  await P.send('Network.setBlockedURLs', { urls: [] });
  P.errors.length = 0;
  await P.send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: 900, y: 700 });
  await open(P, U, '#/');
  eq(await P.eval("[S.theme, document.documentElement.dataset.theme, document.documentElement.style.fontSize]"), ['dark', 'dark', '120%'], 'dark stays');
  ok(await P.eval("Math.abs($('#top').getBoundingClientRect().width - parseFloat(getComputedStyle(document.body).paddingLeft)) < .5"), 'the bar is as wide as the room it has');
  const clouds = () => P.eval("[$$('.sky i').filter(i => i.checkVisibility()).length, $('#skyBtn').title]");
  await P.key('Escape', 27);
  eq(await clouds(), [3, 'Hide the clouds'], 'clouds');
  await P.click('#skyBtn');
  eq(await clouds(), [0, 'Show the clouds'], 'no clouds');
  await sleep(400);
  await open(P, U, '#/');
  eq((await clouds())[0], 0, 'still none after a reload');
  await P.click('#setBtn');
  await P.until("!$('#modal').hidden");
  await P.eval("$$('#mcard .segb').find(b => /Light/.test(b.textContent)).click()");
  eq(await P.eval("[S.theme, $('#thmBtn span').textContent]"), ['light', 'Dark theme'], 'the theme in Settings');
  // every picture the stylesheet or a page asks for is there
  eq(await P.eval("await Promise.all([...new Set([...Object.values(IMG).flatMap(x => x.slice(2).map(y => y[0])), ...[...document.styleSheets].flatMap(s => [...s.cssRules]).map(r => r.cssText).join().match(/img\\/[^\"')]+/g).map(x => 'css/' + x)])].map(async u => [u, (await fetch(u)).status])).then(l => [l.length >= 24, l.filter(x => x[1] !== 200)])"), [true, []], 'the pictures');
});
test('phone: the menu, and the islands under each other', { w: 390, h: 800, mob: true }, async (P, U) => {
  await open(P, U, '#/');
  const menu = () => P.eval("[$('#top').classList.contains('open'), $('#menuBtn').getAttribute('aria-expanded'), $('#menu').offsetHeight > 0]");
  eq(await menu(), [false, 'false', false], 'shut');
  await P.click('#menuBtn');
  eq(await menu(), [true, 'true', true], 'open');
  eq(await P.eval("$$('#menu a, #menu button').map(e => e.innerText.trim().replace(/\\s+/g, ' '))"), ['Passwords', 'Help', 'ENVI', 'Dark theme', 'Sound is on', 'Settings'], 'what is in it');
  eq(await P.eval("$$('.hnav a').map(e => [e.innerText.trim(), e.checkVisibility()])"), [['Map', true], ['Problems', true]], 'the map and the problems are always there');
  await P.click('#thmBtn');
  eq([await P.eval('S.theme'), (await menu())[0]], ['dark', true], 'the theme changes, the menu stays');
  await P.key('Escape', 27);
  eq(await menu(), [false, 'false', false], 'Escape');
  await P.click('#menuBtn');
  await P.click('#listLink');
  await P.until(LIST);
  eq(await menu(), [false, 'false', false], 'shut after a link');
  await P.click('#menuBtn');
  await P.click('#setBtn');
  await P.until("!$('#modal').hidden");
  eq((await menu())[0], false, 'and behind a dialog');
  await P.eval('closeModal(true)');
  await P.click('#mapLink');
  await P.until("S.view === 'map'");
  ok(await P.eval("{ const r = $$('.isle').map(a => a.getBoundingClientRect()); r.every((b, i) => !i || b.top >= r[i - 1].bottom - 1) }"), 'the islands stand under each other');
  await P.click('[data-isle=space]');
  await P.until("S.view === 'world'");
  eq(await P.eval('S.w'), 3, 'an island');
});

test('an island page goes on with the next level', {}, async (P, U) => {
  const go1 = () => P.eval("[$('.wbub .btn').innerText.trim(), $('.wbub .btn use').getAttribute('href')]");
  await open(P, U, '#/worlds/1');
  eq(await go1(), ['Start: 1. Sign Spotter', '#i-play'], 'a new player');
  await open(P, U, '#/worlds/1', { solved: { 1: 3 }, unlocked: ['1', 'a1'] });
  eq(await go1(), ['Continue: 2. Ticket Price', '#i-play'], 'one level solved');
  await P.click('.wbub .btn');
  await P.until(READY);
  eq(await P.eval('cur.id'), 2, 'it opens');
  await P.eval("S.solved[LV(2).k] = 3; showWorld(1)");
  eq(await go1(), ['Open Gate 3', '#i-key'], 'the same button on an island that is still shut: the gate of the next level');
  await P.click('.wbub .btn');
  await P.until("!$('#modal').hidden");
  has(await P.eval("$('#mcard').innerText"), /Gate 3 is locked/, 'that gate');
  await P.key('Escape', 27);
  await P.eval('for (const L of inSec(0)) { S.solved[L.k] = 3; unlock(L.id); } showWorld(4)');
  eq(await go1(), ['Start: 131. Ticket Roll', '#i-play'], 'a section is finished: on to the other one');
  await P.eval('for (const L of LEVELS) { S.solved[L.k] = 3; unlock(L.id); } showWorld(8)');
  eq(await P.eval("[!!$('.wbub .btn'), $('.wbub').innerText.length > 5]"), [false, true], 'everything is solved: nothing to go on with');
});
// The next puzzle is written into the hidden level page ahead (rehearse in ui4.js). Nothing of it may stay, or get into a real one.
test('the next puzzle is drawn ahead, out of sight', {}, async (P, U) => {
  // It counts what is drawn from the start: on a busy computer the page may be at it before this script gets to ask.
  await P.send('Page.addScriptToEvaluateOnNewDocument', { source: `window.__n = 0; addEventListener('DOMContentLoaded', () => {
    const box = document.querySelector('#prob');
    if (box) new MutationObserver(l => { window.__n += l.reduce((a, m) => a + m.addedNodes.length, 0); }).observe(box, { childList: true });
  });` });
  for (const [hash, x, want] of [['#/', false, 8], ['#/problems', true, 10]]) {
    await open(P, U, hash);
    await P.until(`rehearsed[${x}] && __n >= ${want}`, 45000); // each part waits up to 2.5 s for a quiet moment, and a busy computer has few
    await sleep(500);
    eq(await P.eval("[$('#prob').children.length, $('#levelView').hidden]"), [0, true], 'nothing is left of it: ' + hash);
  }
  // a level opens in the middle of it
  await open(P, U, '#/');
  await P.until('__n >= 2', 45000);
  await P.eval('openLevel(1)');
  await P.until(READY);
  const text = await P.eval("$('#prob').innerHTML"), n = await P.eval('__n');
  await sleep(900);
  eq(await P.eval("[$('#prob').innerHTML === " + J(text) + ", __n]"), [true, n], 'the level that opened stays as it is');
  has(await P.eval("$('#prob').innerText"), /Sign Spotter[\s\S]*Your task[\s\S]*Examples[\s\S]*Stuck\?/, 'all of it is there');
});
test('level page: the way back, the hint button, the count of the result', {}, async (P, U) => {
  await open(P, U, '#/levels/3', { solved: { 1: 3, a1: 3 }, unlocked: ['1', 'a1', 'a2'] });
  const id = await P.eval('cur.id');
  eq(await P.eval("[$('#allLink').getAttribute('href'), $('#allLink').title, $('#prob a.chip').innerText.trim()]"), ['#/worlds/sprout-meadow', 'All levels of Sprout Meadow', 'Sprout Meadow'], 'back to the island, twice');
  // the hint button shows the first hint, and later only goes to the hints
  const hints = () => P.eval("[$$('#hints .hint').length, S.hint[cur.k] || 0]");
  eq(await hints(), [0, 0], 'no hint yet');
  await P.click('#prob [data-act=hints]');
  await P.until("{ const r = $('#stuck').getBoundingClientRect(), b = $('#pbody').getBoundingClientRect(); r.top >= b.top - 2 && r.bottom < b.bottom }", 4000);
  eq(await hints(), [1, 1], 'the first hint');
  await P.eval("$('#pbody').scrollTop = 0");
  await P.click('#prob [data-act=hints]');
  await P.until("$('#pbody').scrollTop > 20", 4000);
  eq(await hints(), [1, 1], 'still one: the others are a click away, below');
  await P.click('#prob [data-act=hint]');
  eq(await hints(), [2, 2], 'the second one');
  // the result: how many tests are right, next to the title
  const count = () => P.eval("$('#judgeCount').innerText");
  eq(await count(), '', 'nothing before the first try');
  await code(P, 'print(1)\n');
  let r = await submit(P);
  eq(await count(), `${r.ok} / ${r.n} tests right`, 'after a wrong try');
  await P.click('#langBtn');
  await sleep(150);
  eq(await count(), `Đúng ${r.ok}/${r.n} test`, 'in Vietnamese');
  await P.click('#langBtn');
  await sleep(150);
  await code(P, await P.eval('unpack(SOLS[cur.k])'));
  r = await submit(P);
  eq([r.view, r.title, await count()], ['pass', `All ${r.n} tests passed!`, ''], 'after the right one the title says it');
  await P.eval('closeModal(true)');
  await P.click('#allLink');
  await P.until("S.view === 'world' && S.w === 0");
  // a problem: back to the list, with the same filters and the same place
  await open(P, U, '#/problems?q=matrix');
  await P.eval("$$('.xrow')[25].scrollIntoView({ block: 'center' }); 1");
  await sleep(120);
  const y = await P.eval('scrollY'), row = await P.eval("$$('.xrow')[25].dataset.x");
  await P.click(`.xrow[data-x="${row}"]`);
  await P.until(READY);
  eq(await P.eval("[$('#allLink').getAttribute('href'), $('#allLink').title]"), ['#/problems?q=matrix', 'All problems'], 'its link');
  await P.click('#allLink');
  await P.until(LIST);
  await sleep(200);
  eq(await P.eval('[location.hash, XF.q]'), ['#/problems?q=matrix', 'matrix'], 'the list as it was');
  ok(Math.abs(await P.eval('scrollY') - y) < 60, 'and where it was');
  return `level ${id}`;
});
test('phone: buttons at the bottom go to the puzzle, the code and the tests', { w: 390, h: 800, mob: true, motion: false }, async (P, U) => {
  await open(P, U, '#/levels/1');
  const on = () => P.eval("$$('#jump button').filter(b => b.classList.contains('on')).map(b => b.innerText.trim())"), seen = sel => P.eval(`{ const r = $('${sel}').getBoundingClientRect(), top = $('#top').getBoundingClientRect().bottom, end = $('#jump').getBoundingClientRect().top; r.top >= top - 1 && r.top < (top + end) / 2 }`);
  eq(await on(), ['Puzzle'], 'the page opens at the puzzle');
  for (const [name, sel] of [['Code', '.ed-card'], ['Test', '#dock'], ['Puzzle', '#lpane']]) {
    await P.click(`#jump [data-jump="${sel}"]`);
    await P.until(`$('#jump .on').innerText.trim() === '${name}'`, 3000);
    ok(await seen(sel), name + ' is on the screen');
    eq([await on(), await P.eval("$$('#jump [aria-current]').length")], [[name], 1], name + ' is marked');
  }
  // Run and Submit bring their results into view, clear of the buttons; also when the editor scrolls to a line with an error
  const whole = "{ const r = $('#dock').getBoundingClientRect(), top = $('#top').getBoundingClientRect().bottom, end = $('#jump').getBoundingClientRect().top; r.top >= top - 1 && (r.bottom <= end + 1 || r.top <= top + 12) }";
  for (const src of ['print(1)\n', 'n = int(input())\nprint(m)\n', 'print(1\n']) for (const [what, f] of [['Run', run], ['Submit', submit]]) {
    await code(P, src);
    await P.click('#jump [data-jump=".ed-card"]');
    await f(P);
    await P.until(whole, 3000).catch(() => { throw new Error(what + ' of ' + J(src) + ': its result is not on the screen'); });
    await sleep(120);
    ok(await P.eval(whole), what + ' of ' + J(src) + ': it stays there');
  }
  await code(P, 'n = int(input())\nprint(n)\n');
  await P.click('#dbgBtn');
  await P.until("document.body.classList.contains('dbg')", 9000);
  eq(await P.eval("$('#jump').checkVisibility()"), false, 'the debugger has its own buttons there');
  await P.eval('dbgEnd()');
  eq(await P.eval("$('#jump').checkVisibility()"), true, 'they come back');
  await go(P, '#/problems/012', '012');
  eq(await P.eval("$$('#jump button').map(b => b.innerText.trim())"), ['Description', 'Code', 'Test'], 'their names at a problem');
  await P.size(1360, 820);
  eq(await P.eval("$('#jump').checkVisibility()"), false, 'a big window needs none');
});

// ---------- sizes: nothing sticks out, nothing covers anything ----------
const FITS = `{ const W = document.documentElement.clientWidth, out = [];
  if (document.documentElement.scrollWidth > W) out.push('page ' + document.documentElement.scrollWidth);
  for (const [s, kids] of [['.top', '.brand .bot, .brand b, .hnav a, .pill svg, .pill b, .mbtn, .menu svg.o'], ['.menu', '.ib'], ['.hnav', 'span'], ['.jump', 'button, span'], ['.wbub', ':scope > *'], ['.tomap', ':scope > *'], ['.chips', ':scope > *'], ['.jhead', ':scope > *'], ['#isles', '.plate, .yah, .rname span, .rname small'], ['.ed-bar', ':scope > *'], ...['.hways', '.hw', '.hend', '.go2', '.rname', '.stone', '.wside', '.nbox', '.wprog p', '.wgo', '.hbar', '.ttl', '.xgroup h2', '.tabs', '#ltabs', '#dtabs'].map(s => [s, ':scope > *']), ['.xbar', ':scope > *'], ['.xfound', ':scope > *'], ['.xlv', ':scope > *'], ['.sechead', ':scope > *'], ['.xcat summary', ':scope > *'], ['#dots', ':scope > *'], ['.ref h3', ':scope > *'], ['.ref', ':scope > *']]) for (const box of $$(s)) {
    const b = box.getBoundingClientRect(), name = e => e.id || e.className || e.tagName;
    if (!b.width) continue;
    const list = [...box.querySelectorAll(kids)].map(e => [e, e.getBoundingClientRect()]).filter(([e, r]) => r.width > 1);
    for (const [e, r] of list) if (r.right > b.right + 1.5 || r.left < b.left - 1.5) out.push(s + ' overflows: ' + name(e));
    for (const [e, r] of list) for (const [f, q] of list) if (e !== f && !e.contains(f) && !f.contains(e) && r.left < q.left && r.right > q.left + 1.5 && r.top < q.bottom - 2 && r.bottom > q.top + 2) out.push(s + ': ' + name(e) + ' covers ' + name(f));
    for (const [e, r] of list) if (e.matches('button, a, .file') && e.scrollWidth > e.clientWidth + 2 && getComputedStyle(e).overflow === 'visible') out.push(s + ': text sticks out of ' + name(e));
  }
  [...new Set(out)].slice(0, 6) }`;
// Texts that run into each other, or that a box cuts off, in what is on the screen. (A box that scrolls cuts nothing off.)
const CLASH = `{ const list = [], out = new Set(), { max, min } = Math, name = e => e.id ? '#' + e.id : e.tagName.toLowerCase() + (typeof e.className === 'string' && e.className ? '.' + e.className.trim().split(/\\s+/).join('.') : '');
  const say = (e, s) => name(e.parentElement) + ' > ' + name(e) + ' "' + s.trim().slice(0, 28) + '"', w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let n; (n = w.nextNode());) {
    const e = n.parentElement;
    if (!n.data.trim() || e.closest('script, style, svg, option, textarea, [hidden], .vh, .skip, .cm-content') || !e.checkVisibility({ opacityProperty: true, visibilityProperty: true, contentVisibilityAuto: true })) continue;
    const boxes = []; // from the inside out: [place, hides what sticks out sideways, or below, the element, scrolls sideways, or down]
    for (let p = e; p && p !== document.body; p = p.parentElement) {
      const c = getComputedStyle(p), [x, y] = [c.overflowX, c.overflowY], hides = /hidden|clip/, scrolls = /auto|scroll/;
      if (x !== 'visible' || y !== 'visible') boxes.push([p.getBoundingClientRect(), hides.test(x) && !boxes.some(b => b[4]), hides.test(y) && !boxes.some(b => b[5]), p, scrolls.test(x), scrolls.test(y)]);
      if (c.position === 'fixed') break;
    }
    const g = document.createRange(); g.selectNodeContents(n);
    for (const r of g.getClientRects()) {
      let q = [max(r.left, 0), max(r.top, 0), min(r.right, innerWidth), min(r.bottom, innerHeight)], cut = '';
      for (const [b, hx, hy, p] of boxes) {
        if (hx && min(b.bottom, q[3]) - max(b.top, q[1]) > 3 && (r.right > b.right + 2 || r.left < b.left - 2) && r.left < b.right && r.right > b.left) cut = 'cut off by ' + name(p);
        q = [max(q[0], b.left), max(q[1], b.top), min(q[2], b.right), min(q[3], b.bottom)];
        if (hy && !cut && q[3] - q[1] > 3 && r.bottom > b.bottom + 3) cut = 'cut off below by ' + name(p);
      }
      if (q[2] - q[0] < 2 || q[3] - q[1] < 3) continue; // not on the screen
      if (cut) out.add(cut + ': ' + say(e, n.data));
      list.push([q, n, e]);
    }
  }
  // the hint in an empty field, and the chosen entry of a menu (which has an arrow behind it)
  const pen = document.createElement('canvas').getContext('2d');
  for (const e of document.querySelectorAll('input[placeholder], select')) {
    if (!e.checkVisibility() || !e.clientWidth || e.tagName !== 'SELECT' && e.value) continue;
    let s = e.placeholder, cut;
    if (e.tagName === 'SELECT') { const c = getComputedStyle(e); s = (e.selectedOptions[0] || {}).text || ''; pen.font = c.font; cut = pen.measureText(s).width > e.clientWidth - parseFloat(c.paddingLeft) - parseFloat(c.paddingRight) - (c.appearance === 'none' ? 0 : 18); }
    else { e.value = s; cut = e.scrollWidth > e.clientWidth; e.value = ''; }
    if (cut) out.add('cut off: "' + s + '" in ' + name(e));
  }
  const solid = e => { const c = getComputedStyle(e); return !/rgba\\(.*, 0(\\.\\d+)?\\)|transparent/.test(c.backgroundColor) || c.backdropFilter !== 'none'; };
  for (let i = 0; i < list.length; i++) for (let j = i + 1; j < list.length; j++) {
    const [a, m, e] = list[i], [b, n, f] = list[j], x = [max(a[0], b[0]), min(a[2], b[2])], y = [max(a[1], b[1]), min(a[3], b[3])];
    if (m === n || x[1] - x[0] < 1.5 || y[1] - y[0] < min(a[3] - a[1], b[3] - b[1]) * .4) continue;
    const at = document.elementsFromPoint((x[0] + x[1]) / 2, (y[0] + y[1]) / 2), k = [e, f].map(z => at.findIndex(t => t === z || t.contains(z) || z.contains(t)));
    if (!at.slice(max(min(...k), 0), max(...k)).some(solid)) out.add('overlap: ' + say(e, m.data) + ' and ' + say(f, n.data)); // else one is behind something: a header, a dialog
  }
  [...out].slice(0, 6) }`;
// The same all the way down the page, or the pane that scrolls: at most this many screens.
async function clash(P, what, most = 8) {
  for (let i = 0; ; i++) {
    eq(await P.eval(CLASH), [], what + (i ? `, screen ${i + 1}` : ''));
    if (i === most || !await P.eval("{ const p = $('#pbody'), e = !$('#levelView').hidden && p.scrollHeight > p.clientHeight + 4 && getComputedStyle(p).overflowY !== 'visible' ? p : document.scrollingElement, t = e.scrollTop; e.scrollTop = t + e.clientHeight * .85; e.scrollTop > t + 4 }")) break;
    await P.eval('await new Promise(f => requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(f, 20)))); 1'); // an editor that comes into view places its line numbers first
  }
  await P.eval("$('#pbody').scrollTop = 0; document.scrollingElement.scrollTop = 0; 1");
}
for (const [w, lang, size] of [[320, 'en', 15], [320, 'en', 20], [360, 'vi', 15], [390, 'en', 15], [390, 'vi', 20], [320, 'vi', 20], [768, 'vi', 15], [890, 'vi', 15], [1024, 'vi', 15], [1024, 'en', 15], [1024, 'en', 20], [1360, 'en', 20]]) test(`sizes: ${w} px wide, ${lang}, font ${size}`, { w, h: 800, mob: w < 700, motion: false }, async (P, U) => {
  await open(P, U, '#/problems', { lang, size, solved: { x021: 1, x139: 1, x455: 1 }, theme: w === 768 ? 'light' : 'dark' });
  const fits = async (what, most) => { eq(await P.eval(FITS), [], what); await clash(P, what, most); };
  await fits('the list');
  for (const id of ['021', '139', '455', '074', 'F13']) {
    await go(P, '#/problems/' + id, id);
    await P.eval("$$('.xcat').forEach(d => d.open = true)");
    await fits(id);
    if (S_HAS_SOLS.includes(id)) { await P.eval("showPane('sols')"); await fits(id + ', solutions'); }
    await P.eval("showPane('refs')");
    await P.until("$$('#refs .ref').length > 3");
    await fits(id + ', references');
    if (w >= 1000) ok(await P.eval('document.scrollingElement.scrollHeight <= innerHeight'), id + ': the references scroll in their pane, not the page');
  }
  await go(P, '#/problems/074', '074'); // a long formula
  await P.eval('await new Promise(f => requestAnimationFrame(() => requestAnimationFrame(f))); 1'); // it is fitted right before it is drawn
  if (w >= 360 && size === 15) ok(await P.eval("$$('.xmath math').every(m => m.scrollWidth <= m.clientWidth + 1)"), 'the formula fits its card');
  if (w < 700) { // the page scrolls under the header: what scrolls into view must not be behind it
    await P.eval("$('.ed-card').scrollIntoView(); 1");
    ok(await P.eval("{ const b = $('#submitBtn'), r = b.getBoundingClientRect(), e = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2); b === e || b.contains(e) }"), 'nothing covers Submit');
  }
  await submit(P);
  await fits('a verdict');
  await go(P, '#/problems/021', '021');
  await code(P, await good(P));
  await run(P);
  await fits('a run', 0);
  await submit(P);
  await P.until("!!$('#verdict .xtable')", 20000);
  await code(P, 'print(1)\n');
  await submit(P);
  await P.eval("showPane('subs')");
  await fits('submissions');
  await go(P, '#/levels/1', '1');
  await fits('a level');
  await P.eval("showPane('refs')");
  await fits('a level, references');
  await code(P, 'try:\n    n = int(input())\nexcept ValueError:\n    n = 1\nprint("POSITIVE" if n > 0 else "NEGATIVE" if n < 0 else "ZERO")');
  await submit(P);
  await fits('a level, wrong input');
  // Bit says something else each time: none of it runs into the count of right tests
  eq(await P.eval(`{ const box = e => { const r = document.createRange(); r.selectNodeContents(e); return r.getBoundingClientRect(); };
    t('soClose').map((s, i) => { setJudgeTitle(() => t('soClose')[i]); const a = box($('#judgeTitle')), b = box($('#judgeCount'));
      return !b.width || a.right > b.left - 4 && a.bottom > b.top + 1 && b.bottom > a.top + 1 || Math.max(a.right, b.right) > innerWidth ? s : ''; }).filter(Boolean) }`), [], 'the count beside every sentence');
  await P.eval("$$('#dots .dot')[cur.tests.findIndex(tc => tc.c === 'big')].click()");
  await fits('a level, giant numbers');
  await P.click('#dbgBtn');
  await P.until("document.body.classList.contains('dbg')", 9000);
  for (let i = 0; i < 3; i++) { await P.key('ArrowRight', 39); await sleep(40); }
  await fits('the debugger');
  await P.eval('dbgEnd()');
  await P.eval("S.unlocked.push('f18', 'i26')"); // a level about rows, and one with 1000 numbers on a line
  await go(P, '#/levels/148', '148');
  await fits('a level about rows');
  await code(P, 'h = int(input())\nw = int(input())\nprint("#" * h * w)');
  await submit(P);
  await fits('a level about rows, wrong answer');
  await go(P, '#/levels/234', '234');
  await fits('the last level');
  await P.eval("$$('#dots .dot')[cur.tests.findIndex(tc => tc.i.length > 2000)].click()");
  await fits('the last level, a long line');
  for (const id of ['#bookBtn', '#helpBtn', '#setBtn']) { await P.eval(`$('${id}').click()`); await P.until("!$('#modal').hidden"); await fits(id, 0); await P.eval("$$('#mcard details').forEach(d => d.open = true)"); await fits(id + ', unfolded', 0); await P.eval('closeModal(true)'); }
  await P.eval('showMap()');
  await fits('the map');
  await P.eval('S.unlocked.push(...LEVELS.slice(0, 60).map(L => L.k)); for (const L of LEVELS.slice(0, 29)) S.solved[L.k] = 3; greet = true; showMap()'); // three islands are open
  await fits('the map with the card', 3);
  await P.eval('endGreet()');
  await fits('the map with three islands');
  await P.eval('for (const L of inSec(1).slice(0, 30)) { S.solved[L.k] = 3; unlock(L.id + 1); } S.sec = 1; showMap(true)');
  await fits('the map with the loops');
  for (const i of [0, 1, 4, 5, 8]) { await P.eval(`showWorld(${i})`); await fits('island ' + (i + 1)); }
  if (w < 700) { await P.click('#menuBtn'); await fits('the menu', 0); }
});
const S_HAS_SOLS = ['021', '139', '455'];

// ---------- the text is easy to read ----------
// Every text on the screen that is less than 4.5 times as light (or dark) as what is behind it (3 times for large text; the
// numbers are the accessibility guidelines' own), or smaller than 12 px. What is switched off may be weaker.
const WEAK = `{ const col = c => { const n = c.match(/-?[\\d.]+(?:e-?\\d+)?%?/g).map(Number), k = /^color\\(/.test(c) ? 255 : 1; return [n[0] * k, n[1] * k, n[2] * k, n[3] ?? 1]; };
  const over = (a, b) => [0, 1, 2].map(i => a[i] * a[3] + b[i] * (1 - a[3])).concat(1);
  const lum = c => { const f = c.slice(0, 3).map(v => (v /= 255) <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4); return .2126 * f[0] + .7152 * f[1] + .0722 * f[2]; };
  const behind = e => { const list = []; for (; e; e = e.parentElement) { const c = col(getComputedStyle(e).backgroundColor); if (c[3]) list.push(c); if (c[3] === 1) break; } return list.reverse().reduce((b, c) => over(c, b), [255, 255, 255, 1]); };
  const out = new Map(), look = (e, colour, text) => {
    const st = getComputedStyle(e), r = e.getBoundingClientRect();
    if (r.width < 2 || r.height < 2 || st.visibility !== 'visible' || e.closest(':disabled, [aria-disabled=true], .vh, .cm-dbgSkip, .skip, [inert]')) return;
    let c = col(colour); for (let p = e; p; p = p.parentElement) c[3] *= +getComputedStyle(p).opacity;
    const b = behind(e), x = lum(over(c, b)), y = lum(b), k = (Math.max(x, y) + .05) / (Math.min(x, y) + .05), size = parseFloat(st.fontSize), big = size >= 24 || size >= 18.66 && +st.fontWeight >= 600;
    const name = (e.id ? '#' + e.id : e.tagName.toLowerCase() + (typeof e.className === 'string' && e.className ? '.' + e.className.trim().split(/\\s+/).join('.') : '')), what = (k < (big ? 3 : 4.5) ? 'contrast ' + k.toFixed(2) : size < 11.9 ? size + ' px' : '');
    if (what && !out.has(name)) out.set(name, what + ' ' + name + ' "' + text.trim().slice(0, 30) + '"');
  };
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let n; (n = w.nextNode());) { const e = n.parentElement; if (n.data.trim() && !e.closest('script, style, svg, [hidden], option')) look(e, getComputedStyle(e).color, n.data); }
  for (const e of document.querySelectorAll('textarea, input')) if (!e.closest('[hidden]')) look(e, e.value ? getComputedStyle(e).color : getComputedStyle(e, '::placeholder').color, e.value || e.placeholder);
  [...out.values()] }`;
for (const theme of ['dark', 'light']) test(`text: easy to read, ${theme}`, { motion: false }, async (P, U) => {
  const bad = [], weak = async what => { for (const x of await P.eval(WEAK)) bad.push(what + ': ' + x); };
  await open(P, U, '#/problems', { theme, solved: { x021: 1, x139: 1, 1: 3, a1: 1 }, unlocked: ['1', 'a1', 'a2'] });
  await weak('list');
  await go(P, '#/problems/139', '139');
  await P.eval("$$('.xcat').forEach(d => d.open = true)");
  await weak('problem');
  await code(P, await good(P));
  await run(P); await weak('run');
  await submit(P); await P.until("!!$('#verdict .xtable')", 20000); await weak('accepted');
  await code(P, 'print(1)\n'); await submit(P); await weak('wrong answer');
  await code(P, 'print(1/0)\n'); await submit(P); await weak('stopped with an error');
  await code(P, 'print(1\n'); await submit(P); await weak('cannot be read');
  await P.eval("showPane('refs')"); await P.until("$$('#refs .ref').length > 3"); await weak('references');
  await P.eval("showPane('sols')"); await weak('solutions');
  await P.eval("showPane('subs')"); await weak('submissions');
  await go(P, '#/problems/391', '391'); await P.eval("showPane('sols')"); await weak('locked solutions');
  await go(P, '#/levels/1', '1'); await weak('level');
  await P.eval("showPane('refs')"); await weak('references of a level');
  await code(P, 'try:\n    n = int(input())\nexcept ValueError:\n    n = 1\nprint("POSITIVE" if n > 0 else "NEGATIVE" if n < 0 else "ZERO")'); await submit(P); await weak('a level, wrong input');
  await P.eval("showPane('sols')"); await P.until("$$('#sols .appr').length > 0", 9000); await weak('solutions of a level');
  await P.click('#dbgBtn'); await P.until("document.body.classList.contains('dbg')", 9000); await P.key('F8', 119); await sleep(150); await weak('debugger'); await P.eval('dbgEnd()');
  await P.eval('showMap()'); await weak('map');
  await P.eval('greet = true; renderMap()'); await weak('the card on the map');
  await P.eval('showWorld(0)'); await weak('island');
  await P.eval('showWorld(3)'); await weak('an island nobody has reached');
  await go(P, '#/levels/131', '131'); await code(P, 'print(1)\n'); await submit(P); await weak('a level about loops'); await P.eval('showMap(true)'); await weak('the second section');
  for (const id of ['#bookBtn', '#helpBtn', '#setBtn']) { await P.click(id); await P.until("!$('#modal').hidden"); await P.eval("$$('#mcard details').forEach(d => d.open = true)"); await weak(id); await P.eval('closeModal(true)'); }
  ok(!bad.length, bad.length + ' texts are hard to read: ' + bad.join(' | '));
});

// ---------- run them ----------
(async () => {
  const t0 = Date.now(), web = await serve(), b = await launch(), long = x => /right answers|addresses|all pages|accepted|second/.test(x.name) ? 0 : 1;
  const todo = TESTS.filter(x => !only.length || only.some(s => x.name.includes(s))).sort((x, y) => long(x) - long(y)), n = todo.length; // the long ones first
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
        console.log(`FAIL  ${x.name} ${took()}\n      ${String(e.message).slice(0, +process.env.LONG || 900)}` + (P ? P.errors.slice(0, 3).map(s => '\n      ' + s.slice(0, 300)).join('') : ''));
      }
      if (P) await P.close();
    }
  };
  await Promise.all(Array.from({ length: Math.max(1, Math.min(5, os.cpus().length >> 1)) }, worker));
  await b.close();
  web.close();
  console.log(`${n - failed} of ${n} checks of the site passed in ${((Date.now() - t0) / 1000).toFixed(0)} s`);
  process.exit(failed || !n ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
