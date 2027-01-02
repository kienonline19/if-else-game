"""Unit 10. Recursion, trees and search."""
from ex_core import S, like

CALLS = ' The calls that wait for an answer take up space on the call stack: up to {} at the same time.'
N = CALLS.format('n')


def rec(xid, body, why, title='Leave one step to the function itself', diff='E', topics='rec,series', time='O(n)', space='O(n)', **kw):
    S(xid, diff, topics, (title, body, time, space, why), **kw)


def total(xid, start, base, term, **kw):
    """A sum of terms: the last term plus the sum of the ones before."""
    rec(xid, f'''
def total(k):                # the sum of the terms up to number k
    if k == {start}:
        return {base}
    return total(k - 1) + {term}


print(total(n))
''', 'One call for each term, with one addition.' + N, **kw)


total('702', 0, '0             # nothing left to add', 'k')
rec('703', '''
def factorial(n):
    if n == 0:
        return 1             # 0! is 1
    return n * factorial(n - 1)


print(factorial(n))
''', 'One call and one multiplication for each number from n down to 0. For n = 400 the result has 869 digits.' + N, topics='rec,math')
LIST = 'One call for each of the n entries.' + N


def walk(xid, name, base, step, topics, note='', why=LIST, show='{}', **kw):
    """Go through the list: what the entries from position i on give."""
    rec(xid, f'''
def {name}(i):{' ' * max(1, 21 - len(name))}# {note or 'look at the entries from index i on'}
    if i == n:
        return {base}
{step}

print({show.format(name + '(0)')})
''', why, title='First entry, then the rest', topics=topics, **kw)


walk('704', 'total', '0', '    return total(i + 1) + (a[i] if a[i] % 2 == 0 else 0)\n', 'rec,array,series')
walk('705', 'count', '0', '    return count(i + 1) + (1 if a[i] > 0 else 0)\n', 'rec,array,count')
S('706', 'M', 'rec,bs,math', [('Halve the interval again and again', '''
def root(low, high):         # the cube root is between low and high
    middle = (low + high) / 2
    if high - low < 1e-9:
        return middle
    if middle ** 3 < abs(x):
        return root(middle, high)
    return root(low, middle)


size = root(0, max(1, abs(x)))
print(-size if x < 0 else size)    # the cube root has the sign of x
''', 'O(log V)', 'O(log V)', 'V is the size of x. Each call halves the interval, so an interval of length 10⁶ is shorter than 10⁻⁹ after 50 calls.' + CALLS.format('50')),
    ("Newton's method", '''
def root(y):                 # improve the guess y until it stops changing
    better = (2 * y + abs(x) / (y * y)) / 3
    if abs(better - y) < 1e-10 * y:
        return better
    return root(better)


if x == 0:
    print(0)
else:
    size = root(max(1, abs(x)))
    print(-size if x < 0 else size)    # the cube root has the sign of x
''', 'O(log V)', 'O(log V)', 'V is the size of x. Far from the root, each step takes away a third of the guess; close to it, the number of right digits doubles every time. For x = 10⁶ it needs 28 calls.')])
S('707', 'E', 'rec,dp,math', [('Carry two neighbours along', '''
def fib(k):                  # returns two neighbours: F(k) and F(k + 1)
    if k == 0:
        return 0, 1
    a, b = fib(k - 1)
    return b, a + b


print(fib(n)[0])
''', 'O(n)', 'O(n)', 'One call for each number up to n. Calling fib(k − 1) and fib(k − 2) separately would repeat the same work again and again: over 10⁶² calls for n = 300.' + N),
    ('Remember what was already worked out', '''
known = {0: 0, 1: 1}


def fib(k):
    if k not in known:
        known[k] = fib(k - 1) + fib(k - 2)
    return known[k]


print(fib(n))
''', 'O(n)', 'O(n)', 'Each number is worked out once and then looked up in the dictionary, which holds n + 1 numbers.' + N),
    ('Double the index', '''
def fib(k):                  # returns F(k) and F(k + 1)
    if k == 0:
        return 0, 1
    a, b = fib(k // 2)       # F(h) and F(h + 1) for half the index
    c = a * (2 * b - a)      # F(2h)
    d = a * a + b * b        # F(2h + 1)
    return (c, d) if k % 2 == 0 else (d, c + d)


print(fib(n)[0])
''', 'O(log n)', 'O(log n)', 'Each call halves the index, so 9 calls after the first are enough for n = 300.')])
S('708', 'E', 'll,array', ('Link every node in both directions', '''
class Node:
    def __init__(self, value):
        self.value = value
        self.prev = None
        self.next = None


head = tail = None
for v in a:
    node = Node(v)
    if tail is None:
        head = node          # the first node
    else:
        tail.next = node     # link the old last node and the new one
        node.prev = tail
    tail = node

forward = []
node = head
while node is not None:
    forward.append(node.value)
    node = node.next
backward = []
node = tail
while node is not None:
    backward.append(node.value)
    node = node.prev
print(*(forward or ["EMPTY"]))
print(*(backward or ["EMPTY"]))
''', 'O(n)', 'O(n)', 'Adding a node at the end takes a fixed number of steps, and each walk visits every node once. The list holds n nodes.'))
NODE = '''class Node:
    def __init__(self, value):
        self.value = value
        self.left = None
        self.right = None


'''
CHAIN = ' '.join(str(v) for v in range(400, 0, -1)) + ' .' * 401
S('709', 'M', 'rec,tree', ('Build it and walk through it with recursion', NODE + '''def build():                 # read one subtree: its root, then its left and right parts
    word = next(words)
    if word == ".":
        return None
    node = Node(int(word))
    node.left = build()
    node.right = build()
    return node


def inorder(node):           # the left part, the root, the right part
    if node is not None:
        inorder(node.left)
        values.append(node.value)
        inorder(node.right)


values = []
inorder(build())
print(*(values or ["EMPTY"]))
''', 'O(n)', 'O(n)', 'n is the number of nodes. Both functions visit each node once and each of the n + 1 dots once.' + CALLS.format('n + 1') + ' That happens when the tree is one long chain.'), edges=[
    ('neg', 'Only negative values', '-5 -8 . . -2 . .'), ('neg', 'Negative values, zero and positive values', '0 -5 . . 5 . .'), ('zero', 'Only zeros', '0 0 . . 0 . .'), ('max', 'A chain of 400 nodes to the left', CHAIN), ('max', 'Largest and smallest values', '0 -1000000 . . 1000000 . .'), ('one', 'A single node with value 0', '0 . .')])
