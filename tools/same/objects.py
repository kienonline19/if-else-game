# how the objects that programs print by mistake look
import re, collections, itertools, functools, datetime, random, string, io, operator, enum, dataclasses, fractions, decimal, types
def g(): yield 1
def outer():
    def inner(): yield 1
    return [inner(), (x for x in [1]), [(y for y in z) for z in ['a']], lambda: 1, inner]
class A:
    def m(self): pass
    @classmethod
    def c(cls): pass
    @staticmethod
    def s(): pass
    @property
    def p(self): pass
async def co(): pass
def show(name, v):
    for f in (repr, str, lambda v: f'{v}', lambda v: f'{v!s}', lambda v: '%s' % (v,), lambda v: '{}'.format(v), lambda v: repr([v])):
        print(name, re.sub(r'0x[0-9a-fA-F]+', '0x', f(v)))
a = A()
things = dict(gen=g(), genexp=(x for x in [1]), func=g, lam=lambda: 1, method=a.m, cm=A.c, sm=A.s, prop=A.p, cls=A, inst=a, builtin=print, meth=[].append, slot='ab'.upper, typ=int, map=map(str, [1]), zip=zip([1]), filt=filter(None, [1]), enum=enumerate([1]), rev=reversed([1]),
    it=iter([1]), its=iter('a'), itd=iter({1: 2}), itt=iter((1,)), itset=iter({1}), itr=iter(range(3)), rng=range(3), keys={1: 2}.keys(), vals={1: 2}.values(), items={1: 2}.items(), slc=slice(1, 2), ell=..., none=None, ni=NotImplemented, obj=object(), exc=ValueError('a', 1), exct=ValueError, 
    chain=itertools.chain([1]), count=itertools.count(3), rep=itertools.repeat(1, 2), prod=itertools.product([1]), part=functools.partial(int, base=2), cnt=collections.Counter('aab'), dd=collections.defaultdict(int, {1: 2}), od=collections.OrderedDict({1: 2}), dq=collections.deque([1], 3), nt=collections.namedtuple('P', 'x')(1),
    date=datetime.date(2020, 1, 2), td=datetime.timedelta(1), pat=re.compile('a+', re.I), mt=re.match('a', 'ab'), sio=io.StringIO('a'), fr=fractions.Fraction(1, 2), dec=decimal.Decimal('1.50'), sup=super(A, a), frz=frozenset(), st=set(), ba=bytearray(b'a'), cplx=1j, ga=list[int], un=int | None, tv=type(None), sn=types.SimpleNamespace(a=1))
for i, v in enumerate(outer()): things[f'inner{i}'] = v
for k, v in things.items(): show(k, v)
