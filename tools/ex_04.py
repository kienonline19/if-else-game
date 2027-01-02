"""Unit 04. Functions."""
import re
import ex_03
from ex_core import READ, REG, S, join_imports, split_imports
from ex_read import guard

S('115', 'E', 'string,math', ('Join the words of the name', '''
def mean(x, y):
    return (x + y) / 2


print(name)
print(mean(math, literature))
''', 'O(L)', 'O(L)', 'L is the length of the input. The marks are the last two words, so everything before them is the name, however many words it has.'),
  edges=[('zero', 'Both marks are 0', 'Zoe\n0 0'), ('max', 'A name with many words', 'Nguyen Thi Minh Anh Thu\n10 9.99')])
S('116', 'E', 'series,math', ('A function that returns the sum', '''
def sum_to(n):
    total = 0
    for k in range(1, n + 1):
        total += k
    return total


print(sum_to(n))
''', 'O(n)', 'O(1)', 'The loop runs n times, with one addition each time.'))
S('117', 'E', 'series,math', ('A function that returns the sum', '''
def sum_of_powers(x, n):
    total = 0
    power = 1
    for _ in range(n):
        power *= x           # x, x^2, x^3, ...
        total += power
    return total


print(sum_of_powers(x, n))
''', 'O(n)', 'O(1)', 'One multiplication and one addition for each of the n terms.'))


def all_versions():
    """Exercises 082-113, each as a function, put together from their solutions."""
    from ex_gen import parse
    out, imps = [], []
    for e in parse()[1]:
        if not re.match(r'^\d+$', e['id']) or not 82 <= int(e['id']) <= 113:
            continue
        im, code = split_imports(REG[e['id']]['sols'][-1]['c'])
        im2, read = split_imports(guard(REG[e['id']]['read'] or READ[e['input']], e['constraints']))
        imps += im + im2
        code = re.sub(r'\n\n\n+', '\n\n', read.strip('\n') + '\n' + code.strip('\n'))
        body = '\n'.join('    ' + ln if ln else '' for ln in code.split('\n'))
        out.append(f"def ex{int(e['id'])}(data):         # {e['title']}\n{body}\n")
    names = '\n'.join(f'    {k}: ex{k},' for k in range(82, 114))
    return '\n'.join(join_imports(imps)) + '\n\n' + '\n\n'.join(out) + '\n\nVERSIONS = {\n' + names + '\n}\nVERSIONS[number](rest)\n'


S('118', 'H', 'sim,cond', ('One function for each exercise', all_versions(), 'O(chosen exercise)', 'O(chosen exercise)',
  'Finding the function in the dictionary takes one step, whichever number is asked for. Then it costs what that exercise costs: at most 10,201 steps, for exercise 110 with t = 200, or about 31,623, for the primality test of exercise 93.'),
  edges=[('max', 'The largest prime allowed', '93\n999999937'), ('neg', 'A negative number', '105\n-99'), ('zero', 'Two zeros', '83\n0 0'), ('zero', 'Zero', '113\n0'), ('', 'A drawing', '112\n3 4 H'), ('min', 'The first exercise', '82\n-3 -2 -1')]
  + [('', f'Exercise {k}', f'{k}\n{v}') for k, v in (
      (86, '5'), (88, 'D G'), (89, '10'), (90, '10'), (91, '20'), (92, '12 18'), (94, '20'), (97, '5 3 4'), (103, '1 3 2024'), (104, '31 12 2024'), (109, '2 3'), (111, '4 C H'))]
  + [('neg', f'Exercise {k} with negative numbers', f'{k}\n{v}') for k, v in (
      (83, '-7.5 -3'), (84, '-7 -3'), (93, '-7'), (95, '-7.5 -3 -12.25'), (96, '-7.5'), (98, '-7 -3 -12 -1 -5 -2'), (99, '-7.5 -3 -12.25'), (100, '-1 -2 3'), (106, '-305'), (107, '-7.5 3'), (108, '-2 -3'), (113, '-7.5'))]
  + [('neg', 'One root, below zero', '100\n1 6 9'), ('zero', 'a = 0, b < 0, c < 0', '100\n0 -5 -9')]
  + [('zero', f'Exercise {k} with zeros', f'{k}\n{v}') for k, v in (
      (82, '-7.5 0 -3'), (83, '0 5'), (84, '5 0'), (87, '0'), (93, '0'), (96, '0'), (97, '0 4 5'), (98, '0 0 0 0 0 0'), (100, '0 0 0'), (107, '0 2'), (108, '0 0'), (110, '0'))],
  real=True, own=True, bad=[('Text where a number should be', '85\nabc'), ('Almost a number', '93\n12x')])
S('119', 'M', 'nt', [('Test each number', '''
def is_prime(k):
    d = 2
    while d * d <= k:
        if k % d == 0:
            return False
        d += 1
    return True


primes = [k for k in range(2, n) if is_prime(k)]
print(*primes if primes else ["EMPTY"])
''', 'O(n√n)', 'O(p)', 'At most √n tries for each of the n numbers. The list holds the p primes it finds: 9,592 for n = 10⁵.'),
('Sieve of Eratosthenes', '''
is_prime = [True] * n
primes = []
for k in range(2, n):
    if is_prime[k]:
        primes.append(k)
        for multiple in range(k * k, n, k):
            is_prime[multiple] = False   # smaller multiples were crossed out already
print(*primes if primes else ["EMPTY"])
''', 'O(n log log n)', 'O(n)', 'Each prime k crosses out n/k numbers, about n log log n in all: 193,076 for n = 10⁵. The list marks every number below n.')])
S('120', 'E', 'math', ('Square 0, 1, 2, …', '''
squares = []
k = 0
while k * k < n:
    squares.append(k * k)
    k += 1
print(*squares)              # never empty: 0 is below every n allowed
''', 'O(√n)', 'O(√n)', 'It stops at the first square that is not below n: at most 317 steps for n = 10⁵.'))