POWFACT = '''
def total(k):                # returns the sum up to term k, and that term
    if k == {}:
        return {}, {}
    s, term = total(k - 1)
    term {}
    return s + term, term


print(total(n)[0])
'''
PF = 'One call for each term. Every term comes from the one before with a fixed number of operations, so no power or factorial starts from the beginning.' + N
TT = dict(title='Return the sum and the last term')
rec('710', POWFACT.format('0', '0', '1', '*= x / k             # one more factor x above, one more factor k below'), PF, **TT)
S('711', 'M', 'rec,tree,frac', ('Compare by cross-multiplying', '''
class Node:
    def __init__(self, p, q):
        self.p = p
        self.q = q
        self.left = None
        self.right = None


def insert(node, p, q):      # put p/q into this subtree and return the subtree
    if node is None:
        return Node(p, q)
    order = p * node.q - node.p * q    # both denominators are positive, so this is negative for a smaller fraction
    if order < 0:
        node.left = insert(node.left, p, q)
    elif order > 0:
        node.right = insert(node.right, p, q)
    return node              # nothing happens for an equal value


def leaves(node):
    if node is None:
        return 0
    if node.left is None and node.right is None:
        return 1
    return leaves(node.left) + leaves(node.right)


root = None
for p, q in pairs:
    if q < 0:                # make the denominator positive
        p, q = -p, -q
    root = insert(root, p, q)
print(leaves(root))
''', 'O(n · h)', 'O(n)', 'h is the height of the tree. Each fraction goes down at most h levels: about 20 for 400 fractions in random order, but up to n if they come in sorted order. That makes at most 79,800 comparisons for n = 400. The tree holds at most n nodes.'), edges=[
    ('neg', 'The same negative value written in two ways', '3\n-1 2\n1 -2\n-3 4'), ('neg', 'Negative, zero and positive fractions', '3\n0 1\n-1 2\n1 2'), ('neg', 'A negative value comes again after a larger one', '3\n-1 2\n1 3\n1 -2'), ('zero', 'Zero written in three ways', '3\n0 1\n0 -5\n0 7'), ('max', 'Largest and smallest values', '4\n1000000 1\n-1000000 1\n1 1000000\n-1 1000000'),
    ('max', '400 fractions in sorted order', '400\n' + '\n'.join(f'{i} 7' for i in range(1, 401))), ('', 'Fractions very close together', '3\n333333 1000000\n1 3\n333334 1000000')])
