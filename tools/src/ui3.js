
// ===================== Run & judge =====================
const normIn = s => { s = String(s).replace(/\r\n?/g, '\n'); return !s || s.endsWith('\n') ? s : s + '\n'; };
const words = s => String(s).trim().split(/\s+/).join(' ');
const sameOut = (a, b) => words(a) === words(b);
const pickIdx = a => (Math.random() * a.length) | 0;
function explain(r) {
  if (r.status === 'tle') return { title: t('tooSlow'), msg: t('tooSlowMsg'), tip: t('tooSlowTip') };
  if (r.status === 'ole') return { title: t('tooMuch'), msg: t('tooMuchMsg'), tip: t('tooMuchTip') };
  const e = r.error || {};
  return { title: t('errTitle', e.type || 'Error', e.line), msg: e.msg || '', tip: t('errTips')[e.type] || '' };
}
function runCode() {
  if (!cur || judging) return;
  Sound.run();
  const stdin = normIn($('#stdin').value), r = PyMini.run(code().value, stdin);
  const k = r.status === 'ok' ? samples.findIndex(tc => tc.i.trim() === stdin.trim()) : -1;
  const ex = k >= 0 ? samples[k] : null, ms = Math.max(1, Math.round(r.ms));
  showOut(() => [runHTML(r, ex, k), r.status === 'ce' ? '' : t('took', ms)]);
  if (r.status === 'ok') mood($('#judgeBot'), null);
  else { markLine(r.error && r.error.line); Sound.error(); }
}
// The Output box after a Run: what the program printed, then notes in the chosen language.
function runHTML(r, ex, k) {
  let html = r.stdout ? esc(r.stdout) : '';
  if (html && !html.endsWith('\n')) html += '\n';
  if (r.status === 'ok') {
    if (!r.stdout) html = `<span class="dim">${t('printedNothing')}</span>\n`;
    if (r.inputLeft > 0) html += `<span class="dim">${t('inputLeft', r.inputLeft)}</span>\n`;
    if (ex) html += sameOut(r.stdout, ex.o) ? `<span class="dim">${t('matchesEx', k + 1)}</span>`
      : `<span class="err">${t('exExpects', k + 1)} ${esc(ex.o)}</span>` + (testWhy(ex) ? `\n<span class="dim">${t('whyColon')} ${esc(testWhy(ex))}</span>` : '');
  } else {
    const x = explain(r);
    html += `<span class="err">${esc(x.title)} ${esc(x.msg)}</span>` + (x.tip ? `\n<span class="dim">${t('tipColon')} ${x.tip}</span>` : '');
  }
  if (r.usedPrompt) html += `\n<span class="dim">${t('tipColon')} ${t('promptTip')}</span>`;
  return html;
}

