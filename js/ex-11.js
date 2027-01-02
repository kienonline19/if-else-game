EX_BODY[11]={P01:{x:"Create two references to one mutable cell containing x. Write y through the second reference. Report the first cell.",in:"Integers x, y.",out:"Print one integer.",lim:"−10⁶ ≤ x, y ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
x, y = map(int, data[:2])
if not (-10**6 <= x <= 10**6 and -10**6 <= y <= 10**6):
    raise ValueError("x or y is out of range")
`,t:[["Write zero","1 0","0"],["Change sign","-2 7","7"],["Same value","5 5","5"],["Two zero values","0 0","0"],["First zero","0 1","1"],["Equal positives","1 1","1"],["Opposite signs","1 -1","-1"],["Change sign","-1 1","1"],["Equal negatives","-5 -5","-5"],["Unequal positives","10 20","20"],["Lower then upper","-1000000 1000000","1000000","neg"],["Upper then lower","1000000 -1000000","-1000000","max"],["Negative values","-7 -3","-3","neg"],["Largest allowed values","1000000 1000000","1000000","max"],["Smallest allowed values","-1000000 -1000000","-1000000","min"],["x < 0, y = 0","-3 0","0","zero"],["x = 0, y < 0","0 -5","-5","zero"],["One value on each line",`1
0`,"0","layout"],["Extra spaces and blank lines",`
1   0
`,"0","layout"],["The same numbers, written in unusual ways","+1 +0","0","odd"],["Text where a number should be","1 two",0,"bad"],["Almost a number","1 1O",0,"bad"],["x is just below its limits","-1000001 0",0,"out"],["y is just above its limits","1 1000001",0,"out"],["No input at all","",0,"miss"],["The last number is missing","1",0,"miss"],["A number with 31 digits","1 1000000000000000000000000000000",0,"over"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dNTQwMC4wWzoieXAiLF0xMVs6InNwZXRzIiwiLmVyYSBzcmVibXVuIGVodCByZXZldGFodyAsc25vaXRhcmVwbyBmbyByZWJtdW4gZGV4aWYgQSI6InlodyIsIikxKE8iOiJlY2FwcyIsIikxKE8iOiJlbWl0IiwiblwpZXVsYXYudHNyaWYodG5pcnBuXHkgPSBldWxhdi5kbm9jZXNuXHhvYiBlbWFzIGVodCBvdCByZWZlciBzZW1hbiBodG9iIDp5cG9jIGEgdG9uICMgICAgICAgICAgICAgICB0c3JpZiA9IGRub2Nlc25cKXgobGxlQyA9IHRzcmlmblxuXG5cZXVsYXYgPSBldWxhdi5mbGVzICAgICAgICBuXDopZXVsYXYgLGZsZXMoX190aW5pX18gZmVkICAgIG5cZXVsYXYgZW5vIHNkbG9oIHRhaHQgeG9iIGEgIyAgICAgICAgICAgICAgICAgIDpsbGVDIHNzYWxjblxuXG5cKSJcZWduYXIgZm8gdHVvIHNpIHkgcm8geCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KTYqKjAxID08IHkgPTwgNioqMDEtIGRuYSA2KiowMSA9PCB4ID08IDYqKjAxLSggdG9uIGZpblwpXTI6W2F0YWQgLHRuaShwYW0gPSB5ICx4blwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwic2VtYW4gb3d0IHhvYiBlbm8gZXZpRyI6InQie1s6InRzaWwiew=="},P02:{x:"Swap the contents of two cells inside a function.",in:"Integers x, y.",out:"Print the two new values in order.",lim:"−10⁶ ≤ x, y ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
x, y = map(int, data[:2])
if not (-10**6 <= x <= 10**6 and -10**6 <= y <= 10**6):
    raise ValueError("x or y is out of range")
`,t:[["Includes zero","0 1","1 0"],["Equal values","-2 -2","-2 -2"],["Opposite signs","7 -9","-9 7"],["Two zero values","0 0","0 0"],["Second zero","1 0","0 1"],["Equal positives","1 1","1 1"],["Opposite signs","1 -1","-1 1"],["Change sign","-1 1","1 -1"],["Equal negatives","-5 -5","-5 -5"],["Unequal positives","10 20","20 10"],["Lower then upper","-1000000 1000000","1000000 -1000000","neg"],["Upper then lower","1000000 -1000000","-1000000 1000000","max"],["Negative values","-7 -3","-3 -7","neg"],["Largest allowed values","1000000 1000000","1000000 1000000","max"],["Smallest allowed values","-1000000 -1000000","-1000000 -1000000","min"],["x < 0, y = 0","-3 0","0 -3","zero"],["x = 0, y < 0","0 -5","-5 0","zero"],["One value on each line",`0
1`,"1 0","layout"],["Extra spaces and blank lines",`
0   1
`,"1 0","layout"],["The same numbers, written in unusual ways","-0 001","1 0","odd"],["Text where a number should be","0 hello",0,"bad"],["Almost a number","0 --4",0,"bad"],["x is just below its limits","-1000001 1",0,"out"],["y is just above its limits","0 1000001",0,"out"],["No input at all","",0,"miss"],["The last number is missing","0",0,"miss"],["A number with 31 digits","0 -1000000000000000000000000000000",0,"over"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dOTQwMC4wWzoieXAiLF0zMVs6InNwZXRzIiwiLm5vaXRjbnVmIGVodCBlZGlzbmkgc2VtYW4gZWh0IGVnbmFoY3hlIHlsbm8gZGx1b3cgcCAscSA9IHEgLHAgZ25pdGlyVyAuZXJhIHNyZWJtdW4gZWh0IHJldmV0YWh3ICxzbm9pdGFyZXBvIGZvIHJlYm11biBkZXhpZiBBIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKTEoTyI6ImVtaXQiLCJuXClldWxhdi5kbm9jZXMgLGV1bGF2LnRzcmlmKHRuaXJwblwpZG5vY2VzICx0c3JpZihwYXdzblwpeShsbGVDICwpeChsbGVDID0gZG5vY2VzICx0c3JpZm5cblxuXGV1bGF2LnAgLGV1bGF2LnEgPSBldWxhdi5xICxldWxhdi5wICAgIG5cZWduYWhjIGVodCBzZWVzIHJlbGxhYyBlaHQgb3MgLHJlbGxhYyBlaHQgZm8gc2V4b2IgZWh0IG90IHJlZmVyIHEgZG5hIHAgIyAgICAgICAgICAgICAgOilxICxwKHBhd3MgZmVkblxuXG5cZXVsYXYgPSBldWxhdi5mbGVzICAgICAgICBuXDopZXVsYXYgLGZsZXMoX190aW5pX18gZmVkICAgIG5cZXVsYXYgZW5vIHNkbG9oIHRhaHQgeG9iIGEgIyAgICAgICAgICAgICAgICAgIDpsbGVDIHNzYWxjblxuXG5cKSJcZWduYXIgZm8gdHVvIHNpIHkgcm8geCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KTYqKjAxID08IHkgPTwgNioqMDEtIGRuYSA2KiowMSA9PCB4ID08IDYqKjAxLSggdG9uIGZpblwpXTI6W2F0YWQgLHRuaShwYW0gPSB5ICx4blwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwic2VtYW4gZWh0IHRvbiAsc2V4b2IgZWh0IGVnbmFoQyI6InQie1s6InRzaWwiew=="},P03:{x:"Read the cell d places from the start of the array. Here d is a zero-based offset.",in:"One integer array A. Next line gives integer d.",out:"Print the value.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶. 0 ≤ d < n.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
d = int(data[n + 1])
if not (1 <= n <= 10**5 and 0 <= d < n):
    raise ValueError("n or d is out of range")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["Zero offset",`1
5
0`,"5"],["Final offset",`2
4 3
1`,"3"],["Interior offset",`3
3 0 1
1`,"0"],["Offset 0",`10
3 4 5 6 7 8 9 10 11 12
0`,"3"],["Offset 1",`10
3 4 5 6 7 8 9 10 11 12
1`,"4"],["Offset 2",`10
3 4 5 6 7 8 9 10 11 12
2`,"5"],["Offset 3",`10
3 4 5 6 7 8 9 10 11 12
3`,"6"],["Offset 4",`10
3 4 5 6 7 8 9 10 11 12
4`,"7"],["Offset 5",`10
3 4 5 6 7 8 9 10 11 12
5`,"8"],["Offset 6",`10
3 4 5 6 7 8 9 10 11 12
6`,"9"],["Offset 7",`10
3 4 5 6 7 8 9 10 11 12
7`,"10"],["Offset 8",`10
3 4 5 6 7 8 9 10 11 12
8`,"11"],["Offset 9",`10
3 4 5 6 7 8 9 10 11 12
9`,"12"],["Every value is negative",`5
-7 -3 -12 -1 -3
0`,"-7","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5
0`,"5","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000
3`,"1000000","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000
0`,"-1000000","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000
4`,"1000000","max"],["A single value",`1
-1000000
0`,"-1000000","one"],["One negative value among positive ones",`4
4 9 -2 6
2`,"-2","neg"],["One positive value among negative ones",`4
-4 -9 2 -6
2`,"2","neg"],["Only zeros",`4
0 0 0 0
2`,"0","zero"],["Zeros and negative values",`4
0 -3 0 -4
2`,"0","zero"],["Zeros and positive values",`4
0 3 0 5
2`,"0","zero"],["A single zero",`1
0
0`,"0","zero"],["d is 0",`7
-5 5 0 -2 2 0 -6
0`,"-5","zero"],["Everything on one line","10 3 4 5 6 7 8 9 10 11 12 0","3","layout"],["One value on each line",`10
3
4
5
6
7
8
9
10
11
12
0`,"3","layout"],["The same numbers, written in unusual ways",`+10
003 +04 +5 006 +07 +8 9 10 11 12
0`,"3","odd"],["Text where a number should be",`10
3 4 5 6 7 8 9 10 11 12
?`,0,"bad"],["Almost a number",`10
3 4 5 6 7 5a 9 10 11 12
0`,0,"bad"],["A number just below the limits",`10
-1000001 4 5 6 7 8 9 10 11 12
0`,0,"out"],["A number just above the limits",`10
3 4 5 6 7 8 9 10 11 1000001
0`,0,"out"],["d is just below its limits",`10
3 4 5 6 7 8 9 10 11 12
-1`,0,"out"],["d is just above its limits",`10
3 4 5 6 7 8 9 10 11 12
10`,0,"out"],["No numbers: the count is 0",`0
0`,0,"out"],["A negative count",`-1
0`,0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,682⟧
0`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`10
3 4 5 6 7 8 9 10 11
0`,0,"miss"],["The last number is missing",`10
3 4 5 6 7 8 9 10 11 12
`,0,"miss"],["A number with 31 digits",`10
3 4 5 6 7 8 9 10 11 12
1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
3 4 5 6 7 8 9 10 11 12
0`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,682⟧
{h}`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dMTQuOSw1NzYuMCw4MzYwLjBbOiJ5cCIsXTgwMDAwMyw4MDAwMyw4MDAzWzoic3BldHMiLCIuZWNubyB0YSB0dW8gZGVrcm93IGViIG5hYyB5cnRuZSB5bmEgZm8gZWNhbHAgZWh0IG9zICxlZGlzIHliIGVkaXMgc2VjbmVyZWZlciBzdGkgc3BlZWsgdHNpbCBhIDpzaSB5YXJyYSBlaHQgZ25vbCByZXZld29oICxlbm8geWxubyBzZWthdCBmbGVzdGkgcHUta29vbCBlaFQgLnNwZXRzIG4gc2VrYXQgeWFycmEgZWh0IGduaWRhZVIiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpbihPIjoiZW1pdCIsIm5cb290ICwwIG1vcmYgc3RudW9jIG5vaHR5UCAjICAgICAgICAgICAgICAgICAgKV1kW2EodG5pcnBuXG5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDo2KiowMSA+IClhKHhhbSBybyA2KiowMS0gPCApYShuaW0gZmluXCkiXGVnbmFyIGZvIHR1byBzaSBkIHJvIG4iXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiluIDwgZCA9PCAwIGRuYSA1KiowMSA9PCBuID08IDEoIHRvbiBmaW5cKV0xICsgblthdGFkKHRuaSA9IGRuXCkpXTEgKyBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsIm5vaXRpc29wIGVodCBvdCB0aGdpYXJ0cyBvRyI6InQie1s6InRzaWwiew=="},P04:{x:"How many bytes does a table of n pointers occupy on a machine with b-bit pointers? Ignore padding.",in:"Integers b, n.",out:"Print the byte count.",lim:"b ∈ {16, 32, 64}, 0 ≤ n ≤ 10⁹.",rd:`import sys

data = sys.stdin.read().split()
b, n = map(int, data[:2])
if not (b in (16, 32, 64) and 0 <= n <= 10**9):
    raise ValueError("b or n is out of range")
`,t:[["Zero pointers","16 0","0","min"],["32 bits","32 3","12"],["64 bits","64 3","24"],["16 bits, 1 entries","16 1","2"],["16 bits, 2 entries","16 2","4"],["16 bits, 1000000000 entries","16 1000000000","2000000000"],["32 bits, 0 entries","32 0","0"],["32 bits, 1 entries","32 1","4"],["32 bits, 2 entries","32 2","8"],["32 bits, 1000000000 entries","32 1000000000","4000000000"],["64 bits, 0 entries","64 0","0"],["64 bits, 1 entries","64 1","8"],["64 bits, 2 entries","64 2","16"],["64 bits, 1000000000 entries","64 1000000000","8000000000","max"],["One value on each line",`16
0`,"0","layout"],["Extra spaces and blank lines",`
16   0
`,"0","layout"],["The same numbers, written in unusual ways","+32 0010","40","odd"],["Text where a number should be","16 five",0,"bad"],["Almost a number","16 2.0",0,"bad"],["A number of bits that no computer here has","8 5",0,"out"],["One bit too many","65 5",0,"out"],["b is 0","0 5",0,"out"],["b is negative","-32 5",0,"out"],["n is just below its limits","64 -1",0,"out"],["n is just above its limits","64 1000000001",0,"out"],["No input at all","",0,"miss"],["The last number is missing","64",0,"miss"],["A number with 31 digits","64 1000000000000000000000000000000",0,"over"]],s:"fTI6InRzZXQiLDA6ImZlciIsXX1dOTAwMC4wWzoieXAiLF03Wzoic3BldHMiLCIuZXJhIHNyZWJtdW4gZWh0IHJldmV0YWh3ICxzbm9pdGFyZXBvIGZvIHJlYm11biBkZXhpZiBBIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKTEoTyI6ImVtaXQiLCJuXGV0eWIgZW5vIGVrYW0gc3RpYiA4ICMgICAgICAgICAgICApbiAqIDggLy8gYih0bmlycG5cblwpIlxlZ25hciBmbyB0dW8gc2kgbiBybyBiIlwocm9yckVldWxhViBlc2lhciAgICBuXDopOSoqMDEgPTwgbiA9PCAwIGRuYSApNDYgLDIzICw2MSggbmkgYiggdG9uIGZpblwpXTI6W2F0YWQgLHRuaShwYW0gPSBuICxiblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwic2V0eWIgb3RuaSBzdGliIG5ydVQiOiJ0IntbOiJ0c2lsIns="},P05:{x:"Pass the array to a function that returns its values in input order.",in:"One integer array A.",out:"Print the resulting array.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["Zero",`1
0`,"0","zero"],["No entry is zero or positive",`3
-3 -1 -3`,"-3 -1 -3"],["Positive and negative values occur together",`5
5 0 -2 5 1`,"5 0 -2 5 1"],["One positive entry",`1
1`,"1"],["One negative entry",`1
-1`,"-1"],["Two zero values",`2
0 0`,"0 0"],["Negative, zero and positive entries",`3
1 -1 0`,"1 -1 0"],["All entries are negative and even",`3
-4 -2 -6`,"-4 -2 -6"],["All entries are copies of the same odd number",`3
5 5 5`,"5 5 5"],["Increasing from zero",`4
0 1 2 3`,"0 1 2 3"],["Decreasing",`4
9 8 7 6`,"9 8 7 6"],["A value repeats after a gap",`5
2 -3 2 0 5`,"2 -3 2 0 5"],["Both value limits occur",`2
-1000000 1000000`,"-1000000 1000000"],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28`,"1 2 4 6 28"],["Every value is negative",`5
-7 -3 -12 -1 -3`,"-7 -3 -12 -1 -3","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,"5 -5 0 -2 2 -5","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000`,"1000000 1000000 1000000 1000000","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000`,"-1000000 -1000000 -1000000","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000`,"1000000 -1000000 1000000 -1000000 1000000","max"],["A single value",`1
-1000000`,"-1000000","one"],["One negative value among positive ones",`4
4 9 -2 6`,"4 9 -2 6","neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,"-4 -9 2 -6","neg"],["Only zeros",`4
0 0 0 0`,"0 0 0 0","zero"],["Zeros and negative values",`4
0 -3 0 -4`,"0 -3 0 -4","zero"],["Zeros and positive values",`4
0 3 0 5`,"0 3 0 5","zero"],["Everything on one line","5 5 0 -2 5 1","5 0 -2 5 1","layout"],["One value on each line",`5
5
0
-2
5
1`,"5 0 -2 5 1","layout"],["The same numbers, written in unusual ways",`+5
005 -0 -02 005 +01`,"5 0 -2 5 1","odd"],["Text where a number should be",`5
5 0 -2 5 abc`,0,"bad"],["Almost a number",`5
5 0 12x 5 1`,0,"bad"],["A number just below the limits",`5
-1000001 0 -2 5 1`,0,"out"],["A number just above the limits",`5
5 0 -2 5 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,684⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`5
5 0 -2 5`,0,"miss"],["A number with 31 digits",`5
5 0 -2 5 1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
5 0 -2 5 1`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,684⟧`,n:2e4},s:"fV0wMDAwMiwwMDAyLDAwMls6Im4iLDA6ImZlciIsXX1dMzcuMyw1MjMuMCw0MzMwLjBbOiJ5cCIsXTkwMDA4LDkwMDgsOTA4Wzoic3BldHMiLCIuc2VpcnRuZSBuIGVodCBmbyBoY2FlIHJvZiBwZXRzIGVubyBzZWthdCBnbml0bmlyUCAuc2kgdGkgZ25vbCByZXZld29oICxwZXRzIGVubyBzZWthdCB0c2lsIGVodCBnbmlzc2FQIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXCkpYShzZWlydG5lKih0bmlycG5cblxuXHNyZWJtdW4gbnJ1dGVyICAgIG5cZGVpcG9jIHNpIGduaWh0b24gO3JlbGxhYyBlaHQgZm8gdHNpbCBlaHQgb3Qgc3JlZmVyIHNyZWJtdW4gIyAgICAgICAgOilzcmVibXVuKHNlaXJ0bmUgZmVkblxuXG5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDo2KiowMSA+IClhKHhhbSBybyA2KiowMS0gPCApYShuaW0gZmluXCkiXGdub3J3IHNpIHRudW9jIGVodCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KW4gPT0gKWEobmVsIGRuYSA1KiowMSA9PCBuID08IDEoIHRvbiBmaW5cKSldMSArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwiZmxlc3RpIHRzaWwgZWh0IHNzYVAiOiJ0IntbOiJ0c2lsIns="},P06:{x:"Apply one command at position k. INS inserts before k, DEL removes it, ADD adds x and SUB subtracts x.",in:"One integer array A. Next line gives the command, k and integer x except for DEL.",out:"Print the resulting array. Use `EMPTY` if necessary.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶. 1 ≤ k ≤ n, also k = n + 1 for INS. −10⁶ ≤ x ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
command, k = data[n + 1], int(data[n + 2])
x = int(data[n + 3]) if command != "DEL" else 0
if command not in ("INS", "DEL", "ADD", "SUB"):
    raise ValueError("there is no such command")
if not (1 <= n <= 10**5 and 1 <= k <= n + (command == "INS") and -10**6 <= x <= 10**6):
    raise ValueError("n, k or x is out of range")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["Delete only item",`1
1
DEL 1`,"EMPTY"],["Append",`2
2 3
INS 3 4`,"2 3 4"],["Negative operand",`2
2 0
SUB 2 -5`,"2 5"],["INS 1 5",`3
1 2 3
INS 1 5`,"5 1 2 3"],["INS 4 -1",`3
1 2 3
INS 4 -1`,"1 2 3 -1"],["DEL 1",`3
1 2 3
DEL 1`,"2 3"],["DEL 3",`3
1 2 3
DEL 3`,"1 2"],["ADD 2 0",`3
1 2 3
ADD 2 0`,"1 2 3"],["ADD 1 -10",`3
1 2 3
ADD 1 -10`,"-9 2 3"],["SUB 3 1",`3
1 2 3
SUB 3 1`,"1 2 2"],["SUB 2 -1",`3
1 2 3
SUB 2 -1`,"1 3 3"],["Every value is negative",`3
-5 -7 -9
DEL 2`,"-5 -9","neg"],["x is negative",`3
-5 0 9
INS 2 -7`,"-5 -7 0 9","neg"],["Every value is 0",`3
0 0 0
ADD 2 -5`,"0 -5 0","zero"],["The result is 0",`3
4 -7 2
SUB 2 -7`,"4 0 2","zero"],["Delete a zero",`3
4 0 -6
DEL 2`,"4 -6","zero"],["x is 0",`3
-4 5 6
INS 2 0`,"-4 0 5 6","zero"],["Add to the largest value",`2
1000000 -1000000
ADD 1 1000000`,"2000000 -1000000","max"],["Subtract from the smallest value",`2
1000000 -1000000
SUB 2 1000000`,"1000000 -2000000","min"],["Insert in front of a single value",`1
0
INS 1 -1`,"-1 0","one"],["Insert after a single value",`1
0
INS 2 -1`,"0 -1","one"],["Everything on one line","3 1 2 3 INS 1 5","5 1 2 3","layout"],["One value on each line",`3
1
2
3
INS
1
5`,"5 1 2 3","layout"],["The same numbers, written in unusual ways",`+3
+5 007 -09
ADD 02 +4`,"5 11 -9","odd"],["Text where a number should be",`3
1 2 3
INS 1 x`,0,"bad"],["Almost a number",`3
1 2 3.5
INS 1 5`,0,"bad"],["There is no such command",`3
5 7 9
MUL 1 2`,0,"out"],["A command in small letters",`3
5 7 9
del 1`,0,"out"],["k is just below its limits",`3
5 7 9
DEL 0`,0,"out"],["k is negative",`3
5 7 9
DEL -1`,0,"out"],["k is just above its limits",`3
5 7 9
DEL 4`,0,"out"],["k is just above its limits, for INS",`3
5 7 9
INS 5 1`,0,"out"],["x is just above its limits",`3
5 7 9
ADD 1 1000001`,0,"out"],["A number just below the limits",`3
-1000001 7 9
DEL 1`,0,"out"],["No numbers: the count is 0",`0
INS 1 5`,0,"out"],["A negative count",`-1
INS 1 5`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3
5 7
DEL 1`,0,"miss"],["x is missing",`3
5 7 9
ADD 1`,0,"miss"],["The command is missing",`3
5 7 9`,0,"miss"],["A number with 31 digits",`3
5 7 9
ADD 1 1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
5 7 9
DEL 1`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,611⟧
INS 1 5`,n:2e4},s:"fV0wMDAwMiwwMDAyLDAwMls6Im4iLDA6ImZlciIsXX1dMjcuNCw2MzMuMCwxNDMwLjBbOiJ5cCIsXTUxMDA4LDUxMDgsNTE4Wzoic3BldHMiLCIuc3BldHMgbiBzZWthdCBnbml0bmlyUCAubWVodCBmbyBuIHRzb20gdGEgLGVjYWxwIGVubyB5YiBrIG5vaXRpc29wIGRuaWhlYiB5cnRuZSB5cmV2ZSBldm9tIExFRCBkbmEgU05JIC5wZXRzIGVubyBla2F0IEJVUyBkbmEgRERBIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXCkpXSJcWVRQTUUiXFsgcm8gYSgqKHRuaXJwblwpYSh0aWRlblxuXG5ceCA9LSBdMSAtIGtbc3JlYm11biAgICAgICAgblw6ZXNsZSAgICBuXHggPSsgXTEgLSBrW3NyZWJtdW4gICAgICAgIG5cOiJcRERBIlwgPT0gZG5hbW1vYyBmaWxlICAgIG5cXTEgLSBrW3NyZWJtdW4gbGVkICAgICAgICBuXDoiXExFRCJcID09IGRuYW1tb2MgZmlsZSAgICBuXCl4ICwxIC0gayh0cmVzbmkuc3JlYm11biAgICAgICAgblw6IlxTTkkiXCA9PSBkbmFtbW9jIGZpICAgIG5cMSAtIGsgeGVkbmkgc2kgayBub2l0aXNvcCA7cmVsbGFjIGVodCBmbyB0c2lsIGVodCBzZWduYWhjICMgICAgICAgICAgIDopc3JlYm11bih0aWRlIGZlZG5cblxuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6NioqMDEgPiApYSh4YW0gcm8gNioqMDEtIDwgKWEobmltIGZpblwpIlxlZ25hciBmbyB0dW8gc2kgeCBybyBrICxuIlwocm9yckVldWxhViBlc2lhciAgICBuXDopNioqMDEgPTwgeCA9PCA2KiowMS0gZG5hICkiXFNOSSJcID09IGRuYW1tb2MoICsgbiA9PCBrID08IDEgZG5hIDUqKjAxID08IG4gPTwgMSggdG9uIGZpblwpIlxkbmFtbW9jIGhjdXMgb24gc2kgZXJlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOikiXEJVUyJcICwiXEREQSJcICwiXExFRCJcICwiXFNOSSJcKCBuaSB0b24gZG5hbW1vYyBmaW5cMCBlc2xlICJcTEVEIlwgPSEgZG5hbW1vYyBmaSApXTMgKyBuW2F0YWQodG5pID0geG5cKV0yICsgblthdGFkKHRuaSAsXTEgKyBuW2F0YWQgPSBrICxkbmFtbW9jblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJlY2FscCBuaSB0c2lsIGVodCBlZ25haEMiOiJ0IntbOiJ0c2lsIns="},P07:{x:"Generate all distinct permutations of the input array.",in:"One integer array A.",out:"Print one permutation per line in lexicographic order.",lim:"1 ≤ n ≤ 8, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 8 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["One item · 1 distinct permutation",`1
3`,"3"],["All equal · 1 distinct permutation",`2
2 2`,"2 2"],["Some repeats · 3 distinct permutations",`3
2 1 2`,`1 2 2
2 1 2
2 2 1`],["One positive · 1 distinct permutation",`1
1`,"1"],["One negative · 1 distinct permutation",`1
-1`,"-1"],["Two zeros · 1 distinct permutation",`2
0 0`,"0 0"],["Three signs · 6 distinct permutations",`3
1 -1 0`,`-1 0 1
-1 1 0
0 -1 1
0 1 -1
1 -1 0
1 0 -1`],["Negative evens · 6 distinct permutations",`3
-4 -2 -6`,`-6 -4 -2
-6 -2 -4
-4 -6 -2
-4 -2 -6
-2 -6 -4
-2 -4 -6`],["Equal odd entries · 1 distinct permutation",`3
5 5 5`,"5 5 5"],["Increasing from zero · 24 distinct permutations",`4
0 1 2 3`,`0 1 2 3
0 1 3 2
0 2 1 3
0 2 3 1
0 3 1 2
0 3 2 1
1 0 2 3
1 0 3 2
1 2 0 3
1 2 3 0
1 3 0 2
1 3 2 0
2 0 1 3
2 0 3 1
2 1 0 3
2 1 3 0
2 3 0 1
2 3 1 0
3 0 1 2
3 0 2 1
3 1 0 2
3 1 2 0
3 2 0 1
3 2 1 0`],["Decreasing · 24 distinct permutations",`4
9 8 7 6`,`6 7 8 9
6 7 9 8
6 8 7 9
6 8 9 7
6 9 7 8
6 9 8 7
7 6 8 9
7 6 9 8
7 8 6 9
7 8 9 6
7 9 6 8
7 9 8 6
8 6 7 9
8 6 9 7
8 7 6 9
8 7 9 6
8 9 6 7
8 9 7 6
9 6 7 8
9 6 8 7
9 7 6 8
9 7 8 6
9 8 6 7
9 8 7 6`],["Repeated nonadjacent value · 60 distinct permutations",`5
2 -3 2 0 5`,`-3 0 2 2 5
-3 0 2 5 2
-3 0 5 2 2
-3 2 0 2 5
-3 2 0 5 2
-3 2 2 0 5
-3 2 2 5 0
-3 2 5 0 2
-3 2 5 2 0
-3 5 0 2 2
-3 5 2 0 2
-3 5 2 2 0
0 -3 2 2 5
0 -3 2 5 2
0 -3 5 2 2
0 2 -3 2 5
0 2 -3 5 2
0 2 2 -3 5
0 2 2 5 -3
0 2 5 -3 2
0 2 5 2 -3
0 5 -3 2 2
0 5 2 -3 2
0 5 2 2 -3
2 -3 0 2 5
2 -3 0 5 2
2 -3 2 0 5
2 -3 2 5 0
2 -3 5 0 2
2 -3 5 2 0
2 0 -3 2 5
2 0 -3 5 2
2 0 2 -3 5
2 0 2 5 -3
2 0 5 -3 2
2 0 5 2 -3
2 2 -3 0 5
2 2 -3 5 0
2 2 0 -3 5
2 2 0 5 -3
2 2 5 -3 0
2 2 5 0 -3
2 5 -3 0 2
2 5 -3 2 0
2 5 0 -3 2
2 5 0 2 -3
2 5 2 -3 0
2 5 2 0 -3
5 -3 0 2 2
5 -3 2 0 2
5 -3 2 2 0
5 0 -3 2 2
5 0 2 -3 2
5 0 2 2 -3
5 2 -3 0 2
5 2 -3 2 0
5 2 0 -3 2
5 2 0 2 -3
5 2 2 -3 0
5 2 2 0 -3`],["Value limits · 2 distinct permutations",`2
-1000000 1000000`,`-1000000 1000000
1000000 -1000000`],["Five distinct values · 120 permutations",`5
1 2 4 6 28`,`1 2 4 6 28
1 2 4 28 6
1 2 6 4 28
1 2 6 28 4
1 2 28 4 6
1 2 28 6 4
1 4 2 6 28
1 4 2 28 6
1 4 6 2 28
1 4 6 28 2
1 4 28 2 6
1 4 28 6 2
1 6 2 4 28
1 6 2 28 4
1 6 4 2 28
1 6 4 28 2
1 6 28 2 4
1 6 28 4 2
1 28 2 4 6
1 28 2 6 4
1 28 4 2 6
1 28 4 6 2
1 28 6 2 4
1 28 6 4 2
2 1 4 6 28
2 1 4 28 6
2 1 6 4 28
2 1 6 28 4
2 1 28 4 6
2 1 28 6 4
2 4 1 6 28
2 4 1 28 6
2 4 6 1 28
2 4 6 28 1
2 4 28 1 6
2 4 28 6 1
2 6 1 4 28
2 6 1 28 4
2 6 4 1 28
2 6 4 28 1
2 6 28 1 4
2 6 28 4 1
2 28 1 4 6
2 28 1 6 4
2 28 4 1 6
2 28 4 6 1
2 28 6 1 4
2 28 6 4 1
4 1 2 6 28
4 1 2 28 6
4 1 6 2 28
4 1 6 28 2
4 1 28 2 6
4 1 28 6 2
4 2 1 6 28
4 2 1 28 6
4 2 6 1 28
4 2 6 28 1
4 2 28 1 6
4 2 28 6 1
4 6 1 2 28
4 6 1 28 2
4 6 2 1 28
4 6 2 28 1
4 6 28 1 2
4 6 28 2 1
4 28 1 2 6
4 28 1 6 2
4 28 2 1 6
4 28 2 6 1
4 28 6 1 2
4 28 6 2 1
6 1 2 4 28
6 1 2 28 4
6 1 4 2 28
6 1 4 28 2
6 1 28 2 4
6 1 28 4 2
6 2 1 4 28
6 2 1 28 4
6 2 4 1 28
6 2 4 28 1
6 2 28 1 4
6 2 28 4 1
6 4 1 2 28
6 4 1 28 2
6 4 2 1 28
6 4 2 28 1
6 4 28 1 2
6 4 28 2 1
6 28 1 2 4
6 28 1 4 2
6 28 2 1 4
6 28 2 4 1
6 28 4 1 2
6 28 4 2 1
28 1 2 4 6
28 1 2 6 4
28 1 4 2 6
28 1 4 6 2
28 1 6 2 4
28 1 6 4 2
28 2 1 4 6
28 2 1 6 4
28 2 4 1 6
28 2 4 6 1
28 2 6 1 4
28 2 6 4 1
28 4 1 2 6
28 4 1 6 2
28 4 2 1 6
28 4 2 6 1
28 4 6 1 2
28 4 6 2 1
28 6 1 2 4
28 6 1 4 2
28 6 2 1 4
28 6 2 4 1
28 6 4 1 2
28 6 4 2 1`],["Every value is negative",`5
-7 -3 -12 -1 -3`,`-12 -7 -3 -3 -1
-12 -7 -3 -1 -3
-12 -7 -1 -3 -3
-12 -3 -7 -3 -1
-12 -3 -7 -1 -3
-12 -3 -3 -7 -1
-12 -3 -3 -1 -7
-12 -3 -1 -7 -3
-12 -3 -1 -3 -7
-12 -1 -7 -3 -3
-12 -1 -3 -7 -3
-12 -1 -3 -3 -7
-7 -12 -3 -3 -1
-7 -12 -3 -1 -3
-7 -12 -1 -3 -3
-7 -3 -12 -3 -1
-7 -3 -12 -1 -3
-7 -3 -3 -12 -1
-7 -3 -3 -1 -12
-7 -3 -1 -12 -3
-7 -3 -1 -3 -12
-7 -1 -12 -3 -3
-7 -1 -3 -12 -3
-7 -1 -3 -3 -12
-3 -12 -7 -3 -1
-3 -12 -7 -1 -3
-3 -12 -3 -7 -1
-3 -12 -3 -1 -7
-3 -12 -1 -7 -3
-3 -12 -1 -3 -7
-3 -7 -12 -3 -1
-3 -7 -12 -1 -3
-3 -7 -3 -12 -1
-3 -7 -3 -1 -12
-3 -7 -1 -12 -3
-3 -7 -1 -3 -12
-3 -3 -12 -7 -1
-3 -3 -12 -1 -7
-3 -3 -7 -12 -1
-3 -3 -7 -1 -12
-3 -3 -1 -12 -7
-3 -3 -1 -7 -12
-3 -1 -12 -7 -3
-3 -1 -12 -3 -7
-3 -1 -7 -12 -3
-3 -1 -7 -3 -12
-3 -1 -3 -12 -7
-3 -1 -3 -7 -12
-1 -12 -7 -3 -3
-1 -12 -3 -7 -3
-1 -12 -3 -3 -7
-1 -7 -12 -3 -3
-1 -7 -3 -12 -3
-1 -7 -3 -3 -12
-1 -3 -12 -7 -3
-1 -3 -12 -3 -7
-1 -3 -7 -12 -3
-1 -3 -7 -3 -12
-1 -3 -3 -12 -7
-1 -3 -3 -7 -12`,"neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,null,"neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000`,"1000000 1000000 1000000 1000000","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000`,"-1000000 -1000000 -1000000","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000`,`-1000000 -1000000 1000000 1000000 1000000
-1000000 1000000 -1000000 1000000 1000000
-1000000 1000000 1000000 -1000000 1000000
-1000000 1000000 1000000 1000000 -1000000
1000000 -1000000 -1000000 1000000 1000000
1000000 -1000000 1000000 -1000000 1000000
1000000 -1000000 1000000 1000000 -1000000
1000000 1000000 -1000000 -1000000 1000000
1000000 1000000 -1000000 1000000 -1000000
1000000 1000000 1000000 -1000000 -1000000`,"max"],["A single value",`1
-1000000`,"-1000000","one"],["Eight values with many repeats",`8
2 1 2 1 2 1 2 1`,`1 1 1 1 2 2 2 2
1 1 1 2 1 2 2 2
1 1 1 2 2 1 2 2
1 1 1 2 2 2 1 2
1 1 1 2 2 2 2 1
1 1 2 1 1 2 2 2
1 1 2 1 2 1 2 2
1 1 2 1 2 2 1 2
1 1 2 1 2 2 2 1
1 1 2 2 1 1 2 2
1 1 2 2 1 2 1 2
1 1 2 2 1 2 2 1
1 1 2 2 2 1 1 2
1 1 2 2 2 1 2 1
1 1 2 2 2 2 1 1
1 2 1 1 1 2 2 2
1 2 1 1 2 1 2 2
1 2 1 1 2 2 1 2
1 2 1 1 2 2 2 1
1 2 1 2 1 1 2 2
1 2 1 2 1 2 1 2
1 2 1 2 1 2 2 1
1 2 1 2 2 1 1 2
1 2 1 2 2 1 2 1
1 2 1 2 2 2 1 1
1 2 2 1 1 1 2 2
1 2 2 1 1 2 1 2
1 2 2 1 1 2 2 1
1 2 2 1 2 1 1 2
1 2 2 1 2 1 2 1
1 2 2 1 2 2 1 1
1 2 2 2 1 1 1 2
1 2 2 2 1 1 2 1
1 2 2 2 1 2 1 1
1 2 2 2 2 1 1 1
2 1 1 1 1 2 2 2
2 1 1 1 2 1 2 2
2 1 1 1 2 2 1 2
2 1 1 1 2 2 2 1
2 1 1 2 1 1 2 2
2 1 1 2 1 2 1 2
2 1 1 2 1 2 2 1
2 1 1 2 2 1 1 2
2 1 1 2 2 1 2 1
2 1 1 2 2 2 1 1
2 1 2 1 1 1 2 2
2 1 2 1 1 2 1 2
2 1 2 1 1 2 2 1
2 1 2 1 2 1 1 2
2 1 2 1 2 1 2 1
2 1 2 1 2 2 1 1
2 1 2 2 1 1 1 2
2 1 2 2 1 1 2 1
2 1 2 2 1 2 1 1
2 1 2 2 2 1 1 1
2 2 1 1 1 1 2 2
2 2 1 1 1 2 1 2
2 2 1 1 1 2 2 1
2 2 1 1 2 1 1 2
2 2 1 1 2 1 2 1
2 2 1 1 2 2 1 1
2 2 1 2 1 1 1 2
2 2 1 2 1 1 2 1
2 2 1 2 1 2 1 1
2 2 1 2 2 1 1 1
2 2 2 1 1 1 1 2
2 2 2 1 1 1 2 1
2 2 2 1 1 2 1 1
2 2 2 1 2 1 1 1
2 2 2 2 1 1 1 1`,"max"],["Eight equal values",`8
1000000 1000000 1000000 1000000 1000000 1000000 1000000 1000000`,"1000000 1000000 1000000 1000000 1000000 1000000 1000000 1000000","max"],["One negative value among positive ones",`4
4 9 -2 6`,`-2 4 6 9
-2 4 9 6
-2 6 4 9
-2 6 9 4
-2 9 4 6
-2 9 6 4
4 -2 6 9
4 -2 9 6
4 6 -2 9
4 6 9 -2
4 9 -2 6
4 9 6 -2
6 -2 4 9
6 -2 9 4
6 4 -2 9
6 4 9 -2
6 9 -2 4
6 9 4 -2
9 -2 4 6
9 -2 6 4
9 4 -2 6
9 4 6 -2
9 6 -2 4
9 6 4 -2`,"neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,`-9 -6 -4 2
-9 -6 2 -4
-9 -4 -6 2
-9 -4 2 -6
-9 2 -6 -4
-9 2 -4 -6
-6 -9 -4 2
-6 -9 2 -4
-6 -4 -9 2
-6 -4 2 -9
-6 2 -9 -4
-6 2 -4 -9
-4 -9 -6 2
-4 -9 2 -6
-4 -6 -9 2
-4 -6 2 -9
-4 2 -9 -6
-4 2 -6 -9
2 -9 -6 -4
2 -9 -4 -6
2 -6 -9 -4
2 -6 -4 -9
2 -4 -9 -6
2 -4 -6 -9`,"neg"],["Only zeros",`4
0 0 0 0`,"0 0 0 0","zero"],["Zeros and negative values",`4
0 -3 0 -4`,`-4 -3 0 0
-4 0 -3 0
-4 0 0 -3
-3 -4 0 0
-3 0 -4 0
-3 0 0 -4
0 -4 -3 0
0 -4 0 -3
0 -3 -4 0
0 -3 0 -4
0 0 -4 -3
0 0 -3 -4`,"zero"],["Zeros and positive values",`4
0 3 0 5`,`0 0 3 5
0 0 5 3
0 3 0 5
0 3 5 0
0 5 0 3
0 5 3 0
3 0 0 5
3 0 5 0
3 5 0 0
5 0 0 3
5 0 3 0
5 3 0 0`,"zero"],["A single zero",`1
0`,"0","zero"],["Everything on one line","3 2 1 2",`1 2 2
2 1 2
2 2 1`,"layout"],["One value on each line",`3
2
1
2`,`1 2 2
2 1 2
2 2 1`,"layout"],["The same numbers, written in unusual ways",`+3
002 +01 +2`,`1 2 2
2 1 2
2 2 1`,"odd"],["Text where a number should be",`3
2 1 two`,0,"bad"],["Almost a number",`3
2 1O 2`,0,"bad"],["A number just below the limits",`3
-1000001 1 2`,0,"out"],["A number just above the limits",`3
2 1 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`9
⟦i,9,0,9,686⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3
2 1`,0,"miss"],["A number with 31 digits",`3
2 1 1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
2 1 2`,0,"over"]],s:"fTUxOiJ0c2V0IiwxOiJmZXIiLF19XTc3NC4wWzoieXAiLF05MjU1Wzoic3BldHMiLCIuZXJhYyBsYWljZXBzIG9uIGRlZW4gc2V1bGF2IGxhdXFFIC5nbml0bmlycCBlcm9mZWIgZWdhcmV2YSBubyAzIG5haHQgcmV3ZWYgdHViICxzbm9pdGFyZXBvIG4gb3QgcHUgc2VrYXQgc3BldHMgIW4gdHNvbSB0YSBlaHQgZm8gaGNhRSI6InlodyIsIiluKE8iOiJlY2FwcyIsIikhbiC3wiBuKE8iOiJlbWl0IiwiblxwdSBzZW9nIHRpIHRhaHQgb3MgLGRudW9yYSB0c2VyIGVodCBucnV0IGRuYSAjICAgICBdMS06aTpbYSA9IF06MSArIGlbYSAgICBuXF1pW2EgLF1qW2EgPSBdalthICxdaVthICAgIG5cMSA9LSBqICAgICAgICBuXDpdaVthID08IF1qW2EgZWxpaHcgICAgblxyZWdyYWwgc2kgdGFodCB5cnRuZSB0c2FsIGVodCBodGl3IHRpIGVnbmFoY3hlICMgICAgICAgICAgICAgICAgMSAtIG4gPSBqICAgIG5cbm9pdGF0dW1yZXAgdHNhbCBlaHQgc2F3IHNpaHQgOm53b2Qgb2cgeWxubyBzZWlydG5lIGVodCAjICAgICAgICAgICAgICAgIGthZXJiICAgICAgICBuXDowIDwgaSBmaSAgICBuXDEgPS0gaSAgICAgICAgblw6XTEgKyBpW2EgPT4gXWlbYSBkbmEgMCA9PiBpIGVsaWh3ICAgIG5cdGkgcmV0ZmEgZW5vIGVodCBuYWh0IHJlbGxhbXMgc2kgdGFodCB5cnRuZSB0c2FsIGVodCBkbmlmICMgICAgICAgICAgICAgICAgMiAtIG4gPSBpICAgIG5cKWEqKHRuaXJwICAgIG5cOmV1clQgZWxpaHduXCkodHJvcy5hblxuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6NioqMDEgPiApYSh4YW0gcm8gNioqMDEtIDwgKWEobmltIGZpblwpIlxnbm9ydyBzaSB0bnVvYyBlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiluID09IClhKG5lbCBkbmEgOCA9PCBuID08IDEoIHRvbiBmaW5cKSldMSArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwibm9pdGF0dW1yZXAgdHhlbiBlaHQgb3QgcGV0UyI6InQieyx9XTIxNS4wWzoieXAiLF05MjMwMls6InNwZXRzIiwiLnBlZWQgMSArIG4gdHNvbSB0YSB0aWF3IHNsbGFjIGVoVCAuc2VpcnRuZSBuIHRhIHNrb29sIGVjaW9oYyBoY2FlIGRuYSAsc2VjaW9oYyBuIGhndW9yaHQgZGVoY2FlciBzaSBlbm8gaGNhRSAuOCA9IG4gcm9mIDAyMywwNCAsc25vaXRhdHVtcmVwIHRuZXJlZmZpZCAhbiB0c29tIHRhIGVyYSBlcmVoVCI6InlodyIsIiluKE8iOiJlY2FwcyIsIikhbiC3wiCywm4oTyI6ImVtaXQiLCJuXCkoZXR1bXJlcG5cblxuXGVzbGFGID0gXWlbZGVzdSAgICAgICAgblxlbm8gdHhlbiBlaHQgeXJ0IGRuYSBrY2FiIHRpIGVrYXQgIyAgICAgICAgICkocG9wLm5lc29oYyAgICAgICAgblwpKGV0dW1yZXAgICAgICAgIG5cKV1pW2EoZG5lcHBhLm5lc29oYyAgICAgICAgblxldXJUID0gXWlbZGVzdSAgICAgICAgblxldW5pdG5vYyAgICAgICAgICAgIG5cOl0xIC0gaVtkZXN1IHRvbiBkbmEgXTEgLSBpW2EgPT0gXWlbYSBkbmEgMCA+IGkgcm8gXWlbZGVzdSBmaSAgICAgICAgblwuc3RhZXBlciBzZGlvdmEgdGFoVCAuZWVyZiBzaSB0YWh0IGVubyB0c3JpZiBlaHQgZWthdCBzeWF3bGEgLHNldWxhdiBsYXVxZSBsYXJldmVzIGZPICMgICAgICAgIG5cOiluKGVnbmFyIG5pIGkgcm9mICAgIG5cbnJ1dGVyICAgICAgICBuXCluZXNvaGMqKHRuaXJwICAgICAgICBuXDpuID09ICluZXNvaGMobmVsIGZpICAgIG5cOikoZXR1bXJlcCBmZWRuXG5cblxdWyA9IG5lc29oY25cbiAqIF1lc2xhRlsgPSBkZXN1blxyZWRybyBjaWhwYXJnb2NpeGVsIHNldmlnIHRzcmlmIHRzZWxsYW1zICMgICAgICAgICAgICAgICAgICAgICApKHRyb3MuYW5cblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjYqKjAxID4gKWEoeGFtIHJvIDYqKjAxLSA8IClhKG5pbSBmaW5cKSJcZ25vcncgc2kgdG51b2MgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiA9PSApYShuZWwgZG5hIDggPTwgbiA9PCAxKCB0b24gZmluXCkpXTEgKyBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInJlaHRvIGVodCByZXRmYSBldWxhdiBlbm8gZXNvb2hDIjoidCJ7WzoidHNpbCJ7"},P08:{x:"Update a shared array by swapping the first minimum with the first maximum. Report the original reference.",in:"One integer array A.",out:"Print the resulting array.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
if not (1 <= n <= 10**5 and len(a) == n):
    raise ValueError("the count is wrong")
if min(a) < -10**6 or max(a) > 10**6:
    raise ValueError("a number is out of range")
`,t:[["Zero",`1
0`,"0","zero"],["No entry is zero or positive",`3
-3 -1 -3`,"-1 -3 -3"],["Positive and negative values occur together",`5
5 0 -2 5 1`,"-2 0 5 5 1"],["One positive entry",`1
1`,"1"],["One negative entry",`1
-1`,"-1"],["Two zero values",`2
0 0`,"0 0"],["Negative, zero and positive entries",`3
1 -1 0`,"-1 1 0"],["All entries are negative and even",`3
-4 -2 -6`,"-4 -6 -2"],["All entries are copies of the same odd number",`3
5 5 5`,"5 5 5"],["Increasing from zero",`4
0 1 2 3`,"3 1 2 0"],["Decreasing",`4
9 8 7 6`,"6 8 7 9"],["A value repeats after a gap",`5
2 -3 2 0 5`,"2 5 2 0 -3"],["Both value limits occur",`2
-1000000 1000000`,"1000000 -1000000"],["Includes 1, 2, 4, 6 and 28",`5
1 2 4 6 28`,"28 2 4 6 1"],["Every value is negative",`5
-7 -3 -12 -1 -3`,"-7 -3 -1 -12 -3","neg"],["Negative and positive values of the same size",`6
5 -5 0 -2 2 -5`,"-5 5 0 -2 2 -5","neg"],["Every value is the largest allowed",`4
1000000 1000000 1000000 1000000`,"1000000 1000000 1000000 1000000","max"],["Every value is the smallest allowed",`3
-1000000 -1000000 -1000000`,"-1000000 -1000000 -1000000","min"],["Largest and smallest values in turn",`5
1000000 -1000000 1000000 -1000000 1000000`,"-1000000 1000000 1000000 -1000000 1000000","max"],["A single value",`1
-1000000`,"-1000000","one"],["One negative value among positive ones",`4
4 9 -2 6`,"4 -2 9 6","neg"],["One positive value among negative ones",`4
-4 -9 2 -6`,"-4 2 -9 -6","neg"],["Only zeros",`4
0 0 0 0`,"0 0 0 0","zero"],["Zeros and negative values",`4
0 -3 0 -4`,"-4 -3 0 0","zero"],["Zeros and positive values",`4
0 3 0 5`,"5 3 0 0","zero"],["Everything on one line","5 5 0 -2 5 1","-2 0 5 5 1","layout"],["One value on each line",`5
5
0
-2
5
1`,"-2 0 5 5 1","layout"],["The same numbers, written in unusual ways",`+5
005 -0 -02 005 +01`,"-2 0 5 5 1","odd"],["Text where a number should be",`5
5 0 -2 5 hello`,0,"bad"],["Almost a number",`5
5 0 --4 5 1`,0,"bad"],["A number just below the limits",`5
-1000001 0 -2 5 1`,0,"out"],["A number just above the limits",`5
5 0 -2 5 1000001`,0,"out"],["No numbers: the count is 0","0",0,"out"],["A negative count","-1",0,"out"],["One number more than the limits allow",`100001
⟦i,100001,0,9,687⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`5
5 0 -2 5`,0,"miss"],["A number with 31 digits",`5
5 0 -2 5 -1000000000000000000000000000000`,0,"over"],["A count with 31 digits",`1000000000000000000000000000000
5 0 -2 5 1`,0,"over"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,687⟧`,n:2e4},s:"fV0wMDAwMiwwMDAyLDAwMls6Im4iLDA6ImZlciIsXX1dMTkuNCw0MDQuMCwyNzMwLjBbOiJ5cCIsXTMzMjE0MSw3ODcyMSwwMTQxWzoic3BldHMiLCIuc25vaXRpc29wIHJpZWh0IHJvZiBvd3QgZG5hIHNldWxhdiBlaHQgcm9mIG93dCA6c2VpcnRuZSBuIGVodCByZXZvIHNlc3NhcCBydW9GIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXG9vdCAsZGVnbmFoYyBzYWggYSAjICAgICAgICAgICAgICAgICAgICApYSoodG5pcnBuXClhKHNlbWVydHhlX3Bhd3NuXG5cblxdaVtzcmVibXVuICxdaltzcmVibXVuID0gXWpbc3JlYm11biAsXWlbc3JlYm11biAgICBuXCkpc3JlYm11bih4YW0oeGVkbmkuc3JlYm11biA9IGogICAgblxlbm8gdHNyaWYgZWh0IHNkbmlmICkoeGVkbmkgIyAgICApKXNyZWJtdW4obmltKHhlZG5pLnNyZWJtdW4gPSBpICAgIG5ccmVsbGFjIGVodCBmbyB0c2lsIGVodCBvdCBzcmVmZXIgc3JlYm11biAjICA6KXNyZWJtdW4oc2VtZXJ0eGVfcGF3cyBmZWRuXG5cblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjYqKjAxID4gKWEoeGFtIHJvIDYqKjAxLSA8IClhKG5pbSBmaW5cKSJcZ25vcncgc2kgdG51b2MgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiA9PSApYShuZWwgZG5hIDUqKjAxID08IG4gPTwgMSggdG9uIGZpblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJ0c2lsIGVtYXMgZWh0IG5vIGtyb1ciOiJ0IntbOiJ0c2lsIns="},P09:{x:"A holder points to a cell containing x. A function replaces it with a new cell containing y. What do the old cell and the holder now contain?",in:"Integers x, y.",out:"Print the old cell’s value and the new cell’s value.",lim:"−10⁶ ≤ x, y ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
x, y = map(int, data[:2])
if not (-10**6 <= x <= 10**6 and -10**6 <= y <= 10**6):
    raise ValueError("x or y is out of range")
`,t:[["Old zero","0 2","0 2"],["Equal values","2 2","2 2"],["New zero","-2 0","-2 0"],["Two zero values","0 0","0 0"],["First zero","0 1","0 1"],["Second zero","1 0","1 0"],["Equal positives","1 1","1 1"],["Opposite signs","1 -1","1 -1"],["Change sign","-1 1","-1 1"],["Equal negatives","-5 -5","-5 -5"],["Unequal positives","10 20","10 20"],["Lower then upper","-1000000 1000000","-1000000 1000000","neg"],["Upper then lower","1000000 -1000000","1000000 -1000000","max"],["Negative values","-7 -3","-7 -3","neg"],["Largest allowed values","1000000 1000000","1000000 1000000","max"],["Smallest allowed values","-1000000 -1000000","-1000000 -1000000","min"],["x = 0, y < 0","0 -4","0 -4","zero"],["One value on each line",`0
2`,"0 2","layout"],["Extra spaces and blank lines",`
0   2
`,"0 2","layout"],["The same numbers, written in unusual ways","-0 002","0 2","odd"],["Text where a number should be","0 ?",0,"bad"],["Almost a number","0 5a",0,"bad"],["x is just below its limits","-1000001 2",0,"out"],["y is just above its limits","0 1000001",0,"out"],["No input at all","",0,"miss"],["The last number is missing","0",0,"miss"],["A number with 31 digits","0 1000000000000000000000000000000",0,"over"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dNzgwMC4wWzoieXAiLF03MVs6InNwZXRzIiwiLmVyYSBzcmVibXVuIGVodCByZXZldGFodyAsc25vaXRhcmVwbyBmbyByZWJtdW4gZGV4aWYgQSI6InlodyIsIikxKE8iOiJlY2FwcyIsIikxKE8iOiJlbWl0IiwiblwpZXVsYXYubGxlYy5yZWRsb2ggLGV1bGF2LmRsbyh0bmlycG5cKXkgLHJlZGxvaChlY2FscGVyblwpZGxvKHJlZGxvSCA9IHJlZGxvaG5cKXgobGxlQyA9IGRsb25cblxuXClldWxhdihsbGVDID0gbGxlYy5yZWRsb2ggICAgblxzaSB0aSBzYSBzeWF0cyBlbm8gZGxvIGVodCA6eG9iIHdlbiBhICMgIDopZXVsYXYgLHJlZGxvaChlY2FscGVyIGZlZG5cblxuXGxsZWMgPSBsbGVjLmZsZXMgICAgICAgIG5cOilsbGVjICxmbGVzKF9fdGluaV9fIGZlZCAgICBuXHhvYiBhIG90IHNyZWZlciAjICAgICAgICAgICAgICAgIDpyZWRsb0ggc3NhbGNuXG5cblxldWxhdiA9IGV1bGF2LmZsZXMgICAgICAgIG5cOilldWxhdiAsZmxlcyhfX3RpbmlfXyBmZWQgICAgblxldWxhdiBlbm8gc2Rsb2ggdGFodCB4b2IgYSAjICAgICAgICAgICAgICAgICAgOmxsZUMgc3NhbGNuXG5cblwpIlxlZ25hciBmbyB0dW8gc2kgeSBybyB4Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopNioqMDEgPTwgeSA9PCA2KiowMS0gZG5hIDYqKjAxID08IHggPTwgNioqMDEtKCB0b24gZmluXCldMjpbYXRhZCAsdG5pKHBhbSA9IHkgLHhuXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJyZWRsb2ggZWh0IG90bmkgeG9iIHdlbiBhIHR1UCI6InQie1s6InRzaWwiew=="},P10:{x:"Read a tagged value. Return the value according to its declared type.",in:"A tag I for integer, R for decimal or T for text on line 1. The value is on line 2.",out:"Print a normalized number or the original text.",lim:"Each numeric input x satisfies −10⁶ ≤ x ≤ 10⁶. Text has 1 to 100 characters.",rd:`import sys

text = sys.stdin.read()
text = text.strip("\\n")
tag, value = text[0], text[2:]             # one character stands between them: a new line or a space
if tag not in ("I", "R", "T") or not 1 <= len(value) <= 100:
    raise ValueError("the tag or the value does not fit")
`,txt:1,own:1,t:[["Integer",`I
-3`,"-3"],["Decimal",`R
2.50`,"2.5"],["Text",`T
Red fox`,"Red fox"],["Zero",`I
0`,"0"],["Upper limit",`I
1000000`,"1000000"],["Lower bound",`I
-1000000`,"-1000000"],["Small negative",`R
-0.01`,"-0.01"],["Decimal",`R
1.25`,"1.25"],["Numeric text",`T
0`,"0"],["Punctuation",`T
!`,"!"],["Longest text",`T
AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA`,"AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA"],["Digits that are text",`T
007`,"007","other"],["A negative decimal",`R
-12.75`,"-12.75","neg"],["A negative number that is text",`T
-5`,"-5","neg"],["The decimal number 0",`R
0.00`,"0","zero"],["The largest text",`T
Ab Ab Ab Ab Ab Ab Ab Ab Ab Ab Ab Ab Ab Ab Ab Ab Ab Ab Ab Ab Ab Ab Ab Ab Ab Ab Ab Ab Ab Ab Ab Ab Ab Z`,"Ab Ab Ab Ab Ab Ab Ab Ab Ab Ab Ab Ab Ab Ab Ab Ab Ab Ab Ab Ab Ab Ab Ab Ab Ab Ab Ab Ab Ab Ab Ab Ab Ab Z","max"],["Everything on one line","I -3","-3","layout"],["A text on the same line as its tag","T Red fox","Red fox","layout"],["Extra blank lines",`
I
-3

`,"-3","layout"],["The same numbers, written in unusual ways",`R
+1.50`,"1.5","odd"],["Text where a number should be",`I
abc`,0,"bad"],["Almost a number",`R
1.2.3`,0,"bad"],["A decimal where an integer should be",`I
2.5`,0,"bad"],["There is no such tag",`X
5`,0,"out"],["A tag in a small letter",`i
5`,0,"out"],["An integer just below the limits",`I
-1000001`,0,"out"],["An integer just above the limits",`I
1000001`,0,"out"],["A decimal just below the limits",`R
-1000000.01`,0,"out"],["One character more than the limits allow",`T
⟦r,14,Red fox⟧Bus`,0,"out"],["No input at all","",0,"miss"],["The value is missing","I",0,"miss"],["A number with 31 digits",`I
1000000000000000000000000000000`,0,"over"],["A number too large for a float",`R
1e400`,0,"over"],["nan, which stands for “not a number”",`R
nan`,0,"over"]],s:"fTE6InRzZXQiLDA6ImZlciIsXX1dNDEwMC4wWzoieXAiLF00MVs6InNwZXRzIiwiLmhjYWUgcm9mIHBldHMgZW5vIGVrYXQgdGkgZ25peXBvYyBkbmEgZ25pdHJldm5vQyAuc3JldGNhcmFoYyAwMDEgdHNvbSB0YSAsZXVsYXYgZWh0IGZvIGh0Z25lbCBlaHQgc2kgTCI6InlodyIsIilMKE8iOiJlY2FwcyIsIilMKE8iOiJlbWl0IiwiblwpZXVsYXYodG5pcnBuXDIgPi0gMC4yICMgICAgICAgKWV1bGF2KHRuaSA9IGV1bGF2ICAgIG5cOilldWxhdih0bmkgPT0gZXVsYXYgZG5hICl0YW9sZiAsZXVsYXYoZWNuYXRzbmlzaSBmaW5cKWV1bGF2ICxnYXQodHJldm5vYyA9IGV1bGF2blxuXG5ccmVibXVuIG5ydXRlciAgICBuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gZWh0Ilwocm9yckVldWxhViBlc2lhciAgICAgICAgblw6NioqMDEgPTwgcmVibXVuID08IDYqKjAxLSB0b24gZmkgICAgblwpZXVsYXYodGFvbGYgZXNsZSAiXEkiXCA9PSBnYXQgZmkgKWV1bGF2KHRuaSA9IHJlYm11biAgICBuXGV1bGF2IG5ydXRlciAgICAgICAgblw6IlxUIlwgPT0gZ2F0IGZpICAgIG5cdGx1c2VyIGZvIHNlcHl0IGVlcmh0ICxub2l0Y251ZiBlbm8gIyAgICAgOilldWxhdiAsZ2F0KHRyZXZub2MgZmVkblxuXG5cKSJcdGlmIHRvbiBzZW9kIGV1bGF2IGVodCBybyBnYXQgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDowMDEgPTwgKWV1bGF2KG5lbCA9PCAxIHRvbiBybyApIlxUIlwgLCJcUiJcICwiXEkiXCggbmkgdG9uIGdhdCBmaW5cZWNhcHMgYSBybyBlbmlsIHdlbiBhIDptZWh0IG5lZXd0ZWIgc2RuYXRzIHJldGNhcmFoYyBlbm8gIyAgICAgICAgICAgICBdOjJbdHhldCAsXTBbdHhldCA9IGV1bGF2ICxnYXRuXCkiXG5cXCJcKHBpcnRzLnR4ZXQgPSB0eGV0blwpKGRhZXIubmlkdHMuc3lzID0gdHhldG5cblxzeXMgdHJvcG1pIjoiYyIsImdhdCBlaHQgeWIgbm9pc3Jldm5vYyBlaHQgZXNvb2hDIjoidCJ7WzoidHNpbCJ7"},P11:{x:"Access each row through a reference and print the matrix without changes.",in:"One integer matrix A.",out:"Print the resulting matrix.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
if not (1 <= m <= 100 and 1 <= n <= 100 and len(nums) == m * n):
    raise ValueError("the size is wrong")
if min(nums) < -10**4 or max(nums) > 10**4:
    raise ValueError("a number is out of range")
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,t:[["A single cell belongs to one row and one column",`1 1
1`,"1"],["Only one row, with no cells above or below",`1 3
1 2 3`,"1 2 3"],["The row and column counts differ",`2 3
1 2 3
4 5 6`,`1 2 3
4 5 6`],["One negative entry",`1 1
-1`,"-1"],["All cells are zero",`2 2
0 0
0 0`,`0 0
0 0`],["Only one column, with no horizontal neighbors",`3 1
1
2
3`,`1
2
3`],["One descending row",`1 4
4 3 2 1`,"4 3 2 1"],["Symmetric mixed signs",`2 2
1 -2
-2 1`,`1 -2
-2 1`],["Several perfect numbers",`2 2
6 28
496 0`,`6 28
496 0`],["Two rows of primes",`2 3
2 3 5
7 11 13`,`2 3 5
7 11 13`],["All row, column and main diagonal sums match",`3 3
8 1 6
3 5 7
4 9 2`,`8 1 6
3 5 7
4 9 2`],["Both value limits occur in the matrix",`2 2
-10000 10000
10000 -10000`,`-10000 10000
10000 -10000`],["Every value is negative",`2 3
-4 -9 -2
-7 -1 -8`,`-4 -9 -2
-7 -1 -8`,"neg"],["Every value is the largest allowed",`2 3
10000 10000 10000
10000 10000 10000`,`10000 10000 10000
10000 10000 10000`,"max"],["Every value is the smallest allowed",`3 2
-10000 -10000
-10000 -10000
-10000 -10000`,`-10000 -10000
-10000 -10000
-10000 -10000`,"min"],["Largest and smallest values mixed",`2 3
10000 -10000 10000
-10000 10000 -10000`,`10000 -10000 10000
-10000 10000 -10000`,"max"],["A single cell",`1 1
-10000`,"-10000","one"],["A single row",`1 5
3 -1 4 -1 5`,"3 -1 4 -1 5","one"],["A single column",`4 1
2
-7
1
-8`,`2
-7
1
-8`,"one"],["Negative values, zeros and positive values",`2 3
-4 7 0
0 3 -2`,`-4 7 0
0 3 -2`,"neg"],["Only zeros",`2 3
0 0 0
0 0 0`,`0 0 0
0 0 0`,"zero"],["A row and a column of zeros",`2 3
5 0 -2
0 0 0`,`5 0 -2
0 0 0`,"zero"],["A single zero",`1 1
0`,"0","zero"],["Everything on one line","2 3 1 2 3 4 5 6",`1 2 3
4 5 6`,"layout"],["One value on each line",`2
3
1
2
3
4
5
6`,`1 2 3
4 5 6`,"layout"],["The same numbers, written in unusual ways",`+2 003
+01 +2 003
+04 +5 6`,`1 2 3
4 5 6`,"odd"],["Text where a number should be",`2 3
1 2 3
4 5 abc`,0,"bad"],["Almost a number",`2 3
1 2 12x
4 5 6`,0,"bad"],["A number just below the limits",`2 3
-10001 2 3
4 5 6`,0,"out"],["A number just above the limits",`2 3
1 2 3
4 5 10001`,0,"out"],["A matrix without rows","0 3",0,"out"],["A matrix without columns","3 0",0,"out"],["A negative number of rows","-2 3",0,"out"],["A negative number of columns","3 -2",0,"out"],["One row more than the limits allow",`101 1
⟦i,101,1,9,690,1⟧`,0,"out"],["One column more than the limits allow",`1 101
⟦i,101,1,9,690⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`2 3
1 2 3
4 5`,0,"miss"],["A number with 31 digits",`2 3
1 2 3
4 5 1000000000000000000000000000000`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000 3
1 2 3
4 5 6`,0,"over"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,690,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTc2LjEsMTE0LjAsMjAxLjBbOiJ5cCIsXTgwMzA0LDg1MTAxLDM4NTJbOiJzcGV0cyIsIi5zbGxlYyBuILfCIG0gZWh0IGZvIGhjYWUgcm9mIHBldHMgZW5vIHNla2F0IGduaXRuaXJQIC53b3IgaGNhZSByb2YgZW5vICxzZWNuZXJlZmVyIG0gc2Rsb2ggdHNpbCByZXR1byBlaFQiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpbiC3wiBtKE8iOiJlbWl0Iiwiblwpd29yKih0bmlycCAgICBuXGRlaXBvYyBzaSBnbmlodG9uIDtzdHNpbCByZW5uaSBlaHQgZm8gZW5vIG90IHNyZWZlciB3b3IgIyAgICAgICAgICAgICAgICA6YSBuaSB3b3Igcm9mblxuXF0pbShlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgPSBhblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjQqKjAxID4gKXNtdW4oeGFtIHJvIDQqKjAxLSA8IClzbXVuKG5pbSBmaW5cKSJcZ25vcncgc2kgZXppcyBlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiluICogbSA9PSApc211bihuZWwgZG5hIDAwMSA9PCBuID08IDEgZG5hIDAwMSA9PCBtID08IDEoIHRvbiBmaW5cKSldMiArIG4gKiBtOjJbYXRhZCAsdG5pKHBhbSh0c2lsID0gc211bm5cKV0xW2F0YWQodG5pICwpXTBbYXRhZCh0bmkgPSBuICxtblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwid29yIGhjYWUgb3QgZWNuZXJlZmVyIGVodCB3b2xsb0YiOiJ0IntbOiJ0c2lsIns="},P12:{x:"Insert or delete one row or column. INS places the new line before k. DEL removes line k.",in:"One integer matrix A. Next line gives INS or DEL, R or C, integer k, then the new values for INS only.",out:"Print the resulting matrix. Print `EMPTY` if no cells remain.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴. For an axis of length t, 1 ≤ k ≤ t or also k = t + 1 for INS. Supply exactly one integer per cell of a new line within the original bounds.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
command, axis, k = data[m * n + 2], data[m * n + 3], int(data[m * n + 4])
line = list(map(int, data[m * n + 5:]))    # the new row or column, for INS only
if command not in ("INS", "DEL") or axis not in ("R", "C"):
    raise ValueError("there is no such command")
lines, cells = (m, n) if axis == "R" else (n, m)     # how many rows or columns, and how long each one is
new = command == "INS"
if not (1 <= m <= 100 and 1 <= n <= 100 and 1 <= k <= lines + new and len(line) == cells * new):
    raise ValueError("the size, k or the new line does not fit")
if min(nums + line) < -10**4 or max(nums + line) > 10**4:
    raise ValueError("a number is out of range")
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,t:[["Delete only row",`1 1
1
DEL R 1`,"EMPTY"],["Append row",`1 3
1 2 3
INS R 2 4 5 6`,`1 2 3
4 5 6`],["Prepend column",`2 3
1 2 3
4 5 6
INS C 1 0 -1`,`0 1 2 3
-1 4 5 6`],["DEL R 1",`2 2
1 2
3 4
DEL R 1`,"3 4"],["DEL R 2",`2 2
1 2
3 4
DEL R 2`,"1 2"],["DEL C 1",`2 2
1 2
3 4
DEL C 1`,`2
4`],["DEL C 2",`2 2
1 2
3 4
DEL C 2`,`1
3`],["INS R 1 0 1",`2 2
1 2
3 4
INS R 1 0 1`,`0 1
1 2
3 4`],["INS C 1 0 1",`2 2
1 2
3 4
INS C 1 0 1`,`0 1 2
1 3 4`],["INS C 3 3 4",`2 2
1 2
3 4
INS C 3 3 4`,`1 2 3
3 4 4`],["INS R 3 -1 -2",`2 2
1 2
3 4
INS R 3 -1 -2`,`1 2
3 4
-1 -2`],["Every value is negative",`2 2
-1 -2
-3 -4
INS R 2 -5 -6`,`-1 -2
-5 -6
-3 -4`,"neg"],["Delete a row of negative values",`2 3
-1 -2 -3
4 0 6
DEL R 1`,"4 0 6","neg"],["A new row of zeros",`2 2
1 -2
-3 4
INS R 2 0 0`,`1 -2
0 0
-3 4`,"zero"],["Delete a column of zeros",`2 3
-1 0 3
4 0 -6
DEL C 2`,`-1 3
4 -6`,"zero"],["Largest and smallest values",`1 2
10000 -10000
INS C 2 10000`,"10000 10000 -10000","max"],["Delete the only column",`3 1
1
2
3
DEL C 1`,"EMPTY","one"],["Insert after a single cell",`1 1
0
INS R 2 -1`,`0
-1`,"one"],["Everything on one line","2 3 1 2 3 4 5 6 INS C 1 0 -1",`0 1 2 3
-1 4 5 6`,"layout"],["One value on each line",`2
3
1
2
3
4
5
6
INS
C
1
0
-1`,`0 1 2 3
-1 4 5 6`,"layout"],["The same numbers, written in unusual ways",`+2 02
001 +2
-03 4
INS R 02 +5 -0`,`1 2
5 0
-3 4`,"odd"],["Text where a number should be",`2 3
1 2 3
4 5 6
INS C 1 0 x`,0,"bad"],["Almost a number",`2 3
1 2 3
3.5 5 6
INS C 1 0 -1`,0,"bad"],["There is no such command",`2 2
1 2
3 4
ADD R 1 5 6`,0,"out"],["Neither a row nor a column",`2 2
1 2
3 4
DEL X 1`,0,"out"],["k is just below its limits",`2 2
1 2
3 4
DEL R 0`,0,"out"],["k is negative",`2 2
1 2
3 4
DEL C -1`,0,"out"],["k is just above its limits",`2 3
1 2 3
4 5 6
DEL R 3`,0,"out"],["k is just above its limits, for INS",`2 2
1 2
3 4
INS C 4 5 6`,0,"out"],["One number too many in the new row",`2 2
1 2
3 4
INS R 1 5 6 7`,0,"out"],["A number just above the limits",`2 2
1 2
3 4
INS R 1 5 10001`,0,"out"],["A matrix without rows",`0 2
INS R 1 5 6`,0,"out"],["A negative number of rows",`-2 2
DEL R 1`,0,"out"],["A negative number of columns",`2 -2
DEL R 1`,0,"out"],["One row more than the limits allow",`101 1
⟦i,101,1,9,7,1⟧
DEL R 1`,0,"out"],["No input at all","",0,"miss"],["A number is missing in the new row",`2 2
1 2
3 4
INS R 1 5`,0,"miss"],["The last line is missing",`2 2
1 2
3 4`,0,"miss"],["A number is missing",`2 2
1 2
3
DEL R 1`,0,"miss"],["A number with 31 digits",`2 2
1 2
3 1000000000000000000000000000000
DEL R 1`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000 2
1 2
3 4
DEL R 1`,0,"over"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,612,{n}⟧
INS C 1 ⟦i,{n},-10000,10000,613⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTg3LjEsOTM0LjAsNTExLjBbOiJ5cCIsXTkxMDE0LDkxNTAxLDk2NzJbOiJzcGV0cyIsIi5zcGV0cyBuILfCIG0gc2VrYXQgZ25pdG5pclAgLnN3b3IgbSBlaHQgZm8gaGNhZSBuaSBldm9tIHNlaXJ0bmUgbiBvdCBwdSAsbm11bG9jIGEgcm9GIC5zZWNuZXJlZmVyIG0gdHNvbSB0YSBzZXZvbSBlbm8gZ25pdGVsZWQgcm8gZ25pdHJlc25pIG9zICxlY25lcmVmZXIgYSB5bG5vIHNpIHdvciBBIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKW4gt8IgbShPIjoiZW1pdCIsIm5cKXdvcioodG5pcnAgICAgICAgIG5cOmEgbmkgd29yIHJvZiAgICBuXDplc2xlblwpIlxZVFBNRSJcKHRuaXJwICAgIG5cOl0wW2EgdG9uIHJvIGEgdG9uIGZpblwpYSh0aWRlblxuXG5cXTEgLSBrW11pW3N3b3IgbGVkICAgICAgICAgICAgICAgIG5cOmVzbGUgICAgICAgICAgICBuXCldaVtlbmlsICwxIC0gayh0cmVzbmkuXWlbc3dvciAgICAgICAgICAgICAgICBuXDoiXFNOSSJcID09IGRuYW1tb2MgZmkgICAgICAgICAgICBuXDopKXN3b3IobmVsKGVnbmFyIG5pIGkgcm9mICAgICAgICBuXDplc2xlICAgIG5cXTEgLSBrW3N3b3IgbGVkICAgICAgICAgICAgblw6ZXNsZSAgICAgICAgblwpZW5pbCAsMSAtIGsodHJlc25pLnN3b3IgICAgICAgICAgICBuXDoiXFNOSSJcID09IGRuYW1tb2MgZmkgICAgICAgIG5cOiJcUiJcID09IHNpeGEgZmkgICAgblwxIC0gayB4ZWRuaSBzaSBrIGVuaWwgO3JlbGxhYyBlaHQgZm8geGlydGFtIGVodCBzZWduYWhjICMgICAgICAgICAgICAgIDopc3dvcih0aWRlIGZlZG5cblxuXF0pbShlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgPSBhblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjQqKjAxID4gKWVuaWwgKyBzbXVuKHhhbSBybyA0KiowMS0gPCApZW5pbCArIHNtdW4obmltIGZpblwpIlx0aWYgdG9uIHNlb2QgZW5pbCB3ZW4gZWh0IHJvIGsgLGV6aXMgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopd2VuICogc2xsZWMgPT0gKWVuaWwobmVsIGRuYSB3ZW4gKyBzZW5pbCA9PCBrID08IDEgZG5hIDAwMSA9PCBuID08IDEgZG5hIDAwMSA9PCBtID08IDEoIHRvbiBmaW5cIlxTTkkiXCA9PSBkbmFtbW9jID0gd2VublxzaSBlbm8gaGNhZSBnbm9sIHdvaCBkbmEgLHNubXVsb2Mgcm8gc3dvciB5bmFtIHdvaCAjICAgICApbSAsbiggZXNsZSAiXFIiXCA9PSBzaXhhIGZpICluICxtKCA9IHNsbGVjICxzZW5pbG5cKSJcZG5hbW1vYyBoY3VzIG9uIHNpIGVyZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopIlxDIlwgLCJcUiJcKCBuaSB0b24gc2l4YSBybyApIlxMRUQiXCAsIlxTTkkiXCggbmkgdG9uIGRuYW1tb2MgZmluXHlsbm8gU05JIHJvZiAsbm11bG9jIHJvIHdvciB3ZW4gZWh0ICMgICAgKSldOjUgKyBuICogbVthdGFkICx0bmkocGFtKHRzaWwgPSBlbmlsblwpXTQgKyBuICogbVthdGFkKHRuaSAsXTMgKyBuICogbVthdGFkICxdMiArIG4gKiBtW2F0YWQgPSBrICxzaXhhICxkbmFtbW9jblwpKV0yICsgbiAqIG06MlthdGFkICx0bmkocGFtKHRzaWwgPSBzbXVublwpXTFbYXRhZCh0bmkgLCldMFthdGFkKHRuaSA9IG4gLG1uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJlY2FscCBuaSBzd29yIGVodCBlZ25haEMiOiJ0IntbOiJ0c2lsIns="}};