rec('712', '''
def pair(k):                 # returns X(k) and Y(k)
    if k == 0:
        return 1, 0
    x, y = pair(k - 1)
    return x + y, 3 * x + 2 * y


print(*pair(n))
''', 'One call for each index. Working out X and Y in separate functions would double the calls at every level.' + N, title='Work out both numbers together')
S('713', 'M', 'rec,dp,series', [('Remember what was already worked out', '''
known = {0: 1}


def x(k):
    if k not in known:
        known[k] = sum((k - i) ** 2 * x(i) for i in range(k))
    return known[k]


print(x(n))
''', 'O(n²)', 'O(n)', 'X(k) adds k terms, so all of them together take n(n + 1)/2 multiplications: 20,100 for n = 200. Without the dictionary, x would call itself about 2ⁿ times. The dictionary holds n + 1 numbers.'),
    ('Update three running sums', '''
def x(k):                    # returns X(k) and three sums over all i < k: of X(i), (k - i) X(i) and (k - i)² X(i)
    if k == 0:
        return 1, 0, 0, 0
    last, s0, s1, s2 = x(k - 1)
    s0 += last               # now (k - i) is one larger for every i, and i = k - 1 joins in
    s2 += 2 * s1 + s0
    s1 += s0
    return s2, s0, s1, s2


print(x(n)[0])
''', 'O(n)', 'O(n)', 'When k grows by one, (k − i)² grows by 2(k − 1 − i) + 1, so three sums are enough to follow it. One call for each index.' + N)])
S('714', 'M', 'rec', ('Move the smaller disks out of the way', '''
def move(k, start, end, spare):      # move the k smallest disks from start to end
    if k > 0:
        move(k - 1, start, spare, end)
        print(start, end)            # disk k can move now
        move(k - 1, spare, end, start)


move(n, 1, 3, 2)
''', 'O(2ⁿ)', 'O(n)', 'Moving n disks takes 2ⁿ − 1 moves, and there is no shorter way: 32,767 moves for n = 15.' + N))
S('715', 'M', 'rec,back,comb', [('Choose one value after the other', '''
values.sort()                # smallest first gives lexicographic order
chosen = []


def permute():
    if len(chosen) == n:
        print(*chosen)
        return
    for v in values:
        if v not in chosen:
            chosen.append(v)
            permute()
            chosen.pop()     # take it back and try the next one


permute()
''', 'O(n² · n!)', 'O(n)', 'There are n! permutations, 40,320 for n = 8. Each one is reached through n choices, and each choice looks at n values.' + N),
    ('Let itertools do it', '''
from itertools import permutations

for p in permutations(sorted(values)):    # sorted values come out in lexicographic order
    print(*p)
''', 'O(n · n!)', 'O(n)', 'It makes n! tuples of length n, one at a time.')],
    edges=[('neg', 'Only negative values', '3\n-7 -100 -3'), ('neg', 'Negative values, zero and positive values', '4\n5 -5 0 -1'), ('zero', 'A single zero', '1\n0'), ('max', 'Largest and smallest values', '2\n100 -100'), ('one', 'A single value', '1\n-100')])
