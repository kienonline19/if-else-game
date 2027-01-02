"""Unit 12. Singly linked lists."""
from ex_08 import REDUCE, SHOW
from ex_09 import N30, parts, spread
from ex_core import S, like
from ex_read import ARR, record, records
from ex_wrong import wrong_record, wrong_records

NODE = '''class Node:
    def __init__(self, value):
        self.value = value
        self.next = None     # no node after this one yet


'''
BUILD = '''def build(values):           # link the values in order and return the first node
    head = tail = None
    for v in values:
        node = Node(v)
        if tail is None:
            head = node
        else:
            tail.next = node
        tail = node          # remember the last node, so that the next one can go behind it
    return head


'''
SHOWL = '''def show(node):              # follow the links and print the values
    values = []
    while node is not None:
        values.append(node.value)
        node = node.next
    print(*(values or ["EMPTY"]))


'''
ALL = 'Building the list takes one step for each value, because the last node is always known. Following the links visits each node once. The list holds n nodes.'


def one(xid, body, title, topics='ll', time='O(n)', space='O(n)', why=ALL, diff='E', **kw):
    S(xid, diff, topics, (title, body, time, space, why), **kw)


LIST = '''class LinkedList:            # works for values of any type
    def __init__(self):
        self.head = None
        self.tail = None

    def append(self, value):
        node = Node(value)
        if self.head is None:
            self.head = node
        else:
            self.tail.next = node
        self.tail = node

    def __iter__(self):      # lets a for loop, list() or print(*...) walk through the values
        node = self.head
        while node is not None:
            yield node.value
            node = node.next


'''
one('778', NODE + LIST + 'numbers = LinkedList()\nfor v in a:\n    numbers.append(v)\nprint(*(list(numbers) or ["EMPTY"]))\n', 'A class for the whole list')
MANY = '''if head is None:
    print("EMPTY")
node = head
while node is not None:
    print(*node.value)
    node = node.next
'''
FRAC2 = [('neg', 'Negative numerators and denominators', '3\n-6 -8\n6 -8\n-6 8'), ('zero', 'Zeros between negative and positive values', '5\n3 5\n0 5\n3 -5\n0 -5\n-3 5'), ('max', 'Largest and smallest values', '2\n1000000 -1000000\n-1000000 999999'), ('one', 'A single zero', '1\n0 -1000000')]
one('779', REDUCE + NODE + BUILD + 'head = build([reduce(p, q) for p, q in pairs])\n' + MANY, 'A tuple in every node', 'll,frac', 'O(n log V)', why="V is the largest numerator or denominator. Euclid's algorithm finds each gcd in at most about 5 steps for each digit of V. Building the list and following the links visit each of the n nodes once.",
    edges=FRAC2, big={'tpl': '{n}\n⟦i,{2n},1,1000000,779,2⟧', 'max': 10000})
DEC2 = [('neg', 'Negative values', '2\n-1.5 -2\n-0.25 -1000'), ('zero', 'Every pair of signs', '9\n1.5 2\n1.5 0\n1.5 -2\n0 2\n0 0\n0 -2\n-1.5 2\n-1.5 0\n-1.5 -2'), ('max', 'Largest and smallest values', '2\n1000 -1000\n-1000 1000'), ('min', 'Values very close to zero', '2\n0.01 -0.01\n0 0.01')]
BIG2 = {'tpl': '{n}\n⟦d,{2n},-1000,1000,780,2⟧', 'max': 10000}
one('780', NODE + BUILD + 'head = build(pairs)          # each value is a pair: the real and the imaginary part\n' + MANY, 'A pair in every node', 'll,cplx', edges=DEC2, big=BIG2)
one('781', NODE + SHOWL + '''head = None                  # a fresh list has no nodes
size = 0
print(size)
for v in a:
    node = Node(v)
    node.next = head         # the old first node comes second now
    head = node
    size += 1
show(head)
''', 'Put every new node first', why='Each insertion at the front takes a fixed number of steps, however long the list is. The values come out in the opposite order. The list holds n nodes.')
NULL = '# With no successor, next is None.\nprint("NULL" if node.next is None else node.next.value)\n'
FIXED = 'Making one node and printing it take a fixed number of operations.'
SN = dict(title='Make one node', time='O(1)', space='O(1)', why=FIXED)
one('782', NODE + 'node = Node(value)\nprint(node.value)\n' + NULL, 'Make one node', 'll,string', 'O(L)', 'O(L)', 'L is the length of the text, at most 50 characters. The node keeps a reference to it.', text=True, real=False, bad=(), edges=[
    ('', 'Digits that are text', '-12.50'), ('', 'Only punctuation', '; , . ! ?'), ('max', 'The longest text, with spaces', 'Ab ' * 16 + 'Zz'), ('layout', 'Extra blank lines', '\nRed fox\n\n')])
