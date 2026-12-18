
// ===================== Step-by-step examples player =====================
// Bit runs a correct program on one example and shows each step: the line, how Python works out the
// expression, what goes into memory, which input line is read and what is printed. Values fly where they go.
const solOf = k => unpack(SOLS[k]);
const PL = { L: null, k: 0, tc: null, tr: null, steps: [], states: [], at: 0, playing: false, busy: false, gen: 0, timer: 0, c: null, root: null };
const EMPTY_STATE = { mem: new Map(), out: '', used: 0 };

function openPlayer(L, k) {
  const tc = samples[k];
  if (!tc || !canWatch(L)) return;
  let tr;
  try { tr = PyMini.trace(solOf(L.k), tc.i); } catch (e) { tr = { status: 're' }; }
  // Before the level is solved, Bit's program stays secret: the player shows only what it reads and prints.
  Object.assign(PL, { L, k, tc, tr, playing: false, busy: false, at: 0, hide: !S.solved[L.k] });
  if (tr.status !== 'ok') {
    openModal({ html: closeX() + `<h2 id="mTitle">${t('plTitle', k + 1)}</h2><p>${t('plLong')}</p>`, focus: '[data-close]' });
    return;
  }
  while (tr.src.length && !tr.src[tr.src.length - 1].trim()) tr.src.pop();
  const steps = PL.hide ? tr.steps.filter(s => s.i || s.o).map(s => ({ k: s.i ? 'read' : 'print', i: s.i, o: s.o, io: true })) : tr.steps;
  PL.steps = [{ k: 'start' }, ...steps, { k: 'end' }];
  PL.states = [];
  const mem = new Map();
  let out = '', used = 0;
  for (const s of PL.steps) {
    if (s.v) for (const [n, x] of Object.entries(s.v)) mem.set(n, x);
    if (s.o) out += s.o;
    if (s.i) used = s.i[1];
    PL.states.push({ mem: new Map(mem), out, used });
  }
  const c = openModal({ html: playerHTML(), wide: true, focus: '[data-pl="play"]', onClose: stopPlayer });
  c.classList.add('player');
  PL.c = c; PL.root = c.querySelector('.pl');
  bindPlayer(c);
  show(0, true);
}
function stopPlayer() {
  PL.gen++; PL.playing = false; clearTimeout(PL.timer);
  document.querySelectorAll('.pl-fly').forEach(x => x.remove());
}
const plBtn = (act, icon, label, cls = '') => `<button class="btn sm ${cls}" data-pl="${act}" aria-label="${esc(label)}" title="${esc(label)}"><svg class="i"><use href="#${icon}"/></svg></button>`;
function playerHTML() {
  const n = PL.steps.length;
  return closeX() + `<h2 id="mTitle">${t('plTitle', PL.k + 1)}</h2><div class="pl${PL.hide ? ' pl-hidden' : ''}">` +
    (PL.hide ? `<section class="pl-code pl-secret"><h4>${t('plCode')}</h4>${lockSVG()}<p class="note">${t('plSecret')}</p></section>`
      : `<section class="pl-code"><h4>${t('plCode')}</h4>` +
        `<ol class="pl-src">${PL.tr.src.map(l => `<li><span>${highlight(l) || ' '}</span></li>`).join('')}</ol></section>`) +
    `<section class="pl-card" aria-live="polite"></section>` +
    `<div class="pl-board">` +
    `<section class="pl-box pl-in"><h4>${t('plIn')}</h4><ol class="tape"></ol></section>` +
    (PL.hide ? '' : `<section class="pl-box pl-mem"><h4>${t('plMem')} <small>${t('plMemSub')}</small></h4><div class="vars"></div></section>`) +
    `<section class="pl-box pl-out"><h4>${t('plOut')}</h4><ol class="tape"></ol></section></div>` +
    `<p class="note pl-keys">${t('plKeys')}</p>` +
    `<div class="pl-ctrl">` + plBtn('restart', 'i-reset', t('plRestart')) + plBtn('prev', 'i-prev', t('plPrev')) +
    `<button class="btn sm sun pl-play" data-pl="play" aria-pressed="false"></button>` + plBtn('next', 'i-next', t('plNext')) +
    `<input class="pl-range" type="range" min="0" max="${n - 1}" value="0" aria-label="${esc(t('plSlider'))}">` +
    `<span class="pl-count" aria-live="off"></span>` +
    `<div class="seg pl-speed" role="group" aria-label="${esc(t('plSpeed'))}">` +
    [0.5, 1, 2].map(x => `<button class="segb${S.speed === x ? ' on' : ''}" data-speed="${x}" aria-pressed="${S.speed === x}">${x}×</button>`).join('') +
    `</div></div></div>`;
}
function bindPlayer(c) {
  setPlayLabel();
  c.onclick = e => {
    const b = e.target.closest('[data-pl]'), sp = e.target.closest('[data-speed]');
    if (sp) {
      S.speed = +sp.dataset.speed; save();
      c.querySelectorAll('[data-speed]').forEach(x => { const on = +x.dataset.speed === S.speed; x.classList.toggle('on', on); x.setAttribute('aria-pressed', on); });
      Sound.click();
      return;
    }
    if (!b) return;
    const act = b.dataset.pl;
    if (act === 'play') togglePlay();
    else if (act === 'next') { pausePlay(); show(PL.at + 1, true); }
    else if (act === 'prev') { pausePlay(); show(PL.at - 1, false); }
    else if (act === 'restart') { show(0, true); }
  };
  c.querySelector('.pl-range').addEventListener('input', e => { pausePlay(); show(+e.target.value, false); });
  c.onkeydown = e => {
    if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return;
    const onRange = e.target.closest && e.target.closest('input[type=range]');
    if (e.key === 'ArrowRight' && !onRange) { e.preventDefault(); pausePlay(); show(PL.at + 1, true); }
    else if (e.key === 'ArrowLeft' && !onRange) { e.preventDefault(); pausePlay(); show(PL.at - 1, false); }
    else if (e.key === ' ' && !(e.target.closest && e.target.closest('button, input'))) { e.preventDefault(); togglePlay(); }
  };
}
function setPlayLabel() {
  const b = PL.c && PL.c.querySelector('[data-pl="play"]');
  if (!b) return;
  const lab = PL.playing ? t('plPause') : t('plPlay');
  b.innerHTML = `<svg class="i"><use href="#${PL.playing ? 'i-pause' : 'i-play'}"/></svg><span>${lab}</span>`;
  b.setAttribute('aria-pressed', PL.playing);
}
function pausePlay() { if (PL.playing) { PL.playing = false; clearTimeout(PL.timer); setPlayLabel(); } }
function togglePlay() {
  Sound.click();
  if (PL.playing) { pausePlay(); return; }
  PL.playing = true; setPlayLabel();
  if (PL.at >= PL.steps.length - 1) show(0, true);
  else if (!PL.busy) show(PL.at + 1, true);
}
const holdMs = s => (s.k === 'end' ? 0 : s.k === 'start' ? 2200 : 1500);
function show(j, anim) {
  j = Math.max(0, Math.min(PL.steps.length - 1, j));
  PL.gen++; clearTimeout(PL.timer);
  document.querySelectorAll('.pl-fly').forEach(x => x.remove());
  PL.at = j;
  const moving = anim && !FX.reduce, g = PL.gen;
  renderStep(j, moving);
  PL.busy = true;
  (moving ? animateStep(j, g) : Promise.resolve()).then(() => {
    if (g !== PL.gen || !PL.root.isConnected) return;
    PL.busy = false;
    if (!moving && anim) Sound.pop();
    if (j === PL.steps.length - 1) { if (anim) Sound.star(2); if (PL.playing) { PL.playing = false; setPlayLabel(); } return; }
    if (PL.playing) PL.timer = setTimeout(() => { if (g === PL.gen && PL.playing) show(j + 1, true); }, holdMs(PL.steps[j]) / S.speed);
  });
}