// results[k] = { r, ok } once test k has run in the latest submission; shownK is the test on display.
// The judge keeps what it shows as functions of the language, so switching languages redraws it.
let judging = false, results = [], shownK = -1, summary = null, judgeView = 'idle', lastCompile = null, judgeTitle = () => '';
const dotEls = () => $$('#dots .dot');
const testName = (L, k) => L.tests[k].s ? t('exampleN', samples.indexOf(L.tests[k]) + 1) : t('testN', k + 1);
function setJudgeTitle(fn) { judgeTitle = fn; $('#judgeTitle').textContent = fn(); }
function dotLabel(L, k) {
  const x = results[k], d = dotEls()[k];
  const name = testName(L, k);
  return !x ? (d && d.classList.contains('skip') ? t('dotSkipped', name) : name) : x.ok ? t('dotPassed', name) : t('dotFailed', name);
}
function resetJudge() {
  results = []; shownK = -1; summary = null; judgeView = 'idle';
  mood($('#judgeBot'), null);
  setJudgeTitle(() => S.solved[cur.k] ? t('solvedAgain') : t('ready'));
  $('#dots').innerHTML = cur.tests.map((tc, k) =>
    `<button class="dot${tc.s ? ' sample' : ''}" data-k="${k}" disabled aria-label="${esc(testName(cur, k))}">${k + 1}</button>`).join('');
  const v = $('#verdict');
  v.className = '';
  v.innerHTML = `<p class="note" style="margin:0">${t('judgeNote', cur.tests.length)}</p>`;
}
async function submit() {
  if (!cur || judging) return;
  judging = true;
  const L = cur, tests = L.tests, src = code().value;
  const btns = ['#runBtn', '#submitBtn', '#resetBtn'].map(s => $(s));
  btns.forEach(b => (b.disabled = true));
  mood($('#judgeBot'), 'wow');
  setJudgeTitle(() => t('checking'));
  const v = $('#verdict'); v.className = ''; v.innerHTML = '';
  results = tests.map(() => null); shownK = -1; summary = null; judgeView = 'running';
  const dots = dotEls();
  dots.forEach((d, k) => { d.className = 'dot' + (tests[k].s ? ' sample' : ''); d.disabled = true; d.setAttribute('aria-label', testName(L, k)); });
  $('.judge').scrollIntoView({ block: 'nearest', behavior: FX.reduce ? 'auto' : 'smooth' });
  Sound.run();
  let ast = null;
  try { ast = PyMini.compile(src); }
  catch (x) {
    judging = false;
    btns.forEach(b => (b.disabled = false));
    showCompileError({ status: 'ce', stdout: '', error: { type: x.pyType || 'SyntaxError', msg: x.message, line: x.line || 0 } });
    return;
  }
  const delay = Math.max(40, Math.min(130, 2000 / tests.length));
  let firstBad = -1;
  for (let k = 0; k < tests.length; k++) {
    if (cur !== L) break;
    dots[k].classList.add('run');
    await sleep(firstBad < 0 ? delay : 25);
    if (cur !== L) break;
    const tc = tests[k], r = PyMini.execute(ast, tc.i), ok = r.status === 'ok' && sameOut(r.stdout, tc.o);
    results[k] = { r, ok };
    dots[k].classList.remove('run');
    dots[k].classList.add(ok ? 'ok' : 'bad');
    dots[k].setAttribute('aria-label', dotLabel(L, k));
    dots[k].disabled = false;
    if (ok) { if (firstBad < 0) Sound.pass(Math.round((k * 10) / Math.max(1, tests.length - 1))); continue; }
    if (firstBad < 0) {
      // Show the first failing test right away, while the judge checks the rest.
      firstBad = k;
      summary = () => t('checkingOthers');
      judgeView = 'test';
      showTest(k);
      mood($('#judgeBot'), 'sad');
      if (r.status === 'ok') Sound.fail(); else Sound.error();
      FX.shake($('.judge'));
    }
    if (r.status === 'tle') {
      for (let j = k + 1; j < tests.length; j++) { dots[j].classList.add('skip'); dots[j].setAttribute('aria-label', t('dotSkipped', testName(L, j))); }
      break;
    }
  }
  judging = false;
  btns.forEach(b => (b.disabled = false));
  if (cur !== L) return;
  if (firstBad < 0) showPass(L); else finishFail(L, firstBad);
}
function finishFail(L, firstBad) {
  S.tries[L.k] = (S.tries[L.k] || 0) + 1; save();
  const ran = results.filter(Boolean), passed = ran.filter(x => x.ok).length, total = L.tests.length;
  const bad = results.map((x, k) => (x && !x.ok ? k + 1 : 0)).filter(Boolean);
  const skipped = total - ran.length;
  summary = () => (!passed ? t('noPass') + (skipped ? t('skipText', skipped) : '')
    : t('passedOf', passed, total) + t('failedList', bad) + (skipped ? t('skipText', skipped) : '')) + t('clickCircle');
  judgeView = 'test';
  const i = pickIdx(TX.en.soClose);
  setJudgeTitle(() => passed ? t('soClose')[i] : t('findBug'));
  showTest(shownK >= 0 ? shownK : firstBad);
}
function showCompileError(r) {
  lastCompile = r; judgeView = 'compile';
  mood($('#judgeBot'), 'sad');
  setJudgeTitle(() => t('typo'));
  renderCompile(r);
  markLine(r.error.line);
  Sound.error();
  FX.shake($('.judge'));
}
function renderCompile(r) {
  const x = explain(r), v = $('#verdict');
  v.className = 'verdict bad';
  v.innerHTML = `<b>${t('cantRead')}</b><p style="margin:6px 0 0">${esc(x.title)} ${esc(x.msg)}</p>` + tipHTML(x.tip) +
    `<p class="sum">${t('noTestsRan')}</p>`;
}
const tipHTML = x => x ? `<div class="tip"><svg class="i"><use href="#i-bulb"/></svg><span>${x}</span></div>` : '';

