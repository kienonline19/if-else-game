// The pictures of the site: the floating islands, the sea and the clouds.   node tools/art.js [names]
// Nobody drew them by hand. An island is a small 3D model of flat shapes, lit by the sun (with its shadows), the sky and
// the light that comes back from the sea, seen from above at an angle, and written as a list of flat shapes in an SVG file.
// The same models give the same files every time. They go to tools/art.
// The site shows bitmaps of them, which a browser without a window makes here (see browser.js): a drawing is about a thousand shapes,
// and the browser of a player would draw all of them again whenever something moves near an island. build.js puts the bitmaps in css/img.
const fs = require('fs'), path = require('path');
const { sin, cos, PI, abs, min, max, floor, round, sqrt, hypot, atan2 } = Math, TAU = 2 * PI;

// ===================== Numbers, vectors, colours =====================
const rng = seed => () => { seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]], sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], mul = (a, k) => [a[0] * k, a[1] * k, a[2] * k];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const norm = a => mul(a, 1 / (hypot(...a) || 1)), mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t), clamp = (v, a = 0, b = 1) => min(b, max(a, v));
const lin = s => typeof s === 'string' ? [1, 3, 5].map(i => (parseInt(s.slice(i, i + 2), 16) / 255) ** 2.2) : s; // a colour as amounts of light
const hex = c => '#' + c.map(v => round(clamp(v) ** (1 / 2.2) * 255).toString(16).padStart(2, '0')).join('');
const centre = p => mul(p.reduce(add), 1 / p.length);
function normal(p) { let n = [0, 0, 0]; for (let i = 0; i < p.length; i++) n = add(n, cross(sub(p[i], p[0]), sub(p[(i + 1) % p.length], p[0]))); return norm(n); }
// Smooth noise from -1 to 1.
function noise(seed) {
  const h = (i, j) => { let n = Math.imul(i, 374761393) + Math.imul(j, 668265263) + Math.imul(seed, 1274126177) | 0; n = Math.imul(n ^ n >>> 13, 1274126177); return ((n ^ n >>> 16) >>> 0) / 2147483648 - 1; };
  return (x, y) => { const i = floor(x), j = floor(y), s = t => t * t * (3 - 2 * t), u = s(x - i), v = s(y - j), l = (a, b, t) => a + (b - a) * t; return l(l(h(i, j), h(i + 1, j), u), l(h(i, j + 1), h(i + 1, j + 1), u), v); };
}

// ===================== Shapes: lists of faces { p: points, counter-clockwise from outside; c: colour } =====================
// two: seen from both sides. glow: how much light it gives itself.
const F = (p, c, o) => ({ p, c, ...o });
const put = (fs, at = [0, 0, 0], turn = 0, k = 1) => { const a = cos(turn), b = sin(turn), s = Array.isArray(k) ? k : [k, k, k]; return fs.map(f => ({ ...f, p: f.p.map(([x, y, z]) => { x *= s[0]; y *= s[1]; return [x * a - y * b + at[0], x * b + y * a + at[1], z * s[2] + at[2]]; }) })); };
const lean = (fs, ang, dir = 0) => { const c = cos(ang), s = sin(ang), d = [cos(dir), sin(dir)]; return fs.map(f => ({ ...f, p: f.p.map(([x, y, z]) => { const u = x * d[0] + y * d[1], v = -x * d[1] + y * d[0], u2 = u * c + z * s, z2 = -u * s + z * c; return [u2 * d[0] - v * d[1], u2 * d[1] + v * d[0], z2]; }) })); };
const ring = (n, r, z, a0 = 0) => Array.from({ length: n }, (_, i) => [r * cos(a0 + i / n * TAU), r * sin(a0 + i / n * TAU), z]);
// A turned shape: prof is a list of [radius, height, colour of the band that starts here].
function lathe(n, prof, c, { a0 = PI / n, cap = c, ...o } = {}) {
  const out = [], rs = prof.map(([r, z]) => r > 1e-6 ? ring(n, r, z, a0) : null);
  for (let i = 0; i + 1 < prof.length; i++) for (let j = 0; j < n; j++) {
    const k = (j + 1) % n, A = rs[i], B = rs[i + 1], col = prof[i][2] || c;
    if (A && B) out.push(F([A[j], A[k], B[k], B[j]], col, o));
    else if (A) out.push(F([A[j], A[k], [0, 0, prof[i + 1][1]]], col, o));
    else if (B) out.push(F([[0, 0, prof[i][1]], B[k], B[j]], col, o));
  }
  if (rs[0]) out.push(F([...rs[0]].reverse(), prof[0][2] || c, o));
  if (rs[rs.length - 1]) out.push(F(rs[rs.length - 1], cap, o));
  return out;
}
// A flat shape pulled up from z0 to z1.
const prism = (q, z0, z1, c, cap = c) => [...q.map((a, i) => { const b = q[(i + 1) % q.length]; return F([[...a, z0], [...b, z0], [...b, z1], [...a, z1]], c); }), F(q.map(a => [...a, z1]), cap), F([...q].reverse().map(a => [...a, z0]), c)];
const box = (w, d, h, c, cap) => prism([[-w / 2, -d / 2], [w / 2, -d / 2], [w / 2, d / 2], [-w / 2, d / 2]], 0, h, c, cap);
// A house roof along x, and a lying tube between two points.
const gable = (w, d, h, c, end = c) => { const a = [-w / 2, -d / 2, 0], b = [w / 2, -d / 2, 0], e = [w / 2, d / 2, 0], g = [-w / 2, d / 2, 0], t = [-w / 2, 0, h], u = [w / 2, 0, h]; return [F([a, b, u, t], c), F([e, g, t, u], c), F([b, e, u], end), F([g, a, t], end), F([a, g, e, b], end)]; };
function tube(a, b, r, r2, n, c) {
  const d = norm(sub(b, a)), u = norm(cross(d, abs(d[2]) > .9 ? [1, 0, 0] : [0, 0, 1])), v = cross(d, u), at = (p, k) => Array.from({ length: n }, (_, i) => add(p, add(mul(u, k * cos(i / n * TAU)), mul(v, k * sin(i / n * TAU)))));
  const A = at(a, r), B = at(b, r2);
  return [...A.map((p, i) => F([p, A[(i + 1) % n], B[(i + 1) % n], B[i]], c)), F(B, c), F([...A].reverse(), c)];
}
// A lump: a ball of triangles, knocked about.
function blob(r, c, { detail = 1, jit = .12, sq = [1, 1, 1], R = Math.random, ...o } = {}) {
  const t = (1 + sqrt(5)) / 2, V = [[-1, t, 0], [1, t, 0], [-1, -t, 0], [1, -t, 0], [0, -1, t], [0, 1, t], [0, -1, -t], [0, 1, -t], [t, 0, -1], [t, 0, 1], [-t, 0, -1], [-t, 0, 1]].map(norm);
  let T = [[0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11], [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8], [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9], [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1]];
  for (let i = 0; i < detail; i++) { const m = new Map(), mid = (a, b) => { const k = a < b ? a + ',' + b : b + ',' + a; if (!m.has(k)) { m.set(k, V.length); V.push(norm(add(V[a], V[b]))); } return m.get(k); }; T = T.flatMap(([a, b, d]) => { const x = mid(a, b), y = mid(b, d), z = mid(d, a); return [[a, x, z], [b, y, x], [d, z, y], [x, y, z]]; }); }
  const P = V.map(v => { const k = r * (1 + jit * (R() * 2 - 1)); return [v[0] * k * sq[0], v[1] * k * sq[1], v[2] * k * sq[2]]; });
  return T.map(q => F(q.map(i => P[i]), c, o));
}
// Triangles between points on the ground (Delaunay's way: no point lies inside the circle around a triangle).
function triangles(P) {
  const big = 1e3, Q = [...P, [-big, -big], [big, -big], [0, big]], n = P.length, circle = (a, b, c) => { const [A, B, C] = [Q[a], Q[b], Q[c]], d = 2 * (A[0] * (B[1] - C[1]) + B[0] * (C[1] - A[1]) + C[0] * (A[1] - B[1])), s = p => p[0] * p[0] + p[1] * p[1];
    const x = (s(A) * (B[1] - C[1]) + s(B) * (C[1] - A[1]) + s(C) * (A[1] - B[1])) / d, y = (s(A) * (C[0] - B[0]) + s(B) * (A[0] - C[0]) + s(C) * (B[0] - A[0])) / d; return { t: [a, b, c], x, y, r: (A[0] - x) ** 2 + (A[1] - y) ** 2 }; };
  let T = [circle(n, n + 1, n + 2)];
  for (let i = 0; i < n; i++) {
    const [x, y] = Q[i], bad = T.filter(t => (t.x - x) ** 2 + (t.y - y) ** 2 < t.r - 1e-9), edges = new Map();
    for (const { t } of bad) for (let k = 0; k < 3; k++) { const e = [t[k], t[(k + 1) % 3]], b = e[1] + ',' + e[0]; if (edges.has(b)) edges.delete(b); else edges.set(e + '', e); }
    T = T.filter(t => !bad.includes(t));
    for (const [a, b] of edges.values()) T.push(circle(a, b, i));
  }
  return T.map(t => t.t).filter(t => t.every(i => i < n)).map(([a, b, c]) => (P[b][0] - P[a][0]) * (P[c][1] - P[a][1]) - (P[b][1] - P[a][1]) * (P[c][0] - P[a][0]) > 0 ? [a, b, c] : [a, c, b]);
}
const inside = (q, x, y) => { let r = false; for (let i = 0, j = q.length - 1; i < q.length; j = i++) if (q[i][1] > y !== q[j][1] > y && x < (q[j][0] - q[i][0]) * (y - q[i][1]) / (q[j][1] - q[i][1]) + q[i][0]) r = !r; return r; };
// The ground of an island: its rim (rim(angle) gives the radius), its height and its colour at each place.
function ground(R, { n = 34, step = .62, rim, high = () => 0, paint }) {
  const edge = Array.from({ length: n }, (_, i) => { const a = (i + (R() - .5) * .5) / n * TAU, r = rim(a); return [r * cos(a), r * sin(a)]; }), P = [...edge], far = max(...edge.map(p => hypot(...p)));
  for (let y = -far, k = 0; y < far; y += step * .87, k++) for (let x = -far + (k % 2) * step / 2; x < far; x += step) {
    const p = [x + (R() - .5) * step * .55, y + (R() - .5) * step * .55];
    if (inside(edge, ...p) && edge.every(e => hypot(e[0] - p[0], e[1] - p[1]) > step * .62)) P.push(p);
  }
  const V = P.map(p => [...p, high(...p)]);
  const top = triangles(P).filter(t => inside(edge, ...centre(t.map(i => [...P[i], 0])).slice(0, 2))).map(t => { const p = t.map(i => V[i]), c = centre(p); return F(p, paint(c[0], c[1], c[2], normal(p)[2])); });
  return { top, edge: V.slice(0, n) };
}
// The rock under it, from the rim down to a few points. bands: its colours from the top down.
function under(R, edge, { deep = 4, bands, tips = 3, rough = .3, soil = .35 }) {
  const out = [], pick = c => Array.isArray(c) && typeof c[0] === 'string' ? c[floor(R() * c.length)] : c;
  // Join two closed rows of points that go round the same way, by the angle.
  const join = (A, B, c) => { let i = 0, j = 0; const a = A.length, b = B.length, ang = (p, k) => k; while (i < a || j < b) { const p = A[i % a], q = B[j % b]; if (j >= b || i < a && ang(p, (i + 1) / a) <= ang(q, (j + 1) / b)) { out.push(F([p, q, A[(i + 1) % a]], pick(c))); i++; } else { out.push(F([p, q, B[(j + 1) % b]], pick(c))); j++; } } };
  const mean = centre(edge), row = (n, k, z, j) => Array.from({ length: n }, (_, i) => { const u = i / n * edge.length, a = edge[floor(u) % edge.length], b = edge[(floor(u) + 1) % edge.length], p = mix(a, b, u % 1), s = k * (1 + (R() - .5) * j); return [mean[0] + (p[0] - mean[0]) * s, mean[1] + (p[1] - mean[1]) * s, p[2] * (k > .8 ? 1 : 0) - z * (1 + (R() - .5) * j)]; });
  const N = edge.length, rows = [edge, row(N, 1.0, soil, .06), row(N, .9, deep * .28, rough), row(round(N * .7), .68, deep * .52, rough * 1.4), row(round(N * .42), .42, deep * .76, rough * 1.7)];
  rows.slice(1).forEach((r, i) => join(rows[i], r, bands[min(i, bands.length - 1)]));
  const last = rows[rows.length - 1], m = last.length, T = Array.from({ length: tips }, (_, i) => { const p = last[floor((i + .5) / tips * m)]; return [p[0] * .45, p[1] * .45, -deep * (1 + (R() - .3) * .28)]; });
  for (let i = 0; i < m; i++) { const t = floor(i / m * tips), t2 = floor(((i + 1) % m) / m * tips); out.push(F([last[i], T[t], last[(i + 1) % m]], pick(bands[bands.length - 1]))); if (t !== t2) out.push(F([last[(i + 1) % m], T[t], T[t2]], pick(bands[bands.length - 1]))); }
  if (tips > 2) out.push(F([...T].reverse(), pick(bands[bands.length - 1])));
  return out;
}