S('716', 'M', 'back,rec,search', ('Go row by row and step back when stuck', '''
queens = []                  # the column of the queen in each row so far


def safe(row, col):          # no queen above in the same column or on a diagonal
    return all(col != k and abs(col - k) != row - i for i, k in enumerate(queens, 1))


def place(row):              # fill this row and all the rows below
    if row > 8:
        return True
    for col in [c] if row == r else range(1, 9):     # one row is given
        if safe(row, col):
            queens.append(col)
            if place(row + 1):
                return True
            queens.pop()     # a dead end: take the queen back
    return False


print(*queens if place(1) else ["NONE"])
''', 'O(8!)', 'O(8)', 'Each row uses a new column, so there are at most 8! = 40,320 ways to fill the board. Stepping back early leaves far fewer: at most 936 queens are placed, whatever row and column are given. Trying the columns from left to right finds the smallest list first.'), edges=[
    ('', 'The last row', '4 8'), ('', 'The other corners', '1 1'), ('', 'A row in the middle', '6 3')])
S('717', 'H', 'back,rec,greedy', ("Warnsdorff's rule with backtracking", '''
moves = [(1, 2), (2, 1), (2, -1), (1, -2), (-1, -2), (-2, -1), (-2, 1), (-1, 2)]
board = [[0] * 8 for _ in range(8)]


def free(i, j):              # the empty cells one move away
    return [(i + x, j + y) for x, y in moves if 0 <= i + x < 8 and 0 <= j + y < 8 and board[i + x][j + y] == 0]


def visit(i, j, step):       # write the number here, then try to finish the tour
    board[i][j] = step
    if step == 64:
        return True
    # Warnsdorff's rule: first try the cell that has the fewest ways to go on.
    for x, y in sorted(free(i, j), key=lambda cell: len(free(*cell))):
        if visit(x, y, step + 1):
            return True
    board[i][j] = 0          # a dead end: take the number back
    return False


visit(r - 1, c - 1, 1)
for row in board:
    print(*row)
''', 'O(8⁶⁴) at worst', 'O(64)', 'Without a rule, the search could try up to 8 moves at each of 64 steps. The rule visits the hard cells first, and that is enough: from every starting cell it finishes after 110 visits or fewer, and mostly after 64.'), check='tour')
rec('718', '''
def show(i):
    if i < n:
        print(a[i], end=" ")
        show(i + 1)          # the rest comes after


show(0)
''', LIST, title='Print, then call', topics='rec,array')
rec('719', '''
def show(i):
    if i < n:
        show(i + 1)          # the rest comes first
        print(a[i], end=" ")


show(0)
''', LIST, title='Call, then print', topics='rec,array')
like('720', '705')
rec('721', '''
def distinct(i, seen):       # how many new values come from index i on
    if i == n:
        return 0
    if a[i] in seen:
        return distinct(i + 1, seen)
    seen.add(a[i])
    return 1 + distinct(i + 1, seen)


print(distinct(0, set()))
''', LIST + ' A look-up in a set takes one step on average.', title='Carry a set of the values seen', topics='rec,array,hash,count')
walk('722', 'total', '0', '    return a[i] + total(i + 1)\n', 'rec,array,series')
walk('723', 'total', '0', '    return (a[i] if a[i] > 0 else 0) + total(i + 1)\n', 'rec,array,series')
rec('724', '''
def product(i):              # the entries from index i on
    if i >= n:
        return 1             # an empty product is 1
    if a[i] > a[i - 1]:
        return a[i] * product(i + 1)
    return product(i + 1)


print(product(1))            # the first entry has nothing before it
''', LIST, title='First entry, then the rest', topics='rec,array', big={'tpl': '{n}\n⟦d,{n},-3,3,722⟧', 'max': 400})
walk('725', 'negative', 'True', '    return a[i] < 0 and negative(i + 1)    # and stops at the first False\n', 'rec,array', show='1 if {} else 0')
walk('726', 'largest', 'a[-1]', '    return max(a[i], largest(i + 1))\n', 'rec,array,search')
rec('727', '''
def largest(i):              # the index of the first largest entry from index i on
    if i == n - 1:
        return i
    j = largest(i + 1)
    return i if a[i] >= a[j] else j    # for equal values, the earlier one


print(largest(0) + 1)        # positions start at 1
''', LIST, title='First entry, then the rest', topics='rec,array,search')
S('728', 'M', 'rec,array,sort', [('Merge sort', '''
def sort(a):
    if len(a) < 2:           # nothing to sort
        return a
    half = len(a) // 2
    left, right = sort(a[:half]), sort(a[half:])
    merged = []
    i = j = 0
    while i < len(left) and j < len(right):    # take the smaller first entry of the two halves
        if left[i] <= right[j]:
            merged.append(left[i])
            i += 1
        else:
            merged.append(right[j])
            j += 1
    return merged + left[i:] + right[j:]


print(*sort(a))
''', 'O(n log n)', 'O(n)', 'The list is halved about log₂ n times, and merging takes n steps on each level: about 3,500 steps for n = 400. The halves on the way take up to 2n places. Only log₂ n calls wait at the same time.'),
    ('Selection sort', '''
def sort(end):               # sort the entries before index end
    if end < 2:
        return
    k = max(range(end), key=lambda i: a[i])
    a[k], a[end - 1] = a[end - 1], a[k]        # the largest goes to the end
    sort(end - 1)            # then sort the rest


sort(n)
print(*a)
''', 'O(n²)', 'O(n)', 'Finding the largest of the first k entries takes k steps, n(n + 1)/2 in all: 80,200 for n = 400.' + N)])
rec('729', '''
def smallest(i):             # the index of the smallest even entry from index i on, or None
    if i == n:
        return None
    j = smallest(i + 1)
    if a[i] % 2 != 0 or (j is not None and a[j] < a[i]):
        return j
    return i


def sort(i):                 # put the even entries from index i on in order
    if i < n:
        if a[i] % 2 == 0:
            k = smallest(i)
            a[i], a[k] = a[k], a[i]
        sort(i + 1)


sort(0)
print(*a)
''', 'For each even entry it looks through the rest of the list: at most n(n + 1)/2 calls, 80,200 for n = 400.' + CALLS.format('n + 1'), title='Selection sort of the even entries', diff='M', topics='rec,array,sort', time='O(n²)')
like('730', '702')
total('731', 0, '0             # nothing left to add', 'k * k')
total('732', 0, '0             # nothing left to add', '1 / k')
total('733', 0, '0             # nothing left to add', '1 / (2 * k)')
total('734', 0, '1             # the term for k = 0', '1 / (2 * k + 1)')
total('735', 0, '0             # nothing left to add', '1 / (k * (k + 1))')
total('736', 0, '0             # nothing left to add', 'k / (k + 1)')
total('737', 0, '1 / 2         # the term for k = 0', '(2 * k + 1) / (2 * k + 2)')
like('738', '703')
S('739', 'E', 'rec,math', [('One factor at a time', '''
def power(k):
    if k == 0:
        return 1             # an empty product is 1
    return x * power(k - 1)


print(power(n))
''', 'O(n)', 'O(n)', 'One call and one multiplication for each factor, at most 500. For x = 100 and n = 500 the result has 1,001 digits.' + N),
    ('Halve the exponent', '''
def power(k):
    if k == 0:
        return 1
    half = power(k // 2)
    return half * half if k % 2 == 0 else half * half * x


print(power(n))
''', 'O(log n)', 'O(log n)', 'Each call halves the exponent, so 10 calls are enough for n = 500, with at most two multiplications each.')])
rec('740', POWFACT.format('0', '0', '1', '*= k                 # k! is k times (k - 1)!'), PF, **TT)
rec('741', POWFACT.format('0', '0', '1', '*= x'), PF, **TT)
rec('742', POWFACT.format('0', '0', '1', '*= x * x'), PF, **TT)
rec('743', POWFACT.format('0', 'x', 'x', '*= x * x'), PF, **TT)
total('744', 0, '0             # nothing left to add', '2 / (k * (k + 1))    # 1 + 2 + … + k is k(k + 1)/2')
like('745', '710')
rec('746', POWFACT.format('0', '1', '1', '*= x * x / ((2 * k - 1) * (2 * k))'), PF, **TT)
rec('747', '''
def odd_part(n):
    if n % 2 != 0:
        return n
    return odd_part(n // 2)  # halving does not change the odd divisors


print(odd_part(n))
''', 'Each call halves n, so at most 19 calls after the first for n = 10⁶.', title='Halve while it is even', topics='rec,nt', time='O(log n)', space='O(log n)')
RT = 'One call and one square root for each level.' + N


