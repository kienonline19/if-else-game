# Builds gen.js (tests with explanations, level texts, Vietnamese texts, map order) and sols.json.
# Every expected output comes from running the reference solution in real CPython.
# Run: python tools/gen.py   (with --partial it only checks, and writes nothing; --partial f g checks the levels f… and g…)
import io, os, sys, json, re, time, contextlib, importlib, subprocess
from collections import Counter
from core import P, V
import p_old, p_old_why
import p_extra

HERE = os.path.dirname(os.path.abspath(__file__))
here = lambda name: os.path.join(HERE, name)
sys.stdout.reconfigure(encoding='utf-8')  # messages can quote Vietnamese text
PARTIAL = '--partial' in sys.argv  # check only the level files that exist so far, write nothing
for mod in ['p_a', 'p_a2', 'p_b', 'p_b2', 'p_c', 'p_c2', 'p_d', 'p_d2', 'p_e', 'p_e2', 'p_f', 'p_f2', 'p_g', 'p_g2', 'p_h', 'p_h2', 'p_i', 'p_i2']:
    try:
        importlib.import_module(mod)  # each module registers its levels in P
    except ModuleNotFoundError as e:
        if not PARTIAL or e.name != mod:
            raise
# The Vietnamese texts. A level without them shows its English texts.
for mod in ['vi_a', 'vi_a2', 'vi_b', 'vi_b2', 'vi_c', 'vi_c2', 'vi_d', 'vi_d2', 'vi_e', 'vi_e2', 'vi_f', 'vi_f2', 'vi_g', 'vi_g2', 'vi_h', 'vi_h2',
            'vi_i', 'vi_i2', 'vi_old']:
    try:
        importlib.import_module(mod)
    except ModuleNotFoundError as e:
        if e.name != mod:
            raise
# The English texts of the 30 original levels live in src/levels.js; dump_old.js copies them to old_texts.json.
subprocess.run(['node', here('dump_old.js')], check=True, stdout=subprocess.DEVNULL)
OLD = json.load(open(here('old_texts.json'), encoding='utf8'))

for i, d in p_old.L.items():
    P[str(i)] = dict(key=str(i), new=False, why=p_old_why.WHY[i], **d)

# The quest map: 9 worlds x 26 levels. Numbers are the 30 original levels, letters the newer ones. The first five worlds
# are the section about if-else, the last four (f to i) the section about loops.
ORDER = [
    ['1', 'a1', 'a2', '2', 'a3', 'a4', 'a5', '3', '4', 'a7', 'a8', 'a16', '5',
     'a6', 'a11', 'a12', 'a9', 'a10', 'a13', 'a18', 'a14', 'a17', 'a19', 'a15', 'a20', '6'],
    ['b1', 'b2', 'b3', '7', 'b4', '8', 'b6', 'b5', '9', 'b7', '10', 'b8', 'b9',
     'b10', '11', 'b11', 'b12', 'b13', 'b14', 'b15', 'b16', 'b17', 'b18', 'b19', 'b20', '12'],
    ['13', 'c1', '14', 'c2', 'c3', 'c4', '15', 'c5', 'c6', 'c7', '16', 'c8', 'c9',
     'c10', 'c11', '17', 'c12', 'c13', 'c14', 'c15', 'c16', 'c17', 'c18', 'c19', 'c20', '18'],
    ['19', 'd1', 'd2', '20', 'd3', 'd4', 'd5', '21', 'd6', 'd7', '22', 'd8', 'd9',
     'd10', '23', 'd11', 'd12', 'd14', 'd13', 'd15', 'd16', 'd17', 'd18', 'd19', 'd20', '24'],
    ['e1', 'e2', '25', 'e3', 'e4', 'e6', 'e7', '26', 'e5', 'e8', 'e9', 'e10', '27',
     'e11', 'e12', 'e14', 'e13', 'e15', '28', 'e16', 'e17', 'e18', '29', 'e19', 'e20', '30'],
] + [[f'{w}{n}' for n in range(1, 27)] for w in 'fghi']