// Mark word number `at` (counting words, not spaces) of a text.
function markWord(txt, at, cls) {
  if (at < 0) return esc(txt);
  let n = -1;
  return txt.split(/(\s+)/).map(p => {
    if (!p || /^\s+$/.test(p)) return esc(p);
    n++;
    return n === at ? `<mark class="${cls}">${esc(p)}</mark>` : esc(p);
  }).join('');
}
function diffHTML(tc, out, at) {
  const box = (lab, html) => `<div>${lab}<pre>${html}</pre></div>`;
  const mine = out == null ? null : out.replace(/\n$/, '');
  return `<div class="diff">${box(t('input'), esc(tc.i.replace(/\n$/, '')))}${box(t('diffRight'), markWord(tc.o, at, 'ok'))}` +
    (mine == null ? '' : box(t('diffMine'), mine ? markWord(mine, at, '') : `<i>${t('nothing')}</i>`)) + `</div>`;
}
const isInt = s => /^-?\d+$/.test(s);
// Work out what exactly is different between the printed answer and the right one.
function diagnose(outRaw, expRaw) {
  const out = words(outRaw), exp = words(expRaw);
  if (!out) return { at: -1, msg: t('dNothing') };
  if (out.toLowerCase() === exp.toLowerCase()) return { at: -1, msg: t('dCase', esc(exp)) };
  const o = out.split(' '), e = exp.split(' ');
  if (o.length === e.length && o.every((x, i) => x === e[i] || (/^-?\d+\.0+$/.test(x) && x.replace(/\.0+$/, '') === e[i]))) {
    const i = o.findIndex((x, j) => x !== e[j]);
    return { at: i, msg: t('dFloat', esc(o[i]), esc(e[i])) };
  }
  if (o.length > e.length) {
    if ((' ' + out + ' ').includes(' ' + exp + ' ')) return { at: -1, msg: t('dExtra') };
    return { at: e.length, msg: t('dTooMany', o.length, e.length) };
  }
  if (o.length < e.length) return { at: o.length, msg: t('dTooFew', e.length, o.length) };
  const i = o.findIndex((x, j) => x !== e[j]), x = o[i], y = e[i];
  let msg = t('dValue', esc(x), e.length > 1 ? i + 1 : 0, esc(y));
  if (isInt(x) && isInt(y)) {
    const d = BigInt(x) - BigInt(y);
    if (d === 1n || d === -1n) msg += t('dOffByOne');
    else if (BigInt(x) === -BigInt(y)) msg += t('dSign');
    else msg += t('dByHand');
  } else if (/\./.test(x) && isInt(y)) msg += t('dDecimal');
  else if (/^[A-Za-z]+$/.test(x) && /^[A-Za-z]+$/.test(y)) msg += t('dBranch');
  else msg += t('dByHand');
  return { at: i, msg };
}
const whyHTML = tc => testWhy(tc) ? `<div class="why"><b>${tc.o.length <= 32 ? t('whyRight', esc(tc.o)) : t('whyRightLong')}</b> ${esc(testWhy(tc))}</div>` : '';
// Show everything about test k: input, right answer, the program’s output, what is wrong, and why.
function showTest(k) {
  const L = cur, tc = L.tests[k], res = results[k];
  if (!res) return;
  shownK = k;
  dotEls().forEach((d, j) => d.classList.toggle('sel', j === k));
  const r = res.r, name = testName(L, k), chip = testNote(tc) ? `<span class="chip">${esc(t('checks', testNote(tc)))}</span>` : '';
  let head, body = '', cls = 'verdict bad';
  const tips = [];
  if (res.ok) {
    cls = 'verdict good';
    head = t('tPassed', name);
    body = diffHTML(tc, r.stdout, -1) + whyHTML(tc);
  } else if (r.status === 'ok') {
    const d = diagnose(r.stdout, tc.o);
    head = t('tWrong', name);
    body = diffHTML(tc, r.stdout, d.at) + `<div class="diag"><svg class="i"><use href="#i-close"/></svg><span>${d.msg}</span></div>` + whyHTML(tc);
  } else {
    const x = explain(r);
    head = r.status === 'tle' ? t('tSlow', name) : r.status === 'ole' ? t('tMuch', name) : t('tCrash', name);
    body = `<p style="margin:6px 0 0">${esc(x.title)} ${esc(x.msg)}</p>` + diffHTML(tc, r.stdout || '', -1) + whyHTML(tc);
    tips.push(x.tip);
    if (r.error && r.error.line) markLine(r.error.line);
  }
  if (!res.ok && r.usedPrompt) tips.unshift(t('promptTip'));
  const v = $('#verdict');
  v.className = cls;
  v.innerHTML = `<div class="vhead"><b>${esc(head)}</b>${chip}</div>${body}${tips.filter(Boolean).map(tipHTML).join('')}` +
    (summary ? `<p class="sum">${esc(summary())}</p>` : '');
}
function showPass(L) {
  const fails = S.tries[L.k] || 0, stars = fails === 0 ? 3 : fails <= 2 ? 2 : 1, first = !S.solved[L.k];
  S.solved[L.k] = Math.max(S.solved[L.k] || 0, stars);
  save(); updateHeader();
  mood($('#judgeBot'), 'wow');
  setJudgeTitle(() => t('allPassed', L.tests.length));
  summary = null; judgeView = 'pass';
  renderAccepted(L);
  renderProblem(L);
  Sound.win(); FX.confetti();
  setTimeout(() => { if (cur === L && !$('#levelView').hidden) showWin(L, stars, first); }, 800);
}
function renderAccepted(L) {
  const v = $('#verdict');
  v.className = 'verdict good';
  v.innerHTML = t('accepted', L.tests.length);
}
// Redraw everything the judge shows in the language just chosen.
function relabelJudge() {
  if (!cur) return;
  if (judgeView === 'idle') { resetJudge(); return; }
  $('#judgeTitle').textContent = judgeTitle();
  dotEls().forEach((d, k) => d.setAttribute('aria-label', dotLabel(cur, k)));
  if (judgeView === 'pass' && shownK < 0) renderAccepted(cur);
  else if (judgeView === 'compile') renderCompile(lastCompile);
  else if (shownK >= 0) showTest(shownK);
}

