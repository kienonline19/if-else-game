// ===================== Practice problems: the list, and what is special about a problem's page =====================
// The list works like the problem lists of coding sites: topics with their counts, search and filters (kept in the address,
// so a filtered list can be shared), and rows grouped by unit or by topic. A problem opens on the same page as a level
// (ui2.js to ui4.js). This file holds what is different there: the text with its formula and edge cases, how answers are
// compared, and the solutions with their complexity and running time.
// Every problem is a row of EX_ROWS (see ex_pack.js). Its unit's part (js/ex-05.js, say) adds the rest when it opens.
// Progress is kept with the levels', under the key 'x' + the problem's number: 'x077', 'xS01'.
const XS = EX_ROWS.map(([id, t, u, d, tp], at) => ({ k: 'x' + id, x: true, id, t, u, d, tp: tp.split(' '), at }));
const XK = Object.create(null), XSLUG = Object.create(null); // by key, and by the name in the address
for (const X of XS) {
  const s = slugOf(X);
  X.slug = XSLUG[s] ? `${s}-${X.id.toLowerCase()}` : s; // a few names appear twice
  XK[X.k] = XSLUG[X.slug] = X;
}
const XTOPICS = Object.keys(EX_TOPICS).map(k => ({ k, slug: slugOf({ t: EX_TOPICS[k][0] }), n: XS.filter(X => X.tp.includes(k)).length }))
  .filter(T => T.n).sort((a, b) => b.n - a.n);
const xLang = pair => pair[LANG === 'vi' ? 1 : 0], xTopic = k => xLang(EX_TOPICS[k]), xUnit = u => xLang(EX_UNITS[u - 1]);
const xIcon = wIcon;
const xState = X => S.solved[X.k] ? 'solved' : S.tries[X.k] || (S.subs[X.k] || []).length ? 'tried' : 'todo';
const xPart = X => `ex-${String(X.u).padStart(2, '0')}`;
const exFind = key => XSLUG[key.toLowerCase()] || XK['x' + key.toUpperCase()] || null;

// ---------- the list: its filters ----------
const XLEVEL = ['easy', 'medium', 'hard'], XF0 = { topic: '', level: '', status: '', unit: '', sort: '', q: '' };
let XF = { ...XF0 }, xShown = XS, xAllTopics = false;
// The filters as part of an address, and back. An address may be typed by hand: what makes no sense is left out.
function xQuery(f) {
  const p = new URLSearchParams();
  for (const k of Object.keys(XF0)) if (f[k]) p.set(k, k === 'topic' ? XTOPICS.find(T => T.k === f.topic).slug : f[k]);
  const s = p.toString();
  return s ? '?' + s : '';
}
function xRead(query) {
  const p = new URLSearchParams(query || ''), v = k => (p.get(k) || '').trim().toLowerCase(), T = XTOPICS.find(x => x.slug === v('topic'));
  const oneOf = (k, list) => list.includes(v(k)) ? v(k) : '';
  return { topic: T ? T.k : '', level: oneOf('level', XLEVEL), status: oneOf('status', ['todo', 'tried', 'solved']), unit: EX_UNITS[v('unit') - 1] ? String(+v('unit')) : '',
    sort: oneOf('sort', ['topic', 'easy', 'hard', 'name']), q: (p.get('q') || '').slice(0, 60) };
}
const xPlain = s => s.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
// Every word must be in the name or a topic of the problem, or begin its number: 77 finds 077, 778 and 779, and 077 only 077.
function xFits(X, words) {
  if (!X.hay) X.hay = xPlain([/^\d/.test(X.id) ? '' : X.id, X.t, ...X.tp.flatMap(k => EX_TOPICS[k])].join(' '));
  const st = xState(X);
  return (!XF.topic || X.tp.includes(XF.topic)) && (!XF.level || XLEVEL[X.d] === XF.level) && (!XF.unit || X.u === +XF.unit) &&
    (!XF.status || (XF.status === 'todo' ? st !== 'solved' : st === XF.status)) &&
    words.every(w => /^\d+$/.test(w) && (X.id.startsWith(w) || String(+X.id).startsWith(w)) || X.hay.includes(w));
}
// The problems that fit, in groups: { title, all: every problem of the group, list: those that fit }.
function xGroups() {
  const words = xPlain(XF.q).split(/\s+/).filter(Boolean), list = XS.filter(X => xFits(X, words));
  if (XF.sort === 'topic') return XTOPICS.map(T => ({ title: xTopic(T.k), all: XS.filter(X => X.tp[0] === T.k), list: list.filter(X => X.tp[0] === T.k) })).filter(g => g.list.length);
  if (!XF.sort) return EX_UNITS.map((_, i) => ({ title: `${i + 1}. ${xUnit(i + 1)}`, all: XS.filter(X => X.u === i + 1), list: list.filter(X => X.u === i + 1) })).filter(g => g.list.length);
  const by = { easy: (a, b) => a.d - b.d, hard: (a, b) => b.d - a.d, name: (a, b) => a.t.localeCompare(b.t) }[XF.sort];
  return list.length ? [{ title: '', list: list.sort((a, b) => by(a, b) || a.at - b.at) }] : [];
}