def nest(xid, body, call, why=RT):
    rec(xid, f'import math\n\n\n{body}\n\nprint({call})\n' if 'math' in body else f'\n{body}\n\nprint({call})\n', why, title='From the outside to the inside', topics='rec,math')


nest('748', 'def root(k):                 # k roots, one inside the other\n    if k == 0:\n        return 0\n    return math.sqrt(2 + root(k - 1))\n', 'root(n)')
nest('749', 'def root(k):                 # from k on the outside to 1 on the inside\n    if k == 0:\n        return 0\n    return math.sqrt(k + root(k - 1))\n', 'root(n)')
nest('750', 'def root(k):                 # from k on the outside to n on the inside\n    if k > n:\n        return 0\n    return math.sqrt(k + root(k + 1))\n', 'root(1)')
nest('751', 'def fraction(k):             # k fraction bars\n    if k == 0:\n        return 1             # the innermost denominator is 1 + 1\n    return 1 / (1 + fraction(k - 1))\n', 'fraction(n)', 'One call and one division for each fraction bar.' + N)
DW = 'd is the number of digits, at most 19. One call for each digit.' + CALLS.format('d')


def digits(xid, name, base, step, topics='rec,digits', show='{}', why=DW, extra=''):
    """Last digit n % 10, the other digits n // 10. base: the answer for a single digit."""
    rec(xid, f'''
def {name}(n):{extra}
    if n < 10:
        return {base}
    return {step}


print({show.format(name + '(n)')})
''', why, title='Last digit, then the others', topics=topics, time='O(d)', space='O(d)')


