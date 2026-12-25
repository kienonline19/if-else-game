
// ===================== Code editor: CodeMirror 6 with the keys VS Code uses =====================
// This file and js/codemirror.js (CodeMirror itself, built from tools/src/cm.js) load after the first paint.
// ui2.js shows the code in #edPre until edMount() swaps in the real editor, so nothing jumps.
const C = CM;
const edSetErr = C.StateEffect.define();
const edErrField = C.StateField.define({
  create: () => C.Decoration.none,
  update(deco, tr) {
    if (tr.docChanged) deco = C.Decoration.none; // a red line goes away as soon as the code changes
    for (const e of tr.effects) if (e.is(edSetErr)) deco = e.value == null ? C.Decoration.none : C.Decoration.set([C.Decoration.line({ class: 'cm-errLine' }).range(e.value)]);
    return deco;
  },
  provide: f => C.EditorView.decorations.from(f),
});
const edLang = new C.Compartment(), edLock = new C.Compartment();
let edExt = null;

// ---------- breakpoints: a red dot on a line's number, set by clicking the number or with F9 ----------
// The debugger's Resume runs on until a line with a dot. Each level keeps its dots (S.bp), by line number.
class BpMark extends C.GutterMarker {}
BpMark.prototype.elementClass = 'cm-bp';
const bpMark = new BpMark();
const edBpToggle = C.StateEffect.define({ map: (pos, ch) => ch.mapPos(pos) });
const edBpLines = C.StateEffect.define();
const edBpField = C.StateField.define({
  create: () => C.RangeSet.empty,
  update(set, tr) {
    set = set.map(tr.changes);
    for (const e of tr.effects) {
      if (e.is(edBpToggle)) {
        const L = tr.state.doc.lineAt(e.value);
        let has = false;
        set.between(L.from, L.to, () => { has = true; });
        set = has ? set.update({ filter: from => from < L.from || from > L.to }) : set.update({ add: [bpMark.range(L.from)] });
      } else if (e.is(edBpLines)) {
        const doc = tr.state.doc;
        set = C.RangeSet.of(e.value.filter(n => n >= 1 && n <= doc.lines).map(n => bpMark.range(doc.line(n).from)), true);
      }
    }
    return set;
  },
});
// The lines with a dot, in order, each once.
function edBpList(state) {
  const out = new Set();
  state.field(edBpField).between(0, state.doc.length, from => { out.add(state.doc.lineAt(from).number); });
  return [...out].sort((a, b) => a - b);
}
function edBpAt(view, pos) {
  view.dispatch({ effects: edBpToggle.of(pos) });
  Sound.click();
}
function edBpSave() {
  if (!cur || !ED.view) return;
  const lines = edBpList(ED.view.state);
  if (lines.length) S.bp[cur.k] = lines; else delete S.bp[cur.k];
  save();
  if (typeof DBG !== 'undefined' && DBG) dbgBpChanged(lines);
}
const edBpLoad = view => view.dispatch({ effects: edBpLines.of(cur && S.bp[cur.k] || []) });

