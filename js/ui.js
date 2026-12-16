
// ===================== Helpers & saved state =====================
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const NL = LEVELS.length;
const STORE = 'ifelse-quest-v2', OLD_STORE = 'ifelse-quest-v1';
let S = null;

// Progress is keyed by level key ('1'..'30' for the original levels, 'a1'..'e20' for the newer ones),
// so adding levels to the map never mixes up anybody's stars, code or passwords.
function freshState() {
  return { v: 2, unlocked: ['1'], solved: {}, tries: {}, code: {}, hint: {}, sound: true, seenHelp: false, view: 'map', cur: '1', lang: pickLang(), speed: 1 };
}
// Version 1 had only the 30 original levels and used their numbers 1..30, which are exactly their keys now.
function fromV1(s) {
  const n = { v: 2, migrated: true, view: 'map', cur: String(s.cur || 1), sound: s.sound, seenHelp: s.seenHelp };
  n.unlocked = (Array.isArray(s.unlocked) ? s.unlocked : []).map(String);
  for (const f of ['solved', 'tries', 'code', 'hint']) n[f] = s[f] && typeof s[f] === 'object' ? s[f] : {};
  return n;
}
function loadState(hot) {
  let s = hot && typeof hot === 'object' && Array.isArray(hot.unlocked) ? hot : null;
  if (!s) { try { s = JSON.parse(localStorage.getItem(STORE) || 'null'); } catch (e) { s = null; } }
  if (!s) { try { s = JSON.parse(localStorage.getItem(OLD_STORE) || 'null'); } catch (e) { s = null; } }
  const f = freshState();
  if (!s || typeof s !== 'object') return f;
  if (s.v !== 2) s = fromV1(s);
  for (const k of Object.keys(f)) if (s[k] !== undefined && s[k] !== null && typeof s[k] === typeof f[k]) f[k] = s[k];
  f.unlocked = (Array.isArray(f.unlocked) ? f.unlocked : []).map(String).filter(k => KEY[k]);
  if (!f.unlocked.includes('1')) f.unlocked.unshift('1');
  for (const fld of ['solved', 'tries', 'code', 'hint']) for (const k of Object.keys(f[fld])) if (!KEY[k]) delete f[fld][k];
  // Old saves: open each new level that comes right after a level the player already solved.
  if (s.migrated) LEVELS.forEach((L, i) => { if (i && f.solved[LEVELS[i - 1].k] && !f.unlocked.includes(L.k)) f.unlocked.push(L.k); });
  if (!KEY[f.cur]) f.cur = '1';
  if (!LANGS[f.lang]) f.lang = 'en';
  if (![0.5, 1, 2].includes(f.speed)) f.speed = 1;
  return f;
}
let saveTimer = 0;
function save(now) {
  clearTimeout(saveTimer);
  const write = () => { try { localStorage.setItem(STORE, JSON.stringify(S)); } catch (e) { /* storage may be blocked */ } };
  if (now) write(); else saveTimer = setTimeout(write, 300);
}
addEventListener('pagehide', () => { if (S) save(true); });

// ===================== Passwords (Bandit style: solve a level, win the key to the next one) =====================
const WORDS = ('APPLE BANANA CACTUS DRAGON EAGLE FALCON GALAXY HIPPO IGLOO JUNGLE KOALA LEMON MANGO NEBULA OCEAN PANDA ' +
  'QUARTZ ROCKET SUNNY TIGER UNICORN VOLCANO WALRUS YETI ZEBRA COMET PIXEL ROBOT TURTLE OTTER MAPLE CANDY COOKIE PLANET ' +
  'CASTLE PIRATE WIZARD LLAMA PEPPER MUFFIN BREEZE CLOVER DOLPHIN EMBER FROST GECKO HONEY JELLY KIWI LOTUS MARBLE NOODLE ' +
  'ORBIT PUFFIN RIVER SPARK TOFFEE WAFFLE').split(' ');
