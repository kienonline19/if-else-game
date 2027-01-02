"""Unit 13. String functions."""
from ex_core import S
from ex_wrong import DIGITS31, FLOAT400, HUGE, NAN, NOTHING

L = 'L is the length of the string, at most 1,000. '
EACH = L + 'One step for each character. '
AROUND = [('layout', 'Extra blank lines', '\nab 12\n\n')]
LONGEST = 'Ab 9! ' * 166 + 'Zz_~'
assert len(LONGEST) == 1000
ONE = [('', 'Every kind of punctuation', '!"#$%&\'()*+,-./:;<=>?@[\\]^_`{|}~'), ('max', 'The longest string', LONGEST), ('one', 'A single space between two letters', 'x y')] + AROUND
TWO = [('', 'A space comes before every letter', 'a b\nab'), ('', 'Digits come before letters', '9\nA'), ('max', 'The longest strings, with a different end', 'a' * 999 + 'b\n' + 'a' * 999 + 'c'), ('one', 'Two single characters', '~\n!'),
       ('layout', 'A blank line between them', 'cat\n\ncats')]


def text(xid, topics, sols, edges=ONE, bad=(), **kw):
    S(xid, 'E', topics, sols, text=True, edges=edges, bad=bad, **{'real': False, **kw})


text('S01', 'string,count', [('Count with a loop', 'count = 0\nfor c in s:\n    count += 1\nprint(count)\n', 'O(L)', 'O(1)', EACH + 'It keeps only the counter.'),
                             ('Use len', 'print(len(s))\n', 'O(L)', 'O(1)', L + 'Reading it takes one step for each character. After that, len takes only one, because a Python string knows its own length.')])
text('S02', 'string', [('Copy one character at a time', 'copy = []\nfor c in s:\n    copy.append(c)\nprint("".join(copy))   # joining a list is faster than adding to a string again and again\n', 'O(L)', 'O(L)', EACH + 'The copy holds L characters.'),
                       ('Give it a second name', 'copy = s                     # a string can never change, so sharing it is safe\nprint(copy)\n', 'O(L)', 'O(1)', 'The second name takes one step, because nothing is copied. ' + L + 'Printing takes one step for each character.')])
SIGN = 'print((a > b) - (a < b))      # True counts as 1 and False as 0\n'
CMP = '''i = 0
while i < len(a) and i < len(b) and a[i] == b[i]:
    i += 1                   # skip what is the same
if i == len(a) or i == len(b):
    print((len(a) > len(b)) - (len(a) < len(b)))    # the shorter one comes first
else:
    print(1 if ord(a[i]) > ord(b[i]) else -1)       # the first difference decides
'''
LAB = 'L is the length of the shorter string. '
text('S03', 'string,cond', [('Look for the first difference', CMP, 'O(L)', 'O(1)', LAB + 'It compares at most L pairs of characters.'),
                            ('Compare the strings directly', SIGN, 'O(L)', 'O(1)', LAB + 'Python compares strings the same way, character by character, at most twice here.')], edges=TWO)
text('S04', 'string,cond', [('Make both lowercase, then compare', 'a, b = a.lower(), b.lower()\n' + CMP, 'O(L)', 'O(L)', 'L is the length of the longer string. Converting takes one step for each character, and so does comparing. The converted copies hold at most 2L characters.'),
                            ('Compare the converted strings directly', 'a, b = a.lower(), b.lower()\n' + SIGN, 'O(L)', 'O(L)', 'L is the length of the longer string. Python compares strings character by character, at most twice here.')],
     edges=[t for t in TWO if 'Two single' not in t[1]] + [('', 'The same word, written differently', 'pYtHoN 3\nPyThOn 3')])
LS = 'L is the length of both strings together, at most 2,000. One step for each character. The result holds L characters.'
text('S05', 'string', [('Copy one string after the other', 'result = []\nfor c in a:\n    result.append(c)\nfor c in b:\n    result.append(c)\nprint("".join(result))\n', 'O(L)', 'O(L)', LS), ('Use +', 'print(a + b)\n', 'O(L)', 'O(L)', LS)], edges=TWO)


def case(xid, low, high, sign, method):
    text(xid, 'string', [('Shift the character codes', f'''result = []
for c in s:
    if "{low}" <= c <= "{high}":
        c = chr(ord(c) {sign} 32)    # the codes of a letter's two forms are 32 apart: A is 65 and a is 97
    result.append(c)
print("".join(result))
''', 'O(L)', 'O(L)', EACH + 'The new string holds L characters.'), (f'Use {method}', f'print(s.{method}())\n', 'O(L)', 'O(L)', EACH + 'The new string holds L characters.')])


