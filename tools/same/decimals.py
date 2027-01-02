# Decimal and Fraction written with every kind of format spec: exact digits, signs, separators, padding.
from decimal import Decimal as D, getcontext, ROUND_HALF_UP, ROUND_DOWN, localcontext
from fractions import Fraction as F
def t(f, *a):
    try: return repr(f(*a))
    except Exception as e: return f'{type(e).__name__} {e}'
specs = ['', 'f', '.2f', ',.2f', '+.2f', '012,.2f', '_', '#', 'z', 'z.1f', '>12', '^+12', 'e', '.3e', '.0e', 'g', '.3g', '.0g', '#.0f', '#g', '#.5g', '%', '.1%', 'n', 'd', 's', 'x', '.0f', '010', '08', '0', '=+12', '*=12', ',', 'F', 'E', 'G',
         '.3', '.10', '0>8', '0=8', '0=12,', '<010', '<010.2f', ' ', '-', '_.2f', '.5_f', '.7,f', '_.5_f', '5', '.', ',,', '.-1f', '010,', '+012.3e', '🙂^14.2f', 'z.0%', '.30f', '>+12,', '5s', '.2n', 'zg', 'ze', '.1_e', '1000000000000000000000f']
decimals = ['1234.5', '-0.005', '12', '0', '1E+5', '-0.00', '1.50', 'NaN', '-Infinity', '123456789012345678901234567890.125', '0E+3', '1E-10', '2.675', '-9.995', '99999.5', '0.1', '1000000', '-1234567.891', '5E-7', '0.00001', '12300', '-999.96']
fractions = ['1/2', '-7/3', '5', '0', '100000000000000000000/3', '-1/1000', '1/100000', '999999/1000', '-12345/7', '2/3', '1/8', '-5/1000000', '1234567', '9995/1000']
for s in specs:
    print(repr(s), *(t(format, D(x), s) for x in decimals))
    print(repr(s), *(t(format, F(x), s) for x in fractions))
price, count = D('19.99'), 3
print(f'{price * count:>10.2f}|{price * count:<10}|{price / 7:.4f}|{price:,}|{-price:+}|{price:08.1f}|{"total":>8}{price * 1000:>12,.2f}')
for rounding in ROUND_HALF_UP, ROUND_DOWN:
    with localcontext() as c:
        c.rounding = rounding
        print(rounding, [f'{D(x):.2f} {D(x):.1e} {D(x):.2g} {D(x):.0%}' for x in ('2.675', '-2.675', '0.125', '9.999', '1E+3')])
print(f'{F(1, 3):.5f} {F(2, 3):%} {F(22, 7):>12} {F(-22, 7):^12.3f} {F(10, 2)} {F(1, 3) + F(1, 6):>5} {F(3, 4):_>10}')
for v in D(1), F(1, 2):
    for s in None, 5, b'f', ['f']: print(t(v.__format__, s), t(format, v, s))