def run(sol, inp):
    out = io.StringIO()
    old = sys.stdin
    sys.stdin = io.StringIO(inp)
    try:
        with contextlib.redirect_stdout(out):
            exec(sol, {'__name__': '__main__'})
        return out.getvalue(), None
    except Exception as e:  # noqa
        return out.getvalue(), type(e).__name__
    finally:
        sys.stdin = old


def norm(s, lines=False):
    """What the judge compares: the words of an output, and for a shape its lines, too."""
    return '\n'.join(' '.join(x.split()) for x in str(s).strip().split('\n')) if lines else ' '.join(str(s).split())


def lay(s):
    """An input as the program reads it: its own lines if it has any, otherwise a line for every number."""
    return '\n'.join(x.strip() for x in s.strip().split('\n') if x.strip()) + '\n' if '\n' in s.strip() else '\n'.join(s.split()) + '\n'


def flat(ans):
    return ' '.join(map(str, ans)) if isinstance(ans, (list, tuple)) else str(ans)


WRONG = ('ValueError', 'EOFError', 'ZeroDivisionError')  # how a program stops on wrong input
TAG = re.compile(r'<(?!/?(?:b|var|code|sup|sub|i|em|br)\b)')
ENT = re.compile(r'&(?!(?:lt|gt|amp|quot|#\d+);)')


def check_html(key, field, s):
    assert not TAG.search(s), f'{key}.{field}: stray "<" (write &lt;): {s}'
    assert not ENT.search(s), f'{key}.{field}: stray "&" (write &amp;): {s}'


def comment_spots(code):
    """(line, column) of each # comment, skipping # inside strings."""
    spots = []
    for li, line in enumerate(code.split('\n')):
        q = None
        for i, ch in enumerate(line):
            if q:
                if ch == q and line[i - 1] != '\\':
                    q = None
            elif ch in '"\'':
                q = ch
            elif ch == '#':
                spots.append((li, i))
                break
    return spots


def put_comments(key, code, new):
    """The same code with its comments replaced, in order, by the Vietnamese ones."""
    spots = comment_spots(code)
    assert len(spots) == len(new), f'level {key}: {len(spots)} comments in the code but {len(new)} Vietnamese ones: {code!r}'
    lines = code.split('\n')
    for (li, col), c in zip(spots, new):
        assert c.startswith('#') and '\n' not in c, f'level {key}: a comment must be one line starting with #: {c!r}'
        lines[li] = lines[li][:col] + c
    return '\n'.join(lines)


def vi_level(k, d, arr):
    """Check level k's Vietnamese texts against the English ones, and add the Vietnamese why/notes to its tests."""
    v = V[k]
    hidden = [t for t in arr if not t.get('s') and not t.get('c')]
    assert len(v['notes']) == len(hidden), f'level {k}: {len(v["notes"])} Vietnamese notes for {len(hidden)} hidden tests'
    for t in arr:
        if t.get('e'):
            continue
        nums = [int(x) for x in t['i'].split()]
        ans, why = v['why'](*nums)
        assert norm(flat(ans), d.get('lines')) == norm(t['o'], d.get('lines')), f'level {k} {nums}: the Vietnamese why says {flat(ans)!r}, the solution says {t["o"]!r}'
        assert why and why[-1] in '.!)', f'level {k} {nums}: the Vietnamese explanation should end a sentence: {why!r}'
        t['yv'] = why  # shown as plain text, like the English one
    for t, n in zip(hidden, v['notes']):
        assert isinstance(n, str) and n.strip(), f'level {k}: empty Vietnamese note'
        t['nv'] = n
    en = d if d['new'] else OLD[k]
    out = {}
    for f in ('t', 'tag', 'story', 'task', 'inp', 'out', 'lim'):
        check_html(k, 'vi.' + f, v[f])
        out[f] = v[f]
    assert len(v['hints']) == len(en['hints']), f'level {k}: {len(v["hints"])} Vietnamese hints for {len(en["hints"])} English ones'
    out['hints'] = []
    for i, (eh, vh) in enumerate(zip(en['hints'], v['hints'])):
        if isinstance(eh, str):
            assert isinstance(vh, str), f'level {k}: hint {i + 1} should be text only'
            check_html(k, 'vi.hint', vh)
            out['hints'].append(vh)
        else:
            assert isinstance(vh, tuple) and 1 <= len(vh) <= 2, f'level {k}: hint {i + 1} should be (text,) or (text, [comments])'
            check_html(k, 'vi.hint', vh[0])
            out['hints'].append([vh[0], put_comments(k, eh[1], vh[1] if len(vh) > 1 else [])])
    code = put_comments(k, en['code'], v['code'] or [])
    if code != en['code']:
        out['code'] = code
    return out


