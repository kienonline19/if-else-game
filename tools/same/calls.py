"""Built-in functions and methods with right and with wrong arguments: the results and the texts of the errors."""
import bisect
import collections
import copy
import functools
import heapq
import itertools
import math
import random
import statistics
import textwrap

NAMES = {name: value for name, value in globals().items() if name[0] != '_'}


def show(code):
    """Run a line of code and print what comes out of it."""
    random.seed(7)
    try:
        value = eval(code, dict(NAMES))
        if isinstance(value, (map, filter, zip, enumerate, range, reversed)) or hasattr(value, '__next__'):
            value = list(itertools.islice(value, 5))
        if isinstance(value, set):
            value = sorted(value, key=repr)  # the order of texts in a set is another one each time
        print(f'{code} = {value!r}')
    except Exception as error:
        print(f'{code} ! {type(error).__name__}: {error}')


CALLS = {
    '': 'abs all any ascii bin bool callable chr divmod enumerate filter float format getattr hasattr hash hex int isinstance issubclass iter len'
        ' list map max min next oct ord pow range repr reversed round set sorted str sum tuple zip',
    "'ab'.": 'capitalize casefold center count encode endswith expandtabs find index isalnum isalpha isdigit islower isspace isupper join ljust lower lstrip partition'
             ' removeprefix removesuffix replace rfind rindex rjust rpartition rsplit rstrip split splitlines startswith strip swapcase title upper zfill',
    '[3, 1].': 'append clear copy count extend index insert pop remove reverse',
    '(3, 1).': 'count index',
    '{1: 2}.': 'clear copy fromkeys get items keys pop popitem setdefault values',
    '{1, 2}.': 'add clear copy difference discard intersection isdisjoint issubset issuperset pop remove symmetric_difference union update',
    '(7).': 'as_integer_ratio bit_count bit_length conjugate is_integer',
    '(1.5).': 'as_integer_ratio conjugate hex is_integer',
}
for start, names in CALLS.items():
    for name in names.split():
        for args in '', '5', "'a'", '[2, 4]', '2, 3', "'a', 'b'", '1, 2, 3, 4, 5', 'x=5', '5, x=5', "'a', x=5":
            if name != 'hash' or 'a' not in args:
                show(f'{start}{name}({args})')

