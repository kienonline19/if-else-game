"""Unit 11. References and memory in Python."""
from ex_core import S

FIXED = 'A fixed number of operations, whatever the numbers are.'
CELL = '''class Cell:                  # a box that holds one value
    def __init__(self, value):
        self.value = value


'''


def one(xid, topics, title, body, time, space, why, diff='E', **kw):
    S(xid, diff, topics, (title, body, time, space, why), **kw)


one('P01', 'mem', 'Give one box two names', CELL + '''first = Cell(x)
second = first               # not a copy: both names refer to the same box
second.value = y
print(first.value)
''', 'O(1)', 'O(1)', FIXED)
one('P02', 'mem', 'Change the boxes, not the names', CELL + '''def swap(p, q):              # p and q refer to the boxes of the caller, so the caller sees the change
    p.value, q.value = q.value, p.value


first, second = Cell(x), Cell(y)
swap(first, second)
print(first.value, second.value)
''', 'O(1)', 'O(1)', FIXED + ' Writing p, q = q, p would only exchange the names inside the function.')
one('P03', 'mem,array', 'Go straight to the position', 'print(a[d])                  # Python counts from 0, too\n', 'O(n)', 'O(1)',
    'Reading the array takes n steps. The look-up itself takes only one, however long the array is: a list keeps its references side by side, so the place of any entry can be worked out at once.')
one('P04', 'mem,math', 'Turn bits into bytes', 'print(b // 8 * n)            # 8 bits make one byte\n', 'O(1)', 'O(1)', FIXED,
    edges=[('max', 'The largest table', '64 1000000000'), ('min', 'An empty table of the smallest pointers', '16 0')])
one('P05', 'mem,array', 'Pass the list itself', '''
def entries(numbers):        # numbers refers to the list of the caller; nothing is copied
    return numbers


print(*entries(a))
''', 'O(n)', 'O(1)', 'Passing the list takes one step, however long it is. Printing takes one step for each of the n entries.')
one('P06', 'mem,array', 'Change the list in place', '''
def edit(numbers):           # changes the list of the caller; position k is index k - 1
    if command == "INS":
        numbers.insert(k - 1, x)
    elif command == "DEL":
        del numbers[k - 1]
    elif command == "ADD":
        numbers[k - 1] += x
    else:
        numbers[k - 1] -= x


edit(a)
print(*(a or ["EMPTY"]))
''', 'O(n)', 'O(1)', 'ADD and SUB take one step. INS and DEL move every entry behind position k by one place, at most n of them. Printing takes n steps.', edges=[
    ('neg', 'Every value is negative', '3\n-5 -7 -9\nDEL 2'), ('neg', 'x is negative', '3\n-5 0 9\nINS 2 -7'), ('zero', 'Every value is 0', '3\n0 0 0\nADD 2 -5'), ('zero', 'The result is 0', '3\n4 -7 2\nSUB 2 -7'), ('zero', 'Delete a zero', '3\n4 0 -6\nDEL 2'), ('zero', 'x is 0', '3\n-4 5 6\nINS 2 0'), ('max', 'Add to the largest value', '2\n1000000 -1000000\nADD 1 1000000'), ('min', 'Subtract from the smallest value', '2\n1000000 -1000000\nSUB 2 1000000'),
    ('one', 'Insert in front of a single value', '1\n0\nINS 1 -1'), ('one', 'Insert after a single value', '1\n0\nINS 2 -1')],
    big={'tpl': '{n}\n⟦i,{n},-1000000,1000000,611⟧\nINS 1 5', 'max': 100000})
S('P07', 'M', 'back,comb,rec', [('Choose one value after the other', '''
a.sort()                     # smallest first gives lexicographic order
used = [False] * n
chosen = []


def permute():
    if len(chosen) == n:
        print(*chosen)
        return
    for i in range(n):
        # Of several equal values, always take the first one that is free. That avoids repeats.
        if used[i] or i > 0 and a[i] == a[i - 1] and not used[i - 1]:
            continue
        used[i] = True
        chosen.append(a[i])
        permute()
        chosen.pop()         # take it back and try the next one
        used[i] = False


permute()
''', 'O(n² · n!)', 'O(n)', 'There are at most n! different permutations, 40,320 for n = 8. Each one is reached through n choices, and each choice looks at n entries. The calls wait at most n + 1 deep.'),
    ('Step to the next permutation', '''
a.sort()
while True:
    print(*a)
    i = n - 2                # find the last entry that is smaller than the one after it
    while i >= 0 and a[i] >= a[i + 1]:
        i -= 1
    if i < 0:
        break                # the entries only go down: this was the last permutation
    j = n - 1                # exchange it with the last entry that is larger
    while a[j] <= a[i]:
        j -= 1
    a[i], a[j] = a[j], a[i]
    a[i + 1:] = a[:i:-1]     # and turn the rest around, so that it goes up
''', 'O(n · n!)', 'O(n)', 'Each of the at most n! steps takes up to n operations, but fewer than 3 on average before printing. Equal values need no special care.')],
  big=(), edges=[('max', 'Eight values with many repeats', '8\n2 1 2 1 2 1 2 1'), ('max', 'Eight equal values', '8\n1000000 1000000 1000000 1000000 1000000 1000000 1000000 1000000')])
