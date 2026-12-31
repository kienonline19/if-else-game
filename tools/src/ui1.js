
// ===================== Helpers & saved state =====================
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const NL = LEVELS.length;
let S = null;
// The practice problems (ex.js) keep their progress with the levels', under 'x' + their number: 'x077', 'xS01'.
const isX = k => /^x(\d{3}|[A-Z]\d{2})$/.test(k);
const X_ALL = EX_LEVELS.reduce((a, b) => a + b, 0), xSolved = () => Object.keys(S.solved).filter(isX).length;

// The font sizes Settings offers (px of body text), as on coding sites. 15 is the game's own size.
const FONT_SIZES = [12, 13, 14, 15, 16, 17, 18, 19, 20];
// Progress is keyed by level key ('1'..'30' for the original levels, 'a1'..'i26' for the newer ones),
// so adding levels to the map never mixes up anybody's stars, code or passwords.
// sec is the section of the map the player is in (see SECS in worlds.js), w the island and cur the level they opened last, and
// xc the practice problem they opened last.
function freshState() {
  return { v: 2, unlocked: SECS.map(s => LV(s.first).k), sec: 0, xc: '', solved: {}, tries: {}, code: {}, hint: {}, subs: {}, peek: {}, sound: true, seenHelp: false, view: 'map', w: 0, cur: '1',
    lang: pickLang(), ws: { x: 44, y: 36, n: 1 }, theme: 'light', look: 2, sky: true, size: 15, bp: {} };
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
  const f = freshState(), f0 = freshState();
  if (!s || typeof s !== 'object') return f;
  if (s.v !== 2) s = fromV1(s);
  for (const k of Object.keys(f)) if (s[k] !== undefined && s[k] !== null && typeof s[k] === typeof f[k]) f[k] = s[k];
  f.unlocked = (Array.isArray(f.unlocked) ? f.unlocked : []).map(String).filter(k => KEY[k]);
  for (const k of f0.unlocked) if (!f.unlocked.includes(k)) f.unlocked.unshift(k); // the first level of each section is always open
  if (Array.isArray(f.bp)) f.bp = {};
  for (const fld of ['solved', 'tries', 'code', 'hint', 'subs', 'peek', 'bp']) for (const k of Object.keys(f[fld])) if (!KEY[k] && !isX(k)) delete f[fld][k];
  // breakpoints: the line numbers of each level's red dots
  for (const k of Object.keys(f.bp)) {
    const lines = Array.isArray(f.bp[k]) ? [...new Set(f.bp[k].filter(n => Number.isInteger(n) && n > 0 && n < 10000))].sort((a, b) => a - b) : [];
    if (lines.length) f.bp[k] = lines; else delete f.bp[k];
  }
  for (const k of Object.keys(f.subs)) {
    const list = Array.isArray(f.subs[k]) ? f.subs[k].filter(x => x && typeof x.c === 'string' && typeof x.t === 'number') : [];
    if (list.length) f.subs[k] = list; else delete f.subs[k];
  }
  f.ws = { x: +f.ws.x || 44, y: f.ws.n && +f.ws.y || 36, n: 1 }; // n: set since the dock's divider follows the pointer; before, its place was not the player's choice
  // Old saves: open each new level that comes right after a level the player already solved.
  if (s.migrated) LEVELS.forEach((L, i) => { if (i && f.solved[LEVELS[i - 1].k] && !f.unlocked.includes(L.k)) f.unlocked.push(L.k); });
  if (!KEY[f.cur] && !isX(f.cur)) f.cur = '1';
  if (!['map', 'world', 'list', 'level'].includes(f.view)) f.view = 'map';
  if (!WORLDS[f.w]) f.w = 0;
  if (!SECS[f.sec]) f.sec = 0;
  if (s.look !== 2) f.theme = 'light'; // saved before the site had its islands: dark was the default then, not the player's choice
  f.look = 2;
  if (!LANGS[f.lang]) f.lang = 'en';
  if (s.fs && !s.size) f.size = s.fs === 14 ? 15 : s.fs; // the old name of the font size, when 14 was the default
  delete f.fs;
  if (!FONT_SIZES.includes(f.size)) f.size = 15;
  return f;
}
let saveTimer = 0;
function save(now) {
  clearTimeout(saveTimer);
  const write = () => {
    for (let i = 0; i < 9; i++) {
      try { localStorage.setItem(STORE, JSON.stringify(S)); return; }
      catch (e) { if (!/quota/i.test(e.name) || !dropOldSubs()) return; } // storage may be blocked
    }
  };
  if (now) write(); else saveTimer = setTimeout(write, 300);
}
// A browser keeps about 5 MB for a site. When that is full, the older half of the submissions goes, but never the latest one
// of a level or a problem.
function dropOldSubs() {
  const old = Object.values(S.subs).flatMap(list => list.slice(1).map(s => s.t)).sort((a, b) => a - b);
  if (!old.length) return false;
  const cut = old[old.length >> 1];
  for (const k of Object.keys(S.subs)) S.subs[k] = S.subs[k].filter((s, i) => !i || s.t > cut);
  return true;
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
// Every level but the first one of a section has its own password, and each section ends with a champion code ('champ', 'champ2').
// Levels keep the passwords they always had: new ones are made after all the older ones.
const champKey = i => i ? `champ${i + 1}` : 'champ';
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
  SECS.forEach((s, i) => {
    for (const L of LEVELS) if (L.sec === i && L.id !== s.first && !out[L.k]) out[L.k] = make(1000 + (hash(L.k) % 100000));
    out[champKey(i)] = make(4242 + i);
  });
  return out;
})();
const normPw = s => String(s).toUpperCase().replace(/[^A-Z0-9]+/g, '-').replace(/^-+|-+$/g, '');
function checkPw(raw) {
  const p = normPw(raw);
  if (!p) return { kind: 'empty' };
  for (const L of LEVELS) if (PW[L.k] === p) return { kind: 'level', id: L.id };
  if (SECS.some((s, i) => PW[champKey(i)] === p)) return { kind: 'champ' };
  return { kind: 'bad' };
}

