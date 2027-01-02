# await, async for and yield in every place where an expression can stand
import asyncio
class Box:
    def __init__(self): self.d = {}; self.n = 0
    async def __aenter__(self): self.n += 1; return self
    async def __aexit__(self, *e): self.n -= 1; return True
    def __aiter__(self): self.i = 0; return self
    async def __anext__(self):
        if self.i >= 3: raise StopAsyncIteration
        self.i += 1; return self.i
async def g(n=1): await asyncio.sleep(0); return n
async def l(*a): await asyncio.sleep(0); return list(a)
async def main():
    b = Box()
    print(await g(1) + await g(2) * await g(3), -await g(4), not await g(0), await g(1) < await g(2) < await g(3), await g(5) if await g(1) else await g(6), await g(0) or await g(7), await g(1) and await g(8))
    print([await g(1), *await l(2, 3)], (await g(1), await g(2)), {await g(1): await g(2), **{await g(3): 4}}, {await g(1), await g(1)}, (await l(1, 2, 3))[await g(1)], (await l(1, 2, 3, 4))[await g(1):await g(3)], (await l(1, 2, 3, 4))[::await g(2)])
    print(await g(1), await g(2), sep=await g('-'), *await l(5, 6), **{'end': await g('!\n')})
    b.x = await g(5); b.d[await g(1)] = await g(2); b.d[await g(1)] += await g(3); b.x *= await g(2); x, *y = await l(1, 2, 3); print(b.x, b.d, x, y)
    if (z := await g(9)) > 5: print('z', z)
    while await g(z) > 7: z -= await g(1)
    for i in await l(1, 2): print(i, end=' ')
    async for i in Box(): print(i, end=' ')
    else: print('end')
    print([i async for i in Box()], {i: await g(i) async for i in Box() if await g(i) != 2}, {i async for i in Box()}, sum([i async for i in Box()]), [await g(i) for i in range(3) if await g(i)], [j for i in range(2) for j in await l(i, i + 1)])
    async with Box() as c, Box() as d: print(c.n, d.n); raise ValueError('kept inside')
    try: assert await g(0), await g('message')
    except AssertionError as e: print('assert', e)
    try: raise await g(KeyError('k'))
    except KeyError as e: print('raise', e)
    finally: print(await g('finally'))
    del b.d[await g(1)]; print(b.d, (lambda v=await g(3): v)(), await g(await g(await g(2))), (await g(b)).x, '%s|%s' % (await g(1), await g(2)), '{}|{}'.format(await g(1), await g(2)))
    match await g(5):
        case 5 if await g(1): print('five')
        case _: print('other')
    def inner(a=await g(1), *, k=await g(2)): return a, k
    print(inner()); global G; G = await g('global')
    class C:
        v = 1
    print(await asyncio.gather(g(1), g(2), l(3)), C.v)
    return await g('done')
print(asyncio.run(main()), G)
def gen():
    a = [(yield 1), (yield 2)]; b = {(yield 3): (yield 4)}; c = (yield 5) + (yield 6); d = f((yield 7)); print((yield 8), (yield 9), sep=(yield '-'))
    x = [1, 2, 3]; x[(yield 10)] = (yield 11); x[(yield 12)] += (yield 13); e = not (yield 14); h = (yield 15) if (yield 16) else (yield 17); i = (yield 18) and (yield 19); j = (yield 20) < (yield 21) < (yield 22)
    return a, b, c, d, x, e, h, i, j, (yield 23), *(yield 24)
def f(x): return x * 2
def drive(it, answers):
    out = [next(it)]
    for a in answers:
        try: out.append(it.send(a))
        except StopIteration as e: return out, e.value
print(drive(gen(), ['a', 'b', 'k', 'v', 5, 6, 7, 'p', 'q', '/', 50, 0, 1, 100, 0, 'yes', True, 'and', 'AND', 1, 2, 3, 'x', [1, 2]] + [0] * 5))
# inside f-strings
async def twice(n): return n * 2
async def texts():
    print(f'{await twice(4)}|{await twice(5):>{await twice(3)}}|{[await twice(i) for i in range(3)]}')
    print(f'{await twice(1)!r}', f"{(await twice(2)) + 1 = }", f'{{{await twice(7)}}}')
    async def numbers():
        for i in range(3): yield i
    print(f'{[x async for x in numbers()]}')
asyncio.run(texts())
def parts():
    got = f'{yield 1}-{(yield 2):>4}'
    yield got
    yield f'{(lambda: 5)()}{yield 3}'
it = parts()
print(next(it), it.send('a'), it.send('b'), next(it), it.send('c'))
def outer():
    x = yield from inner()
    yield f'<{x}>{(yield from inner())}'
def inner():
    yield 0
    return 'r'
print(list(outer()))
