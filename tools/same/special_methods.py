# Which special methods each built-in type has, and what they give.
def gen():
    yield 1
class A:
    def m(self): pass
vals = [5, True, 2.5, 1j, 'ab', [1], (1,), {1: 2}, {1}, frozenset({1}), b'ab', bytearray(b'ab'), range(3), None, gen(), gen, len, A(), A().m, iter([1]), iter('a'), enumerate([1]), zip([1]), map(str, [1]), filter(None, [1]), {1: 2}.keys(), {1: 2}.values(), {1: 2}.items(), reversed([1]), slice(1), Ellipsis, 'ab'.upper, ValueError('x')]
names = '''iter next len getitem setitem delitem contains call index int float add radd mul rmul sub truediv floordiv mod pow and or xor lshift matmul neg pos abs bool hash eq lt str repr
enter exit reversed format divmod round trunc floor ceil invert complex iadd imul ior get name dict doc module class init missing await aiter anext'''.split()
for v in vals:
    print(type(v).__name__, *[n for n in names if hasattr(v, f'__{n}__')])
def is_iter(x): return hasattr(x, '__iter__')
def flat(x):
    for y in x:
        if hasattr(y, '__iter__') and not isinstance(y, str): yield from flat(y)
        else: yield y
print(list(flat([1, [2, (3, {4})], 'ab', range(2)])))
def t(f):
    try: print(repr(f()))
    except Exception as e: print(type(e).__name__, e)
t(lambda: (3).__add__(4.0))
t(lambda: (3).__eq__(3.0))
t(lambda: (3).__eq__('a'))
t(lambda: (3.0).__eq__(3))
t(lambda: (3.0).__add__(4))
t(lambda: (3.0).__add__('a'))
t(lambda: 'a'.__add__(5))
t(lambda: 'a'.__eq__(5))
t(lambda: 'a'.__lt__(5))
t(lambda: 'a'.__mul__('b'))
t(lambda: 'ab'.__getitem__(1))
t(lambda: [1].__add__(5))
t(lambda: [1].__eq__(5))
t(lambda: (1,).__add__([5]))
t(lambda: {1}.__or__([5]))
t(lambda: {1: 2}.__or__([5]))
t(lambda: (5).__rsub__(7))
t(lambda: (5).__rpow__(2))
t(lambda: (5).__iter__)
t(lambda: (5).__len__())
t(lambda: (5).__foo__)
t(lambda: int.__foo__)
t(lambda: int.__iter__)
t(lambda: str.__sub__)
t(lambda: list.__len__([1, 2]))
t(lambda: list.__mul__([1], 2))
t(lambda: list.__lt__([1], [2]))
t(lambda: tuple.__hash__((1,)) == hash((1,)))
t(lambda: dict.__getitem__({1: 2}, 1))
t(lambda: set.__or__({1}, {2}))
t(lambda: set.__sub__({1, 2}, {2}))
t(lambda: max([3, 1, 2], key=int.__neg__))
t(lambda: list(map(str.__len__, ['a', 'bb'])))
t(lambda: list.__contains__([1, 2], 2))
t(lambda: [1, 2].__contains__(2))
t(lambda: (1, 2).__len__())
t(lambda: {1: 2}.__len__())
t(lambda: {1, 2}.__and__({2}))
t(lambda: range(3).__len__())
t(lambda: 'abc'.__iter__().__next__())
t(lambda: None.__bool__())
t(lambda: None.__eq__(None))
t(lambda: None.__eq__(5))
