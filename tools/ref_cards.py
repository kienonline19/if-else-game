# The lessons of the References tab (see refs.py). Every lesson: id, group (p Python, m math, a algorithms), title in
# English and Vietnamese, a few sentences in both languages, a small example, and links to pages for reading more.
# The words are our own; an example never is the solution of an exercise. refs.py runs the examples with the real Python.

# Where the links go: the name people see, the start of the address, and the language of the pages.
SITES = {
    'py': ['Python docs', 'https://docs.python.org/3/', 'en'],
    'rp': ['Real Python', 'https://realpython.com/', 'en'],
    'mf': ['Math is Fun', 'https://www.mathsisfun.com/', 'en'],
    'we': ['Wikipedia', 'https://en.wikipedia.org/wiki/', 'en'],
    'wv': ['Wikipedia', 'https://vi.wikipedia.org/wiki/', 'vi'],
    'vn': ['VNOI Wiki', 'https://wiki.vnoi.info/', 'vi'],
    'cp': ['CP-Algorithms', 'https://cp-algorithms.com/', 'en'],
    'vg': ['VisuAlgo', 'https://visualgo.net/en/', 'en'],
    'mw': ['MathWorld', 'https://mathworld.wolfram.com/', 'en'],
    'us': ['USACO Guide', 'https://usaco.guide/', 'en'],
}
# The titles of the pages. A Wikipedia link is the title of its article.
TITLES = {
    'py': {
        'builtins/functions.html#input': 'input()', 'builtins/functions.html#print': 'print()', 'builtins/functions.html#int': 'int()',
        'builtins/functions.html#float': 'float()', 'builtins/functions.html#round': 'round()', 'builtins/functions.html#ord': 'ord() and chr()',
        'builtins/functions.html#max': 'max() and min()', 'builtins/functions.html#sum': 'sum()', 'builtins/functions.html#all': 'all() and any()',
        'builtins/functions.html#enumerate': 'enumerate()', 'builtins/functions.html#zip': 'zip()', 'builtins/functions.html#next': 'next()',
        'builtins/functions.html#isinstance': 'isinstance()', 'builtins/functions.html#classmethod': '@classmethod', 'builtins/functions.html#abs': 'abs()',
        'builtins/stdtypes.html#str.split': 'str.split()', 'builtins/stdtypes.html#str.join': 'str.join()', 'builtins/stdtypes.html#str.find': 'str.find()',
        'builtins/stdtypes.html#str.splitlines': 'str.splitlines()', 'builtins/stdtypes.html#string-methods': 'String Methods',
        'builtins/stdtypes.html#boolean-operations-and-or-not': 'Boolean Operations: and, or, not',
        'builtins/stdtypes.html#numeric-types-int-float-complex': 'Numeric Types: int, float, complex',
        'builtins/stdtypes.html#common-sequence-operations': 'Common Sequence Operations',
        'builtins/stdtypes.html#bitwise-operations-on-integer-types': 'Bitwise Operations on Integers',
        'builtins/exceptions.html#ValueError': 'ValueError', 'builtins/exceptions.html#ZeroDivisionError': 'ZeroDivisionError',
        'builtins/exceptions.html#RecursionError': 'RecursionError', 'builtins/exceptions.html#FileNotFoundError': 'FileNotFoundError',
        'builtins/constants.html#None': 'None', 'builtins/time-complexity.html': 'Time complexity of the built-in types',
        'library/sys.html#sys.stdin': 'sys.stdin', 'library/sys.html#sys.setrecursionlimit': 'sys.setrecursionlimit()',
        'library/functools.html#functools.cache': 'functools.cache', 'library/dataclasses.html': 'dataclasses',
        'library/fractions.html': 'fractions: Rational numbers', 'library/math.html': 'math: Mathematical functions',
        'library/math.html#math.isfinite': 'math.isfinite()', 'library/math.html#math.isclose': 'math.isclose()', 'library/math.html#math.ceil': 'math.ceil()',
        'library/math.html#math.isqrt': 'math.isqrt()', 'library/math.html#math.sqrt': 'math.sqrt()', 'library/math.html#math.gcd': 'math.gcd()',
        'library/math.html#math.lcm': 'math.lcm()', 'library/math.html#math.factorial': 'math.factorial()', 'library/math.html#math.comb': 'math.comb()',
        'library/math.html#math.hypot': 'math.hypot()', 'library/math.html#math.sin': 'math.sin()', 'library/math.html#math.pi': 'math.pi',
        'library/itertools.html': 'itertools', 'library/itertools.html#itertools.accumulate': 'itertools.accumulate()',
        'library/itertools.html#itertools.groupby': 'itertools.groupby()', 'library/itertools.html#itertools.pairwise': 'itertools.pairwise()',
        'library/collections.html#collections.Counter': 'collections.Counter', 'library/bisect.html': 'bisect',
        'library/datetime.html#date-objects': 'date objects', 'library/datetime.html#datetime.date.toordinal': 'date.toordinal()',
        'library/datetime.html#datetime.date.weekday': 'date.weekday()', 'library/calendar.html#calendar.isleap': 'calendar.isleap()',
        'library/calendar.html#calendar.monthrange': 'calendar.monthrange()', 'library/statistics.html#statistics.mean': 'statistics.mean()',
        'library/statistics.html#statistics.median': 'statistics.median()', 'library/statistics.html#statistics.geometric_mean': 'statistics.geometric_mean()',
        'library/os.path.html#os.path.exists': 'os.path.exists()', 'library/collections.html#deque-objects': 'deque objects',
        'library/heapq.html': 'heapq: Heap queue algorithm', 'tutorial/controlflow.html#else-clauses-on-loops': 'else Clauses on Loops',
        'tutorial/index.html': 'The Python Tutorial', 'builtins/functions.html': 'Built-in Functions', 'library/index.html': 'The Python Standard Library',
        'tutorial/introduction.html#first-steps-towards-programming': 'First Steps Towards Programming', 'tutorial/introduction.html#numbers': 'Numbers',
        'tutorial/introduction.html#text': 'Text', 'tutorial/introduction.html#lists': 'Lists',
        'tutorial/controlflow.html#if-statements': 'if Statements', 'tutorial/controlflow.html#for-statements': 'for Statements',
        'tutorial/controlflow.html#the-range-function': 'The range() Function', 'tutorial/controlflow.html#break-and-continue-statements': 'break and continue Statements',
        'tutorial/controlflow.html#defining-functions': 'Defining Functions',
        'tutorial/datastructures.html#more-on-lists': 'More on Lists', 'tutorial/datastructures.html#the-del-statement': 'The del Statement',
        'tutorial/datastructures.html#list-comprehensions': 'List Comprehensions', 'tutorial/datastructures.html#nested-list-comprehensions': 'Nested List Comprehensions',
        'tutorial/datastructures.html#tuples-and-sequences': 'Tuples and Sequences', 'tutorial/datastructures.html#sets': 'Sets',
        'tutorial/datastructures.html#dictionaries': 'Dictionaries', 'tutorial/datastructures.html#looping-techniques': 'Looping Techniques',
        'tutorial/datastructures.html#comparing-sequences-and-other-types': 'Comparing Sequences and Other Types',
        'tutorial/inputoutput.html#formatted-string-literals': 'Formatted String Literals', 'tutorial/inputoutput.html#reading-and-writing-files': 'Reading and Writing Files',
        'tutorial/errors.html#raising-exceptions': 'Raising Exceptions', 'tutorial/errors.html#handling-exceptions': 'Handling Exceptions',
        'tutorial/classes.html#a-first-look-at-classes': 'A First Look at Classes', 'tutorial/classes.html#generators': 'Generators',
        'tutorial/floatingpoint.html': 'Floating-Point Arithmetic: Issues and Limitations',
        'reference/expressions.html#comparisons': 'Comparisons', 'reference/expressions.html#the-power-operator': 'The power operator',
        'reference/expressions.html#binary-arithmetic-operations': 'Binary arithmetic operations',
        'reference/simple_stmts.html#augmented-assignment-statements': 'Augmented assignment statements',
        'reference/compound_stmts.html#the-while-statement': 'The while statement', 'reference/datamodel.html#object.__str__': 'object.__str__()',
        'reference/datamodel.html#emulating-numeric-types': 'Emulating numeric types',
        'howto/sorting.html': 'Sorting Techniques', 'howto/sorting.html#key-functions': 'Key Functions',
        'howto/sorting.html#sort-stability-and-complex-sorts': 'Sort Stability and Complex Sorts',
        'faq/programming.html#why-does-22-10-return-3': 'Why does -22 // 10 return -3?',
        'faq/programming.html#how-do-i-create-a-multidimensional-list': 'How do I create a multidimensional list?',
        'faq/programming.html#why-did-changing-list-y-also-change-list-x': 'Why did changing list ‘y’ also change list ‘x’?',
        'faq/programming.html#how-do-i-write-a-function-with-output-parameters-call-by-reference': 'How do I write a function with output parameters?',
    },
    'rp': {
        'python-input-output': 'Basic Input and Output in Python', 'convert-python-string-to-int': 'How to Convert a Python String to int',
        'python-split-string': 'How to Split a String in Python', 'python-print': 'Your Guide to the Python print() Function',
        'python-variables': 'Variables in Python: Usage and Best Practices', 'python-conditional-statements': 'Conditional Statements in Python',
        'python-operators-expressions': 'Operators and Expressions in Python', 'python-control-flow': 'Control Flow Structures in Python',
        'python-boolean': 'Python Booleans: Use Truth Values in Your Code', 'python-and-operator': 'Using the “and” Boolean Operator in Python',
        'python-modulo-operator': 'Python Modulo Operator (%): How to Use Mod in Python', 'python-numbers': 'Numbers in Python',
        'python-rounding': 'How to Round Numbers in Python', 'python-while-loop': 'Python while Loops: Repeating Tasks Conditionally',
        'python-break': 'How to Exit Loops Early With the Python break Keyword', 'python-continue': 'Skip Ahead in Loops With Python’s continue Keyword',
        'python-for-loop': 'Python for Loops: The Pythonic Way', 'python-range': 'Python range(): Represent Numerical Ranges',
        'nested-loops-python': 'Nested Loops in Python', 'python-sum-function': 'Python’s sum(): The Pythonic Way to Sum Values',
        'defining-your-own-python-function': 'Defining Your Own Python Function', 'python-recursion': 'Recursion in Python: An Introduction',
        'python-thinking-recursively': 'Thinking Recursively in Python', 'fibonacci-sequence-python': 'A Python Guide to the Fibonacci Sequence',
        'python-strings': 'Strings and Character Data in Python', 'python-join-string': 'How to Join Strings in Python',
        'python-encodings-guide': 'Unicode & Character Encodings in Python: A Painless Guide',
        'python-f-strings': 'Python’s F-String for String Interpolation and Formatting', 'python-list': 'Python’s list Data Type: A Deep Dive With Examples',
        'list-comprehension-python': 'Python List Comprehension: Tutorial With Examples',
        'python-min-and-max': 'Python’s min() and max(): Find Smallest and Largest Values', 'any-python': 'How to Use any() in Python',
        'python-all': 'Python’s all(): Check Your Iterables for Truthiness', 'python-sort': 'How to Use sorted() and .sort() in Python',
        'python-enumerate': 'Python enumerate(): Simplify Loops That Need Counters', 'python-zip-function': 'Using the Python zip() Function for Parallel Iteration',
        'python-dicts': 'Dictionaries in Python', 'python-counter': 'Python’s Counter: Count Items and Find the Most Common', 'python-sets': 'Sets in Python',
        'python-tuple': 'Python’s tuple Data Type: A Deep Dive With Examples', 'python-raise-exception': 'Python’s raise: Effectively Raising Exceptions in Your Code',
        'python-exceptions': 'Python Exceptions: An Introduction', 'null-in-python': 'Null in Python: Understanding Python’s NoneType Object',
        'python-classes': 'Python Classes: The Power of Object-Oriented Programming', 'python-data-classes': 'Python Dataclasses: Write Cleaner Classes With Less Code',
        'python-repr-vs-str': 'When Should You Use .__repr__() vs .__str__() in Python?',
        'operator-function-overloading': 'Operator and Function Overloading in Custom Python Classes',
        'python-fractions': 'Representing Rational Numbers With Python Fractions', 'python-math-module': 'The Python math Module: Everything You Need to Know',
        'python-square-root-function': 'The Python Square Root Function', 'python-absolute-value': 'How to Find an Absolute Value in Python',
        'python-datetime': 'Using Python datetime to Work With Dates and Times', 'introduction-to-python-generators': 'How to Use Generators and yield in Python',
        'read-write-files-python': 'Reading and Writing Files in Python (Guide)', 'python-complex-numbers': 'Simplify Complex Numbers With Python',
        'python-bitwise-operators': 'Bitwise Operators in Python', 'python-copy': 'How to Copy Objects in Python: Shallow vs Deep Copy Explained',
        'pointers-in-python': 'Pointers in Python: What’s the Point?', 'python-pass-by-reference': 'Pass by Reference in Python: Background and Best Practices',
        'python-data-types': 'Basic Data Types in Python: A Quick Exploration', 'python-itertools': 'Python itertools By Example',
        'binary-search-python': 'How to Do a Binary Search in Python', 'sorting-algorithms-python': 'Sorting Algorithms in Python',
        'python-reverse-list': 'Reverse Python Lists: Beyond .reverse() and reversed()', 'reverse-string-python': 'Reverse Strings in Python: reversed(), Slicing, and More',
        'linked-lists-python': 'Linked Lists in Python: An Introduction', 'python-deque': 'Python’s deque: Implement Efficient Queues and Stacks',
    },
    'mf': {
        'numbers/division-remainder.html': 'Division and Remainders', 'exponent.html': 'Exponents', 'algebra/negative-exponents.html': 'Negative Exponents',
        'sets/function-floor-ceiling.html': 'Floor and Ceiling Functions', 'rounding-numbers.html': 'Rounding Numbers', 'square-root.html': 'Squares and Square Roots',
        'numbers/absolute-value.html': 'Absolute Value', 'fractions.html': 'Fractions', 'numbers/complex-numbers.html': 'Complex Numbers',
        'algebra/complex-number-multiply.html': 'Complex Number Multiplication', 'binary-number-system.html': 'Binary Number System',
        'numbers/even-odd.html': 'Even and Odd Numbers', 'divisibility-rules.html': 'Divisibility Rules', 'place-value.html': 'Place Value',
        'definitions/palindrome.html': 'Palindrome Definition', 'algebra/sequences-sums-arithmetic.html': 'Arithmetic Sequences and Sums',
        'algebra/sequences-sums-geometric.html': 'Geometric Sequences and Sums', 'algebra/triangular-numbers.html': 'Triangular Number Sequence',
        'algebra/infinite-series.html': 'Infinite Series', 'numbers/factorial.html': 'Factorial Function', 'algebra/taylor-series.html': 'Taylor Series',
        'numbers/factors-multiples.html': 'Factors and Multiples', 'prime-composite-number.html': 'Prime Numbers and Composite Numbers',
        'greatest-common-factor.html': 'Greatest Common Factor', 'least-common-multiple.html': 'Least Common Multiple',
        'definitions/perfect-number.html': 'Perfect Number Definition', 'algebra/linear-equations.html': 'Linear Equations',
        'algebra/quadratic-equation.html': 'Quadratic Equations', 'algebra/polynomials-solving.html': 'Solving Polynomials',
        'algebra/systems-linear-equations.html': 'Systems of Linear Equations', 'geometry/triangle-inequality-theorem.html': 'Triangle Inequality Theorem',
        'triangle.html': 'Triangles', 'geometry/herons-formula.html': 'Heron\'s Formula', 'geometry/triangle-centers.html': 'Triangle Centers',
        'geometry/circle.html': 'Circle', 'geometry/circle-area.html': 'Area of a Circle', 'geometry/sphere.html': 'Sphere',
        'algebra/distance-2-points.html': 'Distance Between 2 Points', 'data/cartesian-coordinates.html': 'Cartesian Coordinates',
        'geometry/reflection.html': 'Reflection', 'equation_of_line.html': 'Equation of a Straight Line', 'sets/intervals.html': 'Intervals',
        'sets/functions-piecewise.html': 'Piecewise Functions', 'leap-years.html': 'Leap Years', 'numbers/nth-root.html': 'nth Root',
        'numbers/cube-root.html': 'Cubes and Cube Roots', 'sine-cosine-tangent.html': 'Sine, Cosine, Tangent', 'geometry/radians.html': 'Radians',
        'numbers/fibonacci-sequence.html': 'Fibonacci Sequence', 'algebra/polynomials.html': 'Polynomials',
        'algebra/polynomials-adding-subtracting.html': 'Adding and Subtracting Polynomials', 'algebra/polynomials-multiplying.html': 'Multiplying Polynomials',
        'algebra/polynomials-division-long.html': 'Polynomials - Long Division', 'calculus/derivatives-introduction.html': 'Introduction to Derivatives',
        'calculus/derivatives-rules.html': 'Derivative Rules', 'combinatorics/combinations-permutations.html': 'Combinations and Permutations',
        'data/probability.html': 'Probability', 'algebra/matrix-introduction.html': 'Matrices', 'algebra/matrix-multiplying.html': 'How to Multiply Matrices',
        'algebra/matrix-determinant.html': 'Determinant of a Matrix', 'algebra/matrix-inverse.html': 'Inverse of a Matrix', 'algebra/matrix-types.html': 'Types of Matrix',
        'mean.html': 'How to Find the Mean', 'numbers/geometric-mean.html': 'Geometric Mean', 'median.html': 'How to Find the Median Value',
        'fractions_addition.html': 'Adding Fractions', 'fractions_multiplication.html': 'Multiplying Fractions', 'fractions_division.html': 'Dividing Fractions',
        'simplifying-fractions.html': 'Simplifying Fractions', 'mixed-fractions.html': 'Mixed Fractions', 'comparing-fractions.html': 'Comparing Fractions',
        'percentage.html': 'Introduction to Percents', 'money/compound-interest.html': 'Compound Interest', 'games/towerofhanoi.html': 'Play Tower of Hanoi Game',
        'prime-factorization.html': 'Prime Factorization', 'pascals-triangle.html': 'Pascal\'s Triangle', 'pythagoras.html': 'Pythagorean Theorem',
        'pythagorean_triples.html': 'Pythagorean Triples', 'numbers/modulo.html': 'Modulo Operation', 'definitions/coprime.html': 'Coprime Definition',
    },
    'cp': {
        'algebra/euclid-algorithm.html': 'Euclidean algorithm for computing the greatest common divisor', 'algebra/primality_tests.html': 'Primality tests',
        'algebra/sieve-of-eratosthenes.html': 'Sieve of Eratosthenes', 'algebra/binary-exp.html': 'Binary Exponentiation',
        'algebra/chinese-remainder-theorem.html': 'Chinese Remainder Theorem', 'num_methods/binary_search.html': 'Binary Search',
        'dynamic_programming/intro-to-dp.html': 'Introduction to Dynamic Programming', 'dynamic_programming/zero_matrix.html': 'Finding the largest zero submatrix',
        'linear_algebra/determinant-gauss.html': 'Gauss & Determinant', 'linear_algebra/linear-system-gauss.html': 'Gauss & System of Linear Equations',
        'others/maximum_average_segment.html': 'Search the subsegment with the maximum/minimum sum', 'geometry/oriented-triangle-area.html': 'Oriented area of a triangle',
        'algebra/divisors.html': 'Number of divisors / sum of divisors', 'string/prefix-function.html': 'Prefix function - Knuth-Morris-Pratt',
        'algebra/phi-function.html': 'Euler\'s totient function', 'algebra/factorization.html': 'Integer factorization',
        'algebra/factorial-divisors.html': 'Finding Power of Factorial Divisor', 'others/josephus_problem.html': 'Josephus problem',
        'geometry/length-of-segments-union.html': 'Length of the union of segments', 'others/tortoise_and_hare.html': 'Tortoise and Hare Algorithm',
        'string/manacher.html': 'Manacher\'s Algorithm - Finding all sub-palindromes in O(N)',
    },
    'vg': {'sorting': 'Sorting', 'list': 'Linked List', 'bst': 'Binary Search Tree', 'recursion': 'Recursion Tree', 'array': 'Array'},
    'vn': {
        '': 'VNOI Wiki',
        'algo/algebra/euclid': 'Thuật toán Euclid', 'algo/math/divisors': 'Số các ước và Tổng các ước', 'algo/algebra/prime_sieve': 'Sàng nguyên tố',
        'algo/math/modulo': 'Modulo cơ bản', 'algo/basic/binary-search': 'Tìm kiếm nhị phân', 'algo/basic/backtracking': 'Đệ quy và Thuật toán quay lui',
        'algo/basic/sorting': 'Thuật toán sắp xếp', 'algo/basic/two-pointers': 'Kĩ thuật hai con trỏ',
        'algo/data-structures/prefix-sum-and-difference-array': 'Mảng cộng dồn và mảng hiệu', 'algo/dp/basic-dynamic-programming-1': 'Quy hoạch động cơ bản (Phần 1)',
        'algo/math/integer-factorization': 'Phân tích thừa số nguyên tố', 'algo/basic/computational-complexity': 'Độ phức tạp thời gian',
    },
    'mw': {
        'NestedRadical.html': 'Nested Radical', 'Circle-CircleIntersection.html': 'Circle-Circle Intersection', 'PerfectNumber.html': 'Perfect Number',
        'MagicSquare.html': 'Magic Square', 'TelescopingSum.html': 'Telescoping Sum', 'Sphere-SphereIntersection.html': 'Sphere-Sphere Intersection',
        'TriangleInterior.html': 'Triangle Interior', 'PowerSum.html': 'Power Sum',
    },
    'us': {
        'bronze/simulation': 'Simulation', 'bronze/intro-complete': 'Basic Complete Search', 'bronze/time-comp': 'Time Complexity',
        'silver/two-pointers': 'Two Pointers', 'silver/binary-search': 'Binary Search',
    },
}

# Pages that always help, below the lessons of every exercise.
MORE = ['py:tutorial/index.html', 'py:builtins/functions.html', 'py:library/index.html', 'vn:']


def link(s):
    'site, rest of the address, title'
    site, path = s.split(':', 1)
    return site, path + ('/' if site == 'rp' else ''), path if site in ('we', 'wv') else TITLES[site][path]


CARDS = {}


def card(k, group, ten, tvi, en, vi, code, links):
    assert k not in CARDS, k
    CARDS[k] = (group, ten, tvi, en, vi, code, links.split(' | '))