# arguments by name, and names that are misspelled
for line in '''
sorted([3, 1, 2], reverse=True)
sorted([3, 1, 2], revers=True)
sorted(['bb', 'a'], key=len)
sorted(['bb', 'a'], kye=len)
max([3, 1], key=abs, default=0)
max([], default=0)
max([], defualt=0)
min(1, 2, default=3)
sum([1, 2], start=10)
sum([1, 2], begin=10)
sum(iterable=[1, 2])
round(2.567, ndigits=2)
round(2.567, digits=2)
round(number=2.5)
int('101', base=2)
int('101', bas=2)
int(x='5')
pow(base=2, exp=10, mod=1000)
pow(2, 10, mode=1000)
list(enumerate('ab', start=1))
list(zip([1, 2], [3], strict=True))
list(zip([1, 2], [3, 4], strict=True))
list(zip([1, 2], [3, 4], strct=True))
print('a', 'b', sep='-', end='.')
print('a', 'b', sepp='-')
print('a', seperator='-')
print('a', sep=5)
'a,b,c'.split(sep=',', maxsplit=1)
'a,b,c'.split(seq=',')
'a,b,c'.rsplit(',', maxsplit=1)
'aaa'.replace('a', 'b', count=2)
'aaa'.replace('a', 'b', cuont=2)
'aaa'.replace(old='a', new='b')
'a'.center(5, fillchar='*')
'a\\nb'.splitlines(keepends=True)
{1: 2}.get(3, default=0)
{1: 2}.pop(3, default=0)
{1: 2}.setdefault(3, default=0)
getattr('a', 'b', default=0)
next(iter([]), default=0)
[3, 1].index(1, start=1)
[3, 1].pop(index=0)
dict([(1, 2)], a=3)
dict(a=1, b=2)
(lambda width, height=2: width * height)(width=5)
(lambda width, height=2: width * height)(widht=5)
(lambda width, height=2: width * height)(1, 2, 3)
(lambda width, height=2: width * height)()
(lambda *, size: size)(5)
(lambda *, size: size)()
math.isclose(1, 1.1, rel_tol=0.2)
math.isclose(1, 1.1, rel_to=0.2)
math.prod([2, 3], start=10)
math.perm(5, k=2)
math.log(8, base=2)
math.nextafter(1.0, 2.0, steps=3)
random.randint(1, 6)
random.randint(a=1, b=6)
random.randint(1)
random.randint(1, 2, 3)
random.randint(6, 1)
random.randint(1, c=6)
random.randrange(10)
random.randrange(1, 10, 2)
random.randrange(5, 5)
random.randrange(start=1, stop=10)
random.choice('abc')
random.choice(seq='abc')
random.choice([])
random.choice()
random.choices('abc', k=4)
random.choices('abc', weights=[1, 0, 0], k=3)
random.choices(population='abc', weights=[1, 2, 3])
random.choices('abc', weigths=[1, 2, 3])
random.sample([1, 2, 3, 4], 2)
random.sample([1, 2, 3, 4], k=2)
random.sample(population=[1, 2, 3, 4], k=2)
random.sample('ab', k=3, counts=[2, 2])
random.sample([1, 2], 3)
random.sample([1, 2])
random.sample({1, 2}, 1)
random.shuffle(x=[1, 2])
random.uniform(a=1, b=2)
random.uniform(1)
random.gauss(mu=0, sigma=1)
random.random(5)
random.getrandbits(8)
random.getrandbits()
itertools.accumulate([1, 2, 3], initial=10)
itertools.accumulate([1, 2, 3], func=max)
itertools.accumulate(iterable=[1, 2, 3])
itertools.batched('abcde', 2)
itertools.batched('abcde', n=2, strict=False)
itertools.combinations('abc', r=2)
itertools.combinations('abc')
itertools.compress(data='abc', selectors=[1, 0, 1])
itertools.count(start=5, step=2)
itertools.permutations('abc', r=2)
itertools.product('ab', repeat=2)
itertools.product('ab', repat=2)
itertools.repeat('a', times=2)
itertools.zip_longest('ab', 'c', fillvalue='-')
functools.reduce(max, [1, 3, 2])
functools.partial(int, base=2)('101')
sorted([3, 1, 2], key=functools.cmp_to_key(mycmp=lambda a, b: b - a))
bisect.bisect_left([1, 3, 5], 3)
bisect.bisect_left(a=[1, 3, 5], x=4, lo=1, hi=2)
bisect.bisect([1, 3, 5])
bisect.bisect([1, 3, 5], 3, kye=abs)
heapq.nlargest(2, [5, 1, 4], key=lambda x: -x)
heapq.nsmallest(n=2, iterable=[5, 1, 4])
heapq.heappush([1])
heapq.heappop([])
collections.Counter('abca').most_common(n=1)
collections.deque([1, 2, 3], maxlen=2)
collections.deque([1, 2, 3], maxle=2)
collections.namedtuple(typename='P', field_names='x y')(1, y=2)
collections.namedtuple('P', 'width y')(1, widht=2)
collections.defaultdict(int, a=1)
collections.OrderedDict(a=1)
copy.copy(x=[1])
copy.copy()
copy.deepcopy(x=[1])
statistics.mean(data=[1, 2, 3])
statistics.correlation([1, 2, 3, 4], [1, 3, 2, 9], method='ranked')
textwrap.shorten('one two three', width=9, placeholder='..')
'''.strip().split('\n'):
    show(line)

# keys that cannot be keys, division by zero, and x op= y
for line in '''
{[1]: 2}
{[1], 2}
{{1: 2}: 3}
{1: 2}[[1]]
{1: 2}.get([1])
[1] in {1: 2}
[1] in {1, 2}
set([[1], [2]])
{(1, [2])}
{1, 2}.add({3})
{1, 2} | {[3]}
dict.fromkeys([[1]])
hash([1])
5 / 0
5 // 0
5 % 0
5.5 / 0
5.5 // 0
5.5 % 0
divmod(5, 0)
0 ** -1
0.0 ** -1
"".join(5)
"".join([1])
'''.strip().split('\n'):
    show(line)
for left in '5', '1.5', "'a'", '[1]', '(1,)', '{1: 2}', '{1}', 'None':
    for op in '+=', '-=', '*=', '/=', '//=', '%=', '**=', '|=', '&=', '<<=':
        for right in '5', "'a'", 'None', '[2]':
            space = {}
            try:
                exec(f'x = {left}\nx {op} {right}', space)
                print(left, op, right, '->', repr(space['x']))
            except Exception as error:
                print(left, op, right, '!', type(error).__name__, error)
