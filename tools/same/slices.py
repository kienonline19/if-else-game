# Reading, setting and deleting items and slices of every built-in type, with all kinds of indices: results and texts of errors.
def show(code, make):
    x = make(); space = {'x': x, 'y': None}
    try: exec(code, space); result = ''
    except Exception as e: result = f'{type(e).__name__} {e}'
    print(code, '->', space['x'], space['y'], result)
IDX = ['0', '-1', '5', '-5', '"a"', '1.0', 'None', 'True', '10**20', '-10**20', '[1]', ':', '1:', ':1', '::2', '::-1', '::0', '"a":', ':1.5', '1:"b"', '::"c"', '10**20:', ':-10**20', '1:10**20', '1, 2', '::None', '5:1', '-2:', ':-2', '1:2:3', '...', '(0,)', 'slice(1)', 'x']
for name, make in {'[3, 1, 2]': lambda: [3, 1, 2], '(3, 1, 2)': lambda: (3, 1, 2), "'abc'": lambda: 'abc', "b'abc'": lambda: b'abc', "bytearray(b'abc')": lambda: bytearray(b'abc'), 'range(3)': lambda: range(3), '{1: 2}': lambda: {1: 2}, '{1, 2}': lambda: {1, 2}, '5': lambda: 5, 'None': lambda: None, '[]': lambda: [], "''": lambda: ''}.items():
    print('#', name)
    for i in IDX:
        show(f'y = x[{i}]', make)
        if name not in ('5', 'None', "''", '{1, 2}'):
            for v in ('[7, 8]', '9', '"q"', '[]') if name in ('[3, 1, 2]', "bytearray(b'abc')") else ('9',): show(f'x[{i}] = {v}', make)
            show(f'del x[{i}]', make)
# A dictionary takes a slice as a key; classes made from built-in ones
from collections import Counter, defaultdict, OrderedDict, deque, namedtuple
class Numbers(list): pass
class Word(str): pass
class Pair(tuple): pass
class Zero(dict):
    def __missing__(self, key): return f'no {key}'
Point = namedtuple('Point', 'x y')
for name, make in {'Counter': lambda: Counter('aab'), 'defaultdict': lambda: defaultdict(int, {1: 2}), 'OrderedDict': lambda: OrderedDict({1: 2}), 'Zero': lambda: Zero({1: 2}), 'Numbers': lambda: Numbers([3, 1, 2]), 'Word': lambda: Word('abc'),
                   'Pair': lambda: Pair((3, 1, 2)), 'Point': lambda: Point(3, 4), 'deque': lambda: deque([3, 1, 2]), 'keys': lambda: {1: 2}.keys(), 'frozenset': lambda: frozenset([1])}.items():
    print('#', name)
    for i in '0', '-1', '5', '"a"', 'None', '10**20', ':', '1:', '::2', '::-1', '"a":', '1, 2':
        for code in f'y = x[{i}]', f'x[{i}] = 9', f'x[{i}] = [7, 8]', f'x[{i}] += 1', f'del x[{i}]': show(code, make)
x = {}
x[1:2] = 'slice'; x[1:2] += '!'; x[:] = 0; print(x, x[1:2], slice(1, 2) in x, {slice(1), slice(1)}, hash(slice(1)) == hash(slice(1)))
for r in range(0), range(10), range(3, 30, 4), range(9, -3, -2), range(10**30), range(-10**25, 10**25, 10**23):
    print(r, [r[a:b:c] for a in (None, 2, -3, 50) for b in (None, 1, -1, 10**28) for c in (None, 2, -1, -3)], r[:3], list(r[:3]), r[-1:], len(r[2:9]))
    for i in 0, -1, 5, 10**24, -10**24:
        try: print(i, r[i])
        except IndexError as e: print(i, e)