# ===================== Python =====================
card('input', 'p', 'Reading input: input() and int()', 'Đọc dữ liệu: input() và int()',
     '<code>input()</code> reads one line and gives it back as text, even when you type a number. <code>int()</code> turns that text into a whole number, so that you can calculate with it. If the text is no whole number, <code>int()</code> stops the program with an error.',
     '<code>input()</code> đọc một dòng và trả về dạng chữ, kể cả khi bạn gõ một con số. <code>int()</code> đổi đoạn chữ đó thành số nguyên để bạn tính toán được. Nếu đoạn chữ không phải là số nguyên, <code>int()</code> dừng chương trình và báo lỗi.',
     r'''
text = "42"  # input() gives you text like this
n = int(text)
print(text * 2)  # the text twice
print(n * 2)  # the number times 2
''', 'py:builtins/functions.html#input | rp:python-input-output | rp:convert-python-string-to-int')
card('split', 'p', 'Several numbers on one line', 'Nhiều số trên một dòng',
     '<code>split()</code> cuts a line into pieces wherever there is a space. <code>map(int, …)</code> then turns every piece into a number.',
     '<code>split()</code> cắt một dòng thành từng mẩu ở những chỗ có dấu cách. Sau đó <code>map(int, …)</code> đổi từng mẩu thành số.',
     r'''
line = "3 -1 8"
print(line.split())
a, b, c = map(int, line.split())
print(a + b + c)
''', 'py:builtins/stdtypes.html#str.split | rp:python-split-string')
card('stdin', 'p', 'Reading all the input at once', 'Đọc tất cả dữ liệu một lần',
     '<code>sys.stdin.read()</code> gives you the whole input as one text, and <code>split()</code> cuts it at spaces and at line breaks. So it does not matter whether the numbers stand on one line or on several.',
     '<code>sys.stdin.read()</code> trả về toàn bộ dữ liệu vào dưới dạng một đoạn chữ, còn <code>split()</code> cắt đoạn đó ở dấu cách và chỗ xuống dòng. Vì vậy các số nằm trên một dòng hay nhiều dòng đều được.',
     r'''
text = "3\n10 20\n30"  # sys.stdin.read() could give you this
data = text.split()
n = int(data[0])
print(data)
print(list(map(int, data[1:n + 1])))
''', 'py:library/sys.html#sys.stdin | py:builtins/stdtypes.html#str.split | rp:python-split-string')
card('print', 'p', 'Printing: print(), sep and end', 'In ra màn hình: print(), sep và end',
     '<code>print()</code> puts a space between the values and starts a new line at the end. <code>sep</code> and <code>end</code> change that. A star in front of a list prints its items one by one.',
     '<code>print()</code> đặt một dấu cách giữa các giá trị và xuống dòng ở cuối. <code>sep</code> và <code>end</code> thay đổi điều đó. Dấu sao trước một danh sách sẽ in từng phần tử của nó.',
     r'''
print(3, 5, 8)
print(3, 5, 8, sep=", ")
print("A", end="-")
print("B")
print(*[1, 2, 3])
''', 'py:builtins/functions.html#print | rp:python-print')
card('vars', 'p', 'Variables, and swapping two of them', 'Biến và cách đổi chỗ hai biến',
     'A variable is a name for a value. <code>=</code> gives the name a new value, and <code>a, b = b, a</code> swaps two values in one step.',
     'Biến là cái tên đặt cho một giá trị. Dấu <code>=</code> gán giá trị mới cho tên đó, còn <code>a, b = b, a</code> đổi chỗ hai giá trị trong một bước.',
     r'''
coins = 5
coins = coins + 2  # the same as  coins += 2
print(coins)
left, right = "cat", "dog"
left, right = right, left
print(left, right)
''', 'rp:python-variables | py:tutorial/introduction.html#first-steps-towards-programming | wv:Biến (khoa học máy tính)')
card('if', 'p', 'Choosing with if, elif and else', 'Rẽ nhánh với if, elif và else',
     'Python checks the conditions from top to bottom and runs only the first block whose condition is true. <code>else</code> catches everything that is left.',
     'Python kiểm tra các điều kiện từ trên xuống dưới và chỉ chạy khối đầu tiên có điều kiện đúng. <code>else</code> nhận tất cả những trường hợp còn lại.',
     r'''
degrees = 31
if degrees >= 35:
    print("very hot")
elif degrees >= 25:
    print("warm")
else:
    print("cool")
''', 'py:tutorial/controlflow.html#if-statements | rp:python-conditional-statements | wv:Điều kiện (lập trình máy tính)')
card('order', 'p', 'The order of the checks matters', 'Thứ tự kiểm tra rất quan trọng',
     'Only the first true condition counts. So put the strictest check first; otherwise an easier one above it catches the value too early.',
     'Chỉ điều kiện đúng đầu tiên được chạy. Vì vậy hãy đặt điều kiện chặt nhất lên trước, nếu không một điều kiện dễ hơn ở phía trên sẽ nhận giá trị đó quá sớm.',
     r'''
length = 1000
if length >= 10:
    print("at least 10")  # this line runs,
elif length >= 100:
    print("at least 100")  # so this one never does
''', 'rp:python-conditional-statements | py:tutorial/controlflow.html#if-statements | rp:python-control-flow')
card('compare', 'p', 'Comparing values', 'So sánh các giá trị',
     'A comparison is either <code>True</code> or <code>False</code>. Use <code>==</code> to ask whether two values are equal, because a single <code>=</code> stores a value. Comparisons can be chained, just as in math.',
     'Một phép so sánh cho kết quả <code>True</code> (đúng) hoặc <code>False</code> (sai). Dùng <code>==</code> để hỏi hai giá trị có bằng nhau không, vì một dấu <code>=</code> là phép gán. Có thể viết nối các phép so sánh như trong toán học.',
     r'''
x = 7
print(x > 5, x == 5, x != 5)
print(1 <= x <= 10)
print(7 < x < 10)
''', 'py:reference/expressions.html#comparisons | rp:python-operators-expressions')
card('logic', 'p', 'and, or, not', 'Nối điều kiện: and, or, not',
     '<code>and</code> is true only when both sides are true. <code>or</code> is true when at least one side is. <code>not</code> turns the answer around. <code>and</code> is worked out before <code>or</code>, so use brackets when you mix them.',
     '<code>and</code> chỉ đúng khi cả hai vế đều đúng. <code>or</code> đúng khi có ít nhất một vế đúng. <code>not</code> đảo ngược kết quả. <code>and</code> được tính trước <code>or</code>, nên hãy dùng ngoặc khi viết chung.',
     r'''
age = 15
ticket = False
print(age >= 12 and ticket)
print(age >= 12 or ticket)
print(not ticket)
print((age < 6 or age > 60) and not ticket)
''', 'py:builtins/stdtypes.html#boolean-operations-and-or-not | rp:python-boolean | rp:python-and-operator | wv:Bảng chân trị')
card('divmod', 'p', 'Whole division // and the remainder %', 'Chia lấy phần nguyên // và phần dư %',
     '<code>//</code> says how many times the divisor fits, and <code>%</code> says how much is left over. A single <code>/</code> always gives a decimal number.',
     '<code>//</code> cho biết số bị chia chứa được bao nhiêu lần số chia, còn <code>%</code> cho biết còn dư bao nhiêu. Phép <code>/</code> luôn cho số thập phân.',
     r'''
print(17 / 5)
print(17 // 5, 17 % 5)
print(divmod(17, 5))
print(3 * 5 + 2)
''', 'rp:python-modulo-operator | py:tutorial/introduction.html#numbers | mf:numbers/division-remainder.html | wv:Phép chia có dư')
card('negmod', 'p', '// and % with negative numbers', '// và % với số âm',
     'Python rounds <code>//</code> down, so the remainder of a division by a positive number is never negative. Many other languages do this differently. Take <code>abs()</code> first when you want the digits of a negative number.',
     'Python làm tròn <code>//</code> xuống, nên phần dư khi chia cho một số dương không bao giờ âm. Nhiều ngôn ngữ khác làm khác đi. Hãy lấy <code>abs()</code> trước khi muốn tách chữ số của một số âm.',
     r'''
print(-7 // 3, -7 % 3)
print(7 // 3, 7 % 3)
print(abs(-7) % 3)
''', 'py:faq/programming.html#why-does-22-10-return-3 | py:reference/expressions.html#binary-arithmetic-operations | rp:python-modulo-operator')
card('power', 'p', 'Powers with **', 'Lũy thừa với **',
     '<code>2 ** 3</code> means 2 · 2 · 2, and any number to the power 0 is 1. Put a negative number in brackets: without them the minus sign comes last.',
     '<code>2 ** 3</code> nghĩa là 2 · 2 · 2, và số nào lũy thừa 0 cũng bằng 1. Số âm phải đặt trong ngoặc, nếu không dấu trừ được tính sau cùng.',
     r'''
print(2 ** 10)
print((-3) ** 2, -3 ** 2)
print(7 ** 0)
''', 'py:reference/expressions.html#the-power-operator | mf:exponent.html | wv:Lũy thừa')
card('negexp', 'm', 'Negative powers', 'Lũy thừa với số mũ âm',
     'A negative power means “one divided by”: 2<sup>−3</sup> is 1 ÷ 2<sup>3</sup>. Zero has no negative powers, because nobody can divide by 0.',
     'Số mũ âm nghĩa là “một chia cho”: 2<sup>−3</sup> là 1 ÷ 2<sup>3</sup>. Số 0 không có lũy thừa với số mũ âm, vì không thể chia cho 0.',
     r'''
print(2 ** -3, 1 / 2 ** 3)
print(10 ** -2)
''', 'mf:algebra/negative-exponents.html | py:reference/expressions.html#the-power-operator | wv:Lũy thừa')
card('bigint', 'p', 'Whole numbers of any size', 'Số nguyên lớn bao nhiêu cũng được',
     'In many languages a whole number overflows after 32 or 64 bits. Python’s <code>int</code> simply grows. Decimal numbers do not: a <code>float</code> keeps only about 16 digits. So stay with <code>//</code>, <code>%</code> and <code>*</code> when an answer can be huge.',
     'Ở nhiều ngôn ngữ, số nguyên bị tràn khi vượt quá 32 hoặc 64 bit. Kiểu <code>int</code> của Python thì cứ lớn dần lên. Số thập phân thì không: <code>float</code> chỉ giữ khoảng 16 chữ số. Vì vậy hãy dùng <code>//</code>, <code>%</code> và <code>*</code> khi kết quả có thể rất lớn.',
     r'''
print(2 ** 64 + 1)
print(10 ** 17 + 1)
print(int(1e17 + 1))  # the float has lost the 1
''', 'py:builtins/stdtypes.html#numeric-types-int-float-complex | rp:python-numbers | wv:Tràn số nguyên')
card('float', 'p', 'Why 0.1 + 0.2 is not exactly 0.3', 'Vì sao 0.1 + 0.2 không đúng bằng 0.3',
     'The computer stores decimal numbers in binary, and most of them only approximately. Do not compare them with <code>==</code>: check whether the difference is tiny.',
     'Máy tính lưu số thập phân ở hệ nhị phân, và phần lớn chỉ là gần đúng. Đừng so sánh chúng bằng <code>==</code>: hãy kiểm tra xem hiệu của chúng có rất nhỏ không.',
     r'''
import math
total = 0.1 + 0.2
print(total)
print(total == 0.3)
print(math.isclose(total, 0.3))
print(abs(total - 0.3) < 1e-9)
''', 'py:tutorial/floatingpoint.html | rp:python-numbers | py:library/math.html#math.isclose | wv:Số thực dấu phẩy động')
card('infnan', 'p', 'inf and nan: floats that are no numbers', 'inf và nan: những số thực không phải là số',
     '<code>float()</code> also accepts <code>"inf"</code> and <code>"nan"</code>, and a number that is too big becomes <code>inf</code>. <code>math.isfinite()</code> tells you whether you really got an ordinary number.',
     '<code>float()</code> cũng nhận <code>"inf"</code> và <code>"nan"</code>, còn số quá lớn sẽ thành <code>inf</code>. <code>math.isfinite()</code> cho biết bạn có thật sự nhận được một số bình thường hay không.',
     r'''
import math
for text in ("2.5", "1e400", "nan"):
    x = float(text)
    print(x, math.isfinite(x))
''', 'py:library/math.html#math.isfinite | py:builtins/functions.html#float | rp:python-math-module')
card('round', 'p', 'Rounding: round(), floor and ceil', 'Làm tròn: round(), floor và ceil',
     '<code>math.floor()</code> rounds down and <code>math.ceil()</code> rounds up, also below zero. <code>round()</code> goes to the nearest number, and a half goes to the even neighbor.',
     '<code>math.floor()</code> làm tròn xuống, <code>math.ceil()</code> làm tròn lên, kể cả với số âm. <code>round()</code> làm tròn tới số gần nhất, riêng phần nửa (.5) thì về số chẵn bên cạnh.',
     r'''
import math
print(math.floor(2.7), math.ceil(2.1))
print(math.floor(-2.5), math.ceil(-2.5))
print(round(2.5), round(3.5))
print(round(3.14159, 2))
''', 'rp:python-rounding | py:builtins/functions.html#round | mf:sets/function-floor-ceiling.html | wv:Phần nguyên')
card('ceildiv', 'm', 'Sharing out: when something is left over', 'Chia nhóm: khi còn dư',
     'If 17 things go into boxes of 5, three boxes are full and 2 things are left over, so you need one more box. When nothing is left over, you do not. With giant numbers, work with <code>//</code> and <code>%</code>: the decimal numbers of <code>/</code> are not exact.',
     'Nếu xếp 17 món vào các hộp 5 món thì được ba hộp đầy và dư 2 món, nên cần thêm một hộp nữa. Nếu không dư thì không cần. Với số rất lớn, hãy dùng <code>//</code> và <code>%</code>, vì số thập phân của phép <code>/</code> không chính xác.',
     r'''
print(17 // 5, 17 % 5)  # 2 are left over
print(15 // 5, 15 % 5)  # nothing is left over
''', 'mf:numbers/division-remainder.html | py:library/math.html#math.ceil | wv:Phép chia có dư')
card('while', 'p', 'Repeating with while', 'Lặp lại với while',
     'A <code>while</code> loop repeats as long as its condition is true. Something inside the loop must change, or it never ends.',
     'Vòng lặp <code>while</code> lặp lại chừng nào điều kiện còn đúng. Bên trong phải có thứ gì đó thay đổi, nếu không vòng lặp sẽ chạy mãi.',
     r'''
water = 100
days = 0
while water > 10:
    water = water // 2  # every day half of it is gone
    days += 1
print(days, water)
''', 'rp:python-while-loop | py:reference/compound_stmts.html#the-while-statement')
card('break', 'p', 'Leaving a loop early: break and continue', 'Thoát vòng lặp sớm: break và continue',
     '<code>break</code> stops the whole loop at once. <code>continue</code> only skips the rest of this round and goes on with the next one.',
     '<code>break</code> dừng cả vòng lặp ngay lập tức. <code>continue</code> chỉ bỏ qua phần còn lại của lượt này rồi sang lượt tiếp theo.',
     r'''
for word in ["sun", "", "moon", "planet", "star"]:
    if word == "":
        continue
    if len(word) > 5:
        print("found", word)
        break
    print("too short:", word)
''', 'rp:python-break | rp:python-continue | py:tutorial/controlflow.html#break-and-continue-statements')
card('for', 'p', 'Repeating with for and range()', 'Lặp lại với for và range()',
     '<code>range(a, b)</code> counts from <i>a</i> up to, but not including, <i>b</i>. A third number is the step, and a negative step counts down.',
     '<code>range(a, b)</code> đếm từ <i>a</i> đến trước <i>b</i>, không lấy <i>b</i>. Số thứ ba là bước nhảy, bước âm thì đếm lùi.',
     r'''
for i in range(3):
    print("lap", i)
print(list(range(2, 6)))
print(list(range(10, 0, -4)))
''', 'rp:python-for-loop | rp:python-range | py:tutorial/controlflow.html#the-range-function')
card('nested', 'p', 'A loop inside a loop', 'Vòng lặp trong vòng lặp',
     'For every round of the outer loop, the inner loop runs from start to end. That is how you visit all the cells of a grid, or all pairs.',
     'Cứ mỗi lượt của vòng ngoài, vòng trong chạy từ đầu đến cuối. Đó là cách đi qua mọi ô của một bảng, hoặc mọi cặp.',
     r'''
for row in range(1, 3):
    for seat in "ABC":
        print(str(row) + seat, end=" ")
    print()
''', 'rp:nested-loops-python | py:tutorial/controlflow.html#for-statements')
card('accum', 'p', 'Adding up in a loop', 'Cộng dồn trong vòng lặp',
     'Start a sum at 0 and a product at 1, then let every round add or multiply one more number. A product that starts at 0 would stay 0 for ever.',
     'Bắt đầu tổng từ 0 và tích từ 1, rồi mỗi lượt cộng hoặc nhân thêm một số. Nếu tích bắt đầu từ 0 thì nó sẽ mãi bằng 0.',
     r'''
total = 0
product = 1
for price in [4, 10, 2]:
    total += price
    product *= price
print(total, product)
''', 'rp:python-for-loop | py:tutorial/controlflow.html#for-statements | wv:Phép lấy tổng')
card('term', 'a', 'The next term from the last one', 'Tính số hạng sau từ số hạng trước',
     'Many series contain powers or factorials. Do not work them out from the beginning every time: the next one is the last one times one more factor.',
     'Nhiều tổng có lũy thừa hoặc giai thừa. Đừng tính lại chúng từ đầu ở mỗi bước: số sau bằng số trước nhân thêm một thừa số.',
     r'''
power = 1
for i in range(1, 5):
    power *= 3           # 3, 9, 27, 81
    print(i, power)
''', 'rp:python-for-loop | py:reference/simple_stmts.html#augmented-assignment-statements | wv:Dãy (toán học)')
card('altern', 'm', 'Signs that take turns: + − + −', 'Dấu luân phiên: + − + −',
     'Keep the sign in a variable and turn it around in every round. <code>(-1) ** i</code> does the same: it is 1 for even <i>i</i> and −1 for odd <i>i</i>.',
     'Giữ dấu trong một biến và đảo dấu ở mỗi lượt. <code>(-1) ** i</code> cũng làm được: bằng 1 khi <i>i</i> chẵn và −1 khi <i>i</i> lẻ.',
     r'''
sign = 1
for i in range(4):
    print(sign * 10, (-1) ** i)
    sign = -sign
''', 'we:Alternating series | mf:algebra/infinite-series.html | py:reference/expressions.html#the-power-operator')
card('func', 'p', 'Writing your own function', 'Tự viết hàm',
     '<code>def</code> gives a name to a piece of work. The values in brackets go in, and <code>return</code> hands the answer back.',
     '<code>def</code> đặt tên cho một phần việc. Các giá trị trong ngoặc được đưa vào, và <code>return</code> trả kết quả về.',
     r'''
def price(tickets, each):
    if tickets >= 10:
        each -= 1  # cheaper for groups
    return tickets * each

print(price(2, 5))
print(price(10, 5))
''', 'py:tutorial/controlflow.html#defining-functions | rp:defining-your-own-python-function | wv:Chương trình con')
card('rec', 'p', 'Recursion: a function that calls itself', 'Đệ quy: hàm gọi lại chính nó',
     'A recursive function solves a smaller version of the same task. It needs a simplest case that stops, and every call must come closer to it.',
     'Hàm đệ quy giải một phiên bản nhỏ hơn của chính bài toán đó. Nó cần một trường hợp đơn giản nhất để dừng, và mỗi lần gọi phải tiến gần hơn tới trường hợp đó.',
     r'''
def countdown(n):
    if n == 0:
        print("go!")  # the simplest case: stop
        return
    print(n)
    countdown(n - 1)  # the same job, one smaller

countdown(3)
''', 'rp:python-recursion | rp:python-thinking-recursively | vg:recursion | wv:Đệ quy (tin học)')
card('reclimit', 'p', 'How deep may a function call itself?', 'Hàm được gọi lồng nhau sâu bao nhiêu?',
     'Python stops with a <code>RecursionError</code> after about 1000 calls inside each other. <code>sys.setrecursionlimit()</code> raises that limit. Halving a task needs far fewer calls than taking away one at a time.',
     'Python dừng với lỗi <code>RecursionError</code> sau khoảng 1000 lần gọi lồng nhau. <code>sys.setrecursionlimit()</code> nâng giới hạn đó. Chia đôi bài toán cần ít lần gọi hơn nhiều so với bớt từng đơn vị.',
     r'''
def halvings(n):
    return 0 if n <= 1 else 1 + halvings(n // 2)

print(halvings(1000))
print(halvings(10 ** 18))
''', 'py:library/sys.html#sys.setrecursionlimit | py:builtins/exceptions.html#RecursionError | rp:python-recursion')
card('memo', 'a', 'Remembering answers with @cache', 'Ghi nhớ kết quả với @cache',
     'If a recursive function asks the same question again and again, let Python remember the answers. <code>@cache</code> above the function does exactly that.',
     'Nếu hàm đệ quy cứ hỏi đi hỏi lại cùng một câu, hãy để Python ghi nhớ câu trả lời. <code>@cache</code> đặt phía trên hàm làm đúng việc đó.',
     r'''
from functools import cache

@cache
def ways(stairs):  # climb 1 or 3 stairs at a time
    if stairs < 3:
        return 1
    return ways(stairs - 1) + ways(stairs - 3)

print(ways(10), ways(90))
''', 'py:library/functools.html#functools.cache | rp:fibonacci-sequence-python | we:Memoization')
card('str', 'p', 'Strings: letters with numbers', 'Chuỗi: mỗi ký tự có một số thứ tự',
     'Every character has a position, starting at 0; −1 is the last one. <code>s[a:b]</code> cuts out a piece. A string cannot be changed, so you always build a new one.',
     'Mỗi ký tự có một vị trí, bắt đầu từ 0; −1 là ký tự cuối. <code>s[a:b]</code> cắt ra một đoạn. Chuỗi không sửa được, nên bạn luôn tạo chuỗi mới.',
     r'''
s = "python"
print(len(s), s[0], s[-1])
print(s[1:4], s[:2], s[2:])
print("P" + s[1:])
''', 'py:tutorial/introduction.html#text | rp:python-strings')
card('strmeth', 'p', 'Useful string methods', 'Các phương thức hay dùng của chuỗi',
     'A method is called with a dot after the string. It never changes the string: it gives you a new one, or an answer.',
     'Phương thức được gọi bằng dấu chấm sau chuỗi. Nó không bao giờ sửa chuỗi cũ mà trả về chuỗi mới hoặc một câu trả lời.',
     r'''
s = "  Ha Long Bay "
t = s.strip()
print(t.replace("a", "o"))
print(t.startswith("Ha"), t.isalpha(), t.count("a"))
print("007".isdigit(), "-7".isdigit())
''', 'py:builtins/stdtypes.html#string-methods | rp:python-strings')
card('join', 'p', 'Gluing text together with join()', 'Ghép chữ với join()',
     '<code>", ".join(…)</code> puts the text between all the pieces. The pieces must be strings, so turn numbers into text with <code>str()</code> first.',
     '<code>", ".join(…)</code> đặt đoạn chữ vào giữa các mẩu. Các mẩu phải là chuỗi, nên hãy đổi số thành chữ bằng <code>str()</code> trước.',
     r'''
print("-".join(["red", "green", "blue"]))
print(" < ".join(str(n) for n in [1, 5, 9]))
''', 'py:builtins/stdtypes.html#str.join | rp:python-join-string')
card('ord', 'p', 'Characters are numbers: ord() and chr()', 'Ký tự cũng là số: ord() và chr()',
     'Every character has a code. <code>ord()</code> gives the code and <code>chr()</code> turns a code back into a character. The letters A–Z, the letters a–z and the digits 0–9 each stand in a row.',
     'Mỗi ký tự có một mã số. <code>ord()</code> cho mã đó, còn <code>chr()</code> đổi mã thành ký tự. Các chữ A–Z, a–z và các chữ số 0–9 đều nằm liền nhau.',
     r'''
print(ord("A"), ord("a"), ord("0"))
print(chr(67))
print(ord("e") - ord("a"))  # e is 4 letters after a
''', 'py:builtins/functions.html#ord | rp:python-encodings-guide | wv:ASCII')
card('strcmp', 'p', 'Comparing words', 'So sánh các từ',
     'Python compares text letter by letter, as in a dictionary. But all capital letters come before the small ones, and "10" comes before "9" because 1 comes before 9.',
     'Python so sánh chữ từng ký tự một, giống như trong từ điển. Nhưng mọi chữ hoa đứng trước chữ thường, và "10" đứng trước "9" vì 1 đứng trước 9.',
     r'''
print("apple" < "banana")
print("Zebra" < "apple")
print("10" < "9", 10 < 9)
print("cat" < "cats")
''', 'py:tutorial/datastructures.html#comparing-sequences-and-other-types | rp:python-operators-expressions | we:Lexicographic order')
card('fstr', 'p', 'Nice output with f-strings', 'In đẹp với f-string',
     'An <code>f</code> before the quotes lets you put values in curly brackets. After a colon you say how they should look: <code>:.2f</code> means two decimals, <code>:03d</code> at least three digits with zeros in front.',
     'Chữ <code>f</code> trước dấu nháy cho phép đặt giá trị trong ngoặc nhọn. Sau dấu hai chấm là cách hiển thị: <code>:.2f</code> là hai chữ số thập phân, <code>:03d</code> là ít nhất ba chữ số, thêm số 0 ở trước.',
     r'''
name, price = "Bit", 3.14159
print(f"{name} pays {price:.2f} coins")
print(f"robot {7:03d}")
print(f"[{'left':<8}] [{'right':>8}]")
''', 'py:tutorial/inputoutput.html#formatted-string-literals | rp:python-f-strings')
card('draw', 'p', 'Drawing with characters', 'Vẽ hình bằng ký tự',
     'A number times a string repeats it. So every line of a drawing is “so many spaces, then so many stars”. Write down for each row how many you need, and look for the rule.',
     'Nhân một số với chuỗi sẽ lặp lại chuỗi đó. Vậy mỗi dòng của hình là “bấy nhiêu dấu cách rồi bấy nhiêu dấu sao”. Hãy ghi số lượng của từng dòng rồi tìm quy luật.',
     r'''
print("*" * 5)
print(" " * 2 + "*")
for row in range(3):
    print("--" * row + "#")
''', 'rp:nested-loops-python | py:builtins/stdtypes.html#common-sequence-operations')
card('text2num', 'p', 'From text to a number and back', 'Từ chữ sang số và ngược lại',
     '<code>int("42")</code> reads the digits one by one: first 4, then 4 · 10 + 2. A digit character becomes its value when you take away the code of "0". <code>str()</code> goes the other way.',
     '<code>int("42")</code> đọc từng chữ số một: đầu tiên là 4, rồi 4 · 10 + 2. Một ký tự chữ số đổi thành giá trị khi trừ đi mã của "0". <code>str()</code> làm ngược lại.',
     r'''
print(ord("7") - ord("0"))
value = 4
value = value * 10 + 2
print(value)
print(str(42) + "!")
''', 'py:builtins/functions.html#int | rp:convert-python-string-to-int | mf:place-value.html | wv:Hệ thập phân')
card('find', 'p', 'Finding text inside text', 'Tìm một đoạn trong chuỗi',
     '<code>in</code> asks whether a piece occurs, <code>find()</code> says where (−1 means nowhere). <code>count()</code> skips overlapping places, so it finds "aa" only once in "aaa".',
     '<code>in</code> hỏi đoạn đó có xuất hiện không, <code>find()</code> cho biết ở đâu (−1 là không có). <code>count()</code> bỏ qua các chỗ chồng lên nhau, nên nó chỉ đếm "aa" một lần trong "aaa".',
     r'''
s = "banana"
print("nan" in s)
print(s.find("an"), s.find("an", 2), s.find("x"))
print("aaa".count("aa"))
''', 'py:builtins/stdtypes.html#str.find | we:String-searching algorithm | cp:string/prefix-function.html')
card('words', 'p', 'Counting letters, words and lines', 'Đếm chữ cái, từ và dòng',
     'An empty <code>split()</code> cuts text into words, no matter how many spaces stand between them. <code>splitlines()</code> cuts it into lines.',
     '<code>split()</code> để trống ngoặc sẽ cắt đoạn văn thành các từ, dù giữa chúng có bao nhiêu dấu cách. <code>splitlines()</code> cắt thành các dòng.',
     r'''
text = "one  two\nthree"
print(text.split())
print(text.splitlines())
print("a  b".split(" "))  # with " " every space counts
''', 'py:builtins/stdtypes.html#str.split | py:builtins/stdtypes.html#str.splitlines | rp:python-split-string')
card('list', 'p', 'Lists', 'Danh sách (list)',
     'A list keeps many values in order. Positions start at 0, −1 is the last item, and <code>append()</code> adds one at the end.',
     'Danh sách giữ nhiều giá trị theo thứ tự. Vị trí bắt đầu từ 0, −1 là phần tử cuối, và <code>append()</code> thêm một phần tử vào cuối.',
     r'''
a = [5, 8, 2]
a.append(9)
a[0] = 7
print(a, len(a))
print(a[1], a[-1])
for x in a:
    print(x, end=" ")
print()
''', 'py:tutorial/introduction.html#lists | rp:python-list | wv:Mảng (cấu trúc dữ liệu)')
card('slice', 'p', 'Slices: pieces of a list', 'Lát cắt: lấy một đoạn của danh sách',
     '<code>a[i:j]</code> is a new list with the items from position <i>i</i> up to, but not including, <i>j</i>. Leave a number out to go right to the start or the end.',
     '<code>a[i:j]</code> là một danh sách mới gồm các phần tử từ vị trí <i>i</i> đến trước <i>j</i>. Bỏ trống một số nghĩa là lấy từ đầu hoặc đến cuối.',
     r'''
a = [10, 20, 30, 40, 50]
print(a[1:3])
print(a[:2], a[2:])
print(a[-2:])
print(a[::2])
''', 'py:builtins/stdtypes.html#common-sequence-operations | rp:python-list')
card('insdel', 'p', 'Putting items in and taking them out', 'Chèn và xóa phần tử',
     '<code>insert(i, x)</code> puts <i>x</i> at position <i>i</i>, and <code>del a[i]</code> or <code>pop(i)</code> takes an item out. Never delete while a <code>for</code> loop walks over the same list: it would skip items. Build a new list instead.',
     '<code>insert(i, x)</code> chèn <i>x</i> vào vị trí <i>i</i>, còn <code>del a[i]</code> hoặc <code>pop(i)</code> lấy một phần tử ra. Đừng xóa khi vòng <code>for</code> đang duyệt chính danh sách đó, vì sẽ bị sót phần tử. Hãy tạo danh sách mới.',
     r'''
a = ["a", "b", "c"]
a.insert(1, "X")
print(a)
last = a.pop()
del a[0]
print(a, last)
''', 'py:tutorial/datastructures.html#more-on-lists | py:tutorial/datastructures.html#the-del-statement | rp:python-list')
card('compr', 'p', 'Picking and changing items in one line', 'Chọn và biến đổi phần tử trong một dòng',
     'A list comprehension <code>[… for x in a if …]</code> builds a new list: for every item that passes the test, it keeps what stands in front.',
     'List comprehension <code>[… for x in a if …]</code> tạo danh sách mới: với mỗi phần tử qua được điều kiện, nó giữ lại phần viết ở phía trước.',
     r'''
words = ["sun", "planet", "sea", "forest"]
print([len(w) for w in words])
print([w.upper() for w in words if len(w) > 3])
''', 'py:tutorial/datastructures.html#list-comprehensions | rp:list-comprehension-python')
card('minmax', 'p', 'sum(), min(), max() and len()', 'sum(), min(), max() và len()',
     'These built-in functions work on a whole list, and <code>min()</code> and <code>max()</code> also on a few separate numbers. An empty list has no largest item, so <code>max([])</code> is an error unless you give a <code>default</code>.',
     'Các hàm có sẵn này làm việc với cả danh sách, riêng <code>min()</code> và <code>max()</code> còn nhận vài số rời. Danh sách rỗng không có phần tử lớn nhất, nên <code>max([])</code> báo lỗi nếu bạn không cho <code>default</code>.',
     r'''
a = [4, -2, 9]
print(sum(a), len(a), min(a), max(a))
print(max(3, 8), min(6, 1, 4))
print(max([], default="nothing"))
''', 'rp:python-min-and-max | rp:python-sum-function | py:builtins/functions.html#max')
card('anyall', 'p', 'any() and all()', 'any() và all()',
     '<code>any()</code> is true if at least one item passes the test, <code>all()</code> only if every item does. Both stop as soon as the answer is clear. For an empty list <code>all()</code> is true: nobody breaks the rule.',
     '<code>any()</code> đúng nếu có ít nhất một phần tử thỏa điều kiện, <code>all()</code> chỉ đúng khi mọi phần tử đều thỏa. Cả hai dừng ngay khi đã rõ kết quả. Với danh sách rỗng, <code>all()</code> là đúng: không ai phạm luật cả.',
     r'''
ages = [12, 9, 15]
print(any(age > 14 for age in ages))
print(all(age > 10 for age in ages))
print(all(age > 10 for age in []))
''', 'rp:any-python | rp:python-all | py:builtins/functions.html#all')
card('sort', 'p', 'Sorting with sorted() and sort()', 'Sắp xếp với sorted() và sort()',
     '<code>sorted(a)</code> gives a new list, <code>a.sort()</code> changes the list itself. <code>reverse=True</code> puts the biggest first, and <code>key</code> says what to compare.',
     '<code>sorted(a)</code> cho danh sách mới, còn <code>a.sort()</code> sắp xếp ngay trong danh sách. <code>reverse=True</code> đưa số lớn nhất lên đầu, còn <code>key</code> cho biết so sánh theo cái gì.',
     r'''
a = [5, -8, 2]
print(sorted(a))
print(sorted(a, key=abs))
print(sorted(["fig", "kiwi", "apple"], key=len, reverse=True))
print(a)  # a itself has not changed
''', 'py:howto/sorting.html | rp:python-sort | wv:Thuật toán sắp xếp')
card('sortkey', 'p', 'Sorting by two things at once', 'Sắp xếp theo hai tiêu chí',
     'Let the key be a tuple. Python compares the first parts, and only when they are equal the second ones. A minus sign turns the order of a number around. Items with equal keys keep their order.',
     'Cho key là một bộ (tuple). Python so sánh phần thứ nhất, chỉ khi bằng nhau mới so sánh phần thứ hai. Dấu trừ đảo ngược thứ tự của số. Các phần tử có key bằng nhau giữ nguyên thứ tự.',
     r'''
kids = [("Lan", 9), ("Minh", 8), ("An", 9)]
print(sorted(kids, key=lambda k: (-k[1], k[0])))
print(sorted(["bb", "a", "cc", "d"], key=len))
''', 'py:howto/sorting.html#key-functions | py:howto/sorting.html#sort-stability-and-complex-sorts | rp:python-sort')
card('partsort', 'a', 'Sorting only some of the items', 'Chỉ sắp xếp một số phần tử',
     'Take out the items you want to sort, sort them, and put them back into the same places one after the other. All the other items stay where they are.',
     'Lấy riêng những phần tử cần sắp xếp, sắp xếp chúng, rồi lần lượt đặt lại vào đúng các chỗ đó. Các phần tử khác vẫn ở nguyên vị trí.',
     r'''
seats = ["Lan", "-", "An", "Binh", "-"]
places = [i for i, s in enumerate(seats) if s != "-"]
kids = sorted(seats[i] for i in places)
print(places)
print(kids)  # kids[0] goes to places[0], and so on
''', 'py:howto/sorting.html | rp:python-sort | py:builtins/functions.html#enumerate')
card('enum', 'p', 'Walking with positions: enumerate() and zip()', 'Duyệt kèm vị trí: enumerate() và zip()',
     '<code>enumerate()</code> gives you the position and the item together. <code>zip()</code> walks through two lists side by side.',
     '<code>enumerate()</code> cho bạn cả vị trí lẫn phần tử. <code>zip()</code> duyệt hai danh sách song song.',
     r'''
names = ["An", "Lan"]
for i, name in enumerate(names):
    print(i, name)
for name, score in zip(names, [7, 9]):
    print(name, score)
''', 'rp:python-enumerate | rp:python-zip-function | py:tutorial/datastructures.html#looping-techniques')
card('neigh', 'a', 'Looking at neighbors', 'Xét các phần tử cạnh nhau',
     'The neighbors of <code>a[i]</code> are <code>a[i - 1]</code> and <code>a[i + 1]</code>. Mind the ends: the first item has nothing before it, and <code>a[-1]</code> is not an error but the last item.',
     'Hàng xóm của <code>a[i]</code> là <code>a[i - 1]</code> và <code>a[i + 1]</code>. Chú ý hai đầu: phần tử đầu không có gì ở trước, và <code>a[-1]</code> không báo lỗi mà là phần tử cuối.',
     r'''
a = ["sun", "moon", "star"]
for i in range(len(a) - 1):
    print(a[i], "->", a[i + 1])
print(list(zip(a, a[1:])))
''', 'py:library/itertools.html#itertools.pairwise | rp:python-zip-function | rp:python-list')
card('grid', 'p', 'A matrix is a list of rows', 'Ma trận là danh sách các hàng',
     '<code>grid[r][c]</code> is row <i>r</i>, column <i>c</i>, and both start at 0. One loop walks over the rows, a loop inside it over the columns.',
     '<code>grid[r][c]</code> là hàng <i>r</i>, cột <i>c</i>, cả hai đều bắt đầu từ 0. Một vòng lặp đi qua các hàng, vòng lặp bên trong đi qua các cột.',
     r'''
grid = [["a", "b", "c"],
        ["d", "e", "f"]]
print(len(grid), len(grid[0]))  # 2 rows, 3 columns
print(grid[1][0])
for row in grid:
    print(*row)
''', 'py:tutorial/datastructures.html#nested-list-comprehensions | rp:nested-loops-python | mf:algebra/matrix-introduction.html | wv:Ma trận (toán học)')
card('flat', 'p', 'From a row of numbers to a matrix', 'Từ dãy số thành ma trận',
     'When all numbers have been read one after the other, row <i>r</i> starts at position <i>r</i> times the number of columns. A slice cuts it out.',
     'Khi đã đọc tất cả các số thành một dãy, hàng <i>r</i> bắt đầu ở vị trí <i>r</i> nhân với số cột. Một lát cắt sẽ lấy hàng đó ra.',
     r'''
letters = list("ABCDEF")
cols = 3
for r in range(2):
    print(letters[r * cols:r * cols + cols])
''', 'py:builtins/stdtypes.html#common-sequence-operations | rp:python-list')
card('column', 'p', 'Walking down a column', 'Đi dọc theo cột',
     'A row is a list of its own, a column is not: take the item with the same number out of every row. <code>zip(*grid)</code> gives you all the columns at once.',
     'Mỗi hàng là một danh sách, còn cột thì không: hãy lấy phần tử cùng số thứ tự từ mọi hàng. <code>zip(*grid)</code> cho bạn tất cả các cột cùng lúc.',
     r'''
grid = [["a", "b"], ["c", "d"], ["e", "f"]]
print([row[1] for row in grid])
print(list(zip(*grid)))
''', 'rp:python-zip-function | py:tutorial/datastructures.html#nested-list-comprehensions')
card('newgrid', 'p', 'Making a new matrix', 'Tạo một ma trận mới',
     'Build every row separately. <code>[[0] * 2] * 3</code> looks shorter, but it puts the same row in three times, so a change shows up everywhere.',
     'Hãy tạo riêng từng hàng. <code>[[0] * 2] * 3</code> trông ngắn hơn nhưng đặt cùng một hàng vào ba lần, nên sửa một chỗ thì đâu cũng đổi.',
     r'''
bad = [[0] * 2] * 3
bad[0][0] = 7
print(bad)
good = [[0] * 2 for _ in range(3)]
good[0][0] = 7
print(good)
''', 'py:faq/programming.html#how-do-i-create-a-multidimensional-list | rp:python-list')
card('around', 'a', 'The cells around a cell', 'Các ô xung quanh một ô',
     'Go from −1 to +1 in both directions and leave out the cell itself. Check that you are still inside the grid, because −1 would quietly mean “the last one”.',
     'Đi từ −1 đến +1 theo cả hai hướng và bỏ qua chính ô đó. Kiểm tra xem còn ở trong bảng không, vì −1 sẽ âm thầm nghĩa là “phần tử cuối”.',
     r'''
rows, cols = 3, 4
r, c = 0, 1
for dr in (-1, 0, 1):
    for dc in (-1, 0, 1):
        inside = 0 <= r + dr < rows and 0 <= c + dc < cols
        if inside and (dr, dc) != (0, 0):
            print(r + dr, c + dc)
''', 'rp:nested-loops-python | py:reference/expressions.html#comparisons')
card('dict', 'p', 'Dictionaries', 'Từ điển (dict)',
     'A dictionary looks up a value by its key, however many entries it has. <code>get(key, 0)</code> gives 0 instead of an error when the key is missing.',
     'Từ điển tra một giá trị theo khóa, dù có bao nhiêu mục đi nữa. <code>get(key, 0)</code> cho 0 thay vì báo lỗi khi không có khóa đó.',
     r'''
stock = {"pen": 3, "book": 1}
stock["pen"] += 2
stock["bag"] = 4
print(stock)
print(stock.get("cup", 0), "bag" in stock)
''', 'py:tutorial/datastructures.html#dictionaries | rp:python-dicts | wv:Bảng băm')
card('count', 'p', 'Counting how often: Counter', 'Đếm số lần xuất hiện: Counter',
     'A <code>Counter</code> is a dictionary that counts. Something that never occurred simply has the count 0.',
     '<code>Counter</code> là một từ điển biết đếm. Thứ chưa từng xuất hiện thì có số đếm là 0.',
     r'''
from collections import Counter
votes = Counter(["red", "blue", "red"])
print(votes["red"], votes["green"])
for color, n in votes.items():
    print(color, n)
''', 'rp:python-counter | py:library/collections.html#collections.Counter')
card('set', 'p', 'Sets: every item only once', 'Tập hợp: mỗi phần tử chỉ một lần',
     'A set forgets repeats and order, and it finds an item at once. <code>&amp;</code> gives what two sets have in common, <code>-</code> what only the first one has.',
     'Tập hợp bỏ qua phần tử lặp và thứ tự, và tìm phần tử rất nhanh. <code>&amp;</code> cho phần chung của hai tập hợp, <code>-</code> cho những gì chỉ có ở tập thứ nhất.',
     r'''
a = {3, 1, 3, 2}
b = {2, 5}
print(len(a), 3 in a)
print(a & b, sorted(a | b))
print(sorted(a - b))
''', 'py:tutorial/datastructures.html#sets | rp:python-sets | wv:Tập hợp (toán học)')
card('tuple', 'p', 'Tuples: values that belong together', 'Bộ (tuple): các giá trị đi cùng nhau',
     'A tuple is written in round brackets and cannot be changed. You can unpack it into several variables, and a function can return several answers this way.',
     'Tuple được viết trong ngoặc tròn và không thể sửa. Bạn có thể tách nó ra nhiều biến, và nhờ vậy một hàm trả về được nhiều kết quả.',
     r'''
point = (3, 4)
x, y = point
print(x + y)
print((1, 9) < (2, 0))  # the first parts decide
''', 'py:tutorial/datastructures.html#tuples-and-sequences | rp:python-tuple')
card('raise', 'p', 'Stopping when the input is wrong', 'Dừng lại khi dữ liệu sai',
     'Check the input before you calculate. <code>int()</code> already stops with an error when the text is no number. For everything else, such as a number outside the limits, use <code>raise ValueError(…)</code>.',
     'Hãy kiểm tra dữ liệu trước khi tính. <code>int()</code> đã tự dừng với lỗi khi đoạn chữ không phải là số. Với những trường hợp khác, chẳng hạn số nằm ngoài giới hạn, hãy dùng <code>raise ValueError(…)</code>.',
     r'''
def read_age(text):
    age = int(text)
    if not 0 <= age <= 120:
        raise ValueError("nobody is that old")
    return age

for text in ["12", "500", "abc"]:
    try:
        print(read_age(text))
    except ValueError:
        print(text, "is wrong input")
''', 'py:tutorial/errors.html#raising-exceptions | rp:python-raise-exception | py:builtins/exceptions.html#ValueError')
card('try', 'p', 'Catching an error: try and except', 'Bắt lỗi: try và except',
     'If a line inside <code>try</code> fails, Python jumps to <code>except</code> instead of stopping the program. Name the error you expect, so that other mistakes still show.',
     'Nếu một dòng trong <code>try</code> bị lỗi, Python nhảy sang <code>except</code> thay vì dừng chương trình. Hãy ghi rõ loại lỗi bạn chờ đợi để các lỗi khác vẫn hiện ra.',
     r'''
for text in ["8", "eight"]:
    try:
        print(int(text) * 2)
    except ValueError:
        print(text, "is not a number")
''', 'py:tutorial/errors.html#handling-exceptions | rp:python-exceptions')
card('zerodiv', 'p', 'Never divide by zero', 'Không bao giờ chia cho 0',
     'Dividing by 0 stops the program with a <code>ZeroDivisionError</code>. So deal with that case in an <code>if</code> before you divide. The same goes for <code>//</code> and <code>%</code>.',
     'Chia cho 0 làm chương trình dừng với lỗi <code>ZeroDivisionError</code>. Vì vậy hãy xử lý trường hợp đó bằng <code>if</code> trước khi chia. Với <code>//</code> và <code>%</code> cũng vậy.',
     r'''
for people in (4, 0):
    if people == 0:
        print("nobody is here")
    else:
        print(12 / people, "each")
''', 'py:builtins/exceptions.html#ZeroDivisionError | rp:python-conditional-statements')
card('none', 'p', 'None: “nothing found yet”', 'None: “chưa tìm thấy gì”',
     '<code>None</code> stands for “no value”. Start with it when you look for something that may not exist, and ask with <code>is None</code> at the end.',
     '<code>None</code> nghĩa là “không có giá trị”. Hãy bắt đầu với nó khi tìm một thứ có thể không tồn tại, rồi cuối cùng hỏi bằng <code>is None</code>.',
     r'''
found = None
for word in ["sun", "sea", "sky"]:
    if len(word) > 5:
        found = word
if found is None:
    print("no long word")
''', 'rp:null-in-python | py:builtins/constants.html#None')
card('class', 'p', 'Classes: your own kind of object', 'Lớp: kiểu đối tượng của riêng bạn',
     'A class describes what an object remembers and what it can do. <code>__init__</code> runs when a new object is made, and <code>self</code> is that object.',
     'Lớp mô tả đối tượng ghi nhớ những gì và làm được gì. <code>__init__</code> chạy khi tạo đối tượng mới, còn <code>self</code> chính là đối tượng đó.',
     r'''
class Lamp:
    def __init__(self, color):
        self.color = color
        self.on = False

    def press(self):
        self.on = not self.on

lamp = Lamp("red")
lamp.press()
print(lamp.color, lamp.on)
''', 'py:tutorial/classes.html#a-first-look-at-classes | rp:python-classes | wv:Lớp (lập trình máy tính)')
card('dataclass', 'p', 'Records with @dataclass', 'Bản ghi với @dataclass',
     'For a record with a few fields, <code>@dataclass</code> writes <code>__init__</code>, the comparison and a readable print-out for you. You only list the names and types.',
     'Với một bản ghi có vài trường, <code>@dataclass</code> viết sẵn <code>__init__</code>, phép so sánh và cách in dễ đọc cho bạn. Bạn chỉ cần liệt kê tên và kiểu.',
     r'''
from dataclasses import dataclass

@dataclass
class Book:
    title: str
    pages: int

book = Book("Cricket", 150)
print(book)
print(book.pages + 1, book == Book("Cricket", 150))
''', 'rp:python-data-classes | py:library/dataclasses.html')
card('strrepr', 'p', 'How an object prints: __str__', 'Đối tượng được in ra thế nào: __str__',
     '<code>print(obj)</code> asks the object for its text. Write a method <code>__str__</code> that returns the text you want.',
     '<code>print(obj)</code> hỏi đối tượng đoạn chữ để in. Hãy viết phương thức <code>__str__</code> trả về đoạn chữ bạn muốn.',
     r'''
class Time:
    def __init__(self, hours, minutes):
        self.hours, self.minutes = hours, minutes

    def __str__(self):
        return f"{self.hours}:{self.minutes:02d}"

print(Time(7, 5))
''', 'py:reference/datamodel.html#object.__str__ | rp:python-repr-vs-str')
card('opover', 'p', 'Teaching + to your own class', 'Dạy phép + cho lớp của bạn',
     '<code>a + b</code> calls <code>a.__add__(b)</code>. There is such a method for every operator: <code>__sub__</code>, <code>__mul__</code>, <code>__truediv__</code>, <code>__eq__</code> and more.',
     '<code>a + b</code> gọi <code>a.__add__(b)</code>. Toán tử nào cũng có một phương thức như vậy: <code>__sub__</code>, <code>__mul__</code>, <code>__truediv__</code>, <code>__eq__</code> và nhiều nữa.',
     r'''
class Bag:
    def __init__(self, coins):
        self.coins = coins

    def __add__(self, other):
        return Bag(self.coins + other.coins)

both = Bag(3) + Bag(4)
print(both.coins)
''', 'rp:operator-function-overloading | py:reference/datamodel.html#emulating-numeric-types | wv:Nạp chồng toán tử')
card('classm', 'p', 'Another way to make objects: @classmethod', 'Cách khác để tạo đối tượng: @classmethod',
     'A class method belongs to the class itself. It is often used to build an object from something else, such as a line of text.',
     'Phương thức lớp thuộc về chính lớp đó. Nó thường được dùng để tạo đối tượng từ thứ khác, chẳng hạn một dòng chữ.',
     r'''
class Color:
    def __init__(self, r, g, b):
        self.r, self.g, self.b = r, g, b

    @classmethod
    def from_text(cls, text):
        return cls(*map(int, text.split(",")))

print(Color.from_text("255,128,0").g)
''', 'py:builtins/functions.html#classmethod | rp:python-classes')
card('fraction', 'p', 'Exact fractions with Fraction', 'Phân số chính xác với Fraction',
     '<code>Fraction</code> calculates with a numerator and a denominator, so nothing is rounded. It reduces every result and keeps the minus sign on top.',
     '<code>Fraction</code> tính với tử số và mẫu số nên không bị làm tròn. Nó tự rút gọn mọi kết quả và để dấu trừ ở tử số.',
     r'''
from fractions import Fraction
half = Fraction(1, 2)
print(half + Fraction(1, 3))
print(Fraction(6, -8))
print(Fraction("0.25"), float(half))
''', 'py:library/fractions.html | rp:python-fractions | wv:Phân số')
card('math', 'p', 'The math module', 'Thư viện math',
     '<code>import math</code> brings the number π, roots and many more functions. Most of them give a decimal number.',
     '<code>import math</code> mang đến số π, căn bậc hai và nhiều hàm khác. Phần lớn cho kết quả là số thập phân.',
     r'''
import math
print(math.pi)
print(math.sqrt(2))
print(math.prod([2, 3, 4]))
''', 'py:library/math.html | rp:python-math-module')
card('isqrt', 'p', 'Exact square roots: math.isqrt()', 'Căn bậc hai chính xác: math.isqrt()',
     '<code>math.isqrt(n)</code> gives the whole part of the square root and stays exact for numbers of any size. <code>math.sqrt(n)</code> gives a decimal number, which is rounded.',
     '<code>math.isqrt(n)</code> cho phần nguyên của căn bậc hai và luôn chính xác, số lớn bao nhiêu cũng được. <code>math.sqrt(n)</code> cho số thập phân đã bị làm tròn.',
     r'''
import math
print(math.isqrt(17), math.sqrt(17))
print(math.isqrt(10 ** 30))
''', 'py:library/math.html#math.isqrt | rp:python-square-root-function | mf:square-root.html | wv:Căn bậc hai')
card('abs', 'p', 'Distance and absolute value: abs()', 'Khoảng cách và giá trị tuyệt đối: abs()',
     '<code>abs(x)</code> drops the minus sign: it says how far <i>x</i> is from 0. The distance between two numbers is <code>abs(a - b)</code>, and it does not matter which one is bigger.',
     '<code>abs(x)</code> bỏ dấu trừ: nó cho biết <i>x</i> cách 0 bao xa. Khoảng cách giữa hai số là <code>abs(a - b)</code>, số nào lớn hơn cũng được.',
     r'''
print(abs(-7), abs(7))
print(abs(3 - 10), abs(10 - 3))
''', 'rp:python-absolute-value | mf:numbers/absolute-value.html | wv:Giá trị tuyệt đối')
card('date', 'p', 'Dates with datetime', 'Ngày tháng với datetime',
     '<code>date</code> knows the length of every month and all leap years. Add a <code>timedelta</code> to move by some days; subtracting two dates gives the days between them. An impossible date is a <code>ValueError</code>.',
     '<code>date</code> biết số ngày của từng tháng và mọi năm nhuận. Cộng một <code>timedelta</code> để dời đi một số ngày; trừ hai ngày cho số ngày ở giữa. Ngày không có thật sẽ báo lỗi <code>ValueError</code>.',
     r'''
from datetime import date, timedelta
d = date(2024, 2, 28)
print(d + timedelta(days=2))
print((date(2024, 12, 25) - d).days)
try:
    date(2023, 2, 29)
except ValueError:
    print("there is no such day")
''', 'py:library/datetime.html#date-objects | rp:python-datetime | wv:Lịch Gregorius')
card('gen', 'p', 'Generators: yield', 'Hàm sinh: yield',
     'A function with <code>yield</code> hands out one value at a time and then waits. A <code>for</code> loop can walk over it as over a list, but nothing needs to be stored.',
     'Hàm có <code>yield</code> đưa ra từng giá trị một rồi chờ. Vòng <code>for</code> có thể duyệt nó như duyệt danh sách mà không cần lưu gì cả.',
     r'''
def countdown(n):
    while n > 0:
        yield n
        n -= 1

for x in countdown(3):
    print(x)
print(list(countdown(2)))
''', 'rp:introduction-to-python-generators | py:tutorial/classes.html#generators')
card('files', 'p', 'Reading and writing text files', 'Đọc và ghi tệp văn bản',
     '<code>with open(…) as f:</code> opens a file and closes it again by itself. The mode <code>"w"</code> writes a new file; without a mode you read. When you go over the file line by line, each line still ends with <code>\\n</code>.',
     '<code>with open(…) as f:</code> mở tệp và tự đóng lại khi xong. Chế độ <code>"w"</code> ghi tệp mới; không ghi chế độ nghĩa là đọc. Khi duyệt tệp theo từng dòng, cuối mỗi dòng vẫn còn <code>\\n</code>.',
     r'''
with open("notes.txt", "w") as f:
    f.write("milk\nbread\n")
with open("notes.txt") as f:
    for line in f:
        print(line.rstrip(), len(line))
''', 'py:tutorial/inputoutput.html#reading-and-writing-files | rp:read-write-files-python')
card('fileerr', 'p', 'When the file is not there', 'Khi không có tệp',
     'Opening a missing file for reading stops with a <code>FileNotFoundError</code>. Catch it if your program should go on.',
     'Mở một tệp không tồn tại để đọc sẽ dừng với lỗi <code>FileNotFoundError</code>. Hãy bắt lỗi đó nếu chương trình cần chạy tiếp.',
     r'''
try:
    with open("treasure-map.txt") as f:
        print(f.read())
except FileNotFoundError:
    print("no map today")
''', 'py:builtins/exceptions.html#FileNotFoundError | rp:python-exceptions | py:library/os.path.html#os.path.exists')
card('bits', 'p', 'Binary numbers and bit operators', 'Hệ nhị phân và phép toán bit',
     'A computer writes numbers with the digits 0 and 1. <code>&gt;&gt; 1</code> drops the last binary digit, which halves the number, and <code>&amp;</code> keeps the ones that both numbers have.',
     'Máy tính viết số chỉ bằng chữ số 0 và 1. <code>&gt;&gt; 1</code> bỏ chữ số nhị phân cuối, tức là chia đôi, còn <code>&amp;</code> giữ lại những số 1 mà cả hai số cùng có.',
     r'''
print(bin(12), bin(7))
print(12 >> 1, 1 << 5)
print(12 & 6, 12 | 6)
''', 'mf:binary-number-system.html | rp:python-bitwise-operators | py:builtins/stdtypes.html#bitwise-operations-on-integer-types | wv:Hệ nhị phân')
card('names', 'p', 'Two names for one list', 'Hai cái tên cho một danh sách',
     'A variable is a label on an object. <code>b = a</code> sticks a second label on the same list, so a change shows under both names. <code>a[:]</code> or <code>a.copy()</code> makes a new list.',
     'Biến là cái nhãn dán lên một đối tượng. <code>b = a</code> dán nhãn thứ hai lên cùng một danh sách, nên thay đổi sẽ thấy ở cả hai tên. <code>a[:]</code> hoặc <code>a.copy()</code> tạo danh sách mới.',
     r'''
a = ["x", "y"]
b = a
c = a.copy()
b.append("z")
print(a, c)
print(a is b, a is c)
''', 'py:faq/programming.html#why-did-changing-list-y-also-change-list-x | rp:python-copy | rp:pointers-in-python | wv:Tham chiếu (khoa học máy tính)')
card('param', 'p', 'Changing a list inside a function', 'Sửa danh sách bên trong hàm',
     'A function gets the same list, not a copy. <code>append()</code> or <code>a[0] = …</code> changes it for the caller, too. But <code>a = …</code> only moves the local name to something else.',
     'Hàm nhận chính danh sách đó, không phải bản sao. <code>append()</code> hay <code>a[0] = …</code> cũng làm thay đổi ở nơi gọi. Nhưng <code>a = …</code> chỉ dời cái tên bên trong hàm sang thứ khác.',
     r'''
def add_star(words):
    words.append("*")

def replace(words):
    words = ["new"]  # only the local name moves

w = ["old"]
add_star(w)
replace(w)
print(w)
''', 'py:faq/programming.html#how-do-i-write-a-function-with-output-parameters-call-by-reference | rp:python-pass-by-reference')
card('types', 'p', 'What kind of value is it?', 'Giá trị này thuộc kiểu gì?',
     '<code>3</code>, <code>3.0</code> and <code>"3"</code> are three different kinds of values. <code>type()</code> shows the kind, and <code>isinstance()</code> asks for it.',
     '<code>3</code>, <code>3.0</code> và <code>"3"</code> thuộc ba kiểu khác nhau. <code>type()</code> cho biết kiểu, còn <code>isinstance()</code> để hỏi về kiểu.',
     r'''
for value in (3, 3.0, "3"):
    print(type(value).__name__, isinstance(value, str))
''', 'rp:python-data-types | py:builtins/functions.html#isinstance | wv:Kiểu dữ liệu')
card('iter', 'p', 'Listing all choices with itertools', 'Liệt kê mọi cách chọn với itertools',
     'The <code>itertools</code> module lists all choices for you: <code>permutations</code> when the order counts, <code>combinations</code> when it does not, <code>product</code> for one item from each list.',
     'Thư viện <code>itertools</code> liệt kê mọi cách chọn: <code>permutations</code> khi thứ tự quan trọng, <code>combinations</code> khi thứ tự không quan trọng, <code>product</code> khi lấy một phần tử từ mỗi danh sách.',
     r'''
from itertools import combinations, product
print(list(combinations("ABC", 2)))
print(list(product("xy", [1, 2])))
''', 'py:library/itertools.html | rp:python-itertools')