keys = [k for w in ORDER for k in w]
assert all(len(w) == 26 for w in ORDER), [len(w) for w in ORDER]
assert len(keys) == len(set(keys)), 'a level is used twice'
assert set(P) <= set(keys), set(P) - set(keys)
if PARTIAL:
    only = sys.argv[sys.argv.index('--partial') + 1:]
    keys = [k for k in keys if k in P and (not only or k[0] in only)]
else:
    assert set(keys) == set(P), set(keys) - set(P)
    assert sum(1 for k in keys if P[k]['new']) == 204

def right(src, t, by):
    """Does this program pass the test? (Its answer must be right, not an error.)"""
    out, e = run(src, t['i'])
    return e is None and norm(out, by) == norm(t['o'], by)


tests, newl, viet, problems, slow = {}, {}, {}, 0, []
for k in keys:
    d = P[k]
    arr, seen, by = [], set(), bool(d.get('lines'))
    for s in d['samples']:
        arr.append({'i': lay(s), 's': 1})
    for s, note in d['hidden']:
        arr.append({'i': lay(s), 'n': note})
    arr += p_extra.extra(k, arr[0]['i'], keys.index(k))
    for t in arr:
        assert t['i'] not in seen, f'duplicate input in level {k}: {t["i"]!r}'
        seen.add(t['i'])
        t0 = time.perf_counter()
        out, e = run(d['sol'], t['i'])
        dt = time.perf_counter() - t0
        if dt > 0.2:
            slow.append((k, t['i'], round(dt, 2)))
        if t.get('e'):
            assert e in WRONG, f'level {k} should stop with an error on {t["i"]!r}, not {e} {out!r}'
            continue
        assert e is None, f'reference crashed on level {k} with {t["i"]!r}: {e}'
        t['o'] = re.sub(r'[ \t]+\n', '\n', out.strip())
        nums = [int(x) for x in t['i'].split()]
        ans, why = d['why'](*nums)
        assert norm(flat(ans), by) == norm(out, by), f'level {k} {nums}: why says {flat(ans)!r}, solution says {out.strip()!r}'
        assert why and why[-1] in '.!)', f'level {k} {nums}: explanation should end a sentence: {why!r}'
        t['y'] = why
    tests[k] = arr
    if k in V:
        viet[k] = vi_level(k, d, arr)
    own = [t for t in arr if not t.get('c')]  # a level's own tests must find the bugs, and no starter code may pass one
    for bug in d['bugs']:
        if all(right(bug, t, by) for t in own):
            problems += 1
            print(f'Level {k}: a buggy solution passes every test!\n{bug}\n')
    if d['new']:
        start_ok = sum(right(d['code'], t, by) for t in own)
        assert start_ok == 0, f'level {k}: the starter code already passes {start_ok} tests'
        for f in ('t', 'tag', 'story', 'task', 'inp', 'out', 'lim'):
            check_html(k, f, d[f])
        hints = []
        for h in d['hints']:
            if isinstance(h, str):
                check_html(k, 'hint', h)
                hints.append(h)
            else:
                check_html(k, 'hint', h[0])
                hints.append([h[0], h[1]])
        assert any(not isinstance(h, str) for h in d['hints']), f'level {k} has no code hint'
        L = dict(t=d['t'], tag=d['tag'], story=d['story'], task=d['task'], inp=d['inp'], out=d['out'], lim=d['lim'],
                 ex=[t['y'] for t in arr if t.get('s')], hints=hints, code=d['code'])
        if d['boss']:
            L['boss'] = 1
        if by:
            L['lines'] = 1
        newl[k] = L

