"""More tests for every level, after its own ones: unusual spellings, wrong input, division by zero, giant numbers.

gen.py works out the right answers and the explanations, as for the other tests. A wrong input (marked e) must stop every
right program with an error, which int(input()), // and % do by themselves. The kinds of tests:
   odd    the numbers of the first example, written like +05 or 007, with spaces around them
   bad    text or a decimal number where a whole number should be
   miss   nothing at all, or no last number
   zero   the number that the level divides by is 0 (v is its name in the texts)
   big    numbers with up to 31 digits. They go beyond 64 bits, and a float loses their last digits
A level about something small, such as a month, a die or a chessboard, has no giant numbers, and neither has one where a loop
up to the limit is a fair way to solve it.
"""
T, E, P = 10 ** 29, 10 ** 30, 2 ** 100  # 30, 31 and 31 digits

# Giant inputs. Where a loop is a fair way to solve the level, these inputs keep it short.
BIG = {
    # world 1
    '1': [[E], [-E]], 'a2': [[E, E + 10], [E, E + 11]], '2': [[E + 1], [-E]], 'a3': [[E + 2, E + 1]], 'a4': [[-E, E]],
    '3': [[E + 1, 10 ** 10 + 1], [E, 3]], 'a7': [[E, -E, E - 1]], '5': [[123456789012345678901234567897], [-(E + 3)]],
    'a11': [[-E, E]], 'a12': [[E, E, E - 1, 1], [E, E, E, 5]], 'a9': [[5 * T, 5 * T + 1, E], [5 * T, 5 * T, E]],
    'a10': [[E, E - 1, E]], 'a17': [[E, -E, E - 1]], 'a19': [[E, E - 1, E]], 'a15': [[T, E - 1, E, T + 1]],
    'a20': [[T, 2 * T, 3 * T, 5 * T]], '6': [[15 * T], [E + 1]],
    # world 2
    'b1': [[E, T + 1]], 'b2': [[0, E + 1]], '7': [[E], [E + 100]], 'b4': [[E + 45]], '8': [[E + 1, T]],
    'b6': [[E + 3]], '9': [[E + 1, T]], 'b7': [[10, E, 3]], '10': [[E, T, 3]], 'b8': [[7, E + 4]], 'b9': [[100, E + 1]],
    'b10': [[E]], '11': [[E + 5]], 'b12': [[5, 2, E + 1]], 'b15': [[E]], 'b17': [[E]],
    'b18': [[E], [E + 1]], 'b19': [[E, 1000, 7]], 'b20': [[E, 1000]], '12': [[E]],
    # world 3
    '13': [[T, 5 * T, 9 * T], [T, 5 * T, 9 * T + 1]], 'c1': [[E, -E]], '14': [[E, -E, E]], 'c2': [[E, T]],
    'c3': [[E, -T, 5]], 'c4': [[0, P, 5]], '15': [[E, E + 2], [E, E + 1]], 'c5': [[E + 1, T]], 'c6': [[E, T, 10]],
    'c7': [[E]], '16': [[9 * T, T, 5 * T]], 'c8': [[1, E]], 'c9': [[E, T, 2 * E]], 'c10': [[E, T]], 'c11': [[E]],
    '17': [[E, -T, -E], [1, 2, E]], 'c12': [[1, E, 3, 5 * E]], 'c13': [[T, 3 * T, 7 * T, 9 * T]], 'c14': [[1, T, E]],
    'c15': [[T, T, E]], 'c16': [[E, 2 * T, T]], 'c18': [[E + 1, 3, E]], 'c19': [[5, T, 15 * T]],
    'c20': [[T, 1, T, 3]], '18': [[E, E, E]],
    # world 4
    '19': [[T, -3 * T, 9 * T], [T, 3 * T, 9 * T + 1]], 'd1': [[1000, 100]], 'd2': [[T, 3 * T]], '20': [[-E, 10, 30]],
    'd3': [[100]], 'd4': [[9 * T, 3 * T, T]], 'd5': [[P]], '21': [[T, 10, 30]], 'd6': [[E, 10], [E + 1, 10]],
    'd7': [[3 * 2 ** 98]], '22': [[T, 3 * T, 5 * T], [T, 3 * T, 9 * T]], 'd8': [[1, E]], 'd9': [[E, 10]],
    'd10': [[P, 2, 101]], 'd11': [[1000, 10]], 'd12': [[E], [P]],
    'd14': [[-E, -E, E], [-E, -E, E + 1]], 'd13': [[E]], 'd15': [[E, P]], 'd16': [[E, 1]], 'd17': [[P]],
    'd18': [[3, 10, 3 * E]], 'd19': [[P - 1]], 'd20': [[P - 1]], '24': [[E, E, E, 2, 5]],
    # world 5
    'e1': [[E, E + 2, E + 1, E + 4]], 'e6': [[E, 1, 5]], 'e7': [[E + 1, E + 1, T]], '26': [[1, E, 7]],
    'e8': [[2, E], [2, E + 100]], 'e9': [[28, 2, E + 100]], '27': [[E, 7]], 'e12': [[7, E]], 'e14': [[E, 1, 1, E]],
    'e13': [[5, 1, 4, 2 * E, E, E + 1]], 'e15': [[E]], '28': [[0, 2, 2 * E, 1]],
    'e18': [[2 * T, 7 * T, 6 * T, 9 * T, 5 * T, T, 4 * T, 3 * T, 8 * T], [2 * T, 7 * T, 6 * T, 9 * T, 5 * T, T, 4 * T, 3 * T, 8 * T + 1]],
    '29': [[E]], 'e20': [[T, 3 * T, 5 * T], [T, 3 * T, 9 * T]], '30': [[T, 3 * T, 5 * T, 7 * T], [T, 3 * T, 9 * T, 27 * T]],
}
# The place and the name of a number that every good way to solve the level divides by.
ZERO = {
    '3': (1, 'b'), '8': (1, 'k'), '9': (1, 'k'), 'b7': (1, 'p'), '10': (2, 'b'), 'b8': (0, 'k'), 'b9': (0, 's'), 'b19': (1, 'k'),
    'b20': (1, 'p'), 'c2': (1, 'd'), 'c5': (1, 'd'), 'c10': (1, 'k'), 'c19': (0, 'n'), 'd2': (0, 'a'), 'd10': (1, 'q'),
    '25': (0, 'n'), 'e7': (2, 'a'), '26': (2, 'k'), '27': (1, 'k'),
}
TEXT = ['abc', 'ten', '12a', '3+4', '-', '1,000', '7x', 'one']  # int() reads none of these
NOTES = {
    'odd': ('Numbers written in another way', 'Số được viết theo cách khác'),
    'bad': ('Text instead of a number', 'Chữ thay cho số'),
    'dec': ('A decimal number instead of a whole one', 'Số thập phân thay cho số nguyên'),
    'none': ('No input at all', 'Không có đầu vào nào'),
    'miss': ('The last number is missing', 'Thiếu số cuối cùng'),
    'zero': ('Division by zero', 'Chia cho 0'),
    'big': ('Giant numbers', 'Số khổng lồ'),
}


