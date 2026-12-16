// Run the suggestion engine at every caret position of every starter code, code hint and model solution: node fuzz_ac.js
const fs = require('fs'), path = require('path');
const rd = p => fs.readFileSync(path.join(__dirname, p), 'utf8');
// The levels as the page builds them: the list from worlds.js (titles do not matter here), filled in by levels.js.
const api = new Function('esc', '$', rd('gen.js') + "const IDX = new Proxy({}, { get: () => ['', '', 0] });\n" +
  rd('src/worlds.js') + rd('src/levels.js') + rd('src/ui2.js') + rd('src/ac.js') +
  '\nreturn { LEVELS, acContext, acCands, acRank, acMark };')(s => String(s), () => null);
const sols = JSON.parse(rd('sols.json'));
const srcs = [];
for (const L of api.LEVELS) {
  srcs.push(['starter ' + L.k, L.code]);
  L.hints.forEach((h, i) => { if (Array.isArray(h)) srcs.push([`hint ${L.k}.${i + 1}`, h[1]]); });
  const s = sols[L.k];
  if (typeof s === 'string') srcs.push(['solution ' + L.k, s]);
  else if (s && typeof s === 'object') Object.values(s).forEach((c, i) => typeof c === 'string' && srcs.push([`solution ${L.k}.${i}`, c]));
}
let calls = 0, shown = 0, bad = 0, slow = 0, worst = 0;
const modes = {}, wrongInString = [];
for (const [name, src] of srcs) {
  for (let c = 0; c <= src.length; c++) {
    const t0 = process.hrtime.bigint();
    try {
      const ctx = api.acContext(src, c);
      calls++;
      if (ctx) {
        const items = api.acRank(api.acCands(ctx, src), ctx.word, ctx);
        items.forEach(it => api.acMark(it.w, ctx.word));
        if (items.length) shown++;
        const key = ctx.mode + (ctx.mode === 'member' ? ':' + (ctx.ty || 'any') : ':' + ctx.pos);
        modes[key] = (modes[key] || 0) + 1;
        if (!items.every(it => it && typeof it.w === 'string' && typeof (it.t || it.w) === 'string' && it.k && it.dt)) throw new Error('malformed item');
      }
    } catch (e) { bad++; if (bad < 6) console.log('ERROR', name, 'at', c, e.message); }
    const ms = Number(process.hrtime.bigint() - t0) / 1e6;
    if (ms > worst) worst = ms;
    if (ms > 5) slow++;
  }
  // Never suggest inside a string or a comment.
  const re = /#.*|"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'/g;
  let m;
  while ((m = re.exec(src))) for (let c = m.index + 1; c < m.index + m[0].length; c++) {
    if (m[0][0] !== '#' && /^[fF]/.test(src[m.index - 1] || '')) continue; // f-strings are skipped above too
    if (api.acContext(src, c)) wrongInString.push(`${name}@${c}`);
  }
}
console.log(`${srcs.length} programs, ${calls} caret positions, ${shown} with suggestions, ${bad} errors, slowest ${worst.toFixed(2)} ms, ${slow} over 5 ms`);
console.log('contexts:', JSON.stringify(modes));
console.log('suggestions inside strings/comments:', wrongInString.length, wrongInString.slice(0, 5).join(' '));
process.exit(bad || wrongInString.length ? 1 : 0);
