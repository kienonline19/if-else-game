// Build the game as a static site: node tools/build.js [site folder]   (default: the repo root, one folder up)
// The site is index.html + css/style.css + js/*.js, ready for GitHub Pages. Run python tools/gen.py first.
// Each asset is linked with ?v=<hash of its content>, so a new deploy never mixes old and new files in a browser cache.
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const dir = __dirname, read = p => fs.readFileSync(path.join(dir, p), 'utf8');
const missing = ['gen.js', 'sols.json'].filter(p => !fs.existsSync(path.join(dir, p)));
if (missing.length) throw new Error(`tools/${missing.join(' and tools/')} not found: run python tools/gen.py first`);
// The correct programs the examples player runs. They are stored reversed and in base64,
// so the answers do not show up when someone reads or searches the page's files.
const sols = JSON.parse(read('sols.json'));
const enc = s => Buffer.from(s, 'utf8').reverse().toString('base64');
fs.writeFileSync(path.join(dir, 'sols.js'), '// Correct programs for the examples player (reversed UTF-8, base64).\nconst SOLS = {\n' +
  Object.keys(sols).map(k => `  ${JSON.stringify(k)}: ${JSON.stringify(enc(sols[k]))},`).join('\n') + '\n};\n');
const JS = [
  ['js/pymini.js', ['src/py1.js', 'src/py2.js', 'src/py3.js', 'src/py4.js', 'src/pytrace.js', 'src/pyend.js']],
  ['js/data.js', ['gen.js', 'sols.js']],
  ['js/levels.js', ['src/levels.js']],
  ['js/i18n.js', ['src/i18n.js']],
  ['js/fx.js', ['src/fx.js']],
  ['js/ui.js', ['src/ui1.js', 'src/ui2.js']],
  ['js/autocomplete.js', ['src/ac.js']],
  ['js/player.js', ['src/player.js']],
  ['js/app.js', ['src/ui3.js']],
];
const site = path.resolve(process.argv[2] || path.join(dir, '..'));
const files = [['css/style.css', read('src/style.css')], ...JS.map(([out, parts]) => [out, parts.map(read).join('\n')])];
const hash = s => crypto.createHash('sha256').update(s).digest('hex').slice(0, 10);
let html = read('src/head.html') + read('src/body.html');
for (const [out, text] of files) {
  fs.mkdirSync(path.join(site, path.dirname(out)), { recursive: true });
  fs.writeFileSync(path.join(site, out), text);
  if (out.endsWith('.css')) html = html.replace(`href="${out}"`, `href="${out}?v=${hash(text)}"`);
}
html += JS.map(([out]) => `<script src="${out}?v=${hash(files.find(f => f[0] === out)[1])}"></script>\n`).join('') + '</body>\n</html>\n';
if (!html.includes('css/style.css?v=')) throw new Error('index.html does not link css/style.css');
fs.writeFileSync(path.join(site, 'index.html'), html);
// For the Node checks: the interpreter alone, and every script in page order.
fs.writeFileSync(path.join(dir, 'pymini.js'), files.find(f => f[0] === 'js/pymini.js')[1]);
fs.writeFileSync(path.join(dir, 'bundle.js'), JS.map(([out]) => files.find(f => f[0] === out)[1]).join('\n'));
const size = files.reduce((a, f) => a + Buffer.byteLength(f[1]), Buffer.byteLength(html));
console.log(`wrote ${site}: index.html + ${files.length} files, ${size} bytes`);