// ===================== Win dialog, password reveal, certificate =====================
async function typewrite(el, text) {
  if (FX.reduce) { el.textContent = text; return; }
  el.textContent = '';
  for (const ch of text) {
    if (!el.isConnected) return;
    el.textContent += ch;
    if (ch !== '-') Sound.key();
    await sleep(55);
  }
}
async function copyPw(text, btn, el) {
  let ok = false;
  try { await navigator.clipboard.writeText(text); ok = true; } catch (e) { ok = false; }
  if (!ok) {
    try { const rg = document.createRange(); rg.selectNodeContents(el); const sel = getSelection(); sel.removeAllRanges(); sel.addRange(rg); ok = document.execCommand('copy'); } catch (e) { ok = false; }
  }
  const lab = btn.lastChild;
  lab.textContent = ok ? t('copied') : t('selectCopy');
  if (ok) Sound.pop();
  setTimeout(() => { if (btn.isConnected) lab.textContent = t('copy'); }, 1800);
}
const certHTML = () => `<div class="cert" style="margin-top:16px">${botSVG('wow')}<div class="champ">${t('champ')}</div>` +
  `<p style="margin:0">${t('champLine', NL, totalStars(), NL * 3)}</p></div>`;
async function showWin(L, stars, first) {
  const id = L.id, final = id === NL, pw = final ? PW.champ : PW[LV(id + 1).k], champ = first && solvedCount() === NL;
  const c = openModal({ tpl: '#tWin', focus: '.wNext' });
  c.querySelector('.wTitle').textContent = final ? t('beatOracle') : L.boss ? t('bossDefeated') : t('winTitles')[pickIdx(TX.en.winTitles)];
  c.querySelector('.wText').innerHTML = (stars === 3 ? t('perfect') : stars === 2 ? t('fixedAll') : t('neverGaveUp')) +
    t('allTestsPassed', L.tests.length) + (first ? '' : t('replayKeeps'));
  $$('.bigstars svg', c).forEach((s, i) => setTimeout(() => {
    if (!s.isConnected) return;
    s.classList.add('in');
    if (i < stars) { s.classList.add('on'); Sound.star(i); }
  }, 250 + i * 300));
  const pwEl = c.querySelector('.pw'), next = c.querySelector('.wNext');
  if (final) {
    c.querySelector('.wPwTitle').textContent = t('champCode');
    next.hidden = true;
  } else {
    if (L.w !== LV(id + 1).w) c.querySelector('.wPwTitle').textContent = t('pwForWorld', L.w + 2, wname(WORLDS[L.w + 1]));
    next.querySelector('span').textContent = isOpen(id + 1) ? t('goLevel', id + 1) : t('openGate', id + 1);
    next.onclick = () => { Sound.click(); if (isOpen(id + 1)) openLevel(id + 1); else gate(id + 1); };
  }
  if (champ) c.querySelector('.wPw').insertAdjacentHTML('afterend', certHTML());
  else if (final) c.querySelector('.wPw').insertAdjacentHTML('beforeend', `<p class="note center" style="margin-top:0">${t('moreToChamp', NL - solvedCount())}</p>`);
  c.querySelector('.wMap').onclick = () => { Sound.click(); showMap(true); };
  c.querySelector('.wCopy').onclick = e => copyPw(pw, e.currentTarget, pwEl);
  if (champ) { FX.fireworks(8); Sound.fanfare(); }
  await sleep(250 + 3 * 300 + 120);
  await typewrite(pwEl, pw);
}

