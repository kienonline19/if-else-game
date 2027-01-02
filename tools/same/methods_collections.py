# Every method of list, tuple, dict and set with fitting and wrong arguments: results, what is left, and the texts of errors.
def show(code, make=None, look=lambda x: x):
    x = make() if make else None
    try:
        result = eval(code, {'x': x}); result = f'{type(result).__name__} {sorted(result, key=str)}' if isinstance(result, (set, frozenset)) else repr(result)
    except Exception as e: result = f'{type(e).__name__} {e}'
    print(code, '->', result, '' if x is None else look(x))
for name in 'append extend insert remove pop clear index count sort reverse copy'.split():
    for args in ['', '5', '1.5', 'None', '"a"', '[1]', '0, 1', '"a", 1', '1, 2, 3', '1, 2, 3, 4', 'x=1', 'key=5', 'key=abs', 'reverse=1', 'reverse="a"', 'key=None, reverse=True', 'key=len', '-1', '-9', '10**20', '2, -1',
                 '1, 0, 10**20', '1, None', '1, "a"', '1.5, 2', 'len', '{1: 2}', '"ab"', '[1], 2', 'range(2)', '(4, 5)']: show(f'x.{name}({args})', lambda: [3, 1, 2])
    show(f'x.{name}()', lambda: [])
for name in 'get keys values items pop popitem setdefault update clear copy fromkeys'.split():
    for args in ['', '1', '5', '5, 6', '5, 6, 7', '[1]', '[1], 2', '{3: 4}', '[(3, 4)]', '[(3, 4, 5)]', '[3]', '5, key=1', 'a=1', '[(1, 2)], a=3', '"ab"', '["ab"]', 'None', '{3: 4}, {5: 6}', '1.0', 'True', '{1}']:
        show(f'x.{name}({args})', lambda: {1: 2})
    show(f'x.{name}()', lambda: {})
for name in '''add remove discard pop clear copy union intersection difference symmetric_difference update intersection_update difference_update symmetric_difference_update
isdisjoint issubset issuperset'''.split():
    for args in ['', '1', '5', '[1]', '{1}', '{1}, {2}', '[1], [2]', '"ab"', '[[1]]', '[1, [1]]', '[{1}]', '[{1: 2}]', 'None', 'x=1', '{1: 2}', 'range(3)', '(1, 2), 3', 'frozenset([1])', '1.0', '[9]', '[1, 2, 3, 4]']:
        if name != 'pop' or args: show(f'x.{name}({args})', lambda: {1, 2, 3}, lambda s: sorted(s, key=str))
        if name not in ('add', 'remove', 'discard', 'pop', 'clear') and 'update' not in name: show(f'frozenset([1, 2, 3]).{name}({args}) == {{1}}')
for name in 'index', 'count':
    for args in '', '1', '5', '1, 1', '1, 0, 1', '1, "a"', '1, None', '1, 2, 3, 4', 'x=1', '[1]': show(f'(1, 2, 1).{name}({args})')