// ---------- the list: drawing it ----------
const xRow = X => {
  const st = xState(X);
  return `<a class="xrow ${st}" href="#/problems/${X.slug}" data-x="${X.k}"><span class="xst">${st === 'solved' ? xIcon('i-check') : ''}` +
    `${st === 'todo' ? '' : `<span class="vh">${t(st === 'solved' ? 'xStSolved' : 'xStTried')}</span>`}</span>` +
    `<span class="xt"><span class="xn">${X.id}.</span> ${esc(X.t)}</span><span class="xtp">${esc(X.tp.map(xTopic).join(', '))}</span><span class="xd d${X.d}">${t('xLevels')[X.d]}</span></a>`;
};
const xBar = (n, all) => `<span class="wbar"><i style="width:${all ? (n / all) * 100 : 0}%"></i></span>`;
const xDone = list => list.filter(X => S.solved[X.k]).length;
// The problem to go on with: the one the player opened last (S.xc), or the next one that is not solved yet. null: all are.
function xNext() {
  const at = XK[S.xc] ? XK[S.xc].at : 0, open = X => !S.solved[X.k];
  return XS.slice(at).find(open) || XS.find(open) || null;
}
// The page's frame: it is drawn when the list opens and when the language changes. xDraw fills in the rest.
function xFrame() {
  const opts = (k, items) => `<select class="sel" data-xs="${k}" aria-label="${esc(t({ level: 'xLevel', status: 'xStatus', unit: 'xUnit', sort: 'xSort' }[k]))}">` +
    items.map(([v, label]) => `<option value="${v}">${esc(label)}</option>`).join('') + `</select>`;
  $('#listView').innerHTML = `<div class="xwrap"><div class="xhead"><div class="hbar"><svg class="o"><use href="#o-code"/></svg><h1>${t('problems')}</h1><span id="xNext"></span></div>` +
    `<p id="xIntro">${t('xIntro', XS.length, EX_UNITS.length)}</p></div>` +
    `<aside class="xside"><section class="xcard" id="xProg"></section><nav class="xcard xunits" id="xUnits" aria-label="${esc(t('xUnits'))}"></nav></aside>` +
    `<div class="xmain"><nav class="xtopics" id="xTopics" aria-label="${esc(t('xTopicsAria'))}"></nav>` +
    `<div class="xbar" role="search"><label class="xfind">${xIcon('i-search')}<input id="xq" type="search" autocomplete="off" spellcheck="false" placeholder="${esc(t('xSearch'))}" aria-label="${esc(t('xSearch'))}"></label>` +
    `<button class="btn" data-xact="filters" id="xFilters" aria-expanded="false" aria-label="${t('xFilters')}">${xIcon('i-filter')}<span>${t('xFilters')}</span><b class="cnt" hidden></b></button>` +
    opts('level', [['', t('xLevel')], ...XLEVEL.map((v, i) => [v, t('xLevels')[i]])]) + opts('status', [['', t('xStatus')], ...Object.entries(t('xStates'))]) +
    opts('unit', [['', t('xAnyUnit')], ...EX_UNITS.map((_, i) => [i + 1, `${i + 1}. ${xUnit(i + 1)}`])]) + opts('sort', Object.entries(t('xSorts'))) +
    `</div><div class="xfound"><span id="xFound" role="status"></span><button class="btn sm ghost" data-xact="clear" id="xClear">${xIcon('i-close')}${t('xClear')}</button>` +
    `<button class="btn sm" data-xact="pick">${xIcon('i-shuffle')}${t('xPick')}</button></div><div id="xRows"></div></div></div>`;
  $('#xq').value = XF.q;
}
// Draw a box of the page only when what it shows (key) is not there already.
function xFill(sel, key, html) {
  const box = $(sel);
  if (box.dataset.key !== key) { box.dataset.key = key; box.innerHTML = html(); }
}
// This runs for every letter typed in the search box, so what stays as it was is left alone.
function xDraw() {
  const few = 12, done = xDone(XS), next = xNext();
  xFill('#xNext', `${next && next.k} ${done}`, () => !next ? '' : `<a class="btn go" href="#/problems/${next.slug}" data-x="${next.k}">${xIcon('i-play')}<span>${esc(t(done || S.xc ? 'xGoOn' : 'xStart', next.id, next.t))}</span></a>`);
  $('#xIntro').hidden = done > 0;
  // topics: the most common ones, and the chosen one; the rest behind a button
  $('#xTopics').classList.toggle('all', xAllTopics);
  xFill('#xTopics', `${xAllTopics} ${XTOPICS.findIndex(T => T.k === XF.topic) < few ? '' : XF.topic}`, () => `<a class="tchip" data-xf="topic:">${t('xAllTopics')} <b>${XS.length}</b></a>` +
    XTOPICS.filter((T, i) => xAllTopics || i < few || T.k === XF.topic).map(T => `<a class="tchip" data-xf="topic:${T.k}">${esc(xTopic(T.k))} <b>${T.n}</b></a>`).join('') +
    `<button class="tchip more" data-xact="topics" aria-expanded="${xAllTopics}">${xAllTopics ? t('xFewerTopics') : t('xMoreTopics', XTOPICS.length - few)}</button>`);
  for (const s of $$('#listView [data-xs]')) { s.value = XF[s.dataset.xs]; s.classList.toggle('on', !!XF[s.dataset.xs]); }
  if ($('#xq').value !== XF.q) $('#xq').value = XF.q;
  const used = ['level', 'status', 'unit', 'sort'].filter(k => XF[k]).length, cnt = $('#xFilters .cnt');
  cnt.hidden = !used; cnt.textContent = used;
  xDrawRows();
  $('#xFound').textContent = t('xFound', xShown.length, XS.length);
  $('#xClear').hidden = !Object.keys(XF0).some(k => k !== 'sort' && XF[k]);
  // progress, by difficulty and by unit
  const round = 2 * Math.PI * 52, of = (all, n = xDone(all)) => ({ all: all.length, n }), lv = XLEVEL.map((v, d) => of(XS.filter(X => X.d === d))), un = EX_UNITS.map((_, i) => of(XS.filter(X => X.u === i + 1)));
  xFill('#xProg', lv.map(x => x.n).join(), () => `<h2>${t('xProgress')}</h2><div class="xprog"><div class="xring"><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="52"/>` +
    `${done ? `<circle class="on" cx="60" cy="60" r="52" stroke-dasharray="${(done / XS.length) * round} ${round}"/>` : ''}</svg><p><b>${done}</b><span>/ ${XS.length}</span><small>${t('xSolvedWord')}</small></p></div>` +
    `<div class="xlv">${XLEVEL.map((v, d) => `<a class="d${d}" data-xf="level:${v}"><span>${t('xLevels')[d]}</span><b>${lv[d].n}<i> / ${lv[d].all}</i></b>${xBar(lv[d].n, lv[d].all)}</a>`).join('')}</div></div>`);
  xFill('#xUnits', un.map(x => x.n).join(), () => `<h2>${t('xUnits')}</h2>` + un.map(({ all, n }, i) =>
    `<a class="xu${n === all ? ' all' : ''}" data-xf="unit:${i + 1}"><span>${i + 1}. ${esc(xUnit(i + 1))}</span><b>${n}<i> / ${all}</i></b></a>`).join(''));
  for (const a of $$('#listView [data-xf]')) {
    const [k, v] = a.dataset.xf.split(':'), on = XF[k] === v;
    a.classList.toggle('on', on);
    if (on && v) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
  }
  if ($('#listView [data-xf]:not([href])')) xLinks(); // some were drawn anew
}
// The rows. Each is made once, and again when the language or the state of its problem changes (X.now: what X.el shows).
// They are in blocks of 30, and a block far from the screen is not laid out: with 752 rows that is ten times the work.
let xKey = '';
function xDrawRows() {
  const groups = xGroups(), list = groups.flatMap(g => g.list), old = list.filter(X => X.now !== LANG + xState(X)), key = groups.map(g => g.title && g.title + xDone(g.all)).join('|');
  if (old.length) {
    const box = document.createElement('div');
    box.innerHTML = old.map(xRow).join('');
    [...box.children].forEach((el, i) => { old[i].el = el; old[i].now = LANG + xState(old[i]); });
  } else if (key === xKey && list.length === xShown.length && list.every((X, i) => X === xShown[i]) && $('#xRows').firstChild) return;
  xKey = key; xShown = list;
  $('#xRows').replaceChildren(...groups.map(g => {
    const box = document.createElement('section');
    box.className = 'xgroup';
    if (g.title) box.innerHTML = `<h2>${esc(g.title)}<span class="count">${t('solvedOf', xDone(g.all), g.all.length)}</span></h2>`;
    for (let i = 0; i < g.list.length; i += 30) {
      const rows = g.list.slice(i, i + 30), block = document.createElement('div');
      block.className = 'xrows';
      block.style.setProperty('--n', rows.length);
      block.append(...rows.map(X => X.el));
      box.append(block);
    }
    return box;
  }));
  if (!list.length) $('#xRows').innerHTML = `<div class="empty">${botSVG()}<p>${t('xNone')}</p></div>`;
}
// The address follows the filters, and so do the links that change them. While the player types they wait for a pause (later).
let xWait = 0;
function xSet(f, later) { Object.assign(XF, f); xDraw(); clearTimeout(xWait); xWait = later ? setTimeout(xAddress, 300) : 0; if (!later) xAddress(); }
function xAddress() {
  xWait = 0;
  setURL('replace');
  xLinks();
}
function xLinks() {
  for (const a of $$('#listView [data-xf]')) { const [k, v] = a.dataset.xf.split(':'); a.href = '#/problems' + xQuery({ ...XF, [k]: XF[k] === v ? '' : v }); }
  $('#listLink').href = '#/problems' + xQuery(XF); // back to the same list from anywhere
}
document.addEventListener('click', () => { if (xWait) { clearTimeout(xWait); xAddress(); } }, true); // before the page may change
// Open the list with the filters of an address. keep: on the way back from a problem, return to the same place.
function exShowList(nav, query, keep) {
  XF = xRead(query);
  if (!$('#listView .xwrap') || $('#listView').dataset.lang !== LANG) { xFrame(); $('#listView').dataset.lang = LANG; }
  xDraw();
  setURL(nav);
  xLinks();
  window.scrollTo(0, keep ? listScroll : 0);
  const from = keep && cur && cur.x && $(`#xRows [data-x="${cur.k}"]`);
  if (from) from.focus({ preventScroll: true });
  rehearse().catch(() => {});
}
// The language changed: draw the list again. (It stays where it is, as nothing is laid out before all of it is there.)
function exRelabel() {
  xFrame(); $('#listView').dataset.lang = LANG;
  xDraw();
}
function xPick() {
  const open = xShown.filter(X => !S.solved[X.k]), list = open.length ? open : xShown;
  if (!list.length) return;
  if (!open.length) toast(t('xAllSolved'));
  openEx(list[pickIdx(list)]);
}
{
  const v = $('#listView'), plainClick = e => !(e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || e.button);
  v.addEventListener('click', e => {
    const f = e.target.closest('[data-xf]'), a = e.target.closest('[data-xact]');
    if (f && plainClick(e)) { // a filter: the same one again takes it away
      e.preventDefault(); Sound.click();
      const [k, val] = f.dataset.xf.split(':');
      xSet({ [k]: XF[k] === val ? '' : val });
      const again = $(`#listView [data-xf="${f.dataset.xf}"]`); // it may have been drawn anew
      if (again) again.focus({ preventScroll: true });
    } else if (a) {
      Sound.click();
      if (a.dataset.xact === 'pick') xPick();
      else if (a.dataset.xact === 'topics') { xAllTopics = !xAllTopics; xDraw(); $('#xTopics .more').focus({ preventScroll: true }); }
      else if (a.dataset.xact === 'filters') a.setAttribute('aria-expanded', $('.xbar').classList.toggle('open')); // on a phone
      else { xSet({ ...XF0, sort: XF.sort }); $('#xq').focus({ preventScroll: true }); }
    } else if (e.target.closest('.xrow') && plainClick(e)) Sound.click(); // the link itself opens the problem
  });
  v.addEventListener('change', e => { const s = e.target.closest('[data-xs]'); if (s) { Sound.click(); xSet({ [s.dataset.xs]: s.value }); } });
  v.addEventListener('input', e => { if (e.target.id === 'xq') xSet({ q: e.target.value }, true); });
  // Fetch a problem's unit as soon as the pointer or the focus is on a link to it.
  const soon = e => { const r = e.target.closest && e.target.closest('[data-x]'); if (r && !XK[r.dataset.x].tests) prefetch(xPart(XK[r.dataset.x])); };
  v.addEventListener('pointerover', soon);
  v.addEventListener('focusin', soon);
}

