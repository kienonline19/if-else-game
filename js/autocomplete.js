
// ===================== Autocomplete: Python suggestions while you type =====================
// Only names this game's Python understands are suggested. In a template, § marks where the caret lands.
const AC = { open: false, items: [], sel: 0, word: '', start: 0, ctx: null, mute: false, tap: false, composing: false, el: null, list: null, doc: null };
const acTable = (k, dt, rows) => rows.map(r => ({ w: r[0], t: r[1], r: r[2], d: r[3], k, dt, p: r[4] }));

// Keywords. The last field says where each one fits: s = start of a line, e = where a value starts, a = after a value.
const AC_KW = acTable('kw', 'keyword', [
  ['if', 'if §:', 100, 'Runs the lines below it only when the condition is True.', 'sa'],
  ['else', 'else:', 93, 'Runs when nothing above it was True. It lines up under its if.', 'sa'],
  ['elif', 'elif §:', 92, 'Otherwise, if this is True… It comes after an if and lines up under it.', 's'],
  ['for', 'for ', 88, 'Repeats for each item: for i in range(5):', 'sa'],
  ['while', 'while §:', 86, 'Repeats the lines below as long as the condition is True.', 's'],
  ['and', 'and ', 86, 'True only when both sides are True.', 'a'],
  ['or', 'or ', 86, 'True when at least one side is True.', 'a'],
  ['in', 'in ', 84, 'Is it inside? "a" in "cat" is True. Also used in for loops.', 'a'],
  ['not', 'not ', 76, 'Flips True and False: not True is False.', 'ea'],
  ['True', 'True', 72, 'Yes: the condition holds.', 'e'],
  ['False', 'False', 72, 'No: the condition does not hold.', 'e'],
  ['break', 'break', 62, 'Leaves the loop right away.', 's'],
  ['continue', 'continue', 56, 'Skips to the next round of the loop.', 's'],
  ['def', 'def ', 52, 'Makes your own function: def area(w, h):', 's'],
  ['return', 'return ', 52, 'Sends a value back from a function.', 's'],
  ['import', 'import ', 46, 'Loads a module: import math', 's'],
  ['pass', 'pass', 44, 'Does nothing. Handy as a placeholder.', 's'],
  ['from', 'from ', 40, 'Loads names from a module: from math import sqrt', 's'],
  ['None', 'None', 40, 'No value at all.', 'e'],
  ['is', 'is ', 24, 'Checks for the very same thing, as in: x is None', 'a'],
  ['as', 'as ', 20, 'Gives a module a new name: import math as m', 'a'],
  ['global', 'global ', 18, 'Lets a function change a variable from outside it.', 's'],
  ['lambda', 'lambda ', 16, 'A tiny one-line function: lambda x: x * 2', 'e'],
]);
const AC_FN = acTable('fn', 'function', [
  ['print', 'print(§)', 100, 'Shows values on the screen. print(a, b) puts a space between them.'],
  ['input', 'input()', 100, 'Reads the next line of input, as text.'],
  ['int', 'int(§)', 100, 'Makes a whole number: int("42") is 42 and int(7.9) is 7.'],
  ['range', 'range(§)', 90, 'Counts for you: range(1, 6) gives 1, 2, 3, 4, 5.'],
  ['abs', 'abs(§)', 80, 'Distance from zero: abs(-5) is 5.'],
  ['max', 'max(§)', 80, 'The biggest value: max(3, 9, 4) is 9.'],
  ['min', 'min(§)', 80, 'The smallest value: min(3, 9, 4) is 3.'],
  ['len', 'len(§)', 74, 'How many letters or items: len("cat") is 3.'],
  ['str', 'str(§)', 70, 'Turns a value into text: str(42) is "42".'],
  ['sum', 'sum(§)', 64, 'Adds up all the items: sum([1, 2, 3]) is 6.'],
  ['round', 'round(§)', 60, 'Rounds to the nearest whole number: round(2.7) is 3.'],
  ['float', 'float(§)', 58, 'Makes a decimal number: float("2.5") is 2.5.'],
  ['pow', 'pow(§)', 54, 'Power: pow(2, 5) is 32, the same as 2 ** 5.'],
  ['divmod', 'divmod(§)', 50, 'Two answers at once: divmod(17, 5) is (3, 2), that is 17 // 5 and 17 % 5.'],
  ['sorted', 'sorted(§)', 50, 'A sorted copy: sorted([3, 1, 2]) is [1, 2, 3].'],
  ['list', 'list(§)', 48, 'Makes a list: list("abc") is [\'a\', \'b\', \'c\'].'],
  ['map', 'map(§)', 40, 'Does the same thing to every item: map(int, words)'],
  ['bool', 'bool(§)', 34, 'True or False: bool(0) is False.'],
  ['reversed', 'reversed(§)', 34, 'Goes through the items backwards.'],
  ['chr', 'chr(§)', 30, 'The letter with this code: chr(65) is "A".'],
  ['ord', 'ord(§)', 30, 'The code of a letter: ord("A") is 65.'],
  ['enumerate', 'enumerate(§)', 28, 'Counts while looping: for i, x in enumerate(items):'],
  ['zip', 'zip(§)', 28, 'Walks through two lists side by side.'],
  ['any', 'any(§)', 24, 'True if at least one item is True.'],
  ['all', 'all(§)', 24, 'True if every item is True.'],
  ['dict', 'dict(§)', 22, 'Makes a dictionary of key: value pairs.'],
  ['tuple', 'tuple(§)', 20, 'Makes a tuple: a list that cannot change.'],
  ['type', 'type(§)', 18, 'What kind of value it is: type(5) is int.'],
  ['exit', 'exit()', 16, 'Stops the program right here.'],
  ['filter', 'filter(§)', 12, 'Keeps only the items that pass a test.'],
  ['isinstance', 'isinstance(§)', 10, 'Is the value of this type? isinstance(5, int) is True.'],
  ['repr', 'repr(§)', 8, 'The value written the way Python would type it.'],
  ['iter', 'iter(§)', 6, 'Makes an iterator.'],
  ['next', 'next(§)', 6, 'The next item from an iterator.'],
  ['quit', 'quit()', 4, 'Stops the program right here.'],
]);
// Whole patterns. m: the words that call them up; pos: where they fit; not: calls they make no sense inside.
const AC_SNIP = [
  { w: 'int(input())', t: 'int(input())', r: 101, k: 'sn', dt: 'pattern', d: 'Reads the next line of input as a whole number.', m: ['int'], pos: 'e', not: ['int', 'float', 'str'] },
  { w: 'for i in range(…):', t: 'for i in range(§):', plain: 'for ', r: 101, k: 'sn', dt: 'pattern', d: 'Repeats for i = 0, 1, 2, … up to (but not including) the number.', m: ['for'], pos: 's' },
];
const AC_STR = acTable('m', 'text', [
  ['split', 'split()', 90, 'Cuts text into a list of words: "a b c".split() is [\'a\', \'b\', \'c\'].'],
  ['strip', 'strip()', 86, 'Removes spaces at the start and the end.'],
  ['lower', 'lower()', 80, 'All small letters: "Hi".lower() is "hi".'],
  ['upper', 'upper()', 80, 'All capital letters: "Hi".upper() is "HI".'],
  ['count', 'count(§)', 70, 'How many times it appears: "banana".count("a") is 3.'],
  ['replace', 'replace(§)', 66, 'Swaps text: "cat".replace("c", "b") is "bat".'],
  ['startswith', 'startswith(§)', 62, 'Does the text begin with this? "cat".startswith("c") is True.'],
  ['endswith', 'endswith(§)', 62, 'Does the text end with this? "cat".endswith("t") is True.'],
  ['isdigit', 'isdigit()', 60, 'True if every character is a digit from 0 to 9.'],
  ['find', 'find(§)', 58, 'Where it first appears (0 is the first letter), or -1 if it is not there.'],
  ['isalpha', 'isalpha()', 56, 'True if every character is a letter.'],
  ['join', 'join(§)', 54, 'Glues items together: "-".join(["a", "b"]) is "a-b".'],
  ['zfill', 'zfill(§)', 46, 'Adds zeros in front: "7".zfill(3) is "007".'],
  ['isupper', 'isupper()', 40, 'True if all the letters are capitals.'],
  ['islower', 'islower()', 40, 'True if all the letters are small.'],
  ['index', 'index(§)', 38, 'Where it first appears (an error if it is not there).'],
  ['title', 'title()', 34, 'A capital at the start of every word: "big cat" becomes "Big Cat".'],
  ['capitalize', 'capitalize()', 32, 'A capital at the very start: "cat" becomes "Cat".'],
  ['format', 'format(§)', 30, 'Fills in the {} gaps: "{} + {}".format(1, 2) is "1 + 2".'],
  ['lstrip', 'lstrip()', 28, 'Removes spaces at the start.'],
  ['rstrip', 'rstrip()', 28, 'Removes spaces at the end.'],
  ['isalnum', 'isalnum()', 24, 'True if every character is a letter or a digit.'],
  ['isspace', 'isspace()', 22, 'True if every character is a space.'],
  ['rjust', 'rjust(§)', 22, 'Pads on the left up to this width: "7".rjust(3) is "  7".'],
  ['ljust', 'ljust(§)', 22, 'Pads on the right up to this width.'],
  ['center', 'center(§)', 20, 'Pads on both sides up to this width.'],
  ['rfind', 'rfind(§)', 18, 'Where it last appears, or -1.'],
  ['swapcase', 'swapcase()', 14, 'Small letters become capitals, and capitals become small.'],
  ['rsplit', 'rsplit(§)', 10, 'Like split, but counts from the right.'],
  ['splitlines', 'splitlines()', 10, 'Cuts text into a list of lines.'],
  ['isnumeric', 'isnumeric()', 8, 'True if every character is a digit.'],
  ['isdecimal', 'isdecimal()', 8, 'True if every character is a digit.'],
]);
const AC_LIST = acTable('m', 'list', [
  ['append', 'append(§)', 90, 'Adds an item at the end.'],
  ['sort', 'sort()', 72, 'Sorts the list itself, small to big.'],
  ['pop', 'pop()', 70, 'Removes the last item and gives it back. pop(0) takes the first one.'],
  ['count', 'count(§)', 62, 'How many times an item appears.'],
  ['index', 'index(§)', 56, 'Where an item first appears (0 is the first place).'],
  ['reverse', 'reverse()', 52, 'Turns the list itself around.'],
  ['insert', 'insert(§)', 50, 'insert(i, x) puts x at place i.'],
  ['remove', 'remove(§)', 50, 'Removes the first item equal to this one.'],
  ['extend', 'extend(§)', 40, 'Adds every item of another list at the end.'],
  ['clear', 'clear()', 18, 'Removes every item.'],
  ['copy', 'copy()', 18, 'A new list with the same items.'],
]);
const AC_DICT = acTable('m', 'dict', [
  ['get', 'get(§)', 80, 'The value for a key, or a default when the key is missing: d.get(k, 0)'],
  ['items', 'items()', 72, 'All the (key, value) pairs, to loop over.'],
  ['keys', 'keys()', 70, 'All the keys.'],
  ['values', 'values()', 70, 'All the values.'],
  ['pop', 'pop(§)', 40, 'Removes a key and gives back its value.'],
  ['setdefault', 'setdefault(§)', 20, 'The value for a key. Adds the key first if it is missing.'],
  ['update', 'update(§)', 20, 'Adds all the pairs from another dictionary.'],
  ['clear', 'clear()', 10, 'Removes every pair.'],
  ['copy', 'copy()', 10, 'A new dictionary with the same pairs.'],
]);
const AC_NUM = acTable('m', 'number', [
  ['bit_length', 'bit_length()', 20, 'How many binary digits the number needs: (5).bit_length() is 3.'],
  ['is_integer', 'is_integer()', 20, 'For decimals: True when nothing comes after the point, like 4.0.'],
]);
const AC_MATH = acTable('fn', 'math', [
  ['sqrt', 'sqrt(§)', 90, 'Square root, as a decimal: math.sqrt(16) is 4.0.'],
  ['isqrt', 'isqrt(§)', 86, 'Whole-number square root: math.isqrt(17) is 4.'],
  ['gcd', 'gcd(§)', 82, 'Greatest common divisor: math.gcd(12, 18) is 6.'],
  ['lcm', 'lcm(§)', 78, 'Least common multiple: math.lcm(4, 6) is 12.'],
  ['floor', 'floor(§)', 76, 'Rounds down: math.floor(2.7) is 2.'],
  ['ceil', 'ceil(§)', 76, 'Rounds up: math.ceil(2.1) is 3.'],
  ['pi', 'pi', 70, 'The number π = 3.14159…'],
  ['factorial', 'factorial(§)', 60, 'n! = 1 × 2 × … × n: math.factorial(5) is 120.'],
  ['pow', 'pow(§)', 36, 'Power, as a decimal: math.pow(2, 3) is 8.0.'],
  ['hypot', 'hypot(§)', 30, 'The long side of a right triangle: math.hypot(3, 4) is 5.0.'],
  ['trunc', 'trunc(§)', 28, 'Drops everything after the point: math.trunc(-2.7) is -2.'],
  ['fabs', 'fabs(§)', 26, 'Distance from zero, as a decimal: math.fabs(-3) is 3.0.'],
  ['log2', 'log2(§)', 26, 'How many times you double 1 to get this: math.log2(8) is 3.0.'],
  ['log10', 'log10(§)', 26, 'How many times you multiply 1 by 10 to get this: math.log10(1000) is 3.0.'],
  ['log', 'log(§)', 24, 'Logarithm: math.log(8, 2) is 3.0.'],
  ['exp', 'exp(§)', 14, 'The number e to this power.'],
  ['e', 'e', 14, 'The number e = 2.71828…'],
  ['inf', 'inf', 14, 'Infinity: bigger than every number.'],
  ['sin', 'sin(§)', 10, 'Sine of an angle in radians.'],
  ['cos', 'cos(§)', 10, 'Cosine of an angle in radians.'],
  ['tan', 'tan(§)', 10, 'Tangent of an angle in radians.'],
  ['tau', 'tau', 8, 'The number τ = 2π = 6.28318…'],
  ['nan', 'nan', 4, 'Not a number.'],
]);
const AC_SYS = acTable('fn', 'sys', [
  ['stdin', 'stdin', 60, 'The input. sys.stdin.readline() reads one line.'],
  ['exit', 'exit()', 40, 'Stops the program right here.'],
  ['stdout', 'stdout', 30, 'The output. sys.stdout.write(text) prints without a new line.'],
  ['maxsize', 'maxsize', 20, 'A very big whole number.'],
  ['setrecursionlimit', 'setrecursionlimit(§)', 10, 'Lets a function call itself more times.'],
  ['argv', 'argv', 4, 'Command-line words (empty here).'],
]);
const AC_STDIN = acTable('m', 'sys.stdin', [
  ['readline', 'readline()', 80, 'Reads the next line, with "\\n" at the end.'],
  ['read', 'read()', 50, 'Reads all the input that is left.'],
  ['readlines', 'readlines()', 50, 'Reads all the lines that are left, as a list.'],
]);
const AC_STDOUT = acTable('m', 'sys.stdout', [['write', 'write(§)', 80, 'Prints text without adding a new line.']]);
const AC_MODS = acTable('mod', 'module', [
  ['math', 'math', 60, 'Square roots, gcd, lcm, π and more.'],
  ['sys', 'sys', 40, 'Fast input with sys.stdin.readline().'],
]);
const AC_ARGS = {
  print: acTable('arg', 'option', [
    ['end', 'end="§"', 70, 'What to print at the end instead of a new line: end=" "'],
    ['sep', 'sep="§"', 66, 'What to put between the values instead of a space: sep=""'],
  ]),
  sorted: acTable('arg', 'option', [
    ['reverse', 'reverse=True', 60, 'Big to small instead of small to big.'],
    ['key', 'key=§', 40, 'Sorts by what this function gives back, like key=len.'],
  ]),
};
AC_ARGS.sort = AC_ARGS.sorted;
[...AC_MATH, ...AC_SYS].forEach(it => { if (!it.t.includes('(')) it.k = /^std/.test(it.w) ? 'mod' : 'c'; });
// When the type is unknown, offer text, list and dict methods together.
const AC_ANY = (() => {
  const m = new Map();
  for (const it of [...AC_STR, ...AC_LIST, ...AC_DICT]) {
    const p = m.get(it.w);
    if (p) p.dt += ' · ' + it.dt; else m.set(it.w, Object.assign({}, it));
  }
  return [...m.values()];
})();
const AC_BADGE = { kw: 'K', fn: 'f', var: 'x', m: 'm', c: '#', mod: 'M', sn: '★', arg: '=' };
const AC_LEAD = new Set('if elif while return and or not in is else assert global'.split(' ')); // a value comes after these

