// ===================== Start-up: loading the parts of the game the first screen does not need =====================
// build.js puts ASSETS (each part's file, with its ?v= hash) and DEPS (the parts each part uses) right above this.
// The map shows with only the scripts index.html lists. need('editor') loads a part once, after the parts it uses;
// the game calls it before it uses a part, and loads them all in the background once the map is up.
const STORE = 'ifelse-quest-v2', OLD_STORE = 'ifelse-quest-v1';
const LOADS = {}, FETCHED = new Set();
// Download a part and the parts it uses, without running them yet.
function prefetch(name) {
  if (FETCHED.has(name) || !ASSETS[name]) return;
  FETCHED.add(name);
  (DEPS[name] || []).forEach(prefetch);
  const l = document.createElement('link');
  l.rel = 'preload'; l.as = 'script'; l.href = ASSETS[name];
  document.head.append(l);
}
function need(name) {
  if (!LOADS[name]) {
    const deps = DEPS[name] || [];
    if (deps.length) prefetch(name); // download it while the parts it uses load
    LOADS[name] = Promise.all(deps.map(need)).then(() => new Promise((ok, fail) => {
      const s = document.createElement('script');
      s.src = ASSETS[name];
      s.onload = () => ok();
      s.onerror = () => { s.remove(); fail(new Error(`${name} did not load`)); };
      document.head.append(s);
    })).catch(e => { delete LOADS[name]; FETCHED.delete(name); throw e; });
  }
  return LOADS[name];
}
const needAll = (...names) => Promise.all(names.map(need));
// A link to a level or a practice problem, or a player who left the game on one, opens it right away: fetch what it needs.
// EARLY is such a level: its key, its number or the last word of its address. worlds.js, which has the list, fetches its texts.
let EARLY = '';
try {
  const at = /^#\/(levels|problems)(?:\/([^/?]+))?/.exec(location.hash);
  const s = at ? { view: at[2] ? 'level' : 'list', cur: at[2], x: at[1] === 'problems' } : JSON.parse(localStorage.getItem(STORE) || 'null');
  if (s && (s.view === 'level' || s.view === 'list')) {
    if (at ? s.x : s.view === 'list' || /^x/.test(s.cur)) prefetch('ex'); else if (s.cur) EARLY = String(s.cur).toLowerCase();
    if (s.view === 'level') ['pymini', 'editor'].forEach(prefetch);
  }
} catch (e) { /* storage may be blocked */ }