// ===================== Progress helpers (ids are places on the map, 1..NL) =====================
// s, a section of the map, is optional in some: without it they count all levels.
const LV = id => LEVELS[id - 1];
const isFirst = id => SECS[LV(id).sec].first === id, isLast = id => SECS[LV(id).sec].last === id;
const isOpen = id => !!LV(id) && (isFirst(id) || S.unlocked.includes(LV(id).k));
const prevSolved = id => !isFirst(id) && !!S.solved[LV(id - 1).k];
const inSec = s => s === undefined ? LEVELS : LEVELS.filter(L => L.sec === s);
const solvedCount = s => inSec(s).filter(L => S.solved[L.k]).length;
const totalStars = s => inSec(s).reduce((a, L) => a + (S.solved[L.k] || 0), 0);
// The first level of a section that is not solved yet, or 0: all are.
const nextLevel = s => (inSec(s).find(L => !S.solved[L.k]) || { id: 0 }).id;
// The section the player is in: the one they played last, but if all of it is solved the first one that is not.
const secNow = () => nextLevel(S.sec) || !nextLevel() ? S.sec : LV(nextLevel()).sec;
const worldNow = () => LV(nextLevel(secNow()) || SECS[secNow()].last).w; // and the island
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
// The bright sea by default, the sea at night when the player picks the dark theme. Code is on dark in both.
function applyTheme() {
  if (S.theme !== 'dark') S.theme = 'light';
  document.documentElement.dataset.theme = S.theme;
}
function setTheme(name) { S.theme = name; applyTheme(); save(); updateHeader(); }
// The stylesheet is sized in rem (build.js turns its px into rem), so the page's root font size scales all of it:
// text, buttons, gaps and the code editor. 15 (the default) leaves the browser's own text size, 16px.
function applyFontSize() {
  if (!FONT_SIZES.includes(S.size)) S.size = 15;
  document.documentElement.style.fontSize = S.size === 15 ? '' : `${+((S.size / 15) * 100).toFixed(4)}%`;
  if (ED.view) ED.view.requestMeasure();
}
function mood(el, m) { if (!el) return; el.classList.remove('sad', 'wow'); if (m) el.classList.add(m); }

