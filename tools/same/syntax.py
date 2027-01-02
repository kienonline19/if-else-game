# Which lines Python accepts, and which it refuses before the program starts. ⏎ is a new line, ⇥ a tab.
LINES = r'''
f'{x
f'{x}
print(f'{x'))
print(f{x})
f"{x}
f"{x
f'{x}"
f"{d['a']}"
'abc
'abc"
print x
print 'a' % 5
x = 5 y = 6
x = = 5
x == 5 6
if x = 5: pass
if x == 5
if x == 5:
if x == 5⏎  pass
if x: pass⏎else if y: pass
else: pass
elif x: pass
if x:⏎pass
  x = 1
x = 1⏎  y = 2
if x:⏎  a⏎ b
if x:⏎⇥a⏎        b
for i in range(5)
for i in range(5) print(i)
for i range(5): pass
for i = 1 to 5: pass
while True print(1)
while x = 5: pass
def f: pass
def f(: pass
def f(x y): pass
def f(x)
def f(5): pass
def f(x=1, y): pass
def f(x, x): pass
def f(*): pass
def f(**a, b): pass
def (x): pass
def f(x): return⏎return 5
return 5
break
continue
yield 5
class A: def
class: pass
x = [1, 2
x = [1 2]
x = [1, 2)
x = (1, 2
x = {1: 2
x = {1: }
x = {1 2}
x = {1: 2, 3}
x = {1, 2: 3}
x = (1, 2]]
x)
x]
x}
5 = x
x + 1 = 5
f() = 5
'a' = 5
None = 5
True = 1
x = 5 = y
[1] = x
(x, 5) = y
x, = y
del 5
del f()
x += 5 += 6
5 += x
f() += 1
x++
x--
++x
x+
x *
x ** 
* x
x ! y
!x
x && y
x || y
x <> y
x =< y
x => y
x = y ? 1 : 2
x $ y
x @ y
x ` y
x ? y
a b
a 5
5 a
5a
5_
5__5
05
0o8
0b2
0xg
1.5.2
1e
1e+
5.a
5 .a
x.5
x.
.x
import
import a b
import a,
from a import
from import a
from a
import a.b as c.d
from a import *, b
from a import b c
from . import a
import 5
global x⏎x = 1
x = 1⏎global x
def f():⏎  x = 1⏎  global x
def f():⏎  nonlocal x
nonlocal x
try: pass
try: pass⏎except: pass⏎except A: pass
try: pass⏎finally pass
except: pass
raise
raise A from
assert
assert x,
assert(x, 'a')
with a b: pass
with a as 5: pass
lambda: 
lambda x y: 1
x = lambda: yield
pass 5
pass; pass
x;
;
x;;y
:
if: pass
while: pass
for: pass
in x
x in
not
x not y
x is
x and
and x
x if y
x if y else
if x else y
print(1
print(1))
print(1,, 2)
print(1, 2
print(, 1)
f(a=1, 2)
f(a=1, a=2)
f(**a, *b)
f(5=1)
f(a+b=1)
f(x for x in y, 1)
f(a.b=1)
f(None=1)
print('a' 'b' c)
print('a' c)
print(c 'a')
print 1
x = int(input()
x = int(input()))
x = 'a' + 'b
# only

\
x = \ 5
x = \⏎5
é = 5
print（1）
x = 5；
x：5
ｘ = 5
x = 5​
async def f(): pass
await x
async x
match x:⏎  case 1: pass
match x:⏎  case a: pass⏎  case b: pass
match x:⏎ pass
case 1: pass
match = 5
type X = int
x: int = 5
x: int
5: int
(x): int = 5
x.y: int = 5
x, y: int = 5
@a⏎x = 5
@a⏎def f(): pass
@⏎def f(): pass
def f():
class A:
for x in y:⏎  pass⏎else:
while x:⏎  pass⏎ else: pass
x = 5
x = yield
x[0]: int
x, y: int
[x]: int
x: int, y: int
x = y = z
x, *y = z
*x = y
*x, = y
*x, *y = z
(*x, y) = z
[*x] = y
x += y, z
x, y += z
(x) += 1
(x, y) += 1
x = *y, z
x = *y
x = (*y)
x = (*y,)
x = [*y, *z]
x = {*y, *z}
x = {**y, **z}
x = {**y, *z}
x = {*y, **z}
x = {1: 2, **y}
x = {1:}
x = {: 1}
x = {1: 2, 3:}
print(*x)
print(**x)
print(*x, **y)
print(**x, *y)
print(*x, 1)
print(a=1, *x)
print(a=1, 2)
print(x=1, x=2)
print(x for x in y)
print(x for x in y, 2)
print(2, x for x in y)
print(2, (x for x in y))
print(x := 5)
print(a=(x := 5))
print(a=x := 5)
x = y := 5
x = (y := 5)
if x := 5: pass
while x := 5: pass
[x := 5, y]
x[y := 1]
x[y := 1, 2]
x[a:=1:2]
{x := 5}
{x := 5: 1}
{(x := 5): 1}
lambda: x := 5
lambda: (x := 5)
(x.y := 5)
(x[0] := 5)
(x, y := 5)
((x, y) := 5)
assert x, y
assert (x, y)
assert x, y, z
assert x = 5
del x, y
del (x, y)
del [x, y]
del x[0], y.z
del x + y
del (x)
del ()
del
del *x
raise X
raise X from Y
raise X, Y
raise from Y
return
import a.b.c
import a.b.c as d
import a as b, c as d
from a import (b, c)
from a import (b, c,)
from a import b, c,
from a import ()
from a import (b as c, d)
from .a import b
from ..a.b import c
from ... import c
from a import *
from a import (*)
import .a
from a.b import c.d
global x, y
global x,
global
global x = 5
pass pass
pass;
; pass
pass;;
x = 5; if x: pass
if x: pass; pass
if x: pass; if y: pass
if x: if y: pass
if x: for a in b: pass
for a in b: pass; pass
while x: pass; break
with a: pass
with a as b: pass
with a as b, c as d: pass
with (a as b, c as d): pass
with (a as b, c as d,): pass
with (a, b): pass
with (a, b) as c: pass
with a as b.c, d as e[0]: pass
with a as (b, c): pass
with a, : pass
with: pass
lambda: 0
lambda x: x
lambda x, y=1, *z, a, b=2, **c: 0
lambda *: 0
lambda *, a: 0
lambda a, /, b: 0
lambda /: 0
lambda a, /: 0
lambda x=1, y: 0
lambda (x): 0
lambda x: int: 0
lambda x:
lambda
lambda x: yield
x = lambda: 1, 2
x if y else z
x if else z
x if y else z if a else b
if x if y else z: pass
(x if y)
not x
not not x
x not in y
x is not y
x not is y
x in not y
x == not y
not x == y
x < y < z
x < y > z
x <
< x
x and and y
x or not y
-x
- -x
--x
-+~x
~x
~
x ~ y
x ** -y
x ** not y
-x ** y
x ***y
x * *y
x // y
x /// y
x % % y
@x
x << y
x <<< y
x >>= 1
x >>> 1
x //= 2
x **= 2
x @= 2
x &= 2
x |= 2
x ^= 2
x !== y
x === y
x ~= y
x =+ 5
x =- 5
x =* 5
x -> y
x . y
x. y
x .y
x..y
x.5a
5.x
5 .x
5..x
5.0.x
5.e
5.e5
5e
5e+
0x
0b
0o
0B1
0O7
0XF
00
01
0_1
1__0
1_
1e1_0
.5
.
..
...
. 5
5 5
5,
,5
,
()
(,)
(5,)
(5,,)
[,]
[5,]
{,}
{5,}
{1: 2,}
[]
{}
[][]
[][0]
{}[0]
()()
5()
"a"()
"a"[0]
"a".b
5[0]
[x for x in y]
[x for x in y if z]
[x for x in y if z if a]
[x for x in y for z in a]
[x for x in y, z]
[x for x in (y, z)]
[x, y for x in z]
[(x, y) for x in z]
[x for x, y in z]
[x for (x, y) in z]
[x for x.a in z]
[x for x[0] in z]
[x for 5 in z]
[x for in z]
[for x in z]
[x for x]
[x for x in]
[x if y for x in z]
[x if y else z for x in a]
[x for x in y else z]
[x for x in y if z else a]
[x for x in y if (z if a else b)]
[x for x in lambda: 5]
[x for x in y if lambda: 5]
{x: y for x in z}
{x: y for x, y in z}
{x for x in y}
{x: y, for x in z}
{**x for x in y}
{*x for x in y}
[*x for x in y]
(*x for x in y)
[x async for x in y]
[await x for x in y]
[x := 1 for y in z]
[x for x in (y := z)]
[(y := x) for x in z]
[x := x for x in z]
[(x := 1) for x in z]
[x for x in y] = 5
(x for x in y) = 5
[x for x in y] += 5
[(yield x) for x in y]
[x for x in y
x[1:2]
x[1:2:3]
x[:]
x[::]
x[:::]
x[1:2, 3]
x[...]
x[]
x[1,]
x[,]
x[*y]
x[*y, 1]
x[*y:1]
x[**y]
x[a=1]
x[1 2]
x[1:2 3]
x[1;2]
x(1)(2)
x(1)[2].y
x(
x[
{
}
(]
[)
([)]
{[}]
x = (1,⏎2)
x = [1,⏎⏎2⏎]
x = (⏎# a⏎1 # b⏎)
x = 5 + \⏎6
x = 5 + \ ⏎6
x = 5 + \
x = 5 \⏎
"a\⏎b"
"a⏎b"
"""a⏎b"""
"""a
"""a""""
"""a"""""
""""a"""
"a""b"
"a""
""
"
""a
r"\"
r"\\"
r"a\"b"
b"a"
b"é"
rb"a"
br"a"
bb"a"
f"a"
ff"a"
u"a"
ub"a"
R"a"
F"{x}"
fR"{x}"
"a" b"b"
b"a" b"b"
"a" f"{x}"
"\x1"
"\x11"
"\u123"
"\u1234"
"\U00110000"
"\N{SPACE}"
"\N"
"\N{"
b"\x1"
b"\u1"
"\777"
"\d"
if x:⏎  pass
if x:⏎  pass⏎else:⏎  pass
if x:⏎  pass⏎elif y:⏎  pass⏎else:⏎  pass
if x:⏎  pass⏎else:⏎  pass⏎elif y:⏎  pass
if x:⏎  pass⏎else:⏎  pass⏎else:⏎  pass
if x:⏎  pass⏎⏎⏎else:⏎  pass
if x:⏎  pass⏎y⏎else:⏎  pass
if x:⏎# a⏎  pass
if x:⏎  # a⏎y
if x:⏎⏎  pass
if x:⏎  pass⏎ # a⏎  pass
if x:⏎  pass⏎ pass
if x:⏎  pass⏎   pass
if x:⏎  if y:⏎    pass⏎   pass
if x:⏎  if y:⏎    pass⏎  else:⏎    pass⏎else: pass
if x:⏎⇥pass⏎⇥pass
if x:⏎⇥pass⏎        pass
if x:⏎  ⇥pass⏎  ⇥pass
if x:⏎        pass⏎⇥pass
if x: pass⏎else pass
if x: pass else: pass
if (x⏎  ): pass
if x and\⏎ y: pass
if x and⏎ y: pass
if x:⏎  pass;
if x: # a⏎  pass
if x::⏎  pass
if x;⏎  pass
if x:⏎
if x:
if:⏎  pass
if x pass
if x:⏎  pass⏎else if y:⏎  pass
if x:⏎  pass⏎elif:⏎  pass
if x:⏎  pass⏎else y:⏎  pass
IF x:⏎  pass
if x:⏎  PASS
If x: pass
if x == 1:⏎  pass⏎elseif x:⏎  pass
for x in y:⏎  pass⏎else:⏎  pass
for x in y: pass⏎else: pass
for x, y in z: pass
for (x, y) in z: pass
for x, in y: pass
for x in y, z: pass
for x in *y, z: pass
for x in (y): pass
for x.a in y: pass
for x[0] in y: pass
for x() in y: pass
for 5 in y: pass
for "a" in y: pass
for x in: pass
for in y: pass
for x y: pass
for x in y
for x in y pass
for (x in y): pass
for x not in y: pass
for x in y if z: pass
for x in [1, 2]: break
for x in y:⏎  def f(): break
for x in y:⏎  class A: continue
for x in y:⏎  pass⏎else:⏎  break
for x in y:⏎  if z: break⏎else: pass
for *x, y in z: pass
for *x in y: pass
for None in y: pass
for x = 1 in y: pass
for each x in y: pass
foreach x in y: pass
for x in range 5: pass
for x in range(5):: pass
for x in range(5)⏎  pass
while True: pass
while x:⏎  pass⏎else:⏎  pass
while x = 1: pass
while x == 1 pass
while x:⏎  while y:⏎    break⏎  continue
while (x): pass
do:⏎  pass⏎while x
while x do: pass
while x and y or z: pass
while not x: pass
while x:⏎  break⏎break
while x:⏎  return
repeat 5: pass
def f(): pass
def f(x): return x
def f(x,): pass
def f(x, y=1): pass
def f(*x): pass
def f(*x, y): pass
def f(*x, y=1, z): pass
def f(*, y): pass
def f(*, **x): pass
def f(**x): pass
def f(**x, y): pass
def f(**x,): pass
def f(*x, *y): pass
def f(x, /): pass
def f(x, /, y): pass
def f(/): pass
def f(x, /, /): pass
def f(*, x, /): pass
def f(x: int): pass
def f(x: int = 5): pass
def f(x = 5: int): pass
def f(*x: int): pass
def f(*x: *int): pass
def f(*x=5): pass
def f(**x=5): pass
def f() -> int: pass
def f() -> : pass
def f() - > int: pass
def f()-> int, str: pass
def f((x, y)): pass
def f(x.y): pass
def f("x"): pass
def f(None): pass
def f(x;y): pass
def f(x:): pass
def f:⏎  pass
def f()⏎  pass
def f():⏎pass
def f(): x = 5; return x
def f():⏎  return⏎  yield
def f():⏎  return 5⏎  yield 5
def f():⏎  yield from x
def f():⏎  yield from
def f():⏎  x = yield
def f():⏎  x = yield y
def f():⏎  x = y + yield z
def f():⏎  x = y + (yield z)
def f():⏎  print(yield)
def f():⏎  print(yield, 1)
def f():⏎  return yield
def f():⏎  return (yield)
def f():⏎  return *x, y
def f():⏎  return *x
def f():⏎  yield *x, y
def f():⏎  return x = 5
def f():⏎  import x
def f():⏎  from x import *
def f():⏎  def g():⏎    return⏎  return g
def 5(): pass
def class(): pass
def f.g(): pass
def f()(): pass
def (f)(): pass
def print(): pass
def match(): pass
define f(): pass
func f(): pass
def f{}: pass
def f[T](x: T): pass
def f[T: int](x): pass
def f[](x): pass
type X[T] = list[T]
type = 5
type(5)
type X
type X int
@f⏎def g(): pass
@f⏎class A: pass
@f⏎@g⏎def h(): pass
@f⏎x = 5
@f(1).g⏎def h(): pass
@f[0]⏎def h(): pass
@lambda f: f⏎def h(): pass
@(yield)⏎def h(): pass
@f def g(): pass
@f
@f⏎⏎def g(): pass
@f⏎# a⏎def g(): pass
class A: pass
class A(): pass
class A(B): pass
class A(B, C, metaclass=D): pass
class A(*B, **C): pass
class A[T]: pass
class A[T](B): pass
class A:⏎  x = 5⏎  def f(self): pass
class A:⏎  return
class A:⏎  yield
class A:⏎  x: int
class A
class A:⏎pass
class 5: pass
class A.B: pass
class A(B: pass
class A(x=1, 2): pass
class A(x.y=1): pass
class A(B):: pass
try:⏎  pass⏎except:⏎  pass
try:⏎  pass⏎except A:⏎  pass⏎except B:⏎  pass
try:⏎  pass⏎except A as b:⏎  pass
try:⏎  pass⏎except (A, B) as c:⏎  pass
try:⏎  pass⏎except A, B:⏎  pass
try:⏎  pass⏎except A, B as c:⏎  pass
try:⏎  pass⏎except:⏎  pass⏎except A:⏎  pass
try:⏎  pass⏎except A:⏎  pass⏎else:⏎  pass⏎finally:⏎  pass
try:⏎  pass⏎else:⏎  pass
try:⏎  pass⏎finally:⏎  pass
try:⏎  pass⏎finally:⏎  pass⏎else:⏎  pass
try:⏎  pass⏎finally:⏎  pass⏎except:⏎  pass
try:⏎  pass⏎except:⏎  pass⏎else:⏎  pass⏎except A:⏎  pass
try:⏎  pass
try:⏎  pass⏎x
try: pass⏎except: pass
try pass
try:⏎  pass⏎except A as b.c:⏎  pass
try:⏎  pass⏎except A as 5:⏎  pass
try:⏎  pass⏎except as b:⏎  pass
try:⏎  pass⏎except* A:⏎  pass
try:⏎  pass⏎except*:⏎  pass
try:⏎  pass⏎except* A:⏎  pass⏎except B:⏎  pass
try:⏎  pass⏎catch A:⏎  pass
for x in y:⏎  try:⏎    pass⏎  finally:⏎    continue
def f():⏎  try:⏎    pass⏎  finally:⏎    return 5
for x in y:⏎  try:⏎    pass⏎  except* A:⏎    break
def f():⏎  try:⏎    pass⏎  except* A:⏎    return
async def f(): await x
async def f():⏎  async for x in y: pass
async def f():⏎  async with x as y: pass
async for x in y: pass
async with x: pass
def f(): await x
def f():⏎  async for x in y: pass
def f():⏎  async with x: pass
async x = 5
async
await
async = 5
await = 5
async def f():⏎  return [x async for x in y]
def f():⏎  return [x async for x in y]
async def f():⏎  yield 5⏎  return 5
async def f():⏎  yield from x
async def f():⏎  yield 5⏎  return
async lambda: 5
async def f():⏎  lambda: await x
match x:⏎  case 1:⏎    pass
match x:⏎  case 1 | 2: pass
match x:⏎  case "a" "b": pass
match x:⏎  case -1: pass
match x:⏎  case +1: pass
match x:⏎  case 1+2j: pass
match x:⏎  case 1+2: pass
match x:⏎  case 1j+2: pass
match x:⏎  case -1-2j: pass
match x:⏎  case f"a": pass
match x:⏎  case None | True: pass
match x:⏎  case a.b: pass
match x:⏎  case a.b.c: pass
match x:⏎  case a(): pass
match x:⏎  case a(b, c=1): pass
match x:⏎  case a(c=1, b): pass
match x:⏎  case a(c=1, c=2): pass
match x:⏎  case a.b(c): pass
match x:⏎  case a()(): pass
match x:⏎  case []: pass
match x:⏎  case [a, *b]: pass
match x:⏎  case [*a, *b]: pass
match x:⏎  case [*_, a, *_]: pass
match x:⏎  case a, b: pass
match x:⏎  case a,: pass
match x:⏎  case *a, b: pass
match x:⏎  case *a: pass
match x:⏎  case *a,: pass
match x:⏎  case (a, b): pass
match x:⏎  case (*a): pass
match x:⏎  case {}: pass
match x:⏎  case {"a": b}: pass
match x:⏎  case {"a": b, **c}: pass
match x:⏎  case {**c, "a": b}: pass
match x:⏎  case {**_}: pass
match x:⏎  case {a: b}: pass
match x:⏎  case {a.b: c}: pass
match x:⏎  case {"a": 1, "a": 2}: pass
match x:⏎  case {1: a, 1: b}: pass
match x:⏎  case {-1: a}: pass
match x:⏎  case {"a"}: pass
match x:⏎  case a | b: pass
match x:⏎  case [a] | [b]: pass
match x:⏎  case [a] | {"k": a}: pass
match x:⏎  case [a, a]: pass
match x:⏎  case {"a": a, "b": a}: pass
match x:⏎  case a(b, b): pass
match x:⏎  case [a] as a: pass
match x:⏎  case 1 as _: pass
match x:⏎  case 1 as a.b: pass
match x:⏎  case 1 as 2: pass
match x:⏎  case 1 as a | 2: pass
match x:⏎  case (1 as a) | (2 as a): pass
match x:⏎  case 1 if y: pass
match x:⏎  case 1 if: pass
match x:⏎  case 1 if a := 5: pass
match x:⏎  case: pass
match x:⏎  pass
match x:⏎  case 1: pass⏎  pass
match x:⏎  case 1⏎    pass
match x:
match x: pass
match x: case 1: pass
match:⏎  case 1: pass
match x, y:⏎  case 1, 2: pass
match *x, y:⏎  case 1: pass
match (x):⏎  case 1: pass
match [x]:⏎  case 1: pass
match -x:⏎  case 1: pass
match {}:⏎  case 1: pass
match x:⏎  case x + 1: pass
match x:⏎  case x > 5: pass
match x:⏎  case not 1: pass
match x:⏎  case _: pass⏎  else: pass
match x:⏎  default: pass
match x:⏎  case 1: pass⏎else: pass
match.x = 5
match(x)
match[x]
match[x] = 5
match * x
match -x
match, x = 5, 6
case = 5
case(5)
match x:⏎  case case: pass
match match:⏎  case case: pass
print(match)
match x:⏎  case 1.5 | "a" | b"c": pass
match x:⏎  case [1, [2, a], {"k": [b]}]: pass
match x:⏎  case (1): pass
match x:⏎  case (): pass
match x:⏎  case (1,): pass
switch x:⏎  case 1: pass
def f():⏎  import x⏎  global x
def f():⏎  [x for x in y]⏎  global x
if 1:⏎  global x⏎x = 1
def f():⏎  global x⏎  global x
match 1:⏎  case _ if 0: pass⏎  case 1: pass
match 1:⏎  case [a]: pass⏎  case 2: pass
match 1:⏎  case 1: pass⏎  case _: pass
match 1:⏎  case a as b: pass
x = 1_000.5_0e1_0
x = 0x_f
x = 1_000j
x = 0_0
x = 1; y = 2⏎x++y
x = 1; y = 2⏎x--y
i = 1⏎x = i++ + 1
i = 1⏎++i
x = 5⏎print(f"{x!r :>5}|{x !r}|{x!s}")
print(eval("5 # five"))
print(eval("5 +\\\n 1"))
x = 5 \⏎⏎print(x)
x = 5; y = 7; z = 3⏎print(f'{x:{y}}|{x:{y}.{z}f}|{x:>{y}}')
x = 5; w = 9; a = '>'⏎print(f'{x:{a}{w}}', f'{x:{"*"}{"^"}{w}}')
d = {'a': 1}⏎print(f'{d['a']}{d["a"]}', f"{d['a']:>{d['a'] + 3}}")
print(f'{(x for x in [1])!s:.10}', f'{sum(x for x in [1, 2])}', f'{[x for x in (1, 2)]}')
print(f'{1 if 2 else 3}{{}}{"}"}')
from math import pi as p⏎print(p)
print(sum((x for x in [1, 2]), 5))
def g(*a): return a⏎print(len(g((x for x in [1]), 2)))
print(f"{3:{1}{2}}", f"{1_0}")
print(f'{5!r:>{4}}')
a = b = 2⏎print(a & b, a | b, a and b)
print(f'{1:,}' f'{2}' '{3}')
def f(x):⏎  def g():⏎    nonlocal x⏎    x += 1⏎    return x⏎  return g()⏎print(f(1))
x = 1⏎def f():⏎  global x⏎  x += 1⏎f(); print(x)
class A:⏎  global y⏎  y = 5⏎print(y)
def f():⏎  for i in range(2): pass⏎  return i⏎print(f())
x = 3⏎exec('global x\nx = 4')⏎print(x)
print(f"{'a' 'b'}")
print(f'{{{5}}}', f'{{5}}', f'{5}}}')
print(f'{x', f'{y}')
1_.5
1._5
1e_5
0x1_
def f():⏎  print(x)⏎  global x
def f(x):⏎  global x
def f():⏎  global x⏎  nonlocal x
def f():⏎  x = 1⏎  def g():⏎    x = 2⏎    nonlocal x
f(x for x in y,)
match 1:⏎  case a: pass⏎  case b: pass
match 1:⏎  case _: pass⏎  case b: pass
match 1:⏎  case 1 | _: pass⏎  case 2: pass
match 1:⏎  case _ | 1: pass
i++
i--
f(i++)
i++;
if i++ > 5: pass
if x => 5: pass
x := 5
if x > 5 then
if x > 5 then:
for i := 1 to 10 do
end.
if (x > 5) {
for (int i = 0; i < n; i++)
int x = 5
cin >> x
var x = 5
x = new A()
function f()
print "a" + x
else if x:
def f():⏎  nonlocal q
'''.split('\n')[1:-1] + r"""
f'{x'
f'x}'
f'{}'
f'{ }'
f'{x!}'
f'{x!q}'
f'{x!r'
f'{x!r }'
f'{x ! r}'
f'{x:'
f'{x:{'
f'{x:{}}'
f'{x:{y}'
f'{x:{y}}'
f'{x:{y:{z}}}'
f'{x:{y:{z:{w}}}}'
f'{x y}'
f'{x +}'
f'{+}'
f'{1 2}'
f'{x,}'
f'{x;y}'
f'{x = }'
f'{x == 1}'
f'{x != 1}'
f'{x >= 1}'
f'{x if y}'
f'{x if y else z}'
f'{lambda x: 1}'
f'{(lambda x: 1)}'
f'{x:=5}'
f'{(x:=5)}'
f'{"a"}'
f'{'a'}'
f'{x["a"]}'
f'{{x}'
f'{x}}'
f'{{{x}}}'
f'{{}}'
f'{{'
f'}}'
f'{'
f'}'
f'{x!r:>5}'
f'{x:>5!r}'
f'{#}'
f'{x#}'
f'{x\n}'
f'{\'a\'}'
f'{*x}'
f'{**x}'
f'{yield}'
f'{print(1)}'
f'{return}'
f'{if}'
f'{for x in y}'
f'{[i for i in x]}'
f'{x for x in y}'
f'{x.}'
f'{.x}'
f'{x(}'
f'{x[}'
f'{x)}'
f'{x]}'
f'{(x}'
f'{[x)}'
f''
f'a' f'b'
f'a' 'b' f'{x'
F'{x}'
fr'{x}\d'
rf'{x}'
f'''{x}'''
f'''{⏎x⏎}'''
f'''{x'''
f'{a b c}'
f'{5x}'
f'{x:5'
f'{not x}'
f'{x not}'
f'{x:,}'
f'{x:}}'
f'{x:{{}'
f'{import x}'
f'{x=!r:>5}'
f'{x!s=}'
f'{"}'
print(f'{x}'
f"{x}'
f'{d['a']}'
f'{x:.2f'
f'{x.2f}'
f'{x:.2f }'
f'{x:{}f}'
f'{x:.{}f}'
fx'a'
b'é'
bf'x'
u'x'
ur'x'
'a' b'b'
"abc'
'''abc
'a\'
'\x'
'\xg'
'\u12'
'\N{x}'
'\q'
'\8'
'a⏎b'
b'\x1'
print 'a'
exec 'a'
x = input('a'
x = "a" + b'c'
def f():⏎'''doc'''
'
a''
a'b'
print(f'''{1⏎+ 2}''')
""".split('\n')[1:-1] + ['\'\'\'a"""']
def accepted(code):
    try: compile(code, 'main.py', 'exec')
    except (SyntaxError, ValueError): return 'refused'
    return 'ok'
for line in LINES:
    code = line.replace('⏎', '\n').replace('⇥', '\t')
    inside = code.replace('\n', '\n  ')
    forms = [code, code + '\ny = 1', 'if 1:\n  ' + inside, 'def f():\n  ' + inside, 'for i in x:\n  ' + inside] + ([] if '\n' in code else ['print(' + code + ')', 'x = ' + code, 'if ' + code + ': pass', "f'{" + code + "}'"])
    print(line, '->', *map(accepted, forms))