def odd(words):
    """Other spellings that int() reads: ' +05', '007 ', '-08'."""
    return [f'-0{w[1:]}' if w[0] == '-' else f'00{w} ' if i % 2 else f' +0{w}' for i, w in enumerate(words)]


def extra(key, first, nth):
    """More tests for a level: first is the input of its first example, nth its place in the game."""
    words = first.split()

    def test(kind, note, new, **more):
        en, vi = NOTES[note]
        return dict(i='\n'.join(new) + '\n' if new else '', c=kind, n=en, nv=vi, **more)
    out = [test('odd', 'odd', odd(words)),
           test('bad', 'bad', [TEXT[nth % len(TEXT)]] + words[1:], e=1),
           test('bad', 'dec', words[:-1] + ['2.5'], e=1),
           test('miss', 'none', [], e=1)]
    if len(words) > 1:
        out.append(test('miss', 'miss', words[:-1], e=1))
    if key in ZERO:
        at, name = ZERO[key]
        out.append(test('zero', 'zero', words[:at] + ['0'] + words[at + 1:], e=1, v=name))
    for nums in BIG.get(key, []):
        assert len(nums) == len(words) and max(len(str(abs(x))) for x in nums) <= 31, (key, nums)
        out.append(test('big', 'big', [str(x) for x in nums]))
    return out