// ---------- the debugger's marks: the line it is on, lines it skipped, the box over the code it is working out,
// and the window of the function it is in, under the line that called it (dbg.js works out what to show) ----------
const edDbgSet = C.StateEffect.define();
const edDbgField = C.StateField.define({
  create: () => null,
  update(v, tr) {
    if (tr.docChanged) v = null;
    for (const e of tr.effects) if (e.is(edDbgSet)) v = e.value;
    return v;
  },
  provide: f => [
    C.EditorView.decorations.from(f, v => (v ? v.deco : C.Decoration.none)),
    C.gutterLineClass.from(f, v => (v ? v.gut : C.RangeSet.empty)),
  ],
});
class DbgAt extends C.GutterMarker {}
DbgAt.prototype.elementClass = 'cm-dbgAt';
const dbgAtMark = new DbgAt();
// The box: the expression with the parts worked out so far put in their places (html, made by dbg.js).
class DbgBox extends C.WidgetType {
  constructor(html) { super(); this.html = html; }
  eq(o) { return o.html === this.html; }
  toDOM() { const s = document.createElement('span'); s.className = 'cm-dbgBox'; s.innerHTML = this.html; return s; }
  ignoreEvent() { return true; }
}
// The window of a function: one element that dbg.js keeps up to date, shown as a block under a line.
class DbgWin extends C.WidgetType {
  constructor(el) { super(); this.el = el; }
  eq(o) { return o.el === this.el; }
  toDOM() { return this.el; }
  get estimatedHeight() { return this.el.offsetHeight || 160; }
  ignoreEvent() { return true; }
  destroy() { /* the element is kept for the next step */ }
}
// d: null (no marks), or { lines: [[line, class], ...], at: line, box: { from, to, html }, win: { line, el } }.
function edDebug(d) {
  const view = ED.view;
  if (!view) return;
  if (!d) { view.dispatch({ effects: edDbgSet.of(null) }); return; }
  const doc = view.state.doc, deco = [], line = n => doc.line(Math.min(Math.max(1, n), doc.lines));
  for (const [n, cls] of d.lines) if (n >= 1 && n <= doc.lines) deco.push(C.Decoration.line({ class: cls }).range(line(n).from));
  if (d.box && d.box.to > d.box.from && d.box.to <= doc.length) deco.push(C.Decoration.replace({ widget: new DbgBox(d.box.html) }).range(d.box.from, d.box.to));
  if (d.win) deco.push(C.Decoration.widget({ widget: new DbgWin(d.win.el), block: true, side: 1 }).range(line(d.win.line).to));
  const gut = d.at >= 1 && d.at <= doc.lines ? C.RangeSet.of([dbgAtMark.range(line(d.at).from)]) : C.RangeSet.empty;
  view.dispatch({ effects: edDbgSet.of({ deco: C.Decoration.set(deco, true), gut }) });
}
// While the debugger runs, the code can't change (the steps are of this code): no typing, no caret.
function edReadOnly(on) {
  if (!ED.view) return;
  ED.view.dispatch({ effects: edLock.reconfigure(on ? [C.EditorState.readOnly.of(true), C.EditorView.editable.of(false)] : []) });
}
// Bring a line into view, in the middle if it is out of sight.
function edShowLine(n, below) {
  const view = ED.view;
  if (!view || n < 1 || n > view.state.doc.lines) return;
  view.dispatch({ effects: C.EditorView.scrollIntoView(view.state.doc.line(n).from, { y: below ? 'start' : 'nearest', yMargin: 60 }) });
}

// Words CodeMirror shows in its own panels (search, go to line, problems), in the chosen language.
const ED_PHRASES = {
  vi: {
    'Find': 'Tìm', 'Replace': 'Thay bằng', 'next': 'tiếp', 'previous': 'trước', 'all': 'tất cả', 'match case': 'đúng hoa/thường',
    'regexp': 'biểu thức', 'by word': 'cả từ', 'replace': 'thay', 'replace all': 'thay hết', 'close': 'đóng',
    'current match': 'chỗ đang chọn', 'on line': 'ở dòng', 'replaced $ matches': 'đã thay $ chỗ', 'replaced match on line $': 'đã thay ở dòng $',
    'Go to line': 'Đến dòng', 'go': 'đi', 'Completions': 'Gợi ý', 'Diagnostics': 'Lỗi', 'No diagnostics': 'Không có lỗi',
    'Selection deleted': 'Đã xóa phần chọn', 'Control character': 'Ký tự điều khiển',
  },
};
const edLangExt = () => [
  C.EditorState.phrases.of(ED_PHRASES[LANG] || {}),
  C.EditorView.contentAttributes.of({ 'aria-label': t('codeAria'), spellcheck: 'false', autocapitalize: 'off', autocorrect: 'off', translate: 'no' }),
];

