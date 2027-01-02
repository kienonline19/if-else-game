# Setting and deleting attributes of built-in objects: the texts of the errors. numbers.append = 5 is an easy slip.
import collections, datetime, decimal, fractions, itertools, math, random, re
class Empty: pass
class Slots:
    __slots__ = ('a',)
class Mylist(list): pass
class Prop:
    @property
    def size(self): return 1
def func(): pass
def gen(): yield 1
OBJECTS = {
    '5': 5, '2.5': 2.5, 'True': True, 'None': None, "'ab'": 'ab', "b'ab'": b'ab', '[1]': [1], '(1,)': (1,), '{1: 2}': {1: 2}, '{1}': {1}, 'frozenset()': frozenset(), 'range(3)': range(3), '1j': 1j,
    'print': print, 'len': len, '[].append': [].append, 'iter([])': iter([]), 'zip()': zip(), 'map(abs, [])': map(abs, []), 'gen()': gen(), 'slice(1)': slice(1), 'object()': object(), '...': ...,
    '{}.keys()': {}.keys(), 'int': int, 'list': list, 'deque()': collections.deque(), 'Counter()': collections.Counter(), 'defaultdict(int)': collections.defaultdict(int), 'OrderedDict()': collections.OrderedDict(),
    'Point(1, 2)': collections.namedtuple('Point', 'x y')(1, 2), 'date': datetime.date(2024, 1, 2), 'timedelta': datetime.timedelta(1), 'Decimal(1)': decimal.Decimal(1), 'Fraction(1, 2)': fractions.Fraction(1, 2),
    'count()': itertools.count(), 'product()': itertools.product(), 'pattern': re.compile('a'), 'match': re.match('a', 'a'),
    'Empty()': Empty(), 'Slots()': Slots(), 'Mylist()': Mylist(), 'Prop()': Prop(), 'func': func, 'Empty': Empty, 'lambda': lambda: 0,
}
NAMES = ['colour', 'append', 'real', 'start', 'upper', 'keys', 'size', 'a', 'x', 'count', 'year', 'days', 'numerator', 'maxlen', 'default_factory', 'pattern', 'string', '__len__', '__name__', '__doc__', '__add__']
for text, obj in OBJECTS.items():
    for name in NAMES:
        had = hasattr(obj, name)
        try:
            setattr(obj, name, 5)
            out = f'set: {getattr(obj, name)!r}'
        except Exception as e: out = f'{type(e).__name__}: {e}'
        try:
            delattr(obj, name)
            out += f' | deleted, still there: {hasattr(obj, name)}'
        except Exception as e: out += f' | {type(e).__name__}: {e}'
        if name == '__name__' and text == 'gen()' or name in ('real', 'numerator') and text == 'int': continue
        if had or name == 'colour' or ' | deleted' in out: print(f'{text}.{name}', *dict.fromkeys(out.split(' | ')), sep=' | ')