one('783', REDUCE + NODE + 'node = Node(reduce(p, q))\nprint(*node.value)\n' + NULL, 'Make one node', 'll,frac', 'O(log V)', 'O(1)', "V is the largest number. Euclid's algorithm finds the gcd in at most about 5 steps for each digit of V.")
FRONT = '''node = Node(x)
node.next = head             # the old first node comes second now
head = node
show(head)
'''
one('L01', NODE + BUILD + SHOWL + 'head = build(a)\n' + FRONT, 'Link the new node to the old head', why='The insertion itself takes a fixed number of steps. Building the list and printing it visit each node once. The list holds n + 1 nodes.')
one('784', NODE + BUILD + '''values = []
node = build(a)
while node is not None:      # the last node has no next one
    values.append(node.value)
    node = node.next
print(*(values or ["EMPTY"]))
''', 'Follow the links')
like('785', '779')
one('786', NODE + LIST.replace('    def __iter__', '''    @classmethod
    def read(cls, words):    # the first word is the number of values
        n = int(words[0])
        values = list(map(int, words[1:n + 1]))
        ?n; len(values) == n | the count is wrong
        ?each int values aᵢ
        numbers = cls()
        for v in values:
            numbers.append(v)
        return numbers

    def __iter__''') + 'print(*(list(LinkedList.read(data)) or ["EMPTY"]))\n', 'A list that reads itself', read='', start=ARR)
one('787', NODE + BUILD + SHOWL + '''head = build(a)
show(head)
total = 0
node = head
while node is not None:
    total += node.value
    node = node.next
print(total)
''', 'Follow the links twice', 'll,series')
one('788', NODE + BUILD + 'print(1 if build(a) is None else 0)   # an empty list has no first node\n', 'Look at the head', 'll,cond', why='The test takes one step. Building the list visits each of the n values once.')
S('789', 'E', 'll', [('Walk to the last node', NODE + BUILD + SHOWL + '''head = build(a)
if head is None:             # the new node is the only one
    head = Node(x)
else:
    node = head
    while node.next is not None:
        node = node.next
    node.next = Node(x)
show(head)
''', 'O(n)', 'O(n)', 'The walk visits all n nodes before it can insert. The list holds n + 1 nodes.'),
    ('Remember the last node', NODE + LIST + '''numbers = LinkedList()
for v in a:
    numbers.append(v)
numbers.append(x)            # no walk: the list knows its tail
print(*numbers)
''', 'O(n)', 'O(n)', 'The insertion itself takes a fixed number of steps, because the list knows its last node. Building it and printing it visit each node once.')])
WALKK = 'The walk to node k takes at most n − 1 steps, and linking the new node takes a fixed number. The list holds n + 1 nodes.'
one('790', NODE + BUILD + SHOWL + '''head = build(a)
node = head
for _ in range(k - 1):       # walk to node k
    node = node.next
new = Node(x)
new.next = node.next         # first link the new node to the rest of the list
node.next = new              # then link node k to the new one
show(head)
''', 'Walk to node k, then link', why=WALKK)
one('791', NODE + BUILD + SHOWL + '''head = build(a)
new = Node(x)
if k == 1:                   # the new node becomes the first one
    new.next = head
    head = new
else:
    node = head
    for _ in range(k - 2):   # walk to the node before node k
        node = node.next
    new.next = node.next
    node.next = new
show(head)
''', 'Walk to the node before', why='The links only go forward, so the walk has to stop one node earlier. ' + WALKK)
one('792', NODE + BUILD + SHOWL + '''head = build(a)
if head is None:
    print("NONE")
else:
    print(head.value)
    head = head.next         # nothing refers to the old first node now, so Python frees it
show(head)
''', 'Move the head one node on', why='The removal itself takes one step. Building the list and printing it visit each node once.')
like('793', '778')
like('794', '778')
like('795', '780')


# ---------- Lists and nodes of records ----------
def typed(name, spec):
    """The record as a dataclass that knows how to print itself."""
    fields, body, args, _ = parts(spec)
    out = ';'.join('{show(self.%s)}' % n if k == 'float' else '{self.%s}' % n for n, k, _ in fields)
    return fields, args, f'''from dataclasses import dataclass


{SHOW}@dataclass                   # writes __init__ from the fields below
class {name}:
{body}
    def __str__(self):       # what print shows
        return f"{out}"


{NODE}'''