// Colours come from the page's CSS variables, so the editor follows the dark or light theme with no rebuild.
const edHighlight = () => C.HighlightStyle.define([
  { tag: [C.tags.keyword, C.tags.controlKeyword, C.tags.moduleKeyword], color: 'var(--sx-ctl)' },
  { tag: [C.tags.definitionKeyword, C.tags.operatorKeyword, C.tags.bool, C.tags.null, C.tags.self], color: 'var(--sx-kw)' },
  { tag: [C.tags.string, C.tags.special(C.tags.string)], color: 'var(--sx-str)' },
  { tag: [C.tags.number, C.tags.escape], color: 'var(--sx-num)' },
  { tag: [C.tags.comment, C.tags.lineComment], color: 'var(--sx-com)' },
  { tag: [C.tags.function(C.tags.variableName), C.tags.function(C.tags.propertyName), C.tags.function(C.tags.definition(C.tags.variableName))], color: 'var(--sx-fn)' },
  { tag: [C.tags.className, C.tags.definition(C.tags.className)], color: 'var(--sx-type)' },
  { tag: C.tags.propertyName, color: 'var(--sx-var)' },
  { tag: C.tags.invalid, color: 'var(--red)' },
]);

// Sizes in rem, like the stylesheet, so the editor follows the font size picked in Settings (hairlines stay in px).
const edRem = spec => {
  const one = v => typeof v !== 'string' ? v : v.replace(/(-?(?:\d+\.?\d*|\.\d+))px\b/g, (m, n) => Math.abs(+n) <= 2 ? m : `${+(n / 16).toFixed(4)}rem`);
  return Object.fromEntries(Object.entries(spec).map(([sel, st]) => [sel, Object.fromEntries(Object.entries(st).map(([k, v]) => [k, one(v)]))]));
};
const edTheme = () => C.EditorView.theme(edRem({
  '&': { height: '100%', color: 'var(--t1)', backgroundColor: 'var(--code)' },
  '&.cm-focused': { outline: 'none' },
  '.cm-scroller': { fontFamily: 'var(--mono)', lineHeight: '22px', fontVariantLigatures: 'none', overscrollBehavior: 'contain' },
  '.cm-content': { padding: '8px 0 40px', caretColor: 'var(--caret)' },
  '.cm-line': { padding: '0 18px 0 12px' },
  '.cm-cursor, .cm-dropCursor': { borderLeft: '2px solid var(--caret)' },
  '&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection': { backgroundColor: 'var(--sel)' },
  '.cm-selectionMatch': { backgroundColor: 'var(--fill)' },
  '.cm-searchMatch': { backgroundColor: 'var(--yellow-bg)', outline: '1px solid var(--yellow)' },
  '.cm-searchMatch.cm-searchMatch-selected': { backgroundColor: 'var(--blue-bg)', outline: '1px solid var(--blue)' },
  '.cm-gutters': { backgroundColor: 'var(--gutter)', color: 'var(--ln)', border: 'none' },
  '.cm-activeLineGutter': { backgroundColor: 'transparent', color: 'var(--ln-on)' },
  '.cm-activeLine': { backgroundColor: 'var(--act)' },
  '.cm-matchingBracket, &.cm-focused .cm-matchingBracket': { backgroundColor: 'var(--fill)', outline: '1px solid var(--line2)', color: 'inherit' },
  '.cm-nonmatchingBracket, &.cm-focused .cm-nonmatchingBracket': { color: 'var(--red)', backgroundColor: 'transparent' },
  '.cm-errLine': { backgroundColor: 'var(--red-bg)', boxShadow: 'inset 3px 0 0 var(--red)' },
  // breakpoints and the debugger (colours and the box are in style.css, shared with the function window)
  '.cm-lineNumbers .cm-gutterElement': { padding: '0 10px 0 12px', minWidth: '3.1em', position: 'relative', cursor: 'pointer' },
  '.cm-tooltip': { backgroundColor: 'var(--pop)', color: 'var(--t1)', border: '1px solid var(--line2)', borderRadius: '8px', boxShadow: 'var(--shadow)', overflow: 'hidden' },
  '.cm-tooltip.cm-tooltip-autocomplete > ul': { fontFamily: 'var(--mono)', maxHeight: '15em', padding: '4px', minWidth: '240px' },
  '.cm-tooltip.cm-tooltip-autocomplete > ul > li': { display: 'flex', alignItems: 'center', gap: '8px', padding: '1px 8px', borderRadius: '5px', lineHeight: '24px' },
  '.cm-tooltip.cm-tooltip-autocomplete > ul > li[aria-selected]': { backgroundColor: 'var(--ac-sel)', color: 'var(--t1)' },
  '.cm-completionLabel': { fontSize: '14px' },
  '.cm-completionMatchedText': { color: 'var(--blue-t)', fontWeight: '600', textDecoration: 'none' },
  '.cm-completionDetail': { marginLeft: 'auto', paddingLeft: '14px', fontStyle: 'normal', font: '400 12px var(--font)', color: 'var(--t3)' },
  '.cm-tooltip.cm-completionInfo': { padding: '0', maxWidth: '320px' },
  '.cm-tooltip-hover, .cm-tooltip-lint': { maxWidth: 'min(440px, 90vw)' },
  '.cm-diagnostic': { padding: '8px 12px', font: '400 13px/1.5 var(--font)', whiteSpace: 'pre-wrap' },
  '.cm-diagnostic-error': { borderLeft: '3px solid var(--red)' },
  '.cm-panels': { backgroundColor: 'var(--l2)', color: 'var(--t1)' },
  '.cm-panels.cm-panels-top': { borderBottom: '1px solid var(--line)' },
  '.cm-panels.cm-panels-bottom': { borderTop: '1px solid var(--line)' },
  '.cm-panel.cm-search, .cm-panel.cm-gotoLine': { padding: '6px 34px 6px 10px', font: '400 13px var(--font)' },
  '.cm-panel input, .cm-panel button, .cm-panel label': { fontSize: '13px' },
  '.cm-textfield': { backgroundColor: 'var(--fill)', border: '1px solid transparent', borderRadius: '6px', color: 'var(--t1)', padding: '3px 8px' },
  '.cm-textfield:focus': { borderColor: 'var(--blue)', outline: 'none' },
  '.cm-button': { backgroundImage: 'none', backgroundColor: 'var(--fill)', border: 'none', borderRadius: '6px', color: 'var(--t1)', padding: '3px 10px' },
  '.cm-button:hover': { backgroundColor: 'var(--hover)' },
  '.cm-panel.cm-search [name=close]': { color: 'var(--t2)', fontSize: '20px', top: '4px', right: '8px' },
}), { dark: true });