for code in ['{1} in {frozenset({1})}', '{1} in {1}', '[1] in {1}', '{1} in {1: 2}', '[1] in {1: 2}', '{1: 2}[{1}]', '{1: 2}[[1]]', '{1: 2}[5]', '{frozenset({1}): 2}[frozenset({1})]', '{{1}}', '{[1]: 2}', 'set([[1]])', 'frozenset([[1]])',
             '{1} in frozenset({frozenset({1})})', 'dict([([1], 2)])', '{frozenset({1}), 2}.remove({1})', '{frozenset({1}), 2}.discard({1})', 'hash({1})', 'hash([1])', 'hash({1: 2})', 'hash((1, [2]))', '{(1, [2])}', '{(1, [2]): 3}',
             '[1] in {1: 2}.keys()', '[1] in {1: 2}.values()', '(1, [2]) in {1: 2}.items()', '5 in {1: 2}.items()', '([1], 2) in {1: 2}.items()', 'set().pop()', 'frozenset({1}).add(2)', '{1} | 5', '{1} < 5', '{1} == 5', '{1, 2} > {1}',
             '{1, 2} >= {1, 2}', '{1, 2} <= {1, 2, 3}', '{1, 2} < {1, 2}', 'sorted({3, 1, 2})', 'min(set())', 'max({1, 5})', 'sum({1, 2.5})', '{1, 1.0, True}', '{0, False, 0.0, -0.0}', 'set(5)', 'set([1], [2])', 'set(x=1)', 'frozenset(5)',
             'set({1: 2})', 'set(range(3)) ^ {1, 7} == {0, 2, 7}', '{1: 2}.keys() | [3]', '{1: 2}.keys() & [1, 3]', '{1: 2, 5: 6}.keys() - [1, 3]', '[3] | {1: 2}.keys()', '{1: 2}.keys() | 5', '{1: 2}.items() & [(1, 2)]', '{1: 2}.values() | [3]',
             'dict.fromkeys()', 'dict.fromkeys(5)', 'dict.fromkeys("ab", 0)', 'dict.fromkeys([[1]])', 'list.append([1], 2)', 'list.append()', 'list.append(5)', 'list.append({}, 1)', 'dict.get({1: 2}, 1)', 'dict.keys(5)']: show(code)
def change(code, make):
    space = {'x': make()}
    try: exec(code, space); result = ''
    except Exception as e: result = f'{type(e).__name__} {e}'
    x = space['x']; print(code, '->', sorted(x) if isinstance(x, set) else x, result)
for code in ['x[1] = 9', 'x[5] = 9', 'x[-4] = 9', 'x["a"] = 9', 'x[1.0] = 9', 'x[None] = 9', 'x[:1] = [7, 8]', 'x[:1] = 5', 'x[::2] = [7, 8]', 'x[::2] = [7]', 'x[::2] = 5', 'x[1:1] = "ab"', 'x[5:] = [1]', 'x[::0] = [1]', 'x[::-1] = [7, 8, 9]', 'del x[1]', 'del x[5]',
             'del x[:2]', 'del x[::2]', 'del x[::-1]', 'del x["a"]', 'x += [4]', 'x += "ab"', 'x += 5', 'x += {7: 8}', 'x *= 2', 'x *= 0', 'x *= "a"', 'x *= 1.5', 'x -= [1]', 'x |= [1]', 'x = x + (1,)', 'x = x + [1]', 'x[0], x[1] = x[1], x[0]', 'x[x[1]] = 5',
             'x.append(x)', 'x.extend(x)', 'x.insert(1, x[:])', 'x[1:] = x', 'x[0] += 5', 'x[0] += "a"', 'x[True] = 9', 'x[10**20] = 9']: change(code, lambda: [3, 1, 2])
for code in ['x[1] = 9', 'x[5] = 9', 'x[[1]] = 9', 'x["a"] = 9', 'del x[1]', 'del x[5]', 'del x[[1]]', 'x[:1] = 5', 'x[1] += 5', 'x[7] += 5', 'x += {3: 4}', 'x |= {3: 4}', 'x |= [(3, 4)]', 'x |= ["ab"]', 'x |= "ab"', 'x |= 5', 'x |= None', 'x *= 2', 'x *= [1]', 'x = x | {1: 5}',
             'x = {5: 6} | x', 'x = x | [(1, 2)]', 'x[True] = 9', 'x[1.0] = 9', 'x[None] = 9', 'x[(1, 2)] = 9', 'x.a = 5']: change(code, lambda: {1: 2})
for code in ['x[1] = 9', 'x[1]', 'del x[1]', 'x |= {5}', 'x |= [5]', 'x &= {1}', 'x &= [1]', 'x -= {1}', 'x -= [1]', 'x ^= {1, 5}', 'x ^= [1]', 'x += {5}', 'x *= 2', 'x *= [1]', 'x = x + {5}', 'x = x | {5}', 'x = x - 5', 'x |= x', 'x -= x', 'x ^= x', 'x.a = 5']: change(code, lambda: {1, 2, 3})