// ----- what the step card says -----
const outLinesOf = s => { const a = s.split('\n'); if (a[a.length - 1] === '') a.pop(); return a; };
function capOf(s, j) {
  const C = (key, ...a) => t2('plCap', key, ...a), pv = j ? PL.states[j - 1] : EMPTY_STATE, now = PL.states[j];
  const and = LANG === 'vi' ? 'và' : 'and';
  const vlist = () => andList(Object.entries(s.v || {}).map(([n, [v]]) => C('isVal', esc(n), esc(v))), and);
  const valOf = (m, n) => (m.get(n) || ['?'])[0];
  if (s.io) { // the secret-program mode: only what is read and printed
    const read = s.i ? C('hRead', Array.from({ length: s.i[1] - s.i[0] }, (_, x) => s.i[0] + x + 1), esc(PL.tr.lines.slice(s.i[0], s.i[1]).join(' · '))) : '';
    const o = (s.o || '').replace(/\n$/, '');
    return read + (s.o ? (read ? ' ' : '') + (o ? C('hPrint', esc(o)) : C('printEmpty')) : '');
  }
  switch (s.k) {
    case 'start': return C('start', PL.tr.lines.length);
    case 'read': {
      const names = Object.keys(s.v || {}), lines = [];
      for (let x = s.i[0]; x < s.i[1]; x++) lines.push(x + 1);
      if (names.length === 1 && lines.length === 1) {
        const [val, type] = s.v[names[0]], text = esc(PL.tr.lines[s.i[0]]);
        if (type === 'int' && /^int\(/.test((s.st || [''])[0])) return C('readInt', lines[0], text, esc(names[0]), esc(val));
        if (type === 'str') return C('readStr', lines[0], text, esc(names[0]));
      }
      return C('readAny', lines, names.length ? C('now', vlist()) : '');
    }
    case 'set': {
      const names = Object.keys(s.v || {});
      if (names.length > 1) return C('setMany', names.map(n => `<b>${esc(n)}</b>`)) + ' ' + C('now', vlist());
      const name = names[0] || s.tgt, val = valOf(now.mem, name);
      if ((s.st || []).length === 1 && !pv.mem.has(name)) return C('start1', esc(name), esc(val));
      // the long explanation once, then just the new value
      const first = PL.steps.findIndex(x => x.k === 'set' && (x.st || []).length > 1) === j;
      return first ? C('setOne', esc(name), esc(val)) : C('now', C('isVal', esc(name), esc(val)));
    }
    case 'aug': return C('aug', esc(s.tgt), esc(s.old || valOf(pv.mem, s.tgt)), esc(valOf(now.mem, s.tgt)));
    case 'if': case 'elif':
      return C(s.res ? (s.k === 'if' ? 'ifT' : 'elifT') : s.next === 'elif' ? 'ifFelif' : s.next === 'else' ? 'ifFelse' : 'ifF');
    case 'else': return C('else');
    case 'while': return s.res ? C('whileT', s.it - 1) : C('whileF');
    case 'for': return C('for', s.it - 1, s.tot, esc(s.tgt), esc(s.val));
    case 'forend': return C('forend');
    case 'skip': return C('skip', s.n);
    case 'print': { const o = (s.o || '').replace(/\n$/, ''); return o ? C('print', esc(o), s.na > 1) : C('printEmpty'); }
    case 'import': return C('import', esc(s.mod));
    case 'break': case 'continue': case 'pass': case 'expr': return C(s.k);
    case 'end': { const o = PL.tr.out.trim(); return o ? C('end', esc(o.length > 60 ? o.slice(0, 60) + '…' : o)) : C('endEmpty'); }
  }
  return '';
}
const codeChip = x => `<code>${highlight(x)}</code>`;
// The rows under the code line: how the expression is worked out. Its first stage is the code line
// itself, so the rows start from the next one (except for +=, which first becomes x = x + ...).
function rowsHTML(s) {
  const st = s.st || [], rows = [], arrow = '<span class="pre">→</span>';
  if (s.k === 'aug') {
    st.forEach((x, i) => rows.push(`<li><span class="pre">${i ? '=' : esc(s.tgt) + ' ='}</span>${codeChip(x)}</li>`));
  } else if (s.k === 'set' || s.k === 'read') {
    st.slice(1).forEach(x => rows.push(`<li><span class="pre">=</span>${codeChip(x)}</li>`));
  } else if (s.k === 'if' || s.k === 'elif' || s.k === 'while') {
    // the last stage, True or False, becomes the badge
    const work = st.slice(1);
    if (/^(True|False)$/.test(work[work.length - 1] || '')) work.pop();
    work.forEach(x => rows.push(`<li>${arrow}${codeChip(x)}</li>`));
    rows.push(`<li class="res">${arrow}<b class="pl-badge ${s.res ? 'yes' : 'no'}">${s.res ? t('plTrue') : t('plFalse')}</b></li>`);
  } else if (s.k === 'for') {
    st.slice(1).forEach(x => rows.push(`<li>${arrow}${codeChip(x)}</li>`));
    rows.push(`<li class="asg">${arrow}${codeChip(`${s.tgt} = ${s.val}`)}</li>`);
  } else if (s.k === 'skip') {
    rows.push(`<li class="skip"><span class="ff" aria-hidden="true">⏩</span><b>× ${s.n}</b></li>`);
  } else st.slice(1).forEach(x => rows.push(`<li>${arrow}${codeChip(x)}</li>`));
  return rows.length ? `<ol class="pl-stages">${rows.join('')}</ol>` : '';
}
function cardHTML(s, j) {
  const src = s.ln ? PL.tr.src[s.ln - 1] || '' : '';
  let html = `<div class="pl-head"><span class="pl-kind k-${s.k}">${esc(t2('plKind', s.k))}</span>` +
    (s.ln ? `<span class="pl-ln">${t('plLine', s.ln)}</span>` : '') + `</div>` +
    (src ? `<pre class="pl-line">${highlight(src.trim())}</pre>` : '') + rowsHTML(s) + `<p class="pl-cap">${capOf(s, j)}</p>`;
  if (s.k === 'end') {
    const box = (lab, txt) => `<div><span>${lab}</span><pre>${esc(txt.replace(/\n$/, '')) || `<i>${t('plNoOut')}</i>`}</pre></div>`;
    const why = testWhy(PL.tc);
    html += `<div class="pl-final">${box(t('plOut'), PL.tr.out)}${box(t('plExpected'), PL.tc.o)}</div>` +
      (why ? `<p class="whyt"><b>${t('whyQ')}</b> ${esc(why)}</p>` : '') + `<p class="note" style="margin:0">${t(PL.hide ? 'plNoteSecret' : 'plNote')}</p>`;
  }
  return html;
}

// ----- drawing a step: the card, the code, the two tapes and the memory -----
function renderStep(j, moving) {
  const c = PL.c, s = PL.steps[j], st = PL.states[j], pv = j ? PL.states[j - 1] : EMPTY_STATE;
  const card = c.querySelector('.pl-card');
  card.innerHTML = cardHTML(s, j);
  card.classList.remove('in'); void card.offsetWidth; card.classList.add('in');
  // the program, with the line Bit is on
  const box = c.querySelector('.pl-code');
  c.querySelectorAll('.pl-src li').forEach((li, x) => li.classList.toggle('cur', x + 1 === s.ln));
  const li = s.ln && c.querySelectorAll('.pl-src li')[s.ln - 1];
  if (li && box && box.scrollHeight > box.clientHeight) {
    const top = li.offsetTop - box.clientHeight / 2 + li.offsetHeight / 2;
    box.scrollTo({ top: Math.max(0, top), behavior: moving ? 'smooth' : 'auto' });
  }
  // the input tape: lines already read, the line being read now, the next one
  const reading = s.i || [-1, -1], lines = PL.tr.lines;
  c.querySelector('.pl-in .tape').innerHTML = lines.length ? lines.map((line, x) => {
    const now = x >= reading[0] && x < reading[1], used = !now && x < st.used, next = !now && x === st.used && s.k !== 'end';
    const tag = now ? '<em>input()</em>' : used ? `<em>✓ ${t('plRead')}</em>` : next ? `<em>${t('plNextLine')}</em>` : '';
    return `<li class="${now ? 'now' : used ? 'used' : next ? 'next' : ''}"><span class="n">${x + 1}</span><code>${esc(line) || '&nbsp;'}</code>${tag}</li>`;
  }).join('') : '<li class="none">—</li>';
  // memory: a new variable appears when its value lands; a changed one shows its old value until then
  const ch = s.v || {};
  const vars = [...st.mem].map(([n, [v, ty]]) => {
    const isNew = n in ch && !pv.mem.has(n), isChg = n in ch && pv.mem.has(n);
    const shown = moving && isChg ? pv.mem.get(n)[0] : v;
    const cls = isNew ? (moving ? ' new wait' : ' new') : isChg ? (moving ? ' chg-wait' : ' chg') : '';
    return `<div class="var${cls}" data-n="${esc(n)}"><b>${esc(n)}</b><span>${esc(shown)}</span><small>${esc(ty)}</small></div>`;
  });
  const varBox = c.querySelector('.vars');
  if (varBox) varBox.innerHTML = vars.length ? vars.join('') : `<p class="note pl-empty">${t('plMemEmpty')}</p>`;
  // the output tape
  const outs = outLinesOf(st.out), before = j ? outLinesOf(pv.out).length : 0;
  c.querySelector('.pl-out .tape').innerHTML = outs.length ? outs.map((l, x) => {
    const fresh = s.o && x >= Math.min(before, outs.length - 1) && (x >= before || !pv.out.endsWith('\n'));
    return `<li class="${fresh ? (moving ? 'new wait' : 'new') : ''}"><code>${esc(l) || '&nbsp;'}</code></li>`;
  }).join('') : `<li class="none">${t('plOutEmpty')}</li>`;
  // controls
  c.querySelector('.pl-range').value = j;
  c.querySelector('.pl-count').textContent = t('plStep', j + 1, PL.steps.length);
  c.querySelector('[data-pl="prev"]').disabled = j === 0;
  c.querySelector('[data-pl="restart"]').disabled = j === 0;
  c.querySelector('[data-pl="next"]').disabled = j === PL.steps.length - 1;
  if (moving) {
    card.querySelectorAll('.pl-stages li').forEach(r => r.classList.add('wait'));
    const cap = card.querySelector('.pl-cap');
    if (cap) cap.classList.add('wait');
    card.querySelectorAll('.pl-final, .whyt, .pl-card > .note').forEach(x => x.classList.add('wait'));
  }
}

// ----- the animation of one step -----
const plWait = ms => new Promise(r => setTimeout(r, ms / S.speed));
function fly(from, to, text) {
  if (!from || !to) return Promise.resolve();
  const a = from.getBoundingClientRect(), b = to.getBoundingClientRect();
  if (!a.width || !b.width) return Promise.resolve();
  const chip = document.createElement('div');
  chip.className = 'pl-fly';
  chip.textContent = text.length > 26 ? text.slice(0, 25) + '…' : text;
  document.body.append(chip);
  const w = chip.offsetWidth, h = chip.offsetHeight;
  const x0 = a.left + a.width / 2 - w / 2, y0 = a.top + a.height / 2 - h / 2, x1 = b.left + b.width / 2 - w / 2, y1 = b.top + b.height / 2 - h / 2;
  const lift = Math.min(y0, y1) - 34;
  const an = chip.animate([
    { transform: `translate(${x0}px,${y0}px) scale(.6)`, opacity: 0 },
    { transform: `translate(${x0}px,${y0}px) scale(1.1)`, opacity: 1, offset: 0.18 },
    { transform: `translate(${(x0 + x1) / 2}px,${lift}px) scale(1.12)`, opacity: 1, offset: 0.58 },
    { transform: `translate(${x1}px,${y1}px) scale(1)`, opacity: 1 },
  ], { duration: 780 / S.speed, easing: 'ease-in-out', fill: 'forwards' });
  return an.finished.then(() => chip.remove(), () => chip.remove());
}
const reveal = el => { if (el) { el.classList.remove('wait'); el.classList.add('pl-pop'); } };
async function animateStep(j, g) {
  const c = PL.c, s = PL.steps[j], card = c.querySelector('.pl-card');
  const ok = () => g === PL.gen && PL.root.isConnected;
  const rows = [...card.querySelectorAll('.pl-stages li')];
  await plWait(380); if (!ok()) return;
  // reading: the input line flies into the expression, where input() was
  if (s.k === 'read' && s.i) {
    const from = c.querySelectorAll('.pl-in .tape li')[s.i[0]];
    if (from) from.classList.add('pulse');
    Sound.pop();
    await plWait(450); if (!ok()) return;
    const to = rows[0] ? rows[0].querySelector('code') : s.io ? card.querySelector('.pl-head') : null;
    if (to) {
      await fly(from && from.querySelector('code'), to, PL.tr.lines[s.i[0]] || '');
      if (!ok()) return;
    }
  }
  // the stages of working out the expression, one at a time
  for (let x = 0; x < rows.length; x++) {
    reveal(rows[x]);
    if (rows[x].classList.contains('res')) Sound.pop(); else Sound.key();
    await plWait(rows[x].classList.contains('res') ? 500 : 650); if (!ok()) return;
  }
  // the value lands in memory, the printed text lands on the output tape
  const lastRow = rows[rows.length - 1], lastCode = lastRow && (lastRow.querySelector('code') || lastRow);
  const landing = [];
  for (const [n, [v]] of Object.entries(s.v || {})) {
    const box = [...c.querySelectorAll('.var')].find(x => x.dataset.n === n);
    if (!box) continue;
    const from = s.k === 'skip' ? card.querySelector('.pl-stages') : lastCode || card.querySelector('.pl-line');
    landing.push(fly(from, box, v).then(() => {
      if (!ok()) return;
      box.querySelector('span').textContent = v;
      box.classList.remove('wait', 'chg-wait');
      box.classList.add(box.classList.contains('new') ? 'pl-pop' : 'chg');
    }));
    if (s.k === 'skip') await plWait(120);
  }
  const newOut = [...c.querySelectorAll('.pl-out .tape li.new')];
  if (newOut.length) {
    const from = lastCode || card.querySelector('.pl-line') || card.querySelector('.pl-head');
    landing.push(fly(from, newOut[0], (s.o || '').replace(/\n$/, '')).then(() => { if (ok()) newOut.forEach(reveal); }));
  }
  if (landing.length) { await Promise.all(landing); if (!ok()) return; Sound.pop(); }
  c.querySelectorAll('.pl-in .tape li.pulse').forEach(x => x.classList.remove('pulse'));
  // the caption, and at the end the comparison with the expected output
  reveal(card.querySelector('.pl-cap'));
  for (const x of card.querySelectorAll('.pl-final, .whyt, .pl-card > .note')) { await plWait(220); if (!ok()) return; reveal(x); }
  await plWait(200);
}
