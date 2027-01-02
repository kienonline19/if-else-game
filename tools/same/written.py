# How numbers and texts are written: format specs, %, round, str and repr, and reading them back.
import random
def t(f, *a):
    try: return f(*a)
    except Exception as e: return f'{type(e).__name__} {e}'
random.seed(20)
floats = [0.0, -0.0, 0.5, 1.5, 2.5, -0.5, 1e16, 1e-5, 123456789.125, 0.1 + 0.2, 1e22, 1e23, 5e-324, 1.7976931348623157e308, float('inf'), float('nan'), 2.675, 1.005, 1e15, 9999999999999998.0, 0.0001, 0.00001234, 99.995, 1234.5678]
floats += [random.uniform(-10, 10) * 10 ** random.randint(-12, 18) for _ in range(60)] + [random.randint(-10**6, 10**6) / 8 for _ in range(30)] + [random.randint(-10**4, 10**4) / 100 for _ in range(30)]
ints = [0, 1, -1, 7, -42, 255, 1000, -99999, 123456789, 10**9, -10**25, 2**64, True, False]
print('# floats')
specs = ['.2f', '.0f', '.1f', '.10f', '8.3f', '+.1e', 'g', '.3g', '.17g', '#.3g', '%', '.1%', ',.2f', '_', '010.2f', '>12', '^+15.3', '.5', 'e', 'E', 'G', '*<9.1f', '=+10.1f', ' .2f', '-.3f', 'n', '#.0f', 'F', 'z.1f', '.3_f', ',']
for x in floats: print(repr(x), str(x), '|'.join(t(format, x, s) for s in specs))
print('# ints')
for x in ints: print(x, '|'.join(t(format, x, s) for s in ['d', '5d', '05', '+', ' ', ',', '_', 'b', '#b', 'o', '#o', 'x', 'X', '#x', '#010b', '_b', 'c', 'e', '.2f', '%', 'g', '<6', '>6', '^6', '=6', '*^9', '+,d', 'n', '.2', 's', 'z', '#,', ',x', '06,']))
print('# texts')
for x in ['', 'ab', 'hello', 'xin chào', '😀']: print(x, '|'.join(t(format, x, s) for s in ['', '5', '<5', '>5', '^5', '*^9', '.2', '8.3', 's', '05', '=5', '+', ',', 'd', '^', '>>4', '{^6', '5s', '.0', 'x']))
print('# wrong specs')
for s in ['.', '5.', '.-1f', 'q', '5q', '5 d', '..2f', '999999999999999999999d', '.99999999999999999999f', '<<<5', '+-5', ',_', '_,', '0', '00', '-5', '5-', 'dd', '.2d', '%%', '1.5.2f', ',,']:
    print(ascii(s), t(format, 5, s), '|', t(format, 2.5, s), '|', t(format, 'ab', s), '|', t(format, None, s), '|', t(format, [1], s), '|', t(format, True, s))
print('# percent')
for f in ['%d', '%5d', '%-5d|', '%05d', '%+d', '% d', '%i', '%u', '%o', '%#o', '%x', '%#X', '%e', '%.2f', '%8.3f', '%-8.1f|', '%08.2f', '%g', '%#g', '%s', '%r', '%a', '%5s', '%-5s|', '%.2s', '%c', '%%', '%', '%q', '%(a)s', '%*d', '%.*f', '%5%', '%ld', '%.0f', '%.0e', '%+.3g']:
    for v in 5, -3.7, 'ab', True, None, 10**20, (1, 2), [3], 65, 2.5: print(f, v, '->', t(lambda: f % v))
for f, v in [('%s %s', ('a', 'b')), ('%s %s', ('a',)), ('%s', ('a', 'b')), ('%(x)d %(y)s', {'x': 1, 'y': 'b'}), ('%(z)d', {'x': 1}), ('%*d', (5, 3)), ('%-*d|', (5, 3)), ('%.*f', (2, 3.14159)), ('a', ()), ('a', 5), ('a', {}), ('%s', ((1, 2),)), ('%d%%', 50), ('%c', 'xy'), ('%c', -1), ('%.3d', 5), ('%x', 3.5), ('%s', '%s')]: print(f, v, '->', t(lambda: f % v))
print('# round')
for x in floats: print(repr(x), [t(round, x)] + [t(round, x, n) for n in (0, 1, 2, 5, -1, -2, 15, 16, 20, -20, 400, -400)])
for x in ints: print(x, [t(round, x)] + [t(round, x, n) for n in (0, 1, -1, -2, -5, -18, -19, -30)])
print('# read back')
for s in ['1e5', ' 12 ', '1_000', '1__0', '_1', '1_', '0x10', '0b1', '010', '-0', '+5', '- 5', '1.', '.5', '.', 'inf', '-Infinity', 'nan', 'NaN', '1e', '1e+', '1e400', '-1e400', '1e-400', '٣', '٣.٥', '', ' ', '1 2', '5\n', '\t7', '1,5', '१२', 'True', '1_0.5_0', '1e1_0', '0_7', '00', '00_1', 'a', '１２', '1\x00', '--1', '1.5.2', '0.1e1', 'infinit', '+nan', '1E3', '１.５']:
    print(ascii(s), t(int, s), '|', t(float, s), '|', t(int, s, 0), '|', t(int, s, 16), '|', t(int, s, 2), '|', t(complex, s))
for x in floats[:60]: print(float(repr(x)) == x or x != x, x.hex(), t(x.as_integer_ratio) if abs(x) < 1e30 and abs(x) > 1e-30 else '')
