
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