function rng(seed) {
  let x = (seed >>> 0) || 1;
  return () => { x ^= x << 13; x >>>= 0; x ^= x >>> 17; x ^= x << 5; x >>>= 0; return x / 4294967296; };
}
// Every level has its own password. The original levels keep the passwords they always had.
const PW = (() => {
  const out = {}, seen = new Set();
  const make = n => {
    const r = rng(2166136261 ^ (n * 7919));
    let p = '';
    while (!p || seen.has(p)) {
      const a = WORDS[(r() * WORDS.length) | 0], b = WORDS[(r() * WORDS.length) | 0];
      if (a !== b) p = `${a}-${b}-${10 + ((r() * 90) | 0)}`;
    }
    seen.add(p);
    return p;
  };
  for (let n = 2; n <= 30; n++) out[n] = make(n);
  const hash = k => [...k].reduce((h, c) => (Math.imul(h, 31) + c.charCodeAt(0)) >>> 0, 17);
  for (const L of LEVELS) if (!out[L.k] && L.id > 1) out[L.k] = make(1000 + (hash(L.k) % 100000));
  out.champ = make(4242);
  return out;
})();
const normPw = s => String(s).toUpperCase().replace(/[^A-Z0-9]+/g, '-').replace(/^-+|-+$/g, '');
function checkPw(raw) {
  const p = normPw(raw);
  if (!p) return { kind: 'empty' };
  for (const L of LEVELS) if (L.id > 1 && PW[L.k] === p) return { kind: 'level', id: L.id };
  if (PW.champ === p) return { kind: 'champ' };
  return { kind: 'bad' };
}

// ===================== Progress helpers (ids are places on the map, 1..NL) =====================
const LV = id => LEVELS[id - 1];
const isOpen = id => !!LV(id) && (id === 1 || S.unlocked.includes(LV(id).k));
const starsOf = id => (LV(id) && S.solved[LV(id).k]) || 0;
const prevSolved = id => id > 1 && !!S.solved[LV(id - 1).k];
const solvedCount = () => LEVELS.filter(L => S.solved[L.k]).length;
const totalStars = () => LEVELS.reduce((a, L) => a + (S.solved[L.k] || 0), 0);
function nextLevel() { for (const L of LEVELS) if (!S.solved[L.k]) return L.id; return 0; }
function unlock(id) { const L = LV(id); if (L && !isOpen(id)) { S.unlocked.push(L.k); save(); } }

// ===================== Bit the robot =====================
function botSVG(cls = '', id = '') {
  return `<svg class="bot ${cls}"${id ? ` id="${id}"` : ''} viewBox="0 0 100 110" aria-hidden="true">
<path d="M50 19V10" stroke="#1f2140" stroke-width="4"/><circle cx="50" cy="8" r="6" fill="#ff5d73" stroke="#1f2140" stroke-width="3"/>
<rect x="30" y="74" width="40" height="30" rx="11" fill="#2bb6e8" stroke="#1f2140" stroke-width="4"/>
<circle cx="50" cy="89" r="5" fill="#ffd23f" stroke="#1f2140" stroke-width="2.5"/>
<rect x="5" y="38" width="9" height="20" rx="4.5" fill="#ff9a4d" stroke="#1f2140" stroke-width="3"/>
<rect x="86" y="38" width="9" height="20" rx="4.5" fill="#ff9a4d" stroke="#1f2140" stroke-width="3"/>
<rect x="12" y="18" width="76" height="58" rx="21" fill="#fffaf0" stroke="#1f2140" stroke-width="4"/>
<rect x="21" y="28" width="58" height="38" rx="13" fill="#1f2140"/>
<g class="eyes"><ellipse cx="38" cy="45" rx="6" ry="7" fill="#7fe8ff"/><ellipse cx="62" cy="45" rx="6" ry="7" fill="#7fe8ff"/></g>
<path class="m1" d="M41 55q9 8 18 0" fill="none" stroke="#7fe8ff" stroke-width="3.5" stroke-linecap="round"/>
<path class="m2" d="M41 60q9-7 18 0" fill="none" stroke="#7fe8ff" stroke-width="3.5" stroke-linecap="round"/>
<ellipse class="m3" cx="50" cy="58" rx="5" ry="5.5" fill="#7fe8ff"/></svg>`;
}
function mood(el, m) { if (!el) return; el.classList.remove('sad', 'wow'); if (m) el.classList.add(m); }

// ===================== Header =====================
function updateHeader() {
  $('#starCount').textContent = `${totalStars()} / ${NL * 3}`;
  const b = $('#soundBtn');
  b.querySelector('use').setAttribute('href', S.sound ? '#i-sound' : '#i-mute');
  b.setAttribute('aria-label', t(S.sound ? 'soundOff' : 'soundOn'));
  b.title = t(S.sound ? 'soundIsOn' : 'soundIsOff');
  const lb = $('#langBtn'), other = LANG === 'en' ? 'vi' : 'en';
  lb.setAttribute('aria-label', t('langAria', LANGS[LANG], LANGS[other]));
  lb.title = t('langAria', LANGS[LANG], LANGS[other]);
  $$('#langBtn [data-l]').forEach(el => el.classList.toggle('on', el.dataset.l === LANG));
}