// ===================== Header: a bar at the left of a big window, at the top of a small one =====================
// side: which part of the site is on screen, the levels ('map') or the practice problems ('list'). The header marks its
// link, and shows the stars of the levels or the number of problems solved.
let side = 'map';
const icon = (el, name) => el.querySelector('use').setAttribute('href', name);
function updateHeader() {
  const x = side === 'list', pill = $('#pill');
  $('#starCount').textContent = x ? `${xSolved()} / ${X_ALL}` : `${totalStars()} / ${NL * 3}`;
  $('#pillText').textContent = pill.title = t(x ? 'xPill' : 'starsTitle');
  pill.classList.toggle('probs', x);
  icon(pill, x ? '#i-check' : '#i-star');
  for (const [id, on] of [['#mapLink', !x], ['#listLink', x]]) { if (on) $(id).setAttribute('aria-current', 'true'); else $(id).removeAttribute('aria-current'); }
  const b = $('#soundBtn'), th = $('#thmBtn'), sky = $('#skyBtn');
  icon(b, S.sound ? '#o-sound' : '#o-mute');
  b.setAttribute('aria-label', t(S.sound ? 'soundOff' : 'soundOn'));
  b.title = b.querySelector('span').textContent = t(S.sound ? 'soundIsOn' : 'soundIsOff');
  icon(th, S.theme === 'dark' ? '#o-sun' : '#o-moon');
  th.title = th.querySelector('span').textContent = t(S.theme === 'dark' ? 'toLight' : 'toDark');
  sky.title = t(S.sky ? 'skyOff' : 'skyOn');
  sky.setAttribute('aria-label', sky.title);
  document.body.classList.toggle('clear', !S.sky);
  const lb = $('#langBtn'), other = LANG === 'en' ? 'vi' : 'en';
  lb.setAttribute('aria-label', t('langAria', LANGS[LANG], LANGS[other]));
  lb.title = t('langAria', LANGS[LANG], LANGS[other]);
  $$('#langBtn [data-l]').forEach(el => el.classList.toggle('on', el.dataset.l === LANG));
}
// On a small window the links and buttons are behind the menu button.
function openMenu(on) {
  $('#top').classList.toggle('open', on);
  $('#menuBtn').setAttribute('aria-expanded', on);
}

// ===================== Home: the map. Every world is an island, and the practice problems are one, too =====================
const inWorld = w => LEVELS.filter(L => L.w === w);
const doneIn = w => inWorld(w).filter(L => S.solved[L.k]).length;
const openIn = w => inWorld(w).some(L => isOpen(L.id));
// The browser takes the bitmap that fits the screen. Everywhere it is told how wide the island is on the map (--w in style.css), so the
// same picture, which is there already, also serves the card and the page of the island.
const ISLE_W = '(max-width: 840px) min(62vw, 330px), clamp(170px, min(20vw, 33vh), 540px)';
const isleImg = (key, more = '') => { const [w, h, ...pics] = IMG[key];
  return `<img ${more} sizes="${ISLE_W}" srcset="${pics.map(([src, W]) => `${src} ${W}w`).join(', ')}" src="${pics[0][0]}" width="${w}" height="${h}" alt="" draggable="false">`; };
let greet = true; // the card with the ways to go is in front of the map: once, when the site opens there

