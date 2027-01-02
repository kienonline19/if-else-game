"""Work out every practice problem a second time and compare: python ex_second.py [units or problems, such as 5 or 077]

The expected outputs come from Exercises.md and, for the edge cases, from the site's first solution of the problem. So a mistake
in that solution could hide in the tests. Here are answers that know nothing of it: ex2_01.py to ex2_09.py solve each problem from
its text alone, mostly in the simplest way, with exact numbers, and read the input on their own. For each test of ex.json:
- a test with an answer: its input must keep to the format and the limits, and both answers must agree, line by line;
- a wrong input: it must break the format or a limit;
- the longest input, whose answer is not stored: the page works it out with one of the solutions, so here that solution runs, too,
  on the page's input and on the longest one that the limits allow.
Needs ex.json (python ex_gen.py) and ex_meas.json."""
import json
import os
import re
import sys
import tempfile
import time
from concurrent.futures import ProcessPoolExecutor
from decimal import Decimal
from fractions import Fraction

import ex2_01  # noqa: F401  (each fills A)
import ex2_05  # noqa: F401
import ex2_06  # noqa: F401
import ex2_08  # noqa: F401
import ex2_09  # noqa: F401
from ex2_core import A, Rows, Text, Wrong, answer
from ex_gen import expand, fill, run

HERE = os.path.dirname(os.path.abspath(__file__))
NUMBER = re.compile(r'-?[0-9]+(\.[0-9]+)?(e[+-]?[0-9]+)?')
# How far an expected number may be from the exact one: it is rounded to six decimals, and comes from a calculation with floats.
ROUNDED, FLOAT = Decimal('5.1e-7'), Decimal('1e-11')


def lines(v):
    """An answer as lines of words."""
    if isinstance(v, Rows):
        return [list(r) for r in v] or [['EMPTY']]
    if isinstance(v, (list, tuple)):
        return [list(v) or ['EMPTY']]
    return [[v]]


def agree(mine, word, real):
    if isinstance(mine, str):
        return mine == word
    if not NUMBER.fullmatch(word):
        return False
    if not real:
        return str(int(mine)) == word and mine == int(mine)
    mine, word = Decimal(mine.numerator) / mine.denominator if isinstance(mine, Fraction) else Decimal(mine), Decimal(word)
    return mine == word or abs(mine - word) <= max(ROUNDED, abs(mine) * FLOAT)


def compare(mine, out, real):
    """What is different between an answer and the expected output, or ''. real: may the numbers be rounded?"""
    if isinstance(mine, Text):
        a, b = ([ln.rstrip() for ln in s.rstrip('\n').split('\n')] for s in (mine, out))
        k = next((i for i, (x, y) in enumerate(zip(a, b)) if x != y), None)
        return '' if a == b else f'line {k + 1}: {a[k][:60]!r}, not {b[k][:60]!r}' if k is not None else f'{len(a)} lines, not {len(b)}'
    a, b = lines(mine), [ln.split() for ln in out.rstrip('\n').split('\n')]
    if [len(x) for x in a] != [len(x) for x in b]:
        return f'{[len(x) for x in a][:5]} words in the lines, not {[len(x) for x in b][:5]}'
    for i, (x, y) in enumerate(zip(a, b), 1):
        for u, v in zip(x, y):
            if not agree(u, v, real):
                return f'line {i}: {u if isinstance(u, str) else float(u) if abs(u) < 1e300 else u}, not {v}'[:150]
    return ''


def longest(x, m):
    """The longest inputs as tests, with the answers of the solution that the page uses."""
    if not x.get('big') or not m.get('N'):
        return []
    big, code = x['big'], compile(x['sols'][m['ref']]['c'], x['id'], 'exec')
    inputs = m['inp'] if big.get('plain') else [expand(fill(big['tpl'], n)) for n in sorted({m['N'], big['max']})]
    done = [(i, *run(code, i + '\n')) for i in inputs]
    return [{'i': i, 'o': out if st == 'ok' else st, 'n': 'the longest input'} for i, st, out in done]


def look(job):
    """All tests of a problem: the number of tests, and what is wrong with them."""
    x, m = job
    bad, t0, tests = [], time.time(), x['tests'] + longest(x, m)
    for k, t in enumerate(tests, 1):
        try:
            mine, wrong = answer(x['id'], expand(t['i'])), ''
        except Wrong as e:
            mine, wrong = None, str(e)
        except Exception as e:                        # a mistake in the second answer
            bad.append(f"{x['id']} {x['t']}, test {k} ({t['n']}) {t['i'][:60]!r}: the second answer fails: {type(e).__name__}: {e}"[:300])
            continue
        if t.get('e'):
            why = '' if wrong else 'a correct input, but the test wants an error'
        elif wrong:
            why = 'a wrong input (' + wrong + '), but the test wants an answer'
        elif callable(mine):                          # several outputs are right: the answer checks the expected one
            why = mine(t['o'])
        else:
            why = compare(mine, t['o'], x['real'])
        if why:
            bad.append(f"{x['id']} {x['t']}, test {k} ({t['n']}) {t['i'][:60]!r}: {why}")
    return len(tests), bad, x['id'], time.time() - t0


def own_room(rooms):
    """Each process works in a folder of its own: some of the site's solutions write files."""
    os.chdir(tempfile.mkdtemp(dir=rooms))


def main():
    t0, want = time.time(), sys.argv[1:]
    ex = json.load(open(os.path.join(HERE, 'ex.json'), encoding='utf-8'))['ex']
    meas = json.load(open(os.path.join(HERE, 'ex_meas.json'), encoding='utf-8'))
    ex = [x for x in ex if not want or x['id'] in want or str(x['u']) in want]
    none = [x['id'] for x in ex if x['id'] not in A]
    ex.sort(key=lambda x: -x['big']['max'] if x.get('big') and not x['big'].get('plain') else 0)       # the long ones first
    with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as rooms:
        with ProcessPoolExecutor(max(1, min(8, (os.cpu_count() or 2) - 2)), initializer=own_room, initargs=(rooms,)) as pool:
            done = list(pool.map(look, [(x, meas.get(x['id'], {})) for x in ex if x['id'] in A]))
    bad = [b for _, more, _, _ in done for b in more]
    print(*bad, sep='\n')
    if none:
        print('no second answer:', *none)
    slow = sorted(((s, i) for _, _, i, s in done), reverse=True)[:5]
    print(f'{len(done)} problems answered a second time: {sum(n for n, *_ in done)} tests, {len(bad)} where the answers differ '
          f'({time.time() - t0:.0f} s, the longest: {", ".join(f"{i} {s:.1f}" for s, i in slow)})')
    sys.exit(bool(bad or none or not done))


if __name__ == '__main__':
    sys.stdout.reconfigure(encoding='utf-8')
    main()
