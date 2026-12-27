// Write the 30 original levels' English texts (they live in src/levels.js) to old_texts.json,
// so the Python generator can check the Vietnamese texts against them. gen.py runs this itself.
const fs = require('fs'), path = require('path');
const src = fs.readFileSync(path.join(__dirname, 'src', 'levels.js'), 'utf8');
const start = src.indexOf('const OLDL'), end = src.indexOf('fillLevels(TESTS');
if (start < 0 || end < 0) throw new Error('OLDL or the fillLevels call not found');
const OLDL = new Function(src.slice(start, end) + '; return { OLDL, OLD_CODE };')();
const out = {};
OLDL.OLDL.forEach((L, i) => {
  const k = String(i + 1);
  out[k] = { t: L.t, tag: L.tag, story: L.story, task: L.task, inp: L.inp, out: L.out, lim: L.lim, ex: L.ex,
    hints: L.hints.concat(OLDL.OLD_CODE[k] ? [OLDL.OLD_CODE[k]] : []), code: L.code };
});
fs.writeFileSync(path.join(__dirname, 'old_texts.json'), JSON.stringify(out, null, 1));
console.log(Object.keys(out).length, 'old levels written');