case('S06', 'A', 'Z', '+', 'lower')
case('S07', 'a', 'z', '-', 'upper')
text('S08', 'string', [('Copy up to k characters', '''part = []
i = p - 1                    # position p is index p - 1
while i < len(s) and len(part) < k:
    part.append(s[i])
    i += 1
print("".join(part) or "EMPTY")
''', 'O(L)', 'O(k)', L + 'Reading it takes one step for each character, and so does copying at most k of them.'), ('Use a slice', 'print(s[p - 1:p - 1 + k] or "EMPTY")   # a slice stops at the end by itself\n', 'O(L)', 'O(k)', L + 'Reading it takes one step for each character. The slice copies at most k of them.')],
     edges=[('zero', 'No characters were requested', 'abc\n1 0'), ('max', 'The longest string and the largest k', LONGEST + '\n1 1000'), ('max', 'Right behind the longest string', LONGEST + '\n1001 1000'), ('', 'Only a space', 'a b\n2 1'),
            ('layout', 'p and k on separate lines', 'abc\n2\n9'), ('layout', 'Extra blank lines', '\nabc\n\n2 9\n')], bad=[('Text where a number should be', 'abc\n1 two'), ('Almost a number', 'abc\n1.5 2')])
S('S09', 'M', 'string,search', [('Compare at every position', '''answer = -1
for i in range(len(a) - len(b) + 1):
    if a[i:i + len(b)] == b:
        answer = i + 1       # positions start at 1
        break
print(answer)
''', 'O(n · m)', 'O(m)', 'n and m are the lengths of the two strings. There are at most n − m + 1 positions, and comparing one takes at most m steps: up to 250,500 in all when both have equal shares of 1,000 characters. Usually the first character already differs. Each slice copies m characters.'),
    ('Knuth–Morris–Pratt', '''
# back[i] = how long the longest start of b is that also ends at b[i], other than b[:i + 1] itself
back = [0] * len(b)
k = 0
for i in range(1, len(b)):
    while k > 0 and b[i] != b[k]:
        k = back[k - 1]
    if b[i] == b[k]:
        k += 1
    back[i] = k
answer = -1
k = 0                        # how many characters of b match right now
for i in range(len(a)):
    while k > 0 and a[i] != b[k]:
        k = back[k - 1]      # keep the longest part that still matches
    if a[i] == b[k]:
        k += 1
    if k == len(b):
        answer = i - k + 2   # positions start at 1
        break
print(answer)
''', 'O(n + m)', 'O(m)', 'n and m are the lengths of the two strings. It never goes back in the first string: each step either moves on or shortens the match, so there are at most 2n + 2m steps. The table holds m numbers.'),
    ('Use find', 'place = a.find(b)            # -1 if it is not there; otherwise it counts from 0\nprint(place + 1 if place >= 0 else -1)\n', 'O(n · m)', 'O(1)', 'n and m are the lengths of the two strings. find does the same search in fast built-in code, and on usual texts it takes about n steps.')],
  text=True, real=False, bad=(), edges=[('max', 'A long match that fails at the last character', 'a' * 999 + 'b\n' + 'a' * 500 + 'b'), ('max', 'A long match that never works', 'a' * 1000 + '\n' + 'a' * 499 + 'b'), ('', 'Across a space', 'one two\ne t'), ('layout', 'Extra blank lines', '\nbanana\n\nana\n')])
text('S10', 'string,2p', [('Exchange from both ends', '''letters = list(s)            # a string cannot change, but a list can
i, j = 0, len(letters) - 1
while i < j:
    letters[i], letters[j] = letters[j], letters[i]
    i, j = i + 1, j - 1
print("".join(letters))
''', 'O(L)', 'O(L)', L + 'It makes L/2 exchanges. The list holds L characters.'), ('Use a slice', 'print(s[::-1])               # from the end to the start\n', 'O(L)', 'O(L)', L + 'The slice copies every character once.')])
BADINT = [('Text where a number should be', 'abc'), ('Almost a number', '12a3'), ('Two signs', '+-5'), ('A decimal where an integer should be', '3.5'), ('Two numbers', '12 34'), ('miss', 'A sign without digits', '-')]
INTS = [('out', 'One digit more than the limits allow', '1234567890123456789'), ('out', 'One digit too many after a minus sign', '-1234567890123456789'), ('miss', NOTHING, ''), ('over', DIGITS31, HUGE), ('odd', 'A plus sign and zeros in front', '+007')]
DECIMALS = [('out', 'Seven digits before the point', '1234567.5'), ('out', 'Seven digits after the point', '0.1234567'), ('out', 'An exponent', '1e3'), ('miss', NOTHING, ''), ('miss', 'No digit before the point', '.5'),
            ('miss', 'No digit after the point', '5.'), ('miss', 'A sign without digits', '-'), ('over', FLOAT400, '1e400'), ('over', NAN, 'nan'), ('over', DIGITS31, HUGE), ('odd', 'A plus sign and zeros on both sides', '+007.500')]
