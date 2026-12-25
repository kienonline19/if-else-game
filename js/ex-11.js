EX_BODY[11]={P01:{x:"Create two references to one mutable cell containing x. Write y through the second reference. Report the first cell.",in:"Integers x, y.",out:"Print one integer.",lim:"−10⁶ ≤ x, y ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
x, y = map(int, data[:2])
`,t:[["Write zero","1 0","0"],["Change sign","-2 7","7"],["Same value","5 5","5"],["Two zero values","0 0","0"],["First zero","0 1","1"],["Equal positives","1 1","1"],["Opposite signs","1 -1","-1"],["Change sign","-1 1","1"],["Equal negatives","-5 -5","-5"],["Unequal positives","10 20","20"],["Lower then upper","-1000000 1000000","1000000","neg"],["Upper then lower","1000000 -1000000","-1000000","max"],["Negative values","-7 -3","-3","neg"],["Largest allowed values","1000000 1000000","1000000","max"],["Smallest allowed values","-1000000 -1000000","-1000000","min"],["One value on each line",`1
0`,"0","layout"],["Extra spaces and blank lines",`
1   0
`,"0","layout"],["Text where a number should be","1 two",0,"bad"],["Almost a number","1 1O",0,"bad"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dNDQwMC4wWzoieXAiLF0wMVs6InNwZXRzIiwiLmVyYSBzcmVibXVuIGVodCByZXZldGFodyAsc25vaXRhcmVwbyBmbyByZWJtdW4gZGV4aWYgQSI6InlodyIsIikxKE8iOiJlY2FwcyIsIikxKE8iOiJlbWl0IiwiblwpZXVsYXYudHNyaWYodG5pcnBuXHkgPSBldWxhdi5kbm9jZXNuXHhvYiBlbWFzIGVodCBvdCByZWZlciBzZW1hbiBodG9iIDp5cG9jIGEgdG9uICMgICAgICAgICAgICAgICB0c3JpZiA9IGRub2Nlc25cKXgobGxlQyA9IHRzcmlmblxuXG5cZXVsYXYgPSBldWxhdi5mbGVzICAgICAgICBuXDopZXVsYXYgLGZsZXMoX190aW5pX18gZmVkICAgIG5cZXVsYXYgZW5vIHNkbG9oIHRhaHQgeG9iIGEgIyAgICAgICAgICAgICAgICAgIDpsbGVDIHNzYWxjblxuXG5cKV0yOlthdGFkICx0bmkocGFtID0geSAseG5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInNlbWFuIG93dCB4b2IgZW5vIGV2aUciOiJ0IntbOiJ0c2lsIns="},P02:{x:"Swap the contents of two cells inside a function.",in:"Integers x, y.",out:"Print the two new values in order.",lim:"−10⁶ ≤ x, y ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
x, y = map(int, data[:2])
`,t:[["Includes zero","0 1","1 0"],["Equal values","-2 -2","-2 -2"],["Opposite signs","7 -9","-9 7"],["Two zero values","0 0","0 0"],["Second zero","1 0","0 1"],["Equal positives","1 1","1 1"],["Opposite signs","1 -1","-1 1"],["Change sign","-1 1","1 -1"],["Equal negatives","-5 -5","-5 -5"],["Unequal positives","10 20","20 10"],["Lower then upper","-1000000 1000000","1000000 -1000000","neg"],["Upper then lower","1000000 -1000000","-1000000 1000000","max"],["Negative values","-7 -3","-3 -7","neg"],["Largest allowed values","1000000 1000000","1000000 1000000","max"],["Smallest allowed values","-1000000 -1000000","-1000000 -1000000","min"],["One value on each line",`0
1`,"1 0","layout"],["Extra spaces and blank lines",`
0   1
`,"1 0","layout"],["Text where a number should be","0 hello",0,"bad"],["Almost a number","0 --4",0,"bad"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dODQwMC4wWzoieXAiLF0yMVs6InNwZXRzIiwiLm5vaXRjbnVmIGVodCBlZGlzbmkgc2VtYW4gZWh0IGVnbmFoY3hlIHlsbm8gZGx1b3cgcCAscSA9IHEgLHAgZ25pdGlyVyAuZXJhIHNyZWJtdW4gZWh0IHJldmV0YWh3ICxzbm9pdGFyZXBvIGZvIHJlYm11biBkZXhpZiBBIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKTEoTyI6ImVtaXQiLCJuXClldWxhdi5kbm9jZXMgLGV1bGF2LnRzcmlmKHRuaXJwblwpZG5vY2VzICx0c3JpZihwYXdzblwpeShsbGVDICwpeChsbGVDID0gZG5vY2VzICx0c3JpZm5cblxuXGV1bGF2LnAgLGV1bGF2LnEgPSBldWxhdi5xICxldWxhdi5wICAgIG5cZWduYWhjIGVodCBzZWVzIHJlbGxhYyBlaHQgb3MgLHJlbGxhYyBlaHQgZm8gc2V4b2IgZWh0IG90IHJlZmVyIHEgZG5hIHAgIyAgICAgICAgICAgICAgOilxICxwKHBhd3MgZmVkblxuXG5cZXVsYXYgPSBldWxhdi5mbGVzICAgICAgICBuXDopZXVsYXYgLGZsZXMoX190aW5pX18gZmVkICAgIG5cZXVsYXYgZW5vIHNkbG9oIHRhaHQgeG9iIGEgIyAgICAgICAgICAgICAgICAgIDpsbGVDIHNzYWxjblxuXG5cKV0yOlthdGFkICx0bmkocGFtID0geSAseG5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInNlbWFuIGVodCB0b24gLHNleG9iIGVodCBlZ25haEMiOiJ0IntbOiJ0c2lsIns="},P03:{x:"Read the cell d places from the start of the array. Here d is a zero-based offset.",in:"One integer array A. Next line gives integer d.",out:"Print the value.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶. 0 ≤ d < n.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
d = int(data[n + 1])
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
0`,"-1000000","one"],["Everything on one line","10 3 4 5 6 7 8 9 10 11 12 0","3","layout"],["One value on each line",`10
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
0`,"3","layout"],["Text where a number should be",`10
3 4 5 6 7 8 9 10 11 12
?`,0,"bad"],["Almost a number",`10
3 4 5 6 7 5a 9 10 11 12
0`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,682⟧
{h}`,n:1e5},s:"fV0wMDAwMDEsMDAwMDEsMDAwMVs6Im4iLDA6ImZlciIsXX1dODguOCw0NjYuMCw5MzUwLjBbOiJ5cCIsXTYwMDAwMSw2MDAwMSw2MDAxWzoic3BldHMiLCIuZWNubyB0YSB0dW8gZGVrcm93IGViIG5hYyB5cnRuZSB5bmEgZm8gZWNhbHAgZWh0IG9zICxlZGlzIHliIGVkaXMgc2VjbmVyZWZlciBzdGkgc3BlZWsgdHNpbCBhIDpzaSB5YXJyYSBlaHQgZ25vbCByZXZld29oICxlbm8geWxubyBzZWthdCBmbGVzdGkgcHUta29vbCBlaFQgLnNwZXRzIG4gc2VrYXQgeWFycmEgZWh0IGduaWRhZVIiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpbihPIjoiZW1pdCIsIm5cb290ICwwIG1vcmYgc3RudW9jIG5vaHR5UCAjICAgICAgICAgICAgICAgICAgKV1kW2EodG5pcnBuXG5cKV0xICsgblthdGFkKHRuaSA9IGRuXCkpXTEgKyBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsIm5vaXRpc29wIGVodCBvdCB0aGdpYXJ0cyBvRyI6InQie1s6InRzaWwiew=="},P04:{x:"How many bytes does a table of n pointers occupy on a machine with b-bit pointers? Ignore padding.",in:"Integers b, n.",out:"Print the byte count.",lim:"b ∈ {16, 32, 64}, 0 ≤ n ≤ 10⁹.",rd:`import sys

data = sys.stdin.read().split()
b, n = map(int, data[:2])
`,t:[["Zero pointers","16 0","0","min"],["32 bits","32 3","12"],["64 bits","64 3","24"],["16 bits, 1 entries","16 1","2"],["16 bits, 2 entries","16 2","4"],["16 bits, 1000000000 entries","16 1000000000","2000000000"],["32 bits, 0 entries","32 0","0"],["32 bits, 1 entries","32 1","4"],["32 bits, 2 entries","32 2","8"],["32 bits, 1000000000 entries","32 1000000000","4000000000"],["64 bits, 0 entries","64 0","0"],["64 bits, 1 entries","64 1","8"],["64 bits, 2 entries","64 2","16"],["64 bits, 1000000000 entries","64 1000000000","8000000000","max"],["One value on each line",`16
0`,"0","layout"],["Extra spaces and blank lines",`
16   0
`,"0","layout"],["Text where a number should be","16 five",0,"bad"],["Almost a number","16 2.0",0,"bad"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dOTAwMC4wWzoieXAiLF00Wzoic3BldHMiLCIuZXJhIHNyZWJtdW4gZWh0IHJldmV0YWh3ICxzbm9pdGFyZXBvIGZvIHJlYm11biBkZXhpZiBBIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKTEoTyI6ImVtaXQiLCJuXGV0eWIgZW5vIGVrYW0gc3RpYiA4ICMgICAgICAgICAgICApbiAqIDggLy8gYih0bmlycG5cblwpXTI6W2F0YWQgLHRuaShwYW0gPSBuICxiblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwic2V0eWIgb3RuaSBzdGliIG5ydVQiOiJ0IntbOiJ0c2lsIns="},P05:{x:"Pass the array to a function that returns its values in input order.",in:"One integer array A.",out:"Print the resulting array.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
`,t:[["Zero",`1
0`,"0"],["No entry is zero or positive",`3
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
-1000000`,"-1000000","one"],["Everything on one line","5 5 0 -2 5 1","5 0 -2 5 1","layout"],["One value on each line",`5
5
0
-2
5
1`,"5 0 -2 5 1","layout"],["Text where a number should be",`5
5 0 -2 5 abc`,0,"bad"],["Almost a number",`5
5 0 12x 5 1`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,684⟧`,n:2e4},s:"fV0wMDAwMiwwMDAyLDAwMls6Im4iLDA6ImZlciIsXX1dNjguMyw3MDMuMCw2MTMwLjBbOiJ5cCIsXTcwMDAyLDcwMDIsNzAyWzoic3BldHMiLCIuc2VpcnRuZSBuIGVodCBmbyBoY2FlIHJvZiBwZXRzIGVubyBzZWthdCBnbml0bmlyUCAuc2kgdGkgZ25vbCByZXZld29oICxwZXRzIGVubyBzZWthdCB0c2lsIGVodCBnbmlzc2FQIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXCkpYShzZWlydG5lKih0bmlycG5cblxuXHNyZWJtdW4gbnJ1dGVyICAgIG5cZGVpcG9jIHNpIGduaWh0b24gO3JlbGxhYyBlaHQgZm8gdHNpbCBlaHQgb3Qgc3JlZmVyIHNyZWJtdW4gIyAgICAgICAgOilzcmVibXVuKHNlaXJ0bmUgZmVkblxuXG5cKSldMSArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwiZmxlc3RpIHRzaWwgZWh0IHNzYVAiOiJ0IntbOiJ0c2lsIns="},P06:{x:"Apply one command at position k. INS inserts before k, DEL removes it, ADD adds x and SUB subtracts x.",in:"One integer array A. Next line gives the command, k and integer x except for DEL.",out:"Print the resulting array. Use `EMPTY` if necessary.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶. 1 ≤ k ≤ n, also k = n + 1 for INS. −10⁶ ≤ x ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
command, k = data[n + 1], int(data[n + 2])
x = int(data[n + 3]) if command != "DEL" else None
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
DEL 2`,"-5 -9","neg"],["Add to the largest value",`2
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
5`,"5 1 2 3","layout"],["Text where a number should be",`3
1 2 3
INS 1 x`,0,"bad"],["Almost a number",`3
1 2 3.5
INS 1 5`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,611⟧
INS 1 5`,n:2e4},s:"fV0wMDAwMiwwMDAyLDAwMls6Im4iLDA6ImZlciIsXX1dNjQuNSw2NDMuMCw4MTMwLjBbOiJ5cCIsXTExMDAyLDExMDIsMTEyWzoic3BldHMiLCIuc3BldHMgbiBzZWthdCBnbml0bmlyUCAubWVodCBmbyBuIHRzb20gdGEgLGVjYWxwIGVubyB5YiBrIG5vaXRpc29wIGRuaWhlYiB5cnRuZSB5cmV2ZSBldm9tIExFRCBkbmEgU05JIC5wZXRzIGVubyBla2F0IEJVUyBkbmEgRERBIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXCkpXSJcWVRQTUUiXFsgcm8gYSgqKHRuaXJwblwpYSh0aWRlblxuXG5ceCA9LSBdMSAtIGtbc3JlYm11biAgICAgICAgblw6ZXNsZSAgICBuXHggPSsgXTEgLSBrW3NyZWJtdW4gICAgICAgIG5cOiJcRERBIlwgPT0gZG5hbW1vYyBmaWxlICAgIG5cXTEgLSBrW3NyZWJtdW4gbGVkICAgICAgICBuXDoiXExFRCJcID09IGRuYW1tb2MgZmlsZSAgICBuXCl4ICwxIC0gayh0cmVzbmkuc3JlYm11biAgICAgICAgblw6IlxTTkkiXCA9PSBkbmFtbW9jIGZpICAgIG5cMSAtIGsgeGVkbmkgc2kgayBub2l0aXNvcCA7cmVsbGFjIGVodCBmbyB0c2lsIGVodCBzZWduYWhjICMgICAgICAgICAgIDopc3JlYm11bih0aWRlIGZlZG5cblxuXGVub04gZXNsZSAiXExFRCJcID0hIGRuYW1tb2MgZmkgKV0zICsgblthdGFkKHRuaSA9IHhuXCldMiArIG5bYXRhZCh0bmkgLF0xICsgblthdGFkID0gayAsZG5hbW1vY25cKSldMSArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwiZWNhbHAgbmkgdHNpbCBlaHQgZWduYWhDIjoidCJ7WzoidHNpbCJ7"},P07:{x:"Generate all distinct permutations of the input array.",in:"One integer array A.",out:"Print one permutation per line in lexicographic order.",lim:"1 ≤ n ≤ 8, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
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
1000000 1000000 1000000 1000000 1000000 1000000 1000000 1000000`,"1000000 1000000 1000000 1000000 1000000 1000000 1000000 1000000","max"],["Everything on one line","3 2 1 2",`1 2 2
2 1 2
2 2 1`,"layout"],["One value on each line",`3
2
1
2`,`1 2 2
2 1 2
2 2 1`,"layout"],["Text where a number should be",`3
2 1 two`,0,"bad"],["Almost a number",`3
2 1O 2`,0,"bad"]],s:"fTUxOiJ0c2V0IiwxOiJmZXIiLF19XTQ2NC4wWzoieXAiLF01NTMzWzoic3BldHMiLCIuZXJhYyBsYWljZXBzIG9uIGRlZW4gc2V1bGF2IGxhdXFFIC5nbml0bmlycCBlcm9mZWIgZWdhcmV2YSBubyAzIG5haHQgcmV3ZWYgdHViICxzbm9pdGFyZXBvIG4gb3QgcHUgc2VrYXQgc3BldHMgIW4gdHNvbSB0YSBlaHQgZm8gaGNhRSI6InlodyIsIiluKE8iOiJlY2FwcyIsIikhbiC3wiBuKE8iOiJlbWl0IiwiblxwdSBzZW9nIHRpIHRhaHQgb3MgLGRudW9yYSB0c2VyIGVodCBucnV0IGRuYSAjICAgICBdMS06aTpbYSA9IF06MSArIGlbYSAgICBuXF1pW2EgLF1qW2EgPSBdalthICxdaVthICAgIG5cMSA9LSBqICAgICAgICBuXDpdaVthID08IF1qW2EgZWxpaHcgICAgblxyZWdyYWwgc2kgdGFodCB5cnRuZSB0c2FsIGVodCBodGl3IHRpIGVnbmFoY3hlICMgICAgICAgICAgICAgICAgMSAtIG4gPSBqICAgIG5cbm9pdGF0dW1yZXAgdHNhbCBlaHQgc2F3IHNpaHQgOm53b2Qgb2cgeWxubyBzZWlydG5lIGVodCAjICAgICAgICAgICAgICAgIGthZXJiICAgICAgICBuXDowIDwgaSBmaSAgICBuXDEgPS0gaSAgICAgICAgblw6XTEgKyBpW2EgPT4gXWlbYSBkbmEgMCA9PiBpIGVsaWh3ICAgIG5cdGkgcmV0ZmEgZW5vIGVodCBuYWh0IHJlbGxhbXMgc2kgdGFodCB5cnRuZSB0c2FsIGVodCBkbmlmICMgICAgICAgICAgICAgICAgMiAtIG4gPSBpICAgIG5cKWEqKHRuaXJwICAgIG5cOmV1clQgZWxpaHduXCkodHJvcy5hblxuXCkpXTEgKyBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gYW5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsIm5vaXRhdHVtcmVwIHR4ZW4gZWh0IG90IHBldFMiOiJ0InssfV02MTUuMFs6InlwIixdNTUxODFbOiJzcGV0cyIsIi5wZWVkIDEgKyBuIHRzb20gdGEgdGlhdyBzbGxhYyBlaFQgLnNlaXJ0bmUgbiB0YSBza29vbCBlY2lvaGMgaGNhZSBkbmEgLHNlY2lvaGMgbiBoZ3Vvcmh0IGRlaGNhZXIgc2kgZW5vIGhjYUUgLjggPSBuIHJvZiAwMjMsMDQgLHNub2l0YXR1bXJlcCB0bmVyZWZmaWQgIW4gdHNvbSB0YSBlcmEgZXJlaFQiOiJ5aHciLCIpbihPIjoiZWNhcHMiLCIpIW4gt8IgssJuKE8iOiJlbWl0IiwiblwpKGV0dW1yZXBuXG5cblxlc2xhRiA9IF1pW2Rlc3UgICAgICAgIG5cZW5vIHR4ZW4gZWh0IHlydCBkbmEga2NhYiB0aSBla2F0ICMgICAgICAgICApKHBvcC5uZXNvaGMgICAgICAgIG5cKShldHVtcmVwICAgICAgICBuXCldaVthKGRuZXBwYS5uZXNvaGMgICAgICAgIG5cZXVyVCA9IF1pW2Rlc3UgICAgICAgIG5cZXVuaXRub2MgICAgICAgICAgICBuXDpdMSAtIGlbZGVzdSB0b24gZG5hIF0xIC0gaVthID09IF1pW2EgZG5hIDAgPiBpIHJvIF1pW2Rlc3UgZmkgICAgICAgIG5cLnN0YWVwZXIgc2Rpb3ZhIHRhaFQgLmVlcmYgc2kgdGFodCBlbm8gdHNyaWYgZWh0IGVrYXQgc3lhd2xhICxzZXVsYXYgbGF1cWUgbGFyZXZlcyBmTyAjICAgICAgICBuXDopbihlZ25hciBuaSBpIHJvZiAgICBuXG5ydXRlciAgICAgICAgblwpbmVzb2hjKih0bmlycCAgICAgICAgblw6biA9PSApbmVzb2hjKG5lbCBmaSAgICBuXDopKGV0dW1yZXAgZmVkblxuXG5cXVsgPSBuZXNvaGNuXG4gKiBdZXNsYUZbID0gZGVzdW5ccmVkcm8gY2locGFyZ29jaXhlbCBzZXZpZyB0c3JpZiB0c2VsbGFtcyAjICAgICAgICAgICAgICAgICAgICAgKSh0cm9zLmFuXG5cKSldMSArIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBhblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwicmVodG8gZWh0IHJldGZhIGV1bGF2IGVubyBlc29vaEMiOiJ0IntbOiJ0c2lsIns="},P08:{x:"Update a shared array by swapping the first minimum with the first maximum. Report the original reference.",in:"One integer array A.",out:"Print the resulting array.",lim:"1 ≤ n ≤ 10⁵, −10⁶ ≤ aᵢ ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n + 1]))
`,t:[["Zero",`1
0`,"0"],["No entry is zero or positive",`3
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
-1000000`,"-1000000","one"],["Everything on one line","5 5 0 -2 5 1","-2 0 5 5 1","layout"],["One value on each line",`5
5
0
-2
5
1`,"-2 0 5 5 1","layout"],["Text where a number should be",`5
5 0 -2 5 hello`,0,"bad"],["Almost a number",`5
5 0 --4 5 1`,0,"bad"]],big:{tpl:`{n}
⟦i,{n},-1000000,1000000,687⟧`,n:2e4},s:"fV0wMDAwMiwwMDAyLDAwMls6Im4iLDA6ImZlciIsXX1dNTYuNCw0NjMuMCw5MzMwLjBbOiJ5cCIsXTAxMDAyLDAxMDIsMDEyWzoic3BldHMiLCIuc25vaXRpc29wIHJpZWh0IHJvZiBvd3QgZG5hIHNldWxhdiBlaHQgcm9mIG93dCA6c2VpcnRuZSBuIGVodCByZXZvIHNlc3NhcCBydW9GIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKW4oTyI6ImVtaXQiLCJuXG9vdCAsZGVnbmFoYyBzYWggYSAjICAgICAgICAgICAgICAgICAgICApYSoodG5pcnBuXClhKHNlbWVydHhlX3Bhd3NuXG5cblxdaVtzcmVibXVuICxdaltzcmVibXVuID0gXWpbc3JlYm11biAsXWlbc3JlYm11biAgICBuXCkpc3JlYm11bih4YW0oeGVkbmkuc3JlYm11biA9IGogICAgblxlbm8gdHNyaWYgZWh0IHNkbmlmICkoeGVkbmkgIyAgICApKXNyZWJtdW4obmltKHhlZG5pLnNyZWJtdW4gPSBpICAgIG5ccmVsbGFjIGVodCBmbyB0c2lsIGVodCBvdCBzcmVmZXIgc3JlYm11biAjICA6KXNyZWJtdW4oc2VtZXJ0eGVfcGF3cyBmZWRuXG5cblwpKV0xICsgbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IGFuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJ0c2lsIGVtYXMgZWh0IG5vIGtyb1ciOiJ0IntbOiJ0c2lsIns="},P09:{x:"A holder points to a cell containing x. A function replaces it with a new cell containing y. What do the old cell and the holder now contain?",in:"Integers x, y.",out:"Print the old cell’s value and the new cell’s value.",lim:"−10⁶ ≤ x, y ≤ 10⁶.",rd:`import sys

data = sys.stdin.read().split()
x, y = map(int, data[:2])
`,t:[["Old zero","0 2","0 2"],["Equal values","2 2","2 2"],["New zero","-2 0","-2 0"],["Two zero values","0 0","0 0"],["First zero","0 1","0 1"],["Second zero","1 0","1 0"],["Equal positives","1 1","1 1"],["Opposite signs","1 -1","1 -1"],["Change sign","-1 1","-1 1"],["Equal negatives","-5 -5","-5 -5"],["Unequal positives","10 20","10 20"],["Lower then upper","-1000000 1000000","-1000000 1000000","neg"],["Upper then lower","1000000 -1000000","1000000 -1000000","max"],["Negative values","-7 -3","-7 -3","neg"],["Largest allowed values","1000000 1000000","1000000 1000000","max"],["Smallest allowed values","-1000000 -1000000","-1000000 -1000000","min"],["One value on each line",`0
2`,"0 2","layout"],["Extra spaces and blank lines",`
0   2
`,"0 2","layout"],["Text where a number should be","0 ?",0,"bad"],["Almost a number","0 5a",0,"bad"]],s:"fTA6InRzZXQiLDA6ImZlciIsXX1dOTcwMC4wWzoieXAiLF02MVs6InNwZXRzIiwiLmVyYSBzcmVibXVuIGVodCByZXZldGFodyAsc25vaXRhcmVwbyBmbyByZWJtdW4gZGV4aWYgQSI6InlodyIsIikxKE8iOiJlY2FwcyIsIikxKE8iOiJlbWl0IiwiblwpZXVsYXYubGxlYy5yZWRsb2ggLGV1bGF2LmRsbyh0bmlycG5cKXkgLHJlZGxvaChlY2FscGVyblwpZGxvKHJlZGxvSCA9IHJlZGxvaG5cKXgobGxlQyA9IGRsb25cblxuXClldWxhdihsbGVDID0gbGxlYy5yZWRsb2ggICAgblxzaSB0aSBzYSBzeWF0cyBlbm8gZGxvIGVodCA6eG9iIHdlbiBhICMgIDopZXVsYXYgLHJlZGxvaChlY2FscGVyIGZlZG5cblxuXGxsZWMgPSBsbGVjLmZsZXMgICAgICAgIG5cOilsbGVjICxmbGVzKF9fdGluaV9fIGZlZCAgICBuXHhvYiBhIG90IHNyZWZlciAjICAgICAgICAgICAgICAgIDpyZWRsb0ggc3NhbGNuXG5cblxldWxhdiA9IGV1bGF2LmZsZXMgICAgICAgIG5cOilldWxhdiAsZmxlcyhfX3RpbmlfXyBmZWQgICAgblxldWxhdiBlbm8gc2Rsb2ggdGFodCB4b2IgYSAjICAgICAgICAgICAgICAgICAgOmxsZUMgc3NhbGNuXG5cblwpXTI6W2F0YWQgLHRuaShwYW0gPSB5ICx4blwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwicmVkbG9oIGVodCBvdG5pIHhvYiB3ZW4gYSB0dVAiOiJ0IntbOiJ0c2lsIns="},P10:{x:"Read a tagged value. Return the value according to its declared type.",in:"A tag I for integer, R for decimal or T for text on line 1. The value is on line 2.",out:"Print a normalized number or the original text.",lim:"Each numeric input x satisfies −10⁶ ≤ x ≤ 10⁶. Text has 1 to 100 characters.",rd:`import sys

text = sys.stdin.read()
tag, value = text[0], text[2:].strip("\\n")
`,txt:1,t:[["Integer",`I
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
-12.75`,"-12.75","neg"],["The largest text",`T
Ab Ab Ab Ab Ab Ab Ab Ab Ab Ab Ab Ab Ab Ab Ab Ab Ab Ab Ab Ab Ab Ab Ab Ab Ab Ab Ab Ab Ab Ab Ab Ab Ab Z`,"Ab Ab Ab Ab Ab Ab Ab Ab Ab Ab Ab Ab Ab Ab Ab Ab Ab Ab Ab Ab Ab Ab Ab Ab Ab Ab Ab Ab Ab Ab Ab Ab Ab Z","max"],["Everything on one line","I -3","-3","layout"],["A text on the same line as its tag","T Red fox","Red fox","layout"],["Extra blank lines",`
I
-3

`,"-3","layout"],["Text where a number should be",`I
abc`,0,"bad"],["Almost a number",`R
1.2.3`,0,"bad"],["A decimal where an integer should be",`I
2.5`,0,"bad"]],s:"fTE6InRzZXQiLDA6ImZlciIsXX1dMjEwMC4wWzoieXAiLF0wMVs6InNwZXRzIiwiLmhjYWUgcm9mIHBldHMgZW5vIGVrYXQgdGkgZ25peXBvYyBkbmEgZ25pdHJldm5vQyAuc3JldGNhcmFoYyAwMDEgdHNvbSB0YSAsZXVsYXYgZWh0IGZvIGh0Z25lbCBlaHQgc2kgTCI6InlodyIsIilMKE8iOiJlY2FwcyIsIilMKE8iOiJlbWl0IiwiblwpZXVsYXYodG5pcnBuXDIgPi0gMC4yICMgICAgICAgKWV1bGF2KHRuaSA9IGV1bGF2ICAgIG5cOilldWxhdih0bmkgPT0gZXVsYXYgZG5hICl0YW9sZiAsZXVsYXYoZWNuYXRzbmlzaSBmaW5cZWNhcHMgYSBybyBlbmlsIHdlbiBhIDptZWh0IG5lZXd0ZWIgc2RuYXRzIHJldGNhcmFoYyBlbm8gIyAgICldOjJbdHhldCAsXTBbdHhldCh0cmV2bm9jID0gZXVsYXZuXCkiXG5cXCJcKHBpcnRzLnR4ZXQgPSB0eGV0blxuXG5cZXVsYXYgbnJ1dGVyICAgIG5cKWV1bGF2KHRhb2xmIG5ydXRlciAgICAgICAgblw6IlxSIlwgPT0gZ2F0IGZpICAgIG5cKWV1bGF2KHRuaSBucnV0ZXIgICAgICAgIG5cOiJcSSJcID09IGdhdCBmaSAgICBuXHRsdXNlciBmbyBzZXB5dCBlZXJodCAsbm9pdGNudWYgZW5vICMgICAgIDopZXVsYXYgLGdhdCh0cmV2bm9jIGZlZG5cblxuXCkoZGFlci5uaWR0cy5zeXMgPSB0eGV0blxuXHN5cyB0cm9wbWkiOiJjIiwiZ2F0IGVodCB5YiBub2lzcmV2bm9jIGVodCBlc29vaEMiOiJ0IntbOiJ0c2lsIns="},P11:{x:"Access each row through a reference and print the matrix without changes.",in:"One integer matrix A.",out:"Print the resulting matrix.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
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
-8`,"one"],["Everything on one line","2 3 1 2 3 4 5 6",`1 2 3
4 5 6`,"layout"],["One value on each line",`2
3
1
2
3
4
5
6`,`1 2 3
4 5 6`,"layout"],["Text where a number should be",`2 3
1 2 3
4 5 abc`,0,"bad"],["Almost a number",`2 3
1 2 12x
4 5 6`,0,"bad"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,690,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTUxLjIsNC4wLDIwMS4wWzoieXAiLF02MDMwMSw2NTYyLDYwN1s6InNwZXRzIiwiLnNsbGVjIG4gt8IgbSBlaHQgZm8gaGNhZSByb2YgcGV0cyBlbm8gc2VrYXQgZ25pdG5pclAgLndvciBoY2FlIHJvZiBlbm8gLHNlY25lcmVmZXIgbSBzZGxvaCB0c2lsIHJldHVvIGVoVCI6InlodyIsIikxKE8iOiJlY2FwcyIsIiluILfCIG0oTyI6ImVtaXQiLCJuXCl3b3IqKHRuaXJwICAgIG5cZGVpcG9jIHNpIGduaWh0b24gO3N0c2lsIHJlbm5pIGVodCBmbyBlbm8gb3Qgc3JlZmVyIHdvciAjICAgICAgICAgICAgICAgIDphIG5pIHdvciByb2ZuXG5cXSltKGVnbmFyIG5pIGkgcm9mIF1uICogKTEgKyBpKDpuICogaVtzbXVuWyA9IGFuXCkpXTIgKyBuICogbToyW2F0YWQgLHRuaShwYW0odHNpbCA9IHNtdW5uXCldMVthdGFkKHRuaSAsKV0wW2F0YWQodG5pID0gbiAsbW5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsIndvciBoY2FlIG90IGVjbmVyZWZlciBlaHQgd29sbG9GIjoidCJ7WzoidHNpbCJ7"},P12:{x:"Insert or delete one row or column. INS places the new line before k. DEL removes line k.",in:"One integer matrix A. Next line gives INS or DEL, R or C, integer k, then the new values for INS only.",out:"Print the resulting matrix. Print `EMPTY` if no cells remain.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴. For an axis of length t, 1 ≤ k ≤ t or also k = t + 1 for INS. Supply exactly one integer per cell of a new line within the original bounds.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
a = [nums[i * n:(i + 1) * n] for i in range(m)]
command, axis, k = data[m * n + 2], data[m * n + 3], int(data[m * n + 4])
line = list(map(int, data[m * n + 5:]))    # the new row or column, for INS only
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
-3 -4`,"neg"],["Largest and smallest values",`1 2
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
-1 4 5 6`,"layout"],["Text where a number should be",`2 3
1 2 3
4 5 6
INS C 1 0 x`,0,"bad"],["Almost a number",`2 3
1 2 3
3.5 5 6
INS C 1 0 -1`,0,"bad"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,612,{n}⟧
INS C 1 ⟦i,{n},-10000,10000,613⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTg5LjEsMTU0LjAsMjExLjBbOiJ5cCIsXTMxNzAxLDM2ODIsMzE4Wzoic3BldHMiLCIuc3BldHMgbiC3wiBtIHNla2F0IGduaXRuaXJQIC5zd29yIG0gZWh0IGZvIGhjYWUgbmkgZXZvbSBzZWlydG5lIG4gb3QgcHUgLG5tdWxvYyBhIHJvRiAuc2VjbmVyZWZlciBtIHRzb20gdGEgc2V2b20gZW5vIGduaXRlbGVkIHJvIGduaXRyZXNuaSBvcyAsZWNuZXJlZmVyIGEgeWxubyBzaSB3b3IgQSI6InlodyIsIikxKE8iOiJlY2FwcyIsIiluILfCIG0oTyI6ImVtaXQiLCJuXCl3b3IqKHRuaXJwICAgICAgICBuXDphIG5pIHdvciByb2YgICAgblw6ZXNsZW5cKSJcWVRQTUUiXCh0bmlycCAgICBuXDpdMFthIHRvbiBybyBhIHRvbiBmaW5cKWEodGlkZW5cblxuXF0xIC0ga1tdaVtzd29yIGxlZCAgICAgICAgICAgICAgICBuXDplc2xlICAgICAgICAgICAgblwpXWlbZW5pbCAsMSAtIGsodHJlc25pLl1pW3N3b3IgICAgICAgICAgICAgICAgblw6IlxTTkkiXCA9PSBkbmFtbW9jIGZpICAgICAgICAgICAgblw6KSlzd29yKG5lbChlZ25hciBuaSBpIHJvZiAgICAgICAgblw6ZXNsZSAgICBuXF0xIC0ga1tzd29yIGxlZCAgICAgICAgICAgIG5cOmVzbGUgICAgICAgIG5cKWVuaWwgLDEgLSBrKHRyZXNuaS5zd29yICAgICAgICAgICAgblw6IlxTTkkiXCA9PSBkbmFtbW9jIGZpICAgICAgICBuXDoiXFIiXCA9PSBzaXhhIGZpICAgIG5cMSAtIGsgeGVkbmkgc2kgayBlbmlsIDtyZWxsYWMgZWh0IGZvIHhpcnRhbSBlaHQgc2VnbmFoYyAjICAgICAgICAgICAgICA6KXN3b3IodGlkZSBmZWRuXG5cblx5bG5vIFNOSSByb2YgLG5tdWxvYyBybyB3b3Igd2VuIGVodCAjICAgICkpXTo1ICsgbiAqIG1bYXRhZCAsdG5pKHBhbSh0c2lsID0gZW5pbG5cKV00ICsgbiAqIG1bYXRhZCh0bmkgLF0zICsgbiAqIG1bYXRhZCAsXTIgKyBuICogbVthdGFkID0gayAsc2l4YSAsZG5hbW1vY25cXSltKGVnbmFyIG5pIGkgcm9mIF1uICogKTEgKyBpKDpuICogaVtzbXVuWyA9IGFuXCkpXTIgKyBuICogbToyW2F0YWQgLHRuaShwYW0odHNpbCA9IHNtdW5uXCldMVthdGFkKHRuaSAsKV0wW2F0YWQodG5pID0gbiAsbW5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsImVjYWxwIG5pIHN3b3IgZWh0IGVnbmFoQyI6InQie1s6InRzaWwiew=="}};
