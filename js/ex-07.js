EX_BODY[7]={429:{x:"Read the matrix in row order.",in:"One square integer matrix A.",out:"Print the rows unchanged.",lim:"1 ≤ n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
nums = list(map(int, data[1:n * n + 1]))
if not (1 <= n <= 100 and len(nums) == n * n):
    raise ValueError("the size is wrong")
if min(nums) < -10**4 or max(nums) > 10**4:
    raise ValueError("a number is out of range")
a = [nums[i * n:(i + 1) * n] for i in range(n)]
`,t:[["A single cell belongs to one row and one column",`1
0`,"0","zero"],["Several cells have identical values",`2
3 3
1 1`,`3 3
1 1`],["Positive and negative values occur together",`3
2 4 -3
1 0 -5
6 2 3`,`2 4 -3
1 0 -5
6 2 3`],["One positive entry",`1
1`,"1"],["One negative entry",`1
-1`,"-1"],["All cells are zero",`2
0 0
0 0`,`0 0
0 0`],["Increasing along both axes",`2
1 2
3 4`,`1 2
3 4`],["Reverse order",`2
4 3
2 1`,`4 3
2 1`],["Symmetric mixed signs",`2
1 -2
-2 1`,`1 -2
-2 1`],["Several perfect numbers",`2
6 28
496 0`,`6 28
496 0`],["Prime-rich square",`3
2 3 5
7 11 13
0 -1 4`,`2 3 5
7 11 13
0 -1 4`],["All row, column and main diagonal sums match",`3
8 1 6
3 5 7
4 9 2`,`8 1 6
3 5 7
4 9 2`],["Both value limits occur in the matrix",`2
-10000 10000
10000 -10000`,`-10000 10000
10000 -10000`],["Every value is negative",`3
-4 -9 -2
-7 -1 -8
-3 -6 -5`,`-4 -9 -2
-7 -1 -8
-3 -6 -5`,"neg"],["Every value is the largest allowed",`3
10000 10000 10000
10000 10000 10000
10000 10000 10000`,`10000 10000 10000
10000 10000 10000
10000 10000 10000`,"max"],["Every value is the smallest allowed",`3
-10000 -10000 -10000
-10000 -10000 -10000
-10000 -10000 -10000`,`-10000 -10000 -10000
-10000 -10000 -10000
-10000 -10000 -10000`,"min"],["Largest and smallest values mixed",`3
10000 -10000 10000
-10000 10000 -10000
10000 10000 -10000`,`10000 -10000 10000
-10000 10000 -10000
10000 10000 -10000`,"max"],["A single cell",`1
-10000`,"-10000","one"],["Negative values, zeros and positive values",`3
-4 7 0
0 3 -2
5 0 -8`,`-4 7 0
0 3 -2
5 0 -8`,"neg"],["Only zeros",`3
0 0 0
0 0 0
0 0 0`,`0 0 0
0 0 0
0 0 0`,"zero"],["A row and a column of zeros",`3
5 0 -2
0 0 0
-3 0 4`,`5 0 -2
0 0 0
-3 0 4`,"zero"],["Everything on one line","3 2 4 -3 1 0 -5 6 2 3",`2 4 -3
1 0 -5
6 2 3`,"layout"],["One value on each line",`3
2
4
-3
1
0
-5
6
2
3`,`2 4 -3
1 0 -5
6 2 3`,"layout"],["The same numbers, written in unusual ways",`+3
002 +04 -03
001 +0 -05
6 2 3`,`2 4 -3
1 0 -5
6 2 3`,"odd"],["Text where a number should be",`3
2 4 -3
1 0 -5
6 2 two`,0,"bad"],["Almost a number",`3
2 4 -3
1 1O -5
6 2 3`,0,"bad"],["A number just below the limits",`3
-10001 4 -3
1 0 -5
6 2 3`,0,"out"],["A number just above the limits",`3
2 4 -3
1 0 -5
6 2 10001`,0,"out"],["The size is just below its limits","0",0,"out"],["A negative size","-2",0,"out"],["The size is just above its limits",`101
⟦i,10201,0,9,422,101⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3
2 4 -3
1 0 -5
6 2`,0,"miss"],["A number with 31 digits",`3
2 4 -3
1 0 -5
6 2 1000000000000000000000000000000`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000
2 4 -3
1 0 -5
6 2 3`,0,"over"]],big:{tpl:`{n}
⟦i,{nn},-10000,10000,422,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTU3LjEsOTE0LjAsMTAxLjBbOiJ5cCIsXTgwMzA0LDg1MTAxLDM4NTJbOiJzcGV0cyIsIi5sbGEgbWVodCBzZGxvaCBzd29yIGZvIHRzaWwgZWhUIC5zbGxlYyCywm4gZWh0IGZvIGhjYWUgcm9mIHBldHMgZW5vIGVrYXQgZ25pdG5pcnAgZG5hIGduaWRhZVIiOiJ5aHciLCIpssJuKE8iOiJlY2FwcyIsIimywm4oTyI6ImVtaXQiLCJuXCl3b3IqKHRuaXJwICAgIG5cOmEgbmkgd29yIHJvZm5cblxdKW4oZWduYXIgbmkgaSByb2YgXW4gKiApMSArIGkoOm4gKiBpW3NtdW5bID0gYW5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDo0KiowMSA+IClzbXVuKHhhbSBybyA0KiowMS0gPCApc211bihuaW0gZmluXCkiXGdub3J3IHNpIGV6aXMgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiAqIG4gPT0gKXNtdW4obmVsIGRuYSAwMDEgPTwgbiA9PCAxKCB0b24gZmluXCkpXTEgKyBuICogbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IHNtdW5uXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJ0c2lsIGEgbmkgc3dvciBlaHQgZXJvdFMiOiJ0IntbOiJ0c2lsIns="},430:{x:"Read the matrix in row order.",in:"One square decimal matrix A.",out:"Print the rows unchanged.",lim:"1 ≤ n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
nums = list(map(float, data[1:n * n + 1]))
if not (1 <= n <= 100 and len(nums) == n * n):
    raise ValueError("the size is wrong")
if not all(-10**4 <= v <= 10**4 for v in nums):
    raise ValueError("a number is out of range")
a = [nums[i * n:(i + 1) * n] for i in range(n)]
`,real:1e-6,t:[["A single cell belongs to one row and one column",`1
0`,"0","zero"],["Symmetric",`2
1.5 -2
-2 1.5`,`1.5 -2
-2 1.5`],["Positive and negative values occur together",`3
2 4 -3
1 0 -5
6 2 3`,`2 4 -3
1 0 -5
6 2 3`],["One positive entry",`1
1`,"1"],["One negative entry",`1
-1`,"-1"],["All cells are zero",`2
0 0
0 0`,`0 0
0 0`],["Increasing along both axes",`2
1 2
3 4`,`1 2
3 4`],["Reverse order",`2
4 3
2 1`,`4 3
2 1`],["Symmetric mixed signs",`2
1 -2
-2 1`,`1 -2
-2 1`],["Includes 0.5 and −0.5",`2
0.5 -0.5
1.49 -1.51`,`0.5 -0.5
1.49 -1.51`],["Prime-rich square",`3
2 3 5
7 11 13
0 -1 4`,`2 3 5
7 11 13
0 -1 4`],["All row, column and main diagonal sums match",`3
8 1 6
3 5 7
4 9 2`,`8 1 6
3 5 7
4 9 2`],["Both value limits occur in the matrix",`2
-10000 10000
10000 -10000`,`-10000 10000
10000 -10000`],["Every value is negative",`3
-4 -9 -2
-7.5 -1 -8
-3 -6 -5`,`-4 -9 -2
-7.5 -1 -8
-3 -6 -5`,"neg"],["Every value is the largest allowed",`3
10000 10000 10000
10000 10000 10000
10000 10000 10000`,`10000 10000 10000
10000 10000 10000
10000 10000 10000`,"max"],["Every value is the smallest allowed",`3
-10000 -10000 -10000
-10000 -10000 -10000
-10000 -10000 -10000`,`-10000 -10000 -10000
-10000 -10000 -10000
-10000 -10000 -10000`,"min"],["Largest and smallest values mixed",`3
10000 -10000 10000
-10000 10000 -10000
10000 10000 -10000`,`10000 -10000 10000
-10000 10000 -10000
10000 10000 -10000`,"max"],["Values very close to zero",`3
0.01 -0.01 0
0 0.02 -0.02
-0.01 0 0.01`,`0.01 -0.01 0
0 0.02 -0.02
-0.01 0 0.01`,"min"],["A single cell",`1
-10000`,"-10000","one"],["Negative values, zeros and positive values",`3
-4.5 7.5 0
0 3.5 -2.5
5.5 0 -8.5`,`-4.5 7.5 0
0 3.5 -2.5
5.5 0 -8.5`,"neg"],["Only zeros",`3
0 0 0
0 0 0
0 0 0`,`0 0 0
0 0 0
0 0 0`,"zero"],["A row and a column of zeros",`3
5.5 0 -2.5
0 0 0
-3.5 0 4.5`,`5.5 0 -2.5
0 0 0
-3.5 0 4.5`,"zero"],["Everything on one line","3 2 4 -3 1 0 -5 6 2 3",`2 4 -3
1 0 -5
6 2 3`,"layout"],["One value on each line",`3
2
4
-3
1
0
-5
6
2
3`,`2 4 -3
1 0 -5
6 2 3`,"layout"],["The same numbers, written in unusual ways",`+3
+2. 4. -3.0
1. +0. -5.0
6 2 3`,`2 4 -3
1 0 -5
6 2 3`,"odd"],["Text where a number should be",`3
2 4 -3
1 0 -5
6 2 hello`,0,"bad"],["Almost a number",`3
2 4 -3
1 --1.5 -5
6 2 3`,0,"bad"],["A number just below the limits",`3
-10000.01 4 -3
1 0 -5
6 2 3`,0,"out"],["A number just above the limits",`3
2 4 -3
1 0 -5
6 2 10000.01`,0,"out"],["The size is just below its limits","0",0,"out"],["A negative size","-2",0,"out"],["The size is just above its limits",`101
⟦i,10201,0,9,423,101⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3
2 4 -3
1 0 -5
6 2`,0,"miss"],["A number too large for a float",`3
2 4 -3
1 0 -5
6 2 1e400`,0,"over"],["nan, which stands for “not a number”",`3
2 4 -3
1 0 -5
6 2 nan`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000
2 4 -3
1 0 -5
6 2 3`,0,"over"]],big:{tpl:`{n}
⟦d,{nn},-10000,10000,423,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTUwLjUsMzAuMSw0NTIuMFs6InlwIixdODAzMDQsODUxMDEsMzg1Mls6InNwZXRzIiwiLmxsYSBtZWh0IHNkbG9oIHN3b3IgZm8gdHNpbCBlaFQgLnNsbGVjILLCbiBlaHQgZm8gaGNhZSByb2YgcGV0cyBlbm8gZWthdCBnbml0bmlycCBkbmEgZ25pZGFlUiI6InlodyIsIimywm4oTyI6ImVjYXBzIiwiKbLCbihPIjoiZW1pdCIsIm5cKXdvcioodG5pcnAgICAgblw6YSBuaSB3b3Igcm9mblxuXF0pbihlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgPSBhblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOilzbXVuIG5pIHYgcm9mIDQqKjAxID08IHYgPTwgNCoqMDEtKGxsYSB0b24gZmluXCkiXGdub3J3IHNpIGV6aXMgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiAqIG4gPT0gKXNtdW4obmVsIGRuYSAwMDEgPTwgbiA9PCAxKCB0b24gZmluXCkpXTEgKyBuICogbjoxW2F0YWQgLHRhb2xmKHBhbSh0c2lsID0gc211bm5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInRzaWwgYSBuaSBzd29yIGVodCBlcm90UyI6InQie1s6InRzaWwiew=="},431:{x:"Print the chosen region in row-major order. M is the main diagonal and A the other diagonal. U and L select cells strictly above or below the named diagonal.",in:"One square integer matrix A. Next line gives one region code.",out:"For `ALL` print the matrix. Otherwise print one list, or `EMPTY`.",lim:"1 ≤ n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴. Allowed codes are `ALL`, M, MU, ML, A, AU, AL.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
nums = list(map(int, data[1:n * n + 1]))
code = data[n * n + 1]
if not (1 <= n <= 100 and code in ("ALL", "M", "MU", "ML", "A", "AU", "AL")):
    raise ValueError("n or the code is wrong")
if min(nums) < -10**4 or max(nums) > 10**4:
    raise ValueError("a number is out of range")
a = [nums[i * n:(i + 1) * n] for i in range(n)]
`,t:[["No cells belong to this region",`1
0
MU`,"EMPTY"],["Main diagonal",`2
3 3
1 1
M`,"3 1"],["Below secondary",`3
2 4 -3
1 0 -5
6 2 3
AL`,"-5 2 3"],["All rows and columns",`1
1
ALL`,"1"],["Main diagonal only",`1
-1
M`,"-1"],["Secondary diagonal only",`2
0 0
0 0
A`,"0 0"],["Strictly above the main diagonal",`2
1 2
3 4
MU`,"2"],["Strictly below the main diagonal",`2
4 3
2 1
ML`,"2"],["Strictly above the secondary diagonal",`2
1 -2
-2 1
AU`,"1"],["Strictly below the secondary diagonal",`2
6 28
496 0
AL`,"0"],["Secondary diagonal only",`3
2 3 5
7 11 13
0 -1 4
A`,"5 11 0"],["Main diagonal only",`3
8 1 6
3 5 7
4 9 2
M`,"8 5 2"],["All rows and columns",`2
-10000 10000
10000 -10000
ALL`,`-10000 10000
10000 -10000`],["All rows and columns",`3
1 2 3
4 5 6
7 8 9
ALL`,`1 2 3
4 5 6
7 8 9`],["Main diagonal only",`3
1 2 3
4 5 6
7 8 9
M`,"1 5 9"],["Strictly above the main diagonal",`3
1 2 3
4 5 6
7 8 9
MU`,"2 3 6"],["Strictly below the main diagonal",`3
1 2 3
4 5 6
7 8 9
ML`,"4 7 8"],["Secondary diagonal only",`3
1 2 3
4 5 6
7 8 9
A`,"3 5 7"],["Strictly above the secondary diagonal",`3
1 2 3
4 5 6
7 8 9
AU`,"1 2 4"],["Strictly below the secondary diagonal",`3
1 2 3
4 5 6
7 8 9
AL`,"6 8 9"],["Every value is negative",`3
-4 -9 -2
-7 -1 -8
-3 -6 -5
MU`,"-9 -2 -8","neg"],["Every value is the largest allowed",`3
10000 10000 10000
10000 10000 10000
10000 10000 10000
M`,"10000 10000 10000","max"],["Every value is the smallest allowed",`3
-10000 -10000 -10000
-10000 -10000 -10000
-10000 -10000 -10000
AL`,"-10000 -10000 -10000","min"],["Largest and smallest values mixed",`3
10000 -10000 10000
-10000 10000 -10000
10000 10000 -10000
M`,"10000 10000 -10000","max"],["A single cell",`1
-10000
ALL`,"-10000","one"],["Below the main diagonal",`3
-1 2 -3
-4 5 -6
-7 8 -9
ML`,"-4 -7 8","neg"],["Zeros and negative values, code M",`3
-4 7 0
3 0 -2
5 0 -8
M`,"-4 0 -8","zero"],["Zeros and negative values, code ALL",`2
0 -5
3 0
ALL`,`0 -5
3 0`,"zero"],["Zeros and negative values, code AU",`3
0 -7 4
-3 2 5
6 1 8
AU`,"0 -7 -3","zero"],["Negative values, zeros and positive values",`3
-4 7 0
0 3 -2
5 0 -8
MU`,"7 0 -2","neg"],["Only zeros",`3
0 0 0
0 0 0
0 0 0
ML`,"0 0 0","zero"],["A row and a column of zeros",`3
5 0 -2
0 0 0
-3 0 4
ML`,"0 -3 0","zero"],["A single zero",`1
0
ML`,"EMPTY","zero"],["Everything on one line","3 2 4 -3 1 0 -5 6 2 3 AL","-5 2 3","layout"],["One value on each line",`3
2
4
-3
1
0
-5
6
2
3
AL`,"-5 2 3","layout"],["The same numbers, written in unusual ways",`+3
002 +04 -03
001 +0 -05
6 2 3
AL`,"-5 2 3","odd"],["Text where a number should be",`3
2 4 -3
1 0 -5
6 2 ?
AL`,0,"bad"],["Almost a number",`3
2 4 -3
1 5a -5
6 2 3
AL`,0,"bad"],["A number just below the limits",`3
-10001 4 -3
1 0 -5
6 2 3
AL`,0,"out"],["A number just above the limits",`3
2 4 -3
1 0 -5
6 2 10001
AL`,0,"out"],["The size is just below its limits",`0
AL`,0,"out"],["A negative size",`-2
AL`,0,"out"],["The size is just above its limits",`101
⟦i,10201,0,9,424,101⟧
AL`,0,"out"],["There is no such code",`3
2 4 -3
1 0 -5
6 2 3
LU`,0,"out"],["A code in small letters",`3
2 4 -3
1 0 -5
6 2 3
mu`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3
2 4 -3
1 0 -5
6 2
AL`,0,"miss"],["The last line is missing",`3
2 4 -3
1 0 -5
6 2 3`,0,"miss"],["A number with 31 digits",`3
2 4 -3
1 0 -5
6 2 1000000000000000000000000000000
AL`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000
2 4 -3
1 0 -5
6 2 3
AL`,0,"over"]],big:{tpl:`{n}
⟦i,{nn},-10000,10000,424,{n}⟧
AU`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTMxLjQsMjI4LjAsNTAyLjBbOiJ5cCIsXTgxMjA4LDgxMTAyLDg2MDVbOiJzcGV0cyIsIi5zZWlydG5lIDIvKTEgkojiIG4obiB0c29tIHRhIHNkbG9oIHRzaWwgZWhUIC5oY2FlIHJvZiBzbm9pdGFyZXBvIGZvIHJlYm11biBkZXhpZiBhIGh0aXcgLGVjbm8gc2xsZWMgssJuIGVodCBmbyBoY2FlIHN0aXNpdiB0SSI6InlodyIsIimywm4oTyI6ImVjYXBzIiwiKbLCbihPIjoiZW1pdCIsIm5cKSldIlxZVFBNRSJcWyBybyBkbnVvZigqKHRuaXJwICAgIG5cKV1qW11pW2EoZG5lcHBhLmRudW9mICAgICAgICAgICAgICAgIG5cOiJcTCJcID09IF06MVtlZG9jIGRuYSAwID4gcyBybyAiXFUiXCA9PSBdOjFbZWRvYyBkbmEgMCA8IHMgcm8gMSA9PSApZWRvYyhuZWwgZG5hIDAgPT0gcyBmaSAgICAgICAgICAgIG5cKWogLGkoZWRpcyA9IHMgICAgICAgICAgICBuXDopbihlZ25hciBuaSBqIHJvZiAgICAgICAgblw6KW4oZWduYXIgbmkgaSByb2YgICAgblxdWyA9IGRudW9mICAgIG5cOmVzbGVuXCl3b3IqKHRuaXJwICAgICAgICBuXDphIG5pIHdvciByb2YgICAgblw6IlxMTEEiXCA9PSBlZG9jIGZpblxuXG5cKTEgLSBuKCAtIGogKyBpIGVzbGUgIlxNIlwgPT0gXTBbZWRvYyBmaSBqIC0gaSBucnV0ZXIgICAgblw6KWogLGkoZWRpcyBmZWRuXC50aSB3b2xlYiBldml0aXNvcCAsdGkgZXZvYmEgZXZpdGFnZW4gLHRpIG5vIDAgOmxhbm9nYWlkIGEgbW9yZiBzaSBsbGVjIGEgcmFmIHdvSCAjblxuXG5cXSluKGVnbmFyIG5pIGkgcm9mIF1uICogKTEgKyBpKDpuICogaVtzbXVuWyA9IGFuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6NCoqMDEgPiApc211bih4YW0gcm8gNCoqMDEtIDwgKXNtdW4obmltIGZpblwpIlxnbm9ydyBzaSBlZG9jIGVodCBybyBuIlwocm9yckVldWxhViBlc2lhciAgICBuXDopKSJcTEEiXCAsIlxVQSJcICwiXEEiXCAsIlxMTSJcICwiXFVNIlwgLCJcTSJcICwiXExMQSJcKCBuaSBlZG9jIGRuYSAwMDEgPTwgbiA9PCAxKCB0b24gZmluXF0xICsgbiAqIG5bYXRhZCA9IGVkb2NuXCkpXTEgKyBuICogbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IHNtdW5uXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJsYW5vZ2FpZCBlaHQgbW9yZiBzaSBsbGVjIGhjYWUgcmFmIHdvaCBlcnVzYWVNIjoidCJ7WzoidHNpbCJ7"},432:{x:"Print the chosen region in row-major order. M is the main diagonal and A the other diagonal. U and L select cells strictly above or below the named diagonal.",in:"One square decimal matrix A. Next line gives one region code.",out:"For `ALL` print the matrix. Otherwise print one list, or `EMPTY`.",lim:"1 ≤ n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴. Allowed codes are `ALL`, M, MU, ML, A, AU, AL.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
nums = list(map(float, data[1:n * n + 1]))
code = data[n * n + 1]
if not (1 <= n <= 100 and code in ("ALL", "M", "MU", "ML", "A", "AU", "AL")):
    raise ValueError("n or the code is wrong")
if not all(-10**4 <= v <= 10**4 for v in nums):
    raise ValueError("a number is out of range")
a = [nums[i * n:(i + 1) * n] for i in range(n)]
`,real:1e-6,t:[["A single cell belongs to one row and one column",`1
0
A`,"0"],["Above secondary",`2
1.5 -2
-2 1.5
AU`,"1.5"],["Below main",`3
2 4 -3
1 0 -5
6 2 3
ML`,"1 6 2"],["All rows and columns",`1
1
ALL`,"1"],["Main diagonal only",`1
-1
M`,"-1"],["Secondary diagonal only",`2
0 0
0 0
A`,"0 0"],["Strictly above the main diagonal",`2
1 2
3 4
MU`,"2"],["Strictly below the main diagonal",`2
4 3
2 1
ML`,"2"],["Strictly above the secondary diagonal",`2
1 -2
-2 1
AU`,"1"],["Strictly below the secondary diagonal",`2
0.5 -0.5
1.49 -1.51
AL`,"-1.51"],["Secondary diagonal only",`3
2 3 5
7 11 13
0 -1 4
A`,"5 11 0"],["Main diagonal only",`3
8 1 6
3 5 7
4 9 2
M`,"8 5 2"],["All rows and columns",`2
-10000 10000
10000 -10000
ALL`,`-10000 10000
10000 -10000`],["All rows and columns",`3
1 2 3
4 5 6
7 8 9
ALL`,`1 2 3
4 5 6
7 8 9`],["Main diagonal only",`3
1 2 3
4 5 6
7 8 9
M`,"1 5 9"],["Strictly above the main diagonal",`3
1 2 3
4 5 6
7 8 9
MU`,"2 3 6"],["Strictly below the main diagonal",`3
1 2 3
4 5 6
7 8 9
ML`,"4 7 8"],["Secondary diagonal only",`3
1 2 3
4 5 6
7 8 9
A`,"3 5 7"],["Strictly above the secondary diagonal",`3
1 2 3
4 5 6
7 8 9
AU`,"1 2 4"],["Strictly below the secondary diagonal",`3
1 2 3
4 5 6
7 8 9
AL`,"6 8 9"],["Every value is negative",`3
-4 -9 -2
-7.5 -1 -8
-3 -6 -5
MU`,"-9 -2 -8","neg"],["Every value is the largest allowed",`3
10000 10000 10000
10000 10000 10000
10000 10000 10000
M`,"10000 10000 10000","max"],["Every value is the smallest allowed",`3
-10000 -10000 -10000
-10000 -10000 -10000
-10000 -10000 -10000
AL`,"-10000 -10000 -10000","min"],["Largest and smallest values mixed",`3
10000 -10000 10000
-10000 10000 -10000
10000 10000 -10000
M`,"10000 10000 -10000","max"],["Values very close to zero",`3
0.01 -0.01 0
0 0.02 -0.02
-0.01 0 0.01
AL`,"-0.02 0 0.01","min"],["A single cell",`1
-10000
ALL`,"-10000","one"],["Below the main diagonal",`3
-1 2 -3
-4 5 -6
-7 8 -9
ML`,"-4 -7 8","neg"],["Zeros and negative values, code M",`3
-4 7 0
3 0 -2
5 0 -8
M`,"-4 0 -8","zero"],["Zeros and negative values, code ALL",`2
0 -5
3 0
ALL`,`0 -5
3 0`,"zero"],["Zeros and negative values, code AU",`3
0 -7 4
-3 2 5
6 1 8
AU`,"0 -7 -3","zero"],["Negative values, zeros and positive values",`3
-4.5 7.5 0
0 3.5 -2.5
5.5 0 -8.5
MU`,"7.5 0 -2.5","neg"],["Only zeros",`3
0 0 0
0 0 0
0 0 0
ML`,"0 0 0","zero"],["A row and a column of zeros",`3
5.5 0 -2.5
0 0 0
-3.5 0 4.5
ML`,"0 -3.5 0","zero"],["A single zero",`1
0
ML`,"EMPTY","zero"],["Everything on one line","3 2 4 -3 1 0 -5 6 2 3 ML","1 6 2","layout"],["One value on each line",`3
2
4
-3
1
0
-5
6
2
3
ML`,"1 6 2","layout"],["The same numbers, written in unusual ways",`+3
+2. 4. -3.0
1. +0. -5.0
6 2 3
ML`,"1 6 2","odd"],["Text where a number should be",`3
2 4 -3
1 0 -5
6 2 ten
ML`,0,"bad"],["Almost a number",`3
2 4 -3
1 0.5. -5
6 2 3
ML`,0,"bad"],["A number just below the limits",`3
-10000.01 4 -3
1 0 -5
6 2 3
ML`,0,"out"],["A number just above the limits",`3
2 4 -3
1 0 -5
6 2 10000.01
ML`,0,"out"],["The size is just below its limits",`0
ML`,0,"out"],["A negative size",`-2
ML`,0,"out"],["The size is just above its limits",`101
⟦i,10201,0,9,425,101⟧
ML`,0,"out"],["There is no such code",`3
2 4 -3
1 0 -5
6 2 3
LU`,0,"out"],["A code in small letters",`3
2 4 -3
1 0 -5
6 2 3
mu`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3
2 4 -3
1 0 -5
6 2
ML`,0,"miss"],["The last line is missing",`3
2 4 -3
1 0 -5
6 2 3`,0,"miss"],["A number too large for a float",`3
2 4 -3
1 0 -5
6 2 1e400
ML`,0,"over"],["nan, which stands for “not a number”",`3
2 4 -3
1 0 -5
6 2 nan
ML`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000
2 4 -3
1 0 -5
6 2 3
ML`,0,"over"]],big:{tpl:`{n}
⟦d,{nn},-10000,10000,425,{n}⟧
AU`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTYyLjYsMy4xLDkxMy4wWzoieXAiLF04MTIwOCw4MTEwMiw4NjA1Wzoic3BldHMiLCIuc2VpcnRuZSAyLykxIJKI4iBuKG4gdHNvbSB0YSBzZGxvaCB0c2lsIGVoVCAuaGNhZSByb2Ygc25vaXRhcmVwbyBmbyByZWJtdW4gZGV4aWYgYSBodGl3ICxlY25vIHNsbGVjILLCbiBlaHQgZm8gaGNhZSBzdGlzaXYgdEkiOiJ5aHciLCIpssJuKE8iOiJlY2FwcyIsIimywm4oTyI6ImVtaXQiLCJuXCkpXSJcWVRQTUUiXFsgcm8gZG51b2YoKih0bmlycCAgICBuXCldaltdaVthKGRuZXBwYS5kbnVvZiAgICAgICAgICAgICAgICBuXDoiXEwiXCA9PSBdOjFbZWRvYyBkbmEgMCA+IHMgcm8gIlxVIlwgPT0gXToxW2Vkb2MgZG5hIDAgPCBzIHJvIDEgPT0gKWVkb2MobmVsIGRuYSAwID09IHMgZmkgICAgICAgICAgICBuXClqICxpKGVkaXMgPSBzICAgICAgICAgICAgblw6KW4oZWduYXIgbmkgaiByb2YgICAgICAgIG5cOiluKGVnbmFyIG5pIGkgcm9mICAgIG5cXVsgPSBkbnVvZiAgICBuXDplc2xlblwpd29yKih0bmlycCAgICAgICAgblw6YSBuaSB3b3Igcm9mICAgIG5cOiJcTExBIlwgPT0gZWRvYyBmaW5cblxuXCkxIC0gbiggLSBqICsgaSBlc2xlICJcTSJcID09IF0wW2Vkb2MgZmkgaiAtIGkgbnJ1dGVyICAgIG5cOilqICxpKGVkaXMgZmVkblwudGkgd29sZWIgZXZpdGlzb3AgLHRpIGV2b2JhIGV2aXRhZ2VuICx0aSBubyAwIDpsYW5vZ2FpZCBhIG1vcmYgc2kgbGxlYyBhIHJhZiB3b0ggI25cblxuXF0pbihlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgPSBhblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOilzbXVuIG5pIHYgcm9mIDQqKjAxID08IHYgPTwgNCoqMDEtKGxsYSB0b24gZmluXCkiXGdub3J3IHNpIGVkb2MgZWh0IHJvIG4iXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOikpIlxMQSJcICwiXFVBIlwgLCJcQSJcICwiXExNIlwgLCJcVU0iXCAsIlxNIlwgLCJcTExBIlwoIG5pIGVkb2MgZG5hIDAwMSA9PCBuID08IDEoIHRvbiBmaW5cXTEgKyBuICogblthdGFkID0gZWRvY25cKSldMSArIG4gKiBuOjFbYXRhZCAsdGFvbGYocGFtKHRzaWwgPSBzbXVublwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwibGFub2dhaWQgZWh0IG1vcmYgc2kgbGxlYyBoY2FlIHJhZiB3b2ggZXJ1c2FlTSI6InQie1s6InRzaWwiew=="},433:{x:"Find the largest entry.",in:"One square decimal matrix A.",out:"Print the value.",lim:"1 ≤ n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
nums = list(map(float, data[1:n * n + 1]))
if not (1 <= n <= 100 and len(nums) == n * n):
    raise ValueError("the size is wrong")
if not all(-10**4 <= v <= 10**4 for v in nums):
    raise ValueError("a number is out of range")
a = [nums[i * n:(i + 1) * n] for i in range(n)]
`,real:1e-6,t:[["A single cell belongs to one row and one column",`1
0`,"0","zero"],["Symmetric",`2
1.5 -2
-2 1.5`,"1.5"],["Positive and negative values occur together",`3
2 4 -3
1 0 -5
6 2 3`,"6"],["One positive entry",`1
1`,"1"],["One negative entry",`1
-1`,"-1"],["All cells are zero",`2
0 0
0 0`,"0"],["Increasing along both axes",`2
1 2
3 4`,"4"],["Reverse order",`2
4 3
2 1`,"4"],["Symmetric mixed signs",`2
1 -2
-2 1`,"1"],["Includes 0.5 and −0.5",`2
0.5 -0.5
1.49 -1.51`,"1.49"],["Prime-rich square",`3
2 3 5
7 11 13
0 -1 4`,"13"],["All row, column and main diagonal sums match",`3
8 1 6
3 5 7
4 9 2`,"9"],["Both value limits occur in the matrix",`2
-10000 10000
10000 -10000`,"10000"],["Every value is negative",`3
-4 -9 -2
-7.5 -1 -8
-3 -6 -5`,"-1","neg"],["Every value is the largest allowed",`3
10000 10000 10000
10000 10000 10000
10000 10000 10000`,"10000","max"],["Every value is the smallest allowed",`3
-10000 -10000 -10000
-10000 -10000 -10000
-10000 -10000 -10000`,"-10000","min"],["Largest and smallest values mixed",`3
10000 -10000 10000
-10000 10000 -10000
10000 10000 -10000`,"10000","max"],["Values very close to zero",`3
0.01 -0.01 0
0 0.02 -0.02
-0.01 0 0.01`,"0.02","min"],["A single cell",`1
-10000`,"-10000","one"],["Negative values, zeros and positive values",`3
-4.5 7.5 0
0 3.5 -2.5
5.5 0 -8.5`,"7.5","neg"],["Only zeros",`3
0 0 0
0 0 0
0 0 0`,"0","zero"],["A row and a column of zeros",`3
5.5 0 -2.5
0 0 0
-3.5 0 4.5`,"5.5","zero"],["Everything on one line","3 2 4 -3 1 0 -5 6 2 3","6","layout"],["One value on each line",`3
2
4
-3
1
0
-5
6
2
3`,"6","layout"],["The same numbers, written in unusual ways",`+3
+2. 4. -3.0
1. +0. -5.0
6 2 3`,"6","odd"],["Text where a number should be",`3
2 4 -3
1 0 -5
6 2 abc`,0,"bad"],["Almost a number",`3
2 4 -3
1 1.2.3 -5
6 2 3`,0,"bad"],["A number just below the limits",`3
-10000.01 4 -3
1 0 -5
6 2 3`,0,"out"],["A number just above the limits",`3
2 4 -3
1 0 -5
6 2 10000.01`,0,"out"],["The size is just below its limits","0",0,"out"],["A negative size","-2",0,"out"],["The size is just above its limits",`101
⟦i,10201,0,9,426,101⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3
2 4 -3
1 0 -5
6 2`,0,"miss"],["A number too large for a float",`3
2 4 -3
1 0 -5
6 2 1e400`,0,"over"],["nan, which stands for “not a number”",`3
2 4 -3
1 0 -5
6 2 nan`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000
2 4 -3
1 0 -5
6 2 3`,0,"over"]],big:{tpl:`{n}
⟦d,{nn},-10000,10000,426,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTUwLjIsMTUuMCw2MjEuMFs6InlwIixdNTIzMDUsMjc2MjEsMDIyM1s6InNwZXRzIiwiLnNyZWJtdW4gd2VmIGEgeWxubyBzcGVlayB0aSAseGlydGFtIGVodCBzZWRpc2VCIC5oY2FlIHJvZiBzbm9pdGFyZXBvIGZvIHJlYm11biBkZXhpZiBhIGh0aXcgLGVjbm8gc2xsZWMgssJuIGVodCBmbyBoY2FlIHN0aXNpdiB0SSI6InlodyIsIikxKE8iOiJlY2FwcyIsIimywm4oTyI6ImVtaXQiLCJuXCl0c2ViKHRuaXJwblx2ID0gdHNlYiAgICAgICAgICAgIG5cOnRzZWIgPiB2IGZpICAgICAgICBuXDp3b3IgbmkgdiByb2YgICAgblw6YSBuaSB3b3Igcm9mblxdMFtdMFthID0gdHNlYm5cblxdKW4oZWduYXIgbmkgaSByb2YgXW4gKiApMSArIGkoOm4gKiBpW3NtdW5bID0gYW5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDopc211biBuaSB2IHJvZiA0KiowMSA9PCB2ID08IDQqKjAxLShsbGEgdG9uIGZpblwpIlxnbm9ydyBzaSBlemlzIGVodCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KW4gKiBuID09IClzbXVuKG5lbCBkbmEgMDAxID08IG4gPTwgMSggdG9uIGZpblwpKV0xICsgbiAqIG46MVthdGFkICx0YW9sZihwYW0odHNpbCA9IHNtdW5uXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJyYWYgb3MgdHNlZ3JhbCBlaHQgcGVlSyI6InQie1s6InRzaWwiew=="},434:{x:"Does any even entry fall strictly below 2015?",in:"One square integer matrix A.",out:"Print 1 for yes and 0 for no.",lim:"1 ≤ n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
nums = list(map(int, data[1:n * n + 1]))
if not (1 <= n <= 100 and len(nums) == n * n):
    raise ValueError("the size is wrong")
if min(nums) < -10**4 or max(nums) > 10**4:
    raise ValueError("a number is out of range")
a = [nums[i * n:(i + 1) * n] for i in range(n)]
`,t:[["Above limit",`1
2016`,"0"],["Below limit",`2
2014 2015
2015 2017`,"1"],["Nonpositive",`2
0 -1
-2 9`,"1"],["One positive entry",`1
1`,"0"],["One negative entry",`1
-1`,"0"],["Around the cutoff",`2
2014 2015
2016 2017`,"1"],["Increasing along both axes",`2
1 2
3 4`,"1"],["Reverse order",`2
4 3
2 1`,"1"],["Symmetric mixed signs",`2
1 -2
-2 1`,"1"],["Several perfect numbers",`2
6 28
496 0`,"1"],["Prime-rich square",`3
2 3 5
7 11 13
0 -1 4`,"1"],["All row, column and main diagonal sums match",`3
8 1 6
3 5 7
4 9 2`,"1"],["Both value limits occur in the matrix",`2
-10000 10000
10000 -10000`,"1"],["Every value is negative",`3
-4 -9 -2
-7 -1 -8
-3 -6 -5`,"1","neg"],["Every value is the largest allowed",`3
10000 10000 10000
10000 10000 10000
10000 10000 10000`,"0","max"],["Every value is the smallest allowed",`3
-10000 -10000 -10000
-10000 -10000 -10000
-10000 -10000 -10000`,"1","min"],["Largest and smallest values mixed",`3
10000 -10000 10000
-10000 10000 -10000
10000 10000 -10000`,"1","max"],["A single cell",`1
-10000`,"1","one"],["Negative values, zeros and positive values",`3
-4 7 0
0 3 -2
5 0 -8`,"1","neg"],["Only zeros",`3
0 0 0
0 0 0
0 0 0`,"1","zero"],["A row and a column of zeros",`3
5 0 -2
0 0 0
-3 0 4`,"1","zero"],["A single zero",`1
0`,"1","zero"],["Everything on one line","2 0 -1 -2 9","1","layout"],["One value on each line",`2
0
-1
-2
9`,"1","layout"],["The same numbers, written in unusual ways",`+2
+0 -01
-02 009`,"1","odd"],["Text where a number should be",`2
0 -1
-2 x`,0,"bad"],["Almost a number",`2
0 3.5
-2 9`,0,"bad"],["A number just below the limits",`2
-10001 -1
-2 9`,0,"out"],["A number just above the limits",`2
0 -1
-2 10001`,0,"out"],["The size is just below its limits","0",0,"out"],["A negative size","-2",0,"out"],["The size is just above its limits",`101
⟦i,10201,0,9,427,101⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`2
0 -1
-2`,0,"miss"],["A number with 31 digits",`2
0 -1
-2 -1000000000000000000000000000000`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000
0 -1
-2 9`,0,"over"]],big:{tpl:`{n}
⟦i,{nn},-10000,10000,427,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTI0Ny4wLDI4MS4wLDgzNDAuMFs6InlwIixdNTIxMDMsNTc1Nyw1MjkxWzoic3BldHMiLCIuc3JlYm11biB3ZWYgYSB5bG5vIHNwZWVrIHRpICx4aXJ0YW0gZWh0IHNlZGlzZUIgLmhjdGFtIHRzcmlmIGVodCB0YSBzcG90cyBkbmEgZWNubyB0c29tIHRhIHNsbGVjILLCbiBlaHQgZm8gaGNhZSBzdGlzaXYgdEkiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpssJuKE8iOiJlbWl0IiwiblwpKShoY3JhZXModG5pcnBuXG5cblwwIG5ydXRlciAgICBuXGVjbm8gdGEgcG90cyAjICAgICAxIG5ydXRlciAgICAgICAgICAgICAgICBuXDo1MTAyIDwgdiBkbmEgMCA9PSAyICUgdiBmaSAgICAgICAgICAgIG5cOndvciBuaSB2IHJvZiAgICAgICAgblw6YSBuaSB3b3Igcm9mICAgIG5cOikoaGNyYWVzIGZlZG5cblxuXF0pbihlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgPSBhblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjQqKjAxID4gKXNtdW4oeGFtIHJvIDQqKjAxLSA8IClzbXVuKG5pbSBmaW5cKSJcZ25vcncgc2kgZXppcyBlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiluICogbiA9PSApc211bihuZWwgZG5hIDAwMSA9PCBuID08IDEoIHRvbiBmaW5cKSldMSArIG4gKiBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gc211bm5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsImhjdGFtIHRzcmlmIGVodCB0YSBwb3RTIjoidCJ7WzoidHNpbCJ7"},435:{x:"Count all prime entries.",in:"One square integer matrix A.",out:"Print the count.",lim:"1 ≤ n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
nums = list(map(int, data[1:n * n + 1]))
if not (1 <= n <= 100 and len(nums) == n * n):
    raise ValueError("the size is wrong")
if min(nums) < -10**4 or max(nums) > 10**4:
    raise ValueError("a number is out of range")
a = [nums[i * n:(i + 1) * n] for i in range(n)]
`,t:[["No prime appears in the input",`1
1`,"0"],["Repeated prime",`2
2 2
4 1`,"2"],["Positive and negative values occur together",`3
2 4 -3
1 0 -5
6 2 3`,"3"],["One negative entry",`1
-1`,"0"],["All cells are zero",`2
0 0
0 0`,"0"],["Increasing along both axes",`2
1 2
3 4`,"2"],["Reverse order",`2
4 3
2 1`,"2"],["Symmetric mixed signs",`2
1 -2
-2 1`,"0"],["Several perfect numbers",`2
6 28
496 0`,"0"],["Prime-rich square",`3
2 3 5
7 11 13
0 -1 4`,"6"],["All row, column and main diagonal sums match",`3
8 1 6
3 5 7
4 9 2`,"4"],["Both value limits occur in the matrix",`2
-10000 10000
10000 -10000`,"0"],["Every value is negative",`3
-4 -9 -2
-7 -1 -8
-3 -6 -5`,"0","neg"],["Every value is the largest allowed",`3
10000 10000 10000
10000 10000 10000
10000 10000 10000`,"0","max"],["Every value is the smallest allowed",`3
-10000 -10000 -10000
-10000 -10000 -10000
-10000 -10000 -10000`,"0","min"],["Largest and smallest values mixed",`3
10000 -10000 10000
-10000 10000 -10000
10000 10000 -10000`,"0","max"],["A single cell",`1
-10000`,"0","one"],["Negative values, zeros and positive values",`3
-4 7 0
0 3 -2
5 0 -8`,"3","neg"],["Only zeros",`3
0 0 0
0 0 0
0 0 0`,"0","zero"],["A row and a column of zeros",`3
5 0 -2
0 0 0
-3 0 4`,"1","zero"],["A single zero",`1
0`,"0","zero"],["Everything on one line","3 2 4 -3 1 0 -5 6 2 3","3","layout"],["One value on each line",`3
2
4
-3
1
0
-5
6
2
3`,"3","layout"],["The same numbers, written in unusual ways",`+3
002 +04 -03
001 +0 -05
6 2 3`,"3","odd"],["Text where a number should be",`3
2 4 -3
1 0 -5
6 2 two`,0,"bad"],["Almost a number",`3
2 4 -3
1 1O -5
6 2 3`,0,"bad"],["A number just below the limits",`3
-10001 4 -3
1 0 -5
6 2 3`,0,"out"],["A number just above the limits",`3
2 4 -3
1 0 -5
6 2 10001`,0,"out"],["The size is just below its limits","0",0,"out"],["A negative size","-2",0,"out"],["The size is just above its limits",`101
⟦i,10201,0,9,428,101⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3
2 4 -3
1 0 -5
6 2`,0,"miss"],["A number with 31 digits",`3
2 4 -3
1 0 -5
6 2 1000000000000000000000000000000`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000
2 4 -3
1 0 -5
6 2 3`,0,"over"]],big:{tpl:`{n}
⟦i,{nn},-10000,10000,428,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwxOiJmZXIiLF19XTcuMSw1MzQuMCw3NjEuMFs6InlwIixdODIyMTcsMDAxODEsOTU3NFs6InNwZXRzIiwiLnNldWxhdiAxICsgViBzZGxvaCBldmVpcyBlaFQgLnB1LWtvb2wgZW5vIHNla2F0IHlydG5lIG5hIGduaXRzZXQgLHRhaHQgcmV0ZkEgLrSB4jAxID0gViByb2YgMDAwLDcxIDplY25vIHNyZWJtdW4gViBnb2wgZ29sIFYgdHVvYmEgdHVvIHNlc3NvcmMgZXZlaXMgZWhUIC55cnRuZSB0c2VncmFsIGVodCBzaSBWIjoieWh3IiwiKVYoTyI6ImVjYXBzIiwiKbLCbiArIFYgZ29sIGdvbCBWKE8iOiJlbWl0IiwiblwpdG51b2ModG5pcnBuXDEgPSsgdG51b2MgICAgICAgICAgICBuXDopdihlbWlycF9zaSBmaSAgICAgICAgblw6d29yIG5pIHYgcm9mICAgIG5cOmEgbmkgd29yIHJvZm5cMCA9IHRudW9jblxuXG5cXXZbZXZlaXMgZG5hIDEgPiB2IG5ydXRlciAgICBuXDopdihlbWlycF9zaSBmZWRuXG5cblwpKWQgLDEgKyBwb3QgLGQgKiBkKGVnbmFyKG5lbCAqIF1lc2xhRlsgPSBdZDo6ZCAqIGRbZXZlaXMgICAgICAgIG5cOl1kW2V2ZWlzIGZpICAgIG5cOikxICsgKTUuMCAqKiBwb3QodG5pICwyKGVnbmFyIG5pIGQgcm9mblwpMSAtIHBvdCggKiBdZXVyVFsgKyBdZXNsYUYgLGVzbGFGWyA9IGV2ZWlzblwpMSAsKSlhICx4YW0ocGFtKHhhbSh4YW0gPSBwb3RuXC55cnRuZSB0c2VncmFsIGVodCBvdCBwdSAsZW1pcnAgaGNhZSBmbyBzZWxwaXRsdW0gZWh0IHR1byBzc29yYyA6c2VuZWh0c290YXJFIGZvIGV2ZWlTICNuXG5cXSluKGVnbmFyIG5pIGkgcm9mIF1uICogKTEgKyBpKDpuICogaVtzbXVuWyA9IGFuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6NCoqMDEgPiApc211bih4YW0gcm8gNCoqMDEtIDwgKXNtdW4obmltIGZpblwpIlxnbm9ydyBzaSBlemlzIGVodCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KW4gKiBuID09IClzbXVuKG5lbCBkbmEgMDAxID08IG4gPTwgMSggdG9uIGZpblwpKV0xICsgbiAqIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBzbXVublwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwiZXZlaXMgYSBodGl3IHRzcmlmIHNlbWlycCBsbGEgZG5pRiI6InQieyx9XTUwLjQsNDkuMCw3Mi4wWzoieXAiLF03NTcyOTEsMjIyMDUsMjI0MzFbOiJzcGV0cyIsIi60geIwMSA9IFYgcm9mIDAwMSBvdCBwdSA6c25vaXNpdmlkIFaaiOIgdHNvbSB0YSBzZWthdCB5cnRuZSBlbm8gZ25pdHNlVCAueXJ0bmUgdHNlZ3JhbCBlaHQgc2kgViI6InlodyIsIikxKE8iOiJlY2FwcyIsIilWmojiILfCILLCbihPIjoiZW1pdCIsIm5cKXRudW9jKHRuaXJwblwxID0rIHRudW9jICAgICAgICAgICAgblw6KXYoZW1pcnBfc2kgZmkgICAgICAgIG5cOndvciBuaSB2IHJvZiAgICBuXDphIG5pIHdvciByb2ZuXDAgPSB0bnVvY25cblxuXGV1clQgbnJ1dGVyICAgIG5cMSA9KyBkICAgICAgICBuXGVzbGFGIG5ydXRlciAgICAgICAgICAgIG5cOjAgPT0gZCAlIHYgZmkgICAgICAgIG5cdGkgd29sZWIgcmVudHJhcCBhIHNhaCB0b29yIGVodCBldm9iYSByb3NpdmlkIGEgIyAgICAgICAgOnYgPTwgZCAqIGQgZWxpaHcgICAgblwyID0gZCAgICBuXGVzbGFGIG5ydXRlciAgICAgICAgblw6MiA8IHYgZmkgICAgblw6KXYoZW1pcnBfc2kgZmVkblxuXG5cXSluKGVnbmFyIG5pIGkgcm9mIF1uICogKTEgKyBpKDpuICogaVtzbXVuWyA9IGFuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6NCoqMDEgPiApc211bih4YW0gcm8gNCoqMDEtIDwgKXNtdW4obmltIGZpblwpIlxnbm9ydyBzaSBlemlzIGVodCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KW4gKiBuID09IClzbXVuKG5lbCBkbmEgMDAxID08IG4gPTwgMSggdG9uIGZpblwpKV0xICsgbiAqIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBzbXVublwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwibm9pc2l2aWQgbGFpcnQgeWIgeXJ0bmUgaGNhZSB0c2VUIjoidCJ7WzoidHNpbCJ7"},436:{x:"Add all negative entries.",in:"One square decimal matrix A.",out:"Print the value.",lim:"1 ≤ n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
nums = list(map(float, data[1:n * n + 1]))
if not (1 <= n <= 100 and len(nums) == n * n):
    raise ValueError("the size is wrong")
if not all(-10**4 <= v <= 10**4 for v in nums):
    raise ValueError("a number is out of range")
a = [nums[i * n:(i + 1) * n] for i in range(n)]
`,real:1e-6,t:[["A single cell belongs to one row and one column",`1
0`,"0","zero"],["Symmetric",`2
1.5 -2
-2 1.5`,"-4"],["Positive and negative values occur together",`3
2 4 -3
1 0 -5
6 2 3`,"-8"],["One positive entry",`1
1`,"0"],["One negative entry",`1
-1`,"-1"],["All cells are zero",`2
0 0
0 0`,"0"],["Increasing along both axes",`2
1 2
3 4`,"0"],["Reverse order",`2
4 3
2 1`,"0"],["Symmetric mixed signs",`2
1 -2
-2 1`,"-4"],["Includes 0.5 and −0.5",`2
0.5 -0.5
1.49 -1.51`,"-2.01"],["Prime-rich square",`3
2 3 5
7 11 13
0 -1 4`,"-1"],["All row, column and main diagonal sums match",`3
8 1 6
3 5 7
4 9 2`,"0"],["Both value limits occur in the matrix",`2
-10000 10000
10000 -10000`,"-20000"],["Every value is negative",`3
-4 -9 -2
-7.5 -1 -8
-3 -6 -5`,"-45.5","neg"],["Every value is the largest allowed",`3
10000 10000 10000
10000 10000 10000
10000 10000 10000`,"0","max"],["Every value is the smallest allowed",`3
-10000 -10000 -10000
-10000 -10000 -10000
-10000 -10000 -10000`,"-90000","min"],["Largest and smallest values mixed",`3
10000 -10000 10000
-10000 10000 -10000
10000 10000 -10000`,"-40000","max"],["Values very close to zero",`3
0.01 -0.01 0
0 0.02 -0.02
-0.01 0 0.01`,"-0.04","min"],["A single cell",`1
-10000`,"-10000","one"],["Negative values, zeros and positive values",`3
-4.5 7.5 0
0 3.5 -2.5
5.5 0 -8.5`,"-15.5","neg"],["Only zeros",`3
0 0 0
0 0 0
0 0 0`,"0","zero"],["A row and a column of zeros",`3
5.5 0 -2.5
0 0 0
-3.5 0 4.5`,"-6","zero"],["Everything on one line","3 2 4 -3 1 0 -5 6 2 3","-8","layout"],["One value on each line",`3
2
4
-3
1
0
-5
6
2
3`,"-8","layout"],["The same numbers, written in unusual ways",`+3
+2. 4. -3.0
1. +0. -5.0
6 2 3`,"-8","odd"],["Text where a number should be",`3
2 4 -3
1 0 -5
6 2 hello`,0,"bad"],["Almost a number",`3
2 4 -3
1 --1.5 -5
6 2 3`,0,"bad"],["A number just below the limits",`3
-10000.01 4 -3
1 0 -5
6 2 3`,0,"out"],["A number just above the limits",`3
2 4 -3
1 0 -5
6 2 10000.01`,0,"out"],["The size is just below its limits","0",0,"out"],["A negative size","-2",0,"out"],["The size is just above its limits",`101
⟦i,10201,0,9,429,101⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3
2 4 -3
1 0 -5
6 2`,0,"miss"],["A number too large for a float",`3
2 4 -3
1 0 -5
6 2 1e400`,0,"over"],["nan, which stands for “not a number”",`3
2 4 -3
1 0 -5
6 2 nan`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000
2 4 -3
1 0 -5
6 2 3`,0,"over"]],big:{tpl:`{n}
⟦d,{nn},-10000,10000,429,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTE2LjIsMjk1LjAsMzQxLjBbOiJ5cCIsXTg1MzU1LDYyOTMxLDYwNTNbOiJzcGV0cyIsIi5zcmVibXVuIHdlZiBhIHlsbm8gc3BlZWsgdGkgLHhpcnRhbSBlaHQgc2VkaXNlQiAuaGNhZSByb2Ygc25vaXRhcmVwbyBmbyByZWJtdW4gZGV4aWYgYSBodGl3ICxlY25vIHNsbGVjILLCbiBlaHQgZm8gaGNhZSBzdGlzaXYgdEkiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpssJuKE8iOiJlbWl0IiwiblwpbGF0b3QodG5pcnBuXHYgPSsgbGF0b3QgICAgICAgICAgICBuXDowIDwgdiBmaSAgICAgICAgblw6d29yIG5pIHYgcm9mICAgIG5cOmEgbmkgd29yIHJvZm5cMCA9IGxhdG90blxuXF0pbihlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgPSBhblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOilzbXVuIG5pIHYgcm9mIDQqKjAxID08IHYgPTwgNCoqMDEtKGxsYSB0b24gZmluXCkiXGdub3J3IHNpIGV6aXMgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiAqIG4gPT0gKXNtdW4obmVsIGRuYSAwMDEgPTwgbiA9PCAxKCB0b24gZmluXCkpXTEgKyBuICogbjoxW2F0YWQgLHRhb2xmKHBhbSh0c2lsID0gc211bm5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsIndvciB5YiB3b3Igc2xsZWMgZWh0IGhndW9yaHQgb0ciOiJ0IntbOiJ0c2lsIns="},437:{x:"Sort all entries in ascending row-major order.",in:"One square decimal matrix A.",out:"Print the resulting matrix.",lim:"1 ≤ n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
nums = list(map(float, data[1:n * n + 1]))
if not (1 <= n <= 100 and len(nums) == n * n):
    raise ValueError("the size is wrong")
if not all(-10**4 <= v <= 10**4 for v in nums):
    raise ValueError("a number is out of range")
a = [nums[i * n:(i + 1) * n] for i in range(n)]
`,real:1e-6,t:[["A single cell belongs to one row and one column",`1
0`,"0","zero"],["Symmetric",`2
1.5 -2
-2 1.5`,`-2 -2
1.5 1.5`],["Positive and negative values occur together",`3
2 4 -3
1 0 -5
6 2 3`,`-5 -3 0
1 2 2
3 4 6`],["One positive entry",`1
1`,"1"],["One negative entry",`1
-1`,"-1"],["All cells are zero",`2
0 0
0 0`,`0 0
0 0`],["Increasing along both axes",`2
1 2
3 4`,`1 2
3 4`],["Reverse order",`2
4 3
2 1`,`1 2
3 4`],["Symmetric mixed signs",`2
1 -2
-2 1`,`-2 -2
1 1`],["Includes 0.5 and −0.5",`2
0.5 -0.5
1.49 -1.51`,`-1.51 -0.5
0.5 1.49`],["Prime-rich square",`3
2 3 5
7 11 13
0 -1 4`,`-1 0 2
3 4 5
7 11 13`],["All row, column and main diagonal sums match",`3
8 1 6
3 5 7
4 9 2`,`1 2 3
4 5 6
7 8 9`],["Both value limits occur in the matrix",`2
-10000 10000
10000 -10000`,`-10000 -10000
10000 10000`],["Every value is negative",`3
-4 -9 -2
-7.5 -1 -8
-3 -6 -5`,`-9 -8 -7.5
-6 -5 -4
-3 -2 -1`,"neg"],["Every value is the largest allowed",`3
10000 10000 10000
10000 10000 10000
10000 10000 10000`,`10000 10000 10000
10000 10000 10000
10000 10000 10000`,"max"],["Every value is the smallest allowed",`3
-10000 -10000 -10000
-10000 -10000 -10000
-10000 -10000 -10000`,`-10000 -10000 -10000
-10000 -10000 -10000
-10000 -10000 -10000`,"min"],["Largest and smallest values mixed",`3
10000 -10000 10000
-10000 10000 -10000
10000 10000 -10000`,`-10000 -10000 -10000
-10000 10000 10000
10000 10000 10000`,"max"],["Values very close to zero",`3
0.01 -0.01 0
0 0.02 -0.02
-0.01 0 0.01`,`-0.02 -0.01 -0.01
0 0 0
0.01 0.01 0.02`,"min"],["A single cell",`1
-10000`,"-10000","one"],["Negative values, zeros and positive values",`3
-4.5 7.5 0
0 3.5 -2.5
5.5 0 -8.5`,`-8.5 -4.5 -2.5
0 0 0
3.5 5.5 7.5`,"neg"],["Only zeros",`3
0 0 0
0 0 0
0 0 0`,`0 0 0
0 0 0
0 0 0`,"zero"],["A row and a column of zeros",`3
5.5 0 -2.5
0 0 0
-3.5 0 4.5`,`-3.5 -2.5 0
0 0 0
0 4.5 5.5`,"zero"],["Everything on one line","3 2 4 -3 1 0 -5 6 2 3",`-5 -3 0
1 2 2
3 4 6`,"layout"],["One value on each line",`3
2
4
-3
1
0
-5
6
2
3`,`-5 -3 0
1 2 2
3 4 6`,"layout"],["The same numbers, written in unusual ways",`+3
+2. 4. -3.0
1. +0. -5.0
6 2 3`,`-5 -3 0
1 2 2
3 4 6`,"odd"],["Text where a number should be",`3
2 4 -3
1 0 -5
6 2 ?`,0,"bad"],["Almost a number",`3
2 4 -3
1 3.5a -5
6 2 3`,0,"bad"],["A number just below the limits",`3
-10000.01 4 -3
1 0 -5
6 2 3`,0,"out"],["A number just above the limits",`3
2 4 -3
1 0 -5
6 2 10000.01`,0,"out"],["The size is just below its limits","0",0,"out"],["A negative size","-2",0,"out"],["The size is just above its limits",`101
⟦i,10201,0,9,430,101⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3
2 4 -3
1 0 -5
6 2`,0,"miss"],["A number too large for a float",`3
2 4 -3
1 0 -5
6 2 1e400`,0,"over"],["nan, which stands for “not a number”",`3
2 4 -3
1 0 -5
6 2 nan`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000
2 4 -3
1 0 -5
6 2 3`,0,"over"]],big:{tpl:`{n}
⟦d,{nn},-10000,10000,430,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTc4LjYsMjMuMSw1OTIuMFs6InlwIixdOTA0MDYsOTAyNTEsOTU4M1s6InNwZXRzIiwiLnNyZWJtdW4gTiBzZGxvaCB0c2lsIGVoVCAuMDAwLDAxID0gTiByb2YgMDAwLDAzMSAsc25vc2lyYXBtb2MgTiCCguJnb2wgTiB0dW9iYSBzZWthdCBtZWh0IGduaXRyb1MgLnNsbGVjIGZvIHJlYm11biBlaHQgc2kgssJuID0gTiI6InlodyIsIilOKE8iOiJlY2FwcyIsIilOIGdvbCBOKE8iOiJlbWl0IiwiblwpXW4gKiApMSArIGkoOm4gKiBpW3NsbGVjKih0bmlycCAgICBuXDopbihlZ25hciBuaSBpIHJvZm5cKXdvciBuaSB2IHJvZiBhIG5pIHdvciByb2YgdihkZXRyb3MgPSBzbGxlY25cblxdKW4oZWduYXIgbmkgaSByb2YgXW4gKiApMSArIGkoOm4gKiBpW3NtdW5bID0gYW5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDopc211biBuaSB2IHJvZiA0KiowMSA9PCB2ID08IDQqKjAxLShsbGEgdG9uIGZpblwpIlxnbm9ydyBzaSBlemlzIGVodCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KW4gKiBuID09IClzbXVuKG5lbCBkbmEgMDAxID08IG4gPTwgMSggdG9uIGZpblwpKV0xICsgbiAqIG46MVthdGFkICx0YW9sZihwYW0odHNpbCA9IHNtdW5uXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJzd29yIG90bmkgdGkgdHVjIG5laHQgLHRzaWwgZ25vbCBlbm8gdHJvUyI6InQie1s6InRzaWwiew=="},438:{x:"Sum the entries strictly above the main diagonal.",in:"One square integer matrix A.",out:"Print the value.",lim:"1 ≤ n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
nums = list(map(int, data[1:n * n + 1]))
if not (1 <= n <= 100 and len(nums) == n * n):
    raise ValueError("the size is wrong")
if min(nums) < -10**4 or max(nums) > 10**4:
    raise ValueError("a number is out of range")
a = [nums[i * n:(i + 1) * n] for i in range(n)]
`,t:[["There are no off-diagonal positions",`1
0`,"0","zero"],["Several cells have identical values",`2
3 3
1 1`,"3"],["Positive and negative values occur together",`3
2 4 -3
1 0 -5
6 2 3`,"-4"],["One positive entry",`1
1`,"0"],["One negative entry",`1
-1`,"0"],["All cells are zero",`2
0 0
0 0`,"0"],["Increasing along both axes",`2
1 2
3 4`,"2"],["Reverse order",`2
4 3
2 1`,"3"],["Symmetric mixed signs",`2
1 -2
-2 1`,"-2"],["Several perfect numbers",`2
6 28
496 0`,"28"],["Prime-rich square",`3
2 3 5
7 11 13
0 -1 4`,"21"],["All row, column and main diagonal sums match",`3
8 1 6
3 5 7
4 9 2`,"14"],["Both value limits occur in the matrix",`2
-10000 10000
10000 -10000`,"10000"],["Every value is negative",`3
-4 -9 -2
-7 -1 -8
-3 -6 -5`,"-19","neg"],["Every value is the largest allowed",`3
10000 10000 10000
10000 10000 10000
10000 10000 10000`,"30000","max"],["Every value is the smallest allowed",`3
-10000 -10000 -10000
-10000 -10000 -10000
-10000 -10000 -10000`,"-30000","min"],["Largest and smallest values mixed",`3
10000 -10000 10000
-10000 10000 -10000
10000 10000 -10000`,"-10000","max"],["A single cell",`1
-10000`,"0","one"],["Negative values, zeros and positive values",`3
-4 7 0
0 3 -2
5 0 -8`,"5","neg"],["Only zeros",`3
0 0 0
0 0 0
0 0 0`,"0","zero"],["A row and a column of zeros",`3
5 0 -2
0 0 0
-3 0 4`,"-2","zero"],["Everything on one line","3 2 4 -3 1 0 -5 6 2 3","-4","layout"],["One value on each line",`3
2
4
-3
1
0
-5
6
2
3`,"-4","layout"],["The same numbers, written in unusual ways",`+3
002 +04 -03
001 +0 -05
6 2 3`,"-4","odd"],["Text where a number should be",`3
2 4 -3
1 0 -5
6 2 five`,0,"bad"],["Almost a number",`3
2 4 -3
1 2.0 -5
6 2 3`,0,"bad"],["A number just below the limits",`3
-10001 4 -3
1 0 -5
6 2 3`,0,"out"],["A number just above the limits",`3
2 4 -3
1 0 -5
6 2 10001`,0,"out"],["The size is just below its limits","0",0,"out"],["A negative size","-2",0,"out"],["The size is just above its limits",`101
⟦i,10201,0,9,431,101⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3
2 4 -3
1 0 -5
6 2`,0,"miss"],["A number with 31 digits",`3
2 4 -3
1 0 -5
6 2 -1000000000000000000000000000000`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000
2 4 -3
1 0 -5
6 2 3`,0,"over"]],big:{tpl:`{n}
⟦i,{nn},-10000,10000,431,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTcxLjEsMjUyLjAsNjQ2MC4wWzoieXAiLF0wMTIwNCwwMTEwMSwwNjUyWzoic3BldHMiLCIuc3JlYm11biB3ZWYgYSB5bG5vIHNwZWVrIHRpICx4aXJ0YW0gZWh0IHNlZGlzZUIgLjAwMSA9IG4gcm9mIDA1OSw0ICxsYW5vZ2FpZCBlaHQgZm8gZWRpcyB0YWh0IG5vIHNsbGVjIDIvKTEgkojiIG4obiBlaHQgeWxubyBzdGlzaXYgdEkiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpssJuKE8iOiJlbWl0IiwiblwpbGF0b3QodG5pcnBuXF1qW11pW2EgPSsgbGF0b3QgICAgICAgIG5cOiluICwxICsgaShlZ25hciBuaSBqIHJvZiAgICBuXDopbihlZ25hciBuaSBpIHJvZm5cMCA9IGxhdG90blxuXF0pbihlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgPSBhblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjQqKjAxID4gKXNtdW4oeGFtIHJvIDQqKjAxLSA8IClzbXVuKG5pbSBmaW5cKSJcZ25vcncgc2kgZXppcyBlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiluICogbiA9PSApc211bihuZWwgZG5hIDAwMSA9PCBuID08IDEoIHRvbiBmaW5cKSldMSArIG4gKiBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gc211bm5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsImxhbm9nYWlkIGVodCByZXRmYSB3b3IgaGNhZSB0cmF0UyI6InQie1s6InRzaWwiew=="},439:{x:"Sum the entries strictly below the main diagonal.",in:"One square integer matrix A.",out:"Print the value.",lim:"1 ≤ n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
nums = list(map(int, data[1:n * n + 1]))
if not (1 <= n <= 100 and len(nums) == n * n):
    raise ValueError("the size is wrong")
if min(nums) < -10**4 or max(nums) > 10**4:
    raise ValueError("a number is out of range")
a = [nums[i * n:(i + 1) * n] for i in range(n)]
`,t:[["There are no off-diagonal positions",`1
0`,"0","zero"],["Several cells have identical values",`2
3 3
1 1`,"1"],["Positive and negative values occur together",`3
2 4 -3
1 0 -5
6 2 3`,"9"],["One positive entry",`1
1`,"0"],["One negative entry",`1
-1`,"0"],["All cells are zero",`2
0 0
0 0`,"0"],["Increasing along both axes",`2
1 2
3 4`,"3"],["Reverse order",`2
4 3
2 1`,"2"],["Symmetric mixed signs",`2
1 -2
-2 1`,"-2"],["Several perfect numbers",`2
6 28
496 0`,"496"],["Prime-rich square",`3
2 3 5
7 11 13
0 -1 4`,"6"],["All row, column and main diagonal sums match",`3
8 1 6
3 5 7
4 9 2`,"16"],["Both value limits occur in the matrix",`2
-10000 10000
10000 -10000`,"10000"],["Every value is negative",`3
-4 -9 -2
-7 -1 -8
-3 -6 -5`,"-16","neg"],["Every value is the largest allowed",`3
10000 10000 10000
10000 10000 10000
10000 10000 10000`,"30000","max"],["Every value is the smallest allowed",`3
-10000 -10000 -10000
-10000 -10000 -10000
-10000 -10000 -10000`,"-30000","min"],["Largest and smallest values mixed",`3
10000 -10000 10000
-10000 10000 -10000
10000 10000 -10000`,"10000","max"],["A single cell",`1
-10000`,"0","one"],["Negative values, zeros and positive values",`3
-4 7 0
0 3 -2
5 0 -8`,"5","neg"],["Only zeros",`3
0 0 0
0 0 0
0 0 0`,"0","zero"],["A row and a column of zeros",`3
5 0 -2
0 0 0
-3 0 4`,"-3","zero"],["Everything on one line","3 2 4 -3 1 0 -5 6 2 3","9","layout"],["One value on each line",`3
2
4
-3
1
0
-5
6
2
3`,"9","layout"],["The same numbers, written in unusual ways",`+3
002 +04 -03
001 +0 -05
6 2 3`,"9","odd"],["Text where a number should be",`3
2 4 -3
1 0 -5
6 2 abc`,0,"bad"],["Almost a number",`3
2 4 -3
1 12x -5
6 2 3`,0,"bad"],["A number just below the limits",`3
-10001 4 -3
1 0 -5
6 2 3`,0,"out"],["A number just above the limits",`3
2 4 -3
1 0 -5
6 2 10001`,0,"out"],["The size is just below its limits","0",0,"out"],["A negative size","-2",0,"out"],["The size is just above its limits",`101
⟦i,10201,0,9,432,101⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3
2 4 -3
1 0 -5
6 2`,0,"miss"],["A number with 31 digits",`3
2 4 -3
1 0 -5
6 2 1000000000000000000000000000000`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000
2 4 -3
1 0 -5
6 2 3`,0,"over"]],big:{tpl:`{n}
⟦i,{nn},-10000,10000,432,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTIwLjEsNzQyLjAsMzM2MC4wWzoieXAiLF0wMTIwNCwwMTEwMSwwNjUyWzoic3BldHMiLCIuc3JlYm11biB3ZWYgYSB5bG5vIHNwZWVrIHRpICx4aXJ0YW0gZWh0IHNlZGlzZUIgLjAwMSA9IG4gcm9mIDA1OSw0ICxsYW5vZ2FpZCBlaHQgZm8gZWRpcyB0YWh0IG5vIHNsbGVjIDIvKTEgkojiIG4obiBlaHQgeWxubyBzdGlzaXYgdEkiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpssJuKE8iOiJlbWl0IiwiblwpbGF0b3QodG5pcnBuXF1qW11pW2EgPSsgbGF0b3QgICAgICAgIG5cOilpKGVnbmFyIG5pIGogcm9mICAgIG5cOiluKGVnbmFyIG5pIGkgcm9mblwwID0gbGF0b3RuXG5cXSluKGVnbmFyIG5pIGkgcm9mIF1uICogKTEgKyBpKDpuICogaVtzbXVuWyA9IGFuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6NCoqMDEgPiApc211bih4YW0gcm8gNCoqMDEtIDwgKXNtdW4obmltIGZpblwpIlxnbm9ydyBzaSBlemlzIGVodCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KW4gKiBuID09IClzbXVuKG5lbCBkbmEgMDAxID08IG4gPTwgMSggdG9uIGZpblwpKV0xICsgbiAqIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBzbXVublwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwibGFub2dhaWQgZWh0IGVyb2ZlYiB3b3IgaGNhZSBwb3RTIjoidCJ7WzoidHNpbCJ7"},440:{x:"Sum the entries on the main diagonal.",in:"One square integer matrix A.",out:"Print the value.",lim:"1 ≤ n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
nums = list(map(int, data[1:n * n + 1]))
if not (1 <= n <= 100 and len(nums) == n * n):
    raise ValueError("the size is wrong")
if min(nums) < -10**4 or max(nums) > 10**4:
    raise ValueError("a number is out of range")
a = [nums[i * n:(i + 1) * n] for i in range(n)]
`,t:[["A single cell belongs to one row and one column",`1
0`,"0","zero"],["Several cells have identical values",`2
3 3
1 1`,"4"],["Positive and negative values occur together",`3
2 4 -3
1 0 -5
6 2 3`,"5"],["One positive entry",`1
1`,"1"],["One negative entry",`1
-1`,"-1"],["All cells are zero",`2
0 0
0 0`,"0"],["Increasing along both axes",`2
1 2
3 4`,"5"],["Reverse order",`2
4 3
2 1`,"5"],["Symmetric mixed signs",`2
1 -2
-2 1`,"2"],["Several perfect numbers",`2
6 28
496 0`,"6"],["Prime-rich square",`3
2 3 5
7 11 13
0 -1 4`,"17"],["All row, column and main diagonal sums match",`3
8 1 6
3 5 7
4 9 2`,"15"],["Both value limits occur in the matrix",`2
-10000 10000
10000 -10000`,"-20000"],["Every value is negative",`3
-4 -9 -2
-7 -1 -8
-3 -6 -5`,"-10","neg"],["Every value is the largest allowed",`3
10000 10000 10000
10000 10000 10000
10000 10000 10000`,"30000","max"],["Every value is the smallest allowed",`3
-10000 -10000 -10000
-10000 -10000 -10000
-10000 -10000 -10000`,"-30000","min"],["Largest and smallest values mixed",`3
10000 -10000 10000
-10000 10000 -10000
10000 10000 -10000`,"10000","max"],["A single cell",`1
-10000`,"-10000","one"],["Negative values, zeros and positive values",`3
-4 7 0
0 3 -2
5 0 -8`,"-9","neg"],["Only zeros",`3
0 0 0
0 0 0
0 0 0`,"0","zero"],["A row and a column of zeros",`3
5 0 -2
0 0 0
-3 0 4`,"9","zero"],["Everything on one line","3 2 4 -3 1 0 -5 6 2 3","5","layout"],["One value on each line",`3
2
4
-3
1
0
-5
6
2
3`,"5","layout"],["The same numbers, written in unusual ways",`+3
002 +04 -03
001 +0 -05
6 2 3`,"5","odd"],["Text where a number should be",`3
2 4 -3
1 0 -5
6 2 x`,0,"bad"],["Almost a number",`3
2 4 -3
1 3.5 -5
6 2 3`,0,"bad"],["A number just below the limits",`3
-10001 4 -3
1 0 -5
6 2 3`,0,"out"],["A number just above the limits",`3
2 4 -3
1 0 -5
6 2 10001`,0,"out"],["The size is just below its limits","0",0,"out"],["A negative size","-2",0,"out"],["The size is just above its limits",`101
⟦i,10201,0,9,433,101⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3
2 4 -3
1 0 -5
6 2`,0,"miss"],["A number with 31 digits",`3
2 4 -3
1 0 -5
6 2 -1000000000000000000000000000000`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000
2 4 -3
1 0 -5
6 2 3`,0,"over"]],big:{tpl:`{n}
⟦i,{nn},-10000,10000,433,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTY3Ni4wLDY2MS4wLDE0MC4wWzoieXAiLF04MDMwMyw4NTY3LDg1OTFbOiJzcGV0cyIsIi5zcmVibXVuIHdlZiBhIHlsbm8gc3BlZWsgdGkgLHhpcnRhbSBlaHQgc2VkaXNlQiAubGFub2dhaWQgZWh0IGZvIHNsbGVjIG4gZWh0IHlsbm8gc3Rpc2l2IHRpICx0YWh0IHJldGZhIDtzcGV0cyCywm4gc2VrYXQgeGlydGFtIGVodCBnbmlkYWVSIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKbLCbihPIjoiZW1pdCIsIm5cKSkpbihlZ25hciBuaSBpIHJvZiBdaVtdaVthKG11cyh0bmlycG5cblxdKW4oZWduYXIgbmkgaSByb2YgXW4gKiApMSArIGkoOm4gKiBpW3NtdW5bID0gYW5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDo0KiowMSA+IClzbXVuKHhhbSBybyA0KiowMS0gPCApc211bihuaW0gZmluXCkiXGdub3J3IHNpIGV6aXMgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiAqIG4gPT0gKXNtdW4obmVsIGRuYSAwMDEgPTwgbiA9PCAxKCB0b24gZmluXCkpXTEgKyBuICogbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IHNtdW5uXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJ4ZWRuaSBlbm8gZXNVIjoidCJ7WzoidHNpbCJ7"},441:{x:"Sum the entries on the secondary diagonal.",in:"One square integer matrix A.",out:"Print the value.",lim:"1 ≤ n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
nums = list(map(int, data[1:n * n + 1]))
if not (1 <= n <= 100 and len(nums) == n * n):
    raise ValueError("the size is wrong")
if min(nums) < -10**4 or max(nums) > 10**4:
    raise ValueError("a number is out of range")
a = [nums[i * n:(i + 1) * n] for i in range(n)]
`,t:[["A single cell belongs to one row and one column",`1
0`,"0","zero"],["Several cells have identical values",`2
3 3
1 1`,"4"],["Positive and negative values occur together",`3
2 4 -3
1 0 -5
6 2 3`,"3"],["One positive entry",`1
1`,"1"],["One negative entry",`1
-1`,"-1"],["All cells are zero",`2
0 0
0 0`,"0"],["Increasing along both axes",`2
1 2
3 4`,"5"],["Reverse order",`2
4 3
2 1`,"5"],["Symmetric mixed signs",`2
1 -2
-2 1`,"-4"],["Several perfect numbers",`2
6 28
496 0`,"524"],["Prime-rich square",`3
2 3 5
7 11 13
0 -1 4`,"16"],["All row, column and main diagonal sums match",`3
8 1 6
3 5 7
4 9 2`,"15"],["Both value limits occur in the matrix",`2
-10000 10000
10000 -10000`,"20000"],["Every value is negative",`3
-4 -9 -2
-7 -1 -8
-3 -6 -5`,"-6","neg"],["Every value is the largest allowed",`3
10000 10000 10000
10000 10000 10000
10000 10000 10000`,"30000","max"],["Every value is the smallest allowed",`3
-10000 -10000 -10000
-10000 -10000 -10000
-10000 -10000 -10000`,"-30000","min"],["Largest and smallest values mixed",`3
10000 -10000 10000
-10000 10000 -10000
10000 10000 -10000`,"30000","max"],["A single cell",`1
-10000`,"-10000","one"],["Negative values, zeros and positive values",`3
-4 7 0
0 3 -2
5 0 -8`,"8","neg"],["Only zeros",`3
0 0 0
0 0 0
0 0 0`,"0","zero"],["A row and a column of zeros",`3
5 0 -2
0 0 0
-3 0 4`,"-5","zero"],["Everything on one line","3 2 4 -3 1 0 -5 6 2 3","3","layout"],["One value on each line",`3
2
4
-3
1
0
-5
6
2
3`,"3","layout"],["The same numbers, written in unusual ways",`+3
002 +04 -03
001 +0 -05
6 2 3`,"3","odd"],["Text where a number should be",`3
2 4 -3
1 0 -5
6 2 two`,0,"bad"],["Almost a number",`3
2 4 -3
1 1O -5
6 2 3`,0,"bad"],["A number just below the limits",`3
-10001 4 -3
1 0 -5
6 2 3`,0,"out"],["A number just above the limits",`3
2 4 -3
1 0 -5
6 2 10001`,0,"out"],["The size is just below its limits","0",0,"out"],["A negative size","-2",0,"out"],["The size is just above its limits",`101
⟦i,10201,0,9,434,101⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3
2 4 -3
1 0 -5
6 2`,0,"miss"],["A number with 31 digits",`3
2 4 -3
1 0 -5
6 2 1000000000000000000000000000000`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000
2 4 -3
1 0 -5
6 2 3`,0,"over"]],big:{tpl:`{n}
⟦i,{nn},-10000,10000,434,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTU2Ni4wLDg2MS4wLDQxNDAuMFs6InlwIixdODAzMDMsODU2Nyw4NTkxWzoic3BldHMiLCIuc3JlYm11biB3ZWYgYSB5bG5vIHNwZWVrIHRpICx4aXJ0YW0gZWh0IHNlZGlzZUIgLmxhbm9nYWlkIGVodCBmbyBzbGxlYyBuIGVodCB5bG5vIHN0aXNpdiB0aSAsdGFodCByZXRmYSA7c3BldHMgssJuIHNla2F0IHhpcnRhbSBlaHQgZ25pZGFlUiI6InlodyIsIikxKE8iOiJlY2FwcyIsIimywm4oTyI6ImVtaXQiLCJuXDAgb3QgbndvZCAxIC0gbiBtb3JmIHNlb2cgbm11bG9jIGVodCAjICAgKSkpbihlZ25hciBuaSBpIHJvZiBdaSAtIDEgLSBuW11pW2EobXVzKHRuaXJwblxuXF0pbihlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgPSBhblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjQqKjAxID4gKXNtdW4oeGFtIHJvIDQqKjAxLSA8IClzbXVuKG5pbSBmaW5cKSJcZ25vcncgc2kgZXppcyBlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiluICogbiA9PSApc211bihuZWwgZG5hIDAwMSA9PCBuID08IDEoIHRvbiBmaW5cKSldMSArIG4gKiBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gc211bm5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInhlZG5pIGVubyBlc1UiOiJ0IntbOiJ0c2lsIns="},442:{x:"Sum the even entries on the border.",in:"One square integer matrix A.",out:"Print the value.",lim:"1 ≤ n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
nums = list(map(int, data[1:n * n + 1]))
if not (1 <= n <= 100 and len(nums) == n * n):
    raise ValueError("the size is wrong")
if min(nums) < -10**4 or max(nums) > 10**4:
    raise ValueError("a number is out of range")
a = [nums[i * n:(i + 1) * n] for i in range(n)]
`,t:[["A single cell belongs to one row and one column",`1
0`,"0","zero"],["Several cells have identical values",`2
3 3
1 1`,"0"],["Positive and negative values occur together",`3
2 4 -3
1 0 -5
6 2 3`,"14"],["One positive entry",`1
1`,"0"],["One negative entry",`1
-1`,"0"],["All cells are zero",`2
0 0
0 0`,"0"],["Increasing along both axes",`2
1 2
3 4`,"6"],["Reverse order",`2
4 3
2 1`,"6"],["Symmetric mixed signs",`2
1 -2
-2 1`,"-4"],["Several perfect numbers",`2
6 28
496 0`,"530"],["Prime-rich square",`3
2 3 5
7 11 13
0 -1 4`,"6"],["All row, column and main diagonal sums match",`3
8 1 6
3 5 7
4 9 2`,"20"],["Both value limits occur in the matrix",`2
-10000 10000
10000 -10000`,"0"],["Every value is negative",`3
-4 -9 -2
-7 -1 -8
-3 -6 -5`,"-20","neg"],["Every value is the largest allowed",`3
10000 10000 10000
10000 10000 10000
10000 10000 10000`,"80000","max"],["Every value is the smallest allowed",`3
-10000 -10000 -10000
-10000 -10000 -10000
-10000 -10000 -10000`,"-80000","min"],["Largest and smallest values mixed",`3
10000 -10000 10000
-10000 10000 -10000
10000 10000 -10000`,"0","max"],["A single cell",`1
-10000`,"-10000","one"],["Negative values, zeros and positive values",`3
-4 7 0
0 3 -2
5 0 -8`,"-14","neg"],["Only zeros",`3
0 0 0
0 0 0
0 0 0`,"0","zero"],["A row and a column of zeros",`3
5 0 -2
0 0 0
-3 0 4`,"2","zero"],["Everything on one line","3 2 4 -3 1 0 -5 6 2 3","14","layout"],["One value on each line",`3
2
4
-3
1
0
-5
6
2
3`,"14","layout"],["The same numbers, written in unusual ways",`+3
002 +04 -03
001 +0 -05
6 2 3`,"14","odd"],["Text where a number should be",`3
2 4 -3
1 0 -5
6 2 hello`,0,"bad"],["Almost a number",`3
2 4 -3
1 --4 -5
6 2 3`,0,"bad"],["A number just below the limits",`3
-10001 4 -3
1 0 -5
6 2 3`,0,"out"],["A number just above the limits",`3
2 4 -3
1 0 -5
6 2 10001`,0,"out"],["The size is just below its limits","0",0,"out"],["A negative size","-2",0,"out"],["The size is just above its limits",`101
⟦i,10201,0,9,435,101⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3
2 4 -3
1 0 -5
6 2`,0,"miss"],["A number with 31 digits",`3
2 4 -3
1 0 -5
6 2 -1000000000000000000000000000000`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000
2 4 -3
1 0 -5
6 2 3`,0,"over"]],big:{tpl:`{n}
⟦i,{nn},-10000,10000,435,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTI0LjIsODE1LjAsODIxLjBbOiJ5cCIsXTUxNTk5LDQ2NzQyLDczMTZbOiJzcGV0cyIsIi5zcmVibXVuIHdlZiBhIHlsbm8gc3BlZWsgdGkgLHhpcnRhbSBlaHQgc2VkaXNlQiAuaGNhZSByb2Ygc25vaXRhcmVwbyBmbyByZWJtdW4gZGV4aWYgYSBodGl3ICxlY25vIHNsbGVjILLCbiBlaHQgZm8gaGNhZSBzdGlzaXYgdEkiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpssJuKE8iOiJlbWl0IiwiblwpbGF0b3QodG5pcnBuXF1qW11pW2EgPSsgbGF0b3QgICAgICAgICAgICBuXDowID09IDIgJSBdaltdaVthIGRuYSByZWRyb2IgZmkgICAgICAgIG5cZWNubyBzdG51b2MgbGxpdHMgcmVucm9jIGEgIyAgICkxIC0gbiAsMCggbmkgaiBybyApMSAtIG4gLDAoIG5pIGkgPSByZWRyb2IgICAgICAgIG5cOiluKGVnbmFyIG5pIGogcm9mICAgIG5cOiluKGVnbmFyIG5pIGkgcm9mblwwID0gbGF0b3RuXG5cXSluKGVnbmFyIG5pIGkgcm9mIF1uICogKTEgKyBpKDpuICogaVtzbXVuWyA9IGFuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6NCoqMDEgPiApc211bih4YW0gcm8gNCoqMDEtIDwgKXNtdW4obmltIGZpblwpIlxnbm9ydyBzaSBlemlzIGVodCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KW4gKiBuID09IClzbXVuKG5lbCBkbmEgMDAxID08IG4gPTwgMSggdG9uIGZpblwpKV0xICsgbiAqIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBzbXVublwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwicmVkcm9iIGVodCByb2YgbGxlYyBoY2FlIHRzZVQiOiJ0IntbOiJ0c2lsIns="},443:{x:"Find the largest of the entries strictly above the main diagonal.",in:"One square integer matrix A.",out:"Print the value, or `NONE`.",lim:"1 ≤ n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
nums = list(map(int, data[1:n * n + 1]))
if not (1 <= n <= 100 and len(nums) == n * n):
    raise ValueError("the size is wrong")
if min(nums) < -10**4 or max(nums) > 10**4:
    raise ValueError("a number is out of range")
a = [nums[i * n:(i + 1) * n] for i in range(n)]
`,t:[["There are no off-diagonal positions",`1
0`,"NONE","zero"],["Several cells have identical values",`2
3 3
1 1`,"3"],["Positive and negative values occur together",`3
2 4 -3
1 0 -5
6 2 3`,"4"],["One positive entry",`1
1`,"NONE"],["One negative entry",`1
-1`,"NONE"],["All cells are zero",`2
0 0
0 0`,"0"],["Increasing along both axes",`2
1 2
3 4`,"2"],["Reverse order",`2
4 3
2 1`,"3"],["Symmetric mixed signs",`2
1 -2
-2 1`,"-2"],["Several perfect numbers",`2
6 28
496 0`,"28"],["Prime-rich square",`3
2 3 5
7 11 13
0 -1 4`,"13"],["All row, column and main diagonal sums match",`3
8 1 6
3 5 7
4 9 2`,"7"],["Both value limits occur in the matrix",`2
-10000 10000
10000 -10000`,"10000"],["Every value is negative",`3
-4 -9 -2
-7 -1 -8
-3 -6 -5`,"-2","neg"],["Every value is the largest allowed",`3
10000 10000 10000
10000 10000 10000
10000 10000 10000`,"10000","max"],["Every value is the smallest allowed",`3
-10000 -10000 -10000
-10000 -10000 -10000
-10000 -10000 -10000`,"-10000","min"],["Largest and smallest values mixed",`3
10000 -10000 10000
-10000 10000 -10000
10000 10000 -10000`,"10000","max"],["A single cell",`1
-10000`,"NONE","one"],["Negative values, zeros and positive values",`3
-4 7 0
0 3 -2
5 0 -8`,"7","neg"],["Only zeros",`3
0 0 0
0 0 0
0 0 0`,"0","zero"],["A row and a column of zeros",`3
5 0 -2
0 0 0
-3 0 4`,"0","zero"],["Everything on one line","3 2 4 -3 1 0 -5 6 2 3","4","layout"],["One value on each line",`3
2
4
-3
1
0
-5
6
2
3`,"4","layout"],["The same numbers, written in unusual ways",`+3
002 +04 -03
001 +0 -05
6 2 3`,"4","odd"],["Text where a number should be",`3
2 4 -3
1 0 -5
6 2 ?`,0,"bad"],["Almost a number",`3
2 4 -3
1 5a -5
6 2 3`,0,"bad"],["A number just below the limits",`3
-10001 4 -3
1 0 -5
6 2 3`,0,"out"],["A number just above the limits",`3
2 4 -3
1 0 -5
6 2 10001`,0,"out"],["The size is just below its limits","0",0,"out"],["A negative size","-2",0,"out"],["The size is just above its limits",`101
⟦i,10201,0,9,436,101⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3
2 4 -3
1 0 -5
6 2`,0,"miss"],["A number with 31 digits",`3
2 4 -3
1 0 -5
6 2 1000000000000000000000000000000`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000
2 4 -3
1 0 -5
6 2 3`,0,"over"]],big:{tpl:`{n}
⟦i,{nn},-10000,10000,436,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTE0OC4wLDMxMi4wLDUzNTAuMFs6InlwIixdODAxMDQsODUwMDEsMzM1Mls6InNwZXRzIiwiLnNyZWJtdW4gd2VmIGEgeWxubyBzcGVlayB0aSAseGlydGFtIGVodCBzZWRpc2VCIC4wMDEgPSBuIHJvZiAwNTksNCAsbGFub2dhaWQgZWh0IGZvIGVkaXMgdGFodCBubyBzbGxlYyAyLykxIJKI4iBuKG4gZWh0IHlsbm8gc3Rpc2l2IHRJIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKbLCbihPIjoiZW1pdCIsIm5cKSkiXEVOT04iXD10bHVhZmVkICwpKW4gLDEgKyBpKGVnbmFyIG5pIGogcm9mICluKGVnbmFyIG5pIGkgcm9mIF1qW11pW2EoKHhhbSh0bmlycG5cblxdKW4oZWduYXIgbmkgaSByb2YgXW4gKiApMSArIGkoOm4gKiBpW3NtdW5bID0gYW5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDo0KiowMSA+IClzbXVuKHhhbSBybyA0KiowMS0gPCApc211bihuaW0gZmluXCkiXGdub3J3IHNpIGV6aXMgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiAqIG4gPT0gKXNtdW4obmVsIGRuYSAwMDEgPTwgbiA9PCAxKCB0b24gZmluXCkpXTEgKyBuICogbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IHNtdW5uXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJsYW5vZ2FpZCBlaHQgZm8gZWRpcyBlbm8gaGNyYWVTIjoidCJ7WzoidHNpbCJ7"},444:{x:"Find the smallest of the entries strictly below the main diagonal.",in:"One square integer matrix A.",out:"Print the value, or `NONE`.",lim:"1 ≤ n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
nums = list(map(int, data[1:n * n + 1]))
if not (1 <= n <= 100 and len(nums) == n * n):
    raise ValueError("the size is wrong")
if min(nums) < -10**4 or max(nums) > 10**4:
    raise ValueError("a number is out of range")
a = [nums[i * n:(i + 1) * n] for i in range(n)]
`,t:[["There are no off-diagonal positions",`1
0`,"NONE","zero"],["Several cells have identical values",`2
3 3
1 1`,"1"],["Positive and negative values occur together",`3
2 4 -3
1 0 -5
6 2 3`,"1"],["One positive entry",`1
1`,"NONE"],["One negative entry",`1
-1`,"NONE"],["All cells are zero",`2
0 0
0 0`,"0"],["Increasing along both axes",`2
1 2
3 4`,"3"],["Reverse order",`2
4 3
2 1`,"2"],["Symmetric mixed signs",`2
1 -2
-2 1`,"-2"],["Several perfect numbers",`2
6 28
496 0`,"496"],["Prime-rich square",`3
2 3 5
7 11 13
0 -1 4`,"-1"],["All row, column and main diagonal sums match",`3
8 1 6
3 5 7
4 9 2`,"3"],["Both value limits occur in the matrix",`2
-10000 10000
10000 -10000`,"10000"],["Every value is negative",`3
-4 -9 -2
-7 -1 -8
-3 -6 -5`,"-7","neg"],["Every value is the largest allowed",`3
10000 10000 10000
10000 10000 10000
10000 10000 10000`,"10000","max"],["Every value is the smallest allowed",`3
-10000 -10000 -10000
-10000 -10000 -10000
-10000 -10000 -10000`,"-10000","min"],["Largest and smallest values mixed",`3
10000 -10000 10000
-10000 10000 -10000
10000 10000 -10000`,"-10000","max"],["A single cell",`1
-10000`,"NONE","one"],["Negative values, zeros and positive values",`3
-4 7 0
0 3 -2
5 0 -8`,"0","neg"],["Only zeros",`3
0 0 0
0 0 0
0 0 0`,"0","zero"],["A row and a column of zeros",`3
5 0 -2
0 0 0
-3 0 4`,"-3","zero"],["Everything on one line","3 2 4 -3 1 0 -5 6 2 3","1","layout"],["One value on each line",`3
2
4
-3
1
0
-5
6
2
3`,"1","layout"],["The same numbers, written in unusual ways",`+3
002 +04 -03
001 +0 -05
6 2 3`,"1","odd"],["Text where a number should be",`3
2 4 -3
1 0 -5
6 2 five`,0,"bad"],["Almost a number",`3
2 4 -3
1 2.0 -5
6 2 3`,0,"bad"],["A number just below the limits",`3
-10001 4 -3
1 0 -5
6 2 3`,0,"out"],["A number just above the limits",`3
2 4 -3
1 0 -5
6 2 10001`,0,"out"],["The size is just below its limits","0",0,"out"],["A negative size","-2",0,"out"],["The size is just above its limits",`101
⟦i,10201,0,9,437,101⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3
2 4 -3
1 0 -5
6 2`,0,"miss"],["A number with 31 digits",`3
2 4 -3
1 0 -5
6 2 -1000000000000000000000000000000`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000
2 4 -3
1 0 -5
6 2 3`,0,"over"]],big:{tpl:`{n}
⟦i,{nn},-10000,10000,437,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTc2OC4wLDEyLjAsNDUwLjBbOiJ5cCIsXTgwMTA0LDg1MDAxLDMzNTJbOiJzcGV0cyIsIi5zcmVibXVuIHdlZiBhIHlsbm8gc3BlZWsgdGkgLHhpcnRhbSBlaHQgc2VkaXNlQiAuMDAxID0gbiByb2YgMDU5LDQgLGxhbm9nYWlkIGVodCBmbyBlZGlzIHRhaHQgbm8gc2xsZWMgMi8pMSCSiOIgbihuIGVodCB5bG5vIHN0aXNpdiB0SSI6InlodyIsIikxKE8iOiJlY2FwcyIsIimywm4oTyI6ImVtaXQiLCJuXCkpIlxFTk9OIlw9dGx1YWZlZCAsKSlpKGVnbmFyIG5pIGogcm9mICluKGVnbmFyIG5pIGkgcm9mIF1qW11pW2EoKG5pbSh0bmlycG5cblxdKW4oZWduYXIgbmkgaSByb2YgXW4gKiApMSArIGkoOm4gKiBpW3NtdW5bID0gYW5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDo0KiowMSA+IClzbXVuKHhhbSBybyA0KiowMS0gPCApc211bihuaW0gZmluXCkiXGdub3J3IHNpIGV6aXMgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiAqIG4gPT0gKXNtdW4obmVsIGRuYSAwMDEgPTwgbiA9PCAxKCB0b24gZmluXCkpXTEgKyBuICogbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IHNtdW5uXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJsYW5vZ2FpZCBlaHQgZm8gZWRpcyBlbm8gaGNyYWVTIjoidCJ7WzoidHNpbCJ7"},445:{x:"Find the largest of the entries on the main diagonal.",in:"One square integer matrix A.",out:"Print the value.",lim:"1 ≤ n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
nums = list(map(int, data[1:n * n + 1]))
if not (1 <= n <= 100 and len(nums) == n * n):
    raise ValueError("the size is wrong")
if min(nums) < -10**4 or max(nums) > 10**4:
    raise ValueError("a number is out of range")
a = [nums[i * n:(i + 1) * n] for i in range(n)]
`,t:[["A single cell belongs to one row and one column",`1
0`,"0","zero"],["Several cells have identical values",`2
3 3
1 1`,"3"],["Positive and negative values occur together",`3
2 4 -3
1 0 -5
6 2 3`,"3"],["One positive entry",`1
1`,"1"],["One negative entry",`1
-1`,"-1"],["All cells are zero",`2
0 0
0 0`,"0"],["Increasing along both axes",`2
1 2
3 4`,"4"],["Reverse order",`2
4 3
2 1`,"4"],["Symmetric mixed signs",`2
1 -2
-2 1`,"1"],["Several perfect numbers",`2
6 28
496 0`,"6"],["Prime-rich square",`3
2 3 5
7 11 13
0 -1 4`,"11"],["All row, column and main diagonal sums match",`3
8 1 6
3 5 7
4 9 2`,"8"],["Both value limits occur in the matrix",`2
-10000 10000
10000 -10000`,"-10000"],["Every value is negative",`3
-4 -9 -2
-7 -1 -8
-3 -6 -5`,"-1","neg"],["Every value is the largest allowed",`3
10000 10000 10000
10000 10000 10000
10000 10000 10000`,"10000","max"],["Every value is the smallest allowed",`3
-10000 -10000 -10000
-10000 -10000 -10000
-10000 -10000 -10000`,"-10000","min"],["Largest and smallest values mixed",`3
10000 -10000 10000
-10000 10000 -10000
10000 10000 -10000`,"10000","max"],["A single cell",`1
-10000`,"-10000","one"],["Negative values, zeros and positive values",`3
-4 7 0
0 3 -2
5 0 -8`,"3","neg"],["Only zeros",`3
0 0 0
0 0 0
0 0 0`,"0","zero"],["A row and a column of zeros",`3
5 0 -2
0 0 0
-3 0 4`,"5","zero"],["Everything on one line","3 2 4 -3 1 0 -5 6 2 3","3","layout"],["One value on each line",`3
2
4
-3
1
0
-5
6
2
3`,"3","layout"],["The same numbers, written in unusual ways",`+3
002 +04 -03
001 +0 -05
6 2 3`,"3","odd"],["Text where a number should be",`3
2 4 -3
1 0 -5
6 2 abc`,0,"bad"],["Almost a number",`3
2 4 -3
1 12x -5
6 2 3`,0,"bad"],["A number just below the limits",`3
-10001 4 -3
1 0 -5
6 2 3`,0,"out"],["A number just above the limits",`3
2 4 -3
1 0 -5
6 2 10001`,0,"out"],["The size is just below its limits","0",0,"out"],["A negative size","-2",0,"out"],["The size is just above its limits",`101
⟦i,10201,0,9,438,101⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3
2 4 -3
1 0 -5
6 2`,0,"miss"],["A number with 31 digits",`3
2 4 -3
1 0 -5
6 2 1000000000000000000000000000000`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000
2 4 -3
1 0 -5
6 2 3`,0,"over"]],big:{tpl:`{n}
⟦i,{nn},-10000,10000,438,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTY2Ni4wLDQ2MS4wLDUxNDAuMFs6InlwIixdODAzMDMsODU2Nyw4NTkxWzoic3BldHMiLCIuc3JlYm11biB3ZWYgYSB5bG5vIHNwZWVrIHRpICx4aXJ0YW0gZWh0IHNlZGlzZUIgLmxhbm9nYWlkIGVodCBmbyBzbGxlYyBuIGVodCB5bG5vIHN0aXNpdiB0aSAsdGFodCByZXRmYSA7c3BldHMgssJuIHNla2F0IHhpcnRhbSBlaHQgZ25pZGFlUiI6InlodyIsIikxKE8iOiJlY2FwcyIsIimywm4oTyI6ImVtaXQiLCJuXCkpKW4oZWduYXIgbmkgaSByb2YgXWlbXWlbYSh4YW0odG5pcnBuXG5cXSluKGVnbmFyIG5pIGkgcm9mIF1uICogKTEgKyBpKDpuICogaVtzbXVuWyA9IGFuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6NCoqMDEgPiApc211bih4YW0gcm8gNCoqMDEtIDwgKXNtdW4obmltIGZpblwpIlxnbm9ydyBzaSBlemlzIGVodCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KW4gKiBuID09IClzbXVuKG5lbCBkbmEgMDAxID08IG4gPTwgMSggdG9uIGZpblwpKV0xICsgbiAqIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBzbXVublwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwieGVkbmkgZW5vIGVzVSI6InQie1s6InRzaWwiew=="},446:{x:"Find the largest of the entries on the secondary diagonal.",in:"One square integer matrix A.",out:"Print the value.",lim:"1 ≤ n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
nums = list(map(int, data[1:n * n + 1]))
if not (1 <= n <= 100 and len(nums) == n * n):
    raise ValueError("the size is wrong")
if min(nums) < -10**4 or max(nums) > 10**4:
    raise ValueError("a number is out of range")
a = [nums[i * n:(i + 1) * n] for i in range(n)]
`,t:[["A single cell belongs to one row and one column",`1
0`,"0","zero"],["Several cells have identical values",`2
3 3
1 1`,"3"],["Positive and negative values occur together",`3
2 4 -3
1 0 -5
6 2 3`,"6"],["One positive entry",`1
1`,"1"],["One negative entry",`1
-1`,"-1"],["All cells are zero",`2
0 0
0 0`,"0"],["Increasing along both axes",`2
1 2
3 4`,"3"],["Reverse order",`2
4 3
2 1`,"3"],["Symmetric mixed signs",`2
1 -2
-2 1`,"-2"],["Several perfect numbers",`2
6 28
496 0`,"496"],["Prime-rich square",`3
2 3 5
7 11 13
0 -1 4`,"11"],["All row, column and main diagonal sums match",`3
8 1 6
3 5 7
4 9 2`,"6"],["Both value limits occur in the matrix",`2
-10000 10000
10000 -10000`,"10000"],["Every value is negative",`3
-4 -9 -2
-7 -1 -8
-3 -6 -5`,"-1","neg"],["Every value is the largest allowed",`3
10000 10000 10000
10000 10000 10000
10000 10000 10000`,"10000","max"],["Every value is the smallest allowed",`3
-10000 -10000 -10000
-10000 -10000 -10000
-10000 -10000 -10000`,"-10000","min"],["Largest and smallest values mixed",`3
10000 -10000 10000
-10000 10000 -10000
10000 10000 -10000`,"10000","max"],["A single cell",`1
-10000`,"-10000","one"],["Negative values, zeros and positive values",`3
-4 7 0
0 3 -2
5 0 -8`,"5","neg"],["Only zeros",`3
0 0 0
0 0 0
0 0 0`,"0","zero"],["A row and a column of zeros",`3
5 0 -2
0 0 0
-3 0 4`,"0","zero"],["Everything on one line","3 2 4 -3 1 0 -5 6 2 3","6","layout"],["One value on each line",`3
2
4
-3
1
0
-5
6
2
3`,"6","layout"],["The same numbers, written in unusual ways",`+3
002 +04 -03
001 +0 -05
6 2 3`,"6","odd"],["Text where a number should be",`3
2 4 -3
1 0 -5
6 2 x`,0,"bad"],["Almost a number",`3
2 4 -3
1 3.5 -5
6 2 3`,0,"bad"],["A number just below the limits",`3
-10001 4 -3
1 0 -5
6 2 3`,0,"out"],["A number just above the limits",`3
2 4 -3
1 0 -5
6 2 10001`,0,"out"],["The size is just below its limits","0",0,"out"],["A negative size","-2",0,"out"],["The size is just above its limits",`101
⟦i,10201,0,9,439,101⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3
2 4 -3
1 0 -5
6 2`,0,"miss"],["A number with 31 digits",`3
2 4 -3
1 0 -5
6 2 -1000000000000000000000000000000`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000
2 4 -3
1 0 -5
6 2 3`,0,"over"]],big:{tpl:`{n}
⟦i,{nn},-10000,10000,439,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTY3Ni4wLDQ2MS4wLDMxNDAuMFs6InlwIixdODAzMDMsODU2Nyw4NTkxWzoic3BldHMiLCIuc3JlYm11biB3ZWYgYSB5bG5vIHNwZWVrIHRpICx4aXJ0YW0gZWh0IHNlZGlzZUIgLmxhbm9nYWlkIGVodCBmbyBzbGxlYyBuIGVodCB5bG5vIHN0aXNpdiB0aSAsdGFodCByZXRmYSA7c3BldHMgssJuIHNla2F0IHhpcnRhbSBlaHQgZ25pZGFlUiI6InlodyIsIikxKE8iOiJlY2FwcyIsIimywm4oTyI6ImVtaXQiLCJuXDAgb3QgbndvZCAxIC0gbiBtb3JmIHNlb2cgbm11bG9jIGVodCAjICAgKSkpbihlZ25hciBuaSBpIHJvZiBdaSAtIDEgLSBuW11pW2EoeGFtKHRuaXJwblxuXF0pbihlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgPSBhblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjQqKjAxID4gKXNtdW4oeGFtIHJvIDQqKjAxLSA8IClzbXVuKG5pbSBmaW5cKSJcZ25vcncgc2kgZXppcyBlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiluICogbiA9PSApc211bihuZWwgZG5hIDAwMSA9PCBuID08IDEoIHRvbiBmaW5cKSldMSArIG4gKiBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gc211bm5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInhlZG5pIGVubyBlc1UiOiJ0IntbOiJ0c2lsIns="},447:{x:"Find the largest prime entry.",in:"One square integer matrix A.",out:"Print the value, or `NONE`.",lim:"1 ≤ n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
nums = list(map(int, data[1:n * n + 1]))
if not (1 <= n <= 100 and len(nums) == n * n):
    raise ValueError("the size is wrong")
if min(nums) < -10**4 or max(nums) > 10**4:
    raise ValueError("a number is out of range")
a = [nums[i * n:(i + 1) * n] for i in range(n)]
`,t:[["No prime appears in the input",`1
1`,"NONE"],["Repeated prime",`2
2 2
4 1`,"2"],["Positive and negative values occur together",`3
2 4 -3
1 0 -5
6 2 3`,"3"],["One negative entry",`1
-1`,"NONE"],["All cells are zero",`2
0 0
0 0`,"NONE"],["Increasing along both axes",`2
1 2
3 4`,"3"],["Reverse order",`2
4 3
2 1`,"3"],["Symmetric mixed signs",`2
1 -2
-2 1`,"NONE"],["Several perfect numbers",`2
6 28
496 0`,"NONE"],["Prime-rich square",`3
2 3 5
7 11 13
0 -1 4`,"13"],["All row, column and main diagonal sums match",`3
8 1 6
3 5 7
4 9 2`,"7"],["Both value limits occur in the matrix",`2
-10000 10000
10000 -10000`,"NONE"],["Every value is negative",`3
-4 -9 -2
-7 -1 -8
-3 -6 -5`,"NONE","neg"],["Every value is the largest allowed",`3
10000 10000 10000
10000 10000 10000
10000 10000 10000`,"NONE","max"],["Every value is the smallest allowed",`3
-10000 -10000 -10000
-10000 -10000 -10000
-10000 -10000 -10000`,"NONE","min"],["Largest and smallest values mixed",`3
10000 -10000 10000
-10000 10000 -10000
10000 10000 -10000`,"NONE","max"],["A single cell",`1
-10000`,"NONE","one"],["Negative values, zeros and positive values",`3
-4 7 0
0 3 -2
5 0 -8`,"7","neg"],["Only zeros",`3
0 0 0
0 0 0
0 0 0`,"NONE","zero"],["A row and a column of zeros",`3
5 0 -2
0 0 0
-3 0 4`,"5","zero"],["A single zero",`1
0`,"NONE","zero"],["Everything on one line","3 2 4 -3 1 0 -5 6 2 3","3","layout"],["One value on each line",`3
2
4
-3
1
0
-5
6
2
3`,"3","layout"],["The same numbers, written in unusual ways",`+3
002 +04 -03
001 +0 -05
6 2 3`,"3","odd"],["Text where a number should be",`3
2 4 -3
1 0 -5
6 2 two`,0,"bad"],["Almost a number",`3
2 4 -3
1 1O -5
6 2 3`,0,"bad"],["A number just below the limits",`3
-10001 4 -3
1 0 -5
6 2 3`,0,"out"],["A number just above the limits",`3
2 4 -3
1 0 -5
6 2 10001`,0,"out"],["The size is just below its limits","0",0,"out"],["A negative size","-2",0,"out"],["The size is just above its limits",`101
⟦i,10201,0,9,440,101⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3
2 4 -3
1 0 -5
6 2`,0,"miss"],["A number with 31 digits",`3
2 4 -3
1 0 -5
6 2 1000000000000000000000000000000`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000
2 4 -3
1 0 -5
6 2 3`,0,"over"]],big:{tpl:`{n}
⟦i,{nn},-10000,10000,440,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTU0LjEsODA0LjAsMTUxLjBbOiJ5cCIsXTY5NjA2LDI3NDUxLDMwMTRbOiJzcGV0cyIsIi5zZXVsYXYgMSArIFYgc2Rsb2ggZXZlaXMgZWhUIC5wdS1rb29sIGVubyBzZWthdCB5cnRuZSBuYSBnbml0c2V0ICx0YWh0IHJldGZBIC60geIwMSA9IFYgcm9mIDAwMCw3MSA6ZWNubyBzcmVibXVuIFYgZ29sIGdvbCBWIHR1b2JhIHR1byBzZXNzb3JjIGV2ZWlzIGVoVCAueXJ0bmUgdHNlZ3JhbCBlaHQgc2kgViI6InlodyIsIilWKE8iOiJlY2FwcyIsIimywm4gKyBWIGdvbCBnb2wgVihPIjoiZW1pdCIsIm5cKXRzZWIgZXNsZSBlbm9OIHNpIHRzZWIgZmkgIlxFTk9OIlwodG5pcnBuXHYgPSB0c2ViICAgICAgICAgICAgblw6KXYoZW1pcnBfc2kgZG5hICl0c2ViID4gdiBybyBlbm9OIHNpIHRzZWIoIGZpICAgICAgICBuXDp3b3IgbmkgdiByb2YgICAgblw6YSBuaSB3b3Igcm9mblxlbm9OID0gdHNlYm5cblxuXF12W2V2ZWlzIGRuYSAxID4gdiBucnV0ZXIgICAgblw6KXYoZW1pcnBfc2kgZmVkblxuXG5cKSlkICwxICsgcG90ICxkICogZChlZ25hcihuZWwgKiBdZXNsYUZbID0gXWQ6OmQgKiBkW2V2ZWlzICAgICAgICBuXDpdZFtldmVpcyBmaSAgICBuXDopMSArICk1LjAgKiogcG90KHRuaSAsMihlZ25hciBuaSBkIHJvZm5cKTEgLSBwb3QoICogXWV1clRbICsgXWVzbGFGICxlc2xhRlsgPSBldmVpc25cKTEgLCkpYSAseGFtKHBhbSh4YW0oeGFtID0gcG90blwueXJ0bmUgdHNlZ3JhbCBlaHQgb3QgcHUgLGVtaXJwIGhjYWUgZm8gc2VscGl0bHVtIGVodCB0dW8gc3NvcmMgOnNlbmVodHNvdGFyRSBmbyBldmVpUyAjblxuXF0pbihlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgPSBhblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjQqKjAxID4gKXNtdW4oeGFtIHJvIDQqKjAxLSA8IClzbXVuKG5pbSBmaW5cKSJcZ25vcncgc2kgZXppcyBlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiluICogbiA9PSApc211bihuZWwgZG5hIDAwMSA9PCBuID08IDEoIHRvbiBmaW5cKSldMSArIG4gKiBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gc211bm5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsImV2ZWlzIGEgaHRpdyB0c3JpZiBzZW1pcnAgbGxhIGRuaUYiOiJ0InssfV02NS4xLDc1My4wLDg4OTAuMFs6InlwIixdMTA1MjUsMDQwNDEsNTAxNFs6InNwZXRzIiwiLrSB4jAxID0gViByb2YgMDAxIG90IHB1IDpzbm9pc2l2aWQgVpqI4iB0c29tIHRhIHNla2F0IHlydG5lIGVubyBnbml0c2VUIC55cnRuZSB0c2VncmFsIGVodCBzaSBWIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKVaaiOIgt8IgssJuKE8iOiJlbWl0IiwiblwpdHNlYiBlc2xlIGVub04gc2kgdHNlYiBmaSAiXEVOT04iXCh0bmlycG5cdiA9IHRzZWIgICAgICAgICAgICBuXDopdihlbWlycF9zaSBkbmEgKXRzZWIgPiB2IHJvIGVub04gc2kgdHNlYiggZmkgICAgICAgIG5cOndvciBuaSB2IHJvZiAgICBuXDphIG5pIHdvciByb2ZuXGVub04gPSB0c2ViblxuXG5cZXVyVCBucnV0ZXIgICAgblwxID0rIGQgICAgICAgIG5cZXNsYUYgbnJ1dGVyICAgICAgICAgICAgblw6MCA9PSBkICUgdiBmaSAgICAgICAgblx0aSB3b2xlYiByZW50cmFwIGEgc2FoIHRvb3IgZWh0IGV2b2JhIHJvc2l2aWQgYSAjICAgICAgICA6diA9PCBkICogZCBlbGlodyAgICBuXDIgPSBkICAgIG5cZXNsYUYgbnJ1dGVyICAgICAgICBuXDoyIDwgdiBmaSAgICBuXDopdihlbWlycF9zaSBmZWRuXG5cblxdKW4oZWduYXIgbmkgaSByb2YgXW4gKiApMSArIGkoOm4gKiBpW3NtdW5bID0gYW5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDo0KiowMSA+IClzbXVuKHhhbSBybyA0KiowMS0gPCApc211bihuaW0gZmluXCkiXGdub3J3IHNpIGV6aXMgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiAqIG4gPT0gKXNtdW4obmVsIGRuYSAwMDEgPTwgbiA9PCAxKCB0b24gZmluXCkpXTEgKyBuICogbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IHNtdW5uXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJub2lzaXZpZCBsYWlydCB5YiB5cnRuZSBoY2FlIHRzZVQiOiJ0IntbOiJ0c2lsIns="},448:{x:"Which two different cells have values with the smallest absolute difference?",in:"One square integer matrix A.",out:"Print the lexicographically smallest sorted value pair, or `NONE`.",lim:"1 ≤ n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
nums = list(map(int, data[1:n * n + 1]))
if not (1 <= n <= 100 and len(nums) == n * n):
    raise ValueError("the size is wrong")
if min(nums) < -10**4 or max(nums) > 10**4:
    raise ValueError("a number is out of range")
a = [nums[i * n:(i + 1) * n] for i in range(n)]
`,t:[["A pair needs two different cells",`1
0`,"NONE","zero"],["Equal entries allow a zero gap",`2
3 3
1 1`,"1 1"],["Equal entries occur at different positions",`3
2 4 -3
1 0 -5
6 2 3`,"2 2"],["One positive entry",`1
1`,"NONE"],["One negative entry",`1
-1`,"NONE"],["All cells are zero",`2
0 0
0 0`,"0 0"],["Increasing along both axes",`2
1 2
3 4`,"1 2"],["Reverse order",`2
4 3
2 1`,"1 2"],["Symmetric mixed signs",`2
1 -2
-2 1`,"-2 -2"],["Several perfect numbers",`2
6 28
496 0`,"0 6"],["Prime-rich square",`3
2 3 5
7 11 13
0 -1 4`,"-1 0"],["All row, column and main diagonal sums match",`3
8 1 6
3 5 7
4 9 2`,"1 2"],["Both value limits occur in the matrix",`2
-10000 10000
10000 -10000`,"-10000 -10000"],["Every value is negative",`3
-4 -9 -2
-7 -1 -8
-3 -6 -5`,"-9 -8","neg"],["Every value is the largest allowed",`3
10000 10000 10000
10000 10000 10000
10000 10000 10000`,"10000 10000","max"],["Every value is the smallest allowed",`3
-10000 -10000 -10000
-10000 -10000 -10000
-10000 -10000 -10000`,"-10000 -10000","min"],["Largest and smallest values mixed",`3
10000 -10000 10000
-10000 10000 -10000
10000 10000 -10000`,"-10000 -10000","max"],["A single cell",`1
-10000`,"NONE","one"],["Negative values, zeros and positive values",`3
-4 7 0
0 3 -2
5 0 -8`,"0 0","neg"],["Only zeros",`3
0 0 0
0 0 0
0 0 0`,"0 0","zero"],["A row and a column of zeros",`3
5 0 -2
0 0 0
-3 0 4`,"0 0","zero"],["Everything on one line","3 2 4 -3 1 0 -5 6 2 3","2 2","layout"],["One value on each line",`3
2
4
-3
1
0
-5
6
2
3`,"2 2","layout"],["The same numbers, written in unusual ways",`+3
002 +04 -03
001 +0 -05
6 2 3`,"2 2","odd"],["Text where a number should be",`3
2 4 -3
1 0 -5
6 2 hello`,0,"bad"],["Almost a number",`3
2 4 -3
1 --4 -5
6 2 3`,0,"bad"],["A number just below the limits",`3
-10001 4 -3
1 0 -5
6 2 3`,0,"out"],["A number just above the limits",`3
2 4 -3
1 0 -5
6 2 10001`,0,"out"],["The size is just below its limits","0",0,"out"],["A negative size","-2",0,"out"],["The size is just above its limits",`101
⟦i,10201,0,9,441,101⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3
2 4 -3
1 0 -5
6 2`,0,"miss"],["A number with 31 digits",`3
2 4 -3
1 0 -5
6 2 -1000000000000000000000000000000`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000
2 4 -3
1 0 -5
6 2 3`,0,"over"]],big:{tpl:`{n}
⟦i,{nn},-10000,10000,441,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTY1LjIsMTc1LjAsMjIxLjBbOiJ5cCIsXTkwMjA3LDkwNjcxLDQzNDRbOiJzcGV0cyIsIi5zcmVibXVuIE4gc2Rsb2ggdHNpbCBlaFQgLm5vaWxsaW0gMDUgZWthdCBkbHVvdyBzbGxlYyBvd3QgeXJldmUgZ25pcmFwbW9jIDswMDAsMDEgPSBOIHJvZiAwMDAsMDMxICxzbm9zaXJhcG1vYyBOIIKC4mdvbCBOIHR1b2JhIHNla2F0IGduaXRyb1MgLnNsbGVjIGZvIHJlYm11biBlaHQgc2kgssJuID0gTiI6InlodyIsIilOKE8iOiJlY2FwcyIsIilOIGdvbCBOKE8iOiJlbWl0IiwiblwpXTEgKyBpW3NsbGVjICxdaVtzbGxlYyh0bmlycCAgICBuXCkpMSAtIClzbGxlYyhuZWwoZWduYXIgbmkgaSByb2YgKWkgLF1pW3NsbGVjIC0gXTEgKyBpW3NsbGVjKChuaW0gPSBpICxwYWcgICAgblxlZGlzIHliIGVkaXMgZG5hdHMgc2V1bGF2IHRzZXNvbGMgZWh0ICxyZWRybyBkZXRyb3MgbmkgIyAgICAgICAgICAgICAgICAgICAgICAgIDplc2xlblwpIlxFTk9OIlwodG5pcnAgICAgblw6MiA8IClzbGxlYyhuZWwgZmluXCl3b3IgbmkgdiByb2YgYSBuaSB3b3Igcm9mIHYoZGV0cm9zID0gc2xsZWNuXG5cXSluKGVnbmFyIG5pIGkgcm9mIF1uICogKTEgKyBpKDpuICogaVtzbXVuWyA9IGFuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6NCoqMDEgPiApc211bih4YW0gcm8gNCoqMDEtIDwgKXNtdW4obmltIGZpblwpIlxnbm9ydyBzaSBlemlzIGVodCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KW4gKiBuID09IClzbXVuKG5lbCBkbmEgMDAxID08IG4gPTwgMSggdG9uIGZpblwpKV0xICsgbiAqIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBzbXVublwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwic3J1b2JoZ2llbiBlcmFwbW9jIG5laHQgLHRyb1MiOiJ0IntbOiJ0c2lsIns="},449:{x:"Find the contiguous k × k block with largest sum.",in:"One square integer matrix A. Next line gives an integer k.",out:"Print its sum and top-left row and column. Take the first tied block.",lim:"1 ≤ n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴. 1 ≤ k ≤ n.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
nums = list(map(int, data[1:n * n + 1]))
k = int(data[n * n + 1])
if not (1 <= n <= 100 and 1 <= k <= n):
    raise ValueError("n or k is out of range")
if min(nums) < -10**4 or max(nums) > 10**4:
    raise ValueError("a number is out of range")
a = [nums[i * n:(i + 1) * n] for i in range(n)]
`,t:[["There is only one possible block",`1
-1
1`,"-1 1 1"],["The first tied corner wins",`2
2 1
1 2
1`,"2 1 1"],["The best block starts away from both edges",`3
1 2 3
4 5 6
7 8 9
2`,"28 2 2"],["One positive entry",`1
1
1`,"1 1 1"],["All cells are zero",`2
0 0
0 0
1`,"0 1 1"],["Increasing along both axes",`2
1 2
3 4
2`,"10 1 1"],["Reverse order",`2
4 3
2 1
1`,"4 1 1"],["Symmetric mixed signs",`2
1 -2
-2 1
2`,"-2 1 1"],["Several perfect numbers",`2
6 28
496 0
1`,"496 2 1"],["Prime-rich square",`3
2 3 5
7 11 13
0 -1 4
2`,"32 1 2"],["All row, column and main diagonal sums match",`3
8 1 6
3 5 7
4 9 2
2`,"23 2 2"],["Both value limits occur in the matrix",`2
-10000 10000
10000 -10000
2`,"0 1 1"],["Every value is negative",`3
-4 -9 -2
-7 -1 -8
-3 -6 -5
1`,"-1 2 2","neg"],["Every value is the largest allowed",`3
10000 10000 10000
10000 10000 10000
10000 10000 10000
3`,"90000 1 1","max"],["Every value is the smallest allowed",`3
-10000 -10000 -10000
-10000 -10000 -10000
-10000 -10000 -10000
1`,"-10000 1 1","min"],["Largest and smallest values mixed",`3
10000 -10000 10000
-10000 10000 -10000
10000 10000 -10000
3`,"10000 1 1","max"],["A single cell",`1
-10000
1`,"-10000 1 1","one"],["Negative values, zeros and positive values",`3
-4 7 0
0 3 -2
5 0 -8
1`,"7 1 2","neg"],["Only zeros",`3
0 0 0
0 0 0
0 0 0
2`,"0 1 1","zero"],["A row and a column of zeros",`3
5 0 -2
0 0 0
-3 0 4
2`,"5 1 1","zero"],["A single zero",`1
0
1`,"0 1 1","zero"],["Everything on one line","3 1 2 3 4 5 6 7 8 9 2","28 2 2","layout"],["One value on each line",`3
1
2
3
4
5
6
7
8
9
2`,"28 2 2","layout"],["The same numbers, written in unusual ways",`+3
001 +02 +3
004 +05 +6
7 8 9
2`,"28 2 2","odd"],["Text where a number should be",`3
1 2 3
4 5 6
7 8 9
?`,0,"bad"],["Almost a number",`3
1 2 3
4 5a 6
7 8 9
2`,0,"bad"],["A number just below the limits",`3
-10001 2 3
4 5 6
7 8 9
2`,0,"out"],["A number just above the limits",`3
1 2 3
4 5 6
7 8 10001
2`,0,"out"],["k is just below its limits",`3
1 2 3
4 5 6
7 8 9
0`,0,"out"],["k is just above its limits",`3
1 2 3
4 5 6
7 8 9
4`,0,"out"],["k is negative",`3
1 2 3
4 5 6
7 8 9
-3`,0,"out"],["The size is just below its limits",`0
2`,0,"out"],["A negative size",`-2
2`,0,"out"],["The size is just above its limits",`101
⟦i,10201,0,9,442,101⟧
2`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3
1 2 3
4 5 6
7 8
2`,0,"miss"],["The last line is missing",`3
1 2 3
4 5 6
7 8 9`,0,"miss"],["A number with 31 digits",`3
1 2 3
4 5 6
7 8 9
1000000000000000000000000000000`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000
1 2 3
4 5 6
7 8 9
2`,0,"over"]],big:{tpl:`{n}
⟦i,{nn},-10000,10000,442,{n}⟧
{h}`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTQyLjQsMjk4LjAsNzEyLjBbOiJ5cCIsXTMzMzg1LDEwODQxLDc3NzNbOiJzcGV0cyIsIi5zcmVibXVuILLCKTEgKyBuKCBzZGxvaCBlbGJhdCBlaFQgLjAwMSA9IG4gcm9mIHNwZXRzIG5vaWxsaW0gNS42IG90IHB1IGVrYXQgZGx1b3cgbGxlYyB5YiBsbGVjIHB1IGtjb2xiIHlyZXZlIGduaWRkQSAuc2kgayByZXZldGFodyAsc3B1LWtvb2wgcnVvZiBzZWthdCBza2NvbGIgssIpMSArIGsgkojiIG4oIGVodCBmbyBoY2FlIHRhaHQgcmV0ZmEgZG5hICxlbGJhdCBlaHQgc2RsaXViIHNzYXAgZW5PIjoieWh3IiwiKbLCbihPIjoiZWNhcHMiLCIpssJuKE8iOiJlbWl0Iiwiblwpbm11bG9jICx3b3IgLHRzZWIodG5pcnBuXDEgKyBqICwxICsgaSAsbGF0b3QgPSBubXVsb2MgLHdvciAsdHNlYiAgICAgICAgICAgIG5cc3lhdHMga2NvbGIgZGVpdCB0c3JpZiBlaHQgOnJlZ3JhbCB5bHRjaXJ0cyAjICAgOnRzZWIgPiBsYXRvdCBybyBlbm9OIHNpIHRzZWIgZmkgICAgICAgIG5cXWpbXWlbZXZvYmEgKyBdaltdayArIGlbZXZvYmEgLSBdayArIGpbXWlbZXZvYmEgLSBdayArIGpbXWsgKyBpW2V2b2JhID0gbGF0b3QgICAgICAgIG5cOikxICsgayAtIG4oZWduYXIgbmkgaiByb2YgICAgblw6KTEgKyBrIC0gbihlZ25hciBuaSBpIHJvZm5cZW5vTiA9IHRzZWJuXF1qW11pW2V2b2JhIC0gXWpbXTEgKyBpW2V2b2JhICsgXTEgKyBqW11pW2V2b2JhICsgXWpbXWlbYSA9IF0xICsgaltdMSArIGlbZXZvYmEgICAgICAgIG5cOiluKGVnbmFyIG5pIGogcm9mICAgIG5cOiluKGVnbmFyIG5pIGkgcm9mblxdKTEgKyBuKGVnbmFyIG5pIF8gcm9mICkxICsgbiggKiBdMFtbID0gZXZvYmFuXGogbm11bG9jICxpIHdvciBvdCBud29kIHJlbnJvYyB0ZmVsIHBvdCBlaHQgbW9yZiBlbGduYXRjZXIgZWh0IGZvIG11cyBlaHQgPSBdaltdaVtldm9iYSAjblxuXF0pbihlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgPSBhblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjQqKjAxID4gKXNtdW4oeGFtIHJvIDQqKjAxLSA8IClzbXVuKG5pbSBmaW5cKSJcZWduYXIgZm8gdHVvIHNpIGsgcm8gbiJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KW4gPTwgayA9PCAxIGRuYSAwMDEgPTwgbiA9PCAxKCB0b24gZmluXCldMSArIG4gKiBuW2F0YWQodG5pID0ga25cKSldMSArIG4gKiBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gc211bm5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInJlbnJvYyBlaHQgbW9yZiBzZWxnbmF0Y2VyIGZvIHNtdVMiOiJ0IntbOiJ0c2lsIns="},450:{x:"Count equal pairs of cells reflected across the main diagonal. Exclude the diagonal itself.",in:"One square decimal matrix A.",out:"Print the count.",lim:"1 ≤ n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
nums = list(map(float, data[1:n * n + 1]))
if not (1 <= n <= 100 and len(nums) == n * n):
    raise ValueError("the size is wrong")
if not all(-10**4 <= v <= 10**4 for v in nums):
    raise ValueError("a number is out of range")
a = [nums[i * n:(i + 1) * n] for i in range(n)]
`,real:1e-6,t:[["There are no off-diagonal positions",`1
0`,"0","zero"],["Symmetric",`2
1.5 -2
-2 1.5`,"1"],["Positive and negative values occur together",`3
2 4 -3
1 0 -5
6 2 3`,"0"],["One positive entry",`1
1`,"0"],["One negative entry",`1
-1`,"0"],["All cells are zero",`2
0 0
0 0`,"1"],["Increasing along both axes",`2
1 2
3 4`,"0"],["Reverse order",`2
4 3
2 1`,"0"],["Symmetric mixed signs",`2
1 -2
-2 1`,"1"],["Includes 0.5 and −0.5",`2
0.5 -0.5
1.49 -1.51`,"0"],["Prime-rich square",`3
2 3 5
7 11 13
0 -1 4`,"0"],["All row, column and main diagonal sums match",`3
8 1 6
3 5 7
4 9 2`,"0"],["Both value limits occur in the matrix",`2
-10000 10000
10000 -10000`,"1"],["Exchanged identity rows",`3
0 1 0
1 0 0
0 0 1`,"3"],["Zero row with dependent rows",`3
1 2 -1
0 0 0
2 4 -2`,"0"],["Every value is negative",`3
-4 -9 -2
-7.5 -1 -8
-3 -6 -5`,"0","neg"],["Every value is the largest allowed",`3
10000 10000 10000
10000 10000 10000
10000 10000 10000`,"3","max"],["Every value is the smallest allowed",`3
-10000 -10000 -10000
-10000 -10000 -10000
-10000 -10000 -10000`,"3","min"],["Largest and smallest values mixed",`3
10000 -10000 10000
-10000 10000 -10000
10000 10000 -10000`,"2","max"],["Values very close to zero",`3
0.01 -0.01 0
0 0.02 -0.02
-0.01 0 0.01`,"0","min"],["A single cell",`1
-10000`,"0","one"],["Negative values, zeros and positive values",`3
-4.5 7.5 0
0 3.5 -2.5
5.5 0 -8.5`,"0","neg"],["Only zeros",`3
0 0 0
0 0 0
0 0 0`,"3","zero"],["A row and a column of zeros",`3
5.5 0 -2.5
0 0 0
-3.5 0 4.5`,"2","zero"],["Everything on one line","3 2 4 -3 1 0 -5 6 2 3","0","layout"],["One value on each line",`3
2
4
-3
1
0
-5
6
2
3`,"0","layout"],["The same numbers, written in unusual ways",`+3
+2. 4. -3.0
1. +0. -5.0
6 2 3`,"0","odd"],["Text where a number should be",`3
2 4 -3
1 0 -5
6 2 ten`,0,"bad"],["Almost a number",`3
2 4 -3
1 0.5. -5
6 2 3`,0,"bad"],["A number just below the limits",`3
-10000.01 4 -3
1 0 -5
6 2 3`,0,"out"],["A number just above the limits",`3
2 4 -3
1 0 -5
6 2 10000.01`,0,"out"],["The size is just below its limits","0",0,"out"],["A negative size","-2",0,"out"],["The size is just above its limits",`101
⟦i,10201,0,9,443,101⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3
2 4 -3
1 0 -5
6 2`,0,"miss"],["A number too large for a float",`3
2 4 -3
1 0 -5
6 2 1e400`,0,"over"],["nan, which stands for “not a number”",`3
2 4 -3
1 0 -5
6 2 nan`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000
2 4 -3
1 0 -5
6 2 3`,0,"over"]],big:{tpl:`{n}
⟦d,{nn},-10000,10000,443,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTIyLjIsMTM1LjAsMTMxLjBbOiJ5cCIsXTAxMjA0LDAxMTAxLDA2NTJbOiJzcGV0cyIsIi5zcmVibXVuIHdlZiBhIHlsbm8gc3BlZWsgdGkgLHhpcnRhbSBlaHQgc2VkaXNlQiAucmlhcCBoY2FlIHJvZiBlbm8gLHNub3NpcmFwbW9jIDIvKTEgkojiIG4obiI6InlodyIsIikxKE8iOiJlY2FwcyIsIimywm4oTyI6ImVtaXQiLCJuXCl0bnVvYyh0bmlycG5cMSA9KyB0bnVvYyAgICAgICAgICAgIG5cOl1pW11qW2EgPT0gXWpbXWlbYSBmaSAgICAgICAgblxlY25vIHJpYXAgaGNhZSAjICAgICAgIDopaShlZ25hciBuaSBqIHJvZiAgICBuXDopbihlZ25hciBuaSBpIHJvZm5cMCA9IHRudW9jblxuXF0pbihlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgPSBhblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOilzbXVuIG5pIHYgcm9mIDQqKjAxID08IHYgPTwgNCoqMDEtKGxsYSB0b24gZmluXCkiXGdub3J3IHNpIGV6aXMgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiAqIG4gPT0gKXNtdW4obmVsIGRuYSAwMDEgPTwgbiA9PCAxKCB0b24gZmluXCkpXTEgKyBuICogbjoxW2F0YWQgLHRhb2xmKHBhbSh0c2lsID0gc211bm5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsIm5vaXRjZWxmZXIgc3RpIGh0aXcgbGxlYyBoY2FlIGVyYXBtb0MiOiJ0IntbOiJ0c2lsIns="},451:{x:"How many rows decrease strictly?",in:"One square integer matrix A.",out:"Print the count.",lim:"1 ≤ n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
nums = list(map(int, data[1:n * n + 1]))
if not (1 <= n <= 100 and len(nums) == n * n):
    raise ValueError("the size is wrong")
if min(nums) < -10**4 or max(nums) > 10**4:
    raise ValueError("a number is out of range")
a = [nums[i * n:(i + 1) * n] for i in range(n)]
`,t:[["A single cell belongs to one row and one column",`1
0`,"1","zero"],["Several cells have identical values",`2
3 3
1 1`,"0"],["Positive and negative values occur together",`3
2 4 -3
1 0 -5
6 2 3`,"1"],["One positive entry",`1
1`,"1"],["One negative entry",`1
-1`,"1"],["All cells are zero",`2
0 0
0 0`,"0"],["Increasing along both axes",`2
1 2
3 4`,"0"],["Reverse order",`2
4 3
2 1`,"2"],["Symmetric mixed signs",`2
1 -2
-2 1`,"1"],["Several perfect numbers",`2
6 28
496 0`,"1"],["Prime-rich square",`3
2 3 5
7 11 13
0 -1 4`,"0"],["All row, column and main diagonal sums match",`3
8 1 6
3 5 7
4 9 2`,"0"],["Both value limits occur in the matrix",`2
-10000 10000
10000 -10000`,"1"],["Every value is negative",`3
-4 -9 -2
-7 -1 -8
-3 -6 -5`,"0","neg"],["Every value is the largest allowed",`3
10000 10000 10000
10000 10000 10000
10000 10000 10000`,"0","max"],["Every value is the smallest allowed",`3
-10000 -10000 -10000
-10000 -10000 -10000
-10000 -10000 -10000`,"0","min"],["Largest and smallest values mixed",`3
10000 -10000 10000
-10000 10000 -10000
10000 10000 -10000`,"0","max"],["A single cell",`1
-10000`,"1","one"],["Negative values, zeros and positive values",`3
-4 7 0
0 3 -2
5 0 -8`,"1","neg"],["Only zeros",`3
0 0 0
0 0 0
0 0 0`,"0","zero"],["A row and a column of zeros",`3
5 0 -2
0 0 0
-3 0 4`,"1","zero"],["Everything on one line","3 2 4 -3 1 0 -5 6 2 3","1","layout"],["One value on each line",`3
2
4
-3
1
0
-5
6
2
3`,"1","layout"],["The same numbers, written in unusual ways",`+3
002 +04 -03
001 +0 -05
6 2 3`,"1","odd"],["Text where a number should be",`3
2 4 -3
1 0 -5
6 2 abc`,0,"bad"],["Almost a number",`3
2 4 -3
1 12x -5
6 2 3`,0,"bad"],["A number just below the limits",`3
-10001 4 -3
1 0 -5
6 2 3`,0,"out"],["A number just above the limits",`3
2 4 -3
1 0 -5
6 2 10001`,0,"out"],["The size is just below its limits","0",0,"out"],["A negative size","-2",0,"out"],["The size is just above its limits",`101
⟦i,10201,0,9,444,101⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3
2 4 -3
1 0 -5
6 2`,0,"miss"],["A number with 31 digits",`3
2 4 -3
1 0 -5
6 2 1000000000000000000000000000000`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000
2 4 -3
1 0 -5
6 2 3`,0,"over"]],big:{tpl:`{n}
⟦i,{nn},-10000,10000,444,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTI5Ni4wLDgxLjAsOTQwLjBbOiJ5cCIsXTgyNTAzLDI2NzcsOTEwMls6InNwZXRzIiwiLnNyZWJtdW4gd2VmIGEgeWxubyBzcGVlayB0aSAseGlydGFtIGVodCBzZWRpc2VCIC5zd29yIG4gZWh0IGZvIGhjYWUgcm9mIHNub3NpcmFwbW9jIDEgkojiIG4gdHNvbSB0QSI6InlodyIsIikxKE8iOiJlY2FwcyIsIimywm4oTyI6ImVtaXQiLCJuXCkpKSkxIC0gbihlZ25hciBuaSBqIHJvZiBdMSArIGpbd29yID4gXWpbd29yKGxsYSBmaSBhIG5pIHdvciByb2YgMShtdXModG5pcnBuXG5cXSluKGVnbmFyIG5pIGkgcm9mIF1uICogKTEgKyBpKDpuICogaVtzbXVuWyA9IGFuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6NCoqMDEgPiApc211bih4YW0gcm8gNCoqMDEtIDwgKXNtdW4obmltIGZpblwpIlxnbm9ydyBzaSBlemlzIGVodCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KW4gKiBuID09IClzbXVuKG5lbCBkbmEgMDAxID08IG4gPTwgMSggdG9uIGZpblwpKV0xICsgbiAqIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBzbXVublwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwid29yIGhjYWUgbmkgc3J1b2JoZ2llbiBlcmFwbW9DIjoidCJ7WzoidHNpbCJ7"},452:{x:"Count strict local maxima.",in:"One square decimal matrix A.",out:"Print the count.",lim:"1 ≤ n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
nums = list(map(float, data[1:n * n + 1]))
if not (1 <= n <= 100 and len(nums) == n * n):
    raise ValueError("the size is wrong")
if not all(-10**4 <= v <= 10**4 for v in nums):
    raise ValueError("a number is out of range")
a = [nums[i * n:(i + 1) * n] for i in range(n)]
`,real:1e-6,t:[["An isolated cell has no neighbors",`1
0`,"0","zero"],["Symmetric",`2
1.5 -2
-2 1.5`,"0"],["Positive and negative values occur together",`3
2 4 -3
1 0 -5
6 2 3`,"3"],["One positive entry",`1
1`,"0"],["One negative entry",`1
-1`,"0"],["All cells are zero",`2
0 0
0 0`,"0"],["Increasing along both axes",`2
1 2
3 4`,"1"],["Reverse order",`2
4 3
2 1`,"1"],["Symmetric mixed signs",`2
1 -2
-2 1`,"0"],["Includes 0.5 and −0.5",`2
0.5 -0.5
1.49 -1.51`,"1"],["Prime-rich square",`3
2 3 5
7 11 13
0 -1 4`,"1"],["All row, column and main diagonal sums match",`3
8 1 6
3 5 7
4 9 2`,"2"],["Both value limits occur in the matrix",`2
-10000 10000
10000 -10000`,"0"],["Every value is negative",`3
-4 -9 -2
-7.5 -1 -8
-3 -6 -5`,"1","neg"],["Every value is the largest allowed",`3
10000 10000 10000
10000 10000 10000
10000 10000 10000`,"0","max"],["Every value is the smallest allowed",`3
-10000 -10000 -10000
-10000 -10000 -10000
-10000 -10000 -10000`,"0","min"],["Largest and smallest values mixed",`3
10000 -10000 10000
-10000 10000 -10000
10000 10000 -10000`,"0","max"],["Values very close to zero",`3
0.01 -0.01 0
0 0.02 -0.02
-0.01 0 0.01`,"1","min"],["A single cell",`1
-10000`,"0","one"],["Negative values, zeros and positive values",`3
-4.5 7.5 0
0 3.5 -2.5
5.5 0 -8.5`,"2","neg"],["Only zeros",`3
0 0 0
0 0 0
0 0 0`,"0","zero"],["A row and a column of zeros",`3
5.5 0 -2.5
0 0 0
-3.5 0 4.5`,"2","zero"],["Everything on one line","3 2 4 -3 1 0 -5 6 2 3","3","layout"],["One value on each line",`3
2
4
-3
1
0
-5
6
2
3`,"3","layout"],["The same numbers, written in unusual ways",`+3
+2. 4. -3.0
1. +0. -5.0
6 2 3`,"3","odd"],["Text where a number should be",`3
2 4 -3
1 0 -5
6 2 x`,0,"bad"],["Almost a number",`3
2 4 -3
1 2,5 -5
6 2 3`,0,"bad"],["A number just below the limits",`3
-10000.01 4 -3
1 0 -5
6 2 3`,0,"out"],["A number just above the limits",`3
2 4 -3
1 0 -5
6 2 10000.01`,0,"out"],["The size is just below its limits","0",0,"out"],["A negative size","-2",0,"out"],["The size is just above its limits",`101
⟦i,10201,0,9,445,101⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3
2 4 -3
1 0 -5
6 2`,0,"miss"],["A number too large for a float",`3
2 4 -3
1 0 -5
6 2 1e400`,0,"over"],["nan, which stands for “not a number”",`3
2 4 -3
1 0 -5
6 2 nan`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000
2 4 -3
1 0 -5
6 2 3`,0,"over"]],big:{tpl:`{n}
⟦d,{nn},-10000,10000,445,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTIuMDIsMzEuNSw5NzkuMFs6InlwIixdMzY2ODAzLDk0NTY3LDA0ODgxWzoic3BldHMiLCIuc3JlYm11biB3ZWYgYSB5bG5vIHNwZWVrIHRpICx4aXJ0YW0gZWh0IHNlZGlzZUIgLnNydW9iaGdpZW4gOCB0c29tIHRhIGh0aXcgdGkgc2VyYXBtb2MgZG5hIGVjbm8gc2xsZWMgssJuIGVodCBmbyBoY2FlIHN0aXNpdiB0SSI6InlodyIsIikxKE8iOiJlY2FwcyIsIimywm4oTyI6ImVtaXQiLCJuXCl0bnVvYyh0bmlycG5cMSA9KyB0bnVvYyAgICAgICAgICAgIG5ccnVvYmhnaWVuIG9uIHNhaCBsbGVjIGVsZ25pcyBhICMgICA6KXJhZW4oeGFtID4gXWpbXWlbYSBkbmEgcmFlbiBmaSAgICAgICAgblwpaiAsaShkbnVvcmEgPSByYWVuICAgICAgICBuXDopbihlZ25hciBuaSBqIHJvZiAgICBuXDopbihlZ25hciBuaSBpIHJvZm5cMCA9IHRudW9jblxuXG5cXSlqICxpKCA9ISApeSAseCggZmkgKSluICwyICsgaihuaW0gLCkwICwxIC0gaih4YW0oZWduYXIgbmkgeSByb2YgICAgICAgICAgICBuXCkpbiAsMiArIGkobmltICwpMCAsMSAtIGkoeGFtKGVnbmFyIG5pIHggcm9mIF15W114W2FbIG5ydXRlciAgICBuXGxsZWMgYSBmbyBzcnVvYmhnaWVuIDggb3QgcHUgZWh0IGZvIHNldWxhdiBlaHQgIyAgICAgICAgICAgIDopaiAsaShkbnVvcmEgZmVkblxuXG5cXSluKGVnbmFyIG5pIGkgcm9mIF1uICogKTEgKyBpKDpuICogaVtzbXVuWyA9IGFuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KXNtdW4gbmkgdiByb2YgNCoqMDEgPTwgdiA9PCA0KiowMS0obGxhIHRvbiBmaW5cKSJcZ25vcncgc2kgZXppcyBlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiluICogbiA9PSApc211bihuZWwgZG5hIDAwMSA9PCBuID08IDEoIHRvbiBmaW5cKSldMSArIG4gKiBuOjFbYXRhZCAsdGFvbGYocGFtKHRzaWwgPSBzbXVublwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwic3J1b2JoZ2llbiBzdGkgaHRpdyBsbGVjIGhjYWUgZXJhcG1vQyI6InQie1s6InRzaWwiew=="},453:{x:"Count the positive entries on the main diagonal.",in:"One square integer matrix A.",out:"Print the count.",lim:"1 ≤ n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
nums = list(map(int, data[1:n * n + 1]))
if not (1 <= n <= 100 and len(nums) == n * n):
    raise ValueError("the size is wrong")
if min(nums) < -10**4 or max(nums) > 10**4:
    raise ValueError("a number is out of range")
a = [nums[i * n:(i + 1) * n] for i in range(n)]
`,t:[["A single cell belongs to one row and one column",`1
0`,"0","zero"],["Several cells have identical values",`2
3 3
1 1`,"2"],["Positive and negative values occur together",`3
2 4 -3
1 0 -5
6 2 3`,"2"],["One positive entry",`1
1`,"1"],["One negative entry",`1
-1`,"0"],["All cells are zero",`2
0 0
0 0`,"0"],["Increasing along both axes",`2
1 2
3 4`,"2"],["Reverse order",`2
4 3
2 1`,"2"],["Symmetric mixed signs",`2
1 -2
-2 1`,"2"],["Several perfect numbers",`2
6 28
496 0`,"1"],["Prime-rich square",`3
2 3 5
7 11 13
0 -1 4`,"3"],["All row, column and main diagonal sums match",`3
8 1 6
3 5 7
4 9 2`,"3"],["Both value limits occur in the matrix",`2
-10000 10000
10000 -10000`,"0"],["Every value is negative",`3
-4 -9 -2
-7 -1 -8
-3 -6 -5`,"0","neg"],["Every value is the largest allowed",`3
10000 10000 10000
10000 10000 10000
10000 10000 10000`,"3","max"],["Every value is the smallest allowed",`3
-10000 -10000 -10000
-10000 -10000 -10000
-10000 -10000 -10000`,"0","min"],["Largest and smallest values mixed",`3
10000 -10000 10000
-10000 10000 -10000
10000 10000 -10000`,"2","max"],["A single cell",`1
-10000`,"0","one"],["Negative values, zeros and positive values",`3
-4 7 0
0 3 -2
5 0 -8`,"1","neg"],["Only zeros",`3
0 0 0
0 0 0
0 0 0`,"0","zero"],["A row and a column of zeros",`3
5 0 -2
0 0 0
-3 0 4`,"2","zero"],["Everything on one line","3 2 4 -3 1 0 -5 6 2 3","2","layout"],["One value on each line",`3
2
4
-3
1
0
-5
6
2
3`,"2","layout"],["The same numbers, written in unusual ways",`+3
002 +04 -03
001 +0 -05
6 2 3`,"2","odd"],["Text where a number should be",`3
2 4 -3
1 0 -5
6 2 two`,0,"bad"],["Almost a number",`3
2 4 -3
1 1O -5
6 2 3`,0,"bad"],["A number just below the limits",`3
-10001 4 -3
1 0 -5
6 2 3`,0,"out"],["A number just above the limits",`3
2 4 -3
1 0 -5
6 2 10001`,0,"out"],["The size is just below its limits","0",0,"out"],["A negative size","-2",0,"out"],["The size is just above its limits",`101
⟦i,10201,0,9,446,101⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3
2 4 -3
1 0 -5
6 2`,0,"miss"],["A number with 31 digits",`3
2 4 -3
1 0 -5
6 2 1000000000000000000000000000000`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000
2 4 -3
1 0 -5
6 2 3`,0,"over"]],big:{tpl:`{n}
⟦i,{nn},-10000,10000,446,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTYwNy4wLDY2MS4wLDcxNDAuMFs6InlwIixdNzUyMDMsNzM2Nyw1NDkxWzoic3BldHMiLCIuc3JlYm11biB3ZWYgYSB5bG5vIHNwZWVrIHRpICx4aXJ0YW0gZWh0IHNlZGlzZUIgLmxhbm9nYWlkIGVodCBmbyBzbGxlYyBuIGVodCB5bG5vIHN0aXNpdiB0aSAsdGFodCByZXRmYSA7c3BldHMgssJuIHNla2F0IHhpcnRhbSBlaHQgZ25pZGFlUiI6InlodyIsIikxKE8iOiJlY2FwcyIsIimywm4oTyI6ImVtaXQiLCJuXCkpMCA+IF1pW11pW2EgZmkgKW4oZWduYXIgbmkgaSByb2YgMShtdXModG5pcnBuXG5cXSluKGVnbmFyIG5pIGkgcm9mIF1uICogKTEgKyBpKDpuICogaVtzbXVuWyA9IGFuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6NCoqMDEgPiApc211bih4YW0gcm8gNCoqMDEtIDwgKXNtdW4obmltIGZpblwpIlxnbm9ydyBzaSBlemlzIGVodCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KW4gKiBuID09IClzbXVuKG5lbCBkbmEgMDAxID08IG4gPTwgMSggdG9uIGZpblwpKV0xICsgbiAqIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBzbXVublwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwieGVkbmkgZW5vIGVzVSI6InQie1s6InRzaWwiew=="},454:{x:"Count the negative entries on the secondary diagonal.",in:"One square integer matrix A.",out:"Print the count.",lim:"1 ≤ n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
nums = list(map(int, data[1:n * n + 1]))
if not (1 <= n <= 100 and len(nums) == n * n):
    raise ValueError("the size is wrong")
if min(nums) < -10**4 or max(nums) > 10**4:
    raise ValueError("a number is out of range")
a = [nums[i * n:(i + 1) * n] for i in range(n)]
`,t:[["A single cell belongs to one row and one column",`1
0`,"0","zero"],["Several cells have identical values",`2
3 3
1 1`,"0"],["Positive and negative values occur together",`3
2 4 -3
1 0 -5
6 2 3`,"1"],["One positive entry",`1
1`,"0"],["One negative entry",`1
-1`,"1"],["All cells are zero",`2
0 0
0 0`,"0"],["Increasing along both axes",`2
1 2
3 4`,"0"],["Reverse order",`2
4 3
2 1`,"0"],["Symmetric mixed signs",`2
1 -2
-2 1`,"2"],["Several perfect numbers",`2
6 28
496 0`,"0"],["Prime-rich square",`3
2 3 5
7 11 13
0 -1 4`,"0"],["All row, column and main diagonal sums match",`3
8 1 6
3 5 7
4 9 2`,"0"],["Both value limits occur in the matrix",`2
-10000 10000
10000 -10000`,"0"],["Every value is negative",`3
-4 -9 -2
-7 -1 -8
-3 -6 -5`,"3","neg"],["Every value is the largest allowed",`3
10000 10000 10000
10000 10000 10000
10000 10000 10000`,"0","max"],["Every value is the smallest allowed",`3
-10000 -10000 -10000
-10000 -10000 -10000
-10000 -10000 -10000`,"3","min"],["Largest and smallest values mixed",`3
10000 -10000 10000
-10000 10000 -10000
10000 10000 -10000`,"0","max"],["A single cell",`1
-10000`,"1","one"],["Negative values, zeros and positive values",`3
-4 7 0
0 3 -2
5 0 -8`,"0","neg"],["Only zeros",`3
0 0 0
0 0 0
0 0 0`,"0","zero"],["A row and a column of zeros",`3
5 0 -2
0 0 0
-3 0 4`,"2","zero"],["Everything on one line","3 2 4 -3 1 0 -5 6 2 3","1","layout"],["One value on each line",`3
2
4
-3
1
0
-5
6
2
3`,"1","layout"],["The same numbers, written in unusual ways",`+3
002 +04 -03
001 +0 -05
6 2 3`,"1","odd"],["Text where a number should be",`3
2 4 -3
1 0 -5
6 2 hello`,0,"bad"],["Almost a number",`3
2 4 -3
1 --4 -5
6 2 3`,0,"bad"],["A number just below the limits",`3
-10001 4 -3
1 0 -5
6 2 3`,0,"out"],["A number just above the limits",`3
2 4 -3
1 0 -5
6 2 10001`,0,"out"],["The size is just below its limits","0",0,"out"],["A negative size","-2",0,"out"],["The size is just above its limits",`101
⟦i,10201,0,9,447,101⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3
2 4 -3
1 0 -5
6 2`,0,"miss"],["A number with 31 digits",`3
2 4 -3
1 0 -5
6 2 -1000000000000000000000000000000`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000
2 4 -3
1 0 -5
6 2 3`,0,"over"]],big:{tpl:`{n}
⟦i,{nn},-10000,10000,447,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTI4Ni4wLDQ2MS4wLDcxNDAuMFs6InlwIixdMTYyMDMsNTM2NywxNTkxWzoic3BldHMiLCIuc3JlYm11biB3ZWYgYSB5bG5vIHNwZWVrIHRpICx4aXJ0YW0gZWh0IHNlZGlzZUIgLmxhbm9nYWlkIGVodCBmbyBzbGxlYyBuIGVodCB5bG5vIHN0aXNpdiB0aSAsdGFodCByZXRmYSA7c3BldHMgssJuIHNla2F0IHhpcnRhbSBlaHQgZ25pZGFlUiI6InlodyIsIikxKE8iOiJlY2FwcyIsIimywm4oTyI6ImVtaXQiLCJuXDAgb3QgbndvZCAxIC0gbiBtb3JmIHNlb2cgbm11bG9jIGVodCAjICAgKSkwIDwgXWkgLSAxIC0gbltdaVthIGZpICluKGVnbmFyIG5pIGkgcm9mIDEobXVzKHRuaXJwblxuXF0pbihlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgPSBhblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjQqKjAxID4gKXNtdW4oeGFtIHJvIDQqKjAxLSA8IClzbXVuKG5pbSBmaW5cKSJcZ25vcncgc2kgZXppcyBlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiluICogbiA9PSApc211bihuZWwgZG5hIDAwMSA9PCBuID08IDEoIHRvbiBmaW5cKSldMSArIG4gKiBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gc211bm5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInhlZG5pIGVubyBlc1UiOiJ0IntbOiJ0c2lsIns="},455:{x:"Count the even entries strictly above the main diagonal.",in:"One square integer matrix A.",out:"Print the count.",lim:"1 ≤ n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
nums = list(map(int, data[1:n * n + 1]))
if not (1 <= n <= 100 and len(nums) == n * n):
    raise ValueError("the size is wrong")
if min(nums) < -10**4 or max(nums) > 10**4:
    raise ValueError("a number is out of range")
a = [nums[i * n:(i + 1) * n] for i in range(n)]
`,t:[["There are no off-diagonal positions",`1
0`,"0","zero"],["Several cells have identical values",`2
3 3
1 1`,"0"],["Positive and negative values occur together",`3
2 4 -3
1 0 -5
6 2 3`,"1"],["One positive entry",`1
1`,"0"],["One negative entry",`1
-1`,"0"],["All cells are zero",`2
0 0
0 0`,"1"],["Increasing along both axes",`2
1 2
3 4`,"1"],["Reverse order",`2
4 3
2 1`,"0"],["Symmetric mixed signs",`2
1 -2
-2 1`,"1"],["Several perfect numbers",`2
6 28
496 0`,"1"],["Prime-rich square",`3
2 3 5
7 11 13
0 -1 4`,"0"],["All row, column and main diagonal sums match",`3
8 1 6
3 5 7
4 9 2`,"1"],["Both value limits occur in the matrix",`2
-10000 10000
10000 -10000`,"1"],["Every value is negative",`3
-4 -9 -2
-7 -1 -8
-3 -6 -5`,"2","neg"],["Every value is the largest allowed",`3
10000 10000 10000
10000 10000 10000
10000 10000 10000`,"3","max"],["Every value is the smallest allowed",`3
-10000 -10000 -10000
-10000 -10000 -10000
-10000 -10000 -10000`,"3","min"],["Largest and smallest values mixed",`3
10000 -10000 10000
-10000 10000 -10000
10000 10000 -10000`,"3","max"],["A single cell",`1
-10000`,"0","one"],["Negative values, zeros and positive values",`3
-4 7 0
0 3 -2
5 0 -8`,"2","neg"],["Only zeros",`3
0 0 0
0 0 0
0 0 0`,"3","zero"],["A row and a column of zeros",`3
5 0 -2
0 0 0
-3 0 4`,"3","zero"],["Everything on one line","3 2 4 -3 1 0 -5 6 2 3","1","layout"],["One value on each line",`3
2
4
-3
1
0
-5
6
2
3`,"1","layout"],["The same numbers, written in unusual ways",`+3
002 +04 -03
001 +0 -05
6 2 3`,"1","odd"],["Text where a number should be",`3
2 4 -3
1 0 -5
6 2 ?`,0,"bad"],["Almost a number",`3
2 4 -3
1 5a -5
6 2 3`,0,"bad"],["A number just below the limits",`3
-10001 4 -3
1 0 -5
6 2 3`,0,"out"],["A number just above the limits",`3
2 4 -3
1 0 -5
6 2 10001`,0,"out"],["The size is just below its limits","0",0,"out"],["A negative size","-2",0,"out"],["The size is just above its limits",`101
⟦i,10201,0,9,448,101⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3
2 4 -3
1 0 -5
6 2`,0,"miss"],["A number with 31 digits",`3
2 4 -3
1 0 -5
6 2 1000000000000000000000000000000`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000
2 4 -3
1 0 -5
6 2 3`,0,"over"]],big:{tpl:`{n}
⟦i,{nn},-10000,10000,448,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTc2OS4wLDQzMi4wLDk1MC4wWzoieXAiLF01NTY3MywwNTQ5LDk4MzJbOiJzcGV0cyIsIi5zcmVibXVuIHdlZiBhIHlsbm8gc3BlZWsgdGkgLHhpcnRhbSBlaHQgc2VkaXNlQiAuMDAxID0gbiByb2YgMDU5LDQgLGxhbm9nYWlkIGVodCBmbyBlZGlzIHRhaHQgbm8gc2xsZWMgMi8pMSCSiOIgbihuIGVodCB5bG5vIHN0aXNpdiB0SSI6InlodyIsIikxKE8iOiJlY2FwcyIsIimywm4oTyI6ImVtaXQiLCJuXCkpMCA9PSAyICUgXWpbXWlbYSBmaSApbiAsMSArIGkoZWduYXIgbmkgaiByb2YgKW4oZWduYXIgbmkgaSByb2YgMShtdXModG5pcnBuXG5cXSluKGVnbmFyIG5pIGkgcm9mIF1uICogKTEgKyBpKDpuICogaVtzbXVuWyA9IGFuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6NCoqMDEgPiApc211bih4YW0gcm8gNCoqMDEtIDwgKXNtdW4obmltIGZpblwpIlxnbm9ydyBzaSBlemlzIGVodCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KW4gKiBuID09IClzbXVuKG5lbCBkbmEgMDAxID08IG4gPTwgMSggdG9uIGZpblwpKV0xICsgbiAqIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBzbXVublwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwibGFub2dhaWQgZWh0IHJldGZhIHdvciBoY2FlIHRyYXRTIjoidCJ7WzoidHNpbCJ7"},456:{x:"Is the main diagonal strictly increasing?",in:"One square decimal matrix A.",out:"Print 1 for yes and 0 for no.",lim:"1 ≤ n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
nums = list(map(float, data[1:n * n + 1]))
if not (1 <= n <= 100 and len(nums) == n * n):
    raise ValueError("the size is wrong")
if not all(-10**4 <= v <= 10**4 for v in nums):
    raise ValueError("a number is out of range")
a = [nums[i * n:(i + 1) * n] for i in range(n)]
`,real:1e-6,t:[["A single cell belongs to one row and one column",`1
2`,"1"],["Equal entries",`2
3 0
1 3`,"0"],["Increasing diagonal",`3
-3 2 4
8 0 9
2 3 1`,"1"],["One positive entry",`1
1`,"1"],["One negative entry",`1
-1`,"1"],["All cells are zero",`2
0 0
0 0`,"0"],["Increasing along both axes",`2
1 2
3 4`,"1"],["Reverse order",`2
4 3
2 1`,"0"],["Symmetric mixed signs",`2
1 -2
-2 1`,"0"],["Includes 0.5 and −0.5",`2
0.5 -0.5
1.49 -1.51`,"0"],["Prime-rich square",`3
2 3 5
7 11 13
0 -1 4`,"0"],["All row, column and main diagonal sums match",`3
8 1 6
3 5 7
4 9 2`,"0"],["Both value limits occur in the matrix",`2
-10000 10000
10000 -10000`,"0"],["Every value is negative",`3
-4 -9 -2
-7.5 -1 -8
-3 -6 -5`,"0","neg"],["Every value is the largest allowed",`3
10000 10000 10000
10000 10000 10000
10000 10000 10000`,"0","max"],["Every value is the smallest allowed",`3
-10000 -10000 -10000
-10000 -10000 -10000
-10000 -10000 -10000`,"0","min"],["Largest and smallest values mixed",`3
10000 -10000 10000
-10000 10000 -10000
10000 10000 -10000`,"0","max"],["Values very close to zero",`3
0.01 -0.01 0
0 0.02 -0.02
-0.01 0 0.01`,"0","min"],["A single cell",`1
-10000`,"1","one"],["Negative values, zeros and positive values",`3
-4.5 7.5 0
0 3.5 -2.5
5.5 0 -8.5`,"0","neg"],["Only zeros",`3
0 0 0
0 0 0
0 0 0`,"0","zero"],["A row and a column of zeros",`3
5.5 0 -2.5
0 0 0
-3.5 0 4.5`,"0","zero"],["A single zero",`1
0`,"1","zero"],["Everything on one line","3 -3 2 4 8 0 9 2 3 1","1","layout"],["One value on each line",`3
-3
2
4
8
0
9
2
3
1`,"1","layout"],["The same numbers, written in unusual ways",`+3
-3. 2. +4.0
8. +0. 9.0
2 3 1`,"1","odd"],["Text where a number should be",`3
-3 2 4
8 0 9
2 3 ten`,0,"bad"],["Almost a number",`3
-3 2 4
8 0.5. 9
2 3 1`,0,"bad"],["A number just below the limits",`3
-10000.01 2 4
8 0 9
2 3 1`,0,"out"],["A number just above the limits",`3
-3 2 4
8 0 9
2 3 10000.01`,0,"out"],["The size is just below its limits","0",0,"out"],["A negative size","-2",0,"out"],["The size is just above its limits",`101
⟦i,10201,0,9,449,101⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3
-3 2 4
8 0 9
2 3`,0,"miss"],["A number too large for a float",`3
-3 2 4
8 0 9
2 3 1e400`,0,"over"],["nan, which stands for “not a number”",`3
-3 2 4
8 0 9
2 3 nan`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000
-3 2 4
8 0 9
2 3 1`,0,"over"]],big:{tpl:`{n}
⟦d,{nn},-10000,10000,449,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTY3LjEsNDE0LjAsMzAxLjBbOiJ5cCIsXTAxMTAzLDA2NTcsMDE5MVs6InNwZXRzIiwiLnNyZWJtdW4gd2VmIGEgeWxubyBzcGVlayB0aSAseGlydGFtIGVodCBzZWRpc2VCIC5yZWRybyBmbyB0dW8gcmlhcCB0c3JpZiBlaHQgdGEgZ25pcHBvdHMgLHNub3NpcmFwbW9jIDEgkojiIG4gdHNvbSB0YSAsdGFodCByZXRmYSA7c3BldHMgssJuIHNla2F0IHhpcnRhbSBlaHQgZ25pZGFlUiI6InlodyIsIikxKE8iOiJlY2FwcyIsIimywm4oTyI6ImVtaXQiLCJuXCkwIGVzbGUgKSkxIC0gbihlZ25hciBuaSBpIHJvZiBdMSArIGlbXTEgKyBpW2EgPCBdaVtdaVthKGxsYSBmaSAxKHRuaXJwblxuXF0pbihlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgPSBhblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOilzbXVuIG5pIHYgcm9mIDQqKjAxID08IHYgPTwgNCoqMDEtKGxsYSB0b24gZmluXCkiXGdub3J3IHNpIGV6aXMgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiAqIG4gPT0gKXNtdW4obmVsIGRuYSAwMDEgPTwgbiA9PCAxKCB0b24gZmluXCkpXTEgKyBuICogbjoxW2F0YWQgLHRhb2xmKHBhbSh0c2lsID0gc211bm5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsImxhbm9nYWlkIGVodCBubyBzcnVvYmhnaWVuIGVyYXBtb0MiOiJ0IntbOiJ0c2lsIns="},457:{x:"Is the matrix symmetric across its main diagonal?",in:"One square integer matrix A.",out:"Print 1 for yes and 0 for no.",lim:"1 ≤ n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
nums = list(map(int, data[1:n * n + 1]))
if not (1 <= n <= 100 and len(nums) == n * n):
    raise ValueError("the size is wrong")
if min(nums) < -10**4 or max(nums) > 10**4:
    raise ValueError("a number is out of range")
a = [nums[i * n:(i + 1) * n] for i in range(n)]
`,t:[["A single cell belongs to one row and one column",`1
2`,"1"],["Symmetric",`2
1 2
2 1`,"1"],["Asymmetric",`3
1 2 3
4 5 2
7 4 1`,"0"],["One positive entry",`1
1`,"1"],["One negative entry",`1
-1`,"1"],["All cells are zero",`2
0 0
0 0`,"1"],["Increasing along both axes",`2
1 2
3 4`,"0"],["Reverse order",`2
4 3
2 1`,"0"],["Symmetric mixed signs",`2
1 -2
-2 1`,"1"],["Several perfect numbers",`2
6 28
496 0`,"0"],["Prime-rich square",`3
2 3 5
7 11 13
0 -1 4`,"0"],["All row, column and main diagonal sums match",`3
8 1 6
3 5 7
4 9 2`,"0"],["Both value limits occur in the matrix",`2
-10000 10000
10000 -10000`,"1"],["Exchanged identity rows",`3
0 1 0
1 0 0
0 0 1`,"1"],["Zero row with dependent rows",`3
1 2 -1
0 0 0
2 4 -2`,"0"],["Every value is negative",`3
-4 -9 -2
-7 -1 -8
-3 -6 -5`,"0","neg"],["Every value is the largest allowed",`3
10000 10000 10000
10000 10000 10000
10000 10000 10000`,"1","max"],["Every value is the smallest allowed",`3
-10000 -10000 -10000
-10000 -10000 -10000
-10000 -10000 -10000`,"1","min"],["Largest and smallest values mixed",`3
10000 -10000 10000
-10000 10000 -10000
10000 10000 -10000`,"0","max"],["A single cell",`1
-10000`,"1","one"],["Negative values, zeros and positive values",`3
-4 7 0
0 3 -2
5 0 -8`,"0","neg"],["Only zeros",`3
0 0 0
0 0 0
0 0 0`,"1","zero"],["A row and a column of zeros",`3
5 0 -2
0 0 0
-3 0 4`,"0","zero"],["A single zero",`1
0`,"1","zero"],["Everything on one line","3 1 2 3 4 5 2 7 4 1","0","layout"],["One value on each line",`3
1
2
3
4
5
2
7
4
1`,"0","layout"],["The same numbers, written in unusual ways",`+3
001 +02 +3
004 +05 +2
7 4 1`,"0","odd"],["Text where a number should be",`3
1 2 3
4 5 2
7 4 abc`,0,"bad"],["Almost a number",`3
1 2 3
4 12x 2
7 4 1`,0,"bad"],["A number just below the limits",`3
-10001 2 3
4 5 2
7 4 1`,0,"out"],["A number just above the limits",`3
1 2 3
4 5 2
7 4 10001`,0,"out"],["The size is just below its limits","0",0,"out"],["A negative size","-2",0,"out"],["The size is just above its limits",`101
⟦i,10201,0,9,450,101⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3
1 2 3
4 5 2
7 4`,0,"miss"],["A number with 31 digits",`3
1 2 3
4 5 2
7 4 1000000000000000000000000000000`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000
1 2 3
4 5 2
7 4 1`,0,"over"]],big:{tpl:`{n}
⟦i,{nn},-10000,10000,450,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTM4Ni4wLDI2MS4wLDQwNDAuMFs6InlwIixdMjExMDMsMjY1NywyMTkxWzoic3BldHMiLCIuc3JlYm11biB3ZWYgYSB5bG5vIHNwZWVrIHRpICx4aXJ0YW0gZWh0IHNlZGlzZUIgLmVjbmVyZWZmaWQgdHNyaWYgZWh0IHRhIGduaXBwb3RzICxzbm9zaXJhcG1vYyAyLykxIJKI4iBuKG4gdHNvbSB0QSI6InlodyIsIikxKE8iOiJlY2FwcyIsIimywm4oTyI6ImVtaXQiLCJuXCkwIGVzbGUgKSlpKGVnbmFyIG5pIGogcm9mICluKGVnbmFyIG5pIGkgcm9mIF1pW11qW2EgPT0gXWpbXWlbYShsbGEgZmkgMSh0bmlycG5cblxdKW4oZWduYXIgbmkgaSByb2YgXW4gKiApMSArIGkoOm4gKiBpW3NtdW5bID0gYW5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDo0KiowMSA+IClzbXVuKHhhbSBybyA0KiowMS0gPCApc211bihuaW0gZmluXCkiXGdub3J3IHNpIGV6aXMgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiAqIG4gPT0gKXNtdW4obmVsIGRuYSAwMDEgPTwgbiA9PCAxKCB0b24gZmluXCkpXTEgKyBuICogbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IHNtdW5uXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJub2l0Y2VsZmVyIHN0aSBodGl3IGxsZWMgaGNhZSBlcmFwbW9DIjoidCJ7WzoidHNpbCJ7"},458:{x:"Is the matrix symmetric across its secondary diagonal?",in:"One square integer matrix A.",out:"Print 1 for yes and 0 for no.",lim:"1 ≤ n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
nums = list(map(int, data[1:n * n + 1]))
if not (1 <= n <= 100 and len(nums) == n * n):
    raise ValueError("the size is wrong")
if min(nums) < -10**4 or max(nums) > 10**4:
    raise ValueError("a number is out of range")
a = [nums[i * n:(i + 1) * n] for i in range(n)]
`,t:[["A single cell belongs to one row and one column",`1
1`,"1"],["Asymmetric",`2
1 2
3 4`,"0"],["Symmetric",`3
1 2 3
4 5 2
7 4 1`,"1"],["One negative entry",`1
-1`,"1"],["All cells are zero",`2
0 0
0 0`,"1"],["Reverse order",`2
4 3
2 1`,"0"],["Symmetric mixed signs",`2
1 -2
-2 1`,"1"],["Several perfect numbers",`2
6 28
496 0`,"0"],["Prime-rich square",`3
2 3 5
7 11 13
0 -1 4`,"0"],["All row, column and main diagonal sums match",`3
8 1 6
3 5 7
4 9 2`,"0"],["Both value limits occur in the matrix",`2
-10000 10000
10000 -10000`,"1"],["Exchanged identity rows",`3
0 1 0
1 0 0
0 0 1`,"0"],["Zero row with dependent rows",`3
1 2 -1
0 0 0
2 4 -2`,"0"],["Every value is negative",`3
-4 -9 -2
-7 -1 -8
-3 -6 -5`,"0","neg"],["Every value is the largest allowed",`3
10000 10000 10000
10000 10000 10000
10000 10000 10000`,"1","max"],["Every value is the smallest allowed",`3
-10000 -10000 -10000
-10000 -10000 -10000
-10000 -10000 -10000`,"1","min"],["Largest and smallest values mixed",`3
10000 -10000 10000
-10000 10000 -10000
10000 10000 -10000`,"0","max"],["A single cell",`1
-10000`,"1","one"],["Negative values, zeros and positive values",`3
-4 7 0
0 3 -2
5 0 -8`,"0","neg"],["Only zeros",`3
0 0 0
0 0 0
0 0 0`,"1","zero"],["A row and a column of zeros",`3
5 0 -2
0 0 0
-3 0 4`,"0","zero"],["A single zero",`1
0`,"1","zero"],["Everything on one line","3 1 2 3 4 5 2 7 4 1","1","layout"],["One value on each line",`3
1
2
3
4
5
2
7
4
1`,"1","layout"],["The same numbers, written in unusual ways",`+3
001 +02 +3
004 +05 +2
7 4 1`,"1","odd"],["Text where a number should be",`3
1 2 3
4 5 2
7 4 x`,0,"bad"],["Almost a number",`3
1 2 3
4 3.5 2
7 4 1`,0,"bad"],["A number just below the limits",`3
-10001 2 3
4 5 2
7 4 1`,0,"out"],["A number just above the limits",`3
1 2 3
4 5 2
7 4 10001`,0,"out"],["The size is just below its limits","0",0,"out"],["A negative size","-2",0,"out"],["The size is just above its limits",`101
⟦i,10201,0,9,451,101⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3
1 2 3
4 5 2
7 4`,0,"miss"],["A number with 31 digits",`3
1 2 3
4 5 2
7 4 -1000000000000000000000000000000`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000
1 2 3
4 5 2
7 4 1`,0,"over"]],big:{tpl:`{n}
⟦i,{nn},-10000,10000,451,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTU2Ni4wLDQ2MS4wLDYwNDAuMFs6InlwIixdMjExMDMsMjY1NywyMTkxWzoic3BldHMiLCIuc3JlYm11biB3ZWYgYSB5bG5vIHNwZWVrIHRpICx4aXJ0YW0gZWh0IHNlZGlzZUIgLmVjbmVyZWZmaWQgdHNyaWYgZWh0IHRhIGduaXBwb3RzICxzbm9zaXJhcG1vYyAyLykxIJKI4iBuKG4gdHNvbSB0QSI6InlodyIsIikxKE8iOiJlY2FwcyIsIimywm4oTyI6ImVtaXQiLCJuXCkwIGVzbGUga28gZmkgMSh0bmlycG5cKSlpIC0gMSAtIG4oZWduYXIgbmkgaiByb2YgKW4oZWduYXIgbmkgaSByb2YgXWkgLSAxIC0gbltdaiAtIDEgLSBuW2EgPT0gXWpbXWlbYShsbGEgPSBrb25cLilpIC0gMSAtIG4gLGogLSAxIC0gbiggb3QgKWogLGkoIGxsZWMgc2RuZXMgbGFub2dhaWQgeXJhZG5vY2VzIGVodCBzc29yY2EgZ25pdGNlbGZlUiAjblxuXF0pbihlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgPSBhblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjQqKjAxID4gKXNtdW4oeGFtIHJvIDQqKjAxLSA8IClzbXVuKG5pbSBmaW5cKSJcZ25vcncgc2kgZXppcyBlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiluICogbiA9PSApc211bihuZWwgZG5hIDAwMSA9PCBuID08IDEoIHRvbiBmaW5cKSldMSArIG4gKiBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gc211bm5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsIm5vaXRjZWxmZXIgc3RpIGh0aXcgbGxlYyBoY2FlIGVyYXBtb0MiOiJ0IntbOiJ0c2lsIns="},459:{x:"Do all row sums, column sums and both diagonal sums agree? Repeated values are allowed.",in:"One square integer matrix A.",out:"Print 1 for yes and 0 for no.",lim:"1 ≤ n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
nums = list(map(int, data[1:n * n + 1]))
if not (1 <= n <= 100 and len(nums) == n * n):
    raise ValueError("the size is wrong")
if min(nums) < -10**4 or max(nums) > 10**4:
    raise ValueError("a number is out of range")
a = [nums[i * n:(i + 1) * n] for i in range(n)]
`,t:[["All required lines share one cell",`1
5`,"1"],["At least one diagonal sum differs",`2
1 2
2 1`,"0"],["All required sums agree",`3
8 1 6
3 5 7
4 9 2`,"1"],["One positive entry",`1
1`,"1"],["One negative entry",`1
-1`,"1"],["All cells are zero",`2
0 0
0 0`,"1"],["Increasing along both axes",`2
1 2
3 4`,"0"],["Reverse order",`2
4 3
2 1`,"0"],["Symmetric mixed signs",`2
1 -2
-2 1`,"0"],["Several perfect numbers",`2
6 28
496 0`,"0"],["Prime-rich square",`3
2 3 5
7 11 13
0 -1 4`,"0"],["Both value limits occur in the matrix",`2
-10000 10000
10000 -10000`,"0"],["Exchanged identity rows",`3
0 1 0
1 0 0
0 0 1`,"0"],["Zero row with dependent rows",`3
1 2 -1
0 0 0
2 4 -2`,"0"],["Every value is negative",`3
-4 -9 -2
-7 -1 -8
-3 -6 -5`,"0","neg"],["Every value is the largest allowed",`3
10000 10000 10000
10000 10000 10000
10000 10000 10000`,"1","max"],["Every value is the smallest allowed",`3
-10000 -10000 -10000
-10000 -10000 -10000
-10000 -10000 -10000`,"1","min"],["Largest and smallest values mixed",`3
10000 -10000 10000
-10000 10000 -10000
10000 10000 -10000`,"0","max"],["A single cell",`1
-10000`,"1","one"],["Negative values, zeros and positive values",`3
-4 7 0
0 3 -2
5 0 -8`,"0","neg"],["Only zeros",`3
0 0 0
0 0 0
0 0 0`,"1","zero"],["A row and a column of zeros",`3
5 0 -2
0 0 0
-3 0 4`,"0","zero"],["A single zero",`1
0`,"1","zero"],["Everything on one line","3 8 1 6 3 5 7 4 9 2","1","layout"],["One value on each line",`3
8
1
6
3
5
7
4
9
2`,"1","layout"],["The same numbers, written in unusual ways",`+3
008 +01 +6
003 +05 +7
4 9 2`,"1","odd"],["Text where a number should be",`3
8 1 6
3 5 7
4 9 two`,0,"bad"],["Almost a number",`3
8 1 6
3 1O 7
4 9 2`,0,"bad"],["A number just below the limits",`3
-10001 1 6
3 5 7
4 9 2`,0,"out"],["A number just above the limits",`3
8 1 6
3 5 7
4 9 10001`,0,"out"],["The size is just below its limits","0",0,"out"],["A negative size","-2",0,"out"],["The size is just above its limits",`101
⟦i,10201,0,9,452,101⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3
8 1 6
3 5 7
4 9`,0,"miss"],["A number with 31 digits",`3
8 1 6
3 5 7
4 9 1000000000000000000000000000000`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000
8 1 6
3 5 7
4 9 2`,0,"over"]],big:{tpl:`{n}
⟦i,{nn},-10000,10000,452,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTg0OC4wLDkwMi4wLDI1NTAuMFs6InlwIixdMjE4MDUsMjE5MjEsNzMzM1s6InNwZXRzIiwiLnNtdXMgMiArIG4yIHRzb20gdGEgc2Rsb2ggdGVzIGVoVCAuaGNhZSBuIHNsYW5vZ2FpZCBlaHQgLGhjYWUgc25vaXRpZGRhILLCbiBla2F0IHNubXVsb2MgZWh0IGRuYSBzd29yIGVoVCI6InlodyIsIiluKE8iOiJlY2FwcyIsIimywm4oTyI6ImVtaXQiLCJuXCkwIGVzbGUgMSA9PSApc211cyhuZWwgZmkgMSh0bmlycG5cKSkpbihlZ25hciBuaSBpIHJvZiBdaSAtIDEgLSBuW11pW2EobXVzKGRkYS5zbXVzblwpKSluKGVnbmFyIG5pIGkgcm9mIF1pW11pW2EobXVzKGRkYS5zbXVzblx9KWEqKHBpeiBuaSBubXVsb2Mgcm9mIClubXVsb2MobXVzeyA9fCBzbXVzblx9YSBuaSB3b3Igcm9mICl3b3IobXVzeyA9IHNtdXNuXG5cXSluKGVnbmFyIG5pIGkgcm9mIF1uICogKTEgKyBpKDpuICogaVtzbXVuWyA9IGFuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6NCoqMDEgPiApc211bih4YW0gcm8gNCoqMDEtIDwgKXNtdW4obmltIGZpblwpIlxnbm9ydyBzaSBlemlzIGVodCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KW4gKiBuID09IClzbXVuKG5lbCBkbmEgMDAxID08IG4gPTwgMSggdG9uIGZpblwpKV0xICsgbiAqIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBzbXVublwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwidGVzIGEgb3RuaSBzbXVzIGVodCBsbGEgdHVQIjoidCJ7WzoidHNpbCJ7"},460:{x:"Sort only the main diagonal in ascending row-major order.",in:"One square integer matrix A.",out:"Print the resulting matrix.",lim:"1 ≤ n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
nums = list(map(int, data[1:n * n + 1]))
if not (1 <= n <= 100 and len(nums) == n * n):
    raise ValueError("the size is wrong")
if min(nums) < -10**4 or max(nums) > 10**4:
    raise ValueError("a number is out of range")
a = [nums[i * n:(i + 1) * n] for i in range(n)]
`,t:[["A single cell belongs to one row and one column",`1
0`,"0","zero"],["Several cells have identical values",`2
3 3
1 1`,`1 3
1 3`],["Positive and negative values occur together",`3
2 4 -3
1 0 -5
6 2 3`,`0 4 -3
1 2 -5
6 2 3`],["One positive entry",`1
1`,"1"],["One negative entry",`1
-1`,"-1"],["All cells are zero",`2
0 0
0 0`,`0 0
0 0`],["Increasing along both axes",`2
1 2
3 4`,`1 2
3 4`],["Reverse order",`2
4 3
2 1`,`1 3
2 4`],["Symmetric mixed signs",`2
1 -2
-2 1`,`1 -2
-2 1`],["Several perfect numbers",`2
6 28
496 0`,`0 28
496 6`],["Prime-rich square",`3
2 3 5
7 11 13
0 -1 4`,`2 3 5
7 4 13
0 -1 11`],["All row, column and main diagonal sums match",`3
8 1 6
3 5 7
4 9 2`,`2 1 6
3 5 7
4 9 8`],["Both value limits occur in the matrix",`2
-10000 10000
10000 -10000`,`-10000 10000
10000 -10000`],["Every value is negative",`3
-4 -9 -2
-7 -1 -8
-3 -6 -5`,`-5 -9 -2
-7 -4 -8
-3 -6 -1`,"neg"],["Every value is the largest allowed",`3
10000 10000 10000
10000 10000 10000
10000 10000 10000`,`10000 10000 10000
10000 10000 10000
10000 10000 10000`,"max"],["Every value is the smallest allowed",`3
-10000 -10000 -10000
-10000 -10000 -10000
-10000 -10000 -10000`,`-10000 -10000 -10000
-10000 -10000 -10000
-10000 -10000 -10000`,"min"],["Largest and smallest values mixed",`3
10000 -10000 10000
-10000 10000 -10000
10000 10000 -10000`,`-10000 -10000 10000
-10000 10000 -10000
10000 10000 10000`,"max"],["A single cell",`1
-10000`,"-10000","one"],["Negative values, zeros and positive values",`3
-4 7 0
0 3 -2
5 0 -8`,`-8 7 0
0 -4 -2
5 0 3`,"neg"],["Only zeros",`3
0 0 0
0 0 0
0 0 0`,`0 0 0
0 0 0
0 0 0`,"zero"],["A row and a column of zeros",`3
5 0 -2
0 0 0
-3 0 4`,`0 0 -2
0 4 0
-3 0 5`,"zero"],["Everything on one line","3 2 4 -3 1 0 -5 6 2 3",`0 4 -3
1 2 -5
6 2 3`,"layout"],["One value on each line",`3
2
4
-3
1
0
-5
6
2
3`,`0 4 -3
1 2 -5
6 2 3`,"layout"],["The same numbers, written in unusual ways",`+3
002 +04 -03
001 +0 -05
6 2 3`,`0 4 -3
1 2 -5
6 2 3`,"odd"],["Text where a number should be",`3
2 4 -3
1 0 -5
6 2 hello`,0,"bad"],["Almost a number",`3
2 4 -3
1 --4 -5
6 2 3`,0,"bad"],["A number just below the limits",`3
-10001 4 -3
1 0 -5
6 2 3`,0,"out"],["A number just above the limits",`3
2 4 -3
1 0 -5
6 2 10001`,0,"out"],["The size is just below its limits","0",0,"out"],["A negative size","-2",0,"out"],["The size is just above its limits",`101
⟦i,10201,0,9,453,101⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3
2 4 -3
1 0 -5
6 2`,0,"miss"],["A number with 31 digits",`3
2 4 -3
1 0 -5
6 2 -1000000000000000000000000000000`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000
2 4 -3
1 0 -5
6 2 3`,0,"over"]],big:{tpl:`{n}
⟦i,{nn},-10000,10000,453,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTY3LjEsMTE0LjAsNzAxLjBbOiJ5cCIsXTAxNzA0LDA2MzAxLDU4NjJbOiJzcGV0cyIsIi5zcmVibXVuIG4gc2Rsb2ggdHNpbCBlaFQgLmVtaXQgdHNvbSBlaHQgc2VrYXQgc2xsZWMgssJuIGVodCBnbml0bmlycCA7c25vc2lyYXBtb2MgbiCCguJnb2wgbiB0dW9iYSBzZWthdCBzZWlydG5lIG4gZWh0IGduaXRyb1MiOiJ5aHciLCIpbihPIjoiZWNhcHMiLCIpssJuKE8iOiJlbWl0Iiwiblwpd29yKih0bmlycCAgICBuXDphIG5pIHdvciByb2ZuXF1pW3NldWxhdiA9IF1pW11pW2EgICAgblw6KW4oZWduYXIgbmkgaSByb2ZuXCkpbihlZ25hciBuaSBpIHJvZiBdaVtdaVthKGRldHJvcyA9IHNldWxhdm5cblxdKW4oZWduYXIgbmkgaSByb2YgXW4gKiApMSArIGkoOm4gKiBpW3NtdW5bID0gYW5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDo0KiowMSA+IClzbXVuKHhhbSBybyA0KiowMS0gPCApc211bihuaW0gZmluXCkiXGdub3J3IHNpIGV6aXMgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiAqIG4gPT0gKXNtdW4obmVsIGRuYSAwMDEgPTwgbiA9PCAxKCB0b24gZmluXCkpXTEgKyBuICogbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IHNtdW5uXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJrY2FiIHRpIHR1cCAsdGkgdHJvcyAsdHVvIGxhbm9nYWlkIGVodCBla2FUIjoidCJ7WzoidHNpbCJ7"},461:{x:"Sort only the secondary diagonal in descending row-major order.",in:"One square integer matrix A.",out:"Print the resulting matrix.",lim:"1 ≤ n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
nums = list(map(int, data[1:n * n + 1]))
if not (1 <= n <= 100 and len(nums) == n * n):
    raise ValueError("the size is wrong")
if min(nums) < -10**4 or max(nums) > 10**4:
    raise ValueError("a number is out of range")
a = [nums[i * n:(i + 1) * n] for i in range(n)]
`,t:[["A single cell belongs to one row and one column",`1
0`,"0","zero"],["Several cells have identical values",`2
3 3
1 1`,`3 3
1 1`],["Positive and negative values occur together",`3
2 4 -3
1 0 -5
6 2 3`,`2 4 6
1 0 -5
-3 2 3`],["One positive entry",`1
1`,"1"],["One negative entry",`1
-1`,"-1"],["All cells are zero",`2
0 0
0 0`,`0 0
0 0`],["Increasing along both axes",`2
1 2
3 4`,`1 3
2 4`],["Reverse order",`2
4 3
2 1`,`4 3
2 1`],["Symmetric mixed signs",`2
1 -2
-2 1`,`1 -2
-2 1`],["Several perfect numbers",`2
6 28
496 0`,`6 496
28 0`],["Prime-rich square",`3
2 3 5
7 11 13
0 -1 4`,`2 3 11
7 5 13
0 -1 4`],["All row, column and main diagonal sums match",`3
8 1 6
3 5 7
4 9 2`,`8 1 6
3 5 7
4 9 2`],["Both value limits occur in the matrix",`2
-10000 10000
10000 -10000`,`-10000 10000
10000 -10000`],["Every value is negative",`3
-4 -9 -2
-7 -1 -8
-3 -6 -5`,`-4 -9 -1
-7 -2 -8
-3 -6 -5`,"neg"],["Every value is the largest allowed",`3
10000 10000 10000
10000 10000 10000
10000 10000 10000`,`10000 10000 10000
10000 10000 10000
10000 10000 10000`,"max"],["Every value is the smallest allowed",`3
-10000 -10000 -10000
-10000 -10000 -10000
-10000 -10000 -10000`,`-10000 -10000 -10000
-10000 -10000 -10000
-10000 -10000 -10000`,"min"],["Largest and smallest values mixed",`3
10000 -10000 10000
-10000 10000 -10000
10000 10000 -10000`,`10000 -10000 10000
-10000 10000 -10000
10000 10000 -10000`,"max"],["A single cell",`1
-10000`,"-10000","one"],["Negative values, zeros and positive values",`3
-4 7 0
0 3 -2
5 0 -8`,`-4 7 5
0 3 -2
0 0 -8`,"neg"],["Only zeros",`3
0 0 0
0 0 0
0 0 0`,`0 0 0
0 0 0
0 0 0`,"zero"],["A row and a column of zeros",`3
5 0 -2
0 0 0
-3 0 4`,`5 0 0
0 -2 0
-3 0 4`,"zero"],["Everything on one line","3 2 4 -3 1 0 -5 6 2 3",`2 4 6
1 0 -5
-3 2 3`,"layout"],["One value on each line",`3
2
4
-3
1
0
-5
6
2
3`,`2 4 6
1 0 -5
-3 2 3`,"layout"],["The same numbers, written in unusual ways",`+3
002 +04 -03
001 +0 -05
6 2 3`,`2 4 6
1 0 -5
-3 2 3`,"odd"],["Text where a number should be",`3
2 4 -3
1 0 -5
6 2 ?`,0,"bad"],["Almost a number",`3
2 4 -3
1 5a -5
6 2 3`,0,"bad"],["A number just below the limits",`3
-10001 4 -3
1 0 -5
6 2 3`,0,"out"],["A number just above the limits",`3
2 4 -3
1 0 -5
6 2 10001`,0,"out"],["The size is just below its limits","0",0,"out"],["A negative size","-2",0,"out"],["The size is just above its limits",`101
⟦i,10201,0,9,454,101⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3
2 4 -3
1 0 -5
6 2`,0,"miss"],["A number with 31 digits",`3
2 4 -3
1 0 -5
6 2 1000000000000000000000000000000`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000
2 4 -3
1 0 -5
6 2 3`,0,"over"]],big:{tpl:`{n}
⟦i,{nn},-10000,10000,454,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTg2LjEsODE0LjAsNzAxLjBbOiJ5cCIsXTAxNjA0LDAxMzAxLDA2NjJbOiJzcGV0cyIsIi5zcmVibXVuIG4gc2Rsb2ggdHNpbCBlaFQgLmVtaXQgdHNvbSBlaHQgc2VrYXQgc2xsZWMgssJuIGVodCBnbml0bmlycCA7c25vc2lyYXBtb2MgbiCCguJnb2wgbiB0dW9iYSBzZWthdCBzZWlydG5lIG4gZWh0IGduaXRyb1MiOiJ5aHciLCIpbihPIjoiZWNhcHMiLCIpssJuKE8iOiJlbWl0Iiwiblwpd29yKih0bmlycCAgICBuXDphIG5pIHdvciByb2ZuXF1pW3NldWxhdiA9IF1pIC0gMSAtIG5bXWlbYSAgICBuXDopbihlZ25hciBuaSBpIHJvZm5cKWV1clQ9ZXNyZXZlciAsXSluKGVnbmFyIG5pIGkgcm9mIF1pIC0gMSAtIG5bXWlbYVsoZGV0cm9zID0gc2V1bGF2blxuXF0pbihlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgPSBhblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjQqKjAxID4gKXNtdW4oeGFtIHJvIDQqKjAxLSA8IClzbXVuKG5pbSBmaW5cKSJcZ25vcncgc2kgZXppcyBlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiluICogbiA9PSApc211bihuZWwgZG5hIDAwMSA9PCBuID08IDEoIHRvbiBmaW5cKSldMSArIG4gKiBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gc211bm5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsImtjYWIgdGkgdHVwICx0aSB0cm9zICx0dW8gbGFub2dhaWQgZWh0IGVrYVQiOiJ0IntbOiJ0c2lsIns="},462:{x:"Swap rows p and q. Equal indices leave the matrix unchanged.",in:"One square integer matrix A. Next line gives row indices p, q.",out:"Print the resulting matrix.",lim:"1 ≤ n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴. 1 ≤ p, q ≤ n.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
nums = list(map(int, data[1:n * n + 1]))
p, q = map(int, data[n * n + 1:n * n + 3])
if not (1 <= n <= 100 and 1 <= p <= n and 1 <= q <= n):
    raise ValueError("n, p or q is out of range")
if min(nums) < -10**4 or max(nums) > 10**4:
    raise ValueError("a number is out of range")
a = [nums[i * n:(i + 1) * n] for i in range(n)]
`,t:[["Both indices refer to the same position",`1
0
1 1`,"0","zero"],["Both rows",`2
3 3
1 1
1 2`,`1 1
3 3`],["First two rows",`3
2 4 -3
1 0 -5
6 2 3
1 2`,`1 0 -5
2 4 -3
6 2 3`],["One positive entry",`1
1
1 1`,"1"],["One negative entry",`1
-1
1 1`,"-1"],["All cells are zero",`2
0 0
0 0
1 2`,`0 0
0 0`],["Increasing along both axes",`2
1 2
3 4
2 2`,`1 2
3 4`],["Reverse order",`2
4 3
2 1
1 2`,`2 1
4 3`],["Symmetric mixed signs",`2
1 -2
-2 1
1 2`,`-2 1
1 -2`],["Several perfect numbers",`2
6 28
496 0
2 2`,`6 28
496 0`],["Prime-rich square",`3
2 3 5
7 11 13
0 -1 4
1 3`,`0 -1 4
7 11 13
2 3 5`],["All row, column and main diagonal sums match",`3
8 1 6
3 5 7
4 9 2
1 3`,`4 9 2
3 5 7
8 1 6`],["Both value limits occur in the matrix",`2
-10000 10000
10000 -10000
2 2`,`-10000 10000
10000 -10000`],["Every value is negative",`3
-4 -9 -2
-7 -1 -8
-3 -6 -5
1 3`,`-3 -6 -5
-7 -1 -8
-4 -9 -2`,"neg"],["Every value is the largest allowed",`3
10000 10000 10000
10000 10000 10000
10000 10000 10000
3 1`,`10000 10000 10000
10000 10000 10000
10000 10000 10000`,"max"],["Every value is the smallest allowed",`3
-10000 -10000 -10000
-10000 -10000 -10000
-10000 -10000 -10000
1 1`,`-10000 -10000 -10000
-10000 -10000 -10000
-10000 -10000 -10000`,"min"],["Largest and smallest values mixed",`3
10000 -10000 10000
-10000 10000 -10000
10000 10000 -10000
3 1`,`10000 10000 -10000
-10000 10000 -10000
10000 -10000 10000`,"max"],["A single cell",`1
-10000
1 1`,"-10000","one"],["Negative values, zeros and positive values",`3
-4 7 0
0 3 -2
5 0 -8
1 3`,`5 0 -8
0 3 -2
-4 7 0`,"neg"],["Only zeros",`3
0 0 0
0 0 0
0 0 0
1 3`,`0 0 0
0 0 0
0 0 0`,"zero"],["A row and a column of zeros",`3
5 0 -2
0 0 0
-3 0 4
1 3`,`-3 0 4
0 0 0
5 0 -2`,"zero"],["Everything on one line","3 2 4 -3 1 0 -5 6 2 3 1 2",`1 0 -5
2 4 -3
6 2 3`,"layout"],["One value on each line",`3
2
4
-3
1
0
-5
6
2
3
1
2`,`1 0 -5
2 4 -3
6 2 3`,"layout"],["The same numbers, written in unusual ways",`+3
002 +04 -03
001 +0 -05
6 2 3
1 2`,`1 0 -5
2 4 -3
6 2 3`,"odd"],["Text where a number should be",`3
2 4 -3
1 0 -5
6 2 3
1 five`,0,"bad"],["Almost a number",`3
2 4 -3
1 0 2.0
6 2 3
1 2`,0,"bad"],["A number just below the limits",`3
-10001 4 -3
1 0 -5
6 2 3
1 2`,0,"out"],["A number just above the limits",`3
2 4 -3
1 0 -5
6 2 10001
1 2`,0,"out"],["p is just below its limits",`3
2 4 -3
1 0 -5
6 2 3
0 2`,0,"out"],["q is just above its limits",`3
2 4 -3
1 0 -5
6 2 3
1 4`,0,"out"],["p is negative",`3
2 4 -3
1 0 -5
6 2 3
-3 2`,0,"out"],["q is 0",`3
2 4 -3
1 0 -5
6 2 3
1 0`,0,"out"],["q is negative",`3
2 4 -3
1 0 -5
6 2 3
1 -3`,0,"out"],["The size is just below its limits",`0
1 2`,0,"out"],["A negative size",`-2
1 2`,0,"out"],["The size is just above its limits",`101
⟦i,10201,0,9,455,101⟧
1 2`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3
2 4 -3
1 0 -5
6 2
1 2`,0,"miss"],["The last line is missing",`3
2 4 -3
1 0 -5
6 2 3`,0,"miss"],["A number with 31 digits",`3
2 4 -3
1 0 -5
6 2 3
1 1000000000000000000000000000000`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000
2 4 -3
1 0 -5
6 2 3
1 2`,0,"over"]],big:{tpl:`{n}
⟦i,{nn},-10000,10000,455,{n}⟧
1 {n}`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTU2LjEsOTA0LjAsMjAxLjBbOiJ5cCIsXTAxMzA0LDA2MTAxLDU4NTJbOiJzcGV0cyIsIi5zcGV0cyCywm4gc2VrYXQgeGlydGFtIGVodCBnbml0bmlyUCAuc3dvciBzdGkgb3Qgc2VjbmVyZWZlciBzZGxvaCB5bG5vIHRzaWwgZWh0IDpwZXRzIGVubyBzZWthdCBmbGVzdGkgZWduYWhjeGUgZWhUIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKbLCbihPIjoiZW1pdCIsIm5cKXdvcioodG5pcnAgICAgblw6YSBuaSB3b3Igcm9mblxdMSAtIHBbYSAsXTEgLSBxW2EgPSBdMSAtIHFbYSAsXTEgLSBwW2FuXG5cXSluKGVnbmFyIG5pIGkgcm9mIF1uICogKTEgKyBpKDpuICogaVtzbXVuWyA9IGFuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6NCoqMDEgPiApc211bih4YW0gcm8gNCoqMDEtIDwgKXNtdW4obmltIGZpblwpIlxlZ25hciBmbyB0dW8gc2kgcSBybyBwICxuIlwocm9yckVldWxhViBlc2lhciAgICBuXDopbiA9PCBxID08IDEgZG5hIG4gPTwgcCA9PCAxIGRuYSAwMDEgPTwgbiA9PCAxKCB0b24gZmluXCldMyArIG4gKiBuOjEgKyBuICogblthdGFkICx0bmkocGFtID0gcSAscG5cKSldMSArIG4gKiBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gc211bm5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInRzaWwgZWh0IGZvIHN3b3Igb3d0IGVnbmFoY3hFIjoidCJ7WzoidHNpbCJ7"},463:{x:"Swap columns p and q. Equal indices leave the matrix unchanged.",in:"One square integer matrix A. Next line gives column indices p, q.",out:"Print the resulting matrix.",lim:"1 ≤ n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴. 1 ≤ p, q ≤ n.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
nums = list(map(int, data[1:n * n + 1]))
p, q = map(int, data[n * n + 1:n * n + 3])
if not (1 <= n <= 100 and 1 <= p <= n and 1 <= q <= n):
    raise ValueError("n, p or q is out of range")
if min(nums) < -10**4 or max(nums) > 10**4:
    raise ValueError("a number is out of range")
a = [nums[i * n:(i + 1) * n] for i in range(n)]
`,t:[["Both indices refer to the same position",`1
0
1 1`,"0","zero"],["Identical columns",`2
3 3
1 1
1 2`,`3 3
1 1`],["Outer columns",`3
2 4 -3
1 0 -5
6 2 3
1 3`,`-3 4 2
-5 0 1
3 2 6`],["One positive entry",`1
1
1 1`,"1"],["One negative entry",`1
-1
1 1`,"-1"],["All cells are zero",`2
0 0
0 0
1 2`,`0 0
0 0`],["Increasing along both axes",`2
1 2
3 4
2 2`,`1 2
3 4`],["Reverse order",`2
4 3
2 1
1 2`,`3 4
1 2`],["Symmetric mixed signs",`2
1 -2
-2 1
1 2`,`-2 1
1 -2`],["Several perfect numbers",`2
6 28
496 0
2 2`,`6 28
496 0`],["Prime-rich square",`3
2 3 5
7 11 13
0 -1 4
1 3`,`5 3 2
13 11 7
4 -1 0`],["All row, column and main diagonal sums match",`3
8 1 6
3 5 7
4 9 2
1 3`,`6 1 8
7 5 3
2 9 4`],["Both value limits occur in the matrix",`2
-10000 10000
10000 -10000
2 2`,`-10000 10000
10000 -10000`],["Every value is negative",`3
-4 -9 -2
-7 -1 -8
-3 -6 -5
1 3`,`-2 -9 -4
-8 -1 -7
-5 -6 -3`,"neg"],["Every value is the largest allowed",`3
10000 10000 10000
10000 10000 10000
10000 10000 10000
3 1`,`10000 10000 10000
10000 10000 10000
10000 10000 10000`,"max"],["Every value is the smallest allowed",`3
-10000 -10000 -10000
-10000 -10000 -10000
-10000 -10000 -10000
1 1`,`-10000 -10000 -10000
-10000 -10000 -10000
-10000 -10000 -10000`,"min"],["Largest and smallest values mixed",`3
10000 -10000 10000
-10000 10000 -10000
10000 10000 -10000
3 1`,`10000 -10000 10000
-10000 10000 -10000
-10000 10000 10000`,"max"],["A single cell",`1
-10000
1 1`,"-10000","one"],["Negative values, zeros and positive values",`3
-4 7 0
0 3 -2
5 0 -8
1 3`,`0 7 -4
-2 3 0
-8 0 5`,"neg"],["Only zeros",`3
0 0 0
0 0 0
0 0 0
1 3`,`0 0 0
0 0 0
0 0 0`,"zero"],["A row and a column of zeros",`3
5 0 -2
0 0 0
-3 0 4
1 3`,`-2 0 5
0 0 0
4 0 -3`,"zero"],["Everything on one line","3 2 4 -3 1 0 -5 6 2 3 1 3",`-3 4 2
-5 0 1
3 2 6`,"layout"],["One value on each line",`3
2
4
-3
1
0
-5
6
2
3
1
3`,`-3 4 2
-5 0 1
3 2 6`,"layout"],["The same numbers, written in unusual ways",`+3
002 +04 -03
001 +0 -05
6 2 3
1 3`,`-3 4 2
-5 0 1
3 2 6`,"odd"],["Text where a number should be",`3
2 4 -3
1 0 -5
6 2 3
1 abc`,0,"bad"],["Almost a number",`3
2 4 -3
1 0 12x
6 2 3
1 3`,0,"bad"],["A number just below the limits",`3
-10001 4 -3
1 0 -5
6 2 3
1 3`,0,"out"],["A number just above the limits",`3
2 4 -3
1 0 -5
6 2 10001
1 3`,0,"out"],["p is just below its limits",`3
2 4 -3
1 0 -5
6 2 3
0 3`,0,"out"],["q is just above its limits",`3
2 4 -3
1 0 -5
6 2 3
1 4`,0,"out"],["p is negative",`3
2 4 -3
1 0 -5
6 2 3
-3 3`,0,"out"],["q is 0",`3
2 4 -3
1 0 -5
6 2 3
1 0`,0,"out"],["q is negative",`3
2 4 -3
1 0 -5
6 2 3
1 -3`,0,"out"],["The size is just below its limits",`0
1 3`,0,"out"],["A negative size",`-2
1 3`,0,"out"],["The size is just above its limits",`101
⟦i,10201,0,9,456,101⟧
1 3`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3
2 4 -3
1 0 -5
6 2
1 3`,0,"miss"],["The last line is missing",`3
2 4 -3
1 0 -5
6 2 3`,0,"miss"],["A number with 31 digits",`3
2 4 -3
1 0 -5
6 2 3
1 1000000000000000000000000000000`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000
2 4 -3
1 0 -5
6 2 3
1 3`,0,"over"]],big:{tpl:`{n}
⟦i,{nn},-10000,10000,456,{n}⟧
1 {n}`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTIsMTA0LjAsNDAxLjBbOiJ5cCIsXTkwNDA0LDkwMjAxLDkwNjJbOiJzcGV0cyIsIi5zcmVibXVuIHdlZiBhIHlsbm8gc3BlZWsgdGkgLHhpcnRhbSBlaHQgc2VkaXNlQiAuc3BldHMgssJuIHNla2F0IHhpcnRhbSBlaHQgZ25pdG5pclAgLnN3b3IgbiBlaHQgZm8gaGNhZSByb2YgZWduYWhjeGUgZW5PIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKbLCbihPIjoiZW1pdCIsIm5cKXdvcioodG5pcnAgICAgblxdMSAtIHBbd29yICxdMSAtIHFbd29yID0gXTEgLSBxW3dvciAsXTEgLSBwW3dvciAgICBuXDphIG5pIHdvciByb2ZuXG5cXSluKGVnbmFyIG5pIGkgcm9mIF1uICogKTEgKyBpKDpuICogaVtzbXVuWyA9IGFuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6NCoqMDEgPiApc211bih4YW0gcm8gNCoqMDEtIDwgKXNtdW4obmltIGZpblwpIlxlZ25hciBmbyB0dW8gc2kgcSBybyBwICxuIlwocm9yckVldWxhViBlc2lhciAgICBuXDopbiA9PCBxID08IDEgZG5hIG4gPTwgcCA9PCAxIGRuYSAwMDEgPTwgbiA9PCAxKCB0b24gZmluXCldMyArIG4gKiBuOjEgKyBuICogblthdGFkICx0bmkocGFtID0gcSAscG5cKSldMSArIG4gKiBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gc211bm5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsIndvciBoY2FlIG5pIHNlaXJ0bmUgb3d0IGVnbmFoY3hFIjoidCJ7WzoidHNpbCJ7"},464:{x:"Sort rows by ascending sum. Keep tied rows in their original order.",in:"One square integer matrix A.",out:"Print the resulting matrix.",lim:"1 ≤ n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
nums = list(map(int, data[1:n * n + 1]))
if not (1 <= n <= 100 and len(nums) == n * n):
    raise ValueError("the size is wrong")
if min(nums) < -10**4 or max(nums) > 10**4:
    raise ValueError("a number is out of range")
a = [nums[i * n:(i + 1) * n] for i in range(n)]
`,t:[["A single cell belongs to one row and one column",`1
0`,"0","zero"],["Several cells have identical values",`2
3 3
1 1`,`1 1
3 3`],["Positive and negative values occur together",`3
2 4 -3
1 0 -5
6 2 3`,`1 0 -5
2 4 -3
6 2 3`],["One positive entry",`1
1`,"1"],["One negative entry",`1
-1`,"-1"],["All cells are zero",`2
0 0
0 0`,`0 0
0 0`],["Increasing along both axes",`2
1 2
3 4`,`1 2
3 4`],["Reverse order",`2
4 3
2 1`,`2 1
4 3`],["Symmetric mixed signs",`2
1 -2
-2 1`,`1 -2
-2 1`],["Several perfect numbers",`2
6 28
496 0`,`6 28
496 0`],["Prime-rich square",`3
2 3 5
7 11 13
0 -1 4`,`0 -1 4
2 3 5
7 11 13`],["All row, column and main diagonal sums match",`3
8 1 6
3 5 7
4 9 2`,`8 1 6
3 5 7
4 9 2`],["Both value limits occur in the matrix",`2
-10000 10000
10000 -10000`,`-10000 10000
10000 -10000`],["Every value is negative",`3
-4 -9 -2
-7 -1 -8
-3 -6 -5`,`-7 -1 -8
-4 -9 -2
-3 -6 -5`,"neg"],["Every value is the largest allowed",`3
10000 10000 10000
10000 10000 10000
10000 10000 10000`,`10000 10000 10000
10000 10000 10000
10000 10000 10000`,"max"],["Every value is the smallest allowed",`3
-10000 -10000 -10000
-10000 -10000 -10000
-10000 -10000 -10000`,`-10000 -10000 -10000
-10000 -10000 -10000
-10000 -10000 -10000`,"min"],["Largest and smallest values mixed",`3
10000 -10000 10000
-10000 10000 -10000
10000 10000 -10000`,`-10000 10000 -10000
10000 -10000 10000
10000 10000 -10000`,"max"],["A single cell",`1
-10000`,"-10000","one"],["Negative values, zeros and positive values",`3
-4 7 0
0 3 -2
5 0 -8`,`5 0 -8
0 3 -2
-4 7 0`,"neg"],["Only zeros",`3
0 0 0
0 0 0
0 0 0`,`0 0 0
0 0 0
0 0 0`,"zero"],["A row and a column of zeros",`3
5 0 -2
0 0 0
-3 0 4`,`0 0 0
-3 0 4
5 0 -2`,"zero"],["Everything on one line","3 2 4 -3 1 0 -5 6 2 3",`1 0 -5
2 4 -3
6 2 3`,"layout"],["One value on each line",`3
2
4
-3
1
0
-5
6
2
3`,`1 0 -5
2 4 -3
6 2 3`,"layout"],["The same numbers, written in unusual ways",`+3
002 +04 -03
001 +0 -05
6 2 3`,`1 0 -5
2 4 -3
6 2 3`,"odd"],["Text where a number should be",`3
2 4 -3
1 0 -5
6 2 x`,0,"bad"],["Almost a number",`3
2 4 -3
1 3.5 -5
6 2 3`,0,"bad"],["A number just below the limits",`3
-10001 4 -3
1 0 -5
6 2 3`,0,"out"],["A number just above the limits",`3
2 4 -3
1 0 -5
6 2 10001`,0,"out"],["The size is just below its limits","0",0,"out"],["A negative size","-2",0,"out"],["The size is just above its limits",`101
⟦i,10201,0,9,457,101⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3
2 4 -3
1 0 -5
6 2`,0,"miss"],["A number with 31 digits",`3
2 4 -3
1 0 -5
6 2 -1000000000000000000000000000000`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000
2 4 -3
1 0 -5
6 2 3`,0,"over"]],big:{tpl:`{n}
⟦i,{nn},-10000,10000,457,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTM4LjEsMjQuMCw3MDEuMFs6InlwIixdOTAzMDUsOTU2MjEsOTAyM1s6InNwZXRzIiwiLndvciBoY2FlIHJvZiBtdXMgZW5vIHNwZWVrIHRyb3MgZWhUIC5zbm9zaXJhcG1vYyBuIIKC4mdvbCBuIHR1b2JhIHNla2F0IHNtdXMgbiBnbml0cm9zIDtsbGEgbmkgc3BldHMgssJuICxlY25vIHB1IGRlZGRhIHNpIHdvciBoY2FFIjoieWh3IiwiKW4oTyI6ImVjYXBzIiwiKbLCbihPIjoiZW1pdCIsIm5cKXdvcioodG5pcnAgICAgblw6YSBuaSB3b3Igcm9mblxlbGJhdHMgc2kgdHJvcyBlaHQgOnJlZHJvIHJpZWh0IHBlZWsgc211cyBsYXVxZSAjICAgICAgICAgICAgICApbXVzPXllayh0cm9zLmFuXG5cXSluKGVnbmFyIG5pIGkgcm9mIF1uICogKTEgKyBpKDpuICogaVtzbXVuWyA9IGFuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6NCoqMDEgPiApc211bih4YW0gcm8gNCoqMDEtIDwgKXNtdW4obmltIGZpblwpIlxnbm9ydyBzaSBlemlzIGVodCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KW4gKiBuID09IClzbXVuKG5lbCBkbmEgMDAxID08IG4gPTwgMSggdG9uIGZpblwpKV0xICsgbiAqIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBzbXVublwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwic211cyByaWVodCB5YiBzd29yIGVodCB0cm9TIjoidCJ7WzoidHNpbCJ7"},465:{x:"Place all evens before the odds in row-major order, preserving the order within each group.",in:"One square integer matrix A.",out:"Print the resulting matrix.",lim:"1 ≤ n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
nums = list(map(int, data[1:n * n + 1]))
if not (1 <= n <= 100 and len(nums) == n * n):
    raise ValueError("the size is wrong")
if min(nums) < -10**4 or max(nums) > 10**4:
    raise ValueError("a number is out of range")
a = [nums[i * n:(i + 1) * n] for i in range(n)]
`,t:[["A single cell belongs to one row and one column",`1
0`,"0","zero"],["Several cells have identical values",`2
3 3
1 1`,`3 3
1 1`],["Positive and negative values occur together",`3
2 4 -3
1 0 -5
6 2 3`,`2 4 0
6 2 -3
1 -5 3`],["One positive entry",`1
1`,"1"],["One negative entry",`1
-1`,"-1"],["All cells are zero",`2
0 0
0 0`,`0 0
0 0`],["Increasing along both axes",`2
1 2
3 4`,`2 4
1 3`],["Reverse order",`2
4 3
2 1`,`4 2
3 1`],["Symmetric mixed signs",`2
1 -2
-2 1`,`-2 -2
1 1`],["Several perfect numbers",`2
6 28
496 0`,`6 28
496 0`],["Prime-rich square",`3
2 3 5
7 11 13
0 -1 4`,`2 0 4
3 5 7
11 13 -1`],["All row, column and main diagonal sums match",`3
8 1 6
3 5 7
4 9 2`,`8 6 4
2 1 3
5 7 9`],["Both value limits occur in the matrix",`2
-10000 10000
10000 -10000`,`-10000 10000
10000 -10000`],["Every value is negative",`3
-4 -9 -2
-7 -1 -8
-3 -6 -5`,`-4 -2 -8
-6 -9 -7
-1 -3 -5`,"neg"],["Every value is the largest allowed",`3
10000 10000 10000
10000 10000 10000
10000 10000 10000`,`10000 10000 10000
10000 10000 10000
10000 10000 10000`,"max"],["Every value is the smallest allowed",`3
-10000 -10000 -10000
-10000 -10000 -10000
-10000 -10000 -10000`,`-10000 -10000 -10000
-10000 -10000 -10000
-10000 -10000 -10000`,"min"],["Largest and smallest values mixed",`3
10000 -10000 10000
-10000 10000 -10000
10000 10000 -10000`,`10000 -10000 10000
-10000 10000 -10000
10000 10000 -10000`,"max"],["A single cell",`1
-10000`,"-10000","one"],["Negative values, zeros and positive values",`3
-4 7 0
0 3 -2
5 0 -8`,`-4 0 0
-2 0 -8
7 3 5`,"neg"],["Only zeros",`3
0 0 0
0 0 0
0 0 0`,`0 0 0
0 0 0
0 0 0`,"zero"],["A row and a column of zeros",`3
5 0 -2
0 0 0
-3 0 4`,`0 -2 0
0 0 0
4 5 -3`,"zero"],["Everything on one line","3 2 4 -3 1 0 -5 6 2 3",`2 4 0
6 2 -3
1 -5 3`,"layout"],["One value on each line",`3
2
4
-3
1
0
-5
6
2
3`,`2 4 0
6 2 -3
1 -5 3`,"layout"],["The same numbers, written in unusual ways",`+3
002 +04 -03
001 +0 -05
6 2 3`,`2 4 0
6 2 -3
1 -5 3`,"odd"],["Text where a number should be",`3
2 4 -3
1 0 -5
6 2 two`,0,"bad"],["Almost a number",`3
2 4 -3
1 1O -5
6 2 3`,0,"bad"],["A number just below the limits",`3
-10001 4 -3
1 0 -5
6 2 3`,0,"out"],["A number just above the limits",`3
2 4 -3
1 0 -5
6 2 10001`,0,"out"],["The size is just below its limits","0",0,"out"],["A negative size","-2",0,"out"],["The size is just above its limits",`101
⟦i,10201,0,9,458,101⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3
2 4 -3
1 0 -5
6 2`,0,"miss"],["A number with 31 digits",`3
2 4 -3
1 0 -5
6 2 1000000000000000000000000000000`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000
2 4 -3
1 0 -5
6 2 3`,0,"over"]],big:{tpl:`{n}
⟦i,{nn},-10000,10000,458,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTUxLjMsMTQ2LjAsMjYxLjBbOiJ5cCIsXTAxNDA3LDAxNzcxLDU4NDRbOiJzcGV0cyIsIi5zcmVibXVuILLCbiBkbG9oIHN0c2lsIGVoVCAucHVvcmcgc3RpIGZvIHJlZHJvIGVodCBnbmlwZWVrIGhjYWUgLHNsbGVjILLCbiBlaHQgcmV2byBzZXNzYXAgZWVyaFQiOiJ5aHciLCIpssJuKE8iOiJlY2FwcyIsIimywm4oTyI6ImVtaXQiLCJuXCldbiAqICkxICsgaSg6biAqIGlbc2xsZWMqKHRuaXJwICAgIG5cOiluKGVnbmFyIG5pIGkgcm9mblxdMCA9ISAyICUgdiBmaSBzbGxlYyBuaSB2IHJvZiB2WyArIF0wID09IDIgJSB2IGZpIHNsbGVjIG5pIHYgcm9mIHZbID0gc2xsZWNuXF13b3IgbmkgdiByb2YgYSBuaSB3b3Igcm9mIHZbID0gc2xsZWNuXG5cXSluKGVnbmFyIG5pIGkgcm9mIF1uICogKTEgKyBpKDpuICogaVtzbXVuWyA9IGFuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6NCoqMDEgPiApc211bih4YW0gcm8gNCoqMDEtIDwgKXNtdW4obmltIGZpblwpIlxnbm9ydyBzaSBlemlzIGVodCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KW4gKiBuID09IClzbXVuKG5lbCBkbmEgMDAxID08IG4gPTwgMSggdG9uIGZpblwpKV0xICsgbiAqIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBzbXVublwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwic2RkbyBlaHQgbmVodCAsc25ldmUgZWh0IHlwb0MiOiJ0IntbOiJ0c2lsIns="},466:{x:"Sort only the strict upper triangle in ascending row-major order.",in:"One square integer matrix A.",out:"Print the resulting matrix.",lim:"3 ≤ n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
nums = list(map(int, data[1:n * n + 1]))
if not (3 <= n <= 100 and len(nums) == n * n):
    raise ValueError("the size is wrong")
if min(nums) < -10**4 or max(nums) > 10**4:
    raise ValueError("a number is out of range")
a = [nums[i * n:(i + 1) * n] for i in range(n)]
`,t:[["Ascending input",`3
1 2 3
4 5 6
7 8 9`,`1 2 3
4 5 6
7 8 9`],["Unordered",`3
9 4 1
5 3 8
2 7 6`,`9 1 4
5 3 8
2 7 6`],["Positive and negative values occur together",`3
2 4 -3
1 0 -5
6 2 3`,`2 -5 -3
1 0 4
6 2 3`],["Upper triangle with 5 distinct values in the matrix",`3
0 -4 0
1 0 0
2 -5 0`,`0 -4 0
1 0 0
2 -5 0`],["Upper triangle with 7 distinct values in the matrix",`3
1 3 9
-1 1 -2
5 4 1`,`1 -2 3
-1 1 9
5 4 1`],["Upper triangle with 5 distinct values in the matrix",`3
2 7 8
2 2 1
6 6 2`,`2 1 7
2 2 8
6 6 2`],["Upper triangle with 7 distinct values in the matrix",`3
3 5 11
9 3 10
15 4 3`,`3 5 10
9 3 11
15 4 3`],["Upper triangle with 6 distinct values in the matrix",`3
4 13 14
8 4 7
12 12 4`,`4 7 13
8 4 14
12 12 4`],["Upper triangle with 7 distinct values in the matrix",`3
5 15 21
11 5 10
17 16 5`,`5 10 15
11 5 21
17 16 5`],["Upper triangle with 6 distinct values in the matrix",`3
6 14 18
19 6 18
20 13 6`,`6 14 18
19 6 18
20 13 6`],["Upper triangle with 9 distinct values in the matrix",`3
2 3 5
7 11 13
0 -1 4`,`2 3 5
7 11 13
0 -1 4`],["Upper triangle with 9 distinct values in the matrix",`3
8 1 6
3 5 7
4 9 2`,`8 1 6
3 5 7
4 9 2`],["Upper triangle with 7 distinct values in the matrix",`3
9 23 29
27 9 28
33 22 9`,`9 23 28
27 9 29
33 22 9`],["Every value is negative",`3
-4 -9 -2
-7 -1 -8
-3 -6 -5`,`-4 -9 -8
-7 -1 -2
-3 -6 -5`,"neg"],["Every value is the largest allowed",`3
10000 10000 10000
10000 10000 10000
10000 10000 10000`,`10000 10000 10000
10000 10000 10000
10000 10000 10000`,"max"],["Every value is the smallest allowed",`3
-10000 -10000 -10000
-10000 -10000 -10000
-10000 -10000 -10000`,`-10000 -10000 -10000
-10000 -10000 -10000
-10000 -10000 -10000`,"min"],["Largest and smallest values mixed",`3
10000 -10000 10000
-10000 10000 -10000
10000 10000 -10000`,`10000 -10000 -10000
-10000 10000 10000
10000 10000 -10000`,"max"],["Negative values, zeros and positive values",`3
-4 7 0
0 3 -2
5 0 -8`,`-4 -2 0
0 3 7
5 0 -8`,"neg"],["Only zeros",`3
0 0 0
0 0 0
0 0 0`,`0 0 0
0 0 0
0 0 0`,"zero"],["A row and a column of zeros",`3
5 0 -2
0 0 0
-3 0 4`,`5 -2 0
0 0 0
-3 0 4`,"zero"],["Everything on one line","3 1 2 3 4 5 6 7 8 9",`1 2 3
4 5 6
7 8 9`,"layout"],["One value on each line",`3
1
2
3
4
5
6
7
8
9`,`1 2 3
4 5 6
7 8 9`,"layout"],["The same numbers, written in unusual ways",`+3
001 +02 +3
004 +05 +6
7 8 9`,`1 2 3
4 5 6
7 8 9`,"odd"],["Text where a number should be",`3
1 2 3
4 5 6
7 8 hello`,0,"bad"],["Almost a number",`3
1 2 3
4 --4 6
7 8 9`,0,"bad"],["A number just below the limits",`3
-10001 2 3
4 5 6
7 8 9`,0,"out"],["A number just above the limits",`3
1 2 3
4 5 6
7 8 10001`,0,"out"],["The size is just below its limits",`2
1 1
1 1`,0,"out"],["The size is 0","0",0,"out"],["A negative size","-2",0,"out"],["The size is just above its limits",`101
⟦i,10201,0,9,459,101⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3
1 2 3
4 5 6
7 8`,0,"miss"],["A number with 31 digits",`3
1 2 3
4 5 6
7 8 -1000000000000000000000000000000`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000
1 2 3
4 5 6
7 8 9`,0,"over"]],big:{tpl:`{n}
⟦i,{nn},-10000,10000,459,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTM0LjMsNjU2LjAsMjUxLjBbOiJ5cCIsXTExMjA2LDExMTUxLDExODNbOiJzcGV0cyIsIi5zZXVsYXYgTiBkbmEgc2VjYWxwIE4gZGxvaCBzdHNpbCBlaFQgLnNwZXRzILLCbiBzZWthdCB4aXJ0YW0gZWh0IGduaXRuaXJwIGRuYSAsc25vc2lyYXBtb2MgTiCCguJnb2wgTiB0dW9iYSBzZWthdCBtZWh0IGduaXRyb1MgLjA1OSw0IHRzb20gdGEgLGVsZ25haXJ0IGVodCBuaSBzbGxlYyBmbyByZWJtdW4gZWh0IHNpIDIvKTEgkojiIG4obiA9IE4iOiJ5aHciLCIpTihPIjoiZWNhcHMiLCIpTiBnb2wgTihPIjoiZW1pdCIsIm5cKXdvcioodG5pcnAgICAgblw6YSBuaSB3b3Igcm9mblx2ID0gXWpbXWlbYSAgICBuXDopc2V1bGF2ICxzZWNhbHAocGl6IG5pIHYgLClqICxpKCByb2ZuXCldc2VjYWxwIG5pIGogLGkgcm9mIF1qW11pW2FbKGRldHJvcyA9IHNldWxhdm5cXSluICwxICsgaShlZ25hciBuaSBqIHJvZiApbihlZ25hciBuaSBpIHJvZiApaiAsaShbID0gc2VjYWxwblxuXF0pbihlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgPSBhblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjQqKjAxID4gKXNtdW4oeGFtIHJvIDQqKjAxLSA8IClzbXVuKG5pbSBmaW5cKSJcZ25vcncgc2kgZXppcyBlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiluICogbiA9PSApc211bihuZWwgZG5hIDAwMSA9PCBuID08IDMoIHRvbiBmaW5cKSldMSArIG4gKiBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gc211bm5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsImtjYWIgdGkgdHVwICx0aSB0cm9zICx0dW8gZWxnbmFpcnQgZWh0IGVrYVQiOiJ0IntbOiJ0c2lsIns="},467:{x:"Sort only the strict lower triangle in descending row-major order.",in:"One square integer matrix A.",out:"Print the resulting matrix.",lim:"3 ≤ n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
nums = list(map(int, data[1:n * n + 1]))
if not (3 <= n <= 100 and len(nums) == n * n):
    raise ValueError("the size is wrong")
if min(nums) < -10**4 or max(nums) > 10**4:
    raise ValueError("a number is out of range")
a = [nums[i * n:(i + 1) * n] for i in range(n)]
`,t:[["Ascending input",`3
1 2 3
4 5 6
7 8 9`,`1 2 3
8 5 6
7 4 9`],["Unordered",`3
9 4 1
5 3 8
2 7 6`,`9 4 1
7 3 8
5 2 6`],["Positive and negative values occur together",`3
2 4 -3
1 0 -5
6 2 3`,`2 4 -3
6 0 -5
2 1 3`],["Lower triangle with 5 distinct values in the matrix",`3
0 -4 0
1 0 0
2 -5 0`,`0 -4 0
2 0 0
1 -5 0`],["Lower triangle with 7 distinct values in the matrix",`3
1 3 9
-1 1 -2
5 4 1`,`1 3 9
5 1 -2
4 -1 1`],["Lower triangle with 5 distinct values in the matrix",`3
2 7 8
2 2 1
6 6 2`,`2 7 8
6 2 1
6 2 2`],["Lower triangle with 7 distinct values in the matrix",`3
3 5 11
9 3 10
15 4 3`,`3 5 11
15 3 10
9 4 3`],["Lower triangle with 6 distinct values in the matrix",`3
4 13 14
8 4 7
12 12 4`,`4 13 14
12 4 7
12 8 4`],["Lower triangle with 7 distinct values in the matrix",`3
5 15 21
11 5 10
17 16 5`,`5 15 21
17 5 10
16 11 5`],["Lower triangle with 6 distinct values in the matrix",`3
6 14 18
19 6 18
20 13 6`,`6 14 18
20 6 18
19 13 6`],["Lower triangle with 9 distinct values in the matrix",`3
2 3 5
7 11 13
0 -1 4`,`2 3 5
7 11 13
0 -1 4`],["Lower triangle with 9 distinct values in the matrix",`3
8 1 6
3 5 7
4 9 2`,`8 1 6
9 5 7
4 3 2`],["Lower triangle with 7 distinct values in the matrix",`3
9 23 29
27 9 28
33 22 9`,`9 23 29
33 9 28
27 22 9`],["Every value is negative",`3
-4 -9 -2
-7 -1 -8
-3 -6 -5`,`-4 -9 -2
-3 -1 -8
-6 -7 -5`,"neg"],["Every value is the largest allowed",`3
10000 10000 10000
10000 10000 10000
10000 10000 10000`,`10000 10000 10000
10000 10000 10000
10000 10000 10000`,"max"],["Every value is the smallest allowed",`3
-10000 -10000 -10000
-10000 -10000 -10000
-10000 -10000 -10000`,`-10000 -10000 -10000
-10000 -10000 -10000
-10000 -10000 -10000`,"min"],["Largest and smallest values mixed",`3
10000 -10000 10000
-10000 10000 -10000
10000 10000 -10000`,`10000 -10000 10000
10000 10000 -10000
10000 -10000 -10000`,"max"],["Negative values, zeros and positive values",`3
-4 7 0
0 3 -2
5 0 -8`,`-4 7 0
5 3 -2
0 0 -8`,"neg"],["Only zeros",`3
0 0 0
0 0 0
0 0 0`,`0 0 0
0 0 0
0 0 0`,"zero"],["A row and a column of zeros",`3
5 0 -2
0 0 0
-3 0 4`,`5 0 -2
0 0 0
0 -3 4`,"zero"],["Everything on one line","3 1 2 3 4 5 6 7 8 9",`1 2 3
8 5 6
7 4 9`,"layout"],["One value on each line",`3
1
2
3
4
5
6
7
8
9`,`1 2 3
8 5 6
7 4 9`,"layout"],["The same numbers, written in unusual ways",`+3
001 +02 +3
004 +05 +6
7 8 9`,`1 2 3
8 5 6
7 4 9`,"odd"],["Text where a number should be",`3
1 2 3
4 5 6
7 8 ?`,0,"bad"],["Almost a number",`3
1 2 3
4 5a 6
7 8 9`,0,"bad"],["A number just below the limits",`3
-10001 2 3
4 5 6
7 8 9`,0,"out"],["A number just above the limits",`3
1 2 3
4 5 6
7 8 10001`,0,"out"],["The size is just below its limits",`2
1 1
1 1`,0,"out"],["The size is 0","0",0,"out"],["A negative size","-2",0,"out"],["The size is just above its limits",`101
⟦i,10201,0,9,460,101⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3
1 2 3
4 5 6
7 8`,0,"miss"],["A number with 31 digits",`3
1 2 3
4 5 6
7 8 1000000000000000000000000000000`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000
1 2 3
4 5 6
7 8 9`,0,"over"]],big:{tpl:`{n}
⟦i,{nn},-10000,10000,460,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTYxLjMsNjU2LjAsNTUxLjBbOiJ5cCIsXTExMjA2LDExMTUxLDExODNbOiJzcGV0cyIsIi5zZXVsYXYgTiBkbmEgc2VjYWxwIE4gZGxvaCBzdHNpbCBlaFQgLnNwZXRzILLCbiBzZWthdCB4aXJ0YW0gZWh0IGduaXRuaXJwIGRuYSAsc25vc2lyYXBtb2MgTiCCguJnb2wgTiB0dW9iYSBzZWthdCBtZWh0IGduaXRyb1MgLjA1OSw0IHRzb20gdGEgLGVsZ25haXJ0IGVodCBuaSBzbGxlYyBmbyByZWJtdW4gZWh0IHNpIDIvKTEgkojiIG4obiA9IE4iOiJ5aHciLCIpTihPIjoiZWNhcHMiLCIpTiBnb2wgTihPIjoiZW1pdCIsIm5cKXdvcioodG5pcnAgICAgblw6YSBuaSB3b3Igcm9mblx2ID0gXWpbXWlbYSAgICBuXDopc2V1bGF2ICxzZWNhbHAocGl6IG5pIHYgLClqICxpKCByb2ZuXClldXJUPWVzcmV2ZXIgLF1zZWNhbHAgbmkgaiAsaSByb2YgXWpbXWlbYVsoZGV0cm9zID0gc2V1bGF2blxdKWkoZWduYXIgbmkgaiByb2YgKW4oZWduYXIgbmkgaSByb2YgKWogLGkoWyA9IHNlY2FscG5cblxdKW4oZWduYXIgbmkgaSByb2YgXW4gKiApMSArIGkoOm4gKiBpW3NtdW5bID0gYW5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDo0KiowMSA+IClzbXVuKHhhbSBybyA0KiowMS0gPCApc211bihuaW0gZmluXCkiXGdub3J3IHNpIGV6aXMgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiAqIG4gPT0gKXNtdW4obmVsIGRuYSAwMDEgPTwgbiA9PCAzKCB0b24gZmluXCkpXTEgKyBuICogbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IHNtdW5uXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJrY2FiIHRpIHR1cCAsdGkgdHJvcyAsdHVvIGVsZ25haXJ0IGVodCBla2FUIjoidCJ7WzoidHNpbCJ7"},468:{x:"Arrange 1, …, n² exactly once so that the sum of every row, column and both diagonals is the same.",in:"One integer n.",out:"Print any valid square, or `NONE` if impossible. Each example shows one possible output.",lim:"1 ≤ n ≤ 100.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
if not 1 <= n <= 100:
    raise ValueError("n is out of range")
`,ck:"magic",t:[["Only one cell and one allowed value","1","1","min"],["No order-two square meets the conditions","2","NONE"],["Order 3 with all line sums equal to 15","3",`8 1 6
3 5 7
4 9 2`],["Order 4 with all line sums equal to 34","4",`16 2 3 13
5 11 10 8
9 7 6 12
4 14 15 1`],["Order 5 with all line sums equal to 65","5",`17 24 1 8 15
23 5 7 14 16
4 6 13 20 22
10 12 19 21 3
11 18 25 2 9`],["Order 6 with all line sums equal to 111","6",`35 1 6 26 19 24
3 32 7 21 23 25
31 9 2 22 27 20
8 28 33 17 10 15
30 5 34 12 14 16
4 36 29 13 18 11`],["Order 7 with all line sums equal to 175","7",`30 39 48 1 10 19 28
38 47 7 9 18 27 29
46 6 8 17 26 35 37
5 14 16 25 34 36 45
13 15 24 33 42 44 4
21 23 32 41 43 3 12
22 31 40 49 2 11 20`],["Order 8 with all line sums equal to 260","8",`64 2 3 61 60 6 7 57
9 55 54 12 13 51 50 16
17 47 46 20 21 43 42 24
40 26 27 37 36 30 31 33
32 34 35 29 28 38 39 25
41 23 22 44 45 19 18 48
49 15 14 52 53 11 10 56
8 58 59 5 4 62 63 1`],["Order 9 with all line sums equal to 369","9",`47 58 69 80 1 12 23 34 45
57 68 79 9 11 22 33 44 46
67 78 8 10 21 32 43 54 56
77 7 18 20 31 42 53 55 66
6 17 19 30 41 52 63 65 76
16 27 29 40 51 62 64 75 5
26 28 39 50 61 72 74 4 15
36 38 49 60 71 73 3 14 25
37 48 59 70 81 2 13 24 35`],["Order 10 with all line sums equal to 505","10",`92 99 1 8 15 67 74 51 58 40
98 80 7 14 16 73 55 57 64 41
4 81 88 20 22 54 56 63 70 47
85 87 19 21 3 60 62 69 71 28
86 93 25 2 9 61 68 75 52 34
17 24 76 83 90 42 49 26 33 65
23 5 82 89 91 48 30 32 39 66
79 6 13 95 97 29 31 38 45 72
10 12 94 96 78 35 37 44 46 53
11 18 100 77 84 36 43 50 27 59`],["Largest allowed value","100",null,"max"],["Spaces around the number and blank lines after it",`   1   

`,"1","layout"],["The same numbers, written in unusual ways","+1","1","odd"],["Text where a number should be","five",0,"bad"],["Almost a number","2.0",0,"bad"],["Just below the smallest allowed value","0",0,"out"],["A negative number","-7",0,"out"],["Just above the largest allowed value","101",0,"out"],["No input at all","",0,"miss"],["A number with 31 digits","1000000000000000000000000000000",0,"over"]],big:{plain:1,i:"99"},s:"fV0iOTkiLCI5NCIsIjUyIls6InBuaSIsXTAwMSwwNSw1Mls6Im4iLDA6ImZlciIsXX1dNzkuMSwzOTMuMCw1MDEuMFs6InlwIixdNzEyOTUsNzE2NDEsNTY4M1s6InNwZXRzIiwiLnNyZWJtdW4gssJuIHNkbG9oIGVyYXVxcyBlaFQgLmVjbm8gdHNvbSB0YSBkZXZvbSBkbmEgZWNubyBkZWxsaWYgc2kgc2xsZWMgssJuIGVodCBmbyBoY2FFIjoieWh3IiwiKbLCbihPIjoiZWNhcHMiLCIpssJuKE8iOiJlbWl0Iiwiblwpd29yKih0bmlycCAgICAgICAgblw6KW4oY2lnYW0gbmkgd29yIHJvZiAgICBuXDplc2xlblxlcmF1cXMgY2lnYW0gYSB0dW9odGl3IGV6aXMgeWxubyBlaHQgIyAgICAgICAgICAgICkiXEVOT04iXCh0bmlycCAgICBuXDoyID09IG4gZmluXG5cblxhIG5ydXRlciAgICBuXF1qW11pW2EgLF1qW11oICsgaVthID0gXWpbXWggKyBpW2EgLF1qW11pW2EgICAgICAgICAgICBuXDpzbm11bG9jIG5pIGogcm9mICAgICAgICBuXCkpbiAsMSArIGsgLSBuKGVnbmFyKHRzaWwgKyApKTEgKyBrICwxKGVnbmFyKHRzaWwgPSBzbm11bG9jICAgICAgICAgICAgblx0aGdpciBlaHQgb3QgZWNhbHAgZW5vIGV2b20gLHdvciBlbGRkaW0gZWh0IG5pICMgICAgICA6MiAvLyBoID09IGkgZmkgICAgICAgIG5cKSluICwxICsgayAtIG4oZWduYXIodHNpbCArICkpayhlZ25hcih0c2lsID0gc25tdWxvYyAgICAgICAgblw6KWgoZWduYXIgbmkgaSByb2YgICAgblxoICogaCAqIDMgKyBdaltdaVtzID0gXWpbXWggKyBpW2EgICAgICAgICAgICBuXGggKiBoICogMiArIF1qW11pW3MgPSBdaCArIGpbXWlbYSAgICAgICAgICAgIG5caCAqIGggKyBdaltdaVtzID0gXWggKyBqW11oICsgaVthICAgICAgICAgICAgblxdaltdaVtzID0gXWpbXWlbYSAgICAgICAgICAgIG5cOiloKGVnbmFyIG5pIGogcm9mICAgICAgICBuXDopaChlZ25hciBuaSBpIHJvZiAgICBuXF0pbihlZ25hciBuaSBfIHJvZiBuICogXTBbWyA9IGEgICAgblwpaChlcmF1cXNfZGRvID0gcyAgICBuXDQgLy8gbiAsMiAvLyBuID0gayAsaCAgICBuXC5zZXZsYWggcmV3b2wgZG5hIHJlcHB1IGVodCBmbyBzbGxlYyBlbW9zIGVnbmFoY3hlIG5laHQgLGVkaXMgeWIgZWRpcyBzZXJhdXFzIGRkbyBydW9mIDoyICsgazQgPSBuICMgICAgblxdKW4oZWduYXIgbmkgaSByb2YgXSluKGVnbmFyIG5pIGogcm9mICAgICAgICAgICAgICAgICBuXDEgKyBqICsgbiAqIGkgZXNsZSAzID09IDQgJSBqICsgNCAlIGkgcm8gNCAlIGogPT0gNCAlIGkgZmkgKWogKyBuICogaSggLSBuICogbltbIG5ydXRlciAgICAgICAgblwua2NvbGIgNCB4IDQgeXJldmUgZm8gc2xhbm9nYWlkIGVodCBubyBud29kIHRudW9jIHR1YiAsd29yIHliIHdvciBwdSB0bnVvQyAjICAgICAgICBuXDowID09IDQgJSBuIGZpICAgIG5cKW4oZXJhdXFzX2RkbyBucnV0ZXIgICAgICAgIG5cOjEgPT0gMiAlIG4gZmkgICAgblw6KW4oY2lnYW0gZmVkblxuXG5cYSBucnV0ZXIgICAgblx0aGdpciAscHUgPSBqICxpICAgICAgICBuXGogLG4gJSApMSArIGkoID0gdGhnaXIgLHB1ICAgICAgICAgICAgblw6XXRoZ2lyW11wdVthIGZpICAgICAgICBuXG4gJSApMSArIGooICxuICUgKTEgLSBpKCA9IHRoZ2lyICxwdSAgICAgICAgblx2ID0gXWpbXWlbYSAgICAgICAgblw6KTEgKyBuICogbiAsMShlZ25hciBuaSB2IHJvZiAgICBuXDIgLy8gbiAsMCA9IGogLGkgICAgblxdKW4oZWduYXIgbmkgXyByb2YgbiAqIF0wW1sgPSBhICAgIG5cIlwiXCJcLmRhZXRzbmkgbndvZCBvZyAsbmVrYXQgc2kgbGxlYyB0YWh0IGZpIDt0aGdpciBkbmEgcHUgb2cgZG5hIHdvciBwb3QgZWh0IGZvIGVsZGRpbSBlaHQgbmkgdHJhdFMiXCJcIlwgICAgblw6KW4oZXJhdXFzX2RkbyBmZWRuXG5cblwpIlxlZ25hciBmbyB0dW8gc2kgbiJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6MDAxID08IG4gPTwgMSB0b24gZmluXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJuIGZvIGRuaWsgaGNhZSByb2YgZG9odGVtIGVuTyI6InQie1s6InRzaWwiew=="},469:{x:"Compute A + B.",in:"Integer n once, then n rows of A and n rows of B, each with n integers.",out:"Print the resulting matrix.",lim:"1 ≤ n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
nums = list(map(int, data[1:2 * n * n + 1]))
if not (1 <= n <= 100 and len(nums) == 2 * n * n):
    raise ValueError("the size is wrong")
if min(nums) < -10**4 or max(nums) > 10**4:
    raise ValueError("a number is out of range")
rows = [nums[i * n:(i + 1) * n] for i in range(2 * n)]
a, b = rows[:n], rows[n:]
`,t:[["A single cell belongs to one row and one column",`1
0
3`,"3"],["Identity",`2
1 2
3 4
1 0
0 1`,`2 2
3 5`],["Positive and negative values occur together",`2
2 -1
0 3
1 2
3 4`,`3 1
3 7`],["Both matrices contain a single 1",`1
1
1`,"2"],["Both matrices contain a single −1",`1
-1
-1`,"-2"],["All cells are zero",`2
0 0
0 0
0 0
0 0`,`0 0
0 0`],["Increasing along both axes",`2
1 2
3 4
3 4
1 2`,`4 6
4 6`],["Reverse order",`2
4 3
2 1
3 4
1 2`,`7 7
3 3`],["Symmetric mixed signs",`2
1 -2
-2 1
-2 1
1 -2`,`-1 -1
-1 -1`],["Several perfect numbers",`2
6 28
496 0
28 6
0 496`,`34 34
496 496`],["Prime-rich square",`3
2 3 5
7 11 13
0 -1 4
0 -1 4
7 11 13
2 3 5`,`2 2 9
14 22 26
2 2 9`],["All row, column and main diagonal sums match",`3
8 1 6
3 5 7
4 9 2
6 1 8
7 5 3
2 9 4`,`14 2 14
10 10 10
6 18 6`],["Both value limits occur in the matrix",`2
-10000 10000
10000 -10000
10000 -10000
-10000 10000`,`0 0
0 0`],["Every value is negative",`3
-4 -9 -2
-7 -1 -8
-3 -6 -5
-3 -6 -5
-7 -1 -8
-4 -9 -2`,`-7 -15 -7
-14 -2 -16
-7 -15 -7`,"neg"],["Every value is the largest allowed",`3
10000 10000 10000
10000 10000 10000
10000 10000 10000
10000 10000 10000
10000 10000 10000
10000 10000 10000`,`20000 20000 20000
20000 20000 20000
20000 20000 20000`,"max"],["Every value is the smallest allowed",`3
-10000 -10000 -10000
-10000 -10000 -10000
-10000 -10000 -10000
-10000 -10000 -10000
-10000 -10000 -10000
-10000 -10000 -10000`,`-20000 -20000 -20000
-20000 -20000 -20000
-20000 -20000 -20000`,"min"],["Largest and smallest values mixed",`3
10000 -10000 10000
-10000 10000 -10000
10000 10000 -10000
10000 10000 -10000
-10000 10000 -10000
10000 -10000 10000`,`20000 0 0
-20000 20000 -20000
20000 0 0`,"max"],["A single cell",`1
-10000
-10000`,"-20000","one"],["Negative values, zeros and positive values",`3
-4 7 0
0 3 -2
5 0 -8
5 0 -8
0 3 -2
-4 7 0`,`1 7 -8
0 6 -4
1 7 -8`,"neg"],["Only zeros",`3
0 0 0
0 0 0
0 0 0
0 0 0
0 0 0
0 0 0`,`0 0 0
0 0 0
0 0 0`,"zero"],["A row and a column of zeros",`3
5 0 -2
0 0 0
-3 0 4
-3 0 4
0 0 0
5 0 -2`,`2 0 2
0 0 0
2 0 2`,"zero"],["A single zero",`1
0
0`,"0","zero"],["Everything on one line","2 1 2 3 4 1 0 0 1",`2 2
3 5`,"layout"],["One value on each line",`2
1
2
3
4
1
0
0
1`,`2 2
3 5`,"layout"],["The same numbers, written in unusual ways",`+2
001 +02
+3 004
+01 -0
0 1`,`2 2
3 5`,"odd"],["Text where a number should be",`2
1 2
3 4
1 0
0 abc`,0,"bad"],["Almost a number",`2
1 2
3 12x
1 0
0 1`,0,"bad"],["A number just below the limits",`2
-10001 2
3 4
1 0
0 1`,0,"out"],["A number just above the limits",`2
1 2
3 4
1 0
0 10001`,0,"out"],["The size is just below its limits","0",0,"out"],["A negative size","-2",0,"out"],["The size is just above its limits",`101
⟦i,20402,0,9,462,101⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`2
1 2
3 4
1 0
0`,0,"miss"],["A number with 31 digits",`2
1 2
3 4
1 0
0 1000000000000000000000000000000`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000
1 2
3 4
1 0
0 1`,0,"over"]],big:{tpl:`{n}
⟦i,{nn},-10000,10000,462,{n}⟧
⟦i,{nn},-10000,10000,1462,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTUyLjQsOTQ3LjAsMzkxLjBbOiJ5cCIsXTkwNDA4LDkwMjAyLDkwMTVbOiJzcGV0cyIsIi5lbWl0IGEgdGEgd29yIGVubyBzZGxpdWIgdEkgLnNsbGVjILLCbiBlaHQgZm8gaGNhZSByb2Ygbm9pdGlkZGEgZW5PIjoieWh3IiwiKW4oTyI6ImVjYXBzIiwiKbLCbihPIjoiZW1pdCIsIm5cKV0pbihlZ25hciBuaSBqIHJvZiBdaltdaVtiICsgXWpbXWlbYVsqKHRuaXJwICAgIG5cOiluKGVnbmFyIG5pIGkgcm9mblxuXF06bltzd29yICxdbjpbc3dvciA9IGIgLGFuXF0pbiAqIDIoZWduYXIgbmkgaSByb2YgXW4gKiApMSArIGkoOm4gKiBpW3NtdW5bID0gc3dvcm5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDo0KiowMSA+IClzbXVuKHhhbSBybyA0KiowMS0gPCApc211bihuaW0gZmluXCkiXGdub3J3IHNpIGV6aXMgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiAqIG4gKiAyID09IClzbXVuKG5lbCBkbmEgMDAxID08IG4gPTwgMSggdG9uIGZpblwpKV0xICsgbiAqIG4gKiAyOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gc211bm5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInJlaHRlZ290IHNlY2lydGFtIGh0b2IgaGd1b3JodCBvRyI6InQie1s6InRzaWwiew=="},470:{x:"Compute A − B.",in:"Integer n once, then n rows of A and n rows of B, each with n integers.",out:"Print the resulting matrix.",lim:"1 ≤ n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
nums = list(map(int, data[1:2 * n * n + 1]))
if not (1 <= n <= 100 and len(nums) == 2 * n * n):
    raise ValueError("the size is wrong")
if min(nums) < -10**4 or max(nums) > 10**4:
    raise ValueError("a number is out of range")
rows = [nums[i * n:(i + 1) * n] for i in range(2 * n)]
a, b = rows[:n], rows[n:]
`,t:[["A single cell belongs to one row and one column",`1
0
3`,"-3"],["Identity",`2
1 2
3 4
1 0
0 1`,`0 2
3 3`],["Positive and negative values occur together",`2
2 -1
0 3
1 2
3 4`,`1 -3
-3 -1`],["Both matrices contain a single 1",`1
1
1`,"0"],["Both matrices contain a single −1",`1
-1
-1`,"0"],["All cells are zero",`2
0 0
0 0
0 0
0 0`,`0 0
0 0`],["Increasing along both axes",`2
1 2
3 4
3 4
1 2`,`-2 -2
2 2`],["Reverse order",`2
4 3
2 1
3 4
1 2`,`1 -1
1 -1`],["Symmetric mixed signs",`2
1 -2
-2 1
-2 1
1 -2`,`3 -3
-3 3`],["Several perfect numbers",`2
6 28
496 0
28 6
0 496`,`-22 22
496 -496`],["Prime-rich square",`3
2 3 5
7 11 13
0 -1 4
0 -1 4
7 11 13
2 3 5`,`2 4 1
0 0 0
-2 -4 -1`],["All row, column and main diagonal sums match",`3
8 1 6
3 5 7
4 9 2
6 1 8
7 5 3
2 9 4`,`2 0 -2
-4 0 4
2 0 -2`],["Both value limits occur in the matrix",`2
-10000 10000
10000 -10000
10000 -10000
-10000 10000`,`-20000 20000
20000 -20000`],["Every value is negative",`3
-4 -9 -2
-7 -1 -8
-3 -6 -5
-3 -6 -5
-7 -1 -8
-4 -9 -2`,`-1 -3 3
0 0 0
1 3 -3`,"neg"],["Every value is the largest allowed",`3
10000 10000 10000
10000 10000 10000
10000 10000 10000
10000 10000 10000
10000 10000 10000
10000 10000 10000`,`0 0 0
0 0 0
0 0 0`,"max"],["Every value is the smallest allowed",`3
-10000 -10000 -10000
-10000 -10000 -10000
-10000 -10000 -10000
-10000 -10000 -10000
-10000 -10000 -10000
-10000 -10000 -10000`,`0 0 0
0 0 0
0 0 0`,"min"],["Largest and smallest values mixed",`3
10000 -10000 10000
-10000 10000 -10000
10000 10000 -10000
10000 10000 -10000
-10000 10000 -10000
10000 -10000 10000`,`0 -20000 20000
0 0 0
0 20000 -20000`,"max"],["A single cell",`1
-10000
-10000`,"0","one"],["Negative values, zeros and positive values",`3
-4 7 0
0 3 -2
5 0 -8
5 0 -8
0 3 -2
-4 7 0`,`-9 7 8
0 0 0
9 -7 -8`,"neg"],["Only zeros",`3
0 0 0
0 0 0
0 0 0
0 0 0
0 0 0
0 0 0`,`0 0 0
0 0 0
0 0 0`,"zero"],["A row and a column of zeros",`3
5 0 -2
0 0 0
-3 0 4
-3 0 4
0 0 0
5 0 -2`,`8 0 -6
0 0 0
-8 0 6`,"zero"],["A single zero",`1
0
0`,"0","zero"],["Everything on one line","2 1 2 3 4 1 0 0 1",`0 2
3 3`,"layout"],["One value on each line",`2
1
2
3
4
1
0
0
1`,`0 2
3 3`,"layout"],["The same numbers, written in unusual ways",`+2
001 +02
+3 004
+01 -0
0 1`,`0 2
3 3`,"odd"],["Text where a number should be",`2
1 2
3 4
1 0
0 x`,0,"bad"],["Almost a number",`2
1 2
3 3.5
1 0
0 1`,0,"bad"],["A number just below the limits",`2
-10001 2
3 4
1 0
0 1`,0,"out"],["A number just above the limits",`2
1 2
3 4
1 0
0 10001`,0,"out"],["The size is just below its limits","0",0,"out"],["A negative size","-2",0,"out"],["The size is just above its limits",`101
⟦i,20402,0,9,463,101⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`2
1 2
3 4
1 0
0`,0,"miss"],["A number with 31 digits",`2
1 2
3 4
1 0
0 -1000000000000000000000000000000`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000
1 2
3 4
1 0
0 1`,0,"over"]],big:{tpl:`{n}
⟦i,{nn},-10000,10000,463,{n}⟧
⟦i,{nn},-10000,10000,1463,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTM3LjMsNDY3LjAsMzkxLjBbOiJ5cCIsXTkwNDA4LDkwMjAyLDkwMTVbOiJzcGV0cyIsIi5lbWl0IGEgdGEgd29yIGVubyBzZGxpdWIgdEkgLnNsbGVjILLCbiBlaHQgZm8gaGNhZSByb2Ygbm9pdGNhcnRidXMgZW5PIjoieWh3IiwiKW4oTyI6ImVjYXBzIiwiKbLCbihPIjoiZW1pdCIsIm5cKV0pbihlZ25hciBuaSBqIHJvZiBdaltdaVtiIC0gXWpbXWlbYVsqKHRuaXJwICAgIG5cOiluKGVnbmFyIG5pIGkgcm9mblxuXF06bltzd29yICxdbjpbc3dvciA9IGIgLGFuXF0pbiAqIDIoZWduYXIgbmkgaSByb2YgXW4gKiApMSArIGkoOm4gKiBpW3NtdW5bID0gc3dvcm5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDo0KiowMSA+IClzbXVuKHhhbSBybyA0KiowMS0gPCApc211bihuaW0gZmluXCkiXGdub3J3IHNpIGV6aXMgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiAqIG4gKiAyID09IClzbXVuKG5lbCBkbmEgMDAxID08IG4gPTwgMSggdG9uIGZpblwpKV0xICsgbiAqIG4gKiAyOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gc211bm5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInJlaHRlZ290IHNlY2lydGFtIGh0b2IgaGd1b3JodCBvRyI6InQie1s6InRzaWwiew=="},471:{x:"Compute AB.",in:"Integer n once, then n rows of A and n rows of B, each with n integers.",out:"Print the resulting matrix.",lim:"1 ≤ n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
nums = list(map(int, data[1:2 * n * n + 1]))
if not (1 <= n <= 100 and len(nums) == 2 * n * n):
    raise ValueError("the size is wrong")
if min(nums) < -10**4 or max(nums) > 10**4:
    raise ValueError("a number is out of range")
rows = [nums[i * n:(i + 1) * n] for i in range(2 * n)]
a, b = rows[:n], rows[n:]
`,t:[["A single cell belongs to one row and one column",`1
0
3`,"0"],["Identity",`2
1 2
3 4
1 0
0 1`,`1 2
3 4`],["Positive and negative values occur together",`2
2 -1
0 3
1 2
3 4`,`-1 0
9 12`],["Both matrices contain a single 1",`1
1
1`,"1"],["Both matrices contain a single −1",`1
-1
-1`,"1"],["All cells are zero",`2
0 0
0 0
0 0
0 0`,`0 0
0 0`],["Increasing along both axes",`2
1 2
3 4
3 4
1 2`,`5 8
13 20`],["Reverse order",`2
4 3
2 1
3 4
1 2`,`15 22
7 10`],["Symmetric mixed signs",`2
1 -2
-2 1
-2 1
1 -2`,`-4 5
5 -4`],["Several perfect numbers",`2
6 28
496 0
28 6
0 496`,`168 13924
13888 2976`],["Prime-rich square",`3
2 3 5
7 11 13
0 -1 4
0 -1 4
7 11 13
2 3 5`,`31 46 72
103 153 236
1 1 7`],["All row, column and main diagonal sums match",`3
8 1 6
3 5 7
4 9 2
6 1 8
7 5 3
2 9 4`,`67 67 91
67 91 67
91 67 67`],["Both value limits occur in the matrix",`2
-10000 10000
10000 -10000
10000 -10000
-10000 10000`,`-200000000 200000000
200000000 -200000000`],["Every value is negative",`3
-4 -9 -2
-7 -1 -8
-3 -6 -5
-3 -6 -5
-7 -1 -8
-4 -9 -2`,`83 51 96
60 115 59
71 69 73`,"neg"],["Every value is the largest allowed",`3
10000 10000 10000
10000 10000 10000
10000 10000 10000
10000 10000 10000
10000 10000 10000
10000 10000 10000`,`300000000 300000000 300000000
300000000 300000000 300000000
300000000 300000000 300000000`,"max"],["Every value is the smallest allowed",`3
-10000 -10000 -10000
-10000 -10000 -10000
-10000 -10000 -10000
-10000 -10000 -10000
-10000 -10000 -10000
-10000 -10000 -10000`,`300000000 300000000 300000000
300000000 300000000 300000000
300000000 300000000 300000000`,"min"],["Largest and smallest values mixed",`3
10000 -10000 10000
-10000 10000 -10000
10000 10000 -10000
10000 10000 -10000
-10000 10000 -10000
10000 -10000 10000`,`300000000 -100000000 100000000
-300000000 100000000 -100000000
-100000000 300000000 -300000000`,"max"],["A single cell",`1
-10000
-10000`,"100000000","one"],["Negative values, zeros and positive values",`3
-4 7 0
0 3 -2
5 0 -8
5 0 -8
0 3 -2
-4 7 0`,`-20 21 18
8 -5 -6
57 -56 -40`,"neg"],["Only zeros",`3
0 0 0
0 0 0
0 0 0
0 0 0
0 0 0
0 0 0`,`0 0 0
0 0 0
0 0 0`,"zero"],["A row and a column of zeros",`3
5 0 -2
0 0 0
-3 0 4
-3 0 4
0 0 0
5 0 -2`,`-25 0 24
0 0 0
29 0 -20`,"zero"],["A single zero",`1
0
0`,"0","zero"],["Everything on one line","2 1 2 3 4 1 0 0 1",`1 2
3 4`,"layout"],["One value on each line",`2
1
2
3
4
1
0
0
1`,`1 2
3 4`,"layout"],["The same numbers, written in unusual ways",`+2
001 +02
+3 004
+01 -0
0 1`,`1 2
3 4`,"odd"],["Text where a number should be",`2
1 2
3 4
1 0
0 two`,0,"bad"],["Almost a number",`2
1 2
3 1O
1 0
0 1`,0,"bad"],["A number just below the limits",`2
-10001 2
3 4
1 0
0 1`,0,"out"],["A number just above the limits",`2
1 2
3 4
1 0
0 10001`,0,"out"],["The size is just below its limits","0",0,"out"],["A negative size","-2",0,"out"],["The size is just above its limits",`101
⟦i,20402,0,9,464,101⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`2
1 2
3 4
1 0
0`,0,"miss"],["A number with 31 digits",`2
1 2
3 4
1 0
0 1000000000000000000000000000000`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000
1 2
3 4
1 0
0 1`,0,"over"]],big:{tpl:`{n}
⟦i,{nn},-10000,10000,464,{n}⟧
⟦i,{nn},-10000,10000,1464,{n}⟧`,n:50},s:"fV0wNSw1MiwzMVs6Im4iLDA6ImZlciIsXX1dNDMuOCwxLjEsMTEyLjBbOiJ5cCIsXTAxMzA3MiwwMTQ2Myw0Mzg1Wzoic3BldHMiLCIubmlhZ2EgQiBmbyBzZWlydG5lILLCbiBlaHQgc2Rsb2ggc25tdWxvYyBmbyB0c2lsIGVoVCAuMDAxID0gbiByb2Ygbm9pbGxpbSBhIDpzbm9pdGFjaWxwaXRsdW0gbiBzZWthdCB0Y3Vkb3JwIGVodCBmbyBzZWlydG5lILLCbiBlaHQgZm8gaGNhRSI6InlodyIsIimywm4oTyI6ImVjYXBzIiwiKbPCbihPIjoiZW1pdCIsIm5cKV1zbm11bG9jIG5pIG5tdWxvYyByb2YgKSlubXVsb2MgLHdvcihwaXogbmkgeSAseCByb2YgeSAqIHgobXVzWyoodG5pcnAgICAgblw6YSBuaSB3b3Igcm9mblxCIGZvIHNubXVsb2MgZWh0ICMgICAgICApKWIqKHBpeih0c2lsID0gc25tdWxvY25cblxdOm5bc3dvciAsXW46W3N3b3IgPSBiICxhblxdKW4gKiAyKGVnbmFyIG5pIGkgcm9mIF1uICogKTEgKyBpKDpuICogaVtzbXVuWyA9IHN3b3JuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6NCoqMDEgPiApc211bih4YW0gcm8gNCoqMDEtIDwgKXNtdW4obmltIGZpblwpIlxnbm9ydyBzaSBlemlzIGVodCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KW4gKiBuICogMiA9PSApc211bihuZWwgZG5hIDAwMSA9PCBuID08IDEoIHRvbiBmaW5cKSldMSArIG4gKiBuICogMjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IHNtdW5uXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJCIGZvIHNubXVsb2Mgc2VtaXQgQSBmbyBzd29SIjoidCJ7WzoidHNpbCJ7"},472:{x:"Compute A⁻¹ if it exists.",in:"One square integer matrix A.",out:"Print the inverse, or `NONE` for a singular matrix.",lim:"1 ≤ n ≤ 25, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
nums = list(map(int, data[1:n * n + 1]))
if not (1 <= n <= 25 and len(nums) == n * n):
    raise ValueError("the size is wrong")
if min(nums) < -10**4 or max(nums) > 10**4:
    raise ValueError("a number is out of range")
a = [nums[i * n:(i + 1) * n] for i in range(n)]
`,real:1e-6,t:[["A nonzero scalar has an inverse",`1
2`,"0.5"],["Dependent rows make the inverse undefined",`2
1 2
2 4`,"NONE"],["A zero top-left entry can still give an inverse",`2
0 1
2 3`,`-1.5 0.5
1 0`],["One positive entry",`1
1`,"1"],["One negative entry",`1
-1`,"-1"],["All cells are zero",`2
0 0
0 0`,"NONE"],["Increasing along both axes",`2
1 2
3 4`,`-2 1
1.5 -0.5`],["Reverse order",`2
4 3
2 1`,`-0.5 1.5
1 -2`],["Symmetric mixed signs",`2
1 -2
-2 1`,`-0.333333 -0.666667
-0.666667 -0.333333`],["Several perfect numbers",`2
6 28
496 0`,`0 0.002016
0.035714 -0.000432`],["Prime-rich square",`3
2 3 5
7 11 13
0 -1 4`,`-11.4 3.4 3.2
5.6 -1.6 -1.8
1.4 -0.4 -0.2`],["All row, column and main diagonal sums match",`3
8 1 6
3 5 7
4 9 2`,`0.147222 -0.144444 0.063889
-0.061111 0.022222 0.105556
-0.019444 0.188889 -0.102778`],["Both value limits occur in the matrix",`2
-10000 10000
10000 -10000`,"NONE"],["Exchanged identity rows",`3
0 1 0
1 0 0
0 0 1`,`0 1 0
1 0 0
0 0 1`],["Zero row with dependent rows",`3
1 2 -1
0 0 0
2 4 -2`,"NONE"],["Every value is negative",`3
-4 -9 -2
-7 -1 -8
-3 -6 -5`,`-0.222798 -0.170984 0.362694
-0.056995 0.072539 -0.093264
0.202073 0.015544 -0.305699`,"neg"],["Every value is the largest allowed",`3
10000 10000 10000
10000 10000 10000
10000 10000 10000`,"NONE","max"],["Every value is the smallest allowed",`3
-10000 -10000 -10000
-10000 -10000 -10000
-10000 -10000 -10000`,"NONE","min"],["Largest and smallest values mixed",`3
10000 -10000 10000
-10000 10000 -10000
10000 10000 -10000`,"NONE","max"],["A single cell",`1
-10000`,"-0.0001","one"],["A pivot of 0 that needs a row exchange",`3
0 0 2
0 4 0
5 0 0`,`0 0 0.2
0 0.25 0
0.5 0 0`,"one"],["Almost singular",`2
10000 9999
9999 9998`,`-9998 9999
9999 -10000`,"max"],["Singular, but not at first sight",`3
1 2 3
4 5 6
7 8 9`,"NONE","other"],["Negative values, zeros and positive values",`3
-4 7 0
0 3 -2
5 0 -8`,`-0.923077 2.153846 -0.538462
-0.384615 1.230769 -0.307692
-0.576923 1.346154 -0.461538`,"neg"],["Only zeros",`3
0 0 0
0 0 0
0 0 0`,"NONE","zero"],["A row and a column of zeros",`3
5 0 -2
0 0 0
-3 0 4`,"NONE","zero"],["A single zero",`1
0`,"NONE","zero"],["Everything on one line","2 1 2 2 4","NONE","layout"],["One value on each line",`2
1
2
2
4`,"NONE","layout"],["The same numbers, written in unusual ways",`+2
001 +02
+2 004`,"NONE","odd"],["Text where a number should be",`2
1 2
2 hello`,0,"bad"],["Almost a number",`2
1 --4
2 4`,0,"bad"],["A number just below the limits",`2
-10001 2
2 4`,0,"out"],["A number just above the limits",`2
1 2
2 10001`,0,"out"],["The size is just below its limits","0",0,"out"],["A negative size","-2",0,"out"],["The size is just above its limits",`26
⟦i,676,0,9,465,26⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`2
1 2
2`,0,"miss"],["A number with 31 digits",`2
1 2
2 -1000000000000000000000000000000`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000
1 2
2 4`,0,"over"]],big:{tpl:`{n}
⟦i,{nn},-10000,10000,465,{n}⟧`,n:25},s:"fV01MiwzMSw2WzoibiIsMDoiZmVyIixdfV01LjAxLDUwOS4wLDI0OTAuMFs6InlwIixdMzE1NjMsOTg4NSwzOTdbOiJzcGV0cyIsIi5zcmVibXVuILLCbjIgc2Rsb2ggZWxiYXQgZWhUIC44MTEgZG5veWViIHJldmVuIGRuYSAsc3RpZ2lkIDYwMSB0dW9iYSBvdCB3b3JnIHllaHQgNTIgPSBuIHJvZiA7dG9ubmFjIHN0YW9sZiBoY2lodyAscmFsdWduaXMgc2kgeGlydGFtIGVodCByZWh0ZWh3IHlsdGNheGUgZWRpY2VkIHNyZWJtdW4gZWxvaFcgLjUyID0gbiByb2YgMDAwLDEzICxzcGV0cyCzwm4yIHR1b2JhIDpzcmVibXVuIG4yIGZvIHN3b3IgMSCSiOIgbiBzZWduYWhjIHRpIHNubXVsb2MgbiBlaHQgZm8gaGNhZSByb0YiOiJ5aHciLCIpssJuKE8iOiJlY2FwcyIsIimzwm4oTyI6ImVtaXQiLCJuXCldXTpuW11pW3N3b3IgbmkgeCByb2YgXWlbXWlbc3dvciAvIHhbKih0bmlycCAgICAgICAgblw6KW4oZWduYXIgbmkgaSByb2YgICAgblw6ZXNsZW5cKSJcRU5PTiJcKHRuaXJwICAgIG5cOnJhbHVnbmlzIGZpblx0b3ZpcCA9IHRzYWwgICAgblxdKV1jW3N3b3IgLF1pW3N3b3IocGl6IG5pIHkgLHggcm9mIHRzYWwgLy8gKXkgKiBmIC0geCAqIHRvdmlwKFsgPSBdaVtzd29yICAgICAgICAgICAgblxdY1tdaVtzd29yID0gZiAgICAgICAgICAgIG5cOmMgPSEgaSBmaSAgICAgICAgblw6KW4oZWduYXIgbmkgaSByb2YgICAgblxdY1tdY1tzd29yID0gdG92aXAgICAgblxdY1tzd29yICxdcFtzd29yID0gXXBbc3dvciAsXWNbc3dvciAgICBuXGthZXJiICAgICAgICBuXDAgc2kgdG5hbmltcmV0ZWQgZWh0IDpubXVsb2Mgc2lodCBuaSB0b3ZpcCBvbiAjICAgICAgZXVyVCA9IHJhbHVnbmlzICAgICAgICBuXDplbm9OIHNpIHAgZmkgICAgblwpZW5vTiAsKTAgPSEgXWNbXWlbc3dvciBmaSApbiAsYyhlZ25hciBuaSBpIHJvZiBpKCh0eGVuID0gcCAgICBuXDopbihlZ25hciBuaSBjIHJvZm5cZXNsYUYgPSByYWx1Z25pc25cMSA9IHRzYWxuXF0pbihlZ25hciBuaSBpIHJvZiBdKW4oZWduYXIgbmkgaiByb2YgMCBlc2xlIGogPT0gaSBmaSAxWyArIF1pW2FbID0gc3dvcm5cLmduaWRudW9yIG9uIHNpIGVyZWh0IG9zICx0Y2F4ZSBlcmEgd29sZWIgc25vaXNpdmlkIGxsQSAuZXNyZXZuaSBlaHQgc2VtaXQgZCBvdG5pIHl0aXRuZWRpIGVodCBucnV0ICNuXHl0aXRuZWRpIGVodCBzZW1pdCBkIG90bmkgQSBucnV0IHRhaHQgc25vaXRhcmVwbyB3b1IgLkEgb3QgdHhlbiB4aXJ0YW0geXRpdG5lZGkgZWh0IGV0aXJXICNuXG5cXSluKGVnbmFyIG5pIGkgcm9mIF1uICogKTEgKyBpKDpuICogaVtzbXVuWyA9IGFuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6NCoqMDEgPiApc211bih4YW0gcm8gNCoqMDEtIDwgKXNtdW4obmltIGZpblwpIlxnbm9ydyBzaSBlemlzIGVodCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KW4gKiBuID09IClzbXVuKG5lbCBkbmEgNTIgPTwgbiA9PCAxKCB0b24gZmluXCkpXTEgKyBuICogbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IHNtdW5uXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJzbm9pdGNhcmYgdHVvaHRpdyBub2l0YW5pbWlsZSBuYWRyb0qTgOJzc3VhRyI6InQie1s6InRzaWwiew=="},473:{x:"Compute det(A).",in:"One square integer matrix A.",out:"Print one integer.",lim:"1 ≤ n ≤ 25, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
nums = list(map(int, data[1:n * n + 1]))
if not (1 <= n <= 25 and len(nums) == n * n):
    raise ValueError("the size is wrong")
if min(nums) < -10**4 or max(nums) > 10**4:
    raise ValueError("a number is out of range")
a = [nums[i * n:(i + 1) * n] for i in range(n)]
`,t:[["A single cell belongs to one row and one column",`1
2`,"2"],["Singular",`2
1 2
2 4`,"0"],["The top-left entry is zero",`2
0 1
2 3`,"-2"],["One positive entry",`1
1`,"1"],["One negative entry",`1
-1`,"-1"],["All cells are zero",`2
0 0
0 0`,"0"],["Increasing along both axes",`2
1 2
3 4`,"-2"],["Reverse order",`2
4 3
2 1`,"-2"],["Symmetric mixed signs",`2
1 -2
-2 1`,"-3"],["Several perfect numbers",`2
6 28
496 0`,"-13888"],["Prime-rich square",`3
2 3 5
7 11 13
0 -1 4`,"-5"],["All row, column and main diagonal sums match",`3
8 1 6
3 5 7
4 9 2`,"-360"],["Both value limits occur in the matrix",`2
-10000 10000
10000 -10000`,"0"],["Exchanged identity rows",`3
0 1 0
1 0 0
0 0 1`,"-1"],["Zero row with dependent rows",`3
1 2 -1
0 0 0
2 4 -2`,"0"],["Every value is negative",`3
-4 -9 -2
-7 -1 -8
-3 -6 -5`,"193","neg"],["Every value is the largest allowed",`3
10000 10000 10000
10000 10000 10000
10000 10000 10000`,"0","max"],["Every value is the smallest allowed",`3
-10000 -10000 -10000
-10000 -10000 -10000
-10000 -10000 -10000`,"0","min"],["Largest and smallest values mixed",`3
10000 -10000 10000
-10000 10000 -10000
10000 10000 -10000`,"0","max"],["A single cell",`1
-10000`,"-10000","one"],["A pivot of 0 that needs a row exchange",`3
0 0 2
0 4 0
5 0 0`,"-40","one"],["Almost singular",`2
10000 9999
9999 9998`,"-1","max"],["Singular, but not at first sight",`3
1 2 3
4 5 6
7 8 9`,"0","other"],["Negative values, zeros and positive values",`3
-4 7 0
0 3 -2
5 0 -8`,"26","neg"],["Only zeros",`3
0 0 0
0 0 0
0 0 0`,"0","zero"],["A row and a column of zeros",`3
5 0 -2
0 0 0
-3 0 4`,"0","zero"],["A single zero",`1
0`,"0","zero"],["Everything on one line","2 1 2 2 4","0","layout"],["One value on each line",`2
1
2
2
4`,"0","layout"],["The same numbers, written in unusual ways",`+2
001 +02
+2 004`,"0","odd"],["Text where a number should be",`2
1 2
2 ?`,0,"bad"],["Almost a number",`2
1 5a
2 4`,0,"bad"],["A number just below the limits",`2
-10001 2
2 4`,0,"out"],["A number just above the limits",`2
1 2
2 10001`,0,"out"],["The size is just below its limits","0",0,"out"],["A negative size","-2",0,"out"],["The size is just above its limits",`26
⟦i,676,0,9,466,26⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`2
1 2
2`,0,"miss"],["A number with 31 digits",`2
1 2
2 1000000000000000000000000000000`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000
1 2
2 4`,0,"over"]],big:{tpl:`{n}
⟦i,{nn},-10000,10000,466,{n}⟧`,n:25},s:"fV01MiwzMSw2WzoibiIsMDoiZmVyIixdfV05MS4yLDE0Mi4wLDU1MjAuMFs6InlwIixdNjg0MjEsODcwMiw3MDNbOiJzcGV0cyIsIi5zcGV0cyAhbiBla2F0IGRsdW93IHdvciBhIGdub2xhIGduaWRuYXB4RSAuODExIG5haHQgZXJvbSByZXZlbiBkbmEgLDUyID0gbiByb2Ygc3RpZ2lkIDYwMSB0dW9iYSA6ZWIgbmFjIHRuYW5pbXJldGVkIGEgc2EgbGxhbXMgc2EgZG5hIGVsb2h3IHJlYm11biB5cmV2ZSBzcGVlayBlcm9mZWIgdG92aXAgZWh0IHliIGduaWRpdmlEIC41MiA9IG4gcm9mIDAwMiw1ICxzcGV0cyAzL7PCbiB0dW9iQSI6InlodyIsIikxKE8iOiJlY2FwcyIsIimzwm4oTyI6ImVtaXQiLCJuXCl0c2FsICogbmdpcyh0bmlycG5cXWNbXWNbYSA9IHRzYWwgICAgblx0Y2F4ZSBzaSBub2lzaXZpZCBzaWh0ICMgICB0c2FsIC8vICldaltdY1thICogXWNbXWlbYSAtIF1qW11pW2EgKiBdY1tdY1thKCA9IF1qW11pW2EgICAgICAgICAgICBuXDopbiAsMSArIGMoZWduYXIgbmkgaiByb2YgICAgICAgIG5cOiluICwxICsgYyhlZ25hciBuaSBpIHJvZiAgICBuXG5naXMgZWh0IHNlZ25haGMgc3dvciBvd3QgZ25pZ25haGN4ZSAjICAgICAgICAgbmdpcy0gPSBuZ2lzICAgICAgICBuXF1jW2EgLF1wW2EgPSBdcFthICxdY1thICAgICAgICBuXDpjID0hIHAgZmkgICAgblxrYWVyYiAgICAgICAgblwwID0gdHNhbCA9IG5naXMgICAgICAgIG5cMCBzaSB0bmFuaW1yZXRlZCBlaHQgOnRvdmlwIGEgdHVvaHRpdyBubXVsb2MgYSAjICAgICAgICAgICAgOmVub04gc2kgcCBmaSAgICBuXCllbm9OICwpMCA9ISBdY1tdaVthIGZpICluICxjKGVnbmFyIG5pIGkgcm9mIGkoKHR4ZW4gPSBwICAgIG5cOiluKGVnbmFyIG5pIGMgcm9mblwxID0gdHNhbG5cMSA9IG5naXNuXG5cXSluKGVnbmFyIG5pIGkgcm9mIF1uICogKTEgKyBpKDpuICogaVtzbXVuWyA9IGFuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6NCoqMDEgPiApc211bih4YW0gcm8gNCoqMDEtIDwgKXNtdW4obmltIGZpblwpIlxnbm9ydyBzaSBlemlzIGVodCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KW4gKiBuID09IClzbXVuKG5lbCBkbmEgNTIgPTwgbiA9PCAxKCB0b24gZmluXCkpXTEgKyBuICogbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IHNtdW5uXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJzcmVibXVuIGVsb2h3IGh0aXcgbm9pdGFuaW1pbGUgJ3NzaWVyYUIiOiJ0IntbOiJ0c2lsIns="},474:{x:"Arrange 1, …, n² exactly once so that the sum of every row, column and both diagonals is the same.",in:"One integer n.",out:"Print any valid square, or `NONE` if impossible. Each example shows one possible output.",lim:"1 ≤ n ≤ 100.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
if not 1 <= n <= 100:
    raise ValueError("n is out of range")
`,ck:"magic",t:[["Order 3 with all line sums equal to 15","3",`8 1 6
3 5 7
4 9 2`],["Order 4 with all line sums equal to 34","4",`16 2 3 13
5 11 10 8
9 7 6 12
4 14 15 1`],["Order 6 with all line sums equal to 111","6",`35 1 6 26 19 24
3 32 7 21 23 25
31 9 2 22 27 20
8 28 33 17 10 15
30 5 34 12 14 16
4 36 29 13 18 11`],["Only one cell and one allowed value","1","1","min"],["No order-two square meets the conditions","2","NONE"],["Order 5 with all line sums equal to 65","5",`17 24 1 8 15
23 5 7 14 16
4 6 13 20 22
10 12 19 21 3
11 18 25 2 9`],["Order 7 with all line sums equal to 175","7",`30 39 48 1 10 19 28
38 47 7 9 18 27 29
46 6 8 17 26 35 37
5 14 16 25 34 36 45
13 15 24 33 42 44 4
21 23 32 41 43 3 12
22 31 40 49 2 11 20`],["Order 8 with all line sums equal to 260","8",`64 2 3 61 60 6 7 57
9 55 54 12 13 51 50 16
17 47 46 20 21 43 42 24
40 26 27 37 36 30 31 33
32 34 35 29 28 38 39 25
41 23 22 44 45 19 18 48
49 15 14 52 53 11 10 56
8 58 59 5 4 62 63 1`],["Order 9 with all line sums equal to 369","9",`47 58 69 80 1 12 23 34 45
57 68 79 9 11 22 33 44 46
67 78 8 10 21 32 43 54 56
77 7 18 20 31 42 53 55 66
6 17 19 30 41 52 63 65 76
16 27 29 40 51 62 64 75 5
26 28 39 50 61 72 74 4 15
36 38 49 60 71 73 3 14 25
37 48 59 70 81 2 13 24 35`],["Order 10 with all line sums equal to 505","10",`92 99 1 8 15 67 74 51 58 40
98 80 7 14 16 73 55 57 64 41
4 81 88 20 22 54 56 63 70 47
85 87 19 21 3 60 62 69 71 28
86 93 25 2 9 61 68 75 52 34
17 24 76 83 90 42 49 26 33 65
23 5 82 89 91 48 30 32 39 66
79 6 13 95 97 29 31 38 45 72
10 12 94 96 78 35 37 44 46 53
11 18 100 77 84 36 43 50 27 59`],["Largest allowed value","100",null,"max"],["Spaces around the number and blank lines after it",`   3   

`,`8 1 6
3 5 7
4 9 2`,"layout"],["The same numbers, written in unusual ways","+3",`8 1 6
3 5 7
4 9 2`,"odd"],["Text where a number should be","five",0,"bad"],["Almost a number","2.0",0,"bad"],["Just below the smallest allowed value","0",0,"out"],["A negative number","-7",0,"out"],["Just above the largest allowed value","101",0,"out"],["No input at all","",0,"miss"],["A number with 31 digits","1000000000000000000000000000000",0,"over"]],big:{plain:1,i:"99"},s:"fV0iOTkiLCI5NCIsIjUyIls6InBuaSIsXTAwMSwwNSw1Mls6Im4iLDA6ImZlciIsXX1dNjYuMSw1OTMuMCw2MDEuMFs6InlwIixdNzEyOTUsNzE2NDEsNTY4M1s6InNwZXRzIiwiLnNyZWJtdW4gssJuIHNkbG9oIGVyYXVxcyBlaFQgLmVjbm8gdHNvbSB0YSBkZXZvbSBkbmEgZWNubyBkZWxsaWYgc2kgc2xsZWMgssJuIGVodCBmbyBoY2FFIjoieWh3IiwiKbLCbihPIjoiZWNhcHMiLCIpssJuKE8iOiJlbWl0Iiwiblwpd29yKih0bmlycCAgICAgICAgblw6KW4oY2lnYW0gbmkgd29yIHJvZiAgICBuXDplc2xlblxlcmF1cXMgY2lnYW0gYSB0dW9odGl3IGV6aXMgeWxubyBlaHQgIyAgICAgICAgICAgICkiXEVOT04iXCh0bmlycCAgICBuXDoyID09IG4gZmluXG5cblxhIG5ydXRlciAgICBuXF1qW11pW2EgLF1qW11oICsgaVthID0gXWpbXWggKyBpW2EgLF1qW11pW2EgICAgICAgICAgICBuXDpzbm11bG9jIG5pIGogcm9mICAgICAgICBuXCkpbiAsMSArIGsgLSBuKGVnbmFyKHRzaWwgKyApKTEgKyBrICwxKGVnbmFyKHRzaWwgPSBzbm11bG9jICAgICAgICAgICAgblx0aGdpciBlaHQgb3QgZWNhbHAgZW5vIGV2b20gLHdvciBlbGRkaW0gZWh0IG5pICMgICAgICA6MiAvLyBoID09IGkgZmkgICAgICAgIG5cKSluICwxICsgayAtIG4oZWduYXIodHNpbCArICkpayhlZ25hcih0c2lsID0gc25tdWxvYyAgICAgICAgblw6KWgoZWduYXIgbmkgaSByb2YgICAgblxoICogaCAqIDMgKyBdaltdaVtzID0gXWpbXWggKyBpW2EgICAgICAgICAgICBuXGggKiBoICogMiArIF1qW11pW3MgPSBdaCArIGpbXWlbYSAgICAgICAgICAgIG5caCAqIGggKyBdaltdaVtzID0gXWggKyBqW11oICsgaVthICAgICAgICAgICAgblxdaltdaVtzID0gXWpbXWlbYSAgICAgICAgICAgIG5cOiloKGVnbmFyIG5pIGogcm9mICAgICAgICBuXDopaChlZ25hciBuaSBpIHJvZiAgICBuXF0pbihlZ25hciBuaSBfIHJvZiBuICogXTBbWyA9IGEgICAgblwpaChlcmF1cXNfZGRvID0gcyAgICBuXDQgLy8gbiAsMiAvLyBuID0gayAsaCAgICBuXC5zZXZsYWggcmV3b2wgZG5hIHJlcHB1IGVodCBmbyBzbGxlYyBlbW9zIGVnbmFoY3hlIG5laHQgLGVkaXMgeWIgZWRpcyBzZXJhdXFzIGRkbyBydW9mIDoyICsgazQgPSBuICMgICAgblxdKW4oZWduYXIgbmkgaSByb2YgXSluKGVnbmFyIG5pIGogcm9mICAgICAgICAgICAgICAgICBuXDEgKyBqICsgbiAqIGkgZXNsZSAzID09IDQgJSBqICsgNCAlIGkgcm8gNCAlIGogPT0gNCAlIGkgZmkgKWogKyBuICogaSggLSBuICogbltbIG5ydXRlciAgICAgICAgblwua2NvbGIgNCB4IDQgeXJldmUgZm8gc2xhbm9nYWlkIGVodCBubyBud29kIHRudW9jIHR1YiAsd29yIHliIHdvciBwdSB0bnVvQyAjICAgICAgICBuXDowID09IDQgJSBuIGZpICAgIG5cKW4oZXJhdXFzX2RkbyBucnV0ZXIgICAgICAgIG5cOjEgPT0gMiAlIG4gZmkgICAgblw6KW4oY2lnYW0gZmVkblxuXG5cYSBucnV0ZXIgICAgblx0aGdpciAscHUgPSBqICxpICAgICAgICBuXGogLG4gJSApMSArIGkoID0gdGhnaXIgLHB1ICAgICAgICAgICAgblw6XXRoZ2lyW11wdVthIGZpICAgICAgICBuXG4gJSApMSArIGooICxuICUgKTEgLSBpKCA9IHRoZ2lyICxwdSAgICAgICAgblx2ID0gXWpbXWlbYSAgICAgICAgblw6KTEgKyBuICogbiAsMShlZ25hciBuaSB2IHJvZiAgICBuXDIgLy8gbiAsMCA9IGogLGkgICAgblxdKW4oZWduYXIgbmkgXyByb2YgbiAqIF0wW1sgPSBhICAgIG5cIlwiXCJcLmRhZXRzbmkgbndvZCBvZyAsbmVrYXQgc2kgbGxlYyB0YWh0IGZpIDt0aGdpciBkbmEgcHUgb2cgZG5hIHdvciBwb3QgZWh0IGZvIGVsZGRpbSBlaHQgbmkgdHJhdFMiXCJcIlwgICAgblw6KW4oZXJhdXFzX2RkbyBmZWRuXG5cblwpIlxlZ25hciBmbyB0dW8gc2kgbiJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6MDAxID08IG4gPTwgMSB0b24gZmluXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJuIGZvIGRuaWsgaGNhZSByb2YgZG9odGVtIGVuTyI6InQie1s6InRzaWwiew=="}};