// ===================== Gates & passwords =====================
function bindPwForm(c, gateId) {
  const form = c.querySelector('form'), inp = form.querySelector('input'), msg = c.querySelector('.gMsg');
  form.addEventListener('submit', e => {
    e.preventDefault();
    const res = checkPw(inp.value);
    msg.className = 'msg gMsg';
    if (res.kind === 'level') {
      msg.classList.add('good');
      if (gateId && res.id !== gateId) msg.textContent = t('pwOther', res.id, gateId);
      else msg.textContent = isOpen(res.id) ? t('alreadyOpen') : t('gateClick', res.id);
      unlock(res.id);
      if (!$('#mapView').hidden) renderMap();
      const ttl = c.querySelector('.gTitle');
      if (ttl) ttl.textContent = t('gateIsOpen', res.id);
      const lock = c.querySelector('.lockart');
      if (lock) lock.classList.add('open');
      form.querySelector('button').disabled = true;
      Sound.unlock();
      const b = (lock || inp).getBoundingClientRect();
      FX.burst(b.left + b.width / 2, b.top + b.height / 2);
      setTimeout(() => { if (form.isConnected) openLevel(res.id); }, 1200);
      return;
    }
    msg.classList.add('bad');
    msg.textContent = res.kind === 'empty' ? t('typeFirst') : res.kind === 'champ' ? t('champNoGate') : t('wrongPw');
    Sound.wrong(); FX.shake(c);
    inp.select();
  });
}
function gate(id) {
  const L = LV(id);
  if (!L) return;
  if (isOpen(id)) { openLevel(id); return; }
  const c = openModal({ tpl: '#tGate' });
  c.querySelector('.gTitle').textContent = t('gateLocked', id);
  c.querySelector('.gText').innerHTML = prevSolved(id) ? t('gateHavePw', id - 1, esc(lt(L, 't'))) : t('gateNeedSolve', id - 1, esc(lt(LV(id - 1), 't')));
  bindPwForm(c, id);
}
function passwordDialog() {
  const c = openModal({ tpl: '#tGate' });
  c.querySelector('.gTitle').textContent = t('enterPw');
  c.querySelector('.gText').textContent = t('enterPwText');
  bindPwForm(c, 0);
}
const closeX = () => `<button class="x" data-close aria-label="${esc(t('close'))}"><svg class="i"><use href="#i-close"/></svg></button>`;
function showBook() {
  let rows = '';
  for (let id = 2; id <= NL + 1; id++) {
    const L = LV(id), known = prevSolved(id) || (id <= NL && isOpen(id)) || (id > NL && !!S.solved[LV(NL).k]);
    if (L && L.w !== LV(id - 1).w) rows += `<tr class="wrow"><th colspan="2">${esc(t('worldRow', L.w + 1, wname(WORLDS[L.w])))}</th></tr>`;
    const name = L ? esc(t('gateRow', id, lt(L, 't'))) : `<b>${t('champRow')}</b>`;
    rows += `<tr><td>${name}</td><td>${known ? (L ? PW[L.k] : PW.champ) : `<span class="note">${t('notWon')}</span>`}</td></tr>`;
  }
  const c = openModal({ wide: true, focus: '[data-close]', html:
    closeX() + `<h2 id="mTitle">${t('bookTitle')}</h2>` + (solvedCount() === NL ? certHTML() : '') +
    `<p class="note">${t('bookNote')}</p>` +
    `<h3>${t('havePwQ')}</h3><form class="field gForm" autocomplete="off"><input class="gIn" spellcheck="false" aria-label="${esc(t('password'))}" placeholder="WORD-WORD-00">` +
    `<button class="btn sun" type="submit"><svg class="i"><use href="#i-key"/></svg>${t('unlock')}</button></form><div class="msg gMsg" role="status"></div>` +
    `<table class="book"><tbody><tr class="wrow"><th colspan="2">${esc(t('worldRow', 1, wname(WORLDS[0])))}</th></tr>${rows}</tbody></table>` });
  bindPwForm(c, 0);
}
function showHelp() { openModal({ html: helpHTML(), wide: true, focus: '[data-close]' }); }

