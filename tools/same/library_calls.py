# Library functions and methods called with too few or too many arguments, or with a name they don't know:
# what is accepted, and the texts of the errors. queue.pop(0) is an easy slip when queue is a deque.
import bisect, calendar, collections, copy, fractions, functools, heapq, io, itertools, json, operator, random, re, statistics, string
MAKE = {
    'deque': lambda: collections.deque([1, 2]), 'defaultdict': lambda: collections.defaultdict(int, {1: 2}), 'OrderedDict': lambda: collections.OrderedDict({1: 2}), 'Counter': lambda: collections.Counter('ab'),
    'Pattern': lambda: re.compile('a'), 'Match': lambda: re.match('a', 'a'), 'Fraction': lambda: fractions.Fraction(1, 2), 'StringIO': lambda: io.StringIO('a'), 'Random': lambda: random.Random(1),
}
NAMES = '''
deque: append appendleft clear copy count extend extendleft index insert pop popleft remove reverse rotate
defaultdict: clear copy default_factory get items keys pop popitem setdefault update values
OrderedDict: copy get move_to_end popitem
Counter: clear copy elements fromkeys get items keys most_common pop popitem setdefault subtract total update values
Pattern: findall finditer fullmatch match search split
Match: end group groupdict groups span start
Fraction: as_integer_ratio from_decimal from_float is_integer limit_denominator
StringIO: close getvalue read readable readline seek seekable tell truncate writable write
Random: choice choices expovariate gauss getrandbits getstate lognormvariate normalvariate paretovariate randbytes randint random randrange sample seed setstate shuffle triangular uniform weibullvariate
collections: ChainMap Counter UserDict UserList UserString deque namedtuple
fractions: Fraction
itertools: accumulate batched chain combinations combinations_with_replacement compress count cycle dropwhile filterfalse groupby islice pairwise permutations product repeat starmap takewhile tee
re: compile escape findall finditer fullmatch match search split sub subn
functools: cache cmp_to_key lru_cache partial reduce singledispatch total_ordering wraps
random: Random choice choices expovariate gauss getrandbits getstate lognormvariate normalvariate paretovariate randbytes randint random randrange sample seed setstate shuffle triangular uniform weibullvariate
heapq: heapify heapify_max heappop heappop_max heappush heappush_max heappushpop heappushpop_max heapreplace heapreplace_max merge nlargest nsmallest
bisect: bisect bisect_left bisect_right insort insort_left insort_right
statistics: correlation covariance fmean geometric_mean harmonic_mean linear_regression mean median median_grouped median_high median_low mode multimode pstdev pvariance quantiles stdev variance
copy: copy deepcopy
json: dump dumps load loads
operator: abs add and_ attrgetter concat contains countOf delitem eq floordiv ge getitem gt iadd iand ifloordiv ilshift imatmul imod imul index indexOf invert ior ipow irshift is_ is_none is_not is_not_none isub itemgetter itruediv ixor le length_hint lshift lt matmul mod mul ne neg not_ or_ pos pow rshift setitem sub truediv truth xor
string: capwords
calendar: isleap leapdays month monthcalendar monthrange weekday
'''
ABOUT_COUNT = (' given)', 'missing', 'expected', 'takes', 'keyword argument', 'got ')
for line in NAMES.strip().splitlines():
    owner, names = line.split(': ')
    for name in names.split():
        for args in '', '5', '5, 5', '5, 5, 5', '5, 5, 5, 5', '5, 5, 5, 5, 5, 5, 5, 5, 5', 'zz=5':
            x = MAKE[owner]() if owner in MAKE else globals()[owner]
            try: eval(f'x.{name}({args})'); said = 'ok'
            except Exception as e: said = type(e).__name__ + (f': {e}' if any(w in str(e) for w in ABOUT_COUNT) else '')
            print(f'{owner}.{name}({args})', said)