function renderMap() {
  const done = solvedCount(), at = worldNow();
  updateHeader();
  $('#bannerTitle').textContent = done === NL ? t('champTitle') : done ? t('progTitle', done, NL) : t('helloTitle');
  $('#bannerText').textContent = done === NL ? t('champText', NL, totalStars(), NL * 3) : done ? t('progText', done, NL) : t('helloText', NL, X_ALL);
  $('#mapView').classList.toggle('hello', greet);
  // The card's ways to go: the two sections of the map, and the practice problems. The orange button is the one to press:
  // Level 1 for a new player, and later the way the player took last, as long as there is something left to solve.
  const left = nextLevel(), way = isX(S.cur) && xSolved() < X_ALL || !left ? 2 : secNow();
  $$('#hero .go2').forEach((b, i) => b.classList.toggle('next', i === way));
  SECS.forEach((s, i) => {
    const box = $(`#way${i}`), nx = nextLevel(i), n = solvedCount(i), b = box.querySelector('.go2');
    box.querySelector('h2').textContent = wname(s);
    if (greet) box.querySelector('.hpic').innerHTML = isleImg(WORLDS[LV(nx || s.last).w].key);
    box.querySelector('p').textContent = t('secText', i, s.n, WORLDS.filter(W => W.sec === i).length);
    b.querySelector('.gs').textContent = `${wname(s)}: `;
    b.querySelector('.gt').textContent = !nx ? t('contReplay', s.first) : !isOpen(nx) ? t('contGate', nx) : n ? t('contGo', nx) : t('contStart', nx);
    b.querySelector('.gn').textContent = nx && !isOpen(nx) ? t('contGate', nx) : t('levelN', nx || s.first); // in the small box
    b.title = nx ? lt(LV(nx), 't') : '';
    b.querySelector('b').textContent = `${n}/${s.n}`;
    b.querySelector('.pb').style.width = `${(n / s.n) * 100}%`;
  });
  const ex = $('#wayX'), solved = xSolved();
  if (greet) ex.querySelector('.hpic').innerHTML = isleImg('hall');
  ex.querySelector('p').textContent = t('exCardText', X_ALL);
  ex.querySelector('b').textContent = `${solved}/${X_ALL}`;
  ex.querySelector('.pb').style.width = `${(solved / X_ALL) * 100}%`;
  // The islands stay where they are when something changes, so their pictures neither blink nor start to float anew. Those of the
  // second section are further down: their pictures load when the player comes near.
  const box = $('#isles');
  if (!box.firstChild) box.innerHTML = SECS.map((s, i) => `<section class="reg" aria-labelledby="reg${i}"><h2 class="rname" id="reg${i}"></h2>` +
    [...WORLDS.filter(W => W.sec === i).map(W => W.key), ...(SECS[i + 1] ? [] : ['hall'])].map(k => `<a data-isle="${k}"><span class="lift">${isleImg(k, i ? 'loading="lazy"' : '')}<span class="me"></span></span><span class="yah"></span><span class="plate"></span></a>`).join('') + '</section>').join('');
  SECS.forEach((s, i) => { $(`#reg${i}`).innerHTML = `<span>${esc(wname(s))}</span><small>${esc(t('levelsTo', s.first, s.last))}</small>`; });
  const put = (key, name, href, n, all, open, here) => {
    const a = $(`[data-isle="${key}"]`, box);
    a.className = `isle at-${key}${open ? '' : ' shut'}${here ? ' cur' : ''}`;
    a.setAttribute('href', href);
    a.setAttribute('aria-label', t('isleAria', name, open ? t('solvedOf', n, all) : t('stLocked'), here));
    a.querySelector('.me').innerHTML = here ? botSVG() : '';
    a.querySelector('.yah').textContent = here ? t('hereTag') : '';
    a.querySelector('.plate').innerHTML = `<i class="pi"><svg><use href="#w-${key}"/></svg></i><span class="pn">${esc(name)}</span>` +
      (open ? `<span class="pc">${n}/${all}</span>` : `<svg class="i"><use href="#i-lock"/></svg>`) + `<i class="pb" style="width:${(n / all) * 100}%"></i>`;
  };
  WORLDS.forEach((W, w) => put(W.key, wname(W), worldURL(w), doneIn(w), inWorld(w).length, openIn(w), w === at));
  put('hall', t('exCardTitle'), $('#listLink').getAttribute('href'), solved, X_ALL, true, false);
  requestAnimationFrame(drawWays);
}
// The dotted routes over the sea, from where one island lies to where the next one does: measured once the map is written.
function drawWays() {
  const sea = $('#sea').getBoundingClientRect(), n = v => Math.round(v * 10) / 10;
  if (!sea.width || !$('#isles').firstChild) return;
  const at = key => { const r = $(`[data-isle="${key}"]`).getBoundingClientRect(); return [r.left - sea.left + r.width / 2, r.top - sea.top + r.height * .5]; };
  const way = (a, b, on, bend) => {
    const [x, y] = at(a), [X, Y] = at(b);
    return `<path${on ? ' class="on"' : ''} d="M${n(x)} ${n(y)}Q${n((x + X) / 2 + (Y - y) * bend)} ${n((y + Y) / 2 - (X - x) * bend)} ${n(X)} ${n(Y)}"/>`;
  };
  $('#way').innerHTML = WORLDS.slice(1).map((W, i) => way(WORLDS[i].key, W.key, openIn(i + 1), i % 2 ? .16 : -.16)).join('') + way(WORLDS[WORLDS.length - 1].key, 'hall', true, .16);
}
// Put the card away and look at the map. (The buttons of the two sections stay, small, in the corner.)
function endGreet() {
  if (!greet) return;
  greet = false;
  $('#mapView').classList.remove('hello');
}

