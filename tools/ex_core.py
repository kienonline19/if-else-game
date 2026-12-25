"""The practice problems of Exercises.md: what each exercise adds to the file (see ex_gen.py).

Each ex_NN.py file holds one unit. For every exercise it calls S(...) with a difficulty, topics, one or more complete
solutions with their complexity, and extra edge cases. ex_gen.py joins these with the texts and the cases of
Exercises.md, runs everything in CPython and writes ex.json for build.js.

A solution is (title, code, time, space, why). The code that reads the input is not in it: ex_gen.py puts it in front
(below the solution's own imports), by the exercise's Input line (READ in ex_read.py) or from S(read=...). It reads all the
words of the input at once, which is what lets a program take its numbers from one line or from many, and it stops with an
error if the input breaks the rules of the exercise. Lines that start with ? are such checks: see ex_read.py.

edges are extra cases, (what it checks, input). The generator adds the usual ones by itself (see ex_gen.py): negative
numbers, the largest and smallest values, the longest input, other line layouts, and all kinds of wrong inputs.
"""
import re
from ex_read import PLINE, READ

REG = {}
DIFF = {'E': 'Easy', 'M': 'Medium', 'H': 'Hard'}
# Topic key: (English name, Vietnamese name), in the order the page lists them.
TOPICS = {
    'math': ('Math', 'Toán'), 'series': ('Sums and Series', 'Tổng và dãy số'), 'nt': ('Number Theory', 'Số học'),
    'digits': ('Digits', 'Chữ số'), 'cond': ('Conditions', 'Rẽ nhánh'), 'sim': ('Simulation', 'Mô phỏng'),
    'array': ('Array', 'Mảng'), 'matrix': ('Matrix', 'Ma trận'), 'string': ('String', 'Chuỗi'),
    'search': ('Searching', 'Tìm kiếm'), 'count': ('Counting', 'Đếm'), 'sort': ('Sorting', 'Sắp xếp'),
    'hash': ('Hash Table', 'Bảng băm'), '2p': ('Two Pointers', 'Hai con trỏ'), 'bs': ('Binary Search', 'Tìm kiếm nhị phân'),
    'prefix': ('Prefix Sum', 'Tổng tiền tố'), 'sw': ('Sliding Window', 'Cửa sổ trượt'), 'greedy': ('Greedy', 'Tham lam'),
    'dp': ('Dynamic Programming', 'Quy hoạch động'), 'rec': ('Recursion', 'Đệ quy'), 'back': ('Backtracking', 'Quay lui'),
    'comb': ('Combinatorics', 'Tổ hợp'), 'tree': ('Tree', 'Cây'), 'll': ('Linked List', 'Danh sách liên kết'),
    'stack': ('Stack', 'Ngăn xếp'), 'geo': ('Geometry', 'Hình học'), 'alg': ('Algebra', 'Đại số'),
    'frac': ('Fractions', 'Phân số'), 'poly': ('Polynomials', 'Đa thức'), 'cplx': ('Complex Numbers', 'Số phức'),
    'date': ('Dates', 'Ngày tháng'), 'recd': ('Records', 'Bản ghi'), 'file': ('Text Files', 'Tệp văn bản'),
    'mem': ('References and Memory', 'Tham chiếu và bộ nhớ'), 'bit': ('Bit Manipulation', 'Thao tác bit'),
    'draw': ('Drawing', 'Vẽ hình'),
}


class AUTO:
    pass


def S(xid, diff, topics, sols, edges=(), bad=AUTO, read=None, start=None, text=False, real=None, layout=AUTO, auto=True, big=AUTO, tol=1e-6, check=None, wrong=AUTO, own=False):
    """Register an exercise.
    read: the code that reads the input and checks it (None: READ[its Input line]). It starts from `data`, its words.
    text: the input is text, so its line breaks and spaces matter: the program starts from `text`, the whole input.
    start: the reading code of the starter, where it should differ from read (None: the same).
    bad: inputs that must stop the program with an error: (what it checks, input), or (kind, what it checks, input) for
         another kind than text where a number should be (AUTO: two with such a text, made from the first cases; (): none).
    wrong: more wrong inputs, and odd ones, (kind, what it checks, input) (AUTO: made by ex_wrong.py from the Input line).
    own: the starter code cannot check all of the input, because that is what the exercise is about.
    real: numbers may be off by tol (None: yes if the input is decimal, or an expected output of the file is).
    layout: False if the line breaks of the input matter. auto: False for none of the generated edge cases.
    check: the name of a checker, for a question with several right answers (CHECKS in ex_gen.py and in the page).
    big: the longest-input case, a list of (note, input with ⟦…⟧ parts) (AUTO: made from the limits; (): none)."""
    assert xid not in REG, xid
    assert diff in DIFF, (xid, diff)
    if isinstance(sols, tuple):
        sols = [sols]
    out = []
    for s in sols:
        assert len(s) == 5, (xid, 'a solution needs title, code, time, space, why')
        out.append({'t': s[0], 'c': s[1].strip('\n') + '\n', 'time': s[2], 'space': s[3], 'why': s[4]})
    tp = [t for t in topics.replace(' ', '').split(',') if t]
    assert tp and all(t in TOPICS for t in tp), (xid, topics)
    REG[xid] = {'id': xid, 'diff': diff, 'topics': tp, 'sols': out, 'edges': list(edges), 'bad': bad, 'read': read,
                'start': start, 'text': text, 'real': real, 'layout': layout, 'auto': auto, 'big': big, 'tol': tol, 'check': check, 'wrong': wrong, 'own': own}


def like(xid, other, **change):
    """Exercises.md repeats some exercises. This one has the same solutions as another."""
    assert xid not in REG, xid
    REG[xid] = dict(REG[other], id=xid, **change)


def split_imports(code):
    lines, i, imps = code.strip('\n').split('\n'), 0, []
    while i < len(lines) and (lines[i].startswith(('import ', 'from ')) or not lines[i].strip()):
        if lines[i].strip():
            imps.append(lines[i])
        i += 1
    return imps, '\n'.join(lines[i:])


def join_imports(lines):
    """The import lines of a program: sorted, with one line for each module (from datetime import date, timedelta)."""
    names, plain = {}, set()
    for ln in lines:
        m = re.match(r'from (\S+) import (.+)$', ln)
        if m:
            names.setdefault(m[1], set()).update(x.strip() for x in m[2].split(','))
        else:
            plain.add(ln)
    return sorted(plain) + [f'from {k} import {", ".join(sorted(v))}' for k, v in sorted(names.items())]


def program(body, read, text):
    """The whole program: the imports, the reading code, then the solution, with two empty lines around a function or class."""
    imps, rest = split_imports(body)
    imps2, read = split_imports(read or '')
    imps = join_imports(imps + imps2 + ['import sys'])
    first = 'text = sys.stdin.read()' if text else 'data = sys.stdin.read().split()'
    rest = rest.strip('\n')
    read, apart = read.strip('\n'), re.compile(r'(#.*\n)*(def |class |@)')
    code = ('\n'.join(imps) + '\n\n' + first + '\n' + ('\n\n' if apart.match(read) else '') + (read + '\n' if read else '')
            + ('\n\n' if apart.match(rest) else '\n') + rest + '\n')
    return re.sub(r'\n{4,}', '\n\n\n', code)
