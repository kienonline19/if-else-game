# Print the English text of one level file compactly, for translating: python tools/extract.py p_a
# Shows the texts, hints (code hints only by their comments), notes and the why() source.
# For the 30 original levels (python tools/extract.py p_old), run gen.py once first: it writes old_texts.json.
import os, sys, json, inspect, importlib
from core import P

sys.stdout.reconfigure(encoding='utf-8')

def comments(code):
    out = []
    for line in code.split('\n'):
        q = None
        for i, ch in enumerate(line):
            if q:
                if ch == q and line[i - 1] != '\\':
                    q = None
            elif ch in '"\'':
                q = ch
            elif ch == '#':
                out.append(line[i:])
                break
    return out

def body(fn):
    src = inspect.getsource(fn)
    return src[src.index('\ndef ') + 1:] if not src.startswith('def ') else src

mod = sys.argv[1]
if mod == 'p_old':
    import p_old, p_old_why
    old = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'old_texts.json'), encoding='utf8'))
    keys = [str(i) for i in p_old.L]
    for k in keys:
        L, d = old[k], p_old.L[int(k)]
        print(f'== {k} | {L["t"]} | {L["tag"]}')
        for f in ('story', 'task', 'inp', 'out', 'lim'):
            print(f'{f}: {L[f]}')
        for h in L['hints']:
            print(f'hint: {h}' if isinstance(h, str) else f'codehint: {h[0]} || {comments(h[1])}')
        print('starter:', comments(L['code']))
        print('notes:', json.dumps([n for _, n in d['hidden']], ensure_ascii=False))
        print(body(p_old_why.WHY[int(k)]))
else:
    before = set(P)
    importlib.import_module(mod)
    for k in [k for k in P if k not in before]:
        d = P[k]
        print(f'== {k} | {d["t"]} | {d["tag"]}' + (' | boss' if d['boss'] else ''))
        for f in ('story', 'task', 'inp', 'out', 'lim'):
            print(f'{f}: {d[f]}')
        for h in d['hints']:
            print(f'hint: {h}' if isinstance(h, str) else f'codehint: {h[0]} || {comments(h[1])}')
        print('starter:', comments(d['code']))
        print('notes:', json.dumps([n for _, n in d['hidden']], ensure_ascii=False))
        print(body(d['why']))