// ===================== Settings: language, sound, start over =====================
function settingsHTML() {
  const solved = solvedCount(), stars = totalStars();
  const codes = Object.keys(S.code).filter(k => KEY[k] && !isStarter(KEY[k], S.code[k])).length;
  const any = solved || codes || S.unlocked.length > 1 || Object.keys(S.tries).length || Object.keys(S.hint).length;
  const seg = (attr, items) => `<div class="seg" role="group">` + items.map(([val, on, label, icon, lang]) =>
    `<button class="segb${on ? ' on' : ''}" ${attr}="${val}" aria-pressed="${on}"${lang ? ` lang="${lang}"` : ''}>${icon ? `<svg class="i"><use href="#${icon}"/></svg>` : ''}${label}</button>`).join('') + `</div>`;
  return closeX() + `<h2 id="mTitle">${t('settingsTitle')}</h2>` +
    `<h3 id="setLang">${t('language')}</h3>` + seg('data-lang', Object.entries(LANGS).map(([k, name]) => [k, k === LANG, name, '', k])).replace('role="group"', 'role="group" aria-labelledby="setLang"') +
    `<h3 id="setSnd">${t('sound')}</h3>` + seg('data-snd', [['1', S.sound, t('on'), 'i-sound'], ['0', !S.sound, t('off'), 'i-mute']]).replace('role="group"', 'role="group" aria-labelledby="setSnd"') +
    `<h3>${t('howToPlay')}</h3><button class="btn sm" data-help><svg class="i"><use href="#i-help"/></svg>${t('howToPlay')}</button>` +
    `<h3>${t('startOver')}</h3><p class="note" style="margin:0 0 4px">${t('startOverText')}</p>` +
    `<p class="note" style="margin:0 0 10px">${any ? t('progressNow', solved, stars, codes) : t('nothingSaved')}</p>` +
    `<div class="resetbox"><button class="btn sm coral" data-reset${any ? '' : ' disabled'}><svg class="i"><use href="#i-reset"/></svg>${t('resetBtn')}</button></div>`;
}
function showSettings(focusSel) {
  const c = openModal({ html: settingsHTML(), focus: focusSel || '[data-close]' });
  c.onclick = e => {
    const lb = e.target.closest('[data-lang]'), sb = e.target.closest('[data-snd]');
    if (lb) { Sound.click(); setLang(lb.dataset.lang); c.innerHTML = settingsHTML(); c.querySelector(`[data-lang="${LANG}"]`).focus(); return; }
    if (sb) { setSound(sb.dataset.snd === '1'); c.innerHTML = settingsHTML(); c.querySelector(`[data-snd="${S.sound ? 1 : 0}"]`).focus(); Sound.click(); return; }
    if (e.target.closest('[data-help]')) { Sound.click(); showHelp(); return; }
    if (e.target.closest('[data-reset]')) { Sound.wrong(); askReset(c); return; }
    if (e.target.closest('[data-no]')) { Sound.click(); c.innerHTML = settingsHTML(); c.querySelector('[data-reset]').focus(); return; }
    if (e.target.closest('[data-yes]')) resetProgress();
  };
}
function askReset(c) {
  const box = c.querySelector('.resetbox');
  box.innerHTML = `<div class="confirm" role="alertdialog" aria-labelledby="sureT" aria-describedby="sureD">` +
    `<b id="sureT">${t('sureTitle')}</b><p id="sureD">${t('sureText')}</p>` +
    `<div class="row"><button class="btn sm" data-no>${t('cancel')}</button>` +
    `<button class="btn sm coral" data-yes><svg class="i"><use href="#i-reset"/></svg>${t('yesErase')}</button></div></div>`;
  box.querySelector('[data-no]').focus();
}
function resetProgress() {
  const before = JSON.parse(JSON.stringify(S));
  S = Object.assign(freshState(), { sound: S.sound, lang: S.lang, speed: S.speed, seenHelp: true });
  save(true);
  closeModal(true);
  showMap();
  Sound.pop();
  toast(t('erased'), t('undo'), () => {
    S = Object.assign(before, { view: 'map', sound: S.sound, lang: S.lang, speed: S.speed });
    save(true); showMap(); Sound.pop(); toast(t('restored'));
  });
}
function setSound(on) { S.sound = on; Sound.on = on; save(); updateHeader(); }
function setLang(l) {
  if (!LANGS[l]) return;
  LANG = l; S.lang = l; save();
  document.documentElement.lang = l;
  applyStatic();
  acRelabel();
  updateHeader();
  if (!$('#levelView').hidden && cur) {
    acClose();
    if (isStarter(cur, code().value) && code().value !== lt(cur, 'code')) setCode(lt(cur, 'code'), true);
    renderProblem(cur); renderTabs(-1); drawOut();
    if (!judging) relabelJudge();
  }
  else renderMap();
}
let toastTimer = 0;
function toast(msg, actLabel, act) {
  const el = $('#toast');
  el.innerHTML = `<span>${esc(msg)}</span>` + (actLabel ? `<button class="btn sm sun"><svg class="i"><use href="#i-reset"/></svg>${esc(actLabel)}</button>` : '');
  el.hidden = false;
  el.classList.remove('in'); void el.offsetWidth; el.classList.add('in');
  if (act) el.querySelector('button').onclick = () => { hideToast(); act(); };
  clearTimeout(toastTimer);
  toastTimer = setTimeout(hideToast, actLabel ? 10000 : 3500);
}
function hideToast() { clearTimeout(toastTimer); $('#toast').hidden = true; }