// ---------- suggestions: the engine in ac.js, shown in CodeMirror's list ----------
const AC_TYPE = { kw: 'keyword', fn: 'function', var: 'variable', m: 'method', c: 'constant', mod: 'namespace', sn: 'text', arg: 'property' };
function edComplete(cx) {
  const st = cx.state;
  if (st.selection.ranges.length > 1 || !st.selection.main.empty) return null;
  const v = st.doc.toString(), ctx = acContext(v, cx.pos);
  if (!ctx || (!cx.explicit && !ctx.word && ctx.mode !== 'member')) return null;
  const items = acRank(acCands(ctx, v), ctx.word, ctx);
  if (!items.length || (!cx.explicit && items.length === 1 && items[0].w === ctx.word)) return null;
  return {
    from: ctx.start,
    filter: false, // the order is ac.js's own ranking
    getMatch: o => acMatchAt(o.label, ctx.word),
    options: items.map(it => ({ label: it.w, detail: acDt(it), type: AC_TYPE[it.k], it, info: edInfo, apply: edApply })),
  };
}
// Where the typed letters sit in a suggestion, as [from, to, from, to, ...] for highlighting.
function acMatchAt(label, word) {
  if (!word) return [];
  const i = label.toLowerCase().indexOf(word.toLowerCase());
  if (i >= 0) return [i, i + word.length];
  const out = [], lw = word.toLowerCase();
  for (let p = 0, j = 0; p < label.length && j < lw.length; p++) if (label[p].toLowerCase() === lw[j]) { out.push(p, p + 1); j++; }
  return out;
}
function edInfo(o) {
  const d = document.createElement('div');
  d.className = 'adoc';
  d.innerHTML = `<span></span><small></small>`;
  d.firstChild.textContent = acDesc(o.it);
  d.lastChild.textContent = t('acHint');
  return d;
}
function edBadge(o) {
  const s = document.createElement('span');
  s.className = `ak k-${o.it.k}`;
  s.setAttribute('aria-hidden', 'true');
  s.textContent = AC_BADGE[o.it.k];
  return s;
}
function edApply(view, o) {
  const st = view.state, v = st.doc.toString(), sel = st.selection.main, ctx = acContext(v, sel.head);
  if (!ctx) return;
  const p = acPlan(v, sel.head, ctx, o.it);
  view.dispatch({ changes: { from: p.from, to: p.to, insert: p.text }, selection: { anchor: p.caret }, scrollIntoView: true, userEvent: 'input.complete' });
  Sound.key();
}