# The ways to solve each level (sx_*.py), slowest first. Every way that is not marked slow must pass every test.
import sx
for mod in ['sx_1', 'sx_2', 'sx_3', 'sx_4', 'sx_5', 'sx_6', 'sx_6b', 'sx_7', 'sx_7b', 'sx_8', 'sx_8b', 'sx_9', 'sx_9b']:  # each one fills sx.W
    try:
        importlib.import_module(mod)
    except ModuleNotFoundError as e:
        if not PARTIAL or e.name != mod:
            raise
assert PARTIAL or set(sx.W) <= set(P), f'ways for unknown levels: {set(sx.W) - set(P)}'
assert PARTIAL or set(sx.W) == set(keys), f'levels without ways to solve them: {set(keys) - set(sx.W)}'
solx = {}
for k in keys:
    for j, w in enumerate(sx.W.get(k, [])):
        check_html(k, f'way {j + 1}', w['d'])
        check_html(k, f'way {j + 1} (vi)', w['dv'])
        if w['s'] == 'slow':
            continue
        for t in tests[k]:
            out, e = run(w['c'], t['i'])
            assert e in WRONG if t.get('e') else e is None and norm(out, P[k].get('lines')) == norm(t['o'], P[k].get('lines')), \
                f'way {j + 1} ({w["t"]}) of level {k} fails on {t["i"]!r}: {e or out.strip()!r}, not {t.get("o", "an error")!r}'
    if k in sx.W:
        solx[k] = sx.W[k]
if PARTIAL:
    print(f'partial check OK: {len(keys)} levels, {sum(len(v) for v in tests.values())} tests, {problems} weak spots, '
          f'{len(viet)} in Vietnamese, slow: {slow}')
    sys.exit(0)
assert set(V) <= set(keys), f'Vietnamese texts for unknown levels: {set(V) - set(keys)}'
with open(here('gen.js'), 'w', encoding='utf8', newline='\n') as f:  # LF on every OS, so builds match
    f.write('const TESTS = ' + json.dumps(tests, ensure_ascii=False, separators=(',', ':')) + ';\n')
    f.write('const NEWL = ' + json.dumps(newl, ensure_ascii=False, separators=(',', ':')) + ';\n')
    f.write('const ORDER = ' + json.dumps(ORDER, separators=(',', ':')) + ';\n')
    f.write('const VI = ' + json.dumps(viet, ensure_ascii=False, separators=(',', ':')) + ';\n')
with open(here('sols.json'), 'w', encoding='utf8') as f:
    json.dump({k: P[k]['sol'] for k in keys}, f)
with open(here('solx.json'), 'w', encoding='utf8', newline='\n') as f:
    json.dump(solx, f, ensure_ascii=False)
n_tests = sum(len(v) for v in tests.values())
kinds = Counter(t['c'] for v in tests.values() for t in v if 'c' in t)
print(f'{len(keys)} levels ({len(newl)} new, {len(viet)} in Vietnamese), {n_tests} tests, {problems} weak spots, slow: {slow}')
print('of the tests, ' + ', '.join(f'{n} {c}' for c, n in kinds.items()) + ' (see p_extra.py)')
print(f'ways to solve: {sum(len(v) for v in solx.values())} for {len(solx)} levels')