// ===================== Wiring & start-up =====================
function bindUI() {
  const ed = code();
  addEventListener('pointerdown', () => Sound.wake(), { once: true });
  $('#homeBtn').onclick = () => { Sound.click(); showMap(); };
  $('#mapBtn').onclick = () => { Sound.click(); showMap(true); };
  $('#bookBtn').onclick = () => { Sound.click(); showBook(); };
  $('#helpBtn').onclick = () => { Sound.click(); showHelp(); };
  $('#setBtn').onclick = () => { Sound.click(); showSettings(); };
  $('#langBtn').onclick = () => { setLang(LANG === 'en' ? 'vi' : 'en'); Sound.click(); };
  $('#soundBtn').onclick = () => { setSound(!S.sound); Sound.click(); };
  $('#continueBtn').onclick = () => { Sound.click(); const nx = nextLevel() || 1; if (isOpen(nx)) openLevel(nx); else gate(nx); };
  $('#pwBtn').onclick = () => { Sound.click(); passwordDialog(); };
  $('#wjump').addEventListener('click', e => {
    const b = e.target.closest('[data-w]');
    if (!b) return;
    Sound.click();
    const sec = $(`#world-${b.dataset.w}`);
    if (sec) sec.scrollIntoView({ block: 'start', behavior: FX.reduce ? 'auto' : 'smooth' });
  });
  $('#worlds').addEventListener('click', e => {
    const st = e.target.closest('.stone');
    if (!st) return;
    Sound.click();
    const id = +st.dataset.id;
    if (isOpen(id)) openLevel(id); else gate(id);
  });
  $('#prob').addEventListener('click', e => {
    const a = e.target.closest('[data-act]');
    if (!a) return;
    const act = a.dataset.act;
    if (act === 'map') { Sound.click(); showMap(true); }
    else if (act === 'hint') showHint();
    else if (act === 'prev') stepLevel(-1);
    else if (act === 'next') stepLevel(1);
    else if (act === 'watch') { Sound.click(); openPlayer(cur, +a.dataset.k); }
  });
  $('#dots').addEventListener('click', e => {
    const d = e.target.closest('.dot');
    if (!d || d.disabled) return;
    Sound.click();
    showTest(+d.dataset.k);
  });
  acInit();
  ed.addEventListener('input', onCodeInput);
  ed.addEventListener('keydown', onEditorKey);
  ed.addEventListener('blur', () => { lastSel = [ed.selectionStart, ed.selectionEnd]; });
  $('#keys').addEventListener('mousedown', e => e.preventDefault());
  $('#keys').addEventListener('click', keyBar);
  $('#runBtn').onclick = runCode;
  $('#submitBtn').onclick = submit;
  $('#resetBtn').onclick = resetCode;
  $('#sampleTabs').addEventListener('click', e => { const b = e.target.closest('[data-s]'); if (b) { Sound.click(); renderTabs(+b.dataset.s); } });
  $('#stdin').addEventListener('input', syncTabs);
  $('#modal').addEventListener('click', e => { if (e.target.id === 'modal' || e.target.closest('[data-close]')) { Sound.click(); closeModal(); } });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !$('#modal').hidden) { e.preventDefault(); closeModal(); return; }
    if (e.defaultPrevented || !(e.ctrlKey || e.metaKey) || e.key !== 'Enter') return;
    if ($('#levelView').hidden || !$('#modal').hidden) return;
    e.preventDefault();
    if (e.shiftKey) submit(); else runCode();
  });
  const relayout = () => requestAnimationFrame(() => { layoutStones(); drawPaths(); });
  if (window.ResizeObserver) new ResizeObserver(relayout).observe($('#worlds'));
  addEventListener('resize', relayout);
  const remeasure = () => { const w = chW; measureFont(); if (w !== chW) { refreshEditor(); acPlace(); } };
  addEventListener('resize', remeasure);
  const touch = matchMedia('(pointer: coarse)'); // the editor font grows on touch screens
  if (touch.addEventListener) touch.addEventListener('change', remeasure);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { measureFont(); refreshEditor(); drawPaths(); });
}
function start(hot) {
  S = loadState(hot);
  LANG = S.lang;
  document.documentElement.lang = LANG;
  Sound.on = S.sound;
  applyStatic();
  $('#brandBot').innerHTML = botSVG();
  $('#bannerBot').innerHTML = botSVG();
  $('#judgeBot').outerHTML = botSVG('', 'judgeBot');
  bindUI();
  acRelabel();
  measureFont();
  updateHeader();
  const L = KEY[S.cur];
  if (S.view === 'level' && L && isOpen(L.id)) openLevel(L.id); else showMap();
}
try { window.claude?.hot?.snapshot?.(() => S); } catch (e) { /* not running inside Claude */ }
window.claude?.hot?.ready ? window.claude.hot.ready(start) : start(window.claude?.hot?.data ?? {});