// ===================== The renderer =====================
const EL = 27 * PI / 180, CE = cos(EL), SE = sin(EL), EYE = [0, -CE, SE], SUN = norm([-.62, -.46, .86]);
const LIGHT = { sun: [1.13, 1.05, .90], sky: [.32, .40, .50], sea: [.22, .33, .37] };
function hits(T, o, d, far, skip) { // does a ray from o towards d meet one of the triangles?
  for (let i = 0; i < T.length; i++) {
    const { a, e, f, id } = T[i];
    if (id === skip) continue;
    const px = d[1] * f[2] - d[2] * f[1], py = d[2] * f[0] - d[0] * f[2], pz = d[0] * f[1] - d[1] * f[0], det = e[0] * px + e[1] * py + e[2] * pz;
    if (det > -1e-9 && det < 1e-9) continue;
    const k = 1 / det, tx = o[0] - a[0], ty = o[1] - a[1], tz = o[2] - a[2], u = (tx * px + ty * py + tz * pz) * k;
    if (u < 0 || u > 1) continue;
    const qx = ty * e[2] - tz * e[1], qy = tz * e[0] - tx * e[2], qz = tx * e[1] - ty * e[0], v = (d[0] * qx + d[1] * qy + d[2] * qz) * k;
    if (v < 0 || u + v > 1) continue;
    const t = (f[0] * qx + f[1] * qy + f[2] * qz) * k;
    if (t > 1e-3 && t < far) return true;
  }
  return false;
}
const area = q => { let s = 0; for (let i = 0; i < q.length; i++) { const a = q[i], b = q[(i + 1) % q.length]; s += a[0] * b[1] - a[1] * b[0]; } return s / 2; };
function overlap(A, B) { // of two convex shapes that go round the same way
  let out = A;
  for (let i = 0; i < B.length && out.length; i++) {
    const a = B[i], b = B[(i + 1) % B.length], side = p => (b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]), q = [];
    for (let k = 0; k < out.length; k++) { const p = out[k], r = out[(k + 1) % out.length], s = side(p), t = side(r); if (s >= 0) q.push(p); if (s > 0 && t < 0 || s < 0 && t > 0) { const m = s / (s - t); q.push([p[0] + (r[0] - p[0]) * m, p[1] + (r[1] - p[1]) * m]); } }
    out = q;
  }
  return out.length > 2 && area(out) > 1e-4 ? out : null;
}
function render(faces, { size = 1000, scale = 78, seed = 1, light = LIGHT } = {}) {
  const R = rng(seed + 99), T = [], L = { sun: light.sun, sky: light.sky, sea: light.sea };
  faces.forEach((f, id) => { for (let i = 1; i + 1 < f.p.length; i++) { const t = [f.p[0], f.p[i], f.p[i + 1]], m = centre(t); T.push({ a: t[0], e: sub(t[1], t[0]), f: sub(t[2], t[0]), id, m, r: max(...t.map(p => hypot(...sub(p, m)))) }); } });
  // Directions for the light of the sky, spread over a half ball.
  const dirs = Array.from({ length: 16 }, (_, i) => { const u = (i + .5) / 16, a = i * 2.39996, r = sqrt(u); return [r * cos(a), r * sin(a), sqrt(1 - u)]; });
  const list = [];
  faces.forEach((f, id) => {
    let n = normal(f.p);
    const d = dot(n, EYE);
    if (d < 1e-3) { if (!f.two || d > -1e-3) return; n = mul(n, -1); }
    const c = centre(f.p), at = [c, ...f.p.map(p => mix(c, p, .82))], lift = mul(n, .004), own = max(...f.p.map(p => hypot(...sub(p, c))));
    // Only what is above the face can keep light from it: near it for the sky, and along the way to the sun.
    const above = T.filter(t => t.id !== id && dot(n, sub(t.m, c)) + t.r > 0), near = above.filter(t => hypot(...sub(t.m, c)) < 2.6 + t.r + own);
    const way = above.filter(t => { const d = sub(t.m, c), k = dot(d, SUN); return k > -own - t.r && hypot(...sub(d, mul(SUN, k))) < t.r + own; });
    const facing = dot(n, SUN), sun = facing > 0 ? facing * at.filter(p => !hits(way, add(p, lift), SUN, 1e9, id)).length / at.length : 0;
    const u = norm(cross(n, abs(n[2]) > .9 ? [1, 0, 0] : [0, 0, 1])), v = cross(n, u);
    // The light of the sky, at a few places of the face. A place that gets none is inside something that stands on the face.
    let sky = 0, sea = 0, open = 0;
    for (const p of at) {
      let a = 0, b = 0;
      for (const q of dirs) { const w = add(add(mul(u, q[0]), mul(v, q[1])), mul(n, q[2])); if (hits(near, add(p, lift), w, 2.6, id)) continue; const k = clamp(w[2] * 1.4 + .5); a += k; b += 1 - k; }
      if (a + b) { sky += a; sea += b; open += dirs.length; }
    }
    sky /= open || 1; sea /= open || 1;
    const col = lin(f.c).map((k, i) => k * ((L.sun[i] * sun + L.sky[i] * sky + L.sea[i] * sea) * (1 + (R() - .5) * .09) + .015 + (f.glow || 0)));
    const q = f.p.map(p => [p[0], -(p[2] * CE + p[1] * SE)]), z = f.p.map(p => p[1] * CE - p[2] * SE);
    if (area(q) < 0) { q.reverse(); z.reverse(); } // counter-clockwise for overlap(), with y going down
    // how far away the face is at a place of the picture: a plane through three of its corners
    let k = 1; while (k + 2 < q.length && abs((q[k][0] - q[0][0]) * (q[k + 1][1] - q[0][1]) - (q[k][1] - q[0][1]) * (q[k + 1][0] - q[0][0])) < 1e-7) k++;
    const [x1, y1, x2, y2] = [q[k][0] - q[0][0], q[k][1] - q[0][1], q[k + 1][0] - q[0][0], q[k + 1][1] - q[0][1]], D = x1 * y2 - x2 * y1;
    if (abs(D) < 1e-7) return;
    const gx = ((z[k] - z[0]) * y2 - (z[k + 1] - z[0]) * y1) / D, gy = (x1 * (z[k + 1] - z[0]) - x2 * (z[k] - z[0])) / D;
    const xs = q.map(p => p[0]), ys = q.map(p => p[1]);
    list.push({ q, col: hex(col), far: (x, y) => z[0] + gx * (x - q[0][0]) + gy * (y - q[0][1]), mid: z.reduce((a, b) => a + b) / z.length, b: [min(...xs), min(...ys), max(...xs), max(...ys)], after: [], n: 0 });
  });
  // The order to paint in: what is behind comes first. Compare each two shapes where they overlap.
  for (let i = 0; i < list.length; i++) for (let j = i + 1; j < list.length; j++) {
    const A = list[i], B = list[j];
    if (A.b[0] >= B.b[2] || B.b[0] >= A.b[2] || A.b[1] >= B.b[3] || B.b[1] >= A.b[3]) continue;
    const o = overlap(A.q, B.q);
    if (!o) continue;
    const x = o.reduce((s, p) => s + p[0], 0) / o.length, y = o.reduce((s, p) => s + p[1], 0) / o.length, d = A.far(x, y) - B.far(x, y);
    if (abs(d) < 2e-3) continue;
    if (d > 0) { A.after.push(B); B.n++; } else { B.after.push(A); A.n++; }
  }
  const order = [], left = new Set(list);
  while (left.size) {
    let best = null;
    for (const f of left) if (f.n === 0 && (!best || f.mid > best.mid)) best = f;
    if (!best) for (const f of left) if (!best || f.n < best.n || f.n === best.n && f.mid > best.mid) best = f; // a circle of shapes, each behind the next
    left.delete(best); order.push(best);
    for (const g of best.after) g.n--;
  }
  // Leave out what is hidden behind the rest.
  const x0 = min(...list.map(f => f.b[0])), y0 = min(...list.map(f => f.b[1])), x1 = max(...list.map(f => f.b[2])), y1 = max(...list.map(f => f.b[3])), pad = 3;
  const W = round((x1 - x0) * scale) + 2 * pad, H = round((y1 - y0) * scale) + 2 * pad, buf = new Int32Array(W * H).fill(-1), seen = new Int32Array(order.length);
  order.forEach((f, id) => {
    f.s = f.q.map(p => [(p[0] - x0) * scale + pad, (p[1] - y0) * scale + pad]);
    const ys = f.s.map(p => p[1]);
    for (let y = max(0, floor(min(...ys))); y <= min(H - 1, max(...ys)); y++) {
      const c = []; for (let i = 0; i < f.s.length; i++) { const a = f.s[i], b = f.s[(i + 1) % f.s.length], m = y + .5; if (a[1] <= m !== b[1] <= m) c.push(a[0] + (m - a[1]) / (b[1] - a[1]) * (b[0] - a[0])); }
      if (c.length > 1) for (let x = max(0, round(min(...c))); x < min(W, round(max(...c))); x++) buf[y * W + x] = id;
    }
  });
  for (const id of buf) if (id >= 0) seen[id]++;
  let svg = '', last = '', shapes = 0;
  order.forEach((f, id) => {
    if (seen[id] < 7) return;
    const p = f.s.map(q => q.map(round)).filter((q, i, l) => { const b = l[(i + l.length - 1) % l.length]; return q[0] !== b[0] || q[1] !== b[1]; });
    if (p.length < 3) return;
    const d = `M${p[0].join(' ')}l` + p.slice(1).map((q, i) => `${q[0] - p[i][0]} ${q[1] - p[i][1]}`).join(' ').replace(/ -/g, '-') + 'z';
    shapes++;
    if (f.col === last) svg = svg.slice(0, -3) + d + '"/>'; else svg += `<path color="${f.col}" d="${d}"/>`;
    last = f.col;
  });
  // A thin line of the same colour closes the hairline gaps between neighbours.
  return { w: W, h: H, shapes, at: ([x, y, z]) => [((x - x0) * scale + pad) / W, ((-(z * CE + y * SE)) - y0) * scale / H], svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"><style>path{fill:currentColor;stroke:currentColor;stroke-width:1.4;stroke-linejoin:round}</style>${svg}</svg>\n` };
}

// ===================== Things on the islands =====================
const WOOD = '#8a5a3a', shade = (c, k) => lin(c).map(v => v * k), one = (R, l) => l[floor(R() * l.length)];
const pine = (R, h, c = one(R, ['#2f8f55', '#38a060', '#27794a'])) => [...lathe(5, [[.055 * h, 0], [.045 * h, .22 * h]], WOOD), ...[[.27, .15, .55], [.22, .38, .77], [.155, .6, 1]].flatMap(([r, a, b], i) => lathe(7, [[r * h, a * h], [0, b * h]], shade(c, 1 + i * .12), { a0: R() * 6 }))];
const tree = (R, h, c = one(R, ['#7cc142', '#66b03a', '#96cc4b'])) => [...lathe(5, [[.06 * h, 0], [.045 * h, .45 * h]], WOOD), ...put(blob(.33 * h, c, { R, jit: .1, sq: [1, 1, 1.02] }), [0, 0, .66 * h])];
const rock = (R, s, c = '#8d96a3') => put(blob(s, c, { R, detail: 0, jit: .24, sq: [1.1, .95, .8] }), [0, 0, s * .28], R() * 6);
const bush = (R, s, c = '#5fa83c') => put(blob(s, c, { R, detail: 0, jit: .16, sq: [1.1, 1.1, .85] }), [0, 0, s * .35], R() * 6);
function palm(R, h) {
  const out = [], bend = R() * 6, at = t => [cos(bend) * t * t * .32 * h, sin(bend) * t * t * .32 * h, t * h];
  for (let i = 0; i < 4; i++) out.push(...tube(at(i / 4), at((i + 1) / 4), .062 * h * (1 - i * .12), .05 * h * (1 - i * .12), 5, i % 2 ? '#a9794a' : '#94683d'));
  const top = at(1);
  for (let i = 0; i < 7; i++) {
    const a = i / 7 * TAU + R() * .4, l = h * (.5 + R() * .12), d = [cos(a), sin(a), 0], s = [-sin(a), cos(a), 0], p = (t, w, z) => add(add(add(top, mul(d, l * t)), mul(s, w * h)), [0, 0, z * h]), c = i % 2 ? '#4fae4a' : '#3d9a48';
    const m = [p(0, 0, .02), p(.45, 0, .13), p(1, 0, -.12)];
    for (const k of [1, -1]) { const e = [p(.12, .035 * k, .0), p(.5, .1 * k, .03), p(.86, .05 * k, -.1)]; for (const q of [[m[0], e[0], e[1], m[1]], [m[1], e[1], e[2], m[2]]]) for (const t of [[q[0], q[1], q[2]], [q[0], q[2], q[3]]]) out.push(F(t, k > 0 ? c : shade(c, .85), { two: true })); }
  }
  return out;
}
function cactus(R, h, c = '#4c9a5a') {
  const seg = (a, b, r) => tube(a, b, r, r * .96, 6, c), r = .095 * h, out = [...lathe(6, [[r * .9, 0], [r, .3 * h], [r, .85 * h], [r * .6, h]], c)], a = R() * .8 - .4;
  for (const [s, z, l] of [[1, .38, .3], [-1, .52, .24]]) { const p = [0, 0, z * h], q = [s * .24 * h * cos(a), s * .24 * h * sin(a), z * h + .02 * h]; out.push(...seg(p, q, r * .7), ...put(lathe(6, [[r * .7, -r * .5], [r * .7, l * h * .8], [r * .35, l * h]], c), q)); }
  return out;
}
// A leaf from the origin along x: folded along its middle, and hanging at the end.
function leaf(l, w, up, drop, c) {
  const n = 5, at = t => [l * t, 0, up * l * t - drop * l * t * t], half = t => w * l * sin(PI * t ** .72), out = [];
  for (let i = 0; i < n; i++) for (const k of [1, -1]) { const a = i / n, b = (i + 1) / n, e = t => add(at(t), [0, k * half(t), half(t) * .5]); const q = [at(a), at(b), e(b), e(a)]; for (const t of [[q[0], q[1], q[2]], [q[0], q[2], q[3]]]) if (hypot(...cross(sub(t[1], t[0]), sub(t[2], t[0]))) > 1e-6) out.push(F(t, k > 0 ? c : shade(c, .86), { two: true })); }
  return out;
}
const gem = (R, r, h, c, glow = .22) => lathe(6, [[r * .75, 0], [r, h * .6], [0, h]], c, { a0: R(), glow });
// A small sheet on the side of something (a window, a door): x along the wall, z up.
const sheet = (x, z, w, h, c, o) => F([[x - w / 2, 0, z], [x + w / 2, 0, z], [x + w / 2, 0, z + h], [x - w / 2, 0, z + h]], c, o);
const wobble = (R, seed, k = .12) => { const n = noise(seed); return a => 1 + k * n(cos(a) * 1.7 + 5, sin(a) * 1.7 + 5) + k * .5 * n(cos(a) * 4 + 9, sin(a) * 4 + 9); };
const path2 = (pts, w) => (x, y) => { for (let i = 0; i + 1 < pts.length; i++) { const [a, b] = [pts[i], pts[i + 1]], dx = b[0] - a[0], dy = b[1] - a[1], t = clamp(((x - a[0]) * dx + (y - a[1]) * dy) / (dx * dx + dy * dy)); if (hypot(x - a[0] - dx * t, y - a[1] - dy * t) < w) return true; } return false; };

// Water, or lava, that falls over the rim in strands. at: where it reaches the rim; w: half its width; rim: the rim's radius at an angle.
function falls(R, places, w, colors, rim, glow = .1) {
  const out = [];
  for (const [x, y] of places) {
    const a = atan2(y, x), r = rim(a), s = [-sin(a), cos(a), 0], at = (k, z, u) => add([cos(a) * r * k, sin(a) * r * k, z], mul(s, u)), m = round(w * 11), o = { two: true, glow };
    for (let i = 0; i < m; i++) {
      const u = (i / m - .5) * 2 * w, v = ((i + 1) / m - .5) * 2 * w, l = 1.5 + R() * 1.3 - abs(i + .5 - m / 2) * .22, c = one(R, colors), line = [[.95, .1], [1.02, .04], [1.055, -.3], [1.075, -l * .5], [1.085, -l]];
      line.slice(1).forEach(([k, z], j) => { const [k0, z0] = line[j], f0 = 1 - j * .05, f1 = 1 - (j + 1) * .05; out.push(F([at(k0, z0, u * f0), at(k, z, u * f1), at(k, z, v * f1), at(k0, z0, v * f0)], c, o)); });
      out.push(F([at(1.085, -l, u * .8), at(1.09, -l - .3 - R() * .4, (u + v) * .4), at(1.085, -l, v * .8)], c, o));
    }
  }
  return out;
}

// ===================== The islands =====================
const ISLES = {
  // Sprout Meadow: hills, woods, a cottage, a pond, and a giant sprout
  meadow() {
    const R = rng(7), n = noise(3), wob = wobble(R, 11), road = path2([[-.6, -5], [-.4, -3.4], [.5, -2.2], [.2, -1]], .36), pond = (x, y) => hypot((x + 2.9) / 1.25, (y + 1.7) / .8) < 1;
    const high = (x, y) => pond(x, y) ? .02 : .16 + .42 * max(0, n(x * .5 + 3, y * .5)) * clamp(1.4 - hypot(x, y) / 4) + .5 * Math.exp(-(x * x + y * y) / 2.2);
    const g = ground(R, { rim: a => 4.7 * wob(a) * (1 - .08 * abs(sin(a))), high, paint: (x, y, z) => pond(x, y) ? one(R, ['#49b6dd', '#5cc4e6', '#3ea6d0']) : road(x, y) ? one(R, ['#e2c58c', '#d8b97c', '#ead09c']) : one(R, ['#79c043', '#86cb4b', '#6bb23b', '#91d256', '#74ba40']) });
    const f = [...g.top, ...under(R, g.edge, { deep: 4.5, bands: [['#8b6a42', '#7d5d39', '#967349'], ['#7b6a5d', '#6e5f55', '#887566'], ['#6b6a70', '#5f5f67', '#77757b'], ['#575962', '#4e505a']] })];
    // the sprout: a bent stem with two leaves
    const st = t => [.28 * sin(t * 2.2), 0, .55 + t * 2.5];
    for (let i = 0; i < 5; i++) f.push(...tube(st(i / 5), st((i + 1) / 5), .17 - i * .016, .155 - i * .016, 7, '#7cc63f'));
    f.push(...put(leaf(2.35, .25, .78, .5, '#8fdd4a'), st(1), -.28), ...put(leaf(1.95, .25, .95, .5, '#7bcf3e'), st(1), PI + .35), ...put(blob(.17, '#a6e65f', { R, detail: 0, jit: 0 }), st(1)));
    for (const [x, y, h] of [[-3.3, 1.6, 1.7], [-2.7, 2.3, 2.1], [-1.9, 2.8, 1.8], [-3.7, .7, 1.35], [-2.2, 1.6, 1.5], [2.3, 2.9, 1.9], [3.0, 2.3, 1.6], [1.4, 3.3, 1.5], [3.7, 1.5, 1.3]]) f.push(...put(pine(R, h), [x, y, high(x, y) - .05]));
    for (const [x, y, h] of [[-1.3, 2.0, 1.2], [3.6, -.4, 1.35], [2.8, -2.0, 1.05], [-3.9, -.5, 1.15]]) f.push(...put(tree(R, h), [x, y, high(x, y) - .04]));
    for (const [x, y, s] of [[-1.4, -2.7, .24], [-3.9, -1.9, .2], [1.5, -3.2, .3], [1.9, -3.0, .17], [3.6, -1.3, .22]]) f.push(...put(rock(R, s), [x, y, high(x, y)]));
    for (const [x, y] of [[-2.0, -2.9], [.9, -3.5], [3.2, .4]]) f.push(...put(bush(R, .24), [x, y, high(x, y)]));
    const home = [...box(1.25, .95, .72, '#f4ead6'), ...put(gable(1.5, 1.2, .62, '#e2643c', '#e9dcc3'), [0, 0, .72]), ...put(box(.2, .2, .55, '#9a6a55'), [.36, .2, .95])];
    home.push(...[sheet(0, .02, .26, .46, '#7a4c30'), sheet(-.38, .24, .2, .22, '#5fb2d6'), sheet(.38, .24, .2, .22, '#5fb2d6')].map(s => ({ ...s, p: s.p.map(p => [p[0], -.485, p[2]]) })));
    f.push(...put(home, [2.35, -.45, high(2.35, -.45) - .03], -.32));
    return f;
  },
  // Divisor Desert: dunes, two pyramids, a table mountain, cactuses, and an oasis
  desert() {
    const R = rng(21), n = noise(8), wob = wobble(R, 6), pond = (x, y) => hypot((x - 2.55) / 1.05, (y + 1.55) / .68) < 1, road = path2([[-1.2, -5], [-1.3, -3.4], [-.9, -2.1]], .3);
    const high = (x, y) => pond(x, y) ? 0 : .14 + .5 * (1 - abs(n(x * .42 + y * .16 + 2, y * .55 + 1))) ** 3 * clamp(1.5 - hypot(x, y) / 4.6);
    const g = ground(R, { rim: a => 4.7 * wob(a), high, paint: (x, y) => pond(x, y) ? one(R, ['#39b7c9', '#4cc6d4', '#2fa9bf']) : hypot((x - 2.55) / 1.5, (y + 1.55) / 1.05) < 1 ? one(R, ['#9cbf55', '#8bb14a', '#aecb62']) : road(x, y) ? one(R, ['#d79a55', '#cf9150']) : one(R, ['#f0c272', '#e9b765', '#f6cf86', '#ecbd6c', '#f3c87b']) });
    const f = [...g.top, ...under(R, g.edge, { deep: 4.6, bands: [['#d99a57', '#cc8c4b', '#e0a562'], ['#c47a45', '#b66d3b', '#cd8650'], ['#a35c37', '#95522f', '#b06840'], ['#834830', '#764029', '#8f5237']] })];
    const pyramid = (r, h) => lathe(4, Array.from({ length: 7 }, (_, i) => [r * (1 - i / 6), h * i / 6, i % 2 ? '#e5a94a' : '#f2bd62']), '#f2bd62', { a0: 0 });
    f.push(...put(pyramid(2.35, 2.75), [-.55, .75, .1], .95), ...put(pyramid(1.3, 1.5), [2.05, 1.95, .12], .8));
    const door = [box(.62, .3, .74, '#c98b3f', '#dba455'), [F([[-.17, -.16, 0], [.17, -.16, 0], [.17, -.16, .5], [-.17, -.16, .5]], '#4a2c1c')]].flat();
    f.push(...put(door, [-1.02, -.86, .1], -.62 + .95 - .62));
    f.push(...put(lathe(8, [[1.0, 0, '#c8673c'], [.88, .55, '#dd8650'], [.8, 1.05, '#bd5a33'], [.74, 1.45, '#d87c49'], [.7, 1.75]], '#e9a673'), [-3.15, 1.9, .05], .2, [1.05, .85, 1]));
    for (const [x, y, h] of [[-2.9, -1.2, 1.35], [-3.9, .1, 1.0], [.9, -2.9, 1.1], [3.7, .7, 1.2], [.35, 3.4, 1.0]]) f.push(...put(cactus(R, h), [x, y, high(x, y) - .05], R() * .8 - .4));
    for (const [x, y, h] of [[3.65, -1.35, 1.55], [2.2, -.75, 1.75], [3.1, -2.45, 1.25]]) f.push(...put(palm(R, h), [x, y, high(x, y) - .05]));
    for (const [x, y, s, c] of [[-2.2, -2.8, .26, '#c47a4a'], [-2.6, -2.55, .16, '#b56c40'], [1.5, -2.15, .15, '#a8a08c'], [-4.1, -.9, .22, '#c47a4a'], [2.0, 3.0, .2, '#b56c40']]) f.push(...put(rock(R, s, c), [x, y, high(x, y)]));
    for (const [x, y] of [[1.65, -1.95], [3.3, -.75]]) f.push(...put(bush(R, .2, '#7fae45'), [x, y, high(x, y)]));
    return f;
  },
  // Arithmetic Archipelago: three islets in a lagoon that falls over the rim, a lighthouse, a bridge and a boat
  sea() {
    const R = rng(33), n = noise(12), wob = wobble(R, 15, .1), isl = [[-1.75, 1.0, 1.75, .62], [2.35, .95, 1.35, .5], [.35, -2.35, 1.1, .42]];
    const land = (x, y) => max(...isl.map(([a, b, r, h]) => h * (1 - ((x - a) ** 2 + (y - b) ** 2) / (r * r)))), high = (x, y) => { const l = land(x, y); return l > 0 ? .06 + l * 1.15 : .05 * n(x * 2.2, y * 2.2); };
    const g = ground(R, { rim: a => 4.65 * wob(a), step: .5, n: 38, high, paint: (x, y) => { const l = land(x, y); return l > .27 ? one(R, ['#7cc65a', '#6ab84c', '#8dd268']) : l > 0 ? one(R, ['#f4dd9f', '#ecd08c', '#f9e6b2']) : l > -.22 ? one(R, ['#6fe0dc', '#5cd6d6', '#84e8e2']) : one(R, ['#2fbccb', '#3fcad5', '#27adc0', '#4dd2da', '#33b7cc']); } });
    const f = [...g.top, ...under(R, g.edge, { deep: 4.4, bands: [['#2f9fb4', '#2891a8', '#3bb0c2'], ['#7d8f9a', '#6f818d', '#8b9ca6'], ['#64748a', '#58687d', '#718196'], ['#4b5a72', '#425066', '#55657d']] })];
    // water falling over the rim, in strands
    for (const [a, w] of [[4.32, .62], [5.42, .4]]) {
      const r = 4.65 * wob(a), s = [-sin(a), cos(a), 0], at = (k, z, u) => add([cos(a) * r * k, sin(a) * r * k, z], mul(s, u)), m = round(w * 11);
      for (let i = 0; i < m; i++) {
        const u = (i / m - .5) * 2 * w, v = ((i + 1) / m - .5) * 2 * w, l = 1.7 + R() * 1.5 - abs(i + .5 - m / 2) * .22, c = one(R, ['#d4f6f8', '#b4edf2', '#eefcfd', '#a2e6ee']), o = { two: true, glow: .1 };
        const line = [[.95, .075], [1.02, .03], [1.055, -.3], [1.075, -l * .5], [1.085, -l]];
        line.slice(1).forEach(([k, z], j) => { const [k0, z0] = line[j], f0 = 1 - j * .05, f1 = 1 - (j + 1) * .05; f.push(F([at(k0, z0, u * f0), at(k, z, u * f1), at(k, z, v * f1), at(k0, z0, v * f0)], c, o)); });
        f.push(F([at(1.085, -l, u * .8), at(1.09, -l - .3 - R() * .4, (u + v) * .4), at(1.085, -l, v * .8)], c, o));
      }
    }
    const L = [-2.35, 1.35], z = high(...L) - .05, bands = [0, 1, 2, 3, 4].map(i => [.52 - i * .055, i * .46, i % 2 ? '#e4483e' : '#f7f5ee']);
    f.push(...put([...lathe(10, [...bands, [.245, 2.3]], '#f7f5ee'), ...put(lathe(10, [[.38, 0], [.38, .09]], '#5b6470'), [0, 0, 2.3]), ...put(lathe(8, [[.2, 0], [.2, .34]], '#ffe27a', { glow: .5 }), [0, 0, 2.39]), ...put(lathe(10, [[.32, 0], [0, .36]], '#d63d35'), [0, 0, 2.73])], [...L, z]));
    f.push(...put([sheet(0, 0, .22, .4, '#7a4c30')].map(s => ({ ...s, p: s.p.map(p => [p[0], -.51, p[2]]) })), [...L, z], .1));
    for (const [x, y, h] of [[-1.1, .2, 1.5], [-.75, 1.75, 1.7], [-2.9, .15, 1.25], [2.6, 1.55, 1.75], [3.15, .75, 1.3], [.15, -2.0, 1.55], [.85, -2.5, 1.2]]) f.push(...put(palm(R, h), [x, y, high(x, y) - .06]));
    // the bridge: planks on an arch
    for (let i = 0; i < 9; i++) { const t = (i + .5) / 9, x = -.35 + t * 1.75, y = .85 + .02 * i, zz = .2 + .42 * sin(PI * t); f.push(...put(lean(box(.17, .62, .07, i % 2 ? '#b98150' : '#a87144'), (.5 - t) * -.95), [x, y, zz])); }
    const hut = [...box(.8, .7, .5, '#e9cf9b'), ...put(lathe(4, [[.78, 0], [0, .55]], '#c89a4e', { a0: PI / 4 }), [0, 0, .46]), ...[sheet(0, .0, .2, .36, '#6d4429')].map(s => ({ ...s, p: s.p.map(p => [p[0], -.36, p[2]]) }))];
    f.push(...put(hut, [2.0, .62, high(2.0, .62) - .06], -.25));
    const boat = [...prism([[-.55, 0], [-.3, -.2], [.42, -.18], [.62, 0], [.42, .18], [-.3, .2]], 0, .2, '#c65a3a', '#e8c79a'), ...tube([.02, 0, .2], [.02, 0, 1.3], .03, .02, 5, '#8a5a3a'), F([[.07, 0, .32], [.62, .05, .36], [.07, 0, 1.24]], '#ffffff', { two: true }), F([[-.03, 0, .32], [-.03, 0, 1.05], [-.44, .04, .38]], '#f6d25c', { two: true })];
    f.push(...put(boat, [2.5, -1.75, .02], .35));
    for (const [x, y, s] of [[-3.2, -.9, .22], [-2.7, -1.35, .15], [3.7, -.3, .2], [-.8, 3.4, .22], [1.6, 2.9, .17]]) f.push(...put(rock(R, s, '#8b98a6'), [x, y, .02]));
    return f;
  },
  // Geometric Galaxy: a violet rock with craters, crystals, a rocket, a dome and a planet with a ring
  space() {
    const R = rng(48), n = noise(5), wob = wobble(R, 22, .16), holes = [[-1.1, -1.7, .85], [2.5, 1.9, .8], [-2.9, .4, .6], [.7, .2, .5], [3.2, -.9, .5]];
    const high = (x, y) => { let z = .22 + .24 * n(x * .6, y * .6 + 4); for (const [a, b, r] of holes) { const d = hypot(x - a, y - b) / r; if (d < 1.5) z += d < .8 ? -.3 : .2 * (1.5 - d) / .7; } return z; };
    const g = ground(R, { rim: a => 4.55 * wob(a), high, step: .56, paint: (x, y) => holes.some(([a, b, r]) => hypot(x - a, y - b) < r * .78) ? one(R, ['#5b4694', '#4f3c86', '#6650a2']) : one(R, ['#8d78cc', '#7f6abf', '#9a86d8', '#8570c6', '#a591e0']) });
    const f = [...g.top, ...under(R, g.edge, { deep: 4.9, tips: 4, rough: .24, bands: [['#6a56a8', '#5f4b9b', '#7662b5'], ['#54428c', '#4a397f', '#5f4d99'], ['#443473', '#3b2c67', '#4e3e80'], ['#37295f', '#302354', '#40316b']] })];
    const many = (x, y, list) => { for (const [dx, dy, r, h, c, a, d] of list) f.push(...put(lean(gem(R, r, h, c), a, d), [x + dx, y + dy, high(x + dx, y + dy) - .1])); };
    many(-2.6, 2.1, [[0, 0, .42, 2.3, '#5fe3ee', .08, 0], [.55, .15, .3, 1.6, '#39c6e6', .3, .2], [-.55, .1, .32, 1.7, '#7af0f0', -.28, .1], [.15, -.5, .24, 1.0, '#48d3ec', .25, -1.4], [-.4, -.42, .2, .75, '#8bf3f1', -.3, .8]]);
    many(3.1, .6, [[0, 0, .32, 1.6, '#ff7fd0', .1, 0], [.4, .2, .24, 1.1, '#f05fc0', .35, .2], [-.38, -.1, .24, 1.0, '#ff9bdc', -.3, .1]]);
    many(-3.3, -1.1, [[0, 0, .22, .95, '#ffd166', .12, 2], [.28, -.1, .16, .6, '#ffbf3f', .4, 0]]);
    const ship = [...lathe(10, [[.26, 0], [.42, .3], [.46, .85], [.4, 1.45], [.24, 1.95, '#ef5350'], [0, 2.45]], '#f4f6fb'), ...lathe(8, [[.3, -.22], [.2, 0]], '#5d6577')];
    for (let i = 0; i < 4; i++) ship.push(...put(prism([[.3, -.035], [.82, -.035], [.82, .035], [.3, .035]], 0, .1, '#ef5350').map(q => ({ ...q, p: q.p.map(([x, y, z]) => [x, y, z > .05 ? (x > .5 ? .28 : 1.0) : (x > .5 ? -.32 : .1)]) })), [0, 0, 0], i * PI / 2 + PI / 4 + .35));
    ship.push(...[1.12, .62].map((z0, i) => { const k = i ? .15 : .19, c = i ? '#7fc6e8' : '#4fb0df'; return F(ring(8, k, 0).map(([x, y]) => [x, -.475 + (i ? .0 : .02), z0 + y]), c, { glow: .1 }); }));
    f.push(...put(ship, [1.15, -1.5, high(1.15, -1.5) + .32], -.35));
    const dome = [...lathe(12, [[1.0, 0], [1.0, .16]], '#c9cfe2'), ...lathe(12, [[.9, .16], [.86, .5], [.66, .82], [.36, 1.02], [0, 1.1]], '#8fdcf5', { glow: .1 }), ...put(box(.4, .4, .42, '#aab2cb'), [0, -.95, 0]), ...[sheet(0, .02, .24, .34, '#3b2f63')].map(s => ({ ...s, p: s.p.map(p => [p[0], -1.155, p[2]]) }))];
    f.push(...put(dome, [.2, 2.0, high(.2, 2.0) - .05], -.15));
    const band = ['#f2a65a', '#f7bd72', '#ee9448', '#f9cb8a', '#f2a65a', '#e98a3e'], pl = lathe(12, Array.from({ length: 9 }, (_, i) => { const a = -PI / 2 + i / 8 * PI; return [.92 * cos(a), .92 * sin(a), band[i % 6]]; }), band[0]);
    const rg = []; for (let i = 0; i < 22; i++) { const a = i / 22 * TAU, b = (i + 1) / 22 * TAU, q = (r, t) => [r * cos(t), r * sin(t), 0]; rg.push(F([q(1.2, a), q(1.48, a), q(1.48, b), q(1.2, b)], '#ffe2ac', { two: true, glow: .1 }), F([q(1.52, a), q(1.78, a), q(1.78, b), q(1.52, b)], '#d9a5f0', { two: true, glow: .1 })); }
    f.push(...put(lean([...pl, ...rg], .38, -.5), [2.6, 2.7, 3.35]));
    for (const [x, y, z, r, c] of [[-.9, 1.2, 3.9, .26, '#d8dbe8'], [-3.9, .9, 3.1, .17, '#c9a9f5']]) f.push(...put(blob(r, c, { R, jit: .06 }), [x, y, z]));
    for (const [x, y, s] of [[-.2, -3.3, .3], [2.2, -2.6, .22], [-2.2, -2.6, .2], [.2, -3.0, .16]]) f.push(...put(rock(R, s, '#7a66b8'), [x, y, high(x, y)]));
    return f;
  },
  // Logic Castle: a keep and five towers behind a wall, on a rocky hill
  castle() {
    const R = rng(61), n = noise(17), wob = wobble(R, 9, .13), road = path2([[-.9, -5], [-.7, -3.7], [.1, -2.9], [0, -1.6]], .38);
    const high = (x, y) => { const d = hypot(x / 1.12, (y - .45)); return .14 + .75 * clamp((3.35 - d) / .75) + .14 * n(x * .9, y * .9); };
    const g = ground(R, { rim: a => 4.75 * wob(a), high, step: .56, paint: (x, y, z, up) => road(x, y) ? one(R, ['#d6c19a', '#cbb58c']) : up < .82 ? one(R, ['#8b929c', '#7c838e', '#9aa1ab']) : one(R, ['#6fae4a', '#7dbb55', '#62a042', '#88c65f']) });
    const f = [...g.top, ...under(R, g.edge, { deep: 4.7, rough: .28, bands: [['#7c7466', '#6e675b', '#8a8172'], ['#7d8490', '#6f7682', '#8b929d'], ['#636a78', '#575e6b', '#707785'], ['#4c5361', '#434a57', '#575e6c']] })];
    const STONE = '#d3d6dc', LINE = '#bfc3cc', base = .8;
    const tower = (r, h, roof, c) => { const t = [...lathe(9, [[r * 1.12, 0, LINE], [r, .18], [r, h, LINE], [r * 1.24, h + .16], [r * 1.24, h + .36]], STONE)]; if (roof) t.push(...put(lathe(9, [[r * 1.36, 0], [r * .5, roof * .6], [0, roof]], c), [0, 0, h + .34]));
      else for (let i = 0; i < 6; i++) t.push(...put(box(r * .5, .12, .2, STONE), [cos(i / 6 * TAU) * r * 1.08, sin(i / 6 * TAU) * r * 1.08, h + .36], i / 6 * TAU + PI / 2)); return t; };
    const slit = (r, z, a = 0, h = .3) => put([sheet(0, z, .13, h, '#39404f')].map(s => ({ ...s, p: s.p.map(p => [p[0], -r - .012, p[2]]) })), [0, 0, 0], a);
    const flag = (z, c) => [...tube([0, 0, z], [0, 0, z + .62], .025, .02, 4, '#6b4a33'), F([[0, 0, z + .6], [0, 0, z + .28], [.5, .04, z + .42]], c, { two: true })];
    const at = [[-2.35, -.95], [2.35, -.95], [2.55, 1.9], [-2.55, 1.9]], wall = (a, b, h) => { const l = hypot(b[0] - a[0], b[1] - a[1]), w = [...box(l, .3, h, STONE)], m = round(l / .52); for (let i = 0; i < m; i++) w.push(...put(box(.26, .3, .2, STONE), [(i + .5) / m * l - l / 2, 0, h])); return put(w, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, base], atan2(b[1] - a[1], b[0] - a[0])); };
    f.push(...wall(at[3], at[2], 1.0), ...wall(at[0], at[3], 1.0), ...wall(at[1], at[2], 1.0), ...wall(at[0], [-.62, -1.15], 1.0), ...wall([.62, -1.15], at[1], 1.0));
    f.push(...put([...tower(.5, 1.9, 1.15, '#3f73c4'), ...slit(.5, .9, -.2)], [...at[3], base]), ...put([...tower(.5, 1.9, 1.15, '#3f73c4'), ...slit(.5, .9, .1)], [...at[2], base]));
    f.push(...put([...box(1.9, 1.6, 2.15, STONE), ...Array.from({ length: 12 }, (_, i) => { const k = i % 4, s = floor(i / 4); return s === 0 ? put(box(.3, .16, .2, STONE), [-.75 + k * .5, -.74, 2.15]) : s === 1 ? put(box(.3, .16, .2, STONE), [-.75 + k * .5, .74, 2.15]) : put(box(.16, .3, .2, STONE), [k < 2 ? -.88 : .88, k % 2 ? .3 : -.3, 2.15]); }).flat(), ...[-.55, 0, .55].flatMap(x => [sheet(x, 1.25, .2, .42, '#4a5468')].map(s => ({ ...s, p: s.p.map(p => [p[0], -.812, p[2]]) })))], [0, .95, base]));
    f.push(...put([...tower(.62, 3.1, 1.5, '#d9483b'), ...slit(.62, 2.35, -.25, .36), ...slit(.62, 1.6, .35, .3), ...flag(4.9, '#ffcf4a')], [.15, 1.55, base]));
    f.push(...put([...tower(.44, 1.55, 1.05, '#d9483b'), ...slit(.44, .8, -.15)], [...at[0], base]), ...put([...tower(.44, 1.55, 1.05, '#d9483b'), ...slit(.44, .8, .1)], [...at[1], base]));
    const door = Array.from({ length: 7 }, (_, i) => [-.3 * cos(i / 6 * PI), .62 + .3 * sin(i / 6 * PI)]);
    f.push(...put([...box(1.3, .62, 1.4, STONE), ...[-.45, 0, .45].flatMap(x => put(box(.26, .62, .2, STONE), [x, 0, 1.4])), F([[-.3, -.322, 0], [.3, -.322, 0], ...door.reverse().map(([x, z]) => [x, -.322, z])], '#5a3a26'), ...[-.1, .1].map(x => F([[x - .015, -.334, 0], [x + .015, -.334, 0], [x + .015, -.334, .86], [x - .015, -.334, .86]], '#38230f'))], [0, -1.15, base - .02]));
    for (const [x, y, h] of [[-3.7, -.6, 1.25], [-4.0, .5, 1.45], [-3.4, 2.7, 1.5], [3.8, .2, 1.4], [3.7, 2.4, 1.6], [2.9, -2.4, 1.15], [3.55, -1.6, 1.3], [-.4, 3.8, 1.4]]) f.push(...put(pine(R, h, one(R, ['#2f7f58', '#2a714e', '#378c63'])), [x, y, high(x, y) - .06]));
    for (const [x, y, s] of [[-2.4, -2.9, .3], [-2.9, -2.5, .18], [1.4, -3.5, .26], [-4.2, -.9, .2]]) f.push(...put(rock(R, s, '#939aa6'), [x, y, high(x, y)]));
    return f;
  },
  // Carousel Park: a big wheel with coloured cabins, a carousel, a ticket booth and balloons
  park() {
    const R = rng(88), n = noise(41), wob = wobble(R, 27, .12), road = path2([[-.1, -5], [0, -3.4], [.35, -2.2], [.1, -.6]], .42);
    const paved = (x, y) => hypot((x + 1.95) / 1.7, (y + .75) / 1.5) < 1 || hypot((x - 1.45) / 2.0, (y - .75) / 1.0) < 1, high = (x, y) => .16 + .3 * n(x * .6 + 2, y * .6 + 3) * (paved(x, y) || road(x, y) ? .12 : 1);
    const g = ground(R, { rim: a => 4.7 * wob(a), high, paint: (x, y) => paved(x, y) || road(x, y) ? one(R, ['#f3dcae', '#ebcf9b', '#f8e6bf', '#efd5a4']) : one(R, ['#83cc55', '#92d862', '#76c04b', '#a0e06e', '#7fc851']) });
    const f = [...g.top, ...under(R, g.edge, { deep: 4.5, bands: [['#a9744a', '#99683f', '#b78155'], ['#8f6a58', '#80604f', '#9d7664'], ['#75606a', '#69555f', '#826c76'], ['#5c4f60', '#514556', '#685a6b']] })];
    // the big wheel: two rims, spokes, eight cabins that hang from it, and its legs
    const r = 2.1, hub = 2.72, m = 16, wheel = [], at = (i, y, k = r) => [k * cos(i / m * TAU + .2), y, hub + k * sin(i / m * TAU + .2)], cab = ['#ef5350', '#ffca3a', '#35b1ea', '#8a6fe0', '#ff8f3f', '#4cc27a', '#f26fb0', '#f7f5ee'];
    for (let i = 0; i < m; i++) {
      for (const y of [-.2, .2]) wheel.push(...tube(at(i, y), at(i + 1, y), .055, .055, 4, i % 2 ? '#ffffff' : '#ff6f7f'));
      if (i % 2 === 0) wheel.push(...tube([0, -.16, hub], at(i, -.2), .032, .032, 4, '#dfe7f5'), ...tube(at(i, -.2), at(i, .2), .035, .035, 4, '#b9c5dc'));
    }
    for (let i = 0; i < 8; i++) { const [x, , z] = at(i * 2, 0), c = cab[i]; wheel.push(...put([...lathe(8, [[.15, -.62], [.24, -.5], [.24, -.3]], c), ...lathe(8, [[.2, -.3], [.2, -.12]], '#dff3fb', { glow: .08 }), ...lathe(8, [[.29, -.12], [0, .05]], shade(c, .82))], [x, 0, z])); }
    for (const y of [-.42, .42]) for (const x of [-1.05, 1.05]) wheel.push(...tube([x, y * 1.5, 0], [0, y, hub], .085, .06, 5, '#4a6fa8'));
    wheel.push(...tube([0, -.52, hub], [0, .52, hub], .17, .17, 8, '#ffcf4a'), ...put(box(2.7, 1.5, .14, '#7f8db0', '#a9b5cf'), [0, 0, 0]));
    f.push(...put(wheel, [1.5, .95, high(1.5, .95) - .04], -.2));
    // the carousel: a striped roof over seven horses
    const ride = [...lathe(14, [[1.24, 0], [1.24, .16]], '#d8485a', { cap: '#f9e4b7' }), ...lathe(8, [[.26, .16], [.26, 1.3]], '#ffd35c')];
    for (let i = 0; i < 7; i++) { const a = i / 7 * TAU + .25, x = .93 * cos(a), y = .93 * sin(a), z = i % 2 ? .52 : .66; ride.push(...tube([x, y, .16], [x, y, 1.3], .028, .028, 4, '#ffcf4a'), ...put([...put(blob(.15, cab[i], { R, detail: 0, jit: .04, sq: [1.7, .8, .95] }), [0, 0, 0]), ...put(blob(.1, cab[i], { R, detail: 0, jit: .04, sq: [1, .8, 1.5] }), [.24, 0, .16])], [x, y, z], a + PI / 2)); }
    for (let i = 0; i < 14; i++) { const a = i / 14 * TAU, b = (i + 1) / 14 * TAU, q = (k, t, z) => [k * cos(t), k * sin(t), z], c = i % 2 ? '#fff6e6' : '#f0596b'; ride.push(F([q(1.42, a, 1.3), q(1.42, b, 1.3), q(.62, b, 1.86), q(.62, a, 1.86)], c), F([q(.62, a, 1.86), q(.62, b, 1.86), [0, 0, 2.34]], c), F([q(1.42, a, 1.3), q(1.43, (a + b) / 2, 1.06), q(1.42, b, 1.3)], i % 2 ? '#f0596b' : '#ffd35c', { two: true }), F([q(1.42, b, 1.3), q(1.42, a, 1.3), q(.2, a, 1.34), q(.2, b, 1.34)], '#c9a57a')); }
    ride.push(...put(blob(.13, '#ffcf4a', { R, detail: 0, jit: 0, glow: .15 }), [0, 0, 2.42]));
    f.push(...put(ride, [-1.95, -.75, high(-1.95, -.75) - .02]));
    // the ticket booth, under an awning with stripes
    const booth = [...box(.82, .6, .86, '#58b7e6'), ...[sheet(0, .42, .5, .3, '#28476b'), sheet(0, .34, .62, .08, '#ffffff')].map(s => ({ ...s, p: s.p.map(p => [p[0], -.312, p[2]]) })), ...put(gable(.96, .74, .3, '#f0596b', '#ffe9c9'), [0, 0, .86]), ...[0, 1, 2, 3, 4].map(i => F([[-.45 + i * .18, -.31, .86], [-.27 + i * .18, -.31, .86], [-.27 + i * .18, -.62, .7], [-.45 + i * .18, -.62, .7]], i % 2 ? '#fff6e6' : '#f0596b', { two: true }))];
    f.push(...put(booth, [1.55, -2.0, high(1.55, -2.0) - .02], -.25));
    // balloons on a stand
    const [bx, by] = [2.95, -1.35], bz = high(bx, by);
    f.push(...put(lathe(6, [[.16, 0], [.16, .3]], '#7f8db0'), [bx, by, bz]));
    for (const [dx, dy, z, c] of [[0, 0, 2.05, '#ff5d73'], [-.36, .05, 1.72, '#ffd23f'], [.36, .1, 1.78, '#3fb8e8'], [.1, -.28, 1.5, '#8bd450'], [-.18, .3, 2.0, '#b388eb']]) f.push(...tube([bx, by, bz + .3], [bx + dx, by + dy, bz + z - .2], .012, .012, 3, '#eef3f7'), ...put(blob(.23, c, { R, jit: 0, sq: [1, 1, 1.16], glow: .06 }), [bx + dx, by + dy, bz + z]));
    // lamps along the path
    for (const [x, y] of [[-.72, -3.1], [.78, -3.0]]) f.push(...put([...tube([0, 0, 0], [0, 0, .95], .04, .035, 5, '#4a5a78'), ...put(blob(.13, '#ffe9a0', { R, detail: 0, jit: 0, glow: .5 }), [0, 0, 1.03])], [x, y, high(x, y) - .02]));
    for (const [x, y, h] of [[-3.5, 1.5, 1.7], [-2.5, 2.4, 1.9], [-1.2, 2.9, 1.7], [-.4, 2.2, 1.35], [3.8, 1.2, 1.4], [2.6, 3.0, 1.6], [-4.0, -.3, 1.15]]) f.push(...put(tree(R, h, one(R, ['#5fb83f', '#7bcb4a', '#4fa83c'])), [x, y, high(x, y) - .05]));
    for (const [x, y, s, c] of [[-3.4, -2.1, .26, '#5fb03f'], [-1.6, -3.3, .24, '#74c24c'], [2.6, -2.9, .26, '#5fb03f'], [3.9, -.4, .24, '#74c24c'], [.2, 3.6, .24, '#5fb03f']]) f.push(...put(bush(R, s, c), [x, y, high(x, y)]));
    for (const [x, y, c] of [[-2.7, -2.75, '#ff7aa8'], [-2.45, -3.0, '#ffd23f'], [-3.0, -2.6, '#ffffff'], [2.0, -3.3, '#ff7aa8'], [2.3, -3.2, '#ffd23f'], [3.5, -1.9, '#ffffff'], [3.7, -1.6, '#ff7aa8']]) f.push(...put(blob(.11, c, { R, detail: 0, jit: .1, sq: [1, 1, .8] }), [x, y, high(x, y) + .08]));
    return f;
  },
  // Windmill Valley: three windmills over fields of wheat and lavender, a barn, haystacks and a stream
  mill() {
    const R = rng(95), n = noise(52), wob = wobble(R, 31, .13), river = path2([[-2.0, 5], [-1.9, 2.6], [-2.5, 1.0], [-1.7, -.6], [-2.1, -2.2], [-2.3, -5]], .36), road = path2([[1.0, -5], [.8, -3.4], [.2, -1.9], [.1, -.4]], .32);
    const high = (x, y) => river(x, y) ? .03 : .17 + .34 * max(0, n(x * .5 + 1, y * .5 + 2)) * (y > -1 ? 1.2 : .2) + .5 * Math.exp(-((x - .1) ** 2 + (y - 1.0) ** 2) / 1.6);
    const g = ground(R, { rim: a => 4.75 * wob(a), high, step: .55, paint: (x, y) => river(x, y) ? one(R, ['#4fbfe2', '#3fb0d8', '#66cdea']) : road(x, y) ? one(R, ['#dcbf8a', '#d2b37c', '#e6cb99']) : one(R, ['#8fcb52', '#9dd65f', '#82bf48', '#a9de6c', '#8ac64e']) });
    const f = [...g.top, ...under(R, g.edge, { deep: 4.6, bands: [['#9a7343', '#8b663a', '#a87f4e'], ['#84705c', '#776451', '#917d69'], ['#6f6a68', '#635e5d', '#7c7775'], ['#565660', '#4b4b55', '#61616b']] })];
    // rows of crops: wheat in front on the right, lavender on the left
    const row = (x, y, l, c, h = .2) => { for (let i = 0, k = round(l / .42); i < k; i++) { const u = x + (i + .5) * l / k; f.push(...put(box(l / k * .94, .2, h * (.85 + R() * .3), shade(c, .93), c), [u, y + (R() - .5) * .03, high(u, y) - .03])); } };
    for (let j = 0; j < 6; j++) row(1.45 + j * .05, -2.55 + j * .36, 2.35 - abs(j - 2.6) * .16, j % 2 ? '#f0c440' : '#f7d25a', .27);
    for (let j = 0; j < 4; j++) row(-3.75 + j * .02, -1.45 + j * .34, 1.15 + (j < 3 ? .1 : 0), j % 2 ? '#a184dc' : '#8f6fd0', .2);
    // a windmill: a white tower, a cap and four sails with their frames
    const mill = (turn, cap) => {
      const o = [...lathe(8, [[.9, 0, '#a59a8d'], [.84, .3], [.68, 1.25, '#efe4cf'], [.52, 2.25]], '#fbf3e2'), ...put(lathe(8, [[.62, 0], [.58, .22], [.34, .52], [0, .66]], cap), [0, 0, 2.22])], ax = [0, -.74, 2.5];
      o.push(...[sheet(0, 0, .34, .62, '#7a4c30'), sheet(0, 1.05, .2, .26, '#5a88a6')].map((s, i) => ({ ...s, p: s.p.map(p => [p[0], -(i ? .7 : .85) - .005 + p[2] * .06, p[2]]) })));
      o.push(...tube([0, -.4, 2.5], ax, .09, .09, 6, '#6b4a33'), ...put(blob(.13, '#6b4a33', { R, detail: 0, jit: 0 }), ax));
      for (let i = 0; i < 4; i++) {
        const a = turn + i * PI / 2, d = [cos(a), 0, sin(a)], s = [-sin(a), 0, cos(a)], p = (u, v, y = 0) => add(add(add(ax, mul(d, u)), mul(s, v)), [0, y, 0]);
        o.push(...tube(p(0, 0), p(1.95, 0), .045, .03, 4, '#7a5337'), F([p(.38, .03, -.02), p(1.9, .03, -.02), p(1.9, .46, .05), p(.38, .4, .05)], '#fffaf0', { two: true, glow: .05 }));
        for (const u of [.38, .88, 1.38, 1.88]) o.push(F([p(u, .03, -.045), p(u + .05, .03, -.045), p(u + .05, .46, .02), p(u, .46, .02)], '#9a6f4c', { two: true }));
        o.push(F([p(.38, .42, .02), p(1.92, .45, .02), p(1.92, .5, .02), p(.38, .46, .02)], '#9a6f4c', { two: true }));
      }
      return o;
    };
    f.push(...put(mill(.42, '#c4573a'), [.1, 1.0, high(.1, 1.0) - .12], -.12, 1.16), ...put(mill(.95, '#4d7fb0'), [2.95, 2.0, high(2.95, 2.0) - .06], -.2, .68), ...put(mill(.1, '#d79a3a'), [-3.05, 2.25, high(-3.05, 2.25) - .06], .1, .56));
    // the barn, haystacks, and a fence along the road
    const barn = [...box(1.2, .9, .62, '#c8473b'), ...put(gable(1.32, 1.06, .56, '#6d5145', '#c8473b'), [0, 0, .62]), ...[sheet(0, 0, .4, .5, '#f4ead6'), sheet(-.4, .2, .18, .2, '#f4ead6'), sheet(.4, .2, .18, .2, '#f4ead6')].map(s => ({ ...s, p: s.p.map(p => [p[0], -.46, p[2]]) }))];
    f.push(...put(barn, [-.75, -1.45, high(-.75, -1.45) - .03], .28));
    for (const [x, y, s] of [[1.05, -.55, 1], [-.95, -2.75, .85], [3.75, -.2, .9], [-3.3, .55, .8]]) f.push(...put(lathe(9, [[.33, 0], [.37, .2], [.25, .48], [0, .68]], '#ecc451'), [x, y, high(x, y) - .02], 0, s));
    for (let i = 0; i < 6; i++) { const x = 1.42 - i * .1, y = -3.6 + i * .32; f.push(...put(box(.07, .07, .34, '#fbf6ea'), [x, y, high(x, y) - .03])); if (i < 5) for (const z of [.14, .26]) f.push(...tube([x, y, high(x, y) + z], [x - .1, y + .32, high(x - .1, y + .32) + z], .022, .022, 4, '#fbf6ea')); }
    for (const [x, y, h] of [[1.55, 2.9, 1.5], [2.0, 2.35, 1.2], [-1.0, 3.3, 1.5], [-1.15, 2.35, 1.2], [4.0, 1.0, 1.3], [-4.1, .2, 1.1], [-3.9, 1.3, 1.25]]) f.push(...put(tree(R, h, one(R, ['#6bb23f', '#7fc24a', '#5aa038'])), [x, y, high(x, y) - .05]));
    for (const [x, y, s] of [[-1.35, .55, .16], [-1.5, -2.4, .2], [2.6, -3.1, .22], [-3.4, -2.2, .24]]) f.push(...put(rock(R, s, '#a7a39a'), [x, y, high(x, y)]));
    f.push(...falls(R, [[-2.35, -4.02]], .34, ['#d4f6f8', '#b4edf2', '#eefcfd', '#a2e6ee'], a => 4.75 * wob(a)));
    return f;
  },
  // Prime Volcano: a mountain of dark rock with a lake of lava, that runs down to the rim and over it, and a jungle at its foot
  volcano() {
    const R = rng(104), n = noise(63), wob = wobble(R, 36, .14), flow = path2([[.35, -1.2], [.1, -2.3], [.65, -3.3], [.5, -5]], .34), side = path2([[-2.1, -.2], [-2.9, -.9], [-3.4, -1.6]], .26);
    const high = (x, y) => flow(x, y) || side(x, y) ? .1 : .2 + .22 * n(x * .7, y * .7 + 5) + .35 * clamp((3.1 - hypot(x, y - .8)) / 1.2);
    const LAVA = ['#ff8a2b', '#ffa53a', '#ff6f22', '#ffc04d'], hot = f => LAVA.includes(f.c) ? { ...f, glow: .42 } : f;
    const g = ground(R, { rim: a => 4.7 * wob(a), high, step: .52, paint: (x, y) => flow(x, y) || side(x, y) ? one(R, LAVA) : hypot(x, y - .8) < 3.15 + .5 * n(x, y) ? one(R, ['#6a5058', '#5d454f', '#775b62', '#54404a']) : one(R, ['#5d9e47', '#6bad50', '#528f40', '#7aba5a']) });
    const f = [...g.top.map(hot), ...under(R, g.edge, { deep: 4.8, tips: 4, rough: .32, bands: [['#6b4a4d', '#5e4045', '#785558'], ['#574049', '#4b3640', '#634a53'], ['#463441', '#3b2b38', '#523e4b'], ['#36293a', '#2d2231', '#413243']] })];
    // the mountain: rows of points around it, higher and higher, with streams of lava between some of them
    const N = 20, prof = [[3.0, -.1], [2.35, .72], [1.78, 1.5], [1.32, 2.3], [.98, 2.95], [.8, 3.12], [.62, 2.86]], P = prof.map(([r, z], i) => Array.from({ length: N }, (_, j) => { const a = (j + (i % 2) / 2) / N * TAU, k = r * (1 + (i < 5 ? .16 : .06) * (R() - .5)); return [k * cos(a), k * sin(a) * .94, z + (i && i < 5 ? .26 : .1) * (R() - .5)]; }));
    const stream = (i, j) => { const k = j % N; return i > 4 ? 0 : k === 14 || k === 15 && i < 3 || k === 13 && i > 2 || k === 11 && i < 2 || k === 12 && i > 1 && i < 4 || k === 18 && i > 1; };
    for (let i = 0; i + 1 < prof.length; i++) for (let j = 0; j < N; j++) {
      const a = P[i][j], b = P[i][(j + 1) % N], o = i % 2, c = P[i + 1][(j + o) % N], d = P[i + 1][(j + o + N - 1) % N], col = () => i > 4 ? one(R, ['#a5483a', '#b9553c', '#8f3d38']) : i === 4 ? one(R, ['#7d5a5c', '#8a6564', '#705056']) : one(R, ['#6b525d', '#5e4652', '#785d67', '#54404c']);
      for (const [t, k] of [[[a, b, c], j], [[d, a, c], j]]) f.push(put([hot(F(t, stream(i, k) ? one(R, LAVA) : col()))], [.05, .85, high(0, .8) - .35])[0]);
    }
    f.push(...put([F(ring(12, .72, 0), '#ffb13d', { glow: .75 }), ...put([F(ring(7, .36, .02), '#ffe27a', { glow: .9 })], [.05, .02, 0])], [.05, .85, high(0, .8) + 2.62]));
    // smoke, and sparks that fly out
    for (const [x, y, z, r, c] of [[.1, .9, 4.0, .34, '#c9bfc4'], [-.2, 1.0, 4.5, .46, '#d8d0d4'], [.4, 1.05, 4.72, .4, '#e4dee1'], [.1, 1.1, 5.25, .52, '#efebed']]) f.push(...put(blob(r, c, { R, jit: .14, sq: [1.15, 1, .9], glow: .05 }), [x, y, z]));
    for (const [x, z, r] of [[-1.0, 4.1, .1], [1.05, 4.0, .12], [.95, 4.6, .07], [-.75, 4.75, .07], [-1.35, 3.55, .07]]) f.push(...put(blob(r, '#ffb13d', { R, detail: 0, jit: .1, glow: .6 }), [x, .7, z]));
    for (const [x, y, h] of [[-3.1, 1.9, 1.6], [-3.75, 1.0, 1.35], [3.4, 1.4, 1.65], [3.85, .3, 1.3], [2.9, -2.1, 1.45], [2.2, -2.9, 1.15], [-1.7, -2.75, 1.5], [-2.35, -2.5, 1.2], [-2.3, 3.0, 1.4], [2.4, 3.0, 1.5]]) f.push(...put(palm(R, h), [x, y, high(x, y) - .06]));
    for (const [x, y, s] of [[-1.05, -3.2, .26], [1.6, -3.0, .24], [3.45, -1.2, .28], [-3.9, -.1, .26], [1.55, 3.6, .26], [-1.2, 3.7, .26]]) f.push(...put(bush(R, s, one(R, ['#4f9440', '#62a84c'])), [x, y, high(x, y)]));
    const many = (x, y, list) => { for (const [dx, dy, r, h, c, a, d] of list) f.push(...put(lean(gem(R, r, h, c), a, d), [x + dx, y + dy, high(x + dx, y + dy) - .1])); };
    many(1.9, -1.75, [[0, 0, .24, 1.05, '#ff6b5a', .12, 0], [.3, .1, .17, .7, '#ff9470', .4, .3], [-.27, .05, .16, .62, '#ff5148', -.35, 0]]);
    many(-1.05, -2.1, [[0, 0, .17, .66, '#ffb84d', .1, 2], [.22, -.05, .12, .42, '#ffd070', .4, 0]]);
    for (const [x, y, s] of [[-.6, -3.6, .24], [1.35, -2.35, .18], [-3.1, -2.3, .26], [3.2, -2.7, .2]]) f.push(...put(rock(R, s, '#5b4852'), [x, y, high(x, y)]));
    f.push(...falls(R, [[.55, -4.4]], .36, ['#ff8a2b', '#ffb347', '#ff6f22', '#ffd070'], a => 4.7 * wob(a), .42));
    return f;
  },
  // Olympiad Peak: a snowy mountain with a flag on its top, a cabin, pines under snow, and a podium with a golden cup
  peak() {
    const R = rng(113), n = noise(71), wob = wobble(R, 44, .12), road = path2([[1.0, -5], [.9, -3.5], [.6, -2.6]], .36), ice = (x, y) => hypot((x - 2.95) / .95, (y + .75) / .62) < 1;
    const high = (x, y) => ice(x, y) ? .06 : .2 + .24 * n(x * .6 + 4, y * .6);
    const SNOW = ['#f2f7fc', '#e6eef7', '#fbfdff', '#dce8f4'], ROCK = ['#76859f', '#68778f', '#8593ad', '#5d6b84'];
    const g = ground(R, { rim: a => 4.65 * wob(a), high, paint: (x, y) => ice(x, y) ? one(R, ['#a9dcf2', '#bfe7f7', '#95d0ec']) : road(x, y) ? one(R, ['#cdd6e4', '#c0cadb', '#d8e0ec']) : one(R, SNOW) });
    const f = [...g.top, ...under(R, g.edge, { deep: 4.7, rough: .26, bands: [['#b8d3ea', '#a6c5e0', '#c9e0f2'], ['#8fa9c6', '#829cba', '#9db7d2'], ['#6b83a4', '#5f7696', '#7891b2'], ['#4c6080', '#425573', '#576c8d']] })];
    // a mountain: rows of points around it; snow lies on what is high, and further down only here and there
    const mount = (x, y, r, h, snow, N = 13) => {
      const prof = [[1, 0], [.76, .2], [.53, .43], [.33, .66], [.15, .86]], P = prof.map(([k, z], i) => Array.from({ length: N }, (_, j) => { const a = (j + (i % 2) / 2) / N * TAU, q = r * k * (1 + .3 * (R() - .5)); return [q * cos(a), q * sin(a), z * h + (i ? h * .07 * (R() - .5) : -.1)]; })), top = [0, 0, h], out = [];
      const col = t => { const c = centre(t), u = normal(t); return c[2] / h + (u[0] < 0 ? .07 : -.07) + (R() - .5) * .16 > snow ? one(R, SNOW) : one(R, ROCK); };
      for (let i = 0; i + 1 < P.length; i++) for (let j = 0; j < N; j++) { const a = P[i][j], b = P[i][(j + 1) % N], o = i % 2, c = P[i + 1][(j + o) % N], d = P[i + 1][(j + o + N - 1) % N]; for (const t of [[a, b, c], [d, a, c]]) out.push(F(t, col(t))); }
      const L = P[P.length - 1]; for (let j = 0; j < N; j++) { const t = [L[j], L[(j + 1) % N], top]; out.push(F(t, one(R, SNOW))); }
      return put(out, [x, y, .15]);
    };
    f.push(...mount(-.35, 1.0, 2.75, 4.5, .56, 15), ...mount(2.2, 1.75, 1.85, 2.75, .58), ...mount(-2.95, 1.7, 1.6, 2.2, .55, 11));
    f.push(...put([...tube([0, 0, -.2], [0, 0, .95], .04, .03, 5, '#7a5337'), F([[0, 0, .92], [0, 0, .42], [.86, .05, .66]], '#ef4444', { two: true, glow: .06 })], [-.35, 1.0, 4.6]));
    // the podium, with the cup on its highest step
    const step = (x, h, c, k) => [...put(box(.62, .62, h, shade('#f7f9fc', .95), c), [x, 0, 0]), { ...sheet(x, h * .5 - .12, .1, .24, k), p: sheet(x, h * .5 - .12, .12, .24, k).p.map(p => [p[0], -.318, p[2]]) }];
    const cup = [...lathe(8, [[.17, 0], [.17, .06], [.05, .1], [.05, .22], [.15, .3], [.21, .42], [.23, .62]], '#ffcf4a', { glow: .16, cap: '#d99a1f' }), ...[-1, 1].flatMap(k => tube([k * .2, 0, .56], [k * .34, 0, .48], .03, .03, 4, '#ffcf4a').concat(tube([k * .34, 0, .48], [k * .14, 0, .34], .03, .03, 4, '#ffcf4a')))];
    f.push(...put([...step(-.62, .46, '#cfd8e6', '#8a97ad'), ...step(0, .74, '#ffe08a', '#e0a92e'), ...step(.62, .32, '#e9b98c', '#b87a45'), ...put(cup, [0, 0, .74], 0, 1.2)], [.55, -1.95, high(.55, -1.95) - .02], -.12));
    // the cabin, with snow on its roof and light in its window
    const hut = [...box(1.15, .9, .62, '#9a6a45'), ...put(gable(1.4, 1.16, .6, '#f4f8fd', '#8a5c3b'), [0, 0, .62]), ...put(box(.18, .18, .5, '#7c8796'), [.34, .2, .85]), ...[sheet(.02, 0, .26, .46, '#5b3a2a'), sheet(-.36, .22, .2, .2, '#ffe08a', { glow: .4 }), sheet(.38, .22, .2, .2, '#ffe08a', { glow: .4 })].map(s => ({ ...s, p: s.p.map(p => [p[0], -.46, p[2]]) }))];
    f.push(...put(hut, [-2.1, -1.35, high(-2.1, -1.35) - .03], .3));
    const fir = h => [...lathe(5, [[.055 * h, 0], [.045 * h, .22 * h]], WOOD), ...[[.27, .15, .55], [.22, .38, .77], [.155, .6, 1]].flatMap(([r, a, b], i) => { const a0 = R() * 6; return [...lathe(7, [[r * h, a * h], [r * h * .5, (a + (b - a) * .5) * h], [0, b * h]], shade('#2f7d62', 1 + i * .12), { a0 }).map((s, k) => k >= 7 && k < 14 ? { ...s, c: '#eef5fb' } : s)]; })];
    for (const [x, y, h] of [[-3.75, .1, 1.5], [-3.4, -.75, 1.2], [-3.1, -2.05, 1.35], [-2.2, -3.2, 1.0], [2.0, -2.75, 1.35], [2.65, -2.2, 1.6], [3.75, .3, 1.5], [3.4, 1.0, 1.2], [-1.45, -.75, 1.15], [1.75, -.45, 1.3]]) f.push(...put(fir(h), [x, y, high(x, y) - .05]));
    for (const [x, y, s] of [[-2.6, -2.75, .24], [1.55, -3.3, .2], [3.8, -1.6, .24], [-4.05, -.9, .2]]) f.push(...put(rock(R, s, '#8794ab'), [x, y, high(x, y)]));
    // a snowman beside the podium, and icicles under the rim
    f.push(...put([...put(blob(.27, '#ffffff', { R, jit: .03 }), [0, 0, .22]), ...put(blob(.18, '#ffffff', { R, jit: .03 }), [0, 0, .6]), ...tube([0, -.16, .6], [0, -.36, .58], .035, .005, 4, '#ff8a2b'), ...lathe(8, [[.2, .7], [.2, .74]], '#2f3a4f'), ...lathe(8, [[.13, .74], [.13, .96]], '#2f3a4f')], [-.98, -1.85, high(-.98, -1.85)], .1));
    for (let i = 0; i < 26; i++) { const e = g.edge[floor(i / 26 * g.edge.length)], l = .35 + R() * .6; if (e[1] < 1.6) f.push(...put(lathe(4, [[.001, -l], [.075, -.3]], '#d9eefb', { a0: R() }), [e[0] * .985, e[1] * .985, .02])); }
    return f;
  },
  // The practice problems: a training hall with three roofs, a gate, cherry trees and a pond
  hall() {
    const R = rng(77), n = noise(29), wob = wobble(R, 18, .13), road = path2([[.2, -5], [.1, -3.5], [.35, -2.3], [.3, -.6]], .42), pond = (x, y) => hypot((x + 2.75) / 1.15, (y + 1.35) / .8) < 1;
    const high = (x, y) => pond(x, y) ? .02 : .17 + .2 * n(x * .6 + 7, y * .6) + .3 * clamp((2.6 - hypot(x - .3, y - 1.1)) / .5);
    const g = ground(R, { rim: a => 4.65 * wob(a), high, paint: (x, y) => pond(x, y) ? one(R, ['#3fa9c9', '#52b8d5', '#3399bb']) : road(x, y) ? one(R, ['#d9d2c1', '#cdc5b3', '#e4ddcd']) : one(R, ['#7fb84f', '#8cc45a', '#72a945', '#98cf66']) });
    const f = [...g.top, ...under(R, g.edge, { deep: 4.5, bands: [['#86694a', '#785d41', '#937553'], ['#8a7b6d', '#7c6e61', '#988979'], ['#716a6c', '#645e61', '#7f787a'], ['#5a555c', '#4f4b52', '#66616a']] })];
    const roof = (w, t, h, c) => { const o = [], up = .2; for (let i = 0; i < 4; i++) { const q = s => put([F(s, c)], [0, 0, 0], i * PI / 2)[0], a = [-w, -w, up], b = [-w * .5, -w, .03], m = [w * .5, -w, .03], d = [w, -w, up], e = [t, -t, h], g2 = [-t, -t, h]; o.push(q([a, b, g2]), q([b, m, e, g2]), { ...q([m, d, e]), c: shade(c, .97) }); for (const s of [[a, b], [b, m], [m, d]]) o.push({ ...q([[s[0][0], s[0][1] + .02, s[0][2] - .1], [s[1][0], s[1][1] + .02, s[1][2] - .1], s[1], s[0]]), c: '#6b2f26' }); o.push({ ...q([[-w, -w, up - .1], [-t, -t, 0], [t, -t, 0], [w, -w, up - .1]]), c: '#7a4a36' }); } o.push(F([[-t, -t, h], [t, -t, h], [t, t, h], [-t, t, h]], c)); return o; };
    const hall = [...box(3.1, 3.1, .3, '#b9b2a4', '#cfc8b9')]; let z = .3;
    [[1.02, .78, 1.52], [.78, .66, 1.24], [.56, .56, .96]].forEach(([w, h, r], i) => {
      hall.push(...put(box(2 * w, 2 * w, h, '#f3e6c8').map(q => ({ ...q, glow: .16 })), [0, 0, z]));
      for (const s of [0, 1, 3]) { const q = [-1, -.34, .34, 1].map(k => sheet(k * (w - .05), 0, .1, h, '#a63d2f')), win = i ? [sheet(0, h * .25, w * .5, h * .45, '#6f8fa3')] : s === 0 ? [sheet(0, 0, .56, .58, '#5b3a2a')] : [sheet(0, .2, .5, .34, '#6f8fa3')]; hall.push(...put([...q, ...win].map((e, k) => ({ ...e, p: e.p.map(p => [p[0], -w - (k < 4 ? .02 : .012), p[2]]) })), [0, 0, z], s * PI / 2)); }
      z += h; hall.push(...put(roof(r, i < 2 ? r * .52 : .06, i < 2 ? .42 : .72, i % 2 ? '#c4412f' : '#d24b36'), [0, 0, z - .06])); z += i < 2 ? .3 : .66;
    });
    hall.push(...put(lathe(6, [[.09, 0], [.05, .3], [.11, .38], [0, .62]], '#ffcf4a', { glow: .1 }), [0, 0, z - .06]));
    f.push(...put(hall, [.3, 1.15, .42], -.3));
    const gate = [...[-.62, .62].flatMap(x => put(lathe(7, [[.1, 0], [.085, 1.35]], '#d8452f'), [x, 0, 0])), ...put(box(1.55, .14, .12, '#d8452f'), [0, 0, .98]), ...put(box(2.0, .2, .15, '#b93322', '#c93b29'), [0, 0, 1.3]), ...put(box(.14, .12, .24, '#d8452f'), [0, 0, 1.08])];
    f.push(...put(gate, [.12, -3.1, high(.12, -3.1) - .05], .06));
    const cherry = h => [...tube([0, 0, 0], [.05 * h, 0, .5 * h], .06 * h, .045 * h, 5, '#6f4632'), ...put(blob(.32 * h, '#f7a8c4', { R, jit: .13 }), [0, 0, .72 * h]), ...put(blob(.2 * h, '#ffc0d5', { R, jit: .13 }), [.24 * h, -.08 * h, .62 * h]), ...put(blob(.18 * h, '#f294b6', { R, jit: .13 }), [-.24 * h, .04 * h, .64 * h])];
    for (const [x, y, h] of [[-2.9, 1.5, 1.75], [-3.7, .2, 1.4], [3.3, .1, 1.6], [2.5, -1.9, 1.35], [3.2, 2.1, 1.5]]) f.push(...put(cherry(h), [x, y, high(x, y) - .05], R() * 6));
    for (const [x, y, h] of [[-1.8, 3.1, 1.7], [-2.6, 2.7, 1.4], [2.3, 3.2, 1.6]]) f.push(...put(pine(R, h), [x, y, high(x, y) - .05]));
    for (const [x, y] of [[-.85, -2.2], [1.35, -2.0]]) f.push(...put([...box(.24, .24, .32, '#a9a598'), ...put(box(.3, .3, .2, '#ffe9a8', '#ffe9a8').map(q => ({ ...q, glow: .35 })), [0, 0, .32]), ...put(lathe(4, [[.32, 0], [0, .24]], '#8d897d', { a0: PI / 4 }), [0, 0, .52])], [x, y, high(x, y) - .03], .2));
    for (const [x, y, s] of [[-3.8, -1.0, .24], [-1.7, -1.9, .22], [-2.1, -2.15, .14], [1.9, -3.2, .24], [3.8, -.9, .2]]) f.push(...put(rock(R, s, '#9a9ca0'), [x, y, high(x, y)]));
    for (const [x, y] of [[-1.5, -3.2], [2.9, -.9], [1.1, -3.55]]) f.push(...put(bush(R, .22, '#6aa648'), [x, y, high(x, y)]));
    return f;
  },
};