# ===================== Math =====================
card('parity', 'm', 'Even and odd numbers', 'Số chẵn và số lẻ',
     'Even numbers can be split into two equal whole halves: 0, 2, 4, −6. Odd numbers cannot. Even + even and odd + odd are even, and a product is odd only if all its factors are odd.',
     'Số chẵn chia được thành hai nửa nguyên bằng nhau: 0, 2, 4, −6. Số lẻ thì không. Chẵn + chẵn và lẻ + lẻ đều là số chẵn, còn tích chỉ lẻ khi mọi thừa số đều lẻ.',
     r'''
for n in (4, 7, 0, -3):
    print(n, n % 2)
''', 'mf:numbers/even-odd.html | rp:python-modulo-operator | wv:Tính chẵn lẻ')
card('divis', 'm', 'Divisible means: no remainder', 'Chia hết nghĩa là không dư',
     '84 is divisible by 7, because <code>84 % 7</code> is 0. The number 0 is divisible by every other number, and a minus sign makes no difference.',
     '84 chia hết cho 7 vì <code>84 % 7</code> bằng 0. Số 0 chia hết cho mọi số khác 0, và dấu trừ không ảnh hưởng gì.',
     r'''
print(84 % 7 == 0)
print(84 % 9 == 0)
print(0 % 5 == 0, -84 % 7 == 0)
''', 'mf:divisibility-rules.html | rp:python-modulo-operator | wv:Quy tắc chia hết')
card('digits', 'm', 'Taking a number apart into digits', 'Tách một số thành các chữ số',
     'Dividing by 10 moves every digit one place to the right. So <code>n % 10</code> is the last digit, and <code>n // 10</code> is the number without it.',
     'Chia cho 10 dời mọi chữ số sang phải một hàng. Vì vậy <code>n % 10</code> là chữ số cuối, còn <code>n // 10</code> là số đã bỏ chữ số đó.',
     r'''
n = 582
print(n % 10)
print(n // 10)
print(n // 10 % 10)  # the last digit of 58
print([int(d) for d in str(n)])
''', 'mf:place-value.html | rp:python-modulo-operator | wv:Hệ thập phân')
card('palin', 'm', 'Palindromes', 'Số và chữ đối xứng',
     'A palindrome reads the same from the left and from the right, like 7, 44, 1221 or “level”. Compare the first character with the last one, the second with the last but one, and so on.',
     'Số hoặc chữ đối xứng đọc từ trái sang hay từ phải sang đều giống nhau, như 7, 44, 1221 hay “level”. So sánh ký tự đầu với ký tự cuối, ký tự thứ hai với ký tự áp chót, cứ thế tiếp tục.',
     r'''
word = "level"
print(word[0] == word[-1], word[1] == word[-2])
number = 1231
print(number % 10, number // 1000)  # last and first digit
''', 'we:Palindromic number | mf:definitions/palindrome.html | rp:reverse-string-python')
card('cycle', 'm', 'Going round in a circle with %', 'Đi theo vòng tròn với %',
     'Clocks, weekdays and wheels start again after a while. <code>%</code> cuts off all the full rounds and tells you where in the circle you are. If your circle starts at 1, count from 0 first and add 1 at the end.',
     'Đồng hồ, các ngày trong tuần và vòng quay đều lặp lại sau một lúc. <code>%</code> bỏ đi các vòng trọn vẹn và cho biết bạn đang ở đâu trên vòng tròn. Nếu vòng tròn bắt đầu từ 1, hãy đếm từ 0 trước rồi cộng 1 ở cuối.',
     r'''
colors = ["red", "green", "blue"]
for step in (0, 1, 4, 300):
    print(step, colors[step % 3])
''', 'rp:python-modulo-operator | we:Modular arithmetic | wv:Số học mô đun')
card('time', 'm', 'Hours, minutes and seconds', 'Giờ, phút và giây',
     'An hour has 60 minutes and a day has 24 hours. <code>//</code> gives the full hours and <code>%</code> the minutes that are left. After 24 hours a new day begins.',
     'Một giờ có 60 phút, một ngày có 24 giờ. <code>//</code> cho số giờ trọn vẹn, còn <code>%</code> cho số phút còn lại. Sau 24 giờ, một ngày mới bắt đầu.',
     r'''
seconds = 200
print(seconds // 60, "min", seconds % 60, "s")
print(25 % 24, "o'clock on the next day")
''', 'rp:python-modulo-operator | we:24-hour clock | wv:Số học mô đun')
card('ap', 'm', 'Arithmetic progressions', 'Cấp số cộng',
     'In an arithmetic progression every jump is the same. From the first term you jump <i>n</i> − 1 times to reach term <i>n</i>: a<sub>n</sub> = a<sub>1</sub> + (n − 1) · d.',
     'Trong cấp số cộng, mọi bước nhảy đều bằng nhau. Từ số hạng đầu, bạn nhảy <i>n</i> − 1 lần để đến số hạng thứ <i>n</i>: a<sub>n</sub> = a<sub>1</sub> + (n − 1) · d.',
     r'''
print(list(range(4, 20, 3)))  # starts at 4, jumps by 3
print(7 - 4, 10 - 7, 13 - 10)  # always the same jump
''', 'mf:algebra/sequences-sums-arithmetic.html | we:Arithmetic progression | wv:Cấp số cộng')
card('apsum', 'm', 'Adding up a whole progression', 'Tính tổng cả cấp số cộng',
     'Pair the first number with the last, the second with the last but one: every pair has the same sum. So the total is (first + last) · <i>n</i> ÷ 2, and no loop is needed.',
     'Ghép số đầu với số cuối, số thứ hai với số áp chót: cặp nào cũng có cùng một tổng. Vậy tổng cả dãy là (đầu + cuối) · <i>n</i> ÷ 2, không cần vòng lặp.',
     r'''
# 4 + 7 + 10 + 13 + 16 + 19 has three pairs
print(4 + 19, 7 + 16, 10 + 13)
print(3 * 23, 4 + 7 + 10 + 13 + 16 + 19)
''', 'mf:algebra/triangular-numbers.html | mf:algebra/sequences-sums-arithmetic.html | wv:Cấp số cộng | wv:Số tam giác')
card('apcount', 'm', 'Posts and gaps: counting without mistakes', 'Cột và khoảng trống: đếm sao cho đúng',
     'From 10 to 30 there are two jumps of 10, but three numbers: 10, 20 and 30. Count the jumps with <code>//</code> and add 1. Forgetting that 1 is a famous mistake.',
     'Từ 10 đến 30 có hai bước nhảy 10 nhưng có ba số: 10, 20 và 30. Hãy đếm số bước nhảy bằng <code>//</code> rồi cộng 1. Quên cộng 1 là một lỗi rất nổi tiếng.',
     r'''
print((30 - 10) // 10)           # jumps
print(list(range(10, 31, 10)))   # numbers
''', 'we:Off-by-one error | mf:algebra/sequences-sums-arithmetic.html | wv:Lỗi Off-by-one')
card('gp', 'm', 'Geometric progressions', 'Cấp số nhân',
     'In a geometric progression every term is the one before times the same ratio <i>q</i>: a<sub>n</sub> = a<sub>1</sub> · q<sup>n−1</sup>. With a negative ratio the signs take turns.',
     'Trong cấp số nhân, mỗi số hạng bằng số hạng trước nhân với cùng một công bội <i>q</i>: a<sub>n</sub> = a<sub>1</sub> · q<sup>n−1</sup>. Công bội âm thì dấu luân phiên.',
     r'''
print([3 * 2 ** i for i in range(5)])
print([(-2) ** i for i in range(5)])
''', 'mf:algebra/sequences-sums-geometric.html | we:Geometric progression | wv:Cấp số nhân')
card('gpsum', 'm', 'Adding up a geometric progression', 'Tính tổng cấp số nhân',
     'There is a short formula: a<sub>1</sub> · (q<sup>n</sup> − 1) ÷ (q − 1). It divides by 0 when <i>q</i> is 1, but then all the terms are equal anyway.',
     'Có một công thức ngắn: a<sub>1</sub> · (q<sup>n</sup> − 1) ÷ (q − 1). Khi <i>q</i> = 1, công thức chia cho 0, nhưng lúc đó mọi số hạng đều bằng nhau.',
     r'''
print(1 + 3 + 9 + 27, (3 ** 4 - 1) // (3 - 1))
print(1 + 2 + 4 + 8 + 16, 2 ** 5 - 1)
''', 'mf:algebra/sequences-sums-geometric.html | we:Geometric series | wv:Cấp số nhân')
card('sumsq', 'm', 'Sums of squares and cubes', 'Tổng các bình phương và lập phương',
     'You can add them up in a loop, but there are formulas, too. The nicest fact: the sum of the first cubes is always the square of 1 + 2 + … + <i>n</i>. The links have the formula for squares.',
     'Có thể cộng bằng vòng lặp, nhưng cũng có công thức. Điều đẹp nhất: tổng các lập phương đầu tiên luôn bằng bình phương của 1 + 2 + … + <i>n</i>. Các liên kết có công thức cho bình phương.',
     r'''
print(1 + 8 + 27 + 64, (1 + 2 + 3 + 4) ** 2)
''', 'we:Square pyramidal number | we:Squared triangular number | mw:PowerSum.html')
card('harm', 'm', 'Adding fractions such as 1/3 + 1/7', 'Cộng các phân số như 1/3 + 1/7',
     'Dividing with <code>/</code> gives a decimal number, so the sum is one, too. The harmonic series 1 + 1/2 + 1/3 + … grows for ever, but very slowly. Adding the small terms first makes the rounding errors smaller.',
     'Phép chia <code>/</code> cho số thập phân nên tổng cũng là số thập phân. Chuỗi điều hòa 1 + 1/2 + 1/3 + … tăng mãi nhưng rất chậm. Cộng các số hạng nhỏ trước thì sai số làm tròn nhỏ hơn.',
     r'''
from fractions import Fraction
print(1 / 3 + 1 / 7)
print(Fraction(1, 3) + Fraction(1, 7))
''', 'we:Harmonic series (mathematics) | mf:algebra/infinite-series.html | wv:Chuỗi điều hòa')
card('teles', 'm', 'Sums that collapse', 'Những tổng tự thu gọn',
     'Some fractions are a difference of two simpler ones, for example 1/(2·3) = 1/2 − 1/3. When you add up such terms, almost everything cancels, and only the first and the last piece are left.',
     'Một số phân số là hiệu của hai phân số đơn giản hơn, ví dụ 1/(2·3) = 1/2 − 1/3. Khi cộng các số hạng như vậy, gần như tất cả triệt tiêu, chỉ còn mẩu đầu và mẩu cuối.',
     r'''
from fractions import Fraction as F
print(F(1, 2) - F(1, 3), F(1, 2 * 3))
print(F(1, 3) - F(1, 4), F(1, 3 * 4))
''', 'we:Telescoping series | mw:TelescopingSum.html | wv:Chuỗi lồng nhau')
card('fact', 'm', 'Factorials', 'Giai thừa',
     '5! is 5 · 4 · 3 · 2 · 1 = 120, and 0! is 1. Factorials grow enormously: 20! already has 19 digits. Each one is the one before times the next number.',
     '5! là 5 · 4 · 3 · 2 · 1 = 120, và 0! bằng 1. Giai thừa tăng cực nhanh: 20! đã có 19 chữ số. Mỗi giai thừa bằng giai thừa trước nhân với số tiếp theo.',
     r'''
import math
print(5 * 4 * 3 * 2 * 1, math.factorial(5))
print(math.factorial(0))
print(len(str(math.factorial(100))))  # digits of 100!
''', 'mf:numbers/factorial.html | py:library/math.html#math.factorial | wv:Giai thừa')
card('taylor', 'm', 'Series with factorials: e, sine and cosine', 'Chuỗi có giai thừa: số e, sin và cos',
     'Sums such as 1 + x + x²/2! + x³/3! + … come closer and closer to a number, because the factorials below soon win. With enough terms you get e<sup>x</sup>, and with other terms the sine and the cosine.',
     'Những tổng như 1 + x + x²/2! + x³/3! + … ngày càng gần một số, vì giai thừa ở mẫu tăng nhanh hơn. Đủ nhiều số hạng sẽ cho e<sup>x</sup>, còn với các số hạng khác là sin và cos.',
     r'''
import math
x = 1
print(1 + x + x ** 2 / 2 + x ** 3 / 6 + x ** 4 / 24)
print(math.exp(x))
''', 'mf:algebra/taylor-series.html | we:Taylor series | wv:Chuỗi Taylor')
card('divisors', 'm', 'Divisors come in pairs', 'Ước số đi theo cặp',
     'If 4 divides 28, then 28 ÷ 4 = 7 divides it, too. One number of every pair is not bigger than the square root. So it is enough to try the numbers up to there.',
     'Nếu 4 là ước của 28 thì 28 ÷ 4 = 7 cũng là ước. Trong mỗi cặp, luôn có một số không lớn hơn căn bậc hai. Vì vậy chỉ cần thử các số đến đó.',
     r'''
print(28 % 4 == 0, 28 // 4)
print(1 * 28, 2 * 14, 4 * 7)  # all the pairs of 28
print(5 * 5 < 28 < 6 * 6)  # trying 1 to 5 is enough
''', 'mf:numbers/factors-multiples.html | cp:algebra/divisors.html | vn:algo/math/divisors')
card('prime', 'm', 'Prime numbers', 'Số nguyên tố',
     'A prime number is bigger than 1 and can only be divided by 1 and by itself: 2, 3, 5, 7, 11 … If a number has another divisor, the smallest one is not bigger than its square root. So you can stop looking there.',
     'Số nguyên tố lớn hơn 1 và chỉ chia hết cho 1 và chính nó: 2, 3, 5, 7, 11 … Nếu một số có ước khác thì ước nhỏ nhất không lớn hơn căn bậc hai của nó. Vì vậy có thể dừng tìm ở đó.',
     r'''
print([91 % d for d in range(2, 10)])
print(7 * 13)  # so 91 is not a prime number
''', 'mf:prime-composite-number.html | cp:algebra/primality_tests.html | wv:Số nguyên tố')
card('gcd', 'm', 'Greatest common divisor', 'Ước chung lớn nhất',
     'The GCD of 12 and 18 is 6, the biggest number that divides both. Euclid’s trick: divide, keep the smaller number and the remainder, and repeat until the remainder is 0.',
     'Ước chung lớn nhất của 12 và 18 là 6, số lớn nhất mà cả hai cùng chia hết. Mẹo của Euclid: chia, giữ lại số nhỏ hơn và phần dư, rồi lặp lại cho đến khi phần dư bằng 0.',
     r'''
import math
print(math.gcd(12, 18))
print(48 % 36, 36 % 12)  # 48 and 36, 36 and 12, 12 and 0
print(math.gcd(48, 36), math.gcd(0, 5))
''', 'mf:greatest-common-factor.html | cp:algebra/euclid-algorithm.html | py:library/math.html#math.gcd | vn:algo/algebra/euclid')
card('lcm', 'm', 'Least common multiple', 'Bội chung nhỏ nhất',
     'The LCM of 4 and 6 is 12, the smallest number that both divide. GCD and LCM belong together: their product is the product of the two numbers.',
     'Bội chung nhỏ nhất của 4 và 6 là 12, số nhỏ nhất chia hết cho cả hai. ƯCLN và BCNN đi với nhau: tích của chúng bằng tích của hai số.',
     r'''
import math
print(math.lcm(4, 6))
print(math.gcd(4, 6) * math.lcm(4, 6), 4 * 6)
''', 'mf:least-common-multiple.html | py:library/math.html#math.lcm | wv:Bội số chung nhỏ nhất')
card('perfect', 'm', 'Perfect numbers', 'Số hoàn hảo',
     'A number is perfect when its divisors, without the number itself, add up to it again. They are rare: below 10 000 there are only four of them.',
     'Một số là số hoàn hảo khi tổng các ước của nó, không kể chính nó, lại bằng nó. Chúng rất hiếm: dưới 10 000 chỉ có bốn số.',
     r'''
print(1 + 2 + 3)  # 6 is perfect
print(1 + 2 + 4 + 7 + 14)  # 28, too
print(1 + 2 + 5)  # 10 is not
''', 'mw:PerfectNumber.html | mf:definitions/perfect-number.html | wv:Số hoàn thiện')
card('square', 'm', 'Square numbers', 'Số chính phương',
     'A square number is a whole number times itself: 0, 1, 4, 9, 16 … To test a number, take the whole part of its root and multiply it by itself. Negative numbers are never squares.',
     'Số chính phương là một số nguyên nhân với chính nó: 0, 1, 4, 9, 16 … Để kiểm tra, lấy phần nguyên của căn bậc hai rồi nhân với chính nó. Số âm không bao giờ là số chính phương.',
     r'''
print([n * n for n in range(8)])
print(6 * 6, 7 * 7)  # 40 lies in between: no square
''', 'mf:square-root.html | py:library/math.html#math.isqrt | wv:Số chính phương')
card('pow2', 'm', 'Powers of two', 'Lũy thừa của 2',
     '1, 2, 4, 8, 16 … double every time, so they grow very fast: 2<sup>10</sup> is about a thousand and 2<sup>20</sup> about a million. Every positive whole number is a sum of different powers of two: that is how binary numbers work.',
     '1, 2, 4, 8, 16 … mỗi lần gấp đôi nên lớn rất nhanh: 2<sup>10</sup> khoảng một nghìn, 2<sup>20</sup> khoảng một triệu. Mọi số nguyên dương đều là tổng của các lũy thừa khác nhau của 2: hệ nhị phân hoạt động như vậy.',
     r'''
print([2 ** i for i in range(8)])
print(2 ** 10, 2 ** 20)
print(bin(13), 8 + 4 + 1)
''', 'we:Power of two | mf:binary-number-system.html | wv:Hệ nhị phân')
card('linear', 'm', 'Linear equations', 'Phương trình bậc nhất',
     'Bring everything with <i>x</i> to one side and the numbers to the other, then divide. If nothing with <i>x</i> is left, there is either no solution or every number is one.',
     'Chuyển mọi thứ có <i>x</i> sang một vế và các số sang vế kia, rồi chia. Nếu không còn <i>x</i> nào thì phương trình vô nghiệm hoặc số nào cũng là nghiệm.',
     r'''
# 5x + 3 = 18   ->   5x = 15   ->   x = 3
x = (18 - 3) / 5
print(x, 5 * x + 3 == 18)
''', 'mf:algebra/linear-equations.html | we:Linear equation | wv:Phương trình tuyến tính')
card('quad', 'm', 'Quadratic equations', 'Phương trình bậc hai',
     'For ax² + bx + c = 0 the number D = b² − 4ac decides: two solutions if it is positive, one if it is 0, no real one if it is negative. And if <i>a</i> is 0, the equation is not quadratic at all.',
     'Với ax² + bx + c = 0, biệt thức D = b² − 4ac quyết định: hai nghiệm nếu dương, một nghiệm nếu bằng 0, không có nghiệm thực nếu âm. Còn nếu <i>a</i> = 0 thì đó không phải là phương trình bậc hai.',
     r'''
a, b, c = 1, -5, 6
print(b * b - 4 * a * c)
for x in (2, 3):
    print(a * x * x + b * x + c)  # both make it 0
''', 'mf:algebra/quadratic-equation.html | we:Quadratic equation | wv:Phương trình bậc hai')
card('zeros', 'm', 'Where does a polynomial become 0?', 'Đa thức bằng 0 ở đâu?',
     'Between a value below 0 and a value above 0 there must be a zero, because the curve has no gaps. Between two neighboring turning points there is at most one. So find the turning points first, then halve the interval.',
     'Giữa một chỗ có giá trị âm và một chỗ có giá trị dương phải có một nghiệm, vì đường cong không đứt đoạn. Giữa hai điểm uốn lượn kề nhau có nhiều nhất một nghiệm. Vì vậy hãy tìm các điểm đó trước, rồi chia đôi khoảng.',
     r'''
def p(x):
    return x ** 3 - 3 * x - 1

for x in (-2, -1, 0, 1, 2):
    print(x, p(x))  # the sign changes three times
''', 'mf:algebra/polynomials-solving.html | we:Bisection method | wv:Phương pháp chia đôi')
card('system', 'm', 'Two equations with two unknowns', 'Hai phương trình, hai ẩn',
     'Each equation is a line, and the solution is the point where they cross. The number a₁b₂ − a₂b₁ tells you what to expect: when it is 0, the lines are parallel and there is no solution, or they are the same line and there are infinitely many.',
     'Mỗi phương trình là một đường thẳng, nghiệm là điểm chúng cắt nhau. Số a₁b₂ − a₂b₁ cho biết trước kết quả: nếu bằng 0 thì hai đường song song và vô nghiệm, hoặc trùng nhau và có vô số nghiệm.',
     r'''
# x + y = 10   and   x - y = 4
x, y = 7, 3
print(x + y, x - y)
print(1 * -1 - 1 * 1)  # not 0: exactly one solution
''', 'mf:algebra/systems-linear-equations.html | we:Cramer\'s rule | wv:Quy tắc Cramer')
card('tri', 'm', 'When do three sides make a triangle?', 'Khi nào ba cạnh tạo thành tam giác?',
     'Each side must be shorter than the other two together, otherwise they cannot meet. If a + b = c, the triangle is squashed flat to a line. For a right angle, the squares tell: a² + b² = c².',
     'Mỗi cạnh phải ngắn hơn tổng hai cạnh kia, nếu không chúng không gặp nhau được. Nếu a + b = c thì tam giác bị dẹt thành một đoạn thẳng. Góc vuông thì xét bình phương: a² + b² = c².',
     r'''
print(3 + 4 > 8)  # False: 3, 4 and 8 never meet
print(3 ** 2 + 4 ** 2 == 5 ** 2)
''', 'mf:geometry/triangle-inequality-theorem.html | mf:triangle.html | wv:Bất đẳng thức tam giác | wv:Tam giác')
card('heron', 'm', 'The area of a triangle', 'Diện tích tam giác',
     'Heron’s formula needs only the three sides: with half the perimeter <i>s</i>, the area is √(s(s − a)(s − b)(s − c)).',
     'Công thức Heron chỉ cần ba cạnh: với nửa chu vi <i>s</i>, diện tích là √(s(s − a)(s − b)(s − c)).',
     r'''
import math
a, b, c = 3, 4, 5
s = (a + b + c) / 2
print(math.sqrt(s * (s - a) * (s - b) * (s - c)))
print(3 * 4 / 2)  # this one has a right angle
''', 'mf:geometry/herons-formula.html | we:Heron\'s formula | wv:Công thức Heron')
card('tricoord', 'm', 'Triangles with coordinates', 'Tam giác trên mặt phẳng tọa độ',
     'The number (x₂ − x₁)(y₃ − y₁) − (x₃ − x₁)(y₂ − y₁) is twice the area, with a sign. The sign tells you on which side of a line a point lies, and 0 means that the three points are on one line.',
     'Số (x₂ − x₁)(y₃ − y₁) − (x₃ − x₁)(y₂ − y₁) bằng hai lần diện tích, có kèm dấu. Dấu cho biết điểm nằm bên nào của đường thẳng, còn 0 nghĩa là ba điểm thẳng hàng.',
     r'''
def turn(x1, y1, x2, y2, x3, y3):
    return (x2 - x1) * (y3 - y1) - (x3 - x1) * (y2 - y1)

print(turn(0, 0, 4, 0, 0, 3))  # 12: the area is 6
print(turn(0, 0, 4, 0, 4, -3))  # on the other side
print(turn(0, 0, 1, 1, 5, 5))  # on one line
''', 'cp:geometry/oriented-triangle-area.html | mw:TriangleInterior.html | mf:geometry/triangle-centers.html')
card('circle', 'm', 'Circles', 'Hình tròn',
     'With the radius <i>r</i>, the distance around a circle is 2πr and the area inside is πr². A point is inside when its distance from the center is smaller than <i>r</i>.',
     'Với bán kính <i>r</i>, chu vi hình tròn là 2πr và diện tích là πr². Một điểm nằm bên trong khi khoảng cách từ nó đến tâm nhỏ hơn <i>r</i>.',
     r'''
import math
r = 10
print(round(2 * math.pi * r, 2), round(math.pi * r * r, 2))
print(6 ** 2 + 7 ** 2 < r ** 2)  # (6, 7) is inside
''', 'mf:geometry/circle.html | mf:geometry/circle-area.html | wv:Đường tròn | wv:Diện tích hình tròn')
card('sphere', 'm', 'Spheres', 'Mặt cầu và khối cầu',
     'A ball with the radius <i>r</i> has the surface 4πr² and the volume 4/3 · πr³. Twice the radius means four times the surface and eight times the volume.',
     'Quả cầu bán kính <i>r</i> có diện tích mặt là 4πr² và thể tích là 4/3 · πr³. Bán kính gấp đôi thì diện tích gấp bốn và thể tích gấp tám.',
     r'''
import math
for r in (1, 2):
    print(r, round(4 * math.pi * r ** 2, 2))
print((2 * 5) ** 3 / 5 ** 3)
''', 'mf:geometry/sphere.html | we:Sphere | wv:Mặt cầu')
card('twocirc', 'm', 'Two circles: do they touch?', 'Hai đường tròn: có chạm nhau không?',
     'Compare the distance of the centers with the sum and the difference of the radii. Further apart than the sum: no contact. Closer than the difference: one lies inside the other. In between they cross. For two spheres it is the same.',
     'So sánh khoảng cách hai tâm với tổng và hiệu hai bán kính. Xa hơn tổng: không chạm nhau. Gần hơn hiệu: hình này nằm trong hình kia. Ở giữa thì chúng cắt nhau. Với hai mặt cầu cũng vậy.',
     r'''
r1, r2 = 5, 2
for distance in (9, 7, 4, 1):
    print(distance, abs(r1 - r2) <= distance <= r1 + r2)
''', 'mw:Circle-CircleIntersection.html | mw:Sphere-SphereIntersection.html | mf:geometry/circle.html')
card('dist', 'm', 'The distance between two points', 'Khoảng cách giữa hai điểm',
     'The way sideways and the way up are the short sides of a right triangle, and the distance is its long side: √(dx² + dy²). In space, dz² is added.',
     'Đoạn đi ngang và đoạn đi dọc là hai cạnh góc vuông của một tam giác vuông, khoảng cách là cạnh huyền: √(dx² + dy²). Trong không gian thì cộng thêm dz².',
     r'''
import math
print(math.sqrt(3 ** 2 + 4 ** 2))
print(math.hypot(3, 4), math.hypot(1, 2, 2))
''', 'mf:algebra/distance-2-points.html | py:library/math.html#math.hypot | wv:Khoảng cách Euclid')
card('coords', 'm', 'Points and quadrants', 'Điểm và góc phần tư',
     'The first number of a point says how far to go right (negative: left), the second how far up (negative: down). The two axes cut the plane into four quadrants, counted from the top right against the clock. Points on an axis belong to none of them.',
     'Số thứ nhất của điểm cho biết đi sang phải bao xa (âm: sang trái), số thứ hai đi lên bao xa (âm: đi xuống). Hai trục chia mặt phẳng thành bốn góc phần tư, đếm từ góc trên bên phải ngược chiều kim đồng hồ. Điểm nằm trên trục không thuộc góc nào.',
     r'''
for x, y in [(3, 2), (-3, 2), (0, 5)]:
    print((x, y), x > 0, y > 0, x * y != 0)
''', 'mf:data/cartesian-coordinates.html | wv:Hệ tọa độ Descartes | wv:Góc phần tư')
card('mirror', 'm', 'Mirroring a point', 'Lấy đối xứng một điểm',
     'A mirror image lies just as far behind the mirror as the point lies in front of it. Only the coordinate that crosses the mirror changes. Draw it on squared paper first.',
     'Ảnh đối xứng nằm phía sau gương đúng bằng khoảng cách điểm nằm phía trước. Chỉ tọa độ đi xuyên qua gương thay đổi. Hãy vẽ thử trên giấy kẻ ô.',
     r'''
x, y = 3, 2
mirror = 5  # the vertical line x = 5
print((2 * mirror - x, y))
print(mirror - 3, 7 - mirror)  # both are 2 away from it
''', 'mf:geometry/reflection.html | we:Reflection (mathematics) | wv:Phép phản xạ')
card('line', 'm', 'The equation of a line', 'Phương trình đường thẳng',
     'A line can be written as ax + by + c = 0. A point lies on it when its coordinates make the left side 0. The numbers <i>a</i> and <i>b</i> must not both be 0.',
     'Đường thẳng có thể viết là ax + by + c = 0. Một điểm nằm trên đường thẳng khi tọa độ của nó làm vế trái bằng 0. Hai số <i>a</i> và <i>b</i> không được cùng bằng 0.',
     r'''
a, b, c = 2, -1, 1  # 2x - y + 1 = 0
for x, y in [(1, 3), (2, 2)]:
    print((x, y), a * x + b * y + c == 0)
''', 'mf:equation_of_line.html | we:Linear equation | wv:Đường thẳng')
card('interval', 'm', 'Inside, on the edge, outside', 'Bên trong, trên biên, bên ngoài',
     'With <code>&lt;=</code> the end points belong to the interval, with <code>&lt;</code> they do not. Always test the end points themselves and their neighbors: that is where most mistakes hide.',
     'Với <code>&lt;=</code> thì hai đầu mút thuộc khoảng, với <code>&lt;</code> thì không. Hãy luôn thử chính hai đầu mút và các số ngay bên cạnh: phần lớn lỗi nằm ở đó.',
     r'''
low, high = 3, 7
for x in (2, 3, 5, 7, 8):
    print(x, low <= x <= high, low < x < high)
''', 'mf:sets/intervals.html | we:Boundary-value analysis | wv:Khoảng (toán học)')
card('testing', 'a', 'Testing your own program', 'Tự kiểm tra chương trình',
     'Do not only try the examples. Try the smallest and the biggest input, 0, negative numbers, equal numbers, and the values right at a border and next to it.',
     'Đừng chỉ thử các ví dụ. Hãy thử dữ liệu nhỏ nhất và lớn nhất, số 0, số âm, các số bằng nhau, và các giá trị ngay tại ranh giới và sát bên cạnh.',
     r'''
def is_child(age):  # children are under 12
    return age < 12

for age in (0, 11, 12, 13):
    print(age, is_child(age))
''', 'we:Boundary-value analysis | we:Edge case | wv:Lỗi Off-by-one')
card('piece', 'm', 'A function with several rules', 'Hàm số có nhiều quy tắc',
     'A piecewise function uses a different formula on each part of the number line. Find out first which part <i>x</i> belongs to, and look closely at the border points.',
     'Hàm số xác định theo từng khoảng dùng công thức khác nhau trên mỗi phần của trục số. Trước hết hãy xem <i>x</i> thuộc phần nào, và để ý kỹ các điểm ranh giới.',
     r'''
def postage(grams):
    if grams <= 20:
        return 4
    if grams <= 100:
        return 8
    return 15

print(postage(20), postage(21), postage(500))
''', 'mf:sets/functions-piecewise.html | we:Piecewise function | wv:Hàm số xác định theo từng khoảng')
card('leap', 'm', 'Leap years', 'Năm nhuận',
     'A year is a leap year if it can be divided by 4. But full centuries are not, except when they can be divided by 400. So 2000 had a 29 February and 1900 had none.',
     'Năm chia hết cho 4 là năm nhuận. Nhưng năm tròn thế kỷ thì không, trừ khi chia hết cho 400. Vì vậy năm 2000 có ngày 29 tháng 2, còn năm 1900 thì không.',
     r'''
for year in (2023, 2024, 1900, 2000):
    print(year, year % 4, year % 100, year % 400)
''', 'mf:leap-years.html | py:library/calendar.html#calendar.isleap | wv:Năm nhuận')
card('months', 'm', 'How long is a month?', 'Một tháng có bao nhiêu ngày?',
     'Keep the twelve lengths in a list and change February in a leap year. After the last day of a month comes the 1st of the next one, and after December a new year begins.',
     'Giữ mười hai độ dài trong một danh sách và đổi tháng 2 nếu là năm nhuận. Sau ngày cuối tháng là ngày 1 của tháng sau, và sau tháng 12 là năm mới.',
     r'''
days = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]
print(days[0], days[3])  # January and April
print(sum(days), sum(days[:2]))  # a year; the days before March
''', 'we:Gregorian calendar | py:library/calendar.html#calendar.monthrange | wv:Lịch Gregorius')
card('daynum', 'm', 'Counting days with one number', 'Đếm ngày bằng một con số',
     'Give every day a number: day 1, day 2, and so on. Then adding days or measuring the time between two dates is just + and −. <code>toordinal()</code> does this in Python.',
     'Đánh số cho mọi ngày: ngày 1, ngày 2, và cứ thế. Khi đó cộng thêm ngày hay đo khoảng cách giữa hai ngày chỉ là phép + và −. Trong Python, <code>toordinal()</code> làm việc này.',
     r'''
from datetime import date
a = date(2023, 1, 1).toordinal()
b = date(2024, 1, 1).toordinal()
print(b - a)
print(date.fromordinal(b + 31))
''', 'py:library/datetime.html#datetime.date.toordinal | rp:python-datetime | wv:Lịch Gregorius')
card('weekday', 'm', 'Which day of the week?', 'Thứ mấy trong tuần?',
     'The weekdays repeat every 7 days. If you know the weekday of one date, count the days to the other one and take the remainder by 7.',
     'Các thứ lặp lại sau mỗi 7 ngày. Nếu biết thứ của một ngày, hãy đếm số ngày đến ngày kia rồi lấy phần dư khi chia cho 7.',
     r'''
from datetime import date
print(100 % 7)  # 100 days are 14 weeks and 2 days
print(date(2024, 1, 1).weekday())  # 0 is Monday
''', 'py:library/datetime.html#datetime.date.weekday | we:Determination of the day of the week | wv:Công thức Zeller')
card('nest', 'm', 'Roots inside roots', 'Căn lồng trong căn',
     'Start at the innermost root and work your way out. Every round adds the next number and takes one more root.',
     'Bắt đầu từ căn trong cùng rồi tính dần ra ngoài. Mỗi lượt cộng thêm số tiếp theo rồi lấy thêm một lần căn.',
     r'''
import math
# the root of (10 + the root of (30 + the root of 36))
x = math.sqrt(36)
x = math.sqrt(30 + x)
x = math.sqrt(10 + x)
print(x)
''', 'we:Nested radical | mw:NestedRadical.html | py:library/math.html#math.sqrt')
card('contf', 'm', 'Fractions inside fractions', 'Phân số lồng trong phân số',
     'A continued fraction is worked out from the bottom to the top: turn the last fraction over, add the next number, and repeat. With <code>Fraction</code> the result stays exact.',
     'Liên phân số được tính từ dưới lên: nghịch đảo phân số cuối, cộng số tiếp theo, rồi lặp lại. Dùng <code>Fraction</code> thì kết quả luôn chính xác.',
     r'''
from fractions import Fraction
x = Fraction(4)
x = 3 + 1 / x          # 3 + 1/4
x = 2 + 1 / x
print(x, float(x))
''', 'we:Simple continued fraction | py:library/fractions.html | wv:Liên phân số')
card('root', 'm', 'Other roots: cube root and more', 'Các căn khác: căn bậc ba và hơn nữa',
     'The <i>n</i>-th root is the power 1/<i>n</i>. A negative number has a real root only when <i>n</i> is odd: take the root of <code>abs(x)</code> and put the minus sign back.',
     'Căn bậc <i>n</i> chính là lũy thừa 1/<i>n</i>. Số âm chỉ có căn thực khi <i>n</i> lẻ: lấy căn của <code>abs(x)</code> rồi đặt lại dấu trừ.',
     r'''
print(16 ** 0.5, 81 ** 0.25)
print(round(8 ** (1 / 3), 9))
print((-2) ** 3)  # so the cube root of -8 is -2
''', 'mf:numbers/nth-root.html | mf:numbers/cube-root.html | wv:Căn bậc n')
card('sine', 'm', 'Angles in radians, and the sine', 'Góc theo radian và hàm sin',
     'Python measures angles in radians: half a turn, 180°, is π. The sine goes up and down between −1 and 1 and repeats after every full turn, 2π.',
     'Python đo góc bằng radian: nửa vòng, 180°, là π. Hàm sin lên xuống giữa −1 và 1, lặp lại sau mỗi vòng trọn vẹn, tức là 2π.',
     r'''
import math
print(math.radians(180))
print(round(math.sin(math.pi / 6), 6))
print(math.isclose(math.sin(1), math.sin(1 + 2 * math.pi)))
''', 'mf:sine-cosine-tangent.html | mf:geometry/radians.html | py:library/math.html#math.sin | wv:Radian')
card('fib', 'm', 'Fibonacci numbers', 'Dãy Fibonacci',
     'Every number is the sum of the two before it: 1, 1, 2, 3, 5, 8, 13 … You only ever need the last two. A simple recursive function works out the same numbers over and over again and gets terribly slow.',
     'Mỗi số bằng tổng hai số đứng trước: 1, 1, 2, 3, 5, 8, 13 … Lúc nào cũng chỉ cần hai số cuối. Hàm đệ quy đơn giản tính đi tính lại cùng những số đó nên rất chậm.',
     r'''
print(5 + 8, 8 + 13, 13 + 21)
print(21 / 13, 34 / 21, 55 / 34)  # close to 1.618
''', 'mf:numbers/fibonacci-sequence.html | rp:fibonacci-sequence-python | wv:Dãy Fibonacci')
card('horner', 'm', 'Working out a polynomial quickly', 'Tính giá trị đa thức thật nhanh',
     'Horner’s trick: 2x² + 3x + 5 is the same as (2x + 3)x + 5. Go through the coefficients from the highest power down; each step multiplies by <i>x</i> and adds the next one. No powers are needed.',
     'Mẹo của Horner: 2x² + 3x + 5 cũng là (2x + 3)x + 5. Đi qua các hệ số từ bậc cao xuống thấp; mỗi bước nhân với <i>x</i> rồi cộng hệ số tiếp theo. Không cần tính lũy thừa.',
     r'''
x = 10
print(2 * x ** 2 + 3 * x + 5)
print((2 * x + 3) * x + 5)
''', 'we:Horner\'s method | wv:Lược đồ Horner')
card('poly', 'm', 'Polynomials as lists', 'Đa thức dưới dạng danh sách',
     'A polynomial such as 5x² − 4 can be stored as the list of its coefficients, with a 0 for every missing power. To add two polynomials, add the numbers in front of equal powers. Zeros at the top must go away, so that the degree is right.',
     'Một đa thức như 5x² − 4 có thể lưu thành danh sách hệ số, lũy thừa nào thiếu thì ghi 0. Muốn cộng hai đa thức, hãy cộng các hệ số của cùng lũy thừa. Phải bỏ các số 0 ở bậc cao nhất để bậc của đa thức đúng.',
     r'''
p = [-4, 0, 5]  # p[i] belongs to x ** i
x = 2
print(p[2] * x ** 2 + p[1] * x + p[0])
print(len(p) - 1)  # the degree
''', 'mf:algebra/polynomials.html | mf:algebra/polynomials-adding-subtracting.html | wv:Đa thức')
card('polymul', 'm', 'Multiplying polynomials', 'Nhân đa thức',
     'Take every part of the first times every part of the second, and add up what belongs to the same power: x<sup>i</sup> · x<sup>j</sup> = x<sup>i+j</sup>.',
     'Lấy mỗi phần của đa thức thứ nhất nhân với mỗi phần của đa thức thứ hai, rồi cộng những gì thuộc cùng một lũy thừa: x<sup>i</sup> · x<sup>j</sup> = x<sup>i+j</sup>.',
     r'''
# (x + 2)(x + 3) = x*x + 3x + 2x + 6
x = 10
print((x + 2) * (x + 3), x ** 2 + 5 * x + 6)
''', 'mf:algebra/polynomials-multiplying.html | mf:exponent.html | wv:Đa thức')
card('polydiv', 'm', 'Dividing polynomials', 'Chia đa thức',
     'It works like long division at school: divide the leading parts, multiply back, subtract, and repeat until the rest has a smaller degree than the divisor. <code>Fraction</code> keeps the coefficients exact.',
     'Cách làm giống phép chia đặt tính ở trường: chia hai hạng tử bậc cao nhất, nhân ngược lại, trừ đi, rồi lặp lại cho đến khi phần dư có bậc nhỏ hơn đa thức chia. <code>Fraction</code> giữ cho hệ số luôn chính xác.',
     r'''
# x*x + 5x + 7  divided by  x + 2  is  x + 3, remainder 1
x = 10
print(x ** 2 + 5 * x + 7, (x + 2) * (x + 3) + 1)
''', 'mf:algebra/polynomials-division-long.html | py:library/fractions.html | wv:Đa thức')
card('deriv', 'm', 'Derivatives: how steep is it?', 'Đạo hàm: dốc bao nhiêu?',
     'The derivative tells how steep a curve is at every point. For a power there is a simple rule: x<sup>n</sup> becomes n · x<sup>n−1</sup>. A number in front stays in front, and a plain number becomes 0.',
     'Đạo hàm cho biết đường cong dốc bao nhiêu tại mỗi điểm. Với lũy thừa có quy tắc đơn giản: x<sup>n</sup> thành n · x<sup>n−1</sup>. Hệ số đứng trước giữ nguyên, còn hằng số thành 0.',
     r'''
def f(x):
    return x ** 3

h = 0.0001  # a tiny step
print(round((f(2 + h) - f(2)) / h, 2))
print(3 * 2 ** 2)  # the rule gives 3 * x ** 2
''', 'mf:calculus/derivatives-introduction.html | mf:calculus/derivatives-rules.html | wv:Đạo hàm')
card('comb', 'm', 'Counting choices', 'Đếm số cách chọn',
     '<i>n</i> different things can stand in a row in <i>n</i>! ways. If you only choose some and the order does not matter, there are fewer: <code>math.comb(n, k)</code>. For pairs that is n · (n − 1) ÷ 2.',
     '<i>n</i> vật khác nhau xếp thành hàng được <i>n</i>! cách. Nếu chỉ chọn một số vật và không kể thứ tự thì ít hơn: <code>math.comb(n, k)</code>. Với các cặp, số cách là n · (n − 1) ÷ 2.',
     r'''
import math
print(math.factorial(4))
print(math.comb(5, 2), 5 * 4 // 2)
''', 'mf:combinatorics/combinations-permutations.html | py:library/math.html#math.comb | wv:Tổ hợp (toán học)')
card('cases', 'm', 'Counting all the cases', 'Đếm mọi trường hợp',
     'When there are only a few cases, list them all. Two coins have 2 · 2 = 4 results, because heads and then tails is a different case from tails and then heads.',
     'Khi chỉ có ít trường hợp, hãy liệt kê hết. Hai đồng xu có 2 · 2 = 4 kết quả, vì ngửa rồi sấp khác với sấp rồi ngửa.',
     r'''
coin = ["heads", "tails"]
for a in coin:
    for b in coin:
        print(a, b)
''', 'mf:data/probability.html | rp:nested-loops-python | wv:Toán học tổ hợp')
card('matmul', 'm', 'Multiplying matrices', 'Nhân hai ma trận',
     'A cell of the product comes from a row of the first matrix and a column of the second: multiply them pair by pair and add everything up. So the rows of the first must be as long as the columns of the second.',
     'Mỗi ô của tích được tính từ một hàng của ma trận thứ nhất và một cột của ma trận thứ hai: nhân từng cặp rồi cộng lại. Vì vậy hàng của ma trận thứ nhất phải dài bằng cột của ma trận thứ hai.',
     r'''
row = [2, 0, 1]
column = [5, 4, 3]
print(2 * 5 + 0 * 4 + 1 * 3)  # one cell of the product
''', 'mf:algebra/matrix-multiplying.html | we:Matrix multiplication | wv:Phép nhân ma trận')
card('det', 'm', 'Determinants', 'Định thức',
     'The determinant is one number that says a lot about a square matrix: if it is 0, the matrix has no inverse. For 2 × 2 it is ad − bc. For bigger ones, clear the numbers below the diagonal row by row, and then multiply the diagonal. Every exchange of two rows changes the sign.',
     'Định thức là một con số cho biết nhiều điều về ma trận vuông: nếu bằng 0 thì ma trận không có nghịch đảo. Với cỡ 2 × 2, nó là ad − bc. Với cỡ lớn hơn, khử các số dưới đường chéo theo từng hàng rồi nhân các số trên đường chéo. Mỗi lần đổi chỗ hai hàng thì đổi dấu.',
     r'''
a, b = 3, 1
c, d = 6, 4
print(a * d - b * c)
# second row minus 2 times the first one: 0 and 2
print(3 * 2)
''', 'mf:algebra/matrix-determinant.html | cp:linear_algebra/determinant-gauss.html | wv:Định thức | wv:Phép khử Gauss')
card('inv', 'm', 'The inverse of a matrix', 'Ma trận nghịch đảo',
     'A matrix times its inverse gives the identity matrix, with ones on the diagonal and zeros elsewhere. Write the identity next to your matrix and change both with the same row steps until the left side is the identity.',
     'Ma trận nhân với nghịch đảo của nó cho ma trận đơn vị, có số 1 trên đường chéo và số 0 ở chỗ khác. Viết ma trận đơn vị bên cạnh ma trận của bạn và biến đổi cả hai bằng cùng các bước trên hàng, đến khi bên trái là ma trận đơn vị.',
     r'''
# [[2, 0], [0, 4]] and its inverse [[0.5, 0], [0, 0.25]]
print(2 * 0.5, 0 * 0.25)
print(0 * 0.5, 4 * 0.25)
''', 'mf:algebra/matrix-inverse.html | cp:linear_algebra/linear-system-gauss.html | wv:Ma trận khả nghịch')
card('diag', 'm', 'The diagonals of a square', 'Các đường chéo của bảng vuông',
     'On the main diagonal the row and the column number are the same. On the other one they always add up to <i>n</i> − 1. Above the main diagonal the column number is bigger, below it the row number.',
     'Trên đường chéo chính, số hàng và số cột bằng nhau. Trên đường chéo phụ, tổng của chúng luôn là <i>n</i> − 1. Phía trên đường chéo chính số cột lớn hơn, phía dưới số hàng lớn hơn.',
     r'''
n = 4
for i in range(n):
    print((i, i), (i, n - 1 - i))
''', 'we:Main diagonal | mf:algebra/matrix-types.html | wv:Đường chéo chính')
card('turn', 'm', 'Flipping and turning a matrix', 'Lật và xoay ma trận',
     'When you transpose a matrix, its rows become columns: cell (r, c) moves to (c, r). A turn by 90° is a transpose followed by a flip. Mark one corner on paper and see where it goes.',
     'Khi chuyển vị, hàng thành cột: ô (r, c) chuyển đến (c, r). Xoay 90° là chuyển vị rồi lật. Hãy đánh dấu một góc trên giấy và xem nó đi đâu.',
     r'''
grid = [["a", "b", "c"],
        ["d", "e", "f"]]
for column in zip(*grid):  # the columns become rows
    print(*column)
''', 'we:Transpose | rp:python-zip-function | wv:Ma trận chuyển vị')
card('magic', 'm', 'Magic squares', 'Ma phương',
     'In a magic square all rows, all columns and both diagonals have the same sum. With the numbers 1 to n² that sum is n · (n² + 1) ÷ 2, so 15 for a 3 × 3 square. For odd sizes there is an old rule: always go one step up and to the right.',
     'Trong ma phương, mọi hàng, mọi cột và hai đường chéo có cùng một tổng. Với các số từ 1 đến n², tổng đó là n · (n² + 1) ÷ 2, tức là 15 với cỡ 3 × 3. Với cỡ lẻ có một quy tắc cổ: luôn đi lên một ô và sang phải một ô.',
     r'''
square = [[2, 7, 6], [9, 5, 1], [4, 3, 8]]
print([sum(row) for row in square])
print(2 + 5 + 8, 6 + 5 + 4)
''', 'we:Magic square | mw:MagicSquare.html | wv:Ma trận kì ảo')
card('mean', 'm', 'The average', 'Trung bình cộng',
     'Add everything up and divide by how many there are. If there may be nothing to count, check that first, or you divide by 0.',
     'Cộng tất cả lại rồi chia cho số lượng. Nếu có thể không có phần tử nào, hãy kiểm tra trước, nếu không bạn sẽ chia cho 0.',
     r'''
print((6 + 9 + 9) / 3)
marks = []
print(sum(marks) / len(marks) if marks else "no marks yet")
''', 'mf:mean.html | py:library/statistics.html#statistics.mean | wv:Trung bình cộng')
card('gmean', 'm', 'The geometric mean', 'Trung bình nhân',
     'Multiply all <i>n</i> numbers and take the <i>n</i>-th root. The geometric mean of 2 and 8 is 4: 2, 4, 8 doubles every time. A product of many numbers gets huge, so adding up logarithms is safer.',
     'Nhân tất cả <i>n</i> số rồi lấy căn bậc <i>n</i>. Trung bình nhân của 2 và 8 là 4: 2, 4, 8 mỗi lần gấp đôi. Tích của nhiều số rất lớn, nên cộng các logarit thì an toàn hơn.',
     r'''
import math
print((2 * 8) ** 0.5)
print(round((1 * 3 * 9) ** (1 / 3), 9))
print(round(math.exp((math.log(2) + math.log(8)) / 2), 9))
''', 'mf:numbers/geometric-mean.html | py:library/statistics.html#statistics.geometric_mean | wv:Trung bình nhân')
card('median', 'm', 'The middle value', 'Số ở giữa',
     'Sort the numbers: the one in the middle is the median. Half of the others are smaller, half are bigger. If two numbers share the middle, people usually take their average.',
     'Sắp xếp các số: số ở giữa là trung vị. Một nửa các số còn lại nhỏ hơn, một nửa lớn hơn. Nếu có hai số cùng ở giữa, người ta thường lấy trung bình cộng của chúng.',
     r'''
numbers = sorted([9, 2, 7, 4, 5])
print(numbers, numbers[len(numbers) // 2])
''', 'mf:median.html | py:library/statistics.html#statistics.median | wv:Số trung vị')
card('frac', 'm', 'Calculating with fractions', 'Tính toán với phân số',
     'To add fractions, give them the same denominator first. To multiply, take top times top and bottom times bottom. To divide, multiply by the fraction turned over. In the end reduce, and keep the minus sign on top.',
     'Muốn cộng phân số, trước hết quy đồng mẫu số. Muốn nhân, lấy tử nhân tử, mẫu nhân mẫu. Muốn chia, nhân với phân số đảo ngược. Cuối cùng rút gọn và để dấu trừ ở tử số.',
     r'''
# 1/4 + 1/6: the common denominator is 12
print(12 // 4, "twelfths and", 12 // 6, "twelfths")
print(round((1 / 4 + 1 / 6) * 12, 9))
''', 'mf:fractions.html | mf:fractions_addition.html | mf:fractions_division.html | wv:Phân số')
card('reduce', 'm', 'Lowest terms', 'Rút gọn phân số',
     'Divide the top and the bottom by their greatest common divisor. Then make sure that the denominator is positive, and write 0 as 0/1.',
     'Chia cả tử và mẫu cho ước chung lớn nhất của chúng. Sau đó bảo đảm mẫu số là số dương, và viết 0 thành 0/1.',
     r'''
import math
print(math.gcd(18, 24))
print(18 // 6, "/", 24 // 6)
''', 'mf:simplifying-fractions.html | py:library/math.html#math.gcd | wv:Phân số tối giản')
card('mixed', 'm', 'Mixed numbers', 'Hỗn số',
     '2 3/4 means 2 whole ones and 3 quarters: (2 · 4 + 3)/4 = 11/4. Dividing 11 by 4 takes you back: 2, remainder 3. For negative numbers, put the sign aside first.',
     '2 3/4 nghĩa là 2 đơn vị và 3 phần tư: (2 · 4 + 3)/4 = 11/4. Chia 11 cho 4 sẽ quay lại: được 2, dư 3. Với số âm, hãy để dấu riêng ra trước.',
     r'''
print(2 * 4 + 3)
print(divmod(11, 4))
print(divmod(-11, 4))  # not what you want here
''', 'mf:mixed-fractions.html | mf:numbers/division-remainder.html | wv:Phân số')
card('cmpfrac', 'm', 'Which fraction is bigger?', 'Phân số nào lớn hơn?',
     'Multiply crosswise: a/b is bigger than c/d exactly when a · d is bigger than c · b, as long as both denominators are positive. This needs no decimal numbers, so nothing is rounded.',
     'Nhân chéo: a/b lớn hơn c/d đúng khi a · d lớn hơn c · b, miễn là cả hai mẫu số đều dương. Cách này không dùng số thập phân nên không bị làm tròn.',
     r'''
# 2/3 or 3/5?
print(2 * 5, 3 * 3)  # 10 is more, so 2/3 is bigger
print(2 / 3 > 3 / 5)
''', 'mf:comparing-fractions.html | mf:fractions.html | wv:Phân số')
card('cplx', 'm', 'Complex numbers', 'Số phức',
     'A complex number has two parts, for example 2 + 3i. Add the parts separately. To multiply, take every part times every part and remember that i · i = −1. Python writes <code>j</code> instead of i.',
     'Số phức có hai phần, ví dụ 2 + 3i. Cộng từng phần riêng. Khi nhân, lấy mỗi phần nhân với mỗi phần và nhớ rằng i · i = −1. Python viết <code>j</code> thay cho i.',
     r'''
z = 2 + 3j
w = 1 - 1j
print(z + w, z * w)
print(z.real, z.imag)
''', 'mf:numbers/complex-numbers.html | mf:algebra/complex-number-multiply.html | rp:python-complex-numbers | wv:Số phức')
card('chess', 'm', 'How the chess pieces move', 'Các quân cờ đi thế nào',
     'Look at the distance in columns, <code>abs(x1 - x2)</code>, and in rows, <code>abs(y1 - y2)</code>. A rook keeps one of them at 0, a bishop makes both equal, a queen may do either, a king goes at most 1 each way, and a knight makes 2 and 1.',
     'Hãy xét khoảng cách theo cột, <code>abs(x1 - x2)</code>, và theo hàng, <code>abs(y1 - y2)</code>. Xe giữ một trong hai bằng 0, tượng đi sao cho hai số bằng nhau, hậu đi được cả hai kiểu, vua đi nhiều nhất 1 ô mỗi chiều, còn mã đi 2 và 1.',
     r'''
x1, y1, x2, y2 = 2, 1, 7, 4
print(abs(x1 - x2), abs(y1 - y2))
''', 'we:Rules of chess | we:Knight (chess) | wv:Cờ vua')
card('pigeon', 'm', 'The worst case', 'Trường hợp xấu nhất',
     'Imagine the worst possible luck, and then one step more. With 12 months, 12 people may all have their birthday in different months, but the 13th must share one. That is the pigeonhole principle.',
     'Hãy tưởng tượng điều xui xẻo nhất có thể, rồi thêm một bước nữa. Có 12 tháng, 12 người có thể sinh vào 12 tháng khác nhau, nhưng người thứ 13 chắc chắn trùng tháng với ai đó. Đó là nguyên lý ngăn kéo.',
     r'''
months = 12
for people in (12, 13):
    print(people, people > months)  # must two share a month?
''', 'we:Pigeonhole principle | wv:Nguyên lý ngăn kéo Dirichlet')
card('crt', 'm', 'Riddles about remainders', 'Câu đố về số dư',
     'Numbers with the same remainder come at regular distances: remainder 3 by 4 means 3, 7, 11, 15 … To meet two conditions at once, walk along one list and test the other. If the divisors have no common factor, the answers repeat after their product.',
     'Các số có cùng số dư cách đều nhau: chia 4 dư 3 nghĩa là 3, 7, 11, 15 … Để thỏa hai điều kiện cùng lúc, hãy đi theo dãy thứ nhất và kiểm tra điều kiện thứ hai. Nếu các số chia không có ước chung, đáp án lặp lại sau tích của chúng.',
     r'''
print(list(range(3, 40, 4)))  # remainder 3 by 4
print([n for n in range(3, 40, 4) if n % 5 == 1])
''', 'we:Chinese remainder theorem | cp:algebra/chinese-remainder-theorem.html | wv:Định lý số dư Trung Quốc')
card('pct', 'm', 'Percent and growth', 'Phần trăm và tăng trưởng',
     '20% of a number is the number times 20, divided by 100. When something grows every year, the next year starts from the new, bigger amount. With whole coins, <code>//</code> rounds each step down.',
     '20% của một số là số đó nhân 20 rồi chia 100. Khi một thứ tăng mỗi năm, năm sau tính từ số mới, lớn hơn. Với đồng xu nguyên, <code>//</code> làm tròn xuống ở mỗi bước.',
     r'''
coins = 250
print(coins * 20 // 100)  # 20% of 250
coins += coins * 20 // 100
print(coins, coins * 20 // 100)  # next year it is more
''', 'mf:percentage.html | mf:money/compound-interest.html | wv:Lãi kép')

