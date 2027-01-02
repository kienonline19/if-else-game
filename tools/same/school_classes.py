# Classes as a course teaches them.
class Animal:
    count = 0
    def __init__(self, name, sound='...'):
        self.name = name; self.sound = sound
        type(self).count += 1
    def speak(self): return f'{self.name} says {self.sound}'
    def __str__(self): return self.__class__.__name__ + ':' + self.name
    def __lt__(self, other): return self.name < other.name
    def __eq__(self, other): return isinstance(other, Animal) and self.name == other.name
    def __hash__(self): return hash(self.name)
class Dog(Animal):
    def __init__(self, name): super().__init__(name, 'gâu')
    def speak(self): return super().speak() + '!'
class Puppy(Dog):
    def speak(self): return super(Dog, self).speak() + '?'
zoo = [Dog('Rex'), Animal('Cat', 'meo'), Puppy('Bi')]
print([a.speak() for a in zoo], [str(a) for a in sorted(zoo)], Animal.count, Dog.count, Puppy.count)
print(Dog('Rex') == zoo[0], Dog('Rex') in zoo, len({Dog('Rex'), zoo[0]}), max(zoo).name, Puppy.__mro__)
class Stack:
    def __init__(self): self._items = []
    def push(self, x): self._items.append(x); return self
    def pop(self):
        if not self._items: raise IndexError('the stack is empty')
        return self._items.pop()
    def __len__(self): return len(self._items)
    def __bool__(self): return bool(self._items)
    def __iter__(self): return reversed(self._items)
    def __contains__(self, x): return x in self._items
    def __repr__(self): return f'Stack({self._items!r})'
s = Stack().push(1).push(2).push(3)
print(len(s), list(s), 2 in s, s, s.pop(), s, bool(Stack()))
try: Stack().pop()
except IndexError as e: print('error:', e)
class Vector:
    __slots__ = ('x', 'y')
    def __init__(self, x, y): self.x, self.y = x, y
    def __add__(self, o): return Vector(self.x + o.x, self.y + o.y)
    def __sub__(self, o): return Vector(self.x - o.x, self.y - o.y)
    def __mul__(self, k): return Vector(self.x * k, self.y * k) if isinstance(k, (int, float)) else self.x * k.x + self.y * k.y
    __rmul__ = __mul__
    def __neg__(self): return Vector(-self.x, -self.y)
    def __abs__(self): return (self.x ** 2 + self.y ** 2) ** .5
    def __eq__(self, o): return (self.x, self.y) == (o.x, o.y)
    def __getitem__(self, i): return (self.x, self.y)[i]
    def __iter__(self): yield self.x; yield self.y
    def __repr__(self): return f'<{self.x}, {self.y}>'
v, w = Vector(3, 4), Vector(1, -2)
print(v + w, v - w, v * 2, 2 * v, v * w, -v, abs(v), v == Vector(3, 4), v != w, v[0], [*v], dict([v]), sum([v, w], Vector(0, 0)))
try: v.z = 1
except AttributeError as e: print(e)
class Temp:
    def __init__(self, c): self.c = c
    @property
    def c(self): return self._c
    @c.setter
    def c(self, v):
        if v < -273.15: raise ValueError('too cold')
        self._c = v
    @property
    def f(self): return self._c * 9 / 5 + 32
    @classmethod
    def from_f(cls, f): return cls((f - 32) * 5 / 9)
    @staticmethod
    def ok(v): return v > -273.15
t = Temp(25)
t.c = 30
print(t.c, t.f, Temp.from_f(212).c, Temp.ok(-300))
for bad in (lambda: Temp(-300), lambda: setattr(t, 'f', 1)):
    try: bad()
    except (ValueError, AttributeError) as e: print(type(e).__name__, e)
from abc import ABC, abstractmethod
class Shape(ABC):
    @abstractmethod
    def area(self): ...
    def describe(self): return f'{type(self).__name__} {self.area():.2f}'
class Circle(Shape):
    def __init__(self, r): self.r = r
    def area(self): return 3.14159 * self.r ** 2
class Square(Shape):
    def __init__(self, a): self.a = a
    def area(self): return self.a ** 2
print([x.describe() for x in (Circle(1), Square(2))], sorted([Circle(1), Square(1)], key=lambda x: x.area())[0].describe())
try: Shape()
except TypeError as e: print(e)
class Node:
    def __init__(self, v, nxt=None): self.v, self.nxt = v, nxt
class LinkedList:
    def __init__(self, *vs):
        self.head = None; self.n = 0
        for x in reversed(vs): self.head = Node(x, self.head); self.n += 1
    def __iter__(self):
        c = self.head
        while c: yield c.v; c = c.nxt
    def reverse(self):
        p, c = None, self.head
        while c: c.nxt, p, c = p, c, c.nxt
        self.head = p
l = LinkedList(1, 2, 3); l.reverse(); print(list(l), l.n, sum(l), max(l), 2 in l, ' -> '.join(map(str, l)))
class Countdown:
    def __init__(self, n): self.n = n
    def __iter__(self): return self
    def __next__(self):
        if self.n <= 0: raise StopIteration
        self.n -= 1; return self.n + 1
print(list(Countdown(3)), [*zip(Countdown(3), 'abc')])
class Money(int):
    def __str__(self): return f'{int(self):,} đồng'
    def __add__(self, o): return Money(int(self) + int(o))
print(Money(5000) + 2500, sum([Money(1), Money(2)], Money(0)), Money(7) > 5, Money(1234567))
class Matrix:
    def __init__(self, rows): self.rows = [list(r) for r in rows]
    def __matmul__(self, o): return Matrix([[sum(a * b for a, b in zip(r, c)) for c in zip(*o.rows)] for r in self.rows])
    def __getitem__(self, ij): i, j = ij; return self.rows[i][j]
    def __setitem__(self, ij, v): i, j = ij; self.rows[i][j] = v
    def __str__(self): return '\n'.join(' '.join(map(str, r)) for r in self.rows)
m = Matrix([[1, 2], [3, 4]]); m[0, 0] = 5; print(m @ m, m[1, 1], sep='\n')
class Ctx:
    def __enter__(self): print('in'); return self
    def __exit__(self, t, v, tb): print('out', t and t.__name__); return t is ZeroDivisionError
with Ctx(): 1 / 0
class Call:
    def __init__(self, k): self.k = k
    def __call__(self, x): return x * self.k
print(list(map(Call(3), [1, 2])), callable(Call(1)))
class Attr:
    def __getattr__(self, n): return n.upper() if len(n) < 6 else getattr(super(), n)
print(Attr().abc)
try: Attr().something
except AttributeError as e: print(e)
print(hasattr(Dog, 'speak'), getattr(zoo[0], 'age', 'unknown'), isinstance(zoo[2], Dog), issubclass(Puppy, Animal), type(zoo[2]) is Dog, zoo[2].__class__.__bases__)