// ===================== The page of an island: its levels =====================
// next: the first level of its section that is not solved. here: the player is in this section.
function stoneHTML(L, next, here) {
  const id = L.id, stars = S.solved[L.k] || 0, st = stars ? 'done' : isOpen(id) ? 'open' : 'locked', key = st === 'locked' && prevSolved(id);
  const label = st === 'done' ? t('stStars', stars) : st === 'open' ? t('stOpen') : key ? t('stHavePw') : t('stLocked');
  return `<button class="stone ${st}${key ? ' key' : ''}${L.boss ? ' boss' : ''}${next ? ' cur' : ''}" data-id="${id}" aria-label="${esc(t('stoneAria', id, lt(L, 't'), label))}">` +
    `<span class="st-n">${id}</span><span class="st-t">${esc(lt(L, 't'))}</span>` +
    (next ? `<span class="here">${botSVG()}<span>${t(here ? 'hereTag' : 'nextTag')}</span></span>` : '') +
    (L.boss ? `<span class="st-boss"><svg class="i"><use href="#i-crown"/></svg>${t('bossTag')}</span>` : '') +
    (st === 'locked' ? `<span class="st-ico"><svg class="i"><use href="#${key ? 'i-key' : 'i-lock'}"/></svg></span>`
      : `<span class="mini">${[1, 2, 3].map(k => `<svg class="${k <= stars ? 'on' : ''}"><use href="#i-star"/></svg>`).join('')}</span>`) + `</button>`;
}
function renderWorld() {
  const w = S.w, W = WORLDS[w], list = inWorld(w), n = doneIn(w), nx = nextLevel(W.sec), first = list[0].id, open = openIn(w), go = goId();
  const to = (d, key) => WORLDS[w + d] ? `<a class="wgo${d > 0 ? ' next' : ''}" href="${worldURL(w + d)}" title="${t(key)}">${wIcon('i-back', d > 0 ? ' flip' : '')}<span>${esc(wname(WORLDS[w + d]))}</span></a>` : '';
  const goText = go && (isOpen(go) ? t(solvedCount(LV(go).sec) ? 'isleGo' : 'isleStart', go, lt(LV(go), 't')) : t('contGate', go));
  updateHeader();
  // Bit says what the island is about. The button goes on with the player's next level, wherever that is.
  $('#worldView').innerHTML = `<div class="wpage"><div class="wsay">${botSVG()}<div class="wbub"><p>${esc(wsub(W))}</p>` +
    `${go ? `<button class="btn go" data-wact="go">${wIcon(isOpen(go) ? 'i-play' : 'i-key')}<span>${esc(goText)}</span></button>` : ''}</div></div>${isleImg(W.key, `class="wpic${open ? '' : ' shut'}"`)}` +
    `<section class="sheet"><div class="ttl"><span class="tile"><svg><use href="#w-${W.key}"/></svg></span><h1>${esc(wname(W))}</h1></div>` +
    (open ? '' : `<div class="wshut"><svg class="i"><use href="#i-lock"/></svg><p>${esc(prevSolved(first) ? t('worldKey', first) : t('worldShut', first - 1, lt(LV(first - 1), 't')))}</p></div>`) +
    `<div class="stones">${list.map(L => stoneHTML(L, L.id === (nx || SECS[W.sec].last), W.sec === secNow())).join('')}</div></section>` +
    `<aside class="wside"><a class="tomap" href="#/"><svg class="o"><use href="#o-map"/></svg><span>${t('backMap')}</span></a>` +
    `<div class="nbox wprog"><h2>${esc(wname(SECS[W.sec]))} · ${t('worldOf', w + 1, WORLDS.length)}</h2>` +
    `<p><span>${t('solvedOf', n, list.length)}</span><b>${Math.round((n / list.length) * 100)}%</b></p><div class="bar"><i style="width:${(n / list.length) * 100}%"></i></div>${to(-1, 'prevWorld')}${to(1, 'nextWorld')}</div>` +
    `<button class="tomap" data-wact="pw"><svg class="o"><use href="#o-key"/></svg><span>${t('havePw')}</span></button></aside></div>`;
}
const wIcon = (id, cls = '') => `<svg class="i${cls}"><use href="#${id}"/></svg>`;
// The level the button of an island's page goes to: the next one of its section, or of the other one (0: all levels are solved).
const goId = () => nextLevel(WORLDS[S.w].sec) || nextLevel();

// ===================== Modal dialog (in-page, no browser popups) =====================
let modalClose = null, lastFocus = null;
function openModal({ html = '', tpl = null, wide = false, onClose = null, focus = 'input' } = {}) {
  const m = $('#modal'), c = $('#mcard');
  if (!m.hidden) closeModal(true);
  c.className = 'mcard dk' + (wide ? ' wide' : '');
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
