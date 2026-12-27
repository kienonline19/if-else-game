# The ways to solve each level, for the Solutions tab, listed from the slowest to the fastest.
# ways(key, *items): each item is (title, Vietnamese title, speed, big O, explanation, Vietnamese explanation, code).
# The big O says how the work grows (O(1), O(n), O(log n), …); its few English words are translated by O_VI below.
# speed is 'slow' (right answers, but too slow for the biggest tests: the judge stops it), 'ok' or 'best'.
# Explanations are HTML. gen.py checks every way that is not slow on every test in CPython and writes solx.json;
# test_sols.js runs every way in PyMini, the game's own Python, exactly as the judge would.
import re

W = {}
RANK = {'slow': 0, 'ok': 1, 'best': 2}
# Words allowed in a big O: math stays as it is, and these few get a Vietnamese twin (the field ov).
O_VI = {'digits': 'số chữ số', 'floors': 'số tầng', 'steps': 'số bước', 'weeks': 'số tuần'}
O_KEEP = {'log', 'km', 'min'}


def ways(key, *items):
    assert key not in W, f'ways for level {key} are listed twice'
    assert len(items) >= 2, f'level {key}: give at least two ways'
    out = []
    for item in items:
        assert len(item) == 7, f'level {key}: a way needs 7 parts, not {len(item)}: {item[0]!r}'
        t, tv, s, o, d, dv, c = item
        assert s in RANK, f'level {key}: speed must be slow, ok or best, not {s!r}'
        assert d and dv and t and tv, f'level {key}: {t!r} needs both titles and both explanations'
        words = set(re.findall(r'[a-z]{2,}', o))
        assert words <= O_KEEP | set(O_VI), f'level {key}: translate {words - O_KEEP - set(O_VI)} in {o!r} (O_VI in sx.py)'
        way = dict(t=t, tv=tv, s=s, o=o, d=d, dv=dv, c=c.strip('\n') + '\n')
        ov = re.sub(r'[a-z]{2,}', lambda m: O_VI.get(m.group(0), m.group(0)), o)
        if ov != o:
            way['ov'] = ov
        out.append(way)
    ranks = [RANK[x['s']] for x in out]
    assert ranks == sorted(ranks), f'level {key}: list the ways from the slowest to the fastest'
    assert out[-1]['s'] == 'best', f'level {key}: the last way should be a best one'
    W[key] = out