// ===================== Quest map =====================
function sceneSVG(key, w) {
  const r = rng(7777 + w * 131), X = () => (r() * 1600) | 0;
  const use = (id, x, y, wd, ht, extra = '') => `<use href="#${id}" x="${x | 0}" y="${y | 0}" width="${wd}" height="${ht}"${extra}/>`;
  const ink = 'stroke="#1f2140" stroke-width="4" stroke-linejoin="round"';
  let s = '';
  if (key === 'meadow') {
    s += `<path d="M0 104Q200 78 400 98T800 94T1200 100T1600 92V140H0Z" fill="#5cbf45" ${ink}/>`;
    for (let i = 0; i < 9; i++) { const x = 20 + i * 180 + r() * 70; s += r() < 0.55 ? use('s-tree', x, 20 + r() * 12, 60, 90) : use('s-bush', x, 76, 70, 40); }
    for (let i = 0; i < 28; i++) s += `<circle cx="${X()}" cy="${(116 + r() * 18) | 0}" r="4" fill="${r() < 0.5 ? '#fff' : '#ff5d73'}" stroke="#1f2140" stroke-width="1.5"/>`;
  } else if (key === 'desert') {
    s += `<path d="M1120 104L1215 24L1310 104Z" fill="#e9b450" ${ink}/><path d="M1215 24L1250 104H1310Z" fill="#d39a37"/>`;
    s += `<path d="M1280 104L1340 52L1400 104Z" fill="#e9b450" ${ink}/>`;
    s += `<path d="M0 110Q260 74 520 104T1040 100T1600 96V140H0Z" fill="#f2a23c" ${ink}/>`;
    for (let i = 0; i < 7; i++) { const x = 30 + i * 230 + r() * 80; if (x < 1100 || x > 1420) s += use('s-cactus', x, 26 + r() * 10, 60, 90); }
    for (let i = 0; i < 14; i++) s += `<ellipse cx="${X()}" cy="${(120 + r() * 14) | 0}" rx="${(6 + r() * 8) | 0}" ry="4" fill="#c97d2a"/>`;
  } else if (key === 'sea') {
    let wave = 'M0 100';
    for (let x = 50; x <= 1600; x += 50) wave += `Q${x - 25} ${x % 100 ? 90 : 110} ${x} 100`;
    s += `<path d="${wave}V140H0Z" fill="#1f9fd6" ${ink}/>`;
    for (const cx of [170, 640, 1110, 1480]) {
      s += use('s-palm', cx - 46 + r() * 20, 8 + r() * 6, 80, 100);
      s += `<ellipse cx="${cx}" cy="112" rx="${(80 + r() * 30) | 0}" ry="20" fill="#ffe29a" ${ink}/>`;
    }
    for (let i = 0; i < 16; i++) { const x = X(), y = (122 + r() * 12) | 0; s += `<path d="M${x} ${y}q8-6 16 0" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`; }
  } else if (key === 'space') {
    s += `<g transform="translate(1330 46)"><circle r="30" fill="#ff9a4d" ${ink}/><ellipse rx="54" ry="12" fill="none" stroke="#ffd23f" stroke-width="5" transform="rotate(-18)"/></g>`;
    s += `<circle cx="250" cy="40" r="20" fill="#cfd4e4" ${ink}/><circle cx="243" cy="36" r="4" fill="#9aa1c0"/><circle cx="257" cy="46" r="3" fill="#9aa1c0"/>`;
    s += use('i-rocket', 760, 6, 56, 56, ' fill="#ff5d73" transform="rotate(32 788 34)"');
    s += `<path d="M0 112Q300 92 600 108T1200 104T1600 100V140H0Z" fill="#4b3f9e" ${ink}/>`;
    for (let i = 0; i < 12; i++) s += `<ellipse cx="${X()}" cy="${(120 + r() * 12) | 0}" rx="${(10 + r() * 14) | 0}" ry="5" fill="#3a2f85"/>`;
    s += `<path d="M1000 104V66" stroke="#1f2140" stroke-width="4"/><path d="M1000 66h30l-8 8 8 8h-30z" fill="#3ddc84" ${ink}/>`;
  } else {
    s += `<path d="M0 106Q240 80 480 100T960 96T1600 98V140H0Z" fill="#e8874f" ${ink}/>`;
    s += use('s-castle', 640, 2, 230, 140);
    for (let i = 0; i < 8; i++) { const x = 30 + i * 200 + r() * 60; if (x < 590 || x > 900) s += r() < 0.5 ? use('s-tree', x, 22 + r() * 8, 60, 90) : use('s-bush', x, 78, 70, 40); }
  }
  return `<svg class="scene" viewBox="0 0 1600 140" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${s}</svg>`;
}

