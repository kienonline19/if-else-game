
// ===================== Sound effects (synthesised with Web Audio, no files) =====================
const Sound = (() => {
  let ac = null, master = null, on = true;
  function ctx() {
    if (!on) return null;
    try {
      if (!ac) {
        const C = window.AudioContext || window.webkitAudioContext;
        if (!C) return null;
        ac = new C(); master = ac.createGain(); master.gain.value = 0.55; master.connect(ac.destination);
      }
      if (ac.state === 'suspended') ac.resume();
    } catch (e) { return null; }
    return ac;
  }
  function tone(f, dur, { type = 'sine', vol = 0.22, at = 0, to = null } = {}) {
    const a = ctx(); if (!a) return;
    const t = a.currentTime + at, o = a.createOscillator(), g = a.createGain();
    o.type = type; o.frequency.setValueAtTime(f, t);
    if (to) o.frequency.exponentialRampToValueAtTime(to, t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(master); o.start(t); o.stop(t + dur + 0.05);
  }
  function noise(dur, { vol = 0.15, at = 0, from = 400, to = 2800 } = {}) {
    const a = ctx(); if (!a) return;
    const t = a.currentTime + at, len = Math.floor(a.sampleRate * dur);
    const buf = a.createBuffer(1, len, a.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    const src = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain();
    src.buffer = buf; f.type = 'bandpass'; f.Q.value = 1.4;
    f.frequency.setValueAtTime(from, t); f.frequency.exponentialRampToValueAtTime(to, t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + dur * 0.3); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(f); f.connect(g); g.connect(master); src.start(t); src.stop(t + dur);
  }
  const SCALE = [523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1174.66, 1318.51, 1567.98, 1760, 2093];
  return {
    get on() { return on; },
    set on(v) { on = !!v; },
    wake() { ctx(); },
    click() { tone(720, 0.06, { type: 'triangle', vol: 0.13 }); },
    pop() { tone(480, 0.14, { vol: 0.18, to: 1150 }); },
    run() { noise(0.32, { vol: 0.14, from: 300, to: 2600 }); tone(330, 0.2, { type: 'triangle', vol: 0.09, to: 700 }); },
    pass(i) { const f = SCALE[Math.min(i, SCALE.length - 1)]; tone(f, 0.13, { type: 'triangle', vol: 0.18 }); tone(f * 2, 0.09, { vol: 0.05, at: 0.03 }); },
    fail() { tone(311, 0.16, { type: 'square', vol: 0.1 }); tone(233, 0.34, { type: 'square', vol: 0.1, at: 0.15, to: 140 }); },
    error() { tone(150, 0.35, { type: 'sawtooth', vol: 0.12, to: 70 }); noise(0.2, { vol: 0.08, from: 220, to: 120 }); },
    win() {
      [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => tone(f, 0.2, { type: 'triangle', vol: 0.2, at: i * 0.11 }));
      tone(1318.5, 0.5, { vol: 0.13, at: 0.46 }); tone(1567.98, 0.7, { vol: 0.11, at: 0.58 });
    },
    star(i) { tone(880 * Math.pow(1.26, i), 0.28, { vol: 0.16, to: 1760 * Math.pow(1.26, i) }); },
    unlock() { tone(260, 0.05, { type: 'square', vol: 0.13 }); tone(390, 0.05, { type: 'square', vol: 0.13, at: 0.07 }); tone(1046.5, 0.45, { vol: 0.17, at: 0.16, to: 1568 }); },
    wrong() { tone(392, 0.12, { type: 'square', vol: 0.11 }); tone(294, 0.26, { type: 'square', vol: 0.11, at: 0.13 }); },
    key() { tone(1500 + Math.random() * 500, 0.025, { type: 'square', vol: 0.035 }); },
    fanfare() {
      [[523.25, 0], [523.25, 0.15], [523.25, 0.3], [659.25, 0.45], [783.99, 0.75], [659.25, 1], [783.99, 1.15], [1046.5, 1.4]]
        .forEach(([f, t]) => tone(f, 0.24, { type: 'triangle', vol: 0.2, at: t }));
      [1046.5, 1318.5, 1568].forEach((f, i) => tone(f, 1.3, { vol: 0.09, at: 1.45 + i * 0.03 }));
    },
  };
})();

// ===================== Visual effects: confetti, fireworks, shake =====================
const FX = (() => {
  const cv = document.getElementById('fx'), g = cv.getContext('2d');
  const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const COLORS = ['#ffd23f', '#ff5d73', '#3ddc84', '#2bb6e8', '#ff9a4d', '#b38cff', '#ffffff'];
  let parts = [], raf = 0, dpr = 1, last = 0, left = 0;
  // The canvas covers the whole page, so it is there only while something flies: the browser has less to draw.
  function size() { dpr = Math.min(2, window.devicePixelRatio || 1); cv.width = innerWidth * dpr; cv.height = innerHeight * dpr; }
  addEventListener('resize', () => { if (raf) size(); });
  function add(x, y, n, spread, power, o = {}) {
    if (reduce) return;
    for (let i = 0; i < n; i++) {
      const a = (o.angle ?? -Math.PI / 2) + (Math.random() - 0.5) * spread, v = power * (0.45 + Math.random() * 0.75);
      const r = Math.random();
      parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, g: o.g ?? 0.3, drag: o.drag ?? 0.985,
        w: 6 + Math.random() * 7, h: 4 + Math.random() * 5, rot: Math.random() * 6, vr: (Math.random() - 0.5) * 0.35,
        c: o.color || COLORS[(Math.random() * COLORS.length) | 0], life: o.life ?? 150 + Math.random() * 70,
        shape: o.shape || (r < 0.25 ? 'star' : r < 0.55 ? 'dot' : 'rect') });
    }
    if (raf) return;
    cv.hidden = false; size(); last = 0; left = 17;
    raf = requestAnimationFrame(step);
  }
  function star(r) {
    g.beginPath();
    for (let i = 0; i < 10; i++) { const rad = i % 2 ? r * 0.45 : r, a = (i * Math.PI) / 5 - Math.PI / 2; g.lineTo(Math.cos(a) * rad, Math.sin(a) * rad); }
    g.closePath(); g.fill();
  }
  function step(now) {
    // They move 60 times a second, however many pictures the screen shows. After a pause they go on where they were.
    if (last) left = Math.min(left + now - last, 70);
    for (last = now; left >= 16; left -= 16.67) for (const p of parts) { p.vx *= p.drag; p.vy = p.vy * p.drag + p.g; p.x += p.vx; p.y += p.vy; p.rot += p.vr; p.life--; }
    parts = parts.filter(p => p.life > 0 && p.y < innerHeight + 40);
    g.clearRect(0, 0, cv.width, cv.height);
    for (const p of parts) {
      g.save();
      g.globalAlpha = Math.min(1, p.life / 40);
      g.translate(p.x * dpr, p.y * dpr); g.scale(dpr, dpr); g.rotate(p.rot); g.fillStyle = p.c;
      if (p.shape === 'dot') { g.beginPath(); g.arc(0, 0, p.h / 1.5, 0, 7); g.fill(); }
      else if (p.shape === 'star') star(p.w * 0.85);
      else g.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      g.restore();
    }
    raf = parts.length ? requestAnimationFrame(step) : 0;
    if (!raf) { cv.hidden = true; cv.width = cv.height = 0; }
  }
  return {
    reduce,
    confetti() {
      add(innerWidth * 0.15, innerHeight * 0.8, 90, 1.0, 18, { angle: -Math.PI / 2 + 0.45 });
      add(innerWidth * 0.85, innerHeight * 0.8, 90, 1.0, 18, { angle: -Math.PI / 2 - 0.45 });
    },
    burst(x, y, n = 46) { add(x, y, n, Math.PI * 2, 7, { g: 0.12, life: 70 }); },
    fireworks(times = 7) {
      for (let i = 0; i < times; i++) setTimeout(() => {
        const x = innerWidth * (0.15 + Math.random() * 0.7), y = innerHeight * (0.15 + Math.random() * 0.35);
        add(x, y, 70, Math.PI * 2, 8, { g: 0.07, drag: 0.97, life: 95, color: COLORS[i % COLORS.length], shape: 'dot' });
        Sound.pop();
      }, i * 380);
    },
    shake(el) { if (!el) return; el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake'); },
  };
})();
const sleep = ms => new Promise(r => setTimeout(r, ms));
