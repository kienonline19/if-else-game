"""The practice problems of Exercises.md: what each exercise adds to the file (see ex_gen.py).

Each ex_NN.py file holds one unit. For every exercise it calls S(...) with a difficulty, topics, one or more complete
solutions with their complexity, and extra edge cases. ex_gen.py joins these with the texts and the cases of
Exercises.md, runs everything in CPython and writes ex.json for build.js.

A solution is (title, code, time, space, why). The code that reads the input is not in it: ex_gen.py puts it in front
(below the solution's own imports), by the exercise's Input line (READ below) or from S(read=...). It reads all the
words of the input at once, which is what lets a program take its numbers from one line or from many.

edges are extra cases, (what it checks, input). The generator adds the usual ones by itself (see ex_gen.py): negative
numbers, the largest and smallest values, the longest input, text where a number should be, and other line layouts.
"""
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
INT1 = 'n = int(data[0])\n'
ARR = INT1 + 'a = list(map(int, data[1:n + 1]))\n'
ARRF = INT1 + 'a = list(map(float, data[1:n + 1]))\n'
MAT = 'm, n = int(data[0]), int(data[1])\nnums = list(map(int, data[2:m * n + 2]))\na = [nums[i * n:(i + 1) * n] for i in range(m)]\n'
MATF = MAT.replace('map(int', 'map(float')
SQ = 'n = int(data[0])\nnums = list(map(int, data[1:n * n + 1]))\na = [nums[i * n:(i + 1) * n] for i in range(n)]\n'
SQF = SQ.replace('map(int', 'map(float')
POLY = 'n = int(data[0])\np = list(map(int, data[1:n + 2]))      # P, from the highest power down to the constant\n'
PAIRS = 'Line 1 gives n. Each of the next n lines has one value. '
PLINE = 'Line 1 gives n followed by the n + 1 coefficients of P, from aₙ down to a₀.'
# How to read each kind of input: the Input line of Exercises.md -> code.
READ = {
    'One integer n.': INT1,
    'Two integers x, n.': 'x, n = map(int, data[:2])\n',
    'Integers a, b.': 'a, b = map(int, data[:2])\n',
    'Integer coefficients a, b.': 'a, b = map(int, data[:2])\n',
    'Integer coefficients a, b, c.': 'a, b, c = map(int, data[:3])\n',
    'Integer coefficients a, b, c, d, e.': 'a, b, c, d, e = map(int, data[:5])\n',
    'One integer array A.': ARR,
    'One decimal array A.': ARRF,
    'A decimal array, possibly empty.': ARRF,
    'A file containing an integer array, possibly empty. Give n on line 1 and the entries on line 2 when n > 0.': ARR,
    'A file containing one integer array. Give n on line 1 and the entries on line 2.': ARR,
    'A file containing one decimal array. Give n on line 1 and the entries on line 2.': ARRF,
    # Text: these start from `text`, the whole input.
    'One ASCII string on a single line.': 's = text.strip("\\n")\n',
    'Two ASCII strings on separate lines.': 'a, b = [line for line in text.split("\\n") if line]   # skips blank lines\n',
    'One ASCII string on a single line. Line 2 gives integers p, k.': '''lines = [line for line in text.split("\\n") if line]   # skips blank lines
s = lines[0]
p, k = map(int, " ".join(lines[1:]).split())
''',
    'The entire input is the file content.': 'text = text.rstrip("\\n")      # without the line break at the very end\n',
    'Line 1 contains `MISSING` or `PRESENT`. Only `PRESENT` may be followed by file contents.': 'status, _, content = text.rstrip("\\n").partition("\\n")   # line 1, and all the rest\n',
    'A pattern on line 1, then the file text starting on line 2.': 'pattern, *lines = text.rstrip("\\n").split("\\n")\n',
    'An integer array, possibly empty. The last line gives integer x.': ARR + 'x = int(data[n + 1])\n',
    'One integer array A. The last line gives integers k, x.': ARR + 'k, x = map(int, data[n + 1:n + 3])\n',
    'One integer array A. Next line gives integer d.': ARR + 'd = int(data[n + 1])\n',
    'One integer array A. Next line gives the command, k and integer x except for DEL.': ARR + '''command, k = data[n + 1], int(data[n + 2])
x = int(data[n + 3]) if command != "DEL" else None
''',
    'One integer matrix A. Next line gives INS or DEL, R or C, integer k, then the new values for INS only.': MAT + '''command, axis, k = data[m * n + 2], data[m * n + 3], int(data[m * n + 4])
line = list(map(int, data[m * n + 5:]))    # the new row or column, for INS only
''',
    'Integers b, n.': 'b, n = map(int, data[:2])\n',
    PAIRS + 'Integers p, q representing p/q.': INT1 + 'pairs = [(int(data[2 * i + 1]), int(data[2 * i + 2])) for i in range(n)]\n',
    PAIRS + 'Decimals a, b for a + bi.': INT1 + 'pairs = [(float(data[2 * i + 1]), float(data[2 * i + 2])) for i in range(n)]\n',
    PAIRS + 'Decimal coordinates x, y.': INT1 + 'pairs = [(float(data[2 * i + 1]), float(data[2 * i + 2])) for i in range(n)]\n',
    'An integer array, possibly empty.': ARR,
    'One line of space-separated integer node values. A dot represents an empty subtree.': 'words = iter(data)           # next(words) gives the next word\n',
    'Count n on line 1, followed by n pairs p, q for p/q, one pair per line.': INT1 + 'pairs = [(int(data[2 * i + 1]), int(data[2 * i + 2])) for i in range(n)]\n',
    'Line 1 gives n. An optional second line gives n distinct integers.': INT1 + 'values = list(map(int, data[1:n + 1])) or list(range(1, n + 1))\n',
    'One line gives column c and optionally row r. If r is omitted, use row 1.': 'c = int(data[0])\nr = int(data[1]) if len(data) > 1 else 1\n',
    'Integers r, c.': 'r, c = map(int, data[:2])\n',
    'One integer matrix A.': MAT,
    'One decimal matrix A.': MATF,
    'One square integer matrix A.': SQ,
    'One square decimal matrix A.': SQF,
    'One decimal matrix A. Next line gives row index k.': MATF + 'k = int(data[m * n + 2])\n',
    'One integer matrix A. Next line gives row index k.': MAT + 'k = int(data[m * n + 2])\n',
    'One decimal matrix A. Next line gives column index k.': MATF + 'k = int(data[m * n + 2])\n',
    'One integer matrix A. Next line gives column index k.': MAT + 'k = int(data[m * n + 2])\n',
    'One decimal matrix A. Next line gives decimal x.': MATF + 'x = float(data[m * n + 2])\n',
    'One integer matrix A. Next line gives row indices p, q.': MAT + 'p, q = map(int, data[m * n + 2:m * n + 4])\n',
    'One integer matrix A. Next line gives column indices p, q.': MAT + 'p, q = map(int, data[m * n + 2:m * n + 4])\n',
    'One integer matrix A. Next line gives a mode.': MAT + 'mode = data[m * n + 2]\n',
    'Integer matrices A and B, each with its own dimensions.': '''
def matrix(data):            # read one matrix; return its rows and what comes after it
    m, n = int(data[0]), int(data[1])
    nums = list(map(int, data[2:m * n + 2]))
    return [nums[i * n:(i + 1) * n] for i in range(m)], data[m * n + 2:]


a, data = matrix(data)
b, data = matrix(data)
''',
    'One square integer matrix A. Next line gives one region code.': SQ + 'code = data[n * n + 1]\n',
    'One square decimal matrix A. Next line gives one region code.': SQF + 'code = data[n * n + 1]\n',
    'One square integer matrix A. Next line gives an integer k.': SQ + 'k = int(data[n * n + 1])\n',
    'One square integer matrix A. Next line gives row indices p, q.': SQ + 'p, q = map(int, data[n * n + 1:n * n + 3])\n',
    'One square integer matrix A. Next line gives column indices p, q.': SQ + 'p, q = map(int, data[n * n + 1:n * n + 3])\n',
    'Integer n once, then n rows of A and n rows of B, each with n integers.': '''n = int(data[0])
nums = list(map(int, data[1:2 * n * n + 1]))
rows = [nums[i * n:(i + 1) * n] for i in range(2 * n)]
a, b = rows[:n], rows[n:]
''',
    PLINE: POLY,
    PLINE + ' Line 2 gives Q in the same format.': POLY + 'm = int(data[n + 2])\nq = list(map(int, data[n + 3:n + m + 4]))  # Q, in the same order\n',
    PLINE + ' Line 2 gives integer k.': POLY + 'k = int(data[n + 2])\n',
    PLINE + ' Line 2 gives integer x.': POLY + 'x = int(data[n + 2])\n',
    PLINE + ' Line 2 gives integers l, r.': POLY + 'l, r = map(int, data[n + 2:n + 4])\n',
    'Integers p, q representing p/q.': 'p, q = map(int, data[:2])\n',
    'Integers w, p, q representing w + p/q.': 'w, p, q = map(int, data[:3])\n',
    'Two fractions p/q, u/v as four integers p, q, u, v.': 'p, q, u, v = map(int, data[:4])\n',
    'Two mixed numbers, one per line. Integers w, p, q representing w + p/q.': 'w1, p1, q1, w2, p2, q2 = map(int, data[:6])\n',
    'Integers a, n for axⁿ.': 'a, n = map(int, data[:2])\n',
    'Integers a, n for axⁿ. Append an integer k.': 'a, n, k = map(int, data[:3])\n',
    'Integers a, n, b, m for axⁿ and bxᵐ.': 'a, n, b, m = map(int, data[:4])\n',
    'Integers a, n, x.': 'a, n, x = map(int, data[:3])\n',
    'Integers a, b, n.': 'a, b, n = map(int, data[:3])\n',
    'Decimals a, b for a + bi.': 'a, b = map(float, data[:2])\n',
    'Decimals a, b, c, d for a + bi and c + di.': 'a, b, c, d = map(float, data[:4])\n',
    'Decimals a, b, c for ax + by + c = 0.': 'a, b, c = map(float, data[:3])\n',
    'Decimal coordinates x, y.': 'x, y = map(float, data[:2])\n',
    'Decimal coordinates x, y, z.': 'x, y, z = map(float, data[:3])\n',
    'Two 2D points on one line. Decimal coordinates x, y. Repeat the coordinates for the second point.': 'x1, y1, x2, y2 = map(float, data[:4])\n',
    'Two 3D points on one line. Decimal coordinates x, y, z. Repeat the coordinates for the second point.': 'x1, y1, z1, x2, y2, z2 = map(float, data[:6])\n',
    'Decimals x, y, r for center and radius.': 'x, y, r = map(float, data[:3])\n',
    'Decimals x, y, r for center and radius. Line 2 gives the second center and radius in the same order.': 'x1, y1, r1, x2, y2, r2 = map(float, data[:6])\n',
    'Decimals x, y, r for center and radius. Line 2 gives the point in 2 dimensions.': 'x, y, r, px, py = map(float, data[:5])\n',
    'Decimals x, y, z, r for center and radius.': 'x, y, z, r = map(float, data[:4])\n',
    'Decimals x, y, z, r for center and radius. Line 2 gives the second center and radius in the same order.': 'x1, y1, z1, r1, x2, y2, z2, r2 = map(float, data[:8])\n',
    'Decimals x, y, z, r for center and radius. Line 2 gives the point in 3 dimensions.': 'x, y, z, r, px, py, pz = map(float, data[:7])\n',
    'Six decimals x₁, y₁, x₂, y₂, x₃, y₃ for vertices A, B, C.': 'x1, y1, x2, y2, x3, y3 = map(float, data[:6])\n',
    'Six decimals x₁, y₁, x₂, y₂, x₃, y₃ for vertices A, B, C. Line 2 gives two decimal coordinates for P.': 'x1, y1, x2, y2, x3, y3, px, py = map(float, data[:8])\n',
    'Three decimals a, b, c.': 'a, b, c = map(float, data[:3])\n',
    'Two decimals a, b.': 'a, b = map(float, data[:2])\n',
    'One decimal x.': 'x = float(data[0])\n',
    'An integer month m.': 'm = int(data[0])\n',
    'Integer T.': 'T = int(data[0])\n',
    'Integer t in thousands.': 't = int(data[0])\n',
    'Two letters a, b.': 'a, b = data[:2]\n',
    'Integers a, b, c, d, e, f.': 'a, b, c, d, e, f = map(int, data[:6])\n',
    'Integers m, y for month and year.': 'm, y = map(int, data[:2])\n',
    'A date in day, month, year order.': 'd, m, y = map(int, data[:3])\n',
    'A date in day, month, year order. Line 2 gives integer k.': 'd, m, y, k = map(int, data[:4])\n',
    'A date in day, month, year order. Repeat on line 2.': 'd1, m1, y1, d2, m2, y2 = map(int, data[:6])\n',
    'Integer year y.': 'y = int(data[0])\n',
    'Integers y, k.': 'y, k = map(int, data[:2])\n',
    'Decimal x and integer n.': 'x, n = float(data[0]), int(data[1])\n',
    'Integers x, y.': 'x, y = map(int, data[:2])\n',
    'Integer height h followed by the shape and fill codes.': 'h, shape, fill = int(data[0]), data[1], data[2]\n',
    'Rows m, columns n, then S for solid or H for hollow.': 'm, n, fill = int(data[0]), int(data[1]), data[2]\n',
    'A full name on line 1 and two decimal marks on line 2.': 'name = " ".join(data[:-2])      # the name may have several words\nmath, literature = float(data[-2]), float(data[-1])\n',
    'One decimal array A. Next line gives a decimal x.': ARRF + 'x = float(data[n + 1])\n',
    'One decimal array A. Next line gives decimals l, r.': ARRF + 'l, r = map(float, data[n + 1:n + 3])\n',
    'One integer array A. Next line gives an integer x.': ARR + 'x = int(data[n + 1])\n',
    'One integer array A. Next line gives integers l, r.': ARR + 'l, r = map(int, data[n + 1:n + 3])\n',
    'One integer array A. Next line gives integers k, x.': ARR + 'k, x = map(int, data[n + 1:n + 3])\n',
    'One integer array A. Next line gives integer k.': ARR + 'k = int(data[n + 1])\n',
    'One integer array A. Next line gives integer M.': ARR + 'M = int(data[n + 1])\n',
    'Two integer arrays A, B, each with its own length.': ARR + 'm = int(data[n + 1])\nb = list(map(int, data[n + 2:n + m + 2]))\n',
    'An exercise number on line 1, then its complete input.': 'number, rest = int(data[0]), data[1:]\n',
}