// ---------- keys ----------
// Typing ) ] : or a closing quote right before the same character steps over it (see canOvertype in ac.js).
function edOvertype(view, from, to, text) {
  if (from !== to || text.length !== 1 || !')]"\':'.includes(text) || view.state.selection.ranges.length > 1) return false;
  const line = view.state.doc.lineAt(from), p = from - line.from;
  if (line.text[p] !== text || !canOvertype(line.text, p, text)) return false;
  view.dispatch({ selection: { anchor: from + 1 }, scrollIntoView: true, userEvent: 'input.type' });
  return true;
}
const edWordBefore = st => { const h = st.selection.main.head, line = st.doc.lineAt(h); return (line.text.slice(0, h - line.from).match(/[A-Za-z_]\w*$/) || [''])[0]; };
// Enter keeps the indentation, adds 4 spaces after a line ending in :, and steps back after return, break, continue or pass.
// With only closing marks after the caret, as in  if x > 0|:  or  print(x|), the line is finished first.
function edEnter(view) {
  const st = view.state;
  if (C.completionStatus(st) === 'active') {
    const s = C.selectedCompletion(st);
    if (!s || s.label !== edWordBefore(st)) return false; // Enter picks the suggestion
    C.closeCompletion(view); // the word is already complete: Enter starts a new line
  }
  if (st.selection.ranges.length > 1) return false;
  const sel = st.selection.main, line = st.doc.lineAt(sel.from);
  let p = sel.from;
  if (sel.empty && p < line.to && /^[)\]}"':]+[ \t]*$/.test(line.text.slice(p - line.from))) p = line.to;
  const before = line.text.slice(0, p - line.from);
  let ind = before.match(/^[ \t]*/)[0];
  if (before.replace(/#[^'"]*$/, '').trimEnd().endsWith(':')) ind += '    ';
  else if (/^\s*(return|break|continue|pass|raise)\b/.test(before) && ind.length >= 4) ind = ind.slice(4);
  view.dispatch({ changes: { from: p, to: sel.empty ? p : sel.to, insert: '\n' + ind }, selection: { anchor: p + 1 + ind.length }, scrollIntoView: true, userEvent: 'input' });
  return true;
}
// Tab: accept a suggestion, indent selected lines, or add spaces up to the next multiple of 4. Esc then Tab leaves the editor.
function edTab(view) {
  if (ED.esc) { ED.esc = false; return false; }
  const st = view.state;
  if (C.completionStatus(st) === 'active') return C.acceptCompletion(view);
  if (st.selection.ranges.some(r => st.doc.lineAt(r.from).number !== st.doc.lineAt(r.to).number)) return C.indentMore(view);
  view.dispatch(st.changeByRange(r => {
    const n = 4 - ((r.from - st.doc.lineAt(r.from).from) % 4);
    return { changes: { from: r.from, to: r.to, insert: ' '.repeat(n) }, range: C.EditorSelection.cursor(r.from + n) };
  }), { scrollIntoView: true, userEvent: 'input.indent' });
  return true;
}
const edKeys = () => [
  { key: 'Mod-Enter', run: () => { runCode(); return true; } },
  { key: 'Shift-Mod-Enter', run: () => { submit(); return true; } },
  { key: 'Enter', run: edEnter },
  { key: 'Tab', run: edTab, shift: v => { if (ED.esc) { ED.esc = false; return false; } return C.indentLess(v); } },
  { key: 'Escape', run: v => { if (!C.completionStatus(v.state)) ED.esc = true; return false; } },
  { key: 'Mod-h', run: C.openSearchPanel },
  { key: 'Mod-g', run: C.gotoLine },
  { key: 'Mod-l', run: C.selectLine },
  { key: 'Mod-i', run: C.startCompletion },
  { key: 'Shift-Mod-\\', run: C.cursorMatchingBracket },
  { key: 'F9', run: v => { edBpAt(v, v.state.selection.main.head); return true; } },
];

// ---------- live checks: syntax problems underlined as you type, help when hovering a built-in ----------
function edLint(view) {
  if (typeof PyMini === 'undefined') return [];
  const st = view.state, doc = st.doc;
  try { PyMini.compile(doc.toString()); return []; } catch (x) {
    const n = Math.min(Math.max(1, x.line || 1), doc.lines), L = doc.line(n), from = L.from + (L.text.length - L.text.trimStart().length);
    // A line still being typed (the caret at its end) is not marked yet: the mark waits until the caret moves on.
    const head = st.selection.main.head;
    if (view.hasFocus && st.selection.main.empty && head >= L.from && head <= L.to && !L.text.slice(head - L.from).trim()) return [];
    const e = explain({ status: 'ce', error: { type: x.pyType || 'SyntaxError', msg: x.message, line: n } });
    return [{ from, to: Math.max(from, L.to), severity: 'error', message: `${e.title} ${e.msg}` + (e.tip ? '\n' + plainText(e.tip) : '') }];
  }
}
// Check again when the caret goes to another line or the editor loses focus, since a held-back mark may now be due.
const edLineMoved = u => u.focusChanged || (u.selectionSet && u.startState.doc.lineAt(u.startState.selection.main.head).number !== u.state.doc.lineAt(u.state.selection.main.head).number);
const plainText = html => { const d = document.createElement('div'); d.innerHTML = html; return d.textContent; };
const AC_HOVER = new Map([...AC_KW, ...AC_FN, ...AC_MODS].map(it => [it.w, it]));
function edHover(view, pos) {
  const line = view.state.doc.lineAt(pos), x = line.text;
  let s = pos - line.from, e = s;
  while (s > 0 && /\w/.test(x[s - 1])) s--;
  while (e < x.length && /\w/.test(x[e])) e++;
  const w = x.slice(s, e), it = AC_HOVER.get(w);
  if (!it || x[s - 1] === '.' || maskLine(x.slice(0, e)).str || maskLine(x.slice(0, s)).com) return null;
  return {
    pos: line.from + s, end: line.from + e, above: true,
    create() {
      const dom = document.createElement('div');
      dom.className = 'hoverdoc';
      dom.innerHTML = `<code>${esc((it.t || it.w).replace('§', '…'))}</code><small>${esc(acDt(it))}</small><p>${esc(acDesc(it))}</p>`;
      return { dom };
    },
  };
}

function edExtensions() {
  return [
    // a click on a line's number puts a breakpoint there, or takes it away
    C.lineNumbers({ domEventHandlers: { mousedown: (view, line, e) => { if (e.button) return false; e.preventDefault(); edBpAt(view, line.from); return true; } } }),
    edBpField, C.lineNumberMarkers.from(edBpField), edDbgField, C.highlightActiveLineGutter(), C.highlightSpecialChars(), C.history(), C.drawSelection(), C.dropCursor(),
    C.EditorState.allowMultipleSelections.of(true), C.indentOnInput(), C.syntaxHighlighting(edHighlight()), C.bracketMatching(),
    C.closeBrackets(), C.rectangularSelection(), C.crosshairCursor(), C.highlightActiveLine(), C.highlightSelectionMatches(),
    C.search({ top: true }), C.python(), C.indentUnit.of('    '), C.EditorState.tabSize.of(4),
    C.autocompletion({ override: [edComplete], icons: false, addToOptions: [{ render: edBadge, position: 20 }], maxRenderedOptions: 24 }),
    C.linter(edLint, { delay: 800, needsRefresh: edLineMoved }),
    C.hoverTooltip(edHover, { hideOnChange: true }),
    C.EditorView.clickAddsSelectionRange.of(e => e.altKey), // Alt+click adds a cursor, as in VS Code
    C.Prec.highest(C.EditorView.inputHandler.of(edOvertype)),
    C.Prec.high(C.keymap.of(edKeys())),
    C.keymap.of([...C.closeBracketsKeymap, ...C.defaultKeymap, ...C.searchKeymap, ...C.historyKeymap, ...C.completionKeymap, ...C.lintKeymap]),
    C.EditorView.domEventHandlers({ keydown: e => { if (e.key !== 'Escape' && e.key !== 'Tab' && e.key !== 'Shift') ED.esc = false; } }),
    C.EditorView.updateListener.of(u => {
      if (u.docChanged) edChanged();
      if (u.docChanged || u.transactions.some(tr => tr.effects.some(e => e.is(edBpToggle) || e.is(edBpLines)))) edBpSave();
    }),
    edLang.of(edLangExt()), edLock.of([]), edErrField, edTheme(),
  ];
}
const edState = doc => C.EditorState.create({ doc, extensions: edExt || (edExt = edExtensions()) });

// Put the editor in the page, holding whatever ui2.js has shown so far.
function edMount() {
  if (ED.view) return;
  ED.view = new C.EditorView({ state: edState(ED.text), parent: $('#edHost') });
  ED.key = cur ? cur.k : null;
  edBpLoad(ED.view);
  $('#edPre').hidden = true;
}
function edSet(v, fresh) {
  const view = ED.view;
  if (fresh) {
    // Each level keeps its own undo history while the page is open.
    if (ED.key) ED.states.set(ED.key, view.state);
    const old = cur && ED.states.get(cur.k);
    view.setState(old && old.doc.toString() === v ? old : edState(v));
    ED.key = cur ? cur.k : null;
    edBpLoad(view);
    view.scrollDOM.scrollTop = 0; view.scrollDOM.scrollLeft = 0;
  } else {
    // Undoable, like typing: Ctrl+Z brings the old code back. Breakpoints stay on the same line numbers.
    const bp = edBpList(view.state);
    view.dispatch({ changes: { from: 0, to: view.state.doc.length, insert: v }, selection: { anchor: 0 }, scrollIntoView: true, userEvent: 'input.replace' });
    view.dispatch({ effects: edBpLines.of(bp) });
  }
}
function edChanged() {
  if (!cur) return;
  const v = ED.view.state.doc.toString();
  if (cur.x && isStarter(cur, v)) delete S.code[cur.k]; // there are many problems: keep only code the player wrote
  else S.code[cur.k] = v;
  save();
}
function edMark(line) {
  const view = ED.view, doc = view.state.doc;
  if (!line || line < 1 || line > doc.lines) { view.dispatch({ effects: edSetErr.of(null) }); return; }
  const at = doc.line(line).from;
  view.dispatch({ effects: [edSetErr.of(at), C.EditorView.scrollIntoView(at, { y: 'center' })] });
}
function edRelabel() { if (ED.view) ED.view.dispatch({ effects: edLang.reconfigure(edLangExt()) }); }
function edFocus() { if (ED.view) ED.view.focus(); }
// The row of keys under the editor on touch screens.
function keyBar(e) {
  const b = e.target.closest('button[data-k]');
  if (!b || !ED.view) return;
  const view = ED.view, k = b.dataset.k, sel = view.state.selection.main;
  view.focus();
  if (k === 'tab') edTab(view);
  else if (!edOvertype(view, sel.from, sel.to, k)) {
    const tr = k.length === 1 ? C.insertBracket(view.state, k) : null;
    view.dispatch(tr || view.state.update(view.state.replaceSelection(k), { scrollIntoView: true, userEvent: 'input.type' }));
  }
  Sound.key();
}
