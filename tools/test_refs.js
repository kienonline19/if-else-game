// Check the lessons of the References tab (refs.json, written by refs.py): node test_refs.js
// Every example must print in PyMini, the page's own Python, what the real Python printed. Every level and every problem
// must have three to six lessons, and every link must lead to one of the known sites. Whether the linked pages still
// exist needs the internet: python refs.py --links
const fs = require('fs'), path = require('path');
const PyMini = require('./pymini.js');
const rd = p => fs.readFileSync(path.join(__dirname, p), 'utf8');
const R = JSON.parse(rd('refs.json')), ex = JSON.parse(rd('ex.json')).ex;
const ORDER = new Function(rd('gen.js') + '; return ORDER;')().flat();
let bad = 0;
const fail = msg => { bad++; console.log('FAIL ' + msg); };

const HOSTS = { py: 'docs.python.org', rp: 'realpython.com', mf: 'www.mathsisfun.com', we: 'en.wikipedia.org', wv: 'vi.wikipedia.org', vn: 'wiki.vnoi.info', cp: 'cp-algorithms.com', vg: 'visualgo.net', mw: 'mathworld.wolfram.com', us: 'usaco.guide' };
for (const [s, [name, base, lang]] of Object.entries(R.sites)) {
  if (new URL(base).protocol !== 'https:' || new URL(base).host !== HOSTS[s] || !name || !['en', 'vi'].includes(lang)) fail(`site ${s} is odd: ${base}`);
}
let links = 0;
for (const [id, [group, title, text, code, out, urls]] of Object.entries(R.cards)) {
  let r;
  try { r = PyMini.run(code + '\n', []); } catch (e) { fail(`the example of ${id} does not compile: ${e.message}`); continue; }
  if (r.status !== 'ok') fail(`the example of ${id} stops with ${r.status}: ${r.stderr || r.error || ''}`);
  else if (r.stdout.replace(/ +$/gm, '').trimEnd() !== out) fail(`the example of ${id} prints ${JSON.stringify(r.stdout)}, the real Python ${JSON.stringify(out)}`);
  if (!'pma'.includes(group)) fail(`${id} has no group`);
  for (const [i, lang] of ['en', 'vi'].entries()) if (!title[i] || !text[i] || text[i].length > 420) fail(`${id} has no text or a very long one in ${lang}`);
  if (title[0] === title[1] || text[0] === text[1]) fail(`${id} is not translated`);
  if (urls.length < 2) fail(`${id} has fewer than two links`);
  for (const [s, p, t] of urls) {
    links++;
    if (!R.sites[s] || !p || !t || /^[a-z]+:|\/\/|\s$|^\s/.test(p)) fail(`${id} has an odd link: ${s} ${p}`);
    else if (new URL(R.sites[s][1] + p).host !== HOSTS[s]) fail(`${id} leads away from ${s}: ${p}`);
  }
}
const check = (what, have, want) => {
  for (const id of want) {
    const cs = (have[id] || '').split(' ').filter(Boolean);
    if (cs.length < 3 || cs.length > 6 || new Set(cs).size < cs.length || cs.some(c => !R.cards[c])) fail(`${what} ${id} has odd lessons: ${cs.join(' ')}`);
  }
  for (const id in have) if (!want.includes(id)) fail(`there is no ${what} ${id}`);
};
check('level', R.levels, ORDER);
check('problem', R.ex, ex.map(e => e.id));
for (const e of ex) if (!/ raise$/.test(R.ex[e.id] || '')) fail(`problem ${e.id} has no lesson about wrong input`);
console.log(`${Object.keys(R.cards).length} lessons with ${links} links, ${ORDER.length} levels, ${ex.length} problems, ${bad} problems found`);
process.exit(bad ? 1 : 0);