# ===================== Algorithms =====================
card('search', 'a', 'Searching through a list', 'Tìm trong danh sách',
     'Walk through the list and keep the best item so far. Start with something from the list itself, not with 0: all the numbers could be negative.',
     'Đi qua danh sách và giữ lại phần tử tốt nhất cho đến lúc này. Hãy bắt đầu bằng một phần tử của chính danh sách, đừng bắt đầu bằng 0: có thể mọi số đều âm.',
     r'''
words = ["sea", "mountain", "river"]
best = words[0]
for word in words:
    if len(word) > len(best):
        best = word
print(best)
''', 'rp:python-min-and-max | we:Linear search | wv:Tìm kiếm tuần tự')
card('first', 'a', 'The first or the last match', 'Phần tử đầu tiên hay cuối cùng thỏa điều kiện',
     'For the first match, stop at once with <code>break</code>. For the last one, go on and overwrite your answer, or start from the end. And decide what to print when nothing matches.',
     'Nếu cần phần tử đầu tiên, dừng ngay bằng <code>break</code>. Nếu cần phần tử cuối cùng, cứ đi tiếp và ghi đè câu trả lời, hoặc duyệt từ cuối. Và hãy nghĩ xem in gì khi không có phần tử nào thỏa.',
     r'''
words = ["sea", "sun", "moon", "star", "sky"]
print(next((w for w in words if len(w) == 4), "none"))
print(next((w for w in reversed(words) if len(w) == 4), "none"))
print(next((w for w in words if len(w) == 9), "none"))
''', 'py:builtins/functions.html#next | rp:python-break | wv:Tìm kiếm tuần tự')
card('where', 'a', 'Remembering the position', 'Ghi nhớ vị trí',
     'Keep the position instead of the value: the value is then simply the item at that position. With <code>&lt;</code> you keep the first of several equal items, with <code>&lt;=</code> the last one.',
     'Hãy giữ vị trí thay vì giá trị: khi đó giá trị chính là phần tử ở vị trí ấy. Dùng <code>&lt;</code> thì giữ phần tử đầu tiên trong các phần tử bằng nhau, dùng <code>&lt;=</code> thì giữ phần tử cuối.',
     r'''
words = ["river", "sea", "sun", "lake"]
where = 0
for i in range(len(words)):
    if len(words[i]) < len(words[where]):
        where = i
print(where, words[where])
''', 'rp:python-enumerate | py:builtins/functions.html#enumerate | wv:Tìm kiếm tuần tự')
card('counting', 'a', 'Counting what passes a test', 'Đếm những phần tử thỏa điều kiện',
     'Start a counter at 0 and add 1 for every match. In Python <code>True</code> counts as 1, so a <code>sum()</code> over the tests counts, too.',
     'Bắt đầu bộ đếm từ 0 và cộng 1 cho mỗi phần tử thỏa. Trong Python, <code>True</code> được tính là 1, nên <code>sum()</code> các điều kiện cũng là đếm.',
     r'''
words = ["sun", "planet", "sea"]
short = 0
for word in words:
    if len(word) == 3:
        short += 1
print(short, sum(len(w) == 3 for w in words))
''', 'rp:python-for-loop | rp:python-sum-function | py:builtins/functions.html#sum')
card('sieve', 'a', 'Finding all primes: the sieve', 'Tìm mọi số nguyên tố: sàng Eratosthenes',
     'Write down all numbers from 2 on. The first one that is not crossed out is a prime; cross out all its multiples and go on. For a whole list of primes this is much faster than testing every number.',
     'Viết ra mọi số từ 2 trở đi. Số đầu tiên chưa bị gạch là số nguyên tố; gạch mọi bội của nó rồi làm tiếp. Khi cần cả danh sách số nguyên tố, cách này nhanh hơn nhiều so với thử từng số.',
     r'''
left = list(range(2, 20))
left = [n for n in left if n == 2 or n % 2 != 0]
print(left)  # the multiples of 2 are gone
left = [n for n in left if n == 3 or n % 3 != 0]
print(left)  # and now those of 3
''', 'cp:algebra/sieve-of-eratosthenes.html | vn:algo/algebra/prime_sieve | wv:Sàng Eratosthenes')
card('bisect', 'a', 'Halving the interval', 'Phương pháp chia đôi',
     'You look for the point where a growing function reaches a value. Try the middle: if it is too small, go on in the right half, otherwise in the left one. Every step halves the interval, so 50 steps are plenty.',
     'Bạn tìm điểm mà một hàm số tăng đạt tới một giá trị. Thử điểm giữa: nếu còn nhỏ quá thì tìm tiếp ở nửa bên phải, ngược lại ở nửa bên trái. Mỗi bước thu khoảng tìm còn một nửa, nên 50 bước là quá đủ.',
     r'''
low, high = 0.0, 2.0  # where is x + x * x equal to 3?
for _ in range(30):
    middle = (low + high) / 2
    if middle + middle * middle < 3:
        low = middle
    else:
        high = middle
print(round(low, 4))
''', 'we:Bisection method | cp:num_methods/binary_search.html | wv:Phương pháp chia đôi')
card('binsearch', 'a', 'Binary search', 'Tìm kiếm nhị phân',
     'In a sorted list, look at the middle first: half of the list is then out of the question. A million items need only 20 looks. The module <code>bisect</code> finds the place where a value belongs.',
     'Trong danh sách đã sắp xếp, hãy xem phần tử ở giữa trước: một nửa danh sách bị loại ngay. Một triệu phần tử chỉ cần 20 lần xem. Thư viện <code>bisect</code> tìm vị trí mà một giá trị nên đứng.',
     r'''
from bisect import bisect_left
heights = [120, 131, 140, 152]
print(bisect_left(heights, 140))
print(bisect_left(heights, 135))  # it would stand here
''', 'rp:binary-search-python | py:library/bisect.html | vn:algo/basic/binary-search')
card('sortalgo', 'a', 'How does sorting work?', 'Sắp xếp hoạt động thế nào?',
     'Bubble sort compares neighbors and swaps them if they stand in the wrong order; after one round the biggest item is at the end. Faster methods split the list in halves. Watch them all move on VisuAlgo.',
     'Sắp xếp nổi bọt so sánh hai phần tử cạnh nhau và đổi chỗ nếu sai thứ tự; sau một lượt, phần tử lớn nhất nằm ở cuối. Các cách nhanh hơn chia đôi danh sách. Hãy xem chúng chuyển động trên VisuAlgo.',
     r'''
a = [5, 2, 4, 1]
for i in range(len(a) - 1):  # one round
    if a[i] > a[i + 1]:
        a[i], a[i + 1] = a[i + 1], a[i]
    print(a)
''', 'vg:sorting | rp:sorting-algorithms-python | vn:algo/basic/sorting')
card('twoptr', 'a', 'Two pointers: working from both ends', 'Hai con trỏ: đi từ hai đầu',
     'Put one finger on the first item and one on the last, and move them towards each other. That way pairs from both ends are handled in one walk.',
     'Đặt một ngón tay ở phần tử đầu và một ngón ở phần tử cuối, rồi di chuyển chúng lại gần nhau. Nhờ vậy các cặp từ hai đầu được xử lý trong một lượt.',
     r'''
team = ["An", "Binh", "Chi", "Dung"]
left, right = 0, len(team) - 1
while left < right:
    print(team[left], "plays", team[right])
    left += 1
    right -= 1
''', 'rp:python-reverse-list | vn:algo/basic/two-pointers')
card('merge', 'a', 'Merging two sorted lists', 'Trộn hai danh sách đã sắp xếp',
     'Compare only the first item of each list and take the smaller one. When one list is empty, the rest of the other follows. This needs one walk, not a new sort.',
     'Chỉ so sánh phần tử đầu của mỗi danh sách và lấy số nhỏ hơn. Khi một danh sách hết, nối phần còn lại của danh sách kia. Cách này chỉ cần một lượt, không phải sắp xếp lại.',
     r'''
a, b = [1, 4, 9], [2, 3, 10]
print(min(a[0], b[0]))      # takes 1 from a
print(min(a[1], b[0]))      # takes 2 from b
print(min(a[1], b[1]))      # takes 3 from b
''', 'we:Merge algorithm | vg:sorting | rp:sorting-algorithms-python | wv:Sắp xếp trộn')
card('rotate', 'a', 'Moving everything by one place', 'Dời mọi phần tử một chỗ',
     'If you overwrite an item before you have saved it, it is gone. So keep the one that falls off the end, move the others, and put it back at the other side.',
     'Nếu ghi đè một phần tử trước khi lưu lại thì nó sẽ mất. Vì vậy hãy giữ phần tử rơi ra ở đầu này, dời các phần tử khác, rồi đặt nó vào đầu kia.',
     r'''
a, b, c = "x", "y", "z"
saved = a
a = b
b = c
c = saved
print(a, b, c)
''', 'py:builtins/stdtypes.html#common-sequence-operations | rp:python-list')
card('prefix', 'a', 'Prefix sums', 'Tổng tiền tố (mảng cộng dồn)',
     'Write down the running total once. The sum of any part of the list is then the difference of two totals, without adding anything up again.',
     'Ghi lại tổng cộng dồn một lần. Khi đó tổng của một đoạn bất kỳ là hiệu của hai tổng cộng dồn, không cần cộng lại từ đầu.',
     r'''
steps = [3, 1, 4, 1, 5]
total = [0]
for s in steps:
    total.append(total[-1] + s)
print(total)
print(total[4] - total[1], 1 + 4 + 1)
''', 'we:Prefix sum | py:library/itertools.html#itertools.accumulate | vn:algo/data-structures/prefix-sum-and-difference-array')
card('prefix2', 'a', 'Sums of rectangles', 'Tổng của hình chữ nhật',
     'Running totals work in a grid, too: keep for every cell the sum of everything above and to the left of it. The sum of any rectangle then needs only four of these numbers.',
     'Tổng cộng dồn cũng dùng được trong bảng: với mỗi ô, giữ tổng của mọi ô ở phía trên và bên trái. Khi đó tổng của một hình chữ nhật bất kỳ chỉ cần bốn con số như vậy.',
     r'''
# cells:  1 2      totals:  1  3
#         3 4               4 10
print(10 - 3)  # the lower row: 3 + 4
print(10 - 3 - 4 + 1)  # only the cell with the 4
''', 'we:Summed-area table | cp:dynamic_programming/zero_matrix.html | vn:algo/data-structures/prefix-sum-and-difference-array')
card('runs', 'a', 'Runs: neighbors that follow a rule', 'Đoạn liên tiếp theo một quy tắc',
     'Go through the list and compare each item with the one before it. As long as the rule holds, the run gets longer; otherwise it ends and a new one starts. Do not forget the last run.',
     'Đi qua danh sách và so sánh mỗi phần tử với phần tử trước. Chừng nào còn đúng quy tắc thì đoạn dài thêm; nếu không, đoạn kết thúc và đoạn mới bắt đầu. Đừng quên đoạn cuối cùng.',
     r'''
from itertools import groupby
for letter, group in groupby("aabbbc"):
    print(letter, len(list(group)))
''', 'py:library/itertools.html#itertools.groupby | rp:python-itertools | we:Run-length encoding')
card('subarr', 'a', 'Parts of a list: start and end', 'Đoạn con: đầu và cuối',
     'A part without gaps is given by where it starts and where it ends. A list of <i>n</i> items has n · (n + 1) ÷ 2 such parts, so with long lists you cannot look at all of them.',
     'Một đoạn liền nhau được xác định bởi chỗ bắt đầu và chỗ kết thúc. Danh sách <i>n</i> phần tử có n · (n + 1) ÷ 2 đoạn như vậy, nên với danh sách dài không thể xét hết.',
     r'''
s = "abcd"
for start in range(3):
    print(s[start:start + 2])  # the parts with 2 letters
print(4 * 5 // 2, "parts in all")
''', 'rp:nested-loops-python | py:builtins/stdtypes.html#common-sequence-operations | mf:algebra/triangular-numbers.html')
card('maxsub', 'a', 'The best part of a list', 'Đoạn có tổng lớn nhất',
     'Kadane’s idea: at every item ask whether it is better to carry on with the sum so far or to start afresh here. A sum below zero never helps, so drop it.',
     'Ý tưởng của Kadane: ở mỗi phần tử, hãy hỏi nên cộng tiếp vào tổng đang có hay bắt đầu lại từ đây. Tổng âm không bao giờ có lợi, vì vậy hãy bỏ nó đi.',
     r'''
a = [2, -5, 4, 3]
print(sum(a), sum(a[2:]))  # the whole list, the last two
print(2 + -5)  # below zero: better start again
''', 'we:Maximum subarray problem | cp:others/maximum_average_segment.html | wv:Bài toán mảng con lớn nhất')
card('dp', 'a', 'Dynamic programming', 'Quy hoạch động',
     'Solve the small cases first and write the answers in a table. Every bigger case is then put together from smaller ones you already know.',
     'Giải các trường hợp nhỏ trước và ghi đáp án vào bảng. Mỗi trường hợp lớn hơn được ghép từ những trường hợp nhỏ đã biết.',
     r'''
# climb the stairs with steps of 1 or 3: how many ways?
ways = [1, 1, 1]
for n in range(3, 8):
    ways.append(ways[n - 1] + ways[n - 3])
print(ways)
''', 'cp:dynamic_programming/intro-to-dp.html | vg:recursion | wv:Quy hoạch động | vn:algo/dp/basic-dynamic-programming-1')
card('back', 'a', 'Backtracking: try, go on, take back', 'Quay lui: thử, đi tiếp, quay lại',
     'Make one choice, solve the rest, then take the choice back and try the next one. If a choice already breaks a rule, skip it at once: that saves most of the work.',
     'Chọn một khả năng, giải phần còn lại, rồi bỏ lựa chọn đó và thử khả năng tiếp theo. Nếu một lựa chọn đã phạm luật thì bỏ qua ngay: nhờ vậy tiết kiệm được phần lớn công việc.',
     r'''
def build(word):
    if len(word) == 3:
        print(word)
        return
    for letter in "ab":
        if letter == "b" and word.endswith("b"):
            continue  # the rule: never two b
        build(word + letter)

build("")
''', 'rp:python-recursion | we:Backtracking | vn:algo/basic/backtracking')
card('queens', 'a', 'Famous chess puzzles', 'Các câu đố cờ vua nổi tiếng',
     'Eight queens must not attack each other; a knight must visit every square once. Two queens share a diagonal when their distance in columns equals the one in rows. For the knight, going first to the square with the fewest ways out works wonders.',
     'Tám quân hậu không được ăn nhau; quân mã phải đi qua mỗi ô đúng một lần. Hai quân hậu cùng đường chéo khi khoảng cách theo cột bằng khoảng cách theo hàng. Với quân mã, ưu tiên ô có ít lối ra nhất rất hiệu quả.',
     r'''
row1, col1, row2, col2 = 0, 3, 4, 7
print(abs(row1 - row2) == abs(col1 - col2))  # same diagonal
''', 'we:Eight queens puzzle | we:Knight\'s tour | wv:Bài toán tám quân hậu | wv:Bài toán mã đi tuần')
card('greedy', 'a', 'Greedy: always take the best now', 'Tham lam: luôn chọn cái tốt nhất trước mắt',
     'Take the biggest piece that still fits, again and again. This is quick, but it is not always right: check that a good first step can never spoil the end.',
     'Lấy miếng lớn nhất còn vừa, cứ thế lặp lại. Cách này nhanh nhưng không phải lúc nào cũng đúng: hãy kiểm tra xem bước đầu tốt có bao giờ làm hỏng kết quả không.',
     r'''
# 6 with coins 4, 3 and 1: greedy takes 4 + 1 + 1
print(len([4, 1, 1]), "coins, but", len([3, 3]), "would do")
''', 'we:Greedy algorithm | wv:Giải thuật tham lam')
card('hanoi', 'a', 'The Tower of Hanoi', 'Tháp Hà Nội',
     'To move the biggest disk, all the others must wait on the spare peg. So move the smaller tower away, then the biggest disk, then the smaller tower on top of it. Each extra disk doubles the moves and adds one.',
     'Muốn chuyển đĩa lớn nhất, mọi đĩa khác phải chờ ở cọc phụ. Vậy hãy chuyển tháp nhỏ đi, rồi đĩa lớn nhất, rồi chuyển tháp nhỏ lên trên nó. Mỗi đĩa thêm vào làm số bước gấp đôi và cộng thêm một.',
     r'''
moves = 0
for disks in range(1, 5):
    moves = 2 * moves + 1
    print(disks, moves)
''', 'mf:games/towerofhanoi.html | rp:python-recursion | wv:Tháp Hà Nội')
card('llist', 'a', 'Linked lists', 'Danh sách liên kết',
     'A linked list is like a train: every node holds a value and a hook to the next node. The last hook is <code>None</code>. To walk along, go from hook to hook.',
     'Danh sách liên kết giống như đoàn tàu: mỗi nút giữ một giá trị và một cái móc tới nút tiếp theo. Móc cuối cùng là <code>None</code>. Muốn đi dọc danh sách, hãy đi từ móc này sang móc khác.',
     r'''
class Wagon:
    def __init__(self, load, next=None):
        self.load = load
        self.next = next

train = Wagon("coal", Wagon("milk"))
second = train.next
print(train.load, second.load, second.next)
''', 'rp:linked-lists-python | vg:list | wv:Danh sách liên kết')
card('lledit', 'a', 'Hooking a node in or out', 'Móc thêm hoặc gỡ một nút',
     'To put a new node in, first hook it to the rest, and only then hook the one before it to the new node. The other way round, the rest would be lost. The head needs extra care: it has no node before it.',
     'Muốn chèn nút mới, trước hết móc nó vào phần sau, rồi mới móc nút trước vào nó. Làm ngược lại thì phần sau sẽ bị mất. Nút đầu cần chú ý riêng: trước nó không có nút nào.',
     r'''
after = {"A": "C"}  # A -> C, and B is new
after["B"] = after["A"]  # first B -> C
after["A"] = "B"  # then A -> B -> C
print(after)
''', 'rp:linked-lists-python | vg:list | we:Linked list')
card('dll', 'a', 'Doubly linked lists', 'Danh sách liên kết đôi',
     'Here every node also knows the node before it, so you can walk in both directions. Each change must fix the hooks on both sides.',
     'Ở đây mỗi nút còn biết cả nút đứng trước nó, nên bạn đi được theo hai chiều. Mỗi lần thay đổi phải sửa móc ở cả hai bên.',
     r'''
names = ["An", "Binh", "Chi"]
for i, name in enumerate(names):
    before = names[i - 1] if i > 0 else None
    after = names[i + 1] if i < 2 else None
    print(before, "<-", name, "->", after)
''', 'we:Doubly linked list | vg:list | rp:linked-lists-python')
card('tree', 'a', 'Binary trees', 'Cây nhị phân',
     'In a binary tree every node has at most two children. In a search tree everything smaller is on the left and everything bigger on the right, so a value is found quickly. Most tasks are recursive: do them for the left part, the node and the right part.',
     'Trong cây nhị phân, mỗi nút có nhiều nhất hai con. Ở cây tìm kiếm, mọi số nhỏ hơn nằm bên trái và lớn hơn nằm bên phải nên tìm rất nhanh. Phần lớn bài toán là đệ quy: làm với phần trái, với nút đó, rồi với phần phải.',
     r'''
class Node:
    def __init__(self, value, left=None, right=None):
        self.value, self.left, self.right = value, left, right

root = Node(8, Node(3), Node(10))
print(root.left.value, root.value, root.right.value)
''', 'vg:bst | we:Binary tree | wv:Cây nhị phân | wv:Duyệt cây')
card('closest', 'a', 'The closest pair', 'Cặp số gần nhau nhất',
     'After sorting, the two closest numbers stand next to each other. So you compare neighbors only, instead of all pairs.',
     'Sau khi sắp xếp, hai số gần nhau nhất đứng cạnh nhau. Vì vậy chỉ cần so sánh các số cạnh nhau thay vì mọi cặp.',
     r'''
heights = sorted([150, 131, 162, 140])
print(heights)
print(140 - 131, 150 - 140, 162 - 150)
''', 'py:howto/sorting.html | rp:python-sort | we:Closest pair of points problem')
card('walk', 'a', 'Walking around a grid', 'Đi vòng quanh bảng',
     'Keep your direction as two numbers: how the row and the column change with every step. When you reach the edge or a visited cell, turn to the next direction.',
     'Giữ hướng đi bằng hai số: hàng và cột thay đổi thế nào sau mỗi bước. Khi gặp mép bảng hoặc ô đã đi qua, rẽ sang hướng tiếp theo.',
     r'''
row, col = 0, 0
for dr, dc in [(0, 1), (1, 0), (0, -1), (-1, 0)]:
    row += dr  # right, down, left, up
    col += dc
    print((row, col))
''', 'rp:nested-loops-python | py:tutorial/datastructures.html#nested-list-comprehensions')
card('bigo', 'a', 'How much work is it? Big-O', 'Mất bao nhiêu công? Ký hiệu O lớn',
     'Big-O says how the work grows with the input. One loop is O(n): twice the input, twice the work. A loop in a loop is O(n²): twice the input, four times the work. Halving is O(log n) and hardly grows at all.',
     'Ký hiệu O lớn cho biết công việc tăng thế nào theo dữ liệu. Một vòng lặp là O(n): dữ liệu gấp đôi thì công gấp đôi. Vòng lặp lồng nhau là O(n²): dữ liệu gấp đôi thì công gấp bốn. Chia đôi là O(log n), hầu như không tăng.',
     r'''
import math
for n in (10, 1000, 100000):
    print(n, n * n, round(math.log2(n)))
''', 'us:bronze/time-comp | py:builtins/time-complexity.html | we:Big O notation | vn:algo/basic/computational-complexity')
card('fastpow', 'a', 'Powers by squaring', 'Tính lũy thừa bằng bình phương',
     'x<sup>10</sup> does not need ten multiplications: x² · x² = x⁴, x⁴ · x⁴ = x⁸, and x⁸ · x² = x<sup>10</sup>. Squaring again and again reaches even huge powers in a few steps.',
     'x<sup>10</sup> không cần mười phép nhân: x² · x² = x⁴, x⁴ · x⁴ = x⁸, và x⁸ · x² = x<sup>10</sup>. Bình phương liên tiếp thì lũy thừa rất lớn cũng chỉ cần vài bước.',
     r'''
x2 = 3 * 3
x4 = x2 * x2
x8 = x4 * x4
print(x8 * x2, 3 ** 10)
''', 'cp:algebra/binary-exp.html | we:Exponentiation by squaring | wv:Thuật toán nhân lũy thừa bằng bình phương')