one('P08', 'mem,array,search', 'Work on the same list', '''
def swap_extremes(numbers):  # numbers refers to the list of the caller
    i = numbers.index(min(numbers))    # index() finds the first one
    j = numbers.index(max(numbers))
    numbers[i], numbers[j] = numbers[j], numbers[i]


swap_extremes(a)
print(*a)                    # a has changed, too
''', 'O(n)', 'O(1)', 'Four passes over the n entries: two for the values and two for their positions.')
one('P09', 'mem', 'Put a new box into the holder', CELL + '''class Holder:                # refers to a box
    def __init__(self, cell):
        self.cell = cell


def replace(holder, value):  # a new box: the old one stays as it is
    holder.cell = Cell(value)


old = Cell(x)
holder = Holder(old)
replace(holder, y)
print(old.value, holder.cell.value)
''', 'O(1)', 'O(1)', FIXED)
one('P10', 'mem,string,cond', 'Choose the conversion by the tag', '''
def convert(tag, value):     # one function, three types of result
    if tag == "T":
        return value
    number = int(value) if tag == "I" else float(value)
    if not -10**6 <= number <= 10**6:
        raise ValueError("the number is out of range")
    return number


value = convert(tag, value)
if isinstance(value, float) and value == int(value):
    value = int(value)       # 2.0 -> 2
print(value)
''', 'O(L)', 'O(L)', 'L is the length of the value, at most 100 characters. Converting and copying it take one step for each.', text=True, real=False,
    own=True, edges=[('', 'Digits that are text', 'T\n007'), ('neg', 'A negative decimal', 'R\n-12.75'), ('neg', 'A negative number that is text', 'T\n-5'), ('zero', 'The decimal number 0', 'R\n0.00'), ('max', 'The largest text', 'T\n' + 'Ab ' * 33 + 'Z'),
        ('layout', 'Everything on one line', 'I -3'), ('layout', 'A text on the same line as its tag', 'T Red fox'), ('layout', 'Extra blank lines', '\nI\n-3\n\n')],
    bad=[('Text where a number should be', 'I\nabc'), ('Almost a number', 'R\n1.2.3'), ('A decimal where an integer should be', 'I\n2.5')])
one('P11', 'mem,matrix', 'Follow the reference to each row', '''
for row in a:                # row refers to one of the inner lists; nothing is copied
    print(*row)
''', 'O(m · n)', 'O(1)', 'The outer list holds m references, one for each row. Printing takes one step for each of the m · n cells.')
one('P12', 'mem,matrix,array', 'Change the rows in place', '''
def edit(rows):              # changes the matrix of the caller; line k is index k - 1
    if axis == "R":
        if command == "INS":
            rows.insert(k - 1, line)
        else:
            del rows[k - 1]
    else:
        for i in range(len(rows)):
            if command == "INS":
                rows[i].insert(k - 1, line[i])
            else:
                del rows[i][k - 1]


edit(a)
if not a or not a[0]:
    print("EMPTY")
else:
    for row in a:
        print(*row)
''', 'O(m · n)', 'O(1)', 'A row is only a reference, so inserting or deleting one moves at most m references. For a column, up to n entries move in each of the m rows. Printing takes m · n steps.', edges=[
    ('neg', 'Every value is negative', '2 2\n-1 -2\n-3 -4\nINS R 2 -5 -6'), ('neg', 'Delete a row of negative values', '2 3\n-1 -2 -3\n4 0 6\nDEL R 1'), ('zero', 'A new row of zeros', '2 2\n1 -2\n-3 4\nINS R 2 0 0'), ('zero', 'Delete a column of zeros', '2 3\n-1 0 3\n4 0 -6\nDEL C 2'), ('max', 'Largest and smallest values', '1 2\n10000 -10000\nINS C 2 10000'), ('one', 'Delete the only column', '3 1\n1\n2\n3\nDEL C 1'),
    ('one', 'Insert after a single cell', '1 1\n0\nINS R 2 -1')],
    big={'tpl': '{n} {n}\n⟦i,{nn},-10000,10000,612,{n}⟧\nINS C 1 ⟦i,{n},-10000,10000,613⟧', 'max': 100})