// ---------- opening a problem ----------
// The starter code reads the input, however it is laid out. The comment under it follows the language.
function openEx(X, shell, nav = 'push', tab = 'desc') {
  if (!X.tests) {
    if (shell) showView('level', true);
    waitFor(need(xPart(X)), () => { exUnpack(X); openEx(X, false, nav, tab); });
    return;
  }
  openPage(X, nav, tab);
}
// The texts and tests of a problem, once its unit is there.
function exUnpack(X) {
  if (X.tests) return;
  exOpen(X, EX_BODY[X.u][X.id]);
  X.code = `${X.rd}\n${TX.en.xStarter}\n`;
  X.vi = { code: `${X.rd}\n${TX.vi.xStarter}\n` };
}
// The arrows go along the list as it was last shown, or along all problems when this one is not in it.
const xRoute = X => xShown.includes(X) ? xShown : XS;
const exNear = (X, dir) => { const l = xRoute(X); return l[l.indexOf(X) + dir] || null; };

// ---------- a problem's text ----------
const SUPS = Object.fromEntries([...'⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻ⁿᵏᵐʸ'].map((c, i) => [c, '0123456789+−nkmy'[i]])), SUBS = Object.fromEntries([...'₀₁₂₃ᵢⱼₖₙ'].map((c, i) => [c, '0123ijkn'[i]]));
// Plain text to HTML: `code`, and small letters like the 5 of 10⁵, which many fonts draw too small to read, as real ones.
const xText = s => s.split(/`([^`]*)`/).map((p, i) => i % 2 ? `<code>${esc(p)}</code>` : esc(p)
  .replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻ⁿᵏᵐʸ]+/g, m => `<sup>${[...m].map(c => SUPS[c]).join('')}</sup>`)
  .replace(/[₀₁₂₃ᵢⱼₖₙ]+/g, m => `<sub>${[...m].map(c => SUBS[c]).join('')}</sub>`)).join('');
// The limits, one on each line: "1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴." are two. Commas inside brackets do not count, and a
// part goes with the ones after it until it is a whole condition ("1 ≤ m" goes on with "n ≤ 100").
function xLimitList(s) {
  const out = [];
  for (const p of s.split(/(?<=\.)\s+(?=[A-Z0-9−(]|a and )/)) {
    const line = p.replace(/\.$/, ''), parts = line.split(/, (?![^([{]*[)\]}])/);
    if (!/[≤<]/.test(line)) { out.push(line); continue; }
    let part = '';
    for (const q of parts) {
      part += (part ? ', ' : '') + q;
      if (/^(also|where|or) /.test(part)) out.push(out.pop() + ', ' + part);
      else if ((part.match(/[≤<]/g) || []).length > 1 || /[≠∈]/.test(part)) out.push(part.replace(/^with /, ''));
      else continue;
      part = '';
    }
    if (part) out.push(part);
  }
  return out;
}
const xLimits = s => xLimitList(s).map(p => `<li${/[a-z]{4}/i.test(p) ? '' : ' class="xl"'}>${xText(p)}</li>`).join('');
function xNoteOf(tc) {
  if (LANG !== 'vi') return tc.n;
  const p = !EX_NOTES[tc.n] && EX_NOTES2.find(([re]) => re.test(tc.n));
  return p ? tc.n.replace(p[0], p[1]) : EX_NOTES[tc.n] || tc.n;
}
const xTol = X => X.real >= 1e-5 ? '0.00001' : X.real >= 1e-6 ? '0.000001' : '10<sup>−9</sup>';
const xRulesOf = X => X.check ? [t('xRuleCheck')] : [X.txt ? t('xRuleText') : t('xRuleWords'), ...(X.real ? [t('xRuleReal', xTol(X))] : [])];
// A long text is cut short. at: show the part around that word, and mark it.
const X_CLIP = 600;
function xClip(s, at = -1, cls = '') {
  const more = n => `<i class="xmore">${t('xMoreChars', n)}</i>`;
  if (s.length <= X_CLIP + 100) return markWord(s, at, cls);
  let from = 0;
  if (at >= 0) { const re = /\S+/g; let m = null; for (let i = 0; i <= at && (m = re.exec(s)); i++) from = m.index; }
  if (from < X_CLIP / 2) return markWord(s.slice(0, X_CLIP).replace(/\S+$/, w => /\s/.test(s[X_CLIP] || ' ') ? w : ''), at, cls) + ' ' + more(s.length - X_CLIP);
  const a = s.slice(0, from - 200).search(/\s\S*$/) + 1, part = s.slice(a, from + 400), before = s.slice(a, from).split(/\s+/).filter(Boolean).length;
  return more(a) + '\n' + markWord(part, before, cls) + (a + part.length < s.length ? ' ' + more(s.length - a - part.length) : '');
}
const xWant = (tc, at = -1) => tc.e ? `<b class="xerr">${t('expErr')}</b>` : tc.o == null ? `<i>${t('xLongOut')}</i>` : tc.o ? xClip(tc.o, at, 'ok') : `<i>${t('nothing')}</i>`;
const xIn = tc => tc.i.trim() ? xClip(tc.i.replace(/\n$/, '')) : `<i>${t('nothing')}</i>`;
// The kinds of edge cases, with the mark of each. The last four are wrong inputs.
// (Signs that are not in every font are drawn: the browser takes long to find one that has them, just when a page opens.)
const XMARK = { neg: '−', zero: '0', max: '▲', min: '▼', one: '1', other: '!', layout: xIcon('i-enter'), odd: '+7', long: 'n', bad: 'abc', out: '±1', miss: '?', over: '∞' };
const X_WRONG = ['bad', 'out', 'miss', 'over'], X_TRY = 5000; // a longer input than this has no Try it button
// How many bits a whole number in the answer goes beyond: 64, 32 or 0.
const xBits = tc => { const n = Math.max(0, ...(tc.o || '').split(/\s+/).map(w => /^-?\d{10,}$/.test(w) ? Math.abs(+w) : 0)); return n >= 2 ** 63 ? 64 : n >= 2 ** 31 ? 32 : 0; };
const xLongText = X => t('xLongIs')[exUnit(X)](exSize(X, X.big.plain ? X.big.i : X.big.n));
function exRender(X) {
  const box = $('#prob'), open = box.dataset.k === X.k ? $$('.xcat[open]', box).map(d => d.dataset.c) : []; // drawn again: keep what was open
  box.dataset.k = X.k;
  box.innerHTML = exHTML(X, open);
  requestAnimationFrame(xFit); // before the page is drawn, but after everything is in it
}
function exHTML(X, open = []) {
  const ex = X.tests.filter(tc => tc.s), edge = X.tests.filter(tc => tc.c), st = xState(X);
  const pair = tc => tc.e ? `<div class="exio"><pre>${xIn(tc)}</pre></div>` : `<div class="exio"><div><span>${t('input')}</span><pre>${xIn(tc)}</pre></div><div><span>${t('output')}</span><pre>${xWant(tc)}</pre></div></div>`;
  const group = c => {
    const list = edge.filter(tc => tc.c === c), [name, text] = t('xCats')[c];
    return !list.length ? '' : `<details class="xcat ${c}" data-c="${c}"${open.includes(c) ? ' open' : ''}><summary><i class="xm">${XMARK[c]}</i><span><b>${name}</b><small>${text}</small></span><b class="cnt">${list.length}</b>${xIcon('i-back', ' chev')}</summary>` +
      list.map(tc => {
        const bits = xBits(tc), title = `<b>${c === 'long' ? esc(xLongText(X)) : xText(xNoteOf(tc))}</b>${bits ? `<span class="xbits">${t('xBits', bits)}</span>` : ''}`;
        return `<div class="xcase"><p class="xcn"><span>${title}</span>${c === 'long' || tc.i.length > X_TRY ? '' : `<button class="btn sm" data-act="xtry" data-i="${X.tests.indexOf(tc)}">${xIcon('i-play')}${t('xTry')}</button>`}</p>` +
          (c === 'long' ? `<p class="note">${t('xLongOut')}</p>` : pair(tc)) + `</div>`;
      }).join('') + `</details>`;
  };
  return `<div class="ttl"><span class="tile">${X.id}</span><h1><span class="vh">${X.id}. </span>${esc(X.t)}</h1></div>` +
    `<div class="chips"><a class="lvl d${X.d}" href="#/problems${xQuery({ ...XF0, level: XLEVEL[X.d] })}">${t('xLevels')[X.d]}</a>${X.tp.map(k => `<a class="chip" href="#/problems${xQuery({ ...XF0, topic: k })}">${esc(xTopic(k))}</a>`).join('')}` +
    `<a class="chip" href="#/problems${xQuery({ ...XF0, unit: String(X.u) })}" title="${esc(xUnit(X.u))}">${t('xUnit')} ${X.u}</a>` +
    (st === 'todo' ? '' : `<button class="chip" data-act="retry">${xIcon('i-reset')}${t('retry')}</button>`) +
    (st === 'solved' ? `<span class="xok">${xIcon('i-check')}${t('xSolved')}</span>` : '') + `</div>` +
    (t('xEnglish') ? `<p class="note xeng">${t('xEnglish')}</p>` : '') +
    X.text.split('\n').map(p => `<p class="xtext">${xText(p)}</p>`).join('') +
    (X.math ? `<div class="xmath">${X.math}${X.small ? `<div class="xsmall"><span>${t('xSmall')}</span>${X.small}</div>` : ''}</div>` : '') +
    `<dl class="io"><dt>${t('input')}</dt><dd>${xText(X.inp)}</dd><dt>${t('output')}</dt><dd>${xText(X.out)}</dd><dt>${t('limits')}</dt><dd><ul class="xlim">${xLimits(X.lim)}</ul></dd>` +
    `<dt>${t('xWrong')}</dt><dd>${t('xWrongRule')} ${t(X.own ? 'xWrongOwn' : 'xWrongGiven')}</dd></dl>` +
    `<h3>${t('examples')}</h3><div class="exs">${ex.map((tc, k) => `<div class="exc"><p class="xcn"><b>${t('xExample', k + 1)}</b> ${xText(xNoteOf(tc))}</p>${pair(tc)}</div>`).join('')}</div>` +
    `<h3>${t('xRules')}</h3><ul class="xrules">${xRulesOf(X).map(r => `<li>${r}</li>`).join('')}</ul>` +
    `<h3>${t('xEdges')}</h3><p class="note">${t('xEdgesText')}</p><div class="xcats">${Object.keys(XMARK).filter(c => !X_WRONG.includes(c)).map(group).join('')}</div>` +
    `<h3>${t('xWrong')}</h3><p class="note">${t('xWrongText')}</p><div class="xcats">${X_WRONG.map(group).join('')}</div><p class="note">${t('xCount', X.tests.length, ex.length, X.tests.filter(tc => !tc.s && !tc.c).length)}</p>`;
}
// A formula that is wider than its card is drawn smaller, down to 60 %. An even wider one scrolls.
function xFit() {
  const box = $('#prob .xmath');
  if (!box) return;
  for (const m of $$('math', box)) {
    m.style.fontSize = '';
    const own = parseFloat(getComputedStyle(m).fontSize);
    for (let i = 0, k = 1; i < 3 && k > .6 && m.scrollWidth > m.clientWidth + 1; i++) { // spaces do not shrink exactly as the font does
      k = Math.max(.6, k * m.clientWidth / m.scrollWidth * .99);
      m.style.fontSize = own * k + 'px';
    }
  }
  if (typeof ResizeObserver === 'undefined') return;
  if (!xEye) xEye = new ResizeObserver(() => { const b = $('#prob .xmath'), size = xCard(b); if (b && size && size !== b.dataset.size) xFit(); });
  box.dataset.size = xCard(box);
  xEye.disconnect(); xEye.observe(box);
}
let xEye = null; // watches the size of the formula's card
const xCard = b => b && b.clientWidth ? `${b.clientWidth} ${getComputedStyle(document.documentElement).fontSize}` : '';
// Put an edge case among the test cases of the Try it tab.
function exTryCase(k) {
  const s = cur.tests[k].i.replace(/\n$/, ''), has = cases.indexOf(s);
  if (busy()) return;
  dbgEnd();
  if (has < 0 && cases.length >= MAX_CASES) { toast(t('xFull', MAX_CASES)); return; }
  if (has < 0) { cases.push(s); runs.length = cases.length; }
  csel = has < 0 ? cases.length - 1 : has;
  showDock('run');
  drawCases();
  if (has < 0) toast(t('xAdded', csel + 1));
  Sound.pop();
  seeDock();
}

// ---------- right answers ----------
const exSols = X => X.sols || (X.sols = JSON.parse(unpack(X.pack)));
const exRef = (X, input, ms) => { const s = exSols(X); return pyRun(s.list[s.ref].c, exStdin(input), ms); }; // the solution that works out right answers
const xTrim = s => s.replace(/\n+$/, '');
// What a program should do with an input the player typed: { o } print this, { err } stop with an error, because the input is
// wrong (the solutions check it), or { bad }: the solution takes too long, so there is no answer to compare with.
async function exAnswer(X, input) {
  const r = await exRef(X, input, 3000);
  return !r ? null : r.status === 'ok' ? { o: xTrim(r.stdout) } : r.status === 're' ? { err: true } : { bad: true };
}
// A test, with its long input made and its right answer worked out.
async function exTest(X, tc) {
  exReady(X, tc);
  if (tc.o === null) { const r = await exRef(X, tc.i); if (r && r.status === 'ok') tc.o = xTrim(r.stdout); }
  return tc;
}

// ---------- the judge ----------
// What exactly is different between the output and the right one: like diagnose (ui3.js), with the problem's own rules.
function exDiagnose(X, tc, out) {
  const got = exWords(out), want = exWords(tc.o), at = exBadWord(out, tc.o, X.real);
  if (!got.length) return { at: -1, msg: t('xNothing') };
  if (X.check) return { at: -1, msg: t('xDCheck')[X.check] };
  if (X.txt) {
    const a = exLines(out).split('\n'), b = exLines(tc.o).split('\n'), k = b.findIndex((s, i) => a[i] == null || (X.real ? exBadWord(a[i], s, X.real) >= 0 : a[i] !== s));
    return at < 0 ? { at, msg: t('xDSpace', (k < 0 ? b.length : k) + 1) } : { at, msg: t('xDLine', (k < 0 ? b.length : k) + 1, b.length > k + 1) };
  }
  if (X.real && got.length === want.length && !isNaN(got[at]) && !isNaN(want[at])) return { at, msg: t('xDReal', esc(got[at]), want.length > 1 ? at + 1 : 0, esc(want[at]), xTol(X)) };
  // words that are close enough count as right
  return diagnose(got.map((w, i) => want[i] != null && exClose(w, want[i], X.real) ? want[i] : w).join(' '), tc.o);
}
// Everything about one test after a submission: { cls, head, body, tips }, all HTML.
function exVerdict(X, tc, res, name) {
  const r = res.r, bad = r.status !== 'ok' ? explain(r) : null, box = (lab, html) => `<div>${lab}<pre>${html}</pre></div>`, error = bad ? `<span class="xerr">${esc(bad.title)} ${esc(bad.msg)}</span>` : '';
  const d = !res.ok && r.status === 'ok' && !tc.e ? exDiagnose(X, tc, r.stdout) : null, mine = xTrim(r.stdout || '');
  const body = `<div class="diff">${box(t('input'), xIn(tc))}${box(t('diffRight'), xWant(tc, d ? d.at : -1))}` +
    box(t('diffMine'), (mine ? xClip(mine, d ? d.at : -1) : error ? '' : `<i>${t('nothing')}</i>`) + (mine && error ? '\n' : '') + error) + `</div>`;
  const diag = html => `<div class="diag">${xIcon('i-close')}<span>${html}</span></div>`, why = tc.c && t('xWhy')[tc.c];
  if (res.ok) return { cls: 'good', head: t('tPassed', name), body: body + (tc.e ? `<div class="why">${t('errRight', esc(r.error.type), esc(r.error.msg))}</div>` : ''), tips: [] };
  if (tc.e) return { cls: 'bad', head: t('tWrong', name), body: body + diag(whyWrong(X, tc, r)) + // the player's own program stays in the editor
    (X.own ? '' : `<details class="xstart"><summary>${t('xStarterHas')}</summary>${codeBox(X.rd, 'start', 0)}</details>`), tips: [] };
  return { cls: 'bad', head: d ? t('tWrong', name) : r.status === 'tle' ? t('tSlow', name) : r.status === 'ole' ? t('tMuch', name) : t('tCrash', name),
    body: body + (d ? diag(d.msg) : '') + (why ? `<div class="why">${why}</div>` : ''), tips: bad ? [bad.tip] : [] };
}

// ---------- accepted: how long the program took, and how its steps grow with the input ----------
const xMs = ms => ms == null ? '–' : ms >= 1000 ? `${(ms / 1000).toFixed(ms >= 10000 ? 0 : 1)} s` : ms >= 100 ? `${Math.round(ms)} ms` : ms >= 1 ? `${ms.toFixed(1)} ms` : `${+ms.toPrecision(1)} ms`;
const xSteps = n => n == null ? '–' : n.toLocaleString(LANG);
const xInputs = X => { const s = exSols(X); return !X.big ? [] : X.big.plain ? s.inp : s.n.map(n => exLong(X, n)); };
const xSizeOf = (X, k) => { const s = exSols(X); return exSize(X, s.inp ? s.inp[k] : s.n[k]); };
// The time of a run: the fastest of up to n, because other programs can only make a run slower.
async function xTime(src, input, n = 3) {
  let best = null;
  for (let i = 0, sum = 0; i < n && sum < 200; i++) { const r = await pyRun(src, exStdin(input)); if (!r || r.status !== 'ok') return r; sum += r.ms; if (!best || r.ms < best.ms) best = r; }
  return best;
}
let xRun = null; // about the latest accepted submission: { k: its problem, ms: all tests, rows: [{ steps, ms }] for each size }
async function exGrowth(X, src, ms) {
  const run = xRun = { k: X.k, ms, rows: null };
  renderAccepted(X);
  if (!X.big) return;
  const rows = [];
  for (const input of xInputs(X)) { await sleep(20); if (xRun !== run) return; rows.push(await xTime(src, input, 2)); }
  if (xRun !== run || cur !== X || rows.includes(null)) return;
  run.rows = rows;
  if (judgeView === 'pass' && shownK < 0) renderAccepted(X);
}
function exAccepted(X) {
  const n = X.tests.length, next = exNear(X, 1), run = xRun && xRun.k === X.k ? xRun : null;
  let html = `<p class="xacc">${t('xAccepted', n)}${run ? ` ${t('xRunAll', n, xMs(Math.max(1, run.ms)))}` : ''}</p>`;
  if (run && run.rows) {
    const s = exSols(X), best = s.list[s.ref].steps, num = k => s.inp ? Number(String(s.inp[k]).split(' ').pop()) : s.n[k], a = run.rows.length - 2, b = a + 1;
    html += `<div class="xtable"><table><thead><tr><th>${t('xSizes')[exUnit(X)]}</th><th>${t('xSteps')}</th><th>${t('xTime')}</th><th>${t('xFastest')}: ${t('xSteps').toLowerCase()}</th></tr></thead><tbody>` +
      run.rows.map((r, k) => `<tr><td>${xSizeOf(X, k)}</td><td>${xSteps(r.steps)}</td><td>${xMs(r.ms)}</td><td>${xSteps(best[k])}</td></tr>`).join('') + `</tbody></table></div>`;
    const f = v => v < 10 ? +v.toFixed(1) : Math.round(v).toLocaleString(LANG);
    if (a >= 0 && num(a) > 0 && num(b) > num(a)) html += `<p class="note">${t('xGrow', exNum(num(a)), exNum(num(b)), f(run.rows[b].steps / run.rows[a].steps), f(num(b) / num(a)))}</p>`;
  }
  return html + `<div class="row"><button class="btn sm" data-jact="sols">${xIcon('i-spark')}${t('xSeeSols')}</button>${next ? `<button class="btn sm go" data-jact="next">${xIcon('i-play')}${t('xNext')}</button>` : ''}</div>`;
}

// ---------- the solutions ----------
const xHere = {}; // what "Measure on this device" found: key -> the milliseconds of each solution at each size
function exRenderSols(X) {
  const box = $('#sols'), head = (note, btn = '') => `<div class="sechead"><h2>${t('solsTitleX')}</h2>${btn}${note ? `<p class="note">${note}</p>` : ''}</div>`;
  if (!S.solved[X.k]) {
    box.innerHTML = head() + `<div class="lockcard">${lockSVG()}<div><p><b>${t('xSolsLocked')}</b></p><p class="note">${t('xSolsLockedText')}</p></div></div>`;
    return;
  }
  const sols = exSols(X), here = xHere[X.k], O = (label, v) => `<span class="xo"><small>${label}</small><code>${xText(v)}</code></span>`;
  const rows = s => s.steps.map((n, k) => `<tr><td>${X.big ? xSizeOf(X, k) : t('xLargest')}</td><td>${n == null ? t('xNotMeasured') : xSteps(n)}</td><td>${xMs(s.py[k])}</td>${here ? `<td>${xMs(here[sols.list.indexOf(s)][k])}</td>` : ''}</tr>`).join('');
  box.innerHTML = head(t('xSolsNote', sols.list.length), `<button class="btn sm" data-act="xmeasure">${xIcon('i-clock')}<span>${t('xMeasure')}</span></button>`) +
    sols.list.map((s, i) => { const slow = s.steps[s.steps.length - 1] == null;
      return `<section class="appr"><h3><span class="num">${i + 1}</span><span>${xText(s.t)}</span></h3><p class="xos">${O(t('xTimeIs'), s.time)}${O(t('xSpaceIs'), s.space)}</p><p>${xText(s.why)}</p>` +
        `<p class="passline ${slow ? 'slow' : 'ok'}">${xIcon(slow ? 'i-clock' : 'i-check')}<span>${slow ? t('xSolSlow') : t('solPass', X.tests.length)}</span></p>` +
        `<div class="xtable"><table><caption>${t('xMeasured')}</caption><thead><tr><th>${X.big ? t('xSizes')[exUnit(X)] : t('xInput')}</th><th>${t('xSteps')}</th><th>Python 3.14</th>${here ? `<th>${t('xHere')}</th>` : ''}</tr></thead><tbody>${rows(s)}</tbody></table></div>` +
        codeBox(s.c, 'sol', i) + `<button class="btn sm" data-act="trysol" data-i="${i}">${xIcon('i-play')}${t('trySol')}</button></section>`; }).join('') + `<p class="note">${t('xNote')}</p>`;
}
async function exMeasure(btn) {
  const X = cur, sols = exSols(X), turn = pyTurn;
  btn.disabled = true;
  btn.querySelector('span').textContent = t('xMeasuring');
  try { await havePy(); } catch (e) { toast(t('loadFail')); btn.disabled = false; btn.querySelector('span').textContent = t('xMeasure'); return; }
  const inputs = X.big ? xInputs(X) : [(await exTest(X, X.tests[sols.test])).i], out = [];
  for (const s of sols.list) {
    const row = [];
    for (let k = 0; k < inputs.length; k++) { const r = s.steps[k] == null ? null : await xTime(s.c, inputs[k], 5); if (turn !== pyTurn) return; row.push(r && r.status === 'ok' ? r.ms : null); }
    out.push(row);
  }
  xHere[X.k] = out;
  if (cur === X && pane === 'sols') { exRenderSols(X); const b = $('#sols [data-act="xmeasure"]'); if (b) b.focus({ preventScroll: true }); }
}