# ===================== For the levels with loops =====================
card('until', 'p', 'Reading until a stop value', 'Đọc cho đến giá trị kết thúc',
     'Sometimes nobody tells you how many values will come: a special last value ends the list. Read one value before the loop and the next one at the end of every round. Or write <code>while True</code> and leave the loop with <code>break</code>.',
     'Đôi khi không ai cho biết sẽ có bao nhiêu giá trị: một giá trị đặc biệt ở cuối kết thúc danh sách. Hãy đọc một giá trị trước vòng lặp và giá trị tiếp theo ở cuối mỗi vòng. Hoặc viết <code>while True</code> rồi thoát vòng lặp bằng <code>break</code>.',
     r'''
words = iter(["tea", "milk", "stop"])  # instead of input()
word = next(words)
while word != "stop":
    print("One", word)
    word = next(words)
print("Done")
''', 'we:Sentinel value | rp:python-while-loop | py:reference/compound_stmts.html#the-while-statement')
card('readn', 'p', 'Reading one value per line in a loop', 'Đọc mỗi dòng một giá trị trong vòng lặp',
     'If the first number says how many more will come, read them in a <code>for</code> loop: one <code>input()</code> in every round. Often you can use each value at once and forget it, without a list.',
     'Nếu số đầu tiên cho biết còn bao nhiêu số nữa, hãy đọc chúng trong vòng lặp <code>for</code>: mỗi vòng một lần <code>input()</code>. Thường thì có thể dùng ngay từng giá trị rồi quên nó đi, không cần danh sách.',
     r'''
lines = iter(["3", "red", "blue", "green"])  # for input()
n = int(next(lines))
for i in range(n):
    print(i + 1, next(lines))
''', 'rp:python-for-loop | rp:python-input-output | py:tutorial/controlflow.html#for-statements')
card('loopelse', 'p', 'else after a loop', 'else sau vòng lặp',
     'An <code>else</code> below a loop runs only if the loop was not left with <code>break</code>. That is handy after a search: the <code>else</code> part takes care of “nothing found”.',
     'Phần <code>else</code> dưới vòng lặp chỉ chạy khi vòng lặp không bị thoát bằng <code>break</code>. Rất tiện sau khi tìm kiếm: phần <code>else</code> lo trường hợp “không tìm thấy gì”.',
     r'''
for word in ["sun", "rain", "wind"]:
    if word == "snow":
        print("Take the sledge!")
        break
else:
    print("No snow in this list")
''', 'py:tutorial/controlflow.html#else-clauses-on-loops | rp:python-for-loop')
card('flag', 'p', 'Remembering yes or no: flags', 'Ghi nhớ có hay không: biến cờ',
     'A variable that is only <code>True</code> or <code>False</code> is called a flag. Set it before the loop, change it inside when something happens, and look at it after the loop.',
     'Biến chỉ nhận <code>True</code> hoặc <code>False</code> gọi là biến cờ. Hãy đặt nó trước vòng lặp, đổi nó bên trong khi có điều gì xảy ra, và xem lại nó sau vòng lặp.',
     r'''
rain = False
for day in ["sun", "rain", "sun"]:
    if day == "rain":
        rain = True
print(rain)
''', 'rp:python-boolean | we:Flag (programming)')
card('deque', 'p', 'Waiting in line: deque', 'Xếp hàng chờ: deque',
     'In a queue, new items join at the end and leave at the front. A <code>deque</code> does both at once, however long it is. With a list, <code>pop(0)</code> has to move all the other items.',
     'Trong hàng đợi, phần tử mới vào ở cuối và ra ở đầu. <code>deque</code> làm cả hai việc ngay lập tức, dù hàng dài bao nhiêu. Với danh sách, <code>pop(0)</code> phải dời mọi phần tử còn lại.',
     r'''
from collections import deque
line = deque(["Ann", "Bo", "Cy"])
line.append("Di")  # joins at the end
print(line.popleft())  # leaves at the front
print(list(line))
''', 'rp:python-deque | py:library/collections.html#deque-objects | wv:Hàng đợi')
card('heap', 'p', 'Always the smallest one: heapq', 'Luôn lấy số nhỏ nhất: heapq',
     'A heap is like a box that always hands out its smallest number. Putting a number in and taking the smallest one out are both quick, even if the box holds a million numbers.',
     'Heap giống như một chiếc hộp luôn đưa ra số nhỏ nhất của nó. Bỏ một số vào và lấy số nhỏ nhất ra đều rất nhanh, kể cả khi hộp chứa một triệu số.',
     r'''
from heapq import heappush, heappop
box = []
for x in [7, 2, 9, 4]:
    heappush(box, x)
print(heappop(box), heappop(box))
''', 'py:library/heapq.html | we:Priority queue | wv:Đống (cấu trúc dữ liệu)')
card('digroot', 'm', 'Digit sums and the number 9', 'Tổng các chữ số và số 9',
     'A number and its digit sum always leave the same remainder when you divide by 9. That is why a number can be divided by 9 exactly when its digit sum can. If you add up the digits again and again, one single digit is left.',
     'Một số và tổng các chữ số của nó luôn có cùng số dư khi chia cho 9. Vì vậy một số chia hết cho 9 đúng khi tổng các chữ số chia hết cho 9. Nếu cứ cộng các chữ số nhiều lần thì cuối cùng còn lại một chữ số.',
     r'''
for n in [38, 4725]:
    digit_sum = sum(int(c) for c in str(n))
    print(n % 9, digit_sum % 9)
''', 'we:Digital root | mf:divisibility-rules.html | wv:Quy tắc chia hết')
card('revadd', 'm', 'Turn around and add', 'Đảo ngược rồi cộng',
     'Add a number to its mirror image, and do that again with the result. Most numbers soon become a palindrome. For 196 nobody has ever found one, although computers have tried millions of steps.',
     'Cộng một số với số đảo ngược của nó, rồi làm lại với kết quả. Phần lớn các số sớm trở thành số đối xứng. Với 196 thì chưa ai tìm thấy, dù máy tính đã thử hàng triệu bước.',
     r'''
print(56 + 65)
print(57 + 75)
print(132 + 231)
''', 'we:Lychrel number | we:Palindromic number')
card('collatz', 'm', 'Hailstone numbers', 'Những con số hạt mưa đá',
     'Halve an even number; multiply an odd one by 3 and add 1. The numbers go up and down like a hailstone in a cloud. It seems that they always reach 1, but nobody has been able to prove it yet.',
     'Số chẵn thì chia đôi; số lẻ thì nhân 3 rồi cộng 1. Các số lên xuống như hạt mưa đá trong đám mây. Có vẻ chúng luôn về đến 1, nhưng đến nay chưa ai chứng minh được.',
     r'''
path = [6, 3, 10, 5, 16, 8, 4, 2, 1]
print(len(path) - 1, "steps")
print("up to", max(path))
''', 'we:Collatz conjecture | wv:Giả thuyết Collatz')
card('kaprekar', 'm', 'The magic number 6174', 'Con số kỳ diệu 6174',
     'In 1949 the Indian teacher Kaprekar found it: sort the digits of a number with four digits, subtract the smaller number from the bigger one, and repeat. After at most 7 steps you are at 6174. A number like 87 must be written as 0087.',
     'Năm 1949, thầy giáo Ấn Độ Kaprekar phát hiện ra: sắp xếp các chữ số của một số có bốn chữ số, lấy số lớn trừ số nhỏ, rồi lặp lại. Sau nhiều nhất 7 bước, bạn đến 6174. Số như 87 phải viết là 0087.',
     r'''
digits = sorted("0087")
print(digits)
print("".join(digits))
''', 'we:6174 | wv:6174 (số)')
card('factor', 'm', 'Splitting a number into primes', 'Phân tích ra thừa số nguyên tố',
     'Every whole number from 2 on is a product of primes, and there is only one way to do it: 60 = 2 · 2 · 3 · 5. Divide by the smallest prime as long as it goes, then try the next one. When you have passed the square root of the rest, the rest is a prime itself.',
     'Mọi số nguyên từ 2 trở lên đều là tích các số nguyên tố, và chỉ có một cách: 60 = 2 · 2 · 3 · 5. Chia cho số nguyên tố nhỏ nhất chừng nào còn chia hết, rồi thử số tiếp theo. Khi đã vượt qua căn bậc hai của phần còn lại thì chính phần đó là số nguyên tố.',
     r'''
from math import prod
pieces = [2, 2, 3, 5]
print(prod(pieces))  # the pieces give the number back
print((2 + 1) * (1 + 1) * (1 + 1))  # its divisors
''', 'mf:prime-factorization.html | cp:algebra/factorization.html | vn:algo/math/integer-factorization | wv:Phân tích số nguyên')
card('legendre', 'm', 'How many fives are in a factorial?', 'Có bao nhiêu số 5 trong giai thừa?',
     'In 1 · 2 · 3 · … · <i>n</i>, every 5th number brings a factor 5, every 25th brings one more, every 125th a third one. So you can count the factors without ever working out the giant product.',
     'Trong 1 · 2 · 3 · … · <i>n</i>, cứ 5 số thì có một số mang theo thừa số 5, cứ 25 số thì có thêm một thừa số nữa, cứ 125 số thì có thừa số thứ ba. Vì vậy có thể đếm các thừa số mà không cần tính tích khổng lồ.',
     r'''
print(30 // 3, "multiples of 3 up to 30")
print(30 // 9, "of them have a second 3")
print(30 // 27, "of them has even a third 3")
''', "cp:algebra/factorial-divisors.html | we:Legendre's formula | mf:numbers/factorial.html")
card('phi', 'm', 'Numbers without a common divisor', 'Những số không có ước chung',
     'Two numbers are coprime when only 1 divides both of them, such as 8 and 15. The mathematician Euler found out how to count the numbers up to <i>n</i> that are coprime to <i>n</i>: all you need are its different prime factors.',
     'Hai số nguyên tố cùng nhau khi chỉ có 1 là ước của cả hai, ví dụ 8 và 15. Nhà toán học Euler đã tìm ra cách đếm các số không quá <i>n</i> nguyên tố cùng nhau với <i>n</i>: chỉ cần biết các thừa số nguyên tố khác nhau của nó.',
     r'''
from math import gcd
for x in [2, 5, 6, 8]:
    print(x, gcd(x, 9) == 1)
''', "mf:definitions/coprime.html | cp:algebra/phi-function.html | wv:Số nguyên tố cùng nhau | wv:Hàm phi Euler")
card('amic', 'm', 'Amicable numbers', 'Số bạn bè',
     'The smaller divisors of 220 add up to 284, and those of 284 add up to 220. Such pairs are called amicable numbers. More than 2000 years ago people already saw them as a sign of friendship.',
     'Các ước nhỏ hơn 220 của 220 có tổng là 284, còn các ước nhỏ hơn 284 của 284 có tổng là 220. Những cặp như vậy gọi là số bạn bè. Từ hơn 2000 năm trước, người ta đã coi chúng là dấu hiệu của tình bạn.',
     r'''
of_220 = [1, 2, 4, 5, 10, 11, 20, 22, 44, 55, 110]
of_284 = [1, 2, 4, 71, 142]
print(sum(of_220), sum(of_284))
''', 'we:Amicable numbers | wv:Số bạn bè')
card('primefun', 'm', 'Riddles about prime numbers', 'Những câu đố về số nguyên tố',
     'Twin primes such as 11 and 13 seem to go on forever, and every even number from 4 on seems to be a sum of two primes. Computers have checked that very far, but nobody has a proof yet.',
     'Các cặp số nguyên tố sinh đôi như 11 và 13 dường như có mãi, và mọi số chẵn từ 4 trở lên dường như đều là tổng của hai số nguyên tố. Máy tính đã kiểm tra rất xa, nhưng chưa ai chứng minh được.',
     r'''
primes = [2, 3, 5, 7, 11, 13]
for p in primes:
    if p + 2 in primes:
        print(p, "and", p + 2)
''', "we:Twin prime | we:Goldbach's conjecture | wv:Số nguyên tố sinh đôi | wv:Giả thuyết Goldbach")
card('modlaw', 'm', 'Keeping only the remainder', 'Chỉ giữ lại số dư',
     'If you only want the remainder at the end, you may take <code>%</code> after every plus and every times. The result stays the same, and the numbers stay small.',
     'Nếu cuối cùng chỉ cần số dư, bạn có thể lấy <code>%</code> sau mỗi phép cộng và mỗi phép nhân. Kết quả vẫn như cũ, còn các số luôn nhỏ.',
     r'''
print(123 * 457 % 10)
print((123 % 10) * (457 % 10) % 10)
print((123 + 457) % 10, (123 % 10 + 457 % 10) % 10)
''', 'mf:numbers/modulo.html | vn:algo/math/modulo | wv:Số học mô đun')
card('consec', 'm', 'Adding numbers that follow each other', 'Cộng các số liên tiếp',
     'If you add an odd number of neighbors, the sum is the middle number times how many there are: 4 + 5 + 6 = 3 · 5. So such sums have a lot to do with the odd divisors of a number.',
     'Nếu cộng một số lẻ các số liên tiếp, tổng bằng số ở giữa nhân với số lượng: 4 + 5 + 6 = 3 · 5. Vì vậy những tổng này liên quan chặt chẽ đến các ước lẻ của một số.',
     r'''
print(sum(range(4, 7)))  # 4 + 5 + 6
print(3 * 5)
print(sum(range(1, 6)))  # 1 + 2 + 3 + 4 + 5
print(5 * 3)
''', 'we:Polite number | mf:algebra/triangular-numbers.html | wv:Số tam giác')
card('pythag', 'm', 'Right triangles', 'Tam giác vuông',
     'In a right triangle the squares of the two short sides add up to the square of the long one: a² + b² = c². Sometimes all three sides are whole numbers, as in 3, 4, 5.',
     'Trong tam giác vuông, tổng bình phương hai cạnh ngắn bằng bình phương cạnh dài: a² + b² = c². Đôi khi cả ba cạnh đều là số nguyên, như 3, 4, 5.',
     r'''
print(5 * 5 + 12 * 12 == 13 * 13)
print(6 * 6 + 7 * 7 == 8 * 8)
''', 'mf:pythagoras.html | mf:pythagorean_triples.html | wv:Bộ ba số Pythagoras')
card('pascal', 'm', 'Pascal’s triangle', 'Tam giác Pascal',
     'Every number is the sum of the two numbers above it, and at both ends stands a 1. The numbers also say how many ways there are to choose some things out of many.',
     'Mỗi số là tổng của hai số ở phía trên, và hai đầu là số 1. Các số này cũng cho biết có bao nhiêu cách chọn một vài thứ trong nhiều thứ.',
     r'''
from math import comb
print(comb(4, 1), comb(4, 2))  # two neighbors in row 4
print(comb(5, 2))  # their sum stands below them
''', "mf:pascals-triangle.html | py:library/math.html#math.comb | wv:Tam giác Pascal")
card('narciss', 'm', 'Narcissus numbers', 'Số tự mãn',
     '153 has three digits, and 1³ + 5³ + 3³ = 153. Such a number seems to admire itself, like Narcissus in the old story. Only 88 numbers in the whole world can do that.',
     '153 có ba chữ số, và 1³ + 5³ + 3³ = 153. Con số này như đang tự ngắm mình, giống chàng Narcissus trong truyện cổ. Trên cả thế giới chỉ có 88 số như vậy.',
     r'''
print(3 ** 3, 7 ** 3, 1 ** 3)
print(27 + 343 + 1)
''', 'we:Narcissistic number | wv:Số tự mãn')
card('unknowns', 'm', 'Saving a loop with a little math', 'Bớt một vòng lặp nhờ chút toán',
     'If you know two of three numbers and their sum, you know the third one, too. Every number that you can calculate does not have to be tried, and that saves a whole loop.',
     'Nếu biết hai trong ba số và tổng của chúng thì cũng biết số thứ ba. Số nào tính được thì không cần thử, và như vậy bớt được cả một vòng lặp.',
     r'''
total = 20
for x, y in [(3, 5), (10, 4)]:
    print(x, y, total - x - y)
''', 'we:Hundred Fowls Problem | mf:algebra/systems-linear-equations.html')
card('josephus', 'm', 'The circle that gets smaller', 'Vòng tròn nhỏ dần',
     'People stand in a circle, and every <i>k</i>-th one leaves until one is left: a riddle that is almost 2000 years old. With <code>%</code> you jump straight to the right person instead of counting around the circle.',
     'Mọi người đứng thành vòng tròn, và cứ đếm đến <i>k</i> thì một người rời đi, cho đến khi còn một người: câu đố này gần 2000 năm tuổi. Nhờ <code>%</code>, bạn nhảy thẳng đến đúng người thay vì đếm vòng quanh.',
     r'''
circle = ["Ann", "Bo", "Cy", "Di"]
place = 2  # Cy
print(circle[(place + 5) % len(circle)])  # 5 steps on
''', 'cp:others/josephus_problem.html | we:Josephus problem | wv:Bài toán Josephus')
card('sim', 'a', 'Simulation: play it step by step', 'Mô phỏng: làm lại từng bước',
     'Many exam problems tell a story with rules. Keep every important thing in a variable, let the loop do one step of the story per round, and check by hand if the first steps are right. But if there are billions of steps, look for a shortcut.',
     'Nhiều bài thi kể một câu chuyện có luật lệ. Hãy giữ mỗi điều quan trọng trong một biến, cho mỗi vòng lặp làm một bước của câu chuyện, và kiểm tra bằng tay vài bước đầu. Nhưng nếu có hàng tỉ bước thì hãy tìm đường tắt.',
     r'''
water = 100
for day in range(1, 4):
    water = water - water // 4
    print("Day", day, water)
''', 'us:bronze/simulation | rp:python-while-loop | wv:Mô phỏng')
card('brute', 'a', 'Trying everything', 'Thử mọi khả năng',
     'Go through all possible answers and check each one. That is easy to get right, so it is a good first solution. Then count the rounds: up to a few million are fine, more need a better idea.',
     'Đi qua mọi đáp án có thể và kiểm tra từng cái. Cách này dễ làm đúng, nên là lời giải đầu tiên rất tốt. Sau đó hãy đếm số vòng lặp: vài triệu thì được, nhiều hơn thì cần ý tưởng tốt hơn.',
     r'''
for a in range(1, 10):
    for b in range(a, 10):
        if a + b == 12 and a * b == 35:
            print(a, b)
''', 'us:bronze/intro-complete | we:Brute-force search | rp:nested-loops-python')
card('loopcycle', 'a', 'Does it run in a circle?', 'Có đang chạy vòng tròn không?',
     'If each number depends only on the one before, then as soon as a number comes back, everything repeats. So remember the numbers you have seen, and stop at the first one that you already know.',
     'Nếu mỗi số chỉ phụ thuộc vào số ngay trước nó thì hễ một số quay lại, mọi thứ sẽ lặp lại. Vì vậy hãy nhớ các số đã gặp, và dừng ở số đầu tiên mà bạn đã biết.',
     r'''
seen = []
x = 1
while x not in seen:
    seen.append(x)
    x = x * 3 % 7
print(seen, "and again", x)
''', 'we:Cycle detection | cp:others/tortoise_and_hare.html')
card('blocks', 'a', 'Counting in whole groups', 'Đếm theo từng nhóm',
     'Don’t count one by one when many things are alike. There are 9 numbers with one digit, 90 with two and 900 with three. Take a whole group in one step, and look closely only at the last one.',
     'Đừng đếm từng cái một khi có nhiều thứ giống nhau. Có 9 số có một chữ số, 90 số có hai chữ số và 900 số có ba chữ số. Hãy xử lý cả nhóm trong một bước, và chỉ xem kỹ nhóm cuối cùng.',
     r'''
print(len(range(10, 100)), "numbers with two digits")
print(len(range(100, 1000)), "numbers with three digits")
''', 'we:Champernowne constant | mf:place-value.html | wv:Hệ thập phân')
card('window', 'a', 'A window that slides along', 'Cửa sổ trượt',
     'If you look at one stretch of the list after another, don’t add everything up again. When the window moves on, one number comes in at the front and one goes out at the back.',
     'Khi xem hết đoạn này đến đoạn khác của danh sách, đừng cộng lại tất cả từ đầu. Khi cửa sổ trượt đi, một số vào ở phía trước và một số ra ở phía sau.',
     r'''
a = [4, 1, 7, 2, 5]
total = 4 + 1 + 7
print(total)
total = total + 2 - 4  # 2 comes in, 4 goes out
print(total)
''', 'us:silver/two-pointers | vn:algo/basic/two-pointers | we:Prefix sum')
card('ansearch', 'a', 'Searching for the answer itself', 'Tìm kiếm chính đáp án',
     'If one answer works and then every smaller one works, too, don’t try them all. Test the one in the middle: half of the answers drop out at once. This is called binary search on the answer.',
     'Nếu một đáp án dùng được thì mọi đáp án nhỏ hơn cũng dùng được, bạn không cần thử hết. Hãy thử số ở giữa: một nửa số đáp án bị loại ngay. Cách này gọi là tìm kiếm nhị phân trên đáp án.',
     r'''
low, high = 0, 100  # low works, high does not
while high - low > 1:
    middle = (low + high) // 2
    if middle * middle + middle <= 1000:
        low = middle
    else:
        high = middle
print(low)
''', 'us:silver/binary-search | cp:num_methods/binary_search.html | vn:algo/basic/binary-search')
card('union', 'a', 'Stretches that overlap', 'Những đoạn chồng lên nhau',
     'Two stretches overlap if the later start is not after the earlier end. If you sort many stretches by their start, you only need to remember how far everything is covered so far.',
     'Hai đoạn chồng lên nhau nếu điểm đầu muộn hơn không nằm sau điểm cuối sớm hơn. Nếu sắp xếp nhiều đoạn theo điểm đầu, bạn chỉ cần nhớ đến nay đã phủ đến đâu.',
     r'''
a, b = 2, 7
c, d = 5, 9
print(max(a, c) <= min(b, d))  # do they overlap?
print(max(b, d) - min(a, c) + 1)  # numbers in both together
''', 'cp:geometry/length-of-segments-union.html | py:howto/sorting.html | mf:sets/intervals.html')
card('invpairs', 'a', 'Pairs in the wrong order', 'Những cặp sai thứ tự',
     'Swapping two neighbors changes only their own order. So every good swap repairs exactly one wrong pair, and the number of wrong pairs says how many swaps you need for sorting.',
     'Đổi chỗ hai phần tử cạnh nhau chỉ thay đổi thứ tự của chính chúng. Vì vậy mỗi lần đổi chỗ hợp lý sửa đúng một cặp sai, và số cặp sai cho biết cần bao nhiêu lần đổi chỗ để sắp xếp.',
     r'''
a = [5, 2, 4]  # wrong pairs: 5-2 and 5-4
a[0], a[1] = a[1], a[0]
print(a)  # only 5-4 is left
a[1], a[2] = a[2], a[1]
print(a)  # sorted after 2 swaps
''', 'we:Inversion (discrete mathematics) | vg:sorting | wv:Sắp xếp nổi bọt')
card('palsub', 'a', 'Palindromes grow from the middle', 'Chuỗi đối xứng lớn dần từ giữa',
     'Start in the middle and go one step to both sides at once, as long as the two items are equal. The middle can be an item, or the gap between two items.',
     'Bắt đầu từ giữa và cùng lúc bước sang hai bên, chừng nào hai phần tử còn giống nhau. Điểm giữa có thể là một phần tử, hoặc khoảng trống giữa hai phần tử.',
     r'''
s = "xlevelx"
middle = 3
for k in range(4):
    print(s[middle - k:middle + k + 1])
''', "we:Longest palindromic substring | cp:string/manacher.html")