class AUTO:
    pass


def S(xid, diff, topics, sols, edges=(), bad=AUTO, read=None, start=None, text=False, real=None, layout=AUTO, auto=True, big=AUTO, tol=1e-6, check=None):
    """Register an exercise.
    read: the code that reads the input (None: READ[its Input line]). It starts from `data`, the words of the input.
    text: the input is text, so its line breaks and spaces matter: the program starts from `text`, the whole input.
    start: the reading code of the starter, where it should differ from read (None: the same).
    bad: inputs with text where a number should be, which must stop the program with a ValueError
         (AUTO: made from the first case; (): none).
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
                'start': start, 'text': text, 'real': real, 'layout': layout, 'auto': auto, 'big': big, 'tol': tol, 'check': check}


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


def program(body, read, text):
    """The whole program: the imports, the reading code, then the solution."""
    imps, rest = split_imports(body)
    imps2, read = split_imports(read or '')
    imps = sorted(set(imps + imps2 + ['import sys']), key=lambda x: (x.startswith('from'), x))
    first = 'text = sys.stdin.read()' if text else 'data = sys.stdin.read().split()'
    rest = rest.strip('\n')
    gap = '\n\n' if rest.startswith(('def ', 'class ', '@')) else '\n'
    return '\n'.join(imps) + '\n\n' + first + '\n' + (read.strip('\n') + '\n' if read.strip() else '') + gap + rest + '\n'