digits('752', 'count', '1', 'count(n // 10) + 1       # n // 10 drops the last digit', 'rec,digits,count')
digits('753', 'total', 'n', 'total(n // 10) + n % 10  # n % 10 is the last digit')
digits('754', 'product', 'n', 'product(n // 10) * (n % 10)    # n % 10 is the last digit')
digits('755', 'odd', 'n % 2             # 1 for an odd digit, 0 for an even one', 'odd(n // 10) + n % 2     # n is odd when its last digit is', 'rec,digits,count')
digits('756', 'total', 'n if n % 2 == 0 else 0', 'total(n // 10) + total(n % 10)    # n % 10 is the last digit')
digits('757', 'product', 'n if n % 2 != 0 else 1       # an empty product is 1', 'product(n // 10) * product(n % 10)    # n % 10 is the last digit')
digits('758', 'first', 'n', 'first(n // 10)           # drop the last digit')
rec('759', '''
def reverse(n, result):      # move the last digit of n to the end of result
    if n == 0:
        return result
    return reverse(n // 10, result * 10 + n % 10)


print(reverse(n, 0))         # zeros at the end of n disappear by themselves
''', DW, title='Move one digit at a time', topics='rec,digits', time='O(d)', space='O(d)')
digits('760', 'largest', 'n', 'max(largest(n // 10), n % 10)    # n % 10 is the last digit', 'rec,digits,search')
like('761', '760')
digits('762', 'all_odd', 'n % 2 != 0', 'n % 2 != 0 and all_odd(n // 10)    # and stops at the first even digit', show='1 if {} else 0')
like('763', '762')
like('764', '762')
walk('765', 'total', '0', '    return a[i] + total(i + 1)\n', 'rec,array,series')
rec('766', '''
def row_sum(row, j):         # the entries of a row from index j on
    if j == n:
        return 0
    return row[j] + row_sum(row, j + 1)


def total(i):                # the rows from index i on
    if i == m:
        return 0
    return row_sum(a[i], 0) + total(i + 1)


print(total(0))
''', 'One call for each of the m · n cells and one for each row.' + CALLS.format('m + n') + ' Going through all the cells in one chain of calls would need 10,000 at the same time, more than Python allows.', title='Rows, and entries in each row', topics='rec,matrix,series', time='O(m · n)', space='O(m + n)')
