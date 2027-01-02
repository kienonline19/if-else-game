# Fields in f-strings, str.format and format_map: fields inside fields, every kind of field with every kind of value, and typical mistakes.
def nested(f, *a, **k):
    try: print(repr(f), a, k, '->', repr(f.format(*a, **k)))
    except Exception as e: print(repr(f), a, k, '->', type(e).__name__, e)
nested('{:{}}', 5, 7); nested('{:>{}}', 'ab', 7); nested('{:{}{}}', 'ab', '>', 7); nested('{:>{}} {:<{}}|', 'ab', 7, 'cd', 5); nested('{:{}.{}f}', 3.14159, 8, 2); nested('{:{}.{}f} {:{}}', 3.14159, 8, 2, 'x', 4)
nested('{0:{1}}', 5, 7); nested('{0:{1}} {2}', 5, 7, 9); nested('{1:{0}}', 5, 7); nested('{0:{}}', 5, 7); nested('{:{0}}', 5, 7); nested('{:{w}}', 5, w=7); nested('{:{w}.{p}f}|{}', 3.14159, 2, w=9, p=3); nested('{a:{}}', 7, a=5); nested('{:{}} {}', 1, 2, 3)
nested('{:{:{}}}', 1, 2, 3); nested('{:{:{:{}}}}', 1, 2, 3, 4); nested('{0:{1}{2}{3}}', 5, '*', '^', 9); nested('{[0]:{[1]}}', [5, 6], [7, 8]); nested('{.real:{.imag}}', 5, 7); nested('{!r:{}}', 'ab', 9); nested('{:{}}', 5); nested('{}{:{}}{}', 1, 2, 3, 4)
nested('{'); nested('a{'); nested('{a'); nested('{0'); nested('{0!'); nested('{0!}', 1); nested('{0!r', 1); nested('{0!rx}', 1); nested('{0!r:', 1); nested('{0:', 1); nested('{0[', [1]); nested('{0[0', [1]); nested('{0[0}', [1]); nested('{0[]}', [1]); nested('{0.}', 1); nested('{0..a}', 1); nested('{0[0]a}', [1]); nested('{0[0].}', [1]); nested('{0:{', 1); nested('{0:{}', 1); nested('{0:{a', 1)
nested('}'); nested('a}'); nested('{}}', 1); nested('{{}', 1); nested('{{}}', 1); nested('{{{}}}', 1); nested('{{{{}}}}'); nested('{0!é}', 1); nested('{0!!r}', 1); nested('{0! r}', 1); nested('{0! }', 1); nested('{!}', 1); nested('{!r}', 'a'); nested('{:!r}', 'a'); nested('{0:!r}', 5); nested('{ }', 1); nested('{a.b[c].d}', a=5); nested('{"a"}', 5); nested('{0[a-b]}', {'a-b': 3}); nested('{0[1]}', {1: 'x', '1': 'y'}); nested('{0[01]}', [1, 2, 3]); nested('{0[1.0]}', {'1.0': 'z'})
for f, m in [('{}', {}), ('{0}', {'0': 5}), ('{a} {}', {'a': 1}), ('{a:{b}}', {'a': 1, 'b': 5}), ('{a[b]}', {'a': {'b': 3}}), ('{a}', 5), ('{a}', None), ('{a}', [1]), ('{a}', 'x'), ('x', None), ('{a.real}', {'a': 7}), ('{:}', {}), ('{a:{}}', {'a': 7})]:
    try: print(f, m, '->', repr(f.format_map(m)))
    except Exception as e: print(f, m, '->', type(e).__name__, e)
def t(code):
    try: print(code, '->', repr(eval(code)))
    except Exception as e: print(code, '->', type(e).__name__, e)
x, y, s, l, d, n = 5, 2.5, 'ab', [3, 1, 2], {'a': 1, 'b c': 2}, None
class P:
    a = 7
    def __format__(self, spec): return f'<{spec}>'
    def __str__(self): return 'P!'
    def __repr__(self): return 'P()'
class Q:
    def __repr__(self): return 'Q()'
p, q = P(), Q()
for spec in ['', ':d', ':.2f', ':5', ':<5', ':>5', ':^5', ':05', ':+', ':,', ':_', ':b', ':x', ':o', ':e', ':%', ':.0%', ':c', ':s', ':q', ':5q', ':2.', ':.', ':..1f', ':.f', ':5.1', ':-5', ':--5', ': 5', ':5 ', ':*', ':**', ':*>5', ':#', ':#x', ':n', ':,d', ':,x', ':d,', ':2d2', ':f2', ':.2F', ':10.3e', ':é', ':5é',
             '!r', '!s', '!a', '!r:5', '!s:>5', '!r:d', '=', '=:5', '=!r', ' = ', '=:.1f', ':{x}', ':{x}.{x}', ':>{x}', ':{y}', ':{n}', ':{s}', ':}}']:
    for v in 'x', 'y', 's', 'l', 'd', 'n', 'p', 'q', 'True', '-x', 'x/3', '10**20', '(1, 2)', '1j': t(f"f'{{{v}{spec}}}'")
for f in ['{}', '{} {}', '{0} {0}', '{1}', '{0} {}', '{} {0}', '{a}', '{0.a}', '{0[0]}', '{0[a]}', '{0[b c]}', '{0[-1]}', '{0.b}', '{0[9]}', '{0[x]}', '{', '}', '{}}', '{{}}', '{{{}}}', '{0', '{0!}', '{0!x}', '{0!r}', '{0!r:>5}', '{0:{1}}', '{:{}}', '{:{}.{}}', '{0:{a}}', '{a:{b}}', '{!r}', '{:}', '{0:}', '{ 0}', '{0 }', '{-1}', '{1.5}', '{0..a}', '{0.}', '{0[}', '{0[]}', '{0[0}', '{0]}', '{:d}', '{:s}', '{:.1f}', '{0:>{1}}', '{x}', '{0[0][0]}', '{0.a.b}', '{00}', '{0a}', '{a b}', '{:%}', '{:q}', '%d {}']:
    for args in ['', '5', '5, 7', "'ab'", '[1, 2]', "{'a': 1, 'b c': 2}", 'P()', '2.5, 9, 3', 'None', 'a=1', 'a=1, b=5', '5, a=1', '*[1, 2]']: t(f"{f!r}.format({args})")
for f in ['{a}', '{b}', '{}', '{0}', '{a.b}', '{a[0]}', '{a:>5}', '{a!r}', 'x', '{']:
    for args in ["{'a': 1}", "{'a': 'xy', 'b': 2}", '{}', '5', 'None', '[1]', "'ab'"]: t(f"{f!r}.format_map({args})")
# wrong things in place of the text with the format
import datetime, decimal, enum, fractions
class Mark(str): pass
E = enum.Enum('E', 'a')
for v in ('a b', 5, 2.5, 1j, True, None, [1], Q(), datetime.date(2020, 1, 2), fractions.Fraction(1, 2), decimal.Decimal(1), E.a, range(3), Mark('m'), b'a', {1}, {}):
    for s in (None, 5, b'', [1], Mark('>12'), Mark('')):
        for f in (lambda: v.__format__(s), lambda: format(v, s)):
            try: print(type(v).__name__, s, repr(f()))
            except Exception as e: print(type(v).__name__, s, type(e).__name__, e)