// Blank out what is inside strings, and everything after #, so brackets there don't count.
function maskLine(line) {
  let m = '', q = '', bs = false;
  for (let i = 0; i < line.length; i++) {
    const c = line[i];
    if (q) {
      if (bs) bs = false;
      else if (c === '\\') bs = true;
      else if (c === q) { q = ''; m += c; continue; }
      m += '_';
    } else if (c === '#') return { m: m + ' '.repeat(line.length - i), str: false, q: '', bs: false, com: true };
    else { if (c === '"' || c === "'") q = c; m += c; }
  }
  return { m, str: !!q, q, bs, com: false };
}
// Name of the function whose ( the caret is inside, like "print" in: print(a, |
function openCall(head) {
  let d = 0;
  for (let i = head.length - 1; i >= 0; i--) {
    const c = head[i];
    if (c === ')' || c === ']' || c === '}') d++;
    else if (c === '(' || c === '[' || c === '{') {
      if (d) { d--; continue; }
      if (c !== '(') return '';
      const m = head.slice(0, i).match(/([A-Za-z_][\w.]*)\s*$/);
      return m ? m[1].replace(/^.*\./, '') : '';
    }
  }
  return '';
}

// What kind of value is in front of the dot? str, list, dict, num, math, sys, stdin, stdout, none (no methods), or null (not sure).
function callType(c) {
  if (/^(input|str)$|\.(strip|lstrip|rstrip|lower|upper|title|capitalize|swapcase|replace|zfill|rjust|ljust|center|join|format|readline)$/.test(c)) return 'str';
  if (/^(list|sorted)$|\.(split|rsplit|splitlines|readlines)$/.test(c)) return 'list';
  if (c === 'dict') return 'dict';
  if (/^(int|float|len|abs|round|sum|ord|pow)$|^math\./.test(c)) return 'num';
  return null;
}
function objType(obj, src, before, depth) {
  if (/(^|[^\w.])math$/.test(obj)) return 'math';
  if (/(^|[^\w.])sys\.stdin$/.test(obj)) return 'stdin';
  if (/(^|[^\w.])sys\.stdout$/.test(obj)) return 'stdout';
  if (/(^|[^\w.])sys$/.test(obj)) return 'sys';
  if (/["']$/.test(obj)) return 'str';
  if (/[)\]]$/.test(obj)) {
    const close = obj[obj.length - 1], open = close === ')' ? '(' : '[';
    let d = 0, i = obj.length - 1;
    for (; i >= 0; i--) { if (obj[i] === close) d++; else if (obj[i] === open && --d === 0) break; }
    if (i < 0) return null;
    const pre = obj.slice(0, i).trimEnd();
    if (close === ']') {
      if (!/[\w)\]"']$/.test(pre)) return 'list'; // a list like [1, 2, 3]
      return objType(pre, src, before, depth + 1) === 'str' ? 'str' : null; // a letter or a slice of a text is text
    }
    const m = pre.match(/(\.?[A-Za-z_][\w.]*)$/);
    return m ? callType(m[1]) : null;
  }
  const m = obj.match(/(^|[^\w.])([A-Za-z_]\w*)$/);
  return m && depth < 4 ? varType(m[2], src, before, depth) : null;
}
function exprType(x, src, before, depth) {
  x = maskLine(x).m.trim();
  if (!x || depth > 4) return null;
  if (/^[rRbBfF]{0,2}["']/.test(x)) return 'str';
  if (/^\{/.test(x)) return 'dict';
  if (/^-?[\d.][\d_.]*$/.test(x)) return 'num';
  return objType(x, src, before, depth);
}
// The type of a variable, from the last line above the caret that sets it.
function varType(name, src, before, depth) {
  if (KW.has(name)) return 'none';
  const re = new RegExp(`^[ \\t]*${name}[ \\t]*=(?!=)(.+)$`, 'gm');
  let m, ty, later;
  while ((m = re.exec(src))) {
    const t = exprType(m[1], src, before, depth + 1);
    if (m.index < before) ty = t; else if (later === undefined) later = t;
  }
  if (ty === undefined) ty = later;
  if (ty !== undefined) return ty;
  const f = new RegExp(`^[ \\t]*for[ \\t]+${name}[ \\t]+in[ \\t]+(.+?):?[ \\t]*$`, 'm').exec(src);
  if (f) {
    const it = f[1].trim();
    if (/^range\(/.test(it)) return 'num';
    if (/\.split\([^()]*\)$/.test(it) || exprType(it, src, before, depth + 1) === 'str') return 'str'; // words, or letters of a text
  }
  return null;
}

// Where is the caret, and what fits there? null means: suggest nothing (inside a string or a comment, naming something new…).
function acContext(v, caret) {
  const ls = v.lastIndexOf('\n', caret - 1) + 1, ml = maskLine(v.slice(ls, caret));
  if (ml.str || ml.com) return null;
  const word = (ml.m.match(/[A-Za-z_]\w*$/) || [''])[0], head = ml.m.slice(0, ml.m.length - word.length);
  if (/\d$/.test(head)) return null; // part of a number, like 1e5
  const ctx = { word, start: caret - word.length, ls, atStart: !head.trim(), mode: 'general', pos: 'expr', call: '' };
  if (head.endsWith('.')) {
    const obj = head.slice(0, -1).trimEnd();
    if (!/[\w)\]"']$/.test(obj) || /(^|[^\w.])\d+$/.test(obj)) return null; // a lone dot, ... or a number like 3.
    ctx.mode = 'member'; ctx.ty = objType(obj, v, ls, 0);
    return ctx.ty === 'none' ? null : ctx;
  }
  if (/^\s*(import|from)\s+(\w+\s*,\s*)*$/.test(head)) { ctx.mode = 'module'; return ctx; }
  const fm = head.match(/^\s*from\s+(\w+)\s+import\s+(\w+\s*,\s*)*$/);
  if (fm) {
    if (fm[1] !== 'math' && fm[1] !== 'sys') return null;
    ctx.mode = 'member'; ctx.ty = fm[1]; ctx.from = true; return ctx;
  }
  if (/^\s*from\s+\w+\s+$/.test(head)) { ctx.mode = 'from'; return ctx; }
  // Naming something new: a function, its parameters, a loop variable, lambda parameters.
  if (/^\s*def\s+$/.test(head) || /^\s*def\s+\w+\s*\([^)]*$/.test(head) || /^\s*for\s+(\w+\s*,\s*)*$/.test(head) || /\blambda\s+(\w+\s*,\s*)*$/.test(head)) return null;
  const h = head.trimEnd();
  if (!h) ctx.pos = 'stmt';
  else if (h.length < head.length && /[\w)\]"'}]$/.test(h) && !AC_LEAD.has((h.match(/[A-Za-z_]\w*$/) || [''])[0])) ctx.pos = 'after';
  ctx.call = openCall(head);
  return ctx;
}

// Names from the kid's own program (not inside strings or comments).
function userNames(src, skipAt) {
  const defs = new Set(), mods = new Set(), froms = new Map(), seen = new Set(), out = [];
  for (const m of src.matchAll(/^[ \t]*def[ \t]+([A-Za-z_]\w*)/gm)) defs.add(m[1]);
  for (const m of src.matchAll(/^[ \t]*import[ \t]+([\w \t,]+)/gm)) m[1].split(',').forEach(p => { const q = p.trim().split(/\s+as\s+/); if (q[0]) mods.add((q[1] || q[0]).trim()); });
  for (const m of src.matchAll(/^[ \t]*from[ \t]+(\w+)[ \t]+import[ \t]+([\w \t,]+)/gm)) m[2].split(',').forEach(p => { const q = p.trim().split(/\s+as\s+/); if (q[0]) froms.set((q[1] || q[0]).trim(), [m[1], q[0].trim()]); });
  TOK.lastIndex = 0;
  let m;
  while ((m = TOK.exec(src))) {
    const w = m[4];
    if (!w || m.index === skipAt || seen.has(w) || KW.has(w) || src[m.index - 1] === '.') continue;
    // keyword arguments, like end in print(x, end="")
    if (/^\s*=(?!=)/.test(src.slice(TOK.lastIndex, TOK.lastIndex + 4)) && /[(,]\s*$/.test(src.slice(Math.max(0, m.index - 12), m.index))) continue;
    seen.add(w);
    let it;
    if (defs.has(w)) it = { w, t: w + '(§)', r: 88, k: 'var', dt: 'your function', d: 'A function you made with def.' };
    else if (mods.has(w)) it = { w, t: w, r: 88, k: 'mod', dt: 'module', d: (AC_MODS.find(x => x.w === w) || { d: 'A module you imported.' }).d };
    else if (froms.has(w)) {
      const [mod, orig] = froms.get(w), base = (mod === 'math' ? AC_MATH : mod === 'sys' ? AC_SYS : []).find(x => x.w === orig);
      it = base ? Object.assign({}, base, { w, t: base.t.replace(orig, w), r: 88 }) : { w, t: w, r: 88, k: 'var', dt: 'from ' + mod, d: 'A name you imported.' };
    } else it = { w, t: w, r: 88, k: 'var', dt: 'your variable', d: 'A name from your program.' };
    out.push(it);
  }
  return out;
}
function acCands(ctx, v) {
  if (ctx.mode === 'module') return AC_MODS;
  if (ctx.mode === 'from') return AC_KW.filter(it => it.w === 'import');
  if (ctx.mode === 'member') return { str: AC_STR, list: AC_LIST, dict: AC_DICT, num: AC_NUM, math: AC_MATH, sys: AC_SYS, stdin: AC_STDIN, stdout: AC_STDOUT }[ctx.ty] || AC_ANY;
  const p = ctx.pos[0], out = AC_KW.filter(it => it.p.includes(p));
  if (p === 'a') return out; // after a value only words like and, or, in can follow
  out.push(...AC_FN, ...AC_SNIP.filter(s => s.pos === p && !(s.not || []).includes(ctx.call)));
  if (p === 'e' && AC_ARGS[ctx.call]) out.push(...AC_ARGS[ctx.call]);
  const known = new Set(out.map(it => it.w));
  for (const it of userNames(v, ctx.start)) if (!known.has(it.w)) out.push(it);
  return out;
}
const acSubseq = (a, b) => { let j = 0; for (const c of b) if (c === a[j]) j++; return j === a.length; };
function acRank(cands, word, ctx) {
  const lw = word.toLowerCase(), out = [];
  for (const it of cands) {
    let best = -1;
    for (const key of it.m || [it.w]) {
      const lk = key.toLowerCase();
      let s = -1;
      if (!word) s = 0;
      else if (key === word) s = 1000;
      else if (key.startsWith(word)) s = 500;
      else if (lk.startsWith(lw)) s = 400;
      else if (word.length > 1 && lk.includes(lw)) s = 200;
      else if (word.length > 1 && lk[0] === lw[0] && acSubseq(lw, lk)) s = 100;
      if (s > best) best = s;
    }
    if (best < 0) continue;
    let bonus = 0;
    if (it.w === 'input' && /^(int|float|str)$/.test(ctx.call)) bonus = 10; // int(in… almost always wants input
    if (ctx.pos === 'after' && /^(if|else|for)$/.test(it.w)) bonus = -40; // after a value, in / and / or are far more common
    out.push({ it, s: best + it.r + bonus });
  }
  out.sort((a, b) => b.s - a.s || a.it.w.length - b.it.w.length || (a.it.w < b.it.w ? -1 : a.it.w > b.it.w ? 1 : 0));
  return out.slice(0, 40).map(o => o.it);
}

// ---------- the suggestion list ----------
function acMark(label, word) {
  if (!word) return esc(label);
  const i = label.toLowerCase().indexOf(word.toLowerCase());
  if (i >= 0) return esc(label.slice(0, i)) + '<b>' + esc(label.slice(i, i + word.length)) + '</b>' + esc(label.slice(i + word.length));
  let out = '', j = 0;
  const lw = word.toLowerCase();
  for (const c of label) { if (j < lw.length && c.toLowerCase() === lw[j]) { out += '<b>' + esc(c) + '</b>'; j++; } else out += esc(c); }
  return out;
}
function acUpdate(force) {
  const t = code();
  if (t.selectionStart !== t.selectionEnd || document.activeElement !== t) { acClose(); return; }
  const ctx = acContext(t.value, t.selectionStart);
  if (!ctx || (!force && !ctx.word && ctx.mode !== 'member')) { acClose(); return; }
  const items = acRank(acCands(ctx, t.value), ctx.word, ctx);
  if (!items.length || (!force && items.length === 1 && items[0].w === ctx.word)) { acClose(); return; }
  Object.assign(AC, { ctx, items, word: ctx.word, start: ctx.start, open: true });
  AC.list.innerHTML = items.map((it, i) =>
    `<li role="option" id="ac-${i}" data-i="${i}" aria-selected="false"><span class="ak k-${it.k}" aria-hidden="true">${AC_BADGE[it.k]}</span>` +
    `<span class="al">${acMark(it.w, ctx.word)}</span><span class="ad">${esc(acDt(it))}</span></li>`).join('');
  AC.el.hidden = false;
  AC.list.scrollTop = 0;
  AC.sel = 0;
  acSelect(0);
}
function acSelect(i) {
  const old = AC.list.children[AC.sel], li = AC.list.children[i];
  if (old) { old.classList.remove('on'); old.setAttribute('aria-selected', 'false'); }
  AC.sel = i;
  if (!li) return;
  li.classList.add('on'); li.setAttribute('aria-selected', 'true');
  code().setAttribute('aria-activedescendant', li.id);
  AC.doc.firstChild.textContent = acDesc(AC.items[i]);
  acPlace();
  const ul = AC.list;
  if (li.offsetTop < ul.scrollTop) ul.scrollTop = li.offsetTop - 4;
  else if (li.offsetTop + li.offsetHeight > ul.scrollTop + ul.clientHeight) ul.scrollTop = li.offsetTop + li.offsetHeight - ul.clientHeight + 4;
}
function acMove(d) {
  const n = AC.items.length;
  acSelect(Math.abs(d) === 1 ? (AC.sel + d + n) % n : Math.max(0, Math.min(n - 1, AC.sel + d)));
}
function acClose() {
  if (!AC.open) return;
  AC.open = false; AC.ctx = null;
  AC.el.hidden = true;
  code().removeAttribute('aria-activedescendant');
}
// Put the list under the word (or above it when there is more room there), inside what is visible on screen.
function acPlace() {
  if (!AC.open) return;
  const v = code().value, s = AC.start, ls = v.lastIndexOf('\n', s - 1) + 1;
  const row = v.slice(0, ls).split('\n').length - 1, col = v.slice(ls, s).replace(/\t/g, '    ').length;
  const er = $('#edCode').getBoundingClientRect(), sr = $('#edScroll').getBoundingClientRect(), gw = $('#gutter').offsetWidth;
  const vv = window.visualViewport, top = $('.top');
  const vTop = Math.max(vv ? vv.offsetTop : 0, top ? top.getBoundingClientRect().bottom : 0);
  const vBot = vv ? vv.offsetTop + vv.height : innerHeight;
  const vLeft = vv ? vv.offsetLeft : 0, vRight = vLeft + (vv ? vv.width : innerWidth);
  const lineTop = er.top + 12 + row * 24, lineBot = lineTop + 24, x = er.left + 16 + col * chW;
  if (lineBot < Math.max(sr.top, vTop) + 6 || lineTop > Math.min(sr.bottom, vBot) - 6 || x < sr.left + gw - 4 || x > sr.right) { acClose(); return; }
  const el = AC.el;
  el.style.maxHeight = '';
  const w = el.offsetWidth, h = el.offsetHeight, below = vBot - lineBot - 8, above = lineTop - vTop - 8; // h is at most the CSS max-height
  let y;
  if (h <= below || below >= above) { el.style.maxHeight = Math.min(h, Math.max(90, below)) + 'px'; y = lineBot + 4; }
  else { el.style.maxHeight = Math.min(h, above) + 'px'; y = lineTop - 4 - Math.min(h, above); }
  const left = Math.max(vLeft + 8, Math.min(x - 40, vRight - w - 8));
  el.style.left = left + scrollX + 'px';
  el.style.top = y + scrollY + 'px';
}
// else and elif line up under their if: find the nearest if/elif that the caret's line could belong to.
function partnerIndent(v, ls, cur) {
  const lines = v.slice(0, ls).split('\n');
  lines.pop();
  let min = Infinity;
  for (let r = lines.length - 1; r >= 0; r--) {
    const l = lines[r], tr = l.trim();
    if (!tr || tr[0] === '#') continue;
    const h = l.length - l.trimStart().length;
    if (h >= min) continue;
    if (h <= cur && /^(if|elif)\b/.test(tr)) return h;
    min = h;
    if (!min) return null;
  }
  return null;
}
function acAccept(i = AC.sel) {
  const it = AC.items[i], ctx = AC.ctx, t = code();
  if (!it || !ctx) { acClose(); return; }
  if (AC.composing) { t.blur(); t.focus({ preventScroll: true }); } // finish the phone keyboard's word first
  const v = t.value;
  let end = Math.max(t.selectionEnd, ctx.start);
  while (end < v.length && /\w/.test(v[end])) end++; // replace the whole word, even with the caret inside it
  const le = (v.indexOf('\n', end) + 1 || v.length + 1) - 1, rest = v.slice(end, le), next = v[end] || '';
  let tpl = ctx.from ? it.w : it.t || it.w, from = ctx.start, skip = 0;
  if (/:$/.test(tpl) && (!ctx.atStart || rest.trim())) tpl = it.plain || it.w + ' '; // a block header only fits on a line of its own
  if (next === '(' && /^\w+\(/.test(tpl)) tpl = tpl.slice(0, tpl.indexOf('(')); // the ( is already there
  if (tpl.endsWith(' ') && next === ' ') { tpl = tpl.slice(0, -1); skip = 1; }
  if ((it.w === 'else' || it.w === 'elif') && ctx.atStart) {
    const cur = ctx.start - ctx.ls, ind = partnerIndent(v, ctx.ls, cur);
    if (ind != null && ind < cur) { from = ctx.ls; tpl = ' '.repeat(ind) + tpl; }
  }
  const at = tpl.indexOf('§'), text = tpl.replace('§', '');
  AC.mute = true;
  try { insertText(text, from, end); } finally { AC.mute = false; }
  const pos = at >= 0 ? from + at : from + text.length + skip;
  t.setSelectionRange(pos, pos);
  acClose();
  revealCaret();
  Sound.key();
}
// Keys while the list is open. Returns true when the key was used up here.
function acKey(e) {
  const mod = e.ctrlKey || e.metaKey || e.altKey;
  if ((e.ctrlKey || e.metaKey) && !e.altKey && !e.shiftKey && (e.key === ' ' || e.code === 'Space')) { e.preventDefault(); acUpdate(true); return true; }
  if (!AC.open || e.isComposing) return false;
  switch (e.key) {
    case 'ArrowDown': case 'ArrowUp':
      if (mod) break;
      e.preventDefault(); acMove(e.key === 'ArrowDown' ? 1 : -1); return true;
    case 'PageDown': case 'PageUp':
      e.preventDefault(); acMove(e.key === 'PageDown' ? 6 : -6); return true;
    case 'Escape':
      e.preventDefault(); acClose(); return true;
    case 'Tab':
      if (mod || e.shiftKey) break;
      e.preventDefault(); acAccept(); return true;
    case 'Enter':
      if (mod || e.shiftKey) { acClose(); break; }
      if (AC.items[AC.sel].w === AC.word) { acClose(); return false; } // the word is already complete: Enter starts a new line
      e.preventDefault(); acAccept(); return true;
    case 'ArrowLeft': case 'ArrowRight': case 'Home': case 'End':
      acClose(); break;
  }
  return false;
}
function acAfterInput(e) {
  if (AC.mute) return;
  const it = (e && e.inputType) || '', d = (e && e.data) || '';
  if (it === 'insertCompositionText' || (it === 'insertText' && d && !d.includes('\n'))) {
    if (/[\w.]$/.test(d)) acUpdate(false); else acClose();
  } else if (it.startsWith('delete') && AC.open) {
    if (code().selectionStart < AC.start) acClose(); else acUpdate(false);
  } else acClose();
}
// Typing ) or a closing quote right before the same character steps over it instead of adding another one.
function canOvertype(v, s, ch) {
  const ls = v.lastIndexOf('\n', s - 1) + 1, le = (v.indexOf('\n', s) + 1 || v.length + 1) - 1, b = maskLine(v.slice(ls, s));
  if (ch === '"' || ch === "'") return b.str && b.q === ch && !b.bs;
  if (b.str || b.com) return false;
  if (ch === ':') return !v.slice(s + 1, le).trim(); // the colon that ends the line, as in  if x > 0|:
  const line = maskLine(v.slice(ls, le)).m, open = ch === ')' ? '(' : '[';
  return line.split(open).length === line.split(ch).length;
}
// Backspace between an empty pair like () or "" removes both.
function canDeletePair(v, s) {
  const pair = v.slice(s - 1, s + 1);
  if (!['()', '[]', '""', "''"].includes(pair)) return false;
  const ls = v.lastIndexOf('\n', s - 1) + 1, b = maskLine(v.slice(ls, s));
  if (pair[0] === '"' || pair[0] === "'") return b.str && b.q === pair[0] && v[s - 2] !== '\\';
  return !b.str && !b.com && canOvertype(v, s, pair[1]);
}
function acRelabel() {
  if (!AC.el) return;
  AC.list.setAttribute('aria-label', t('acList'));
  AC.doc.lastChild.textContent = t('acHint');
}
function acInit() {
  const el = document.createElement('div');
  el.className = 'ac'; el.id = 'ac'; el.hidden = true;
  el.innerHTML = '<ul id="acList" role="listbox"></ul><div class="adoc"><span></span><small></small></div>';
  document.body.append(el);
  Object.assign(AC, { el, list: el.firstChild, doc: el.lastChild });
  acRelabel();
  const ta = code();
  ta.setAttribute('aria-autocomplete', 'list');
  ta.setAttribute('aria-controls', 'acList');
  el.addEventListener('pointerdown', () => { AC.tap = true; });
  el.addEventListener('mousedown', e => e.preventDefault()); // keep the caret in the editor
  el.addEventListener('click', e => {
    const li = e.target.closest('li[data-i]');
    AC.tap = false;
    if (document.activeElement !== ta) { ta.focus({ preventScroll: true }); ta.setSelectionRange(lastSel[0], lastSel[1]); }
    if (li) acAccept(+li.dataset.i);
  });
  addEventListener('pointerup', () => setTimeout(() => { AC.tap = false; }, 400));
  ta.addEventListener('pointerdown', acClose);
  ta.addEventListener('blur', () => { if (!AC.tap) acClose(); });
  ta.addEventListener('compositionstart', () => { AC.composing = true; });
  ta.addEventListener('compositionend', () => { AC.composing = false; });
  $('#edScroll').addEventListener('scroll', acPlace, { passive: true });
  addEventListener('resize', acPlace);
  if (window.visualViewport) { visualViewport.addEventListener('resize', acPlace); visualViewport.addEventListener('scroll', acPlace); }
}