// ===================== The sea and the clouds =====================
// A tile of waves made of flat triangles, wide and low, that fits next to itself on all sides. Light from the top left.
function sea({ W = 720, H = 480, nx = 15, ny = 30, tones = ['#226d92', '#28769c', '#2f7fa4', '#3787ab', '#408fb1', '#4a97b8', '#559fbe', '#61a8c5', '#6fb1cb'] } = {}) {
  const R = rng(5), wrap = (i, n) => ((i % n) + n) % n, lattice = (sx, sy, seed) => { const n = noise(seed); return (x, y) => { const u = x / W * sx, v = y / H * sy, i = floor(u), j = floor(v), a = u - i, b = v - j, s = t => t * t * (3 - 2 * t), g = (p, q) => n(wrap(p, sx), wrap(q, sy)), l = (p, q, t) => p + (q - p) * t; return l(l(g(i, j), g(i + 1, j), s(a)), l(g(i, j + 1), g(i + 1, j + 1), s(a)), s(b)); }; };
  const big = lattice(4, 9, 1), mid = lattice(9, 19, 2), low = lattice(18, 34, 3), high = (x, y) => 26 * (1 - abs(big(x, y))) + 15 * mid(x, y) + 7 * low(x, y);
  const dx = W / nx, dy = H / ny, J = Array.from({ length: ny }, () => Array.from({ length: nx }, () => [(R() - .5) * dx * .8, (R() - .5) * dy * .95]));
  const V = (i, j) => { const [a, b] = J[wrap(j, ny)][wrap(i, nx)], x = (i + (wrap(j, 2) ? .5 : 0)) * dx + a, y = j * dy + b; return [x, y, high(x, y)]; }, T = [];
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const o = j % 2, a = V(i, j), b = V(i + 1, j), c = V(i + o, j + 1), d = V(i + o - 1, j + 1); T.push([a, b, c], [a, c, d]); }
  const light = norm([-.35, -.62, .8]), shine = T.map(t => { let n = norm(cross(sub(t[1], t[0]), sub(t[2], t[0]))); if (n[2] < 0) n = mul(n, -1); return dot(n, light) + (R() - .5) * .16; }), sorted = [...shine].sort((a, b) => a - b), group = tones.map(() => '');
  T.forEach((t, k) => {
    const g = min(tones.length - 1, floor(clamp(sorted.indexOf(shine[k]) / T.length) ** 1.12 * tones.length)), p = t.map(q => [round(q[0]), round(q[1])]);
    // a triangle over an edge of the tile is there again on the other side
    const xs = p.map(q => q[0]), ys = p.map(q => q[1]);
    for (const ox of [-W, 0, W]) for (const oy of [-H, 0, H]) if (max(...xs) + ox > -1 && min(...xs) + ox < W + 1 && max(...ys) + oy > -1 && min(...ys) + oy < H + 1) group[g] += `M${p[0][0] + ox} ${p[0][1] + oy}l${p[1][0] - p[0][0]} ${p[1][1] - p[0][1]} ${p[2][0] - p[1][0]} ${p[2][1] - p[1][1]}z`.replace(/ -/g, '-');
  });
  return { w: W, h: H, shapes: T.length, svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"><style>path{fill:currentColor;stroke:currentColor;stroke-width:.9;stroke-linejoin:round}</style><path color="${tones[4]}" d="M0 0h${W}v${H}H0z"/>${group.map((d, i) => `<path color="${tones[i]}" d="${d}"/>`).join('')}</svg>\n` };
}
// A cloud: a few ovals that noise pulls apart.
function cloud(seed, w, h, ovals) {
  return { w, h, shapes: ovals.length, svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}"><filter id="f" x="0" y="0" width="${w}" height="${h}" filterUnits="userSpaceOnUse"><feTurbulence type="fractalNoise" baseFrequency=".009 .012" numOctaves="5" seed="${seed}"/><feDisplacementMap in="SourceGraphic" scale="170" xChannelSelector="R" yChannelSelector="G"/><feGaussianBlur stdDeviation="1.6"/></filter>` +
    `<filter id="g" x="0" y="0" width="${w}" height="${h}" filterUnits="userSpaceOnUse"><feTurbulence type="fractalNoise" baseFrequency=".013 .017" numOctaves="4" seed="${seed + 3}"/><feDisplacementMap in="SourceGraphic" scale="150" xChannelSelector="R" yChannelSelector="G"/><feGaussianBlur stdDeviation="9"/></filter>` +
    `<g filter="url(#f)" fill="#f7fbfd">${ovals.map(([x, y, a, b, o]) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" opacity="${o}"/>`).join('')}</g><g filter="url(#g)" fill="#6d93a8" opacity=".34">${ovals.map(([x, y, a, b]) => `<ellipse cx="${x + 12}" cy="${y + b * .55}" rx="${round(a * .7)}" ry="${round(b * .4)}"/>`).join('')}</g></svg>\n` };
}
const OTHER = {
  sea: () => sea(),
  cloud1: () => cloud(8, 620, 340, [[310, 180, 190, 56, .82], [230, 150, 100, 48, .75], [400, 190, 120, 44, .7]]),
  cloud2: () => cloud(21, 520, 300, [[250, 150, 150, 46, .8], [330, 175, 90, 40, .7]]),
};

module.exports = { ISLES, OTHER, render };

// ===================== Writing the files =====================
// The bitmaps: [width in pixels, quality]. An island is 180 to 540 px wide on a page, and a pixel of the page is two or three on many
// screens. The bigger one hides more of the losses, so its quality can be lower.
const SIZES = name => name === 'sea' ? [[720, .8], [1440, .6]] : name.startsWith('cloud') ? [[480, .7]] : [[400, .78], [800, .66]];
// In the page: draw the picture at twice the size and make it smaller, which gives smoother edges.
const SHRINK = `async (svg, w, h, W, quality) => {
  const pic = new Image(), H = Math.round(W * h / w), canvas = (w, h) => { const c = new OffscreenCanvas(w, h), g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; return [c, g]; };
  pic.src = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' }));
  await pic.decode();
  const [big, g] = canvas(W * 2, H * 2), [out, o] = canvas(W, H);
  g.drawImage(pic, 0, 0, W * 2, H * 2); o.drawImage(big, 0, 0, W, H);
  const bytes = new Uint8Array(await (await out.convertToBlob({ type: 'image/webp', quality })).arrayBuffer());
  return btoa(Array.from(bytes, b => String.fromCharCode(b)).join(''));
}`;
async function main(want) {
  const dir = path.join(__dirname, 'art'), zlib = require('zlib'), kb = n => (n / 1024).toFixed(1) + ' KB';
  const all = [...Object.entries(ISLES).map(([k, f]) => ['isle-' + k, () => render(f())]), ...Object.entries(OTHER)].filter(([name]) => !want.length || want.includes(name));
  fs.mkdirSync(dir, { recursive: true });
  const web = await require('./browser.js').launch('ifelse-quest-art'), page = await web.page(400, 300);
  for (const [name, make] of all) {
    const t = Date.now(), r = make(), sizes = [];
    fs.writeFileSync(path.join(dir, name + '.svg'), r.svg);
    for (const [W, q] of SIZES(name)) {
      const bytes = Buffer.from(await page.eval(`await (${SHRINK})(${JSON.stringify(r.svg)}, ${r.w}, ${r.h}, ${W}, ${q})`), 'base64');
      fs.writeFileSync(path.join(dir, `${name}-${W}.webp`), bytes);
      sizes.push(`${W} px: ${kb(bytes.length)}`);
    }
    console.log(`${name.padEnd(12)} ${r.w} x ${r.h}, ${r.shapes} shapes, ${kb(r.svg.length)}, ${kb(zlib.gzipSync(r.svg, { level: 9 }).length)} gzipped; ${sizes.join(', ')}; ${Date.now() - t} ms`);
  }
  await web.close();
}
if (require.main === module) main(process.argv.slice(2)).then(() => process.exit(0), e => { console.error(e); process.exit(1); });
