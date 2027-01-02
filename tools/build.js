// Build the game as a static site: node tools/build.js [site folder]   (default: the repo root, one folder up)
// First run python tools/gen.py, python tools/ex_gen.py and python tools/refs.py, and once npm ci in tools/ (esbuild and
// CodeMirror).
// The site is index.html + css/style.css + css/img/*.webp + js/*.js, ready for GitHub Pages. The map needs only the scripts
// index.html lists, all deferred and minified. The other parts load when the game needs them, and in the background
// once the map is up (see src/boot.js): the levels of each section of the map and the ways to solve them, the Python interpreter, the
// code editor (CodeMirror), the lessons of the References tab and the list of practice problems. Each unit of problems is a part of
// its own, which loads when one of its problems opens.
// Each file is linked with ?v=<hash of its content>, so a new deploy never mixes old and new files in a browser cache.
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const dir = __dirname, read = p => fs.readFileSync(path.join(dir, p), 'utf8');
let esbuild;
try { esbuild = require('esbuild'); } catch (e) { throw new Error('esbuild not found: run npm ci in tools/ first'); }
const missing = (files, how) => { files = files.filter(p => !fs.existsSync(path.join(dir, p))); if (files.length) throw new Error(`tools/${files.join(' and tools/')} not found: run ${how} first`); };
missing(['gen.js', 'sols.json'], 'python tools/gen.py');
missing(['ex.json'], 'python tools/ex_gen.py');
missing(['refs.json'], 'python tools/refs.py');
const J = x => JSON.stringify(x), hash = s => crypto.createHash('sha256').update(s).digest('hex').slice(0, 10);
const out = new Map(), url = {}, put = (file, text) => { out.set(file, text); return `${file}?v=${hash(text)}`; };

// The levels, and from them the map's small index: each level's two titles and whether it is a boss.
const G = new Function(read('gen.js') + '\nreturn { TESTS, NEWL, ORDER, VI };')();
const OLD = new Function('fillLevels', 'TESTS', 'NEWL', 'VI', read('src/levels.js') + '\nreturn { OLDL, OLD_CODE };')(() => {});
const IDX = {};
for (const k of G.ORDER.flat()) {
  const b = /^\d+$/.test(k) ? OLD.OLDL[k - 1] : G.NEWL[k];
  IDX[k] = [b.t, (G.VI[k] && G.VI[k].t) || b.t, b.boss ? 1 : 0];
}
// Each section of the map has a script with its levels and one with the ways to solve them, so opening a level stays quick.
const { SECS, WORLDS } = new Function('ORDER', 'IDX', read('src/worlds.js') + '\nreturn { SECS, WORLDS };')(G.ORDER, IDX);
const KEYS = SECS.map((_, i) => G.ORDER.filter((_, w) => WORLDS[w].sec === i).flat()), only = (o, i) => J(Object.fromEntries(KEYS[i].filter(k => o[k]).map(k => [k, o[k]])));
// Answers are stored reversed and in base64, so they do not show up when someone reads or searches the page's files:
// SOLS, one correct program per level (Run uses it to work out the right answer for an input the player types),
// and SOLX, the ways to solve each level (see gen.py).
const enc = s => Buffer.from(s, 'utf8').reverse().toString('base64');
const sols = JSON.parse(read('sols.json'));
const solsJs = i => '// One correct program per level (reversed UTF-8, base64).\nObject.assign(SOLS, {\n' +
  KEYS[i].map(k => `  ${J(k)}: ${J(enc(sols[k]))},`).join('\n') + '\n});\n';
const solx = fs.existsSync(path.join(dir, 'solx.json')) ? JSON.parse(read('solx.json')) : {};
const solxJs = i => '// The ways to solve each level, slowest first (JSON, reversed UTF-8, base64).\nObject.assign(SOLX, {\n' +
  KEYS[i].filter(k => solx[k]).map(k => `  ${J(k)}: ${J(enc(J(solx[k])))},`).join('\n') + '\n});\n';

// The practice problems: the list, and a part for each unit.
const EX = require('./ex_pack.js')(JSON.parse(read('ex.json')), JSON.parse(read('ex_meas.json')));
const EX_PARTS = EX.parts.map((_, i) => `ex-${String(i + 1).padStart(2, '0')}`);