function stoneHTML(L, here) {
  const id = L.id, stars = S.solved[L.k] || 0, st = stars ? 'done' : isOpen(id) ? 'open' : 'locked';
  const badge = st === 'done' ? 'i-check' : st === 'locked' ? (prevSolved(id) ? 'i-key' : 'i-lock') : '';
  const label = st === 'done' ? t('stStars', stars) : st === 'open' ? t('stOpen') : prevSolved(id) ? t('stHavePw') : t('stLocked');
  return `<button class="stone ${st}${L.boss ? ' boss' : ''}" data-id="${id}" aria-label="${esc(t('stoneAria', id, lt(L, 't'), label))}">` +
    (here ? `<span class="here">${botSVG()}</span>` : '') +
    `<span class="rock">${L.boss ? '<svg class="crown"><use href="#i-crown"/></svg>' : ''}${id}` +
    (badge ? `<span class="badge"><svg class="i"><use href="#${badge}"/></svg></span>` : '') + `</span>` +
    `<span class="lab">${esc(lt(L, 't')).replace(/-/g, '‑')}</span>` +
    `<span class="mini">${[1, 2, 3].map(k => `<svg class="${k <= stars ? 'on' : ''}"><use href="#i-star"/></svg>`).join('')}</span></button>`;
}

function renderMap() {
  const done = solvedCount(), nx = nextLevel();
  const T = $('#bannerTitle'), P = $('#bannerText');
  if (!nx) {
    T.textContent = t('champTitle');
    P.textContent = t('champText', NL, totalStars(), NL * 3);
  } else if (!done) {
    T.textContent = t('helloTitle');
    P.textContent = t('helloText', NL);
  } else {
    T.textContent = t('progTitle', done, NL);
    P.textContent = t('nextUp', nx, lt(LV(nx), 't'), isOpen(nx));
  }
  updateHeader();
  $('#progText').textContent = t('progText', done, NL);
  $('#progBar').style.width = `${(done / NL) * 100}%`;
  $('#continueText').textContent = !nx ? t('contReplay') : !done ? t('contStart') : isOpen(nx) ? t('contGo', nx) : t('contGate', nx);
  const per = WORLDS.map((W, w) => LEVELS.filter(L => L.w === w));
  $('#wjump').innerHTML = WORLDS.map((W, w) =>
    `<button data-w="${w}"><i class="w-${W.key}"></i>${esc(wname(W))}<b>${per[w].filter(L => S.solved[L.k]).length}/${per[w].length}</b></button>`).join('');
  $('#worlds').innerHTML = WORLDS.map((W, w) => {
    const lv = per[w];
    return `<section class="world w-${W.key}" id="world-${w}">${sceneSVG(W.key, w)}<div class="world-in">` +
      `<div class="wlabel"><span class="wnum">${t('worldN', w + 1)}</span><h2>${esc(wname(W))}</h2>` +
      `<span class="count">${t('solvedOf', lv.filter(L => S.solved[L.k]).length, lv.length)}</span><p>${esc(wsub(W))}</p></div>` +
      `<div class="track"><svg class="path" aria-hidden="true"></svg><div class="stones">${lv.map(L => stoneHTML(L, L.id === (nx || NL))).join('')}</div></div>` +
      `</div></section>`;
  }).join('');
  layoutStones(true);
  requestAnimationFrame(drawPaths);
}

// Lay the stones out as a winding snake: left to right, then right to left on the next row, and so on.
const WOBBLE = [4, -8, 6, -6, 8, -4, 2, -8, 6];
function layoutStones(force) {
  for (const st of $$('.stones')) {
    const w = st.clientWidth;
    if (!w) continue;
    const cols = Math.max(4, Math.min(9, Math.floor(w / 112)));
    if (!force && +st.dataset.cols === cols) continue;
    st.dataset.cols = cols;
    st.style.gridTemplateColumns = `repeat(${cols},minmax(0,1fr))`;
    $$('.stone', st).forEach((el, i) => {
      const row = Math.floor(i / cols), j = i % cols, col = row % 2 ? cols - 1 - j : j;
      el.style.gridRow = row + 1;
      el.style.gridColumn = col + 1;
      el.style.setProperty('--y', `${WOBBLE[col % WOBBLE.length]}px`);
    });
  }
}