def nodes(xid, xid1, name, spec, topics, some, bad, zero, exact='', wrong=None):
    """A list of records, and a single node with one. zero: a record with
    zeros. exact: see convert in ex_read.py. wrong: a record that breaks it."""
    fields, args, code = typed(name, spec)
    listed = code + f'''head = tail = None
for row in rows:             # a tuple with the fields of one {name.lower()}
    node = Node({name}(*row))
    if tail is None:
        head = node
    else:
        tail.next = node
    tail = node
if head is None:
    print("EMPTY")
while head is not None:
    print(head.value)
    head = head.next
'''
    two = '2\n' + some[0] + '\n' + some[1]
    one(xid, listed, 'A record in every node', 'll,' + topics, 'O(L)', 'O(L)', 'L is the length of the input. Splitting it, linking the n records and printing them take one step for each character.', text=True, read=records(fields, name.lower(), '10**4', exact=exact), real=True,
        bad=[('Text where a number should be', '2\n' + some[0] + '\n' + bad[0]), ('Almost a number', '2\n' + bad[1] + '\n' + some[1]), ('Text where the count should be', 'two\n' + '\n'.join(some[:2]))],
        wrong=wrong_records(fields, two, 10 ** 4, more=[(*wrong[:2], f'2\n{some[0]}\n{wrong[2]}')] if wrong else ()),
        edges=[('zero', 'One record with zeros', '1\n' + zero), ('max', 'A longer list with the longest names', f'{len(some)}\n' + '\n'.join(some))] + spread(two, True))
    one(xid1, code + f"node = Node({name}({args}))\nprint(node.value)\n" + NULL, 'Make one node', 'll,' + topics, 'O(L)', 'O(L)', 'L is the length of the input. Splitting it, storing the fields and printing them take one step for each character.', text=True, read=record(fields, exact), real=True,
        bad=[('Text where a number should be', bad[0]), ('Almost a number', bad[1])], wrong=wrong_record(fields, some[0], [wrong] if wrong else ()), edges=[('zero', 'Zeros', zero), ('max', 'The longest name', some[-1])] + spread(some[0]))


nodes('796', '803', 'Student', 'name:str:30 math:int:0..10 literature:int:0..10 mean:float:0..10', 'recd', ['Le Mai;8;9;8.5', 'Hoa;10;10;10'] + [f'Student {i};{i % 11};{(i * 3) % 11};{(i % 11 + i * 3 % 11) / 2:g}' for i in range(1, 28)] + [N30 + ';10;9;9.5'],
        ['Le Mai;eight;9;8.5', 'Le Mai;8;9;8..5'], 'An;0;0;0', ('mean', '(math + literature) / 2'), ('out', 'The supplied mean is wrong', 'Le Mai;8;9;8'))
nodes('797', '804', 'Applicant', 'code:str:5 name:str:30 math:float:0..10 physics:float:0..10 chemistry:float:0..10 total:float:0..30', 'recd', ['T1;Mai Anh;7.5;8;9;24.5', 'X1234;Giang;10;10;10;30'] + [f'P{i};Person {i};{i % 11};{i * 3 % 11};{i % 10}.25;{i % 11 + i * 3 % 11 + i % 10}.25' for i in range(1, 28)] + [f'ZZZZZ;{N30};10;10;10;30'],
        ['T1;Mai Anh;good;8;9;24.5', 'T1;Mai Anh;7.5;8;9,5;24.5'], 'A;An;0;0;0;0', ('total', '(math + physics + chemistry)'), ('out', 'The supplied total is wrong', 'T1;Mai Anh;7.5;8;9;24'))
nodes('798', '805', 'Room', 'code:str:5 name:str:30 rate:float:0..10**9 beds:int:1..100 occupied:int:0..1', 'recd', ['A12;Twin;25.5;2;1', 'R1234;Hall;400;100;0'] + [f'R{i};Room {i};{i * 37}.5;{i};{i % 2}' for i in range(1, 28)] + [f'ZZZZZ;{N30};1000000000;100;1'],
        ['A12;Twin;25.5;two;1', 'A12;Twin;25.5;2;0x1'], 'R;A;0;1;0')
one('799', NODE + 'node = Node((a, b))          # a pair: the real and the imaginary part\nprint(*node.value)\n' + NULL, topics='ll,cplx', **SN)
one('800', NODE + 'node = Node(n)\nprint(node.value)\n' + NULL, **SN)
one('801', NODE + 'node = Node(x)\nprint(node.value)\n' + NULL, **SN)
one('802', NODE + 'node = Node((x, y))\nprint(*node.value)\n' + NULL, topics='ll,geo', **SN)
one('806', NODE + 'node = Node((x, y, r))       # the center and the radius\nprint(*node.value)\n' + NULL, topics='ll,geo', **SN)