// CodeMirror, bundled from src/cm.js, with the licenses of the packages that go into it.
const cm = esbuild.buildSync({
  entryPoints: [path.join(dir, 'src/cm.js')], bundle: true, format: 'iife', globalName: 'CM', minify: true,
  target: 'es2020', charset: 'utf8', legalComments: 'none', write: false, metafile: true,
});
const pkgs = new Set(Object.keys(cm.metafile.inputs).map(f => (f.match(/node_modules\/((?:@[^/]+\/)?[^/]+)\//) || [])[1]).filter(Boolean));
const lic = new Map();
for (const p of [...pkgs].sort()) {
  const f = fs.readdirSync(path.join(dir, 'node_modules', p)).find(n => /^licen[cs]e/i.test(n));
  if (!f) throw new Error(`no license file in node_modules/${p}`);
  const text = fs.readFileSync(path.join(dir, 'node_modules', p, f), 'utf8').trim();
  lic.set(text, (lic.get(text) || []).concat(p));
}
const cmJs = '/*\n * The code editor: CodeMirror 6 (https://codemirror.net), bundled with esbuild. Its packages and their licenses:\n *\n' +
  [...lic].map(([text, ps]) => ` * ${ps.join(', ')}\n *\n` + text.split('\n').map(l => ` * ${l}`.trimEnd()).join('\n')).join('\n *\n') +
  '\n */\n' + cm.outputFiles[0].text;

// The pictures: bitmaps that art.js makes, <name>-<width>.webp. The pages show the islands (IMG: the width and height of each drawing,
// then its bitmaps, the small one first); the sea and the clouds are in style.css.
const IMG = {}, PIC = {};
for (const f of fs.readdirSync(path.join(dir, 'art')).filter(f => f.endsWith('.webp')).sort()) PIC[f] = put('css/img/' + f, fs.readFileSync(path.join(dir, 'art', f)));
for (const f of Object.keys(PIC)) {
  const [, name, W] = /^(.+)-(\d+)\.webp$/.exec(f), key = /^isle-(.+)/.exec(name);
  if (key) (IMG[key[1]] = IMG[key[1]] || /width="(\d+)" height="(\d+)"/.exec(read(`art/${name}.svg`)).slice(1).map(Number)).push([PIC[f], +W]);
}

// Every script, in the order it runs. The first group is what index.html lists; the rest load later.
const SRC = {
  boot: ['src/boot.js'], i18n: ['src/i18n.js'], levels: ['src/worlds.js'], fx: ['src/fx.js'],
  ui: ['src/ui1.js', 'src/ui2.js'], app: ['src/run.js', 'src/ui3.js', 'src/ui4.js', 'src/main.js'],
  data: ['src/levels.js'], loops: [], pymini: ['src/py1.js', 'src/pymath.js', 'src/py2.js', 'src/py3.js', 'src/py4.js', 'src/py5.js', 'src/py6.js', 'src/py7.js', 'src/py8.js', 'src/py9.js', 'src/py10.js', 'src/pydebug.js', 'src/pyend.js'],
  codemirror: [], editor: ['src/ac.js', 'src/ac_vi.js', 'src/editor.js', 'src/dbg.js'], refs: ['src/refs.js'], solutions: [], solutions2: [],
  ex: ['src/exjudge.js', 'src/i18n_ex.js', 'src/ex.js'], ...Object.fromEntries(EX_PARTS.map(n => [n, []])),
};
const FIRST = ['boot', 'i18n', 'levels', 'fx', 'ui', 'app'];
// The scripts share one scope, but for pymini: a function with the name of another one would take its place without a word.
const whose = {};
for (const f of Object.keys(SRC).filter(n => n !== 'pymini').flatMap(n => SRC[n])) for (const [, n] of read(f).matchAll(/^(?:async )?function\*? (\w+)/gm)) {
  if (Object.hasOwn(whose, n)) throw new Error(`the function ${n} is in ${whose[n]} and in ${f}`);
  whose[n] = f;
}
const DEPS = { editor: ['codemirror'], solutions: ['data'], solutions2: ['loops'], ...Object.fromEntries(EX_PARTS.map(n => [n, ['ex']])) };
const before = {
  // EX_LEVELS: how many practice problems are easy, medium and hard
  levels: `const ORDER = ${J(G.ORDER)};\nconst IDX = ${J(IDX)};\nconst EX_LEVELS = ${J(EX.levels)};\nconst IMG = ${J(IMG)};\n`,
  data: `const TESTS = ${only(G.TESTS, 0)};\nconst NEWL = ${only(G.NEWL, 0)};\nconst VI = ${only(G.VI, 0)};\n` + solsJs(0),
  loops: `// The levels about loops (from gen.js; see fillLevels in worlds.js).\nfillLevels(${only(G.TESTS, 1)},\n${only(G.NEWL, 1)},\n${only(G.VI, 1)});\n` + solsJs(1),
  refs: `// The lessons of the References tab, and which exercise gets which (see refs.py).\nconst REFS = ${J(JSON.parse(read('refs.json')))};\n`,
  solutions: solxJs(0), solutions2: solxJs(1),
  ex: EX.index, ...Object.fromEntries(EX_PARTS.map((n, i) => [n, EX.parts[i]])),
};
const plain = name => (before[name] || '') + SRC[name].map(read).join('\n');
const minJS = (code, name) => esbuild.transformSync(code, { minify: true, target: 'es2020', charset: 'utf8', legalComments: 'none', sourcefile: name }).code;
for (const name of Object.keys(SRC).filter(n => !FIRST.includes(n))) url[name] = put(`js/${name}.js`, name === 'codemirror' ? cmJs : minJS(plain(name), name));
before.boot = `const ASSETS = ${J(url)};\nconst DEPS = ${J(DEPS)};\n`;
for (const name of FIRST) url[name] = put(`js/${name}.js`, minJS(plain(name), name));
// The stylesheet is written in px. Turn those into rem (16px = 1rem), so the font size picked in Settings, which sets
// the page's root font size, scales the whole page. Hairlines (2px or less) and media queries stay in px.
const remify = src => src.split(/(@(?:media|supports|container)[^{]*)/).map((part, i) => i % 2 ? part :
  part.replace(/(-?(?:\d+\.?\d*|\.\d+))px\b/g, (m, n) => Math.abs(+n) <= 2 ? m : `${+(n / 16).toFixed(4)}rem`)).join('');
const styles = read('src/style.css').replace(/url\(img\/([\w.-]+)\)/g, (m, f) => { if (!PIC[f]) throw new Error(`no picture tools/art/${f}`); return `url(${PIC[f].slice(4)})`; });
const css = put('css/style.css', esbuild.transformSync(remify(styles), { loader: 'css', minify: true, charset: 'utf8' }).code);

// Some texts say how many there are: {levels}, {if} and {loops} (the levels of the two sections), and {problems}.
const COUNT = { levels: KEYS.flat().length, if: KEYS[0].length, loops: KEYS[1].length, problems: EX.levels.reduce((a, b) => a + b) };
let html = (read('src/head.html') + read('src/body.html') + '</body>\n</html>\n').replace(/\{(levels|if|loops|problems)\}/g, (m, k) => COUNT[k]);
html = html.replace('<link rel="stylesheet" href="css/style.css">', `<link rel="stylesheet" href="${css}">`)
  .replace('<!-- scripts -->', FIRST.map(n => `<script defer src="${url[n]}"></script>`).join('\n'));
if (!html.includes('css/style.css?v=') || !html.includes('js/app.js?v=')) throw new Error('index.html does not link the stylesheet and scripts');

const site = path.resolve(process.argv[2] || path.join(dir, '..'));
for (const sub of ['css', 'css/img', 'js']) {
  fs.mkdirSync(path.join(site, sub), { recursive: true });
  // Take away what an older build made and this one does not.
  for (const f of fs.readdirSync(path.join(site, sub))) if (/\.(js|css|svg|webp)$/.test(f) && !out.has(`${sub}/${f}`)) fs.unlinkSync(path.join(site, sub, f));
}
for (const [file, text] of out) fs.writeFileSync(path.join(site, file), text);
fs.writeFileSync(path.join(site, 'index.html'), html);
// For the Node checks: the interpreter alone, and our own scripts unminified in the order they run (without CodeMirror
// and the units of practice problems, which test_ex.js checks).
fs.writeFileSync(path.join(dir, 'pymini.js'), plain('pymini'));
fs.writeFileSync(path.join(dir, 'bundle.js'), Object.keys(SRC).filter(n => n !== 'codemirror' && !EX_PARTS.includes(n)).map(plain).join('\n'));
const zlib = require('zlib'), kb = n => (n / 1024).toFixed(1) + ' KB';
const gz = s => zlib.gzipSync(s, { level: 9 }).length;
const first = [html, out.get('css/style.css'), ...FIRST.map(n => out.get(`js/${n}.js`))];
console.log(`wrote ${site}: index.html + ${out.size} files`);
console.log(`first screen: ${kb(first.reduce((a, s) => a + Buffer.byteLength(s), 0))}, ${kb(first.reduce((a, s) => a + gz(s), 0))} gzipped`);
console.log(`pictures: ${kb([...out].filter(([f]) => f.endsWith('.webp')).reduce((a, [, s]) => a + s.length, 0))} in ${Object.keys(PIC).length} files`);
for (const name of Object.keys(SRC).filter(n => !FIRST.includes(n))) {
  const s = out.get(`js/${name}.js`);
  console.log(`  later: ${name.padEnd(10)} ${kb(Buffer.byteLength(s)).padStart(9)}, ${kb(gz(s)).padStart(8)} gzipped`);
}