function drawPaths() {
  for (const tr of $$('.track')) {
    const svg = tr.querySelector('svg.path'), box = tr.getBoundingClientRect();
    if (!box.width) continue;
    const pts = $$('.rock', tr).map(el => { const b = el.getBoundingClientRect(); return [b.left + b.width / 2 - box.left, b.top + b.height / 2 - box.top]; });
    if (pts.length < 2) continue;
    let d = `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
    for (let i = 1; i < pts.length; i++) {
      const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], dx = x1 - x0, dy = y1 - y0;
      let c1, c2;
      if (Math.abs(dy) > Math.abs(dx)) { const side = x0 > box.width / 2 ? 1 : -1; c1 = [x0 + side * 46, y0 + dy * 0.3]; c2 = [x1 + side * 46, y1 - dy * 0.3]; }
      else { c1 = [x0 + dx * 0.5, y0 - 10]; c2 = [x1 - dx * 0.5, y1 + 10]; }
      d += ` C${c1.map(v => v.toFixed(1))} ${c2.map(v => v.toFixed(1))} ${x1.toFixed(1)} ${y1.toFixed(1)}`;
    }
    svg.innerHTML = `<path d="${d}" fill="none" stroke="#1f2140" stroke-width="11" stroke-linecap="round" opacity=".16"/>` +
      `<path d="${d}" fill="none" stroke="#fff" stroke-width="6" stroke-dasharray="1 14" stroke-linecap="round"/>`;
  }
}

// ===================== Modal dialog (in-page, no browser popups) =====================
let modalClose = null, lastFocus = null;
function openModal({ html = '', tpl = null, wide = false, onClose = null, focus = 'input' } = {}) {
  const m = $('#modal'), c = $('#mcard');
  if (!m.hidden) closeModal(true);
  c.className = 'mcard' + (wide ? ' wide' : '');
  c.tabIndex = -1;
  c.onclick = null; c.onkeydown = null;
  c.innerHTML = html;
  if (tpl) { c.append($(tpl).content.cloneNode(true)); applyStatic(c); }
  lastFocus = document.activeElement;
  m.hidden = false; modalClose = onClose;
  setTimeout(() => {
    const f = [focus, '[data-close]'].map(s => c.querySelector(s)).find(el => el && !el.hidden) || c;
    try { f.focus({ preventScroll: true }); } catch (e) { /* ignore */ }
  }, 40);
  return c;
}
function closeModal(silent) {
  const m = $('#modal');
  if (m.hidden) return;
  m.hidden = true; $('#mcard').innerHTML = '';
  const f = modalClose; modalClose = null;
  if (f && !silent) f();
  if (lastFocus && lastFocus.focus && document.contains(lastFocus)) { try { lastFocus.focus({ preventScroll: true }); } catch (e) {} }
}


// ===================== Screens =====================
let cur = null, samples = [], chW = 9;

function showMap(scrollToNext) {
  closeModal(true);
  $('#levelView').hidden = true; $('#mapView').hidden = false; $('#mapBtn').hidden = true;
  S.view = 'map'; save();
  renderMap();
  if (scrollToNext) requestAnimationFrame(() => {
    const h = $('.stone .here');
    if (h) h.closest('.stone').scrollIntoView({ block: 'center', behavior: FX.reduce ? 'auto' : 'smooth' });
  });
  else window.scrollTo(0, 0);
}

function openLevel(id) {
  const L = LV(id);
  if (!L) return;
  if (!isOpen(id)) { gate(id); return; }
  closeModal(true);
  cur = L; S.view = 'level'; S.cur = L.k; save();
  $('#mapView').hidden = true; $('#levelView').hidden = false; $('#mapBtn').hidden = false;
  samples = L.tests.filter(t => t.s);
  renderProblem(L);
  measureFont();
  const mine = S.code[L.k];
  setCode(mine != null && !isStarter(L, mine) ? mine : lt(L, 'code'), true);
  renderTabs(0);
  showOut(() => [`<span class="dim">${t('pressRun')}</span>`, '']);
  resetJudge();
  window.scrollTo(0, 0);
  if (!S.seenHelp) { S.seenHelp = true; save(); setTimeout(showHelp, 400); }
}
// Starter code the player has not changed follows the language; code they wrote is kept as it is.
const isStarter = (L, v) => v === L.code || (L.vi != null && L.vi.code != null && v === L.vi.code);
// What the Output box and the run time show, kept as a function of the language so switching languages redraws it.
let outView = null;
function showOut(fn) { outView = fn; drawOut(); }
function drawOut() {
  if (!outView) return;
  const [html, info] = outView();
  $('#console').innerHTML = html;
  $('#runInfo').textContent = info;
}
// Go to the level before or after this one (through its gate if it is still locked).
function stepLevel(dir) {
  const id = cur && cur.id + dir;
  if (!id || !LV(id)) return;
  Sound.click();
  if (isOpen(id)) openLevel(id); else gate(id);
}

// A hint is HTML text, or [HTML text, code with blanks to fill in].
const hintHTML = h => Array.isArray(h)
  ? `<div class="hint"><svg class="i"><use href="#i-bulb"/></svg><div class="hbody"><span>${h[0]}</span><pre class="hcode">${highlight(h[1])}</pre></div></div>`
  : `<div class="hint"><svg class="i"><use href="#i-bulb"/></svg><span>${h}</span></div>`;
const hintLabel = (L, n) => Array.isArray(lt(L, 'hints')[n]) ? t('hintCode') : n ? t('hintMore') : t('hintFirst');
function renderProblem(L) {
  const shown = S.hint[L.k] || 0, stars = S.solved[L.k], more = L.tests.length - samples.length, hints = lt(L, 'hints');
  const ex = lt(L, 'ex') || [];
  $('#prob').innerHTML =
    `<div class="ptop"><button class="back" data-act="map"><svg class="i"><use href="#i-back"/></svg>${t('backMap')}</button><span class="sp"></span>` +
    `<button class="btn sm nav" data-act="prev"${L.id === 1 ? ' disabled' : ''} aria-label="${t('prevLevel')}" title="${t('prevLevel')}"><svg class="i"><use href="#i-back"/></svg></button>` +
    `<button class="btn sm nav" data-act="next"${L.id === NL ? ' disabled' : ''} aria-label="${t('nextLevel')}" title="${t('nextLevel')}"><svg class="i flip"><use href="#i-back"/></svg></button></div>` +
    `<div class="chips"><span class="chip">${t('levelChip', L.w + 1, L.id, NL)}</span>${L.boss ? `<span class="chip boss">${t('bossChip')}</span>` : ''}` +
    `<span class="chip">${lt(L, 'tag')}</span>${stars ? `<span class="chip" style="background:var(--go)">${t('solvedChip', stars)}</span>` : ''}</div>` +
    `<h1>${esc(lt(L, 't'))}</h1><div class="story">${botSVG()}<p>${lt(L, 'story')}</p></div>` +
    `<h3>${t('yourTask')}</h3><p>${lt(L, 'task')}</p>` +
    `<dl class="io"><dt>${t('input')}</dt><dd>${lt(L, 'inp')}</dd><dt>${t('output')}</dt><dd>${lt(L, 'out')}</dd><dt>${t('limits')}</dt><dd>${lt(L, 'lim')}</dd></dl>` +
    `<h3>${t('examples')}</h3><div class="exs">` +
    samples.map((tc, k) => `<div class="exc"><div class="exio"><div><span>${t('exInput', k + 1)}</span><pre>${esc(tc.i.replace(/\n$/, ''))}</pre></div>` +
      `<div><span>${t('output')}</span><pre>${esc(tc.o)}</pre></div></div><p class="whyt"><b>${t('whyQ')}</b> ${esc(testWhy(tc) || ex[k] || '')}</p>` +
      (canWatch(L) ? `<button class="btn sm watch" data-act="watch" data-k="${k}"><svg class="i"><use href="#i-play"/></svg>${t('watch')}</button>` : '') + `</div>`).join('') +
    `</div><p class="note">${t('moreTests', more)}</p>` +
    `<h3>${t('stuck')}</h3><div class="hints" id="hints">${hints.slice(0, shown).map(hintHTML).join('')}</div>` +
    `<div class="row" style="margin-top:8px">${shown < hints.length ? `<button class="btn sm" data-act="hint"><svg class="i"><use href="#i-bulb"/></svg><span>${hintLabel(L, shown)}</span></button>` : ''}</div>`;
}
function showHint() {
  const L = cur, n = S.hint[L.k] || 0, hints = lt(L, 'hints');
  if (n >= hints.length) return;
  S.hint[L.k] = n + 1; save();
  $('#hints').insertAdjacentHTML('beforeend', hintHTML(hints[n]));
  const b = $('[data-act="hint"]');
  if (b) { if (n + 1 >= hints.length) b.remove(); else b.lastChild.textContent = hintLabel(L, n + 1); }
  Sound.pop();
}
function renderTabs(sel) {
  $('#sampleTabs').innerHTML = samples.map((tc, k) => `<button class="tab${k === sel ? ' on' : ''}" data-s="${k}">${t('exampleN', k + 1)}</button>`).join('');
  if (samples[sel]) $('#stdin').value = samples[sel].i.replace(/\n$/, '');
  syncTabs();
}
function syncTabs() {
  const v = $('#stdin').value.trim();
  $$('#sampleTabs .tab').forEach((b, k) => b.classList.toggle('on', samples[k].i.trim() === v));
}

// ===================== Code editor (textarea + highlighted overlay) =====================
const code = () => $('#code');
const KW = new Set('if elif else while for in not and or def return break continue pass import from as True False None global lambda is del'.split(' '));
const BI = new Set('print input int float str abs len range min max sum round pow list sorted bool divmod map math sqrt isqrt tuple dict set enumerate zip reversed type chr ord any all exit'.split(' '));
const TOK = /(#.*)|([rRfFbBuU]{0,2}(?:"(?:[^"\\\n]|\\.)*"?|'(?:[^'\\\n]|\\.)*'?))|(\b\d[\d_]*(?:\.\d*)?(?:[eE][+-]?\d+)?|\.\d+)|([A-Za-z_]\w*)/g;
function highlight(src) {
  let out = '', last = 0, m;
  TOK.lastIndex = 0;
  while ((m = TOK.exec(src))) {
    out += esc(src.slice(last, m.index));
    const t = m[0];
    if (m[1]) out += `<span class="t-c">${esc(t)}</span>`;
    else if (m[2]) out += `<span class="t-s">${esc(t)}</span>`;
    else if (m[3]) out += `<span class="t-n">${t}</span>`;
    else if (KW.has(t)) out += `<span class="t-k">${t}</span>`;
    else if (BI.has(t)) out += `<span class="t-b">${t}</span>`;
    else out += t;
    last = TOK.lastIndex;
  }
  return out + esc(src.slice(last));
}
function measureFont() {
  const cs = getComputedStyle(code()), sp = document.createElement('span');
  sp.style.cssText = 'position:absolute;left:-9999px;top:0;visibility:hidden;white-space:pre';
  for (const k of ['fontFamily', 'fontSize', 'fontWeight', 'letterSpacing', 'fontVariantLigatures']) sp.style[k] = cs[k];
  sp.textContent = 'x'.repeat(60);
  document.body.append(sp);
  chW = sp.getBoundingClientRect().width / 60 || 9;
  sp.remove();
}
function refreshEditor() {
  const t = code(), v = t.value, lines = v.split('\n');
  $('#hl').innerHTML = highlight(v) + '\n';
  $('#gutter').textContent = lines.map((_, i) => i + 1).join('\n');
  const cols = lines.reduce((m, l) => Math.max(m, l.replace(/\t/g, '    ').length), 0);
  t.style.height = Math.max(250, lines.length * 24 + 26) + 'px';
  t.style.minWidth = Math.ceil(cols * chW + 52) + 'px';
}
function setCode(v, fresh) {
  const t = code();
  t.value = v;
  acClose();
  $('#errMark').hidden = true;
  if (fresh) { t.setSelectionRange(0, 0); $('#edScroll').scrollTop = 0; $('#edScroll').scrollLeft = 0; }
  refreshEditor();
}
function onCodeInput(e) {
  refreshEditor();
  $('#errMark').hidden = true;
  if (cur) { S.code[cur.k] = code().value; save(); }
  revealCaret();
  acAfterInput(e);
}
function revealCaret() {
  const t = code(), sc = $('#edScroll');
  if (document.activeElement !== t) return;
  const before = t.value.slice(0, t.selectionEnd), line = before.split('\n').length - 1;
  const col = before.length - before.lastIndexOf('\n') - 1;
  const gw = $('#edCode').offsetLeft, y = 12 + line * 24, x = gw + 16 + col * chW;
  if (y < sc.scrollTop) sc.scrollTop = Math.max(0, y - 8);
  else if (y + 36 > sc.scrollTop + sc.clientHeight) sc.scrollTop = y + 36 - sc.clientHeight;
  if (x < sc.scrollLeft + gw + 8) sc.scrollLeft = Math.max(0, x - gw - 48);
  else if (x + 16 > sc.scrollLeft + sc.clientWidth) sc.scrollLeft = x + 48 - sc.clientWidth;
}
function markLine(line) {
  const m = $('#errMark');
  if (!line || line < 1) { m.hidden = true; return; }
  m.style.top = `${12 + (line - 1) * 24}px`; m.hidden = false;
  const sc = $('#edScroll'), y = 12 + (line - 1) * 24;
  if (y < sc.scrollTop || y + 24 > sc.scrollTop + sc.clientHeight) sc.scrollTop = Math.max(0, y - sc.clientHeight / 2);
}
// Insert text the way typing does, so Ctrl+Z still works.
function insertText(text, from, to) {
  const t = code();
  if (document.activeElement !== t) t.focus({ preventScroll: true });
  if (from != null) t.setSelectionRange(from, to);
  let ok = false;
  try { ok = text === '' ? document.execCommand('delete') : document.execCommand('insertText', false, text); } catch (e) { ok = false; }
  if (!ok) { t.setRangeText(text, t.selectionStart, t.selectionEnd, 'end'); onCodeInput(); }
}
let escArmed = false, lastSel = [0, 0];
function onEditorKey(e) {
  if (acKey(e)) return;
  const t = code(), v = t.value, s = t.selectionStart, en = t.selectionEnd;
  if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') { e.preventDefault(); if (e.shiftKey) submit(); else runCode(); return; }
  if (e.key === 'Escape') { escArmed = true; return; }
  if (e.key === 'Tab' && !e.ctrlKey && !e.altKey && !e.metaKey) {
    if (escArmed) { escArmed = false; return; } // Esc then Tab leaves the editor
    e.preventDefault();
    if (!e.shiftKey && !v.slice(s, en).includes('\n')) {
      const col = s - (v.lastIndexOf('\n', s - 1) + 1);
      insertText(' '.repeat(4 - (col % 4)));
      return;
    }
    const a = v.lastIndexOf('\n', s - 1) + 1;
    let b = v.indexOf('\n', en > s && v[en - 1] === '\n' ? en - 1 : en); if (b < 0) b = v.length;
    const old = v.slice(a, b);
    const nv = old.split('\n').map(l => e.shiftKey ? l.replace(/^( {1,4}|\t)/, '') : (l.trim() ? '    ' + l : l)).join('\n');
    if (nv !== old) { insertText(nv, a, b); t.setSelectionRange(a, a + nv.length); }
    return;
  }
  escArmed = false;
  if (s === en && v[s] === e.key && ')]"\':'.includes(e.key) && e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey && canOvertype(v, s, e.key)) {
    e.preventDefault(); t.setSelectionRange(s + 1, s + 1); return;
  }
  if (e.key === 'Enter' && !e.shiftKey && !e.altKey && !e.isComposing) {
    e.preventDefault();
    // Only closing marks after the caret, as in  if x > 0|:  or  print(x|) ? Finish the line first.
    let p = s;
    const le = (v.indexOf('\n', s) + 1 || v.length + 1) - 1;
    if (s === en && s < le && /^[)\]}"':]+[ \t]*$/.test(v.slice(s, le))) { p = le; t.setSelectionRange(p, p); }
    const ls = v.lastIndexOf('\n', p - 1) + 1, line = v.slice(ls, p);
    let ind = line.match(/^[ \t]*/)[0];
    if (line.replace(/#[^'"]*$/, '').trimEnd().endsWith(':')) ind += '    ';
    else if (/^\s*(return|break|continue|pass)\b/.test(line) && ind.length >= 4) ind = ind.slice(4);
    insertText('\n' + ind);
    return;
  }
  if (e.key === 'Backspace' && s === en && s > 0 && !e.ctrlKey && !e.metaKey && !e.altKey) {
    if (canDeletePair(v, s)) { e.preventDefault(); insertText('', s - 1, s + 1); return; }
    const ls = v.lastIndexOf('\n', s - 1) + 1, before = v.slice(ls, s);
    if (/^ +$/.test(before)) { e.preventDefault(); insertText('', s - (before.length % 4 || 4), s); }
  }
}
function keyBar(e) {
  const b = e.target.closest('button[data-k]');
  if (!b) return;
  const t = code();
  if (document.activeElement !== t) { t.focus({ preventScroll: true }); t.setSelectionRange(lastSel[0], lastSel[1]); }
  const k = b.dataset.k, s = t.selectionStart;
  if (k === 'tab') { const col = s - (t.value.lastIndexOf('\n', s - 1) + 1); insertText(' '.repeat(4 - (col % 4))); }
  else if (s === t.selectionEnd && t.value[s] === k && canOvertype(t.value, s, k)) { t.setSelectionRange(s + 1, s + 1); acClose(); }
  else insertText(k);
  Sound.key();
}
function resetCode() {
  if (!cur) return;
  const ed = code();
  ed.focus({ preventScroll: true });
  ed.setSelectionRange(0, ed.value.length);
  insertText(lt(cur, 'code'));
  ed.setSelectionRange(0, 0);
  $('#edScroll').scrollTop = 0;
  showOut(() => [`<span class="dim">${t('starterBack')}</span>`, '']);
  Sound.pop();
}
