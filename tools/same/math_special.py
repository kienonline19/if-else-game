# Every function of math and cmath with special values: the limits, infinity, nan, -0.0, huge whole numbers, and the wrong kind or number
# of arguments. Results are shown with 12 digits, as libraries differ in the last ones (test_math.py looks at those).
import math, cmath
inf, nan = math.inf, math.nan
SKIP = {'nan', 'inf', 'pi', 'e', 'tau', 'infj', 'nanj'}
ONE = [0, 1, -1, 2, 5, 24, 171, 10**20, 2**53 + 1, 10**309, 10**400, -10**400, True, 0.0, -0.0, 0.5, -0.5, 1.5, -2.5, 22.0, 5e-324, -5e-324, 1e-300, 1e300, 1.7976931348623157e308, 709.0, 710.0, -745.0, -746.0, 171.5, 171.7, -180.5, -3.0, 2.0**1000, inf, -inf, nan, 'a', None, [1], 1 + 2j]
TWO = [0, 1, -1, 2, -2, 10**400, -0.0, 0.5, -1.5, 7.0, 1e-320, 1e300, inf, -inf, nan, 'a', None]
MANY = [(), (1, 2, 3), (1.5, 2, -3.0), (inf, 0, 1.0), (1, 'a', 2), (1e308, 10, -inf), (1e308, 10.0, -1e308), (0.1, 10, -1.0), (nan, inf, 1), ([1, 2], [3, 4]), ([1, 2], [3]), ([0.1] * 10, [1] * 10), ([1e308, 1e308], [10, -10]), ((1, 2), (4, 6)), (1, 2, 3, 4)]
COMPLEX = [0, 1, -1, 2, True, -0.0, 0.5, -0.5, 1.5, -2.5, 1e-5, 1e300, -1e300, 400.0, 710.0, 1 + 2j, -1j, 1j, -3 - 4j, 1e-310j, 2e308 * 0 + 5j, 'a', None, [1]]
BIG = {'factorial', 'perm', 'comb', 'gcd', 'lcm', 'isqrt'}
def text(r):
    if isinstance(r, float): return f'{r:.12g}'
    if isinstance(r, complex): return f'({r.real:.12g}, {r.imag:.12g})'
    if isinstance(r, tuple): return '(' + ', '.join(map(text, r)) + ')'
    return repr(r) if not isinstance(r, int) or abs(r) < 10**30 else f'{r % 10**9} ({r.bit_length()} bits)'
def show(name, f, calls):
    groups = {}
    for a in calls:
        try: r = text(f(*a))
        except Exception as e: r = type(e).__name__ + ': ' + str(e)
        groups.setdefault(r, []).append(', '.join('10**400' if x == 10**400 else '-10**400' if x == -10**400 else '10**309' if x == 10**309 else repr(x) for x in a))
    print(name)
    for r, a in groups.items(): print('  ', r, '<-', '; '.join(a[:3]), len(a))
for n in sorted(dir(math)):
    if n.startswith('_') or n in SKIP: continue
    f = getattr(math, n)
    calls = [(v,) for v in ONE if n not in BIG or type(v) is not int or abs(v) < 1000] + MANY
    two = n in ('atan2', 'comb', 'copysign', 'dist', 'fmod', 'hypot', 'isclose', 'ldexp', 'log', 'nextafter', 'perm', 'pow', 'remainder', 'gcd', 'lcm')
    show(n, f, calls + [(a, b) for a in TWO for b in TWO if two and (n not in BIG or 10**400 not in (a, b))])
for n in sorted(dir(cmath)):
    if n.startswith('_') or n in SKIP: continue
    show('cmath.' + n, getattr(cmath, n), [(v,) for v in COMPLEX] + MANY[:2] + [(a, b) for a in (0, 1, 2, -1, 1j, 2 - 1j, 'a') for b in (1, 2, 1j, 0, None) if n in ('log', 'rect', 'isclose')])
# arithmetic of complex numbers
odd = lambda z: 'inf' in str(z) or 'nan' in str(z)
Z = [0, 1, -2, 2.5, -0.0, inf, -inf, nan, 10**400, 1j, -1j, 3 + 4j, -1 - 0.5j, complex(-0.0, -0.0), complex(0, inf), complex(inf, nan), complex(1e200, 1e200), 1e-200j]
for name, op in (('+', lambda a, b: a + b), ('-', lambda a, b: a - b), ('*', lambda a, b: a * b), ('/', lambda a, b: a / b), ('**', lambda a, b: a ** b), ('==', lambda a, b: a == b), ('!=', lambda a, b: a != b)):
    show('a ' + name + ' b', op, [(a, b) for a in Z for b in Z if (isinstance(a, complex) or isinstance(b, complex)) and not (name == '**' and (odd(a) or odd(b)) or '=' in name and a is b or name == '/' and 'nan' in str(b))])
show('repr', repr, [(z,) for z in Z])
show('abs', abs, [(z,) for z in Z])
show('hash', hash, [(z,) for z in Z if 'nan' not in str(z)])
show('-z', lambda z: repr(-z), [(z,) for z in Z])
show('format', lambda z: f'{z} {z:.2f} {z:g} {z:>20} {z:+.1e}', [(z,) for z in Z if isinstance(z, complex)])
show('complex', complex, [('1+2j',), ('-0-0j',), (' 1e3j ',), ('(3-4.5j)',), ('1 + 2j',), ('j',), ('-j',), ('infj',), ('nan+nanj',), ('',), ('1_0+1_0j',), ('1+2',), (1, 2), ('1', 2), (1, '2'), (None,), (-0.0, -0.0)])