DG = 'd is the number of digits, at most 18. '
S('S11', 'E', 'string,digits,math', [('Build the number digit by digit', '''sign, digits = 1, s
if s[0] in "+-":
    sign, digits = -1 if s[0] == "-" else 1, s[1:]
if not digits:
    raise ValueError("there are no digits")
value = 0
for c in digits:
    if not "0" <= c <= "9":
        raise ValueError(f"not a digit: {c}")
    value = value * 10 + ord(c) - ord("0")     # the codes of the digits follow each other
print(sign * value)
''', 'O(d)', 'O(1)', DG + 'One multiplication and one addition for each digit.'), ('Use int', 'print(int(s))                # raises ValueError if s is not a whole number\n', 'O(d)', 'O(1)', DG + 'int goes through the digits in the same way.')],
  text=True, real=False, own=True, wrong=INTS, bad=BADINT, read='''s = text.strip()
if not 1 <= len(s.lstrip("+-")) <= 18:
    raise ValueError("a number has 1 to 18 digits here")
''', edges=[('max', 'The longest number, with a plus sign', '+987654321012345678'), ('neg', 'Negative', '-19'), ('zero', 'Zero', '0'), ('zero', 'Only zeros', '-000000000000000000'), ('layout', 'Extra spaces and blank lines', '\n  -19  \n\n')])
S('S12', 'M', 'string,digits,math', [('Take the text apart', '''sign, number = "", s
if s[0] in "+-":
    sign, number = s[0], s[1:]
whole, point, part = number.partition(".")
if not whole.isdigit() or point and not part.isdigit():
    raise ValueError(f"not a number: {s}")
whole = whole.lstrip("0") or "0"               # no zeros in front, but keep one digit
part = part.rstrip("0")                        # no zeros at the end
result = whole + "." + part if part else whole
print("-" + result if sign == "-" and result != "0" else result)
''', 'O(d)', 'O(d)', 'd is the number of digits, at most 12. It goes over them a fixed number of times. Nothing is rounded, because the digits stay text.'),
    ('Use float', '''if not set(s) <= set("0123456789.+-"):          # float would also take 1e3 and nan
    raise ValueError(f"not a number: {s}")
value = float(s) + 0         # raises ValueError if s is not a number; + 0 turns -0.0 into 0.0
print(f"{value:.6f}".rstrip("0").rstrip("."))  # 6 decimals, without the zeros at the end
''', 'O(d)', 'O(d)', 'd is the number of digits, at most 12. A float holds at least 15 digits, so 12 of them come out right.')],
  text=True, real=True, tol=1e-9, own=True, wrong=DECIMALS, read='''s = text.strip()
whole, _, part = s.lstrip("+-").partition(".")
if not (1 <= len(whole) <= 6 and len(part) <= 6) or s[-1] == ".":
    raise ValueError("this number has too few or too many digits")
''', bad=[('Text where a number should be', 'abc'), ('Almost a number', '1.2.3'), ('Two signs', '--1.5'), ('A comma instead of a point', '3,25')],
  edges=[('neg', 'Negative decimal', '-0.01'), ('zero', 'Zero', '0'), ('zero', 'Signed zero', '-0.000'), ('min', 'The largest negative size', '-999999.999999'), ('', 'Zeros on both sides', '+000100.500000'), ('layout', 'Extra spaces and blank lines', '\n  -19.50  \n\n')])
S('S13', 'E', 'string,digits,math', [('Take off the last digit again and again', '''sign = "-" if n < 0 else ""
n = abs(n)
digits = []
while True:
    digits.append(chr(ord("0") + n % 10))      # the last digit as a character
    n //= 10
    if n == 0:
        break                # after the first digit, so that 0 becomes "0"
print(sign + "".join(reversed(digits)))
''', 'O(d)', 'O(d)', 'd is the number of digits, at most 10. One division for each digit. The list holds d characters.'), ('Use str', 'print(str(n))\n', 'O(d)', 'O(d)', 'd is the number of digits, at most 10. str makes one character for each.')])
