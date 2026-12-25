EX_BODY[7]={429:{x:"Read the matrix in row order.",in:"One square integer matrix A.",out:"Print the rows unchanged.",lim:"1 ≤ n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
nums = list(map(int, data[1:n * n + 1]))
a = [nums[i * n:(i + 1) * n] for i in range(n)]
`,t:[["A single cell belongs to one row and one column",`1
0`,"0"],["Several cells have identical values",`2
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
-10000`,"-10000","one"],["Everything on one line","3 2 4 -3 1 0 -5 6 2 3",`2 4 -3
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
6 2 3`,"layout"],["Text where a number should be",`3
2 4 -3
1 0 -5
6 2 two`,0,"bad"],["Almost a number",`3
2 4 -3
1 1O -5
6 2 3`,0,"bad"]],big:{tpl:`{n}
⟦i,{nn},-10000,10000,422,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTg1LjEsMjgzLjAsMTY5MC4wWzoieXAiLF02MDMwMSw2NTYyLDYwN1s6InNwZXRzIiwiLmxsYSBtZWh0IHNkbG9oIHN3b3IgZm8gdHNpbCBlaFQgLnNsbGVjILLCbiBlaHQgZm8gaGNhZSByb2YgcGV0cyBlbm8gZWthdCBnbml0bmlycCBkbmEgZ25pZGFlUiI6InlodyIsIimywm4oTyI6ImVjYXBzIiwiKbLCbihPIjoiZW1pdCIsIm5cKXdvcioodG5pcnAgICAgblw6YSBuaSB3b3Igcm9mblxuXF0pbihlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgPSBhblwpKV0xICsgbiAqIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBzbXVublwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwidHNpbCBhIG5pIHN3b3IgZWh0IGVyb3RTIjoidCJ7WzoidHNpbCJ7"},430:{x:"Read the matrix in row order.",in:"One square decimal matrix A.",out:"Print the rows unchanged.",lim:"1 ≤ n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
nums = list(map(float, data[1:n * n + 1]))
a = [nums[i * n:(i + 1) * n] for i in range(n)]
`,real:1e-6,t:[["A single cell belongs to one row and one column",`1
0`,"0"],["Symmetric",`2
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
-10000`,"-10000","one"],["Everything on one line","3 2 4 -3 1 0 -5 6 2 3",`2 4 -3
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
6 2 3`,"layout"],["Text where a number should be",`3
2 4 -3
1 0 -5
6 2 hello`,0,"bad"],["Almost a number",`3
2 4 -3
1 --1.5 -5
6 2 3`,0,"bad"]],big:{tpl:`{n}
⟦d,{nn},-10000,10000,423,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTYyLjQsMjguMCw2MDIuMFs6InlwIixdNjAzMDEsNjU2Miw2MDdbOiJzcGV0cyIsIi5sbGEgbWVodCBzZGxvaCBzd29yIGZvIHRzaWwgZWhUIC5zbGxlYyCywm4gZWh0IGZvIGhjYWUgcm9mIHBldHMgZW5vIGVrYXQgZ25pdG5pcnAgZG5hIGduaWRhZVIiOiJ5aHciLCIpssJuKE8iOiJlY2FwcyIsIimywm4oTyI6ImVtaXQiLCJuXCl3b3IqKHRuaXJwICAgIG5cOmEgbmkgd29yIHJvZm5cblxdKW4oZWduYXIgbmkgaSByb2YgXW4gKiApMSArIGkoOm4gKiBpW3NtdW5bID0gYW5cKSldMSArIG4gKiBuOjFbYXRhZCAsdGFvbGYocGFtKHRzaWwgPSBzbXVublwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwidHNpbCBhIG5pIHN3b3IgZWh0IGVyb3RTIjoidCJ7WzoidHNpbCJ7"},431:{x:"Print the chosen region in row-major order. M is the main diagonal and A the other diagonal. U and L select cells strictly above or below the named diagonal.",in:"One square integer matrix A. Next line gives one region code.",out:"For `ALL` print the matrix. Otherwise print one list, or `EMPTY`.",lim:"1 ≤ n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴. Allowed codes are `ALL`, M, MU, ML, A, AU, AL.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
nums = list(map(int, data[1:n * n + 1]))
a = [nums[i * n:(i + 1) * n] for i in range(n)]
code = data[n * n + 1]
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
ML`,"-4 -7 8","neg"],["Everything on one line","3 2 4 -3 1 0 -5 6 2 3 AL","-5 2 3","layout"],["One value on each line",`3
2
4
-3
1
0
-5
6
2
3
AL`,"-5 2 3","layout"],["Text where a number should be",`3
2 4 -3
1 0 -5
6 2 ?
AL`,0,"bad"],["Almost a number",`3
2 4 -3
1 5a -5
6 2 3
AL`,0,"bad"]],big:{tpl:`{n}
⟦i,{nn},-10000,10000,424,{n}⟧
AU`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTMzLjMsOTY3LjAsMjkxLjBbOiJ5cCIsXTE2MjU1LDY4ODMxLDExNTNbOiJzcGV0cyIsIi5zZWlydG5lIDIvKTEgkojiIG4obiB0c29tIHRhIHNkbG9oIHRzaWwgZWhUIC5oY2FlIHJvZiBzbm9pdGFyZXBvIGZvIHJlYm11biBkZXhpZiBhIGh0aXcgLGVjbm8gc2xsZWMgssJuIGVodCBmbyBoY2FlIHN0aXNpdiB0SSI6InlodyIsIimywm4oTyI6ImVjYXBzIiwiKbLCbihPIjoiZW1pdCIsIm5cKSldIlxZVFBNRSJcWyBybyBkbnVvZigqKHRuaXJwICAgIG5cKV1qW11pW2EoZG5lcHBhLmRudW9mICAgICAgICAgICAgICAgIG5cOiJcTCJcID09IF06MVtlZG9jIGRuYSAwID4gcyBybyAiXFUiXCA9PSBdOjFbZWRvYyBkbmEgMCA8IHMgcm8gMSA9PSApZWRvYyhuZWwgZG5hIDAgPT0gcyBmaSAgICAgICAgICAgIG5cKWogLGkoZWRpcyA9IHMgICAgICAgICAgICBuXDopbihlZ25hciBuaSBqIHJvZiAgICAgICAgblw6KW4oZWduYXIgbmkgaSByb2YgICAgblxdWyA9IGRudW9mICAgIG5cOmVzbGVuXCl3b3IqKHRuaXJwICAgICAgICBuXDphIG5pIHdvciByb2YgICAgblw6IlxMTEEiXCA9PSBlZG9jIGZpblxuXG5cKTEgLSBuKCAtIGogKyBpIGVzbGUgIlxNIlwgPT0gXTBbZWRvYyBmaSBqIC0gaSBucnV0ZXIgICAgblw6KWogLGkoZWRpcyBmZWRuXC50aSB3b2xlYiBldml0aXNvcCAsdGkgZXZvYmEgZXZpdGFnZW4gLHRpIG5vIDAgOmxhbm9nYWlkIGEgbW9yZiBzaSBsbGVjIGEgcmFmIHdvSCAjblxuXF0xICsgbiAqIG5bYXRhZCA9IGVkb2NuXF0pbihlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgPSBhblwpKV0xICsgbiAqIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBzbXVublwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwibGFub2dhaWQgZWh0IG1vcmYgc2kgbGxlYyBoY2FlIHJhZiB3b2ggZXJ1c2FlTSI6InQie1s6InRzaWwiew=="},432:{x:"Print the chosen region in row-major order. M is the main diagonal and A the other diagonal. U and L select cells strictly above or below the named diagonal.",in:"One square decimal matrix A. Next line gives one region code.",out:"For `ALL` print the matrix. Otherwise print one list, or `EMPTY`.",lim:"1 ≤ n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴. Allowed codes are `ALL`, M, MU, ML, A, AU, AL.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
nums = list(map(float, data[1:n * n + 1]))
a = [nums[i * n:(i + 1) * n] for i in range(n)]
code = data[n * n + 1]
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
ML`,"-4 -7 8","neg"],["Everything on one line","3 2 4 -3 1 0 -5 6 2 3 ML","1 6 2","layout"],["One value on each line",`3
2
4
-3
1
0
-5
6
2
3
ML`,"1 6 2","layout"],["Text where a number should be",`3
2 4 -3
1 0 -5
6 2 ten
ML`,0,"bad"],["Almost a number",`3
2 4 -3
1 0.5. -5
6 2 3
ML`,0,"bad"]],big:{tpl:`{n}
⟦d,{nn},-10000,10000,425,{n}⟧
AU`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTY3LjQsNDAuMSwxNjIuMFs6InlwIixdMTYyNTUsNjg4MzEsMTE1M1s6InNwZXRzIiwiLnNlaXJ0bmUgMi8pMSCSiOIgbihuIHRzb20gdGEgc2Rsb2ggdHNpbCBlaFQgLmhjYWUgcm9mIHNub2l0YXJlcG8gZm8gcmVibXVuIGRleGlmIGEgaHRpdyAsZWNubyBzbGxlYyCywm4gZWh0IGZvIGhjYWUgc3Rpc2l2IHRJIjoieWh3IiwiKbLCbihPIjoiZWNhcHMiLCIpssJuKE8iOiJlbWl0IiwiblwpKV0iXFlUUE1FIlxbIHJvIGRudW9mKCoodG5pcnAgICAgblwpXWpbXWlbYShkbmVwcGEuZG51b2YgICAgICAgICAgICAgICAgblw6IlxMIlwgPT0gXToxW2Vkb2MgZG5hIDAgPiBzIHJvICJcVSJcID09IF06MVtlZG9jIGRuYSAwIDwgcyBybyAxID09ICllZG9jKG5lbCBkbmEgMCA9PSBzIGZpICAgICAgICAgICAgblwpaiAsaShlZGlzID0gcyAgICAgICAgICAgIG5cOiluKGVnbmFyIG5pIGogcm9mICAgICAgICBuXDopbihlZ25hciBuaSBpIHJvZiAgICBuXF1bID0gZG51b2YgICAgblw6ZXNsZW5cKXdvcioodG5pcnAgICAgICAgIG5cOmEgbmkgd29yIHJvZiAgICBuXDoiXExMQSJcID09IGVkb2MgZmluXG5cblwpMSAtIG4oIC0gaiArIGkgZXNsZSAiXE0iXCA9PSBdMFtlZG9jIGZpIGogLSBpIG5ydXRlciAgICBuXDopaiAsaShlZGlzIGZlZG5cLnRpIHdvbGViIGV2aXRpc29wICx0aSBldm9iYSBldml0YWdlbiAsdGkgbm8gMCA6bGFub2dhaWQgYSBtb3JmIHNpIGxsZWMgYSByYWYgd29IICNuXG5cXTEgKyBuICogblthdGFkID0gZWRvY25cXSluKGVnbmFyIG5pIGkgcm9mIF1uICogKTEgKyBpKDpuICogaVtzbXVuWyA9IGFuXCkpXTEgKyBuICogbjoxW2F0YWQgLHRhb2xmKHBhbSh0c2lsID0gc211bm5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsImxhbm9nYWlkIGVodCBtb3JmIHNpIGxsZWMgaGNhZSByYWYgd29oIGVydXNhZU0iOiJ0IntbOiJ0c2lsIns="},433:{x:"Find the largest entry.",in:"One square decimal matrix A.",out:"Print the value.",lim:"1 ≤ n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
nums = list(map(float, data[1:n * n + 1]))
a = [nums[i * n:(i + 1) * n] for i in range(n)]
`,real:1e-6,t:[["A single cell belongs to one row and one column",`1
0`,"0"],["Symmetric",`2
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
-10000`,"-10000","one"],["Everything on one line","3 2 4 -3 1 0 -5 6 2 3","6","layout"],["One value on each line",`3
2
4
-3
1
0
-5
6
2
3`,"6","layout"],["Text where a number should be",`3
2 4 -3
1 0 -5
6 2 abc`,0,"bad"],["Almost a number",`3
2 4 -3
1 1.2.3 -5
6 2 3`,0,"bad"]],big:{tpl:`{n}
⟦d,{nn},-10000,10000,426,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTIyLjEsMjAzLjAsNjU3MC4wWzoieXAiLF0zMjMwMywwNzY3LDg2OTFbOiJzcGV0cyIsIi5zcmVibXVuIHdlZiBhIHlsbm8gc3BlZWsgdGkgLHhpcnRhbSBlaHQgc2VkaXNlQiAuaGNhZSByb2Ygc25vaXRhcmVwbyBmbyByZWJtdW4gZGV4aWYgYSBodGl3ICxlY25vIHNsbGVjILLCbiBlaHQgZm8gaGNhZSBzdGlzaXYgdEkiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpssJuKE8iOiJlbWl0IiwiblwpdHNlYih0bmlycG5cdiA9IHRzZWIgICAgICAgICAgICBuXDp0c2ViID4gdiBmaSAgICAgICAgblw6d29yIG5pIHYgcm9mICAgIG5cOmEgbmkgd29yIHJvZm5cXTBbXTBbYSA9IHRzZWJuXG5cXSluKGVnbmFyIG5pIGkgcm9mIF1uICogKTEgKyBpKDpuICogaVtzbXVuWyA9IGFuXCkpXTEgKyBuICogbjoxW2F0YWQgLHRhb2xmKHBhbSh0c2lsID0gc211bm5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInJhZiBvcyB0c2VncmFsIGVodCBwZWVLIjoidCJ7WzoidHNpbCJ7"},434:{x:"Does any even entry fall strictly below 2015?",in:"One square integer matrix A.",out:"Print 1 for yes and 0 for no.",lim:"1 ≤ n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
nums = list(map(int, data[1:n * n + 1]))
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
-10000`,"1","one"],["Everything on one line","2 0 -1 -2 9","1","layout"],["One value on each line",`2
0
-1
-2
9`,"1","layout"],["Text where a number should be",`2
0 -1
-2 x`,0,"bad"],["Almost a number",`2
0 3.5
-2 9`,0,"bad"]],big:{tpl:`{n}
⟦i,{nn},-10000,10000,427,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTcxNi4wLDQ0MS4wLDU2MzAuMFs6InlwIixdMzIxMDEsMzc1MiwzNzZbOiJzcGV0cyIsIi5zcmVibXVuIHdlZiBhIHlsbm8gc3BlZWsgdGkgLHhpcnRhbSBlaHQgc2VkaXNlQiAuaGN0YW0gdHNyaWYgZWh0IHRhIHNwb3RzIGRuYSBlY25vIHRzb20gdGEgc2xsZWMgssJuIGVodCBmbyBoY2FlIHN0aXNpdiB0SSI6InlodyIsIikxKE8iOiJlY2FwcyIsIimywm4oTyI6ImVtaXQiLCJuXCkpKGhjcmFlcyh0bmlycG5cblxuXDAgbnJ1dGVyICAgIG5cZWNubyB0YSBwb3RzICMgICAgIDEgbnJ1dGVyICAgICAgICAgICAgICAgIG5cOjUxMDIgPCB2IGRuYSAwID09IDIgJSB2IGZpICAgICAgICAgICAgblw6d29yIG5pIHYgcm9mICAgICAgICBuXDphIG5pIHdvciByb2YgICAgblw6KShoY3JhZXMgZmVkblxuXG5cXSluKGVnbmFyIG5pIGkgcm9mIF1uICogKTEgKyBpKDpuICogaVtzbXVuWyA9IGFuXCkpXTEgKyBuICogbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IHNtdW5uXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJoY3RhbSB0c3JpZiBlaHQgdGEgcG90UyI6InQie1s6InRzaWwiew=="},435:{x:"Count all prime entries.",in:"One square integer matrix A.",out:"Print the count.",lim:"1 ≤ n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
nums = list(map(int, data[1:n * n + 1]))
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
-10000`,"0","one"],["Everything on one line","3 2 4 -3 1 0 -5 6 2 3","3","layout"],["One value on each line",`3
2
4
-3
1
0
-5
6
2
3`,"3","layout"],["Text where a number should be",`3
2 4 -3
1 0 -5
6 2 two`,0,"bad"],["Almost a number",`3
2 4 -3
1 1O -5
6 2 3`,0,"bad"]],big:{tpl:`{n}
⟦i,{nn},-10000,10000,428,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwxOiJmZXIiLF19XTkwLjIsOTkzLjAsNTUxLjBbOiJ5cCIsXTYyMjE0LDg5NTAxLDI4ODJbOiJzcGV0cyIsIi5zZXVsYXYgMSArIFYgc2Rsb2ggZXZlaXMgZWhUIC5wdS1rb29sIGVubyBzZWthdCB5cnRuZSBuYSBnbml0c2V0ICx0YWh0IHJldGZBIC60geIwMSA9IFYgcm9mIDAwMCw3MSA6ZWNubyBzcmVibXVuIFYgZ29sIGdvbCBWIHR1b2JhIHR1byBzZXNzb3JjIGV2ZWlzIGVoVCAueXJ0bmUgdHNlZ3JhbCBlaHQgc2kgViI6InlodyIsIilWKE8iOiJlY2FwcyIsIimywm4gKyBWIGdvbCBnb2wgVihPIjoiZW1pdCIsIm5cKXRudW9jKHRuaXJwblwxID0rIHRudW9jICAgICAgICAgICAgblw6KXYoZW1pcnBfc2kgZmkgICAgICAgIG5cOndvciBuaSB2IHJvZiAgICBuXDphIG5pIHdvciByb2ZuXDAgPSB0bnVvY25cblxuXF12W2V2ZWlzIGRuYSAxID4gdiBucnV0ZXIgICAgblw6KXYoZW1pcnBfc2kgZmVkblxuXG5cKSlkICwxICsgcG90ICxkICogZChlZ25hcihuZWwgKiBdZXNsYUZbID0gXWQ6OmQgKiBkW2V2ZWlzICAgICAgICBuXDpdZFtldmVpcyBmaSAgICBuXDopMSArICk1LjAgKiogcG90KHRuaSAsMihlZ25hciBuaSBkIHJvZm5cKTEgLSBwb3QoICogXWV1clRbICsgXWVzbGFGICxlc2xhRlsgPSBldmVpc25cKTEgLCkpYSAseGFtKHBhbSh4YW0oeGFtID0gcG90blwueXJ0bmUgdHNlZ3JhbCBlaHQgb3QgcHUgLGVtaXJwIGhjYWUgZm8gc2VscGl0bHVtIGVodCB0dW8gc3NvcmMgOnNlbmVodHNvdGFyRSBmbyBldmVpUyAjblxuXF0pbihlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgPSBhblwpKV0xICsgbiAqIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBzbXVublwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwiZXZlaXMgYSBodGl3IHRzcmlmIHNlbWlycCBsbGEgZG5pRiI6InQieyx9XTcyLjQsMjg4LjAsMTA0LjBbOiJ5cCIsXTU1NzI3MSwwMjI1NCwwNzEyMVs6InNwZXRzIiwiLrSB4jAxID0gViByb2YgMDAxIG90IHB1IDpzbm9pc2l2aWQgVpqI4iB0c29tIHRhIHNla2F0IHlydG5lIGVubyBnbml0c2VUIC55cnRuZSB0c2VncmFsIGVodCBzaSBWIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKVaaiOIgt8IgssJuKE8iOiJlbWl0IiwiblwpdG51b2ModG5pcnBuXDEgPSsgdG51b2MgICAgICAgICAgICBuXDopdihlbWlycF9zaSBmaSAgICAgICAgblw6d29yIG5pIHYgcm9mICAgIG5cOmEgbmkgd29yIHJvZm5cMCA9IHRudW9jblxuXG5cZXVyVCBucnV0ZXIgICAgblwxID0rIGQgICAgICAgIG5cZXNsYUYgbnJ1dGVyICAgICAgICAgICAgblw6MCA9PSBkICUgdiBmaSAgICAgICAgblx0aSB3b2xlYiByZW50cmFwIGEgc2FoIHRvb3IgZWh0IGV2b2JhIHJvc2l2aWQgYSAjICAgICAgICA6diA9PCBkICogZCBlbGlodyAgICBuXDIgPSBkICAgIG5cZXNsYUYgbnJ1dGVyICAgICAgICBuXDoyIDwgdiBmaSAgICBuXDopdihlbWlycF9zaSBmZWRuXG5cblxdKW4oZWduYXIgbmkgaSByb2YgXW4gKiApMSArIGkoOm4gKiBpW3NtdW5bID0gYW5cKSldMSArIG4gKiBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gc211bm5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsIm5vaXNpdmlkIGxhaXJ0IHliIHlydG5lIGhjYWUgdHNlVCI6InQie1s6InRzaWwiew=="},436:{x:"Add all negative entries.",in:"One square decimal matrix A.",out:"Print the value.",lim:"1 ≤ n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
nums = list(map(float, data[1:n * n + 1]))
a = [nums[i * n:(i + 1) * n] for i in range(n)]
`,real:1e-6,t:[["A single cell belongs to one row and one column",`1
0`,"0"],["Symmetric",`2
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
-10000`,"-10000","one"],["Everything on one line","3 2 4 -3 1 0 -5 6 2 3","-8","layout"],["One value on each line",`3
2
4
-3
1
0
-5
6
2
3`,"-8","layout"],["Text where a number should be",`3
2 4 -3
1 0 -5
6 2 hello`,0,"bad"],["Almost a number",`3
2 4 -3
1 --1.5 -5
6 2 3`,0,"bad"]],big:{tpl:`{n}
⟦d,{nn},-10000,10000,429,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTQ2LjEsMzUzLjAsMzk4MC4wWzoieXAiLF02NTM1Myw0Mjk4LDQ1MjJbOiJzcGV0cyIsIi5zcmVibXVuIHdlZiBhIHlsbm8gc3BlZWsgdGkgLHhpcnRhbSBlaHQgc2VkaXNlQiAuaGNhZSByb2Ygc25vaXRhcmVwbyBmbyByZWJtdW4gZGV4aWYgYSBodGl3ICxlY25vIHNsbGVjILLCbiBlaHQgZm8gaGNhZSBzdGlzaXYgdEkiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpssJuKE8iOiJlbWl0IiwiblwpbGF0b3QodG5pcnBuXHYgPSsgbGF0b3QgICAgICAgICAgICBuXDowIDwgdiBmaSAgICAgICAgblw6d29yIG5pIHYgcm9mICAgIG5cOmEgbmkgd29yIHJvZm5cMCA9IGxhdG90blxuXF0pbihlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgPSBhblwpKV0xICsgbiAqIG46MVthdGFkICx0YW9sZihwYW0odHNpbCA9IHNtdW5uXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJ3b3IgeWIgd29yIHNsbGVjIGVodCBoZ3Vvcmh0IG9HIjoidCJ7WzoidHNpbCJ7"},437:{x:"Sort all entries in ascending row-major order.",in:"One square decimal matrix A.",out:"Print the resulting matrix.",lim:"1 ≤ n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
nums = list(map(float, data[1:n * n + 1]))
a = [nums[i * n:(i + 1) * n] for i in range(n)]
`,real:1e-6,t:[["A single cell belongs to one row and one column",`1
0`,"0"],["Symmetric",`2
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
-10000`,"-10000","one"],["Everything on one line","3 2 4 -3 1 0 -5 6 2 3",`-5 -3 0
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
3 4 6`,"layout"],["Text where a number should be",`3
2 4 -3
1 0 -5
6 2 ?`,0,"bad"],["Almost a number",`3
2 4 -3
1 3.5a -5
6 2 3`,0,"bad"]],big:{tpl:`{n}
⟦d,{nn},-10000,10000,430,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTc2LjUsMzEuMSw4NDIuMFs6InlwIixdNzA0MDMsNzA3NywyODkxWzoic3BldHMiLCIuc3JlYm11biBOIHNkbG9oIHRzaWwgZWhUIC4wMDAsMDEgPSBOIHJvZiAwMDAsMDMxICxzbm9zaXJhcG1vYyBOIIKC4mdvbCBOIHR1b2JhIHNla2F0IG1laHQgZ25pdHJvUyAuc2xsZWMgZm8gcmVibXVuIGVodCBzaSCywm4gPSBOIjoieWh3IiwiKU4oTyI6ImVjYXBzIiwiKU4gZ29sIE4oTyI6ImVtaXQiLCJuXCldbiAqICkxICsgaSg6biAqIGlbc2xsZWMqKHRuaXJwICAgIG5cOiluKGVnbmFyIG5pIGkgcm9mblwpd29yIG5pIHYgcm9mIGEgbmkgd29yIHJvZiB2KGRldHJvcyA9IHNsbGVjblxuXF0pbihlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgPSBhblwpKV0xICsgbiAqIG46MVthdGFkICx0YW9sZihwYW0odHNpbCA9IHNtdW5uXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJzd29yIG90bmkgdGkgdHVjIG5laHQgLHRzaWwgZ25vbCBlbm8gdHJvUyI6InQie1s6InRzaWwiew=="},438:{x:"Sum the entries strictly above the main diagonal.",in:"One square integer matrix A.",out:"Print the value.",lim:"1 ≤ n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
nums = list(map(int, data[1:n * n + 1]))
a = [nums[i * n:(i + 1) * n] for i in range(n)]
`,t:[["There are no off-diagonal positions",`1
0`,"0"],["Several cells have identical values",`2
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
-10000`,"0","one"],["Everything on one line","3 2 4 -3 1 0 -5 6 2 3","-4","layout"],["One value on each line",`3
2
4
-3
1
0
-5
6
2
3`,"-4","layout"],["Text where a number should be",`3
2 4 -3
1 0 -5
6 2 five`,0,"bad"],["Almost a number",`3
2 4 -3
1 2.0 -5
6 2 3`,0,"bad"]],big:{tpl:`{n}
⟦i,{nn},-10000,10000,431,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTk5OC4wLDEyLjAsNDQ1MC4wWzoieXAiLF04MDIwMiw4MDE1LDgwMzFbOiJzcGV0cyIsIi5zcmVibXVuIHdlZiBhIHlsbm8gc3BlZWsgdGkgLHhpcnRhbSBlaHQgc2VkaXNlQiAuMDAxID0gbiByb2YgMDU5LDQgLGxhbm9nYWlkIGVodCBmbyBlZGlzIHRhaHQgbm8gc2xsZWMgMi8pMSCSiOIgbihuIGVodCB5bG5vIHN0aXNpdiB0SSI6InlodyIsIikxKE8iOiJlY2FwcyIsIimywm4oTyI6ImVtaXQiLCJuXClsYXRvdCh0bmlycG5cXWpbXWlbYSA9KyBsYXRvdCAgICAgICAgblw6KW4gLDEgKyBpKGVnbmFyIG5pIGogcm9mICAgIG5cOiluKGVnbmFyIG5pIGkgcm9mblwwID0gbGF0b3RuXG5cXSluKGVnbmFyIG5pIGkgcm9mIF1uICogKTEgKyBpKDpuICogaVtzbXVuWyA9IGFuXCkpXTEgKyBuICogbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IHNtdW5uXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJsYW5vZ2FpZCBlaHQgcmV0ZmEgd29yIGhjYWUgdHJhdFMiOiJ0IntbOiJ0c2lsIns="},439:{x:"Sum the entries strictly below the main diagonal.",in:"One square integer matrix A.",out:"Print the value.",lim:"1 ≤ n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
nums = list(map(int, data[1:n * n + 1]))
a = [nums[i * n:(i + 1) * n] for i in range(n)]
`,t:[["There are no off-diagonal positions",`1
0`,"0"],["Several cells have identical values",`2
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
-10000`,"0","one"],["Everything on one line","3 2 4 -3 1 0 -5 6 2 3","9","layout"],["One value on each line",`3
2
4
-3
1
0
-5
6
2
3`,"9","layout"],["Text where a number should be",`3
2 4 -3
1 0 -5
6 2 abc`,0,"bad"],["Almost a number",`3
2 4 -3
1 12x -5
6 2 3`,0,"bad"]],big:{tpl:`{n}
⟦i,{nn},-10000,10000,432,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTM2OC4wLDExMi4wLDE1NTAuMFs6InlwIixdODAyMDIsODAxNSw4MDMxWzoic3BldHMiLCIuc3JlYm11biB3ZWYgYSB5bG5vIHNwZWVrIHRpICx4aXJ0YW0gZWh0IHNlZGlzZUIgLjAwMSA9IG4gcm9mIDA1OSw0ICxsYW5vZ2FpZCBlaHQgZm8gZWRpcyB0YWh0IG5vIHNsbGVjIDIvKTEgkojiIG4obiBlaHQgeWxubyBzdGlzaXYgdEkiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpssJuKE8iOiJlbWl0IiwiblwpbGF0b3QodG5pcnBuXF1qW11pW2EgPSsgbGF0b3QgICAgICAgIG5cOilpKGVnbmFyIG5pIGogcm9mICAgIG5cOiluKGVnbmFyIG5pIGkgcm9mblwwID0gbGF0b3RuXG5cXSluKGVnbmFyIG5pIGkgcm9mIF1uICogKTEgKyBpKDpuICogaVtzbXVuWyA9IGFuXCkpXTEgKyBuICogbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IHNtdW5uXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJsYW5vZ2FpZCBlaHQgZXJvZmViIHdvciBoY2FlIHBvdFMiOiJ0IntbOiJ0c2lsIns="},440:{x:"Sum the entries on the main diagonal.",in:"One square integer matrix A.",out:"Print the value.",lim:"1 ≤ n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
nums = list(map(int, data[1:n * n + 1]))
a = [nums[i * n:(i + 1) * n] for i in range(n)]
`,t:[["A single cell belongs to one row and one column",`1
0`,"0"],["Several cells have identical values",`2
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
-10000`,"-10000","one"],["Everything on one line","3 2 4 -3 1 0 -5 6 2 3","5","layout"],["One value on each line",`3
2
4
-3
1
0
-5
6
2
3`,"5","layout"],["Text where a number should be",`3
2 4 -3
1 0 -5
6 2 x`,0,"bad"],["Almost a number",`3
2 4 -3
1 3.5 -5
6 2 3`,0,"bad"]],big:{tpl:`{n}
⟦i,{nn},-10000,10000,433,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTQ3Ni4wLDMzMS4wLDQ0MzAuMFs6InlwIixdNjAzMDEsNjU2Miw2MDdbOiJzcGV0cyIsIi5zcmVibXVuIHdlZiBhIHlsbm8gc3BlZWsgdGkgLHhpcnRhbSBlaHQgc2VkaXNlQiAubGFub2dhaWQgZWh0IGZvIHNsbGVjIG4gZWh0IHlsbm8gc3Rpc2l2IHRpICx0YWh0IHJldGZhIDtzcGV0cyCywm4gc2VrYXQgeGlydGFtIGVodCBnbmlkYWVSIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKbLCbihPIjoiZW1pdCIsIm5cKSkpbihlZ25hciBuaSBpIHJvZiBdaVtdaVthKG11cyh0bmlycG5cblxdKW4oZWduYXIgbmkgaSByb2YgXW4gKiApMSArIGkoOm4gKiBpW3NtdW5bID0gYW5cKSldMSArIG4gKiBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gc211bm5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInhlZG5pIGVubyBlc1UiOiJ0IntbOiJ0c2lsIns="},441:{x:"Sum the entries on the secondary diagonal.",in:"One square integer matrix A.",out:"Print the value.",lim:"1 ≤ n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
nums = list(map(int, data[1:n * n + 1]))
a = [nums[i * n:(i + 1) * n] for i in range(n)]
`,t:[["A single cell belongs to one row and one column",`1
0`,"0"],["Several cells have identical values",`2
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
-10000`,"-10000","one"],["Everything on one line","3 2 4 -3 1 0 -5 6 2 3","3","layout"],["One value on each line",`3
2
4
-3
1
0
-5
6
2
3`,"3","layout"],["Text where a number should be",`3
2 4 -3
1 0 -5
6 2 two`,0,"bad"],["Almost a number",`3
2 4 -3
1 1O -5
6 2 3`,0,"bad"]],big:{tpl:`{n}
⟦i,{nn},-10000,10000,434,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTE1NS4wLDQzMS4wLDg0MzAuMFs6InlwIixdNjAzMDEsNjU2Miw2MDdbOiJzcGV0cyIsIi5zcmVibXVuIHdlZiBhIHlsbm8gc3BlZWsgdGkgLHhpcnRhbSBlaHQgc2VkaXNlQiAubGFub2dhaWQgZWh0IGZvIHNsbGVjIG4gZWh0IHlsbm8gc3Rpc2l2IHRpICx0YWh0IHJldGZhIDtzcGV0cyCywm4gc2VrYXQgeGlydGFtIGVodCBnbmlkYWVSIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKbLCbihPIjoiZW1pdCIsIm5cMCBvdCBud29kIDEgLSBuIG1vcmYgc2VvZyBubXVsb2MgZWh0ICMgICApKSluKGVnbmFyIG5pIGkgcm9mIF1pIC0gMSAtIG5bXWlbYShtdXModG5pcnBuXG5cXSluKGVnbmFyIG5pIGkgcm9mIF1uICogKTEgKyBpKDpuICogaVtzbXVuWyA9IGFuXCkpXTEgKyBuICogbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IHNtdW5uXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJ4ZWRuaSBlbm8gZXNVIjoidCJ7WzoidHNpbCJ7"},442:{x:"Sum the even entries on the border.",in:"One square integer matrix A.",out:"Print the value.",lim:"1 ≤ n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
nums = list(map(int, data[1:n * n + 1]))
a = [nums[i * n:(i + 1) * n] for i in range(n)]
`,t:[["A single cell belongs to one row and one column",`1
0`,"0"],["Several cells have identical values",`2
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
-10000`,"-10000","one"],["Everything on one line","3 2 4 -3 1 0 -5 6 2 3","14","layout"],["One value on each line",`3
2
4
-3
1
0
-5
6
2
3`,"14","layout"],["Text where a number should be",`3
2 4 -3
1 0 -5
6 2 hello`,0,"bad"],["Almost a number",`3
2 4 -3
1 --4 -5
6 2 3`,0,"bad"]],big:{tpl:`{n}
⟦i,{nn},-10000,10000,435,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTI5LjEsNTY0LjAsNzExLjBbOiJ5cCIsXTcwNTA0LDY1MjAxLDkyNjJbOiJzcGV0cyIsIi5zcmVibXVuIHdlZiBhIHlsbm8gc3BlZWsgdGkgLHhpcnRhbSBlaHQgc2VkaXNlQiAuaGNhZSByb2Ygc25vaXRhcmVwbyBmbyByZWJtdW4gZGV4aWYgYSBodGl3ICxlY25vIHNsbGVjILLCbiBlaHQgZm8gaGNhZSBzdGlzaXYgdEkiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpssJuKE8iOiJlbWl0IiwiblwpbGF0b3QodG5pcnBuXF1qW11pW2EgPSsgbGF0b3QgICAgICAgICAgICBuXDowID09IDIgJSBdaltdaVthIGRuYSByZWRyb2IgZmkgICAgICAgIG5cZWNubyBzdG51b2MgbGxpdHMgcmVucm9jIGEgIyAgICkxIC0gbiAsMCggbmkgaiBybyApMSAtIG4gLDAoIG5pIGkgPSByZWRyb2IgICAgICAgIG5cOiluKGVnbmFyIG5pIGogcm9mICAgIG5cOiluKGVnbmFyIG5pIGkgcm9mblwwID0gbGF0b3RuXG5cXSluKGVnbmFyIG5pIGkgcm9mIF1uICogKTEgKyBpKDpuICogaVtzbXVuWyA9IGFuXCkpXTEgKyBuICogbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IHNtdW5uXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJyZWRyb2IgZWh0IHJvZiBsbGVjIGhjYWUgdHNlVCI6InQie1s6InRzaWwiew=="},443:{x:"Find the largest of the entries strictly above the main diagonal.",in:"One square integer matrix A.",out:"Print the value, or `NONE`.",lim:"1 ≤ n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
nums = list(map(int, data[1:n * n + 1]))
a = [nums[i * n:(i + 1) * n] for i in range(n)]
`,t:[["There are no off-diagonal positions",`1
0`,"NONE"],["Several cells have identical values",`2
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
-10000`,"NONE","one"],["Everything on one line","3 2 4 -3 1 0 -5 6 2 3","4","layout"],["One value on each line",`3
2
4
-3
1
0
-5
6
2
3`,"4","layout"],["Text where a number should be",`3
2 4 -3
1 0 -5
6 2 ?`,0,"bad"],["Almost a number",`3
2 4 -3
1 5a -5
6 2 3`,0,"bad"]],big:{tpl:`{n}
⟦i,{nn},-10000,10000,436,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTQ4Ny4wLDc3MS4wLDM2NDAuMFs6InlwIixdNjAxMDIsNjUwNSwxODIxWzoic3BldHMiLCIuc3JlYm11biB3ZWYgYSB5bG5vIHNwZWVrIHRpICx4aXJ0YW0gZWh0IHNlZGlzZUIgLjAwMSA9IG4gcm9mIDA1OSw0ICxsYW5vZ2FpZCBlaHQgZm8gZWRpcyB0YWh0IG5vIHNsbGVjIDIvKTEgkojiIG4obiBlaHQgeWxubyBzdGlzaXYgdEkiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpssJuKE8iOiJlbWl0IiwiblwpKSJcRU5PTiJcPXRsdWFmZWQgLCkpbiAsMSArIGkoZWduYXIgbmkgaiByb2YgKW4oZWduYXIgbmkgaSByb2YgXWpbXWlbYSgoeGFtKHRuaXJwblxuXF0pbihlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgPSBhblwpKV0xICsgbiAqIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBzbXVublwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwibGFub2dhaWQgZWh0IGZvIGVkaXMgZW5vIGhjcmFlUyI6InQie1s6InRzaWwiew=="},444:{x:"Find the smallest of the entries strictly below the main diagonal.",in:"One square integer matrix A.",out:"Print the value, or `NONE`.",lim:"1 ≤ n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
nums = list(map(int, data[1:n * n + 1]))
a = [nums[i * n:(i + 1) * n] for i in range(n)]
`,t:[["There are no off-diagonal positions",`1
0`,"NONE"],["Several cells have identical values",`2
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
-10000`,"NONE","one"],["Everything on one line","3 2 4 -3 1 0 -5 6 2 3","1","layout"],["One value on each line",`3
2
4
-3
1
0
-5
6
2
3`,"1","layout"],["Text where a number should be",`3
2 4 -3
1 0 -5
6 2 five`,0,"bad"],["Almost a number",`3
2 4 -3
1 2.0 -5
6 2 3`,0,"bad"]],big:{tpl:`{n}
⟦i,{nn},-10000,10000,437,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTYyNy4wLDgxLjAsODU0MC4wWzoieXAiLF02MDEwMiw2NTA1LDE4MjFbOiJzcGV0cyIsIi5zcmVibXVuIHdlZiBhIHlsbm8gc3BlZWsgdGkgLHhpcnRhbSBlaHQgc2VkaXNlQiAuMDAxID0gbiByb2YgMDU5LDQgLGxhbm9nYWlkIGVodCBmbyBlZGlzIHRhaHQgbm8gc2xsZWMgMi8pMSCSiOIgbihuIGVodCB5bG5vIHN0aXNpdiB0SSI6InlodyIsIikxKE8iOiJlY2FwcyIsIimywm4oTyI6ImVtaXQiLCJuXCkpIlxFTk9OIlw9dGx1YWZlZCAsKSlpKGVnbmFyIG5pIGogcm9mICluKGVnbmFyIG5pIGkgcm9mIF1qW11pW2EoKG5pbSh0bmlycG5cblxdKW4oZWduYXIgbmkgaSByb2YgXW4gKiApMSArIGkoOm4gKiBpW3NtdW5bID0gYW5cKSldMSArIG4gKiBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gc211bm5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsImxhbm9nYWlkIGVodCBmbyBlZGlzIGVubyBoY3JhZVMiOiJ0IntbOiJ0c2lsIns="},445:{x:"Find the largest of the entries on the main diagonal.",in:"One square integer matrix A.",out:"Print the value.",lim:"1 ≤ n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
nums = list(map(int, data[1:n * n + 1]))
a = [nums[i * n:(i + 1) * n] for i in range(n)]
`,t:[["A single cell belongs to one row and one column",`1
0`,"0"],["Several cells have identical values",`2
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
-10000`,"-10000","one"],["Everything on one line","3 2 4 -3 1 0 -5 6 2 3","3","layout"],["One value on each line",`3
2
4
-3
1
0
-5
6
2
3`,"3","layout"],["Text where a number should be",`3
2 4 -3
1 0 -5
6 2 abc`,0,"bad"],["Almost a number",`3
2 4 -3
1 12x -5
6 2 3`,0,"bad"]],big:{tpl:`{n}
⟦i,{nn},-10000,10000,438,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTQ1NS4wLDYzMS4wLDQ0MzAuMFs6InlwIixdNjAzMDEsNjU2Miw2MDdbOiJzcGV0cyIsIi5zcmVibXVuIHdlZiBhIHlsbm8gc3BlZWsgdGkgLHhpcnRhbSBlaHQgc2VkaXNlQiAubGFub2dhaWQgZWh0IGZvIHNsbGVjIG4gZWh0IHlsbm8gc3Rpc2l2IHRpICx0YWh0IHJldGZhIDtzcGV0cyCywm4gc2VrYXQgeGlydGFtIGVodCBnbmlkYWVSIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKbLCbihPIjoiZW1pdCIsIm5cKSkpbihlZ25hciBuaSBpIHJvZiBdaVtdaVthKHhhbSh0bmlycG5cblxdKW4oZWduYXIgbmkgaSByb2YgXW4gKiApMSArIGkoOm4gKiBpW3NtdW5bID0gYW5cKSldMSArIG4gKiBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gc211bm5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInhlZG5pIGVubyBlc1UiOiJ0IntbOiJ0c2lsIns="},446:{x:"Find the largest of the entries on the secondary diagonal.",in:"One square integer matrix A.",out:"Print the value.",lim:"1 ≤ n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
nums = list(map(int, data[1:n * n + 1]))
a = [nums[i * n:(i + 1) * n] for i in range(n)]
`,t:[["A single cell belongs to one row and one column",`1
0`,"0"],["Several cells have identical values",`2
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
-10000`,"-10000","one"],["Everything on one line","3 2 4 -3 1 0 -5 6 2 3","6","layout"],["One value on each line",`3
2
4
-3
1
0
-5
6
2
3`,"6","layout"],["Text where a number should be",`3
2 4 -3
1 0 -5
6 2 x`,0,"bad"],["Almost a number",`3
2 4 -3
1 3.5 -5
6 2 3`,0,"bad"]],big:{tpl:`{n}
⟦i,{nn},-10000,10000,439,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTU1LjAsNTMxLjAsNTMwLjBbOiJ5cCIsXTYwMzAxLDY1NjIsNjA3Wzoic3BldHMiLCIuc3JlYm11biB3ZWYgYSB5bG5vIHNwZWVrIHRpICx4aXJ0YW0gZWh0IHNlZGlzZUIgLmxhbm9nYWlkIGVodCBmbyBzbGxlYyBuIGVodCB5bG5vIHN0aXNpdiB0aSAsdGFodCByZXRmYSA7c3BldHMgssJuIHNla2F0IHhpcnRhbSBlaHQgZ25pZGFlUiI6InlodyIsIikxKE8iOiJlY2FwcyIsIimywm4oTyI6ImVtaXQiLCJuXDAgb3QgbndvZCAxIC0gbiBtb3JmIHNlb2cgbm11bG9jIGVodCAjICAgKSkpbihlZ25hciBuaSBpIHJvZiBdaSAtIDEgLSBuW11pW2EoeGFtKHRuaXJwblxuXF0pbihlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgPSBhblwpKV0xICsgbiAqIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBzbXVublwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwieGVkbmkgZW5vIGVzVSI6InQie1s6InRzaWwiew=="},447:{x:"Find the largest prime entry.",in:"One square integer matrix A.",out:"Print the value, or `NONE`.",lim:"1 ≤ n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
nums = list(map(int, data[1:n * n + 1]))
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
-10000`,"NONE","one"],["Everything on one line","3 2 4 -3 1 0 -5 6 2 3","3","layout"],["One value on each line",`3
2
4
-3
1
0
-5
6
2
3`,"3","layout"],["Text where a number should be",`3
2 4 -3
1 0 -5
6 2 two`,0,"bad"],["Almost a number",`3
2 4 -3
1 1O -5
6 2 3`,0,"bad"]],big:{tpl:`{n}
⟦i,{nn},-10000,10000,440,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwxOiJmZXIiLF19XTI0LjEsNjUzLjAsNDEuMFs6InlwIixdNDk2MDMsMDc5Nyw2MjIyWzoic3BldHMiLCIuc2V1bGF2IDEgKyBWIHNkbG9oIGV2ZWlzIGVoVCAucHUta29vbCBlbm8gc2VrYXQgeXJ0bmUgbmEgZ25pdHNldCAsdGFodCByZXRmQSAutIHiMDEgPSBWIHJvZiAwMDAsNzEgOmVjbm8gc3JlYm11biBWIGdvbCBnb2wgViB0dW9iYSB0dW8gc2Vzc29yYyBldmVpcyBlaFQgLnlydG5lIHRzZWdyYWwgZWh0IHNpIFYiOiJ5aHciLCIpVihPIjoiZWNhcHMiLCIpssJuICsgViBnb2wgZ29sIFYoTyI6ImVtaXQiLCJuXCl0c2ViIGVzbGUgZW5vTiBzaSB0c2ViIGZpICJcRU5PTiJcKHRuaXJwblx2ID0gdHNlYiAgICAgICAgICAgIG5cOil2KGVtaXJwX3NpIGRuYSApdHNlYiA+IHYgcm8gZW5vTiBzaSB0c2ViKCBmaSAgICAgICAgblw6d29yIG5pIHYgcm9mICAgIG5cOmEgbmkgd29yIHJvZm5cZW5vTiA9IHRzZWJuXG5cblxddltldmVpcyBkbmEgMSA+IHYgbnJ1dGVyICAgIG5cOil2KGVtaXJwX3NpIGZlZG5cblxuXCkpZCAsMSArIHBvdCAsZCAqIGQoZWduYXIobmVsICogXWVzbGFGWyA9IF1kOjpkICogZFtldmVpcyAgICAgICAgblw6XWRbZXZlaXMgZmkgICAgblw6KTEgKyApNS4wICoqIHBvdCh0bmkgLDIoZWduYXIgbmkgZCByb2ZuXCkxIC0gcG90KCAqIF1ldXJUWyArIF1lc2xhRiAsZXNsYUZbID0gZXZlaXNuXCkxICwpKWEgLHhhbShwYW0oeGFtKHhhbSA9IHBvdG5cLnlydG5lIHRzZWdyYWwgZWh0IG90IHB1ICxlbWlycCBoY2FlIGZvIHNlbHBpdGx1bSBlaHQgdHVvIHNzb3JjIDpzZW5laHRzb3RhckUgZm8gZXZlaVMgI25cblxdKW4oZWduYXIgbmkgaSByb2YgXW4gKiApMSArIGkoOm4gKiBpW3NtdW5bID0gYW5cKSldMSArIG4gKiBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gc211bm5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsImV2ZWlzIGEgaHRpdyB0c3JpZiBzZW1pcnAgbGxhIGRuaUYiOiJ0InssfV0zMi4xLDk5Mi4wLDI1ODAuMFs6InlwIixdOTk0MjMsODMwOSwzNTgyWzoic3BldHMiLCIutIHiMDEgPSBWIHJvZiAwMDEgb3QgcHUgOnNub2lzaXZpZCBWmojiIHRzb20gdGEgc2VrYXQgeXJ0bmUgZW5vIGduaXRzZVQgLnlydG5lIHRzZWdyYWwgZWh0IHNpIFYiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpVpqI4iC3wiCywm4oTyI6ImVtaXQiLCJuXCl0c2ViIGVzbGUgZW5vTiBzaSB0c2ViIGZpICJcRU5PTiJcKHRuaXJwblx2ID0gdHNlYiAgICAgICAgICAgIG5cOil2KGVtaXJwX3NpIGRuYSApdHNlYiA+IHYgcm8gZW5vTiBzaSB0c2ViKCBmaSAgICAgICAgblw6d29yIG5pIHYgcm9mICAgIG5cOmEgbmkgd29yIHJvZm5cZW5vTiA9IHRzZWJuXG5cblxldXJUIG5ydXRlciAgICBuXDEgPSsgZCAgICAgICAgblxlc2xhRiBucnV0ZXIgICAgICAgICAgICBuXDowID09IGQgJSB2IGZpICAgICAgICBuXHRpIHdvbGViIHJlbnRyYXAgYSBzYWggdG9vciBlaHQgZXZvYmEgcm9zaXZpZCBhICMgICAgICAgIDp2ID08IGQgKiBkIGVsaWh3ICAgIG5cMiA9IGQgICAgblxlc2xhRiBucnV0ZXIgICAgICAgIG5cOjIgPCB2IGZpICAgIG5cOil2KGVtaXJwX3NpIGZlZG5cblxuXF0pbihlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgPSBhblwpKV0xICsgbiAqIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBzbXVublwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwibm9pc2l2aWQgbGFpcnQgeWIgeXJ0bmUgaGNhZSB0c2VUIjoidCJ7WzoidHNpbCJ7"},448:{x:"Which two different cells have values with the smallest absolute difference?",in:"One square integer matrix A.",out:"Print the lexicographically smallest sorted value pair, or `NONE`.",lim:"1 ≤ n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
nums = list(map(int, data[1:n * n + 1]))
a = [nums[i * n:(i + 1) * n] for i in range(n)]
`,t:[["A pair needs two different cells",`1
0`,"NONE"],["Equal entries allow a zero gap",`2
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
-10000`,"NONE","one"],["Everything on one line","3 2 4 -3 1 0 -5 6 2 3","2 2","layout"],["One value on each line",`3
2
4
-3
1
0
-5
6
2
3`,"2 2","layout"],["Text where a number should be",`3
2 4 -3
1 0 -5
6 2 hello`,0,"bad"],["Almost a number",`3
2 4 -3
1 --4 -5
6 2 3`,0,"bad"]],big:{tpl:`{n}
⟦i,{nn},-10000,10000,441,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTI0LjMsOTU1LjAsNTExLjBbOiJ5cCIsXTcwMjA1LDcwNjIxLDI4MTNbOiJzcGV0cyIsIi5zcmVibXVuIE4gc2Rsb2ggdHNpbCBlaFQgLm5vaWxsaW0gMDUgZWthdCBkbHVvdyBzbGxlYyBvd3QgeXJldmUgZ25pcmFwbW9jIDswMDAsMDEgPSBOIHJvZiAwMDAsMDMxICxzbm9zaXJhcG1vYyBOIIKC4mdvbCBOIHR1b2JhIHNla2F0IGduaXRyb1MgLnNsbGVjIGZvIHJlYm11biBlaHQgc2kgssJuID0gTiI6InlodyIsIilOKE8iOiJlY2FwcyIsIilOIGdvbCBOKE8iOiJlbWl0IiwiblwpXTEgKyBpW3NsbGVjICxdaVtzbGxlYyh0bmlycCAgICBuXCkpMSAtIClzbGxlYyhuZWwoZWduYXIgbmkgaSByb2YgKWkgLF1pW3NsbGVjIC0gXTEgKyBpW3NsbGVjKChuaW0gPSBpICxwYWcgICAgblxlZGlzIHliIGVkaXMgZG5hdHMgc2V1bGF2IHRzZXNvbGMgZWh0ICxyZWRybyBkZXRyb3MgbmkgIyAgICAgICAgICAgICAgICAgICAgICAgIDplc2xlblwpIlxFTk9OIlwodG5pcnAgICAgblw6MiA8IClzbGxlYyhuZWwgZmluXCl3b3IgbmkgdiByb2YgYSBuaSB3b3Igcm9mIHYoZGV0cm9zID0gc2xsZWNuXG5cXSluKGVnbmFyIG5pIGkgcm9mIF1uICogKTEgKyBpKDpuICogaVtzbXVuWyA9IGFuXCkpXTEgKyBuICogbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IHNtdW5uXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJzcnVvYmhnaWVuIGVyYXBtb2MgbmVodCAsdHJvUyI6InQie1s6InRzaWwiew=="},449:{x:"Find the contiguous k × k block with largest sum.",in:"One square integer matrix A. Next line gives an integer k.",out:"Print its sum and top-left row and column. Take the first tied block.",lim:"1 ≤ n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴. 1 ≤ k ≤ n.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
nums = list(map(int, data[1:n * n + 1]))
a = [nums[i * n:(i + 1) * n] for i in range(n)]
k = int(data[n * n + 1])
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
1`,"-10000 1 1","one"],["Everything on one line","3 1 2 3 4 5 6 7 8 9 2","28 2 2","layout"],["One value on each line",`3
1
2
3
4
5
6
7
8
9
2`,"28 2 2","layout"],["Text where a number should be",`3
1 2 3
4 5 6
7 8 9
?`,0,"bad"],["Almost a number",`3
1 2 3
4 5a 6
7 8 9
2`,0,"bad"]],big:{tpl:`{n}
⟦i,{nn},-10000,10000,442,{n}⟧
{h}`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTYyLjQsNTI5LjAsNTEyLjBbOiJ5cCIsXTEzMzgzLDk5NzksNTI1Mls6InNwZXRzIiwiLnNyZWJtdW4gssIpMSArIG4oIHNkbG9oIGVsYmF0IGVoVCAuMDAxID0gbiByb2Ygc3BldHMgbm9pbGxpbSA1LjYgb3QgcHUgZWthdCBkbHVvdyBsbGVjIHliIGxsZWMgcHUga2NvbGIgeXJldmUgZ25pZGRBIC5zaSBrIHJldmV0YWh3ICxzcHUta29vbCBydW9mIHNla2F0IHNrY29sYiCywikxICsgayCSiOIgbiggZWh0IGZvIGhjYWUgdGFodCByZXRmYSBkbmEgLGVsYmF0IGVodCBzZGxpdWIgc3NhcCBlbk8iOiJ5aHciLCIpssJuKE8iOiJlY2FwcyIsIimywm4oTyI6ImVtaXQiLCJuXClubXVsb2MgLHdvciAsdHNlYih0bmlycG5cMSArIGogLDEgKyBpICxsYXRvdCA9IG5tdWxvYyAsd29yICx0c2ViICAgICAgICAgICAgblxzeWF0cyBrY29sYiBkZWl0IHRzcmlmIGVodCA6cmVncmFsIHlsdGNpcnRzICMgICA6dHNlYiA+IGxhdG90IHJvIGVub04gc2kgdHNlYiBmaSAgICAgICAgblxdaltdaVtldm9iYSArIF1qW11rICsgaVtldm9iYSAtIF1rICsgaltdaVtldm9iYSAtIF1rICsgaltdayArIGlbZXZvYmEgPSBsYXRvdCAgICAgICAgblw6KTEgKyBrIC0gbihlZ25hciBuaSBqIHJvZiAgICBuXDopMSArIGsgLSBuKGVnbmFyIG5pIGkgcm9mblxlbm9OID0gdHNlYm5cXWpbXWlbZXZvYmEgLSBdaltdMSArIGlbZXZvYmEgKyBdMSArIGpbXWlbZXZvYmEgKyBdaltdaVthID0gXTEgKyBqW10xICsgaVtldm9iYSAgICAgICAgblw6KW4oZWduYXIgbmkgaiByb2YgICAgblw6KW4oZWduYXIgbmkgaSByb2ZuXF0pMSArIG4oZWduYXIgbmkgXyByb2YgKTEgKyBuKCAqIF0wW1sgPSBldm9iYW5caiBubXVsb2MgLGkgd29yIG90IG53b2QgcmVucm9jIHRmZWwgcG90IGVodCBtb3JmIGVsZ25hdGNlciBlaHQgZm8gbXVzIGVodCA9IF1qW11pW2V2b2JhICNuXG5cKV0xICsgbiAqIG5bYXRhZCh0bmkgPSBrblxdKW4oZWduYXIgbmkgaSByb2YgXW4gKiApMSArIGkoOm4gKiBpW3NtdW5bID0gYW5cKSldMSArIG4gKiBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gc211bm5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInJlbnJvYyBlaHQgbW9yZiBzZWxnbmF0Y2VyIGZvIHNtdVMiOiJ0IntbOiJ0c2lsIns="},450:{x:"Count equal pairs of cells reflected across the main diagonal. Exclude the diagonal itself.",in:"One square decimal matrix A.",out:"Print the count.",lim:"1 ≤ n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
nums = list(map(float, data[1:n * n + 1]))
a = [nums[i * n:(i + 1) * n] for i in range(n)]
`,real:1e-6,t:[["There are no off-diagonal positions",`1
0`,"0"],["Symmetric",`2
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
-10000`,"0","one"],["Everything on one line","3 2 4 -3 1 0 -5 6 2 3","0","layout"],["One value on each line",`3
2
4
-3
1
0
-5
6
2
3`,"0","layout"],["Text where a number should be",`3
2 4 -3
1 0 -5
6 2 ten`,0,"bad"],["Almost a number",`3
2 4 -3
1 0.5. -5
6 2 3`,0,"bad"]],big:{tpl:`{n}
⟦d,{nn},-10000,10000,443,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTcyLjEsMjEzLjAsMzk3MC4wWzoieXAiLF04MDIwMiw4MDE1LDgwMzFbOiJzcGV0cyIsIi5zcmVibXVuIHdlZiBhIHlsbm8gc3BlZWsgdGkgLHhpcnRhbSBlaHQgc2VkaXNlQiAucmlhcCBoY2FlIHJvZiBlbm8gLHNub3NpcmFwbW9jIDIvKTEgkojiIG4obiI6InlodyIsIikxKE8iOiJlY2FwcyIsIimywm4oTyI6ImVtaXQiLCJuXCl0bnVvYyh0bmlycG5cMSA9KyB0bnVvYyAgICAgICAgICAgIG5cOl1pW11qW2EgPT0gXWpbXWlbYSBmaSAgICAgICAgblxlY25vIHJpYXAgaGNhZSAjICAgICAgIDopaShlZ25hciBuaSBqIHJvZiAgICBuXDopbihlZ25hciBuaSBpIHJvZm5cMCA9IHRudW9jblxuXF0pbihlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgPSBhblwpKV0xICsgbiAqIG46MVthdGFkICx0YW9sZihwYW0odHNpbCA9IHNtdW5uXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJub2l0Y2VsZmVyIHN0aSBodGl3IGxsZWMgaGNhZSBlcmFwbW9DIjoidCJ7WzoidHNpbCJ7"},451:{x:"How many rows decrease strictly?",in:"One square integer matrix A.",out:"Print the count.",lim:"1 ≤ n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
nums = list(map(int, data[1:n * n + 1]))
a = [nums[i * n:(i + 1) * n] for i in range(n)]
`,t:[["A single cell belongs to one row and one column",`1
0`,"1"],["Several cells have identical values",`2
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
-10000`,"1","one"],["Everything on one line","3 2 4 -3 1 0 -5 6 2 3","1","layout"],["One value on each line",`3
2
4
-3
1
0
-5
6
2
3`,"1","layout"],["Text where a number should be",`3
2 4 -3
1 0 -5
6 2 abc`,0,"bad"],["Almost a number",`3
2 4 -3
1 12x -5
6 2 3`,0,"bad"]],big:{tpl:`{n}
⟦i,{nn},-10000,10000,444,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTk2NS4wLDg0MS4wLDE0MC4wWzoieXAiLF02MjUwMSwwNjcyLDc2N1s6InNwZXRzIiwiLnNyZWJtdW4gd2VmIGEgeWxubyBzcGVlayB0aSAseGlydGFtIGVodCBzZWRpc2VCIC5zd29yIG4gZWh0IGZvIGhjYWUgcm9mIHNub3NpcmFwbW9jIDEgkojiIG4gdHNvbSB0QSI6InlodyIsIikxKE8iOiJlY2FwcyIsIimywm4oTyI6ImVtaXQiLCJuXCkpKSkxIC0gbihlZ25hciBuaSBqIHJvZiBdMSArIGpbd29yID4gXWpbd29yKGxsYSBmaSBhIG5pIHdvciByb2YgMShtdXModG5pcnBuXG5cXSluKGVnbmFyIG5pIGkgcm9mIF1uICogKTEgKyBpKDpuICogaVtzbXVuWyA9IGFuXCkpXTEgKyBuICogbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IHNtdW5uXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJ3b3IgaGNhZSBuaSBzcnVvYmhnaWVuIGVyYXBtb0MiOiJ0IntbOiJ0c2lsIns="},452:{x:"Count strict local maxima.",in:"One square decimal matrix A.",out:"Print the count.",lim:"1 ≤ n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
nums = list(map(float, data[1:n * n + 1]))
a = [nums[i * n:(i + 1) * n] for i in range(n)]
`,real:1e-6,t:[["An isolated cell has no neighbors",`1
0`,"0"],["Symmetric",`2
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
-10000`,"0","one"],["Everything on one line","3 2 4 -3 1 0 -5 6 2 3","3","layout"],["One value on each line",`3
2
4
-3
1
0
-5
6
2
3`,"3","layout"],["Text where a number should be",`3
2 4 -3
1 0 -5
6 2 x`,0,"bad"],["Almost a number",`3
2 4 -3
1 2,5 -5
6 2 3`,0,"bad"]],big:{tpl:`{n}
⟦d,{nn},-10000,10000,445,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTEyLDY0LjQsNzQ5LjBbOiJ5cCIsXTc1MDA3MSwzNDIyNCw0MzQwMVs6InNwZXRzIiwiLnNyZWJtdW4gd2VmIGEgeWxubyBzcGVlayB0aSAseGlydGFtIGVodCBzZWRpc2VCIC5zcnVvYmhnaWVuIDggdHNvbSB0YSBodGl3IHRpIHNlcmFwbW9jIGRuYSBlY25vIHNsbGVjILLCbiBlaHQgZm8gaGNhZSBzdGlzaXYgdEkiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpssJuKE8iOiJlbWl0IiwiblwpdG51b2ModG5pcnBuXDEgPSsgdG51b2MgICAgICAgICAgICBuXHJ1b2JoZ2llbiBvbiBzYWggbGxlYyBlbGduaXMgYSAjICAgOilyYWVuKHhhbSA+IF1qW11pW2EgZG5hIHJhZW4gZmkgICAgICAgIG5cKWogLGkoZG51b3JhID0gcmFlbiAgICAgICAgblw6KW4oZWduYXIgbmkgaiByb2YgICAgblw6KW4oZWduYXIgbmkgaSByb2ZuXDAgPSB0bnVvY25cblxuXF0paiAsaSggPSEgKXkgLHgoIGZpICkpbiAsMiArIGoobmltICwpMCAsMSAtIGooeGFtKGVnbmFyIG5pIHkgcm9mICAgICAgICAgICAgblwpKW4gLDIgKyBpKG5pbSAsKTAgLDEgLSBpKHhhbShlZ25hciBuaSB4IHJvZiBdeVtdeFthWyBucnV0ZXIgICAgblxsbGVjIGEgZm8gc3J1b2JoZ2llbiA4IG90IHB1IGVodCBmbyBzZXVsYXYgZWh0ICMgICAgICAgICAgICA6KWogLGkoZG51b3JhIGZlZG5cblxuXF0pbihlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgPSBhblwpKV0xICsgbiAqIG46MVthdGFkICx0YW9sZihwYW0odHNpbCA9IHNtdW5uXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJzcnVvYmhnaWVuIHN0aSBodGl3IGxsZWMgaGNhZSBlcmFwbW9DIjoidCJ7WzoidHNpbCJ7"},453:{x:"Count the positive entries on the main diagonal.",in:"One square integer matrix A.",out:"Print the count.",lim:"1 ≤ n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
nums = list(map(int, data[1:n * n + 1]))
a = [nums[i * n:(i + 1) * n] for i in range(n)]
`,t:[["A single cell belongs to one row and one column",`1
0`,"0"],["Several cells have identical values",`2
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
-10000`,"0","one"],["Everything on one line","3 2 4 -3 1 0 -5 6 2 3","2","layout"],["One value on each line",`3
2
4
-3
1
0
-5
6
2
3`,"2","layout"],["Text where a number should be",`3
2 4 -3
1 0 -5
6 2 two`,0,"bad"],["Almost a number",`3
2 4 -3
1 1O -5
6 2 3`,0,"bad"]],big:{tpl:`{n}
⟦i,{nn},-10000,10000,446,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTY0NS4wLDYzMS4wLDE1MzAuMFs6InlwIixdNTUyMDEsNTM2MiwzOTZbOiJzcGV0cyIsIi5zcmVibXVuIHdlZiBhIHlsbm8gc3BlZWsgdGkgLHhpcnRhbSBlaHQgc2VkaXNlQiAubGFub2dhaWQgZWh0IGZvIHNsbGVjIG4gZWh0IHlsbm8gc3Rpc2l2IHRpICx0YWh0IHJldGZhIDtzcGV0cyCywm4gc2VrYXQgeGlydGFtIGVodCBnbmlkYWVSIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKbLCbihPIjoiZW1pdCIsIm5cKSkwID4gXWlbXWlbYSBmaSApbihlZ25hciBuaSBpIHJvZiAxKG11cyh0bmlycG5cblxdKW4oZWduYXIgbmkgaSByb2YgXW4gKiApMSArIGkoOm4gKiBpW3NtdW5bID0gYW5cKSldMSArIG4gKiBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gc211bm5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInhlZG5pIGVubyBlc1UiOiJ0IntbOiJ0c2lsIns="},454:{x:"Count the negative entries on the secondary diagonal.",in:"One square integer matrix A.",out:"Print the count.",lim:"1 ≤ n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
nums = list(map(int, data[1:n * n + 1]))
a = [nums[i * n:(i + 1) * n] for i in range(n)]
`,t:[["A single cell belongs to one row and one column",`1
0`,"0"],["Several cells have identical values",`2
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
-10000`,"1","one"],["Everything on one line","3 2 4 -3 1 0 -5 6 2 3","1","layout"],["One value on each line",`3
2
4
-3
1
0
-5
6
2
3`,"1","layout"],["Text where a number should be",`3
2 4 -3
1 0 -5
6 2 hello`,0,"bad"],["Almost a number",`3
2 4 -3
1 --4 -5
6 2 3`,0,"bad"]],big:{tpl:`{n}
⟦i,{nn},-10000,10000,447,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTc1LjAsNDMxLjAsMTUzMC4wWzoieXAiLF05NTIwMSwzMzYyLDk5Nls6InNwZXRzIiwiLnNyZWJtdW4gd2VmIGEgeWxubyBzcGVlayB0aSAseGlydGFtIGVodCBzZWRpc2VCIC5sYW5vZ2FpZCBlaHQgZm8gc2xsZWMgbiBlaHQgeWxubyBzdGlzaXYgdGkgLHRhaHQgcmV0ZmEgO3NwZXRzILLCbiBzZWthdCB4aXJ0YW0gZWh0IGduaWRhZVIiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpssJuKE8iOiJlbWl0IiwiblwwIG90IG53b2QgMSAtIG4gbW9yZiBzZW9nIG5tdWxvYyBlaHQgIyAgICkpMCA8IF1pIC0gMSAtIG5bXWlbYSBmaSApbihlZ25hciBuaSBpIHJvZiAxKG11cyh0bmlycG5cblxdKW4oZWduYXIgbmkgaSByb2YgXW4gKiApMSArIGkoOm4gKiBpW3NtdW5bID0gYW5cKSldMSArIG4gKiBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gc211bm5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInhlZG5pIGVubyBlc1UiOiJ0IntbOiJ0c2lsIns="},455:{x:"Count the even entries strictly above the main diagonal.",in:"One square integer matrix A.",out:"Print the count.",lim:"1 ≤ n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
nums = list(map(int, data[1:n * n + 1]))
a = [nums[i * n:(i + 1) * n] for i in range(n)]
`,t:[["There are no off-diagonal positions",`1
0`,"0"],["Several cells have identical values",`2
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
-10000`,"0","one"],["Everything on one line","3 2 4 -3 1 0 -5 6 2 3","1","layout"],["One value on each line",`3
2
4
-3
1
0
-5
6
2
3`,"1","layout"],["Text where a number should be",`3
2 4 -3
1 0 -5
6 2 ?`,0,"bad"],["Almost a number",`3
2 4 -3
1 5a -5
6 2 3`,0,"bad"]],big:{tpl:`{n}
⟦i,{nn},-10000,10000,448,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTU5Ny4wLDMwMi4wLDY4ODAuMFs6InlwIixdMzU2NzEsODQ0NCw3MzExWzoic3BldHMiLCIuc3JlYm11biB3ZWYgYSB5bG5vIHNwZWVrIHRpICx4aXJ0YW0gZWh0IHNlZGlzZUIgLjAwMSA9IG4gcm9mIDA1OSw0ICxsYW5vZ2FpZCBlaHQgZm8gZWRpcyB0YWh0IG5vIHNsbGVjIDIvKTEgkojiIG4obiBlaHQgeWxubyBzdGlzaXYgdEkiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpssJuKE8iOiJlbWl0IiwiblwpKTAgPT0gMiAlIF1qW11pW2EgZmkgKW4gLDEgKyBpKGVnbmFyIG5pIGogcm9mICluKGVnbmFyIG5pIGkgcm9mIDEobXVzKHRuaXJwblxuXF0pbihlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgPSBhblwpKV0xICsgbiAqIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBzbXVublwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwibGFub2dhaWQgZWh0IHJldGZhIHdvciBoY2FlIHRyYXRTIjoidCJ7WzoidHNpbCJ7"},456:{x:"Is the main diagonal strictly increasing?",in:"One square decimal matrix A.",out:"Print 1 for yes and 0 for no.",lim:"1 ≤ n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
nums = list(map(float, data[1:n * n + 1]))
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
-10000`,"1","one"],["Everything on one line","3 -3 2 4 8 0 9 2 3 1","1","layout"],["One value on each line",`3
-3
2
4
8
0
9
2
3
1`,"1","layout"],["Text where a number should be",`3
-3 2 4
8 0 9
2 3 ten`,0,"bad"],["Almost a number",`3
-3 2 4
8 0.5. 9
2 3 1`,0,"bad"]],big:{tpl:`{n}
⟦d,{nn},-10000,10000,449,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTEyOS4wLDMyMi4wLDM2NTAuMFs6InlwIixdODAxMDEsODU1Miw4NTZbOiJzcGV0cyIsIi5zcmVibXVuIHdlZiBhIHlsbm8gc3BlZWsgdGkgLHhpcnRhbSBlaHQgc2VkaXNlQiAucmVkcm8gZm8gdHVvIHJpYXAgdHNyaWYgZWh0IHRhIGduaXBwb3RzICxzbm9zaXJhcG1vYyAxIJKI4iBuIHRzb20gdGEgLHRhaHQgcmV0ZmEgO3NwZXRzILLCbiBzZWthdCB4aXJ0YW0gZWh0IGduaWRhZVIiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpssJuKE8iOiJlbWl0IiwiblwpMCBlc2xlICkpMSAtIG4oZWduYXIgbmkgaSByb2YgXTEgKyBpW10xICsgaVthIDwgXWlbXWlbYShsbGEgZmkgMSh0bmlycG5cblxdKW4oZWduYXIgbmkgaSByb2YgXW4gKiApMSArIGkoOm4gKiBpW3NtdW5bID0gYW5cKSldMSArIG4gKiBuOjFbYXRhZCAsdGFvbGYocGFtKHRzaWwgPSBzbXVublwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwibGFub2dhaWQgZWh0IG5vIHNydW9iaGdpZW4gZXJhcG1vQyI6InQie1s6InRzaWwiew=="},457:{x:"Is the matrix symmetric across its main diagonal?",in:"One square integer matrix A.",out:"Print 1 for yes and 0 for no.",lim:"1 ≤ n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
nums = list(map(int, data[1:n * n + 1]))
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
-10000`,"1","one"],["Everything on one line","3 1 2 3 4 5 2 7 4 1","0","layout"],["One value on each line",`3
1
2
3
4
5
2
7
4
1`,"0","layout"],["Text where a number should be",`3
1 2 3
4 5 2
7 4 abc`,0,"bad"],["Almost a number",`3
1 2 3
4 12x 2
7 4 1`,0,"bad"]],big:{tpl:`{n}
⟦i,{nn},-10000,10000,450,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTMzNS4wLDIzMS4wLDIzMzAuMFs6InlwIixdMDExMDEsMDY1MiwwNjZbOiJzcGV0cyIsIi5zcmVibXVuIHdlZiBhIHlsbm8gc3BlZWsgdGkgLHhpcnRhbSBlaHQgc2VkaXNlQiAuZWNuZXJlZmZpZCB0c3JpZiBlaHQgdGEgZ25pcHBvdHMgLHNub3NpcmFwbW9jIDIvKTEgkojiIG4obiB0c29tIHRBIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKbLCbihPIjoiZW1pdCIsIm5cKTAgZXNsZSApKWkoZWduYXIgbmkgaiByb2YgKW4oZWduYXIgbmkgaSByb2YgXWlbXWpbYSA9PSBdaltdaVthKGxsYSBmaSAxKHRuaXJwblxuXF0pbihlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgPSBhblwpKV0xICsgbiAqIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBzbXVublwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwibm9pdGNlbGZlciBzdGkgaHRpdyBsbGVjIGhjYWUgZXJhcG1vQyI6InQie1s6InRzaWwiew=="},458:{x:"Is the matrix symmetric across its secondary diagonal?",in:"One square integer matrix A.",out:"Print 1 for yes and 0 for no.",lim:"1 ≤ n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
nums = list(map(int, data[1:n * n + 1]))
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
-10000`,"1","one"],["Everything on one line","3 1 2 3 4 5 2 7 4 1","1","layout"],["One value on each line",`3
1
2
3
4
5
2
7
4
1`,"1","layout"],["Text where a number should be",`3
1 2 3
4 5 2
7 4 x`,0,"bad"],["Almost a number",`3
1 2 3
4 3.5 2
7 4 1`,0,"bad"]],big:{tpl:`{n}
⟦i,{nn},-10000,10000,451,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTE0NS4wLDEzMS4wLDEzMzAuMFs6InlwIixdMDExMDEsMDY1MiwwNjZbOiJzcGV0cyIsIi5zcmVibXVuIHdlZiBhIHlsbm8gc3BlZWsgdGkgLHhpcnRhbSBlaHQgc2VkaXNlQiAuZWNuZXJlZmZpZCB0c3JpZiBlaHQgdGEgZ25pcHBvdHMgLHNub3NpcmFwbW9jIDIvKTEgkojiIG4obiB0c29tIHRBIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKbLCbihPIjoiZW1pdCIsIm5cKTAgZXNsZSBrbyBmaSAxKHRuaXJwblwpKWkgLSAxIC0gbihlZ25hciBuaSBqIHJvZiApbihlZ25hciBuaSBpIHJvZiBdaSAtIDEgLSBuW11qIC0gMSAtIG5bYSA9PSBdaltdaVthKGxsYSA9IGtvblwuKWkgLSAxIC0gbiAsaiAtIDEgLSBuKCBvdCApaiAsaSggbGxlYyBzZG5lcyBsYW5vZ2FpZCB5cmFkbm9jZXMgZWh0IHNzb3JjYSBnbml0Y2VsZmVSICNuXG5cXSluKGVnbmFyIG5pIGkgcm9mIF1uICogKTEgKyBpKDpuICogaVtzbXVuWyA9IGFuXCkpXTEgKyBuICogbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IHNtdW5uXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJub2l0Y2VsZmVyIHN0aSBodGl3IGxsZWMgaGNhZSBlcmFwbW9DIjoidCJ7WzoidHNpbCJ7"},459:{x:"Do all row sums, column sums and both diagonal sums agree? Repeated values are allowed.",in:"One square integer matrix A.",out:"Print 1 for yes and 0 for no.",lim:"1 ≤ n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
nums = list(map(int, data[1:n * n + 1]))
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
-10000`,"1","one"],["Everything on one line","3 8 1 6 3 5 7 4 9 2","1","layout"],["One value on each line",`3
8
1
6
3
5
7
4
9
2`,"1","layout"],["Text where a number should be",`3
8 1 6
3 5 7
4 9 two`,0,"bad"],["Almost a number",`3
8 1 6
3 1O 7
4 9 2`,0,"bad"]],big:{tpl:`{n}
⟦i,{nn},-10000,10000,452,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTgwNy4wLDU3MS4wLDY3NDAuMFs6InlwIixdMDE3MDMsMDY4NywwNjAyWzoic3BldHMiLCIuc211cyAyICsgbjIgdHNvbSB0YSBzZGxvaCB0ZXMgZWhUIC5oY2FlIG4gc2xhbm9nYWlkIGVodCAsaGNhZSBzbm9pdGlkZGEgssJuIGVrYXQgc25tdWxvYyBlaHQgZG5hIHN3b3IgZWhUIjoieWh3IiwiKW4oTyI6ImVjYXBzIiwiKbLCbihPIjoiZW1pdCIsIm5cKTAgZXNsZSAxID09IClzbXVzKG5lbCBmaSAxKHRuaXJwblwpKSluKGVnbmFyIG5pIGkgcm9mIF1pIC0gMSAtIG5bXWlbYShtdXMoZGRhLnNtdXNuXCkpKW4oZWduYXIgbmkgaSByb2YgXWlbXWlbYShtdXMoZGRhLnNtdXNuXH0pYSoocGl6IG5pIG5tdWxvYyByb2YgKW5tdWxvYyhtdXN7ID18IHNtdXNuXH1hIG5pIHdvciByb2YgKXdvcihtdXN7ID0gc211c25cblxdKW4oZWduYXIgbmkgaSByb2YgXW4gKiApMSArIGkoOm4gKiBpW3NtdW5bID0gYW5cKSldMSArIG4gKiBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gc211bm5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInRlcyBhIG90bmkgc211cyBlaHQgbGxhIHR1UCI6InQie1s6InRzaWwiew=="},460:{x:"Sort only the main diagonal in ascending row-major order.",in:"One square integer matrix A.",out:"Print the resulting matrix.",lim:"1 ≤ n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
nums = list(map(int, data[1:n * n + 1]))
a = [nums[i * n:(i + 1) * n] for i in range(n)]
`,t:[["A single cell belongs to one row and one column",`1
0`,"0"],["Several cells have identical values",`2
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
-10000`,"-10000","one"],["Everything on one line","3 2 4 -3 1 0 -5 6 2 3",`0 4 -3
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
6 2 3`,"layout"],["Text where a number should be",`3
2 4 -3
1 0 -5
6 2 hello`,0,"bad"],["Almost a number",`3
2 4 -3
1 --4 -5
6 2 3`,0,"bad"]],big:{tpl:`{n}
⟦i,{nn},-10000,10000,453,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTY3LjEsNzE0LjAsNDAxLjBbOiJ5cCIsXTgwNzAxLDg1ODIsODA4Wzoic3BldHMiLCIuc3JlYm11biBuIHNkbG9oIHRzaWwgZWhUIC5lbWl0IHRzb20gZWh0IHNla2F0IHNsbGVjILLCbiBlaHQgZ25pdG5pcnAgO3Nub3NpcmFwbW9jIG4ggoLiZ29sIG4gdHVvYmEgc2VrYXQgc2VpcnRuZSBuIGVodCBnbml0cm9TIjoieWh3IiwiKW4oTyI6ImVjYXBzIiwiKbLCbihPIjoiZW1pdCIsIm5cKXdvcioodG5pcnAgICAgblw6YSBuaSB3b3Igcm9mblxdaVtzZXVsYXYgPSBdaVtdaVthICAgIG5cOiluKGVnbmFyIG5pIGkgcm9mblwpKW4oZWduYXIgbmkgaSByb2YgXWlbXWlbYShkZXRyb3MgPSBzZXVsYXZuXG5cXSluKGVnbmFyIG5pIGkgcm9mIF1uICogKTEgKyBpKDpuICogaVtzbXVuWyA9IGFuXCkpXTEgKyBuICogbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IHNtdW5uXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJrY2FiIHRpIHR1cCAsdGkgdHJvcyAsdHVvIGxhbm9nYWlkIGVodCBla2FUIjoidCJ7WzoidHNpbCJ7"},461:{x:"Sort only the secondary diagonal in descending row-major order.",in:"One square integer matrix A.",out:"Print the resulting matrix.",lim:"1 ≤ n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
nums = list(map(int, data[1:n * n + 1]))
a = [nums[i * n:(i + 1) * n] for i in range(n)]
`,t:[["A single cell belongs to one row and one column",`1
0`,"0"],["Several cells have identical values",`2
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
-10000`,"-10000","one"],["Everything on one line","3 2 4 -3 1 0 -5 6 2 3",`2 4 6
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
-3 2 3`,"layout"],["Text where a number should be",`3
2 4 -3
1 0 -5
6 2 ?`,0,"bad"],["Almost a number",`3
2 4 -3
1 5a -5
6 2 3`,0,"bad"]],big:{tpl:`{n}
⟦i,{nn},-10000,10000,454,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTM4LjEsMTI0LjAsMzAxLjBbOiJ5cCIsXTgwNjAxLDgwODIsMzg3Wzoic3BldHMiLCIuc3JlYm11biBuIHNkbG9oIHRzaWwgZWhUIC5lbWl0IHRzb20gZWh0IHNla2F0IHNsbGVjILLCbiBlaHQgZ25pdG5pcnAgO3Nub3NpcmFwbW9jIG4ggoLiZ29sIG4gdHVvYmEgc2VrYXQgc2VpcnRuZSBuIGVodCBnbml0cm9TIjoieWh3IiwiKW4oTyI6ImVjYXBzIiwiKbLCbihPIjoiZW1pdCIsIm5cKXdvcioodG5pcnAgICAgblw6YSBuaSB3b3Igcm9mblxdaVtzZXVsYXYgPSBdaSAtIDEgLSBuW11pW2EgICAgblw6KW4oZWduYXIgbmkgaSByb2ZuXClldXJUPWVzcmV2ZXIgLF0pbihlZ25hciBuaSBpIHJvZiBdaSAtIDEgLSBuW11pW2FbKGRldHJvcyA9IHNldWxhdm5cblxdKW4oZWduYXIgbmkgaSByb2YgXW4gKiApMSArIGkoOm4gKiBpW3NtdW5bID0gYW5cKSldMSArIG4gKiBuOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gc211bm5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsImtjYWIgdGkgdHVwICx0aSB0cm9zICx0dW8gbGFub2dhaWQgZWh0IGVrYVQiOiJ0IntbOiJ0c2lsIns="},462:{x:"Swap rows p and q. Equal indices leave the matrix unchanged.",in:"One square integer matrix A. Next line gives row indices p, q.",out:"Print the resulting matrix.",lim:"1 ≤ n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴. 1 ≤ p, q ≤ n.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
nums = list(map(int, data[1:n * n + 1]))
a = [nums[i * n:(i + 1) * n] for i in range(n)]
p, q = map(int, data[n * n + 1:n * n + 3])
`,t:[["Both indices refer to the same position",`1
0
1 1`,"0"],["Both rows",`2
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
1 1`,"-10000","one"],["Everything on one line","3 2 4 -3 1 0 -5 6 2 3 1 2",`1 0 -5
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
6 2 3`,"layout"],["Text where a number should be",`3
2 4 -3
1 0 -5
6 2 3
1 five`,0,"bad"],["Almost a number",`3
2 4 -3
1 0 2.0
6 2 3
1 2`,0,"bad"]],big:{tpl:`{n}
⟦i,{nn},-10000,10000,455,{n}⟧
1 {n}`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTY2LjEsNzA0LjAsMS4wWzoieXAiLF04MDMwMSw4NTYyLDgwN1s6InNwZXRzIiwiLnNwZXRzILLCbiBzZWthdCB4aXJ0YW0gZWh0IGduaXRuaXJQIC5zd29yIHN0aSBvdCBzZWNuZXJlZmVyIHNkbG9oIHlsbm8gdHNpbCBlaHQgOnBldHMgZW5vIHNla2F0IGZsZXN0aSBlZ25haGN4ZSBlaFQiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpssJuKE8iOiJlbWl0Iiwiblwpd29yKih0bmlycCAgICBuXDphIG5pIHdvciByb2ZuXF0xIC0gcFthICxdMSAtIHFbYSA9IF0xIC0gcVthICxdMSAtIHBbYW5cblwpXTMgKyBuICogbjoxICsgbiAqIG5bYXRhZCAsdG5pKHBhbSA9IHEgLHBuXF0pbihlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgPSBhblwpKV0xICsgbiAqIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBzbXVublwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwidHNpbCBlaHQgZm8gc3dvciBvd3QgZWduYWhjeEUiOiJ0IntbOiJ0c2lsIns="},463:{x:"Swap columns p and q. Equal indices leave the matrix unchanged.",in:"One square integer matrix A. Next line gives column indices p, q.",out:"Print the resulting matrix.",lim:"1 ≤ n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴. 1 ≤ p, q ≤ n.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
nums = list(map(int, data[1:n * n + 1]))
a = [nums[i * n:(i + 1) * n] for i in range(n)]
p, q = map(int, data[n * n + 1:n * n + 3])
`,t:[["Both indices refer to the same position",`1
0
1 1`,"0"],["Identical columns",`2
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
1 1`,"-10000","one"],["Everything on one line","3 2 4 -3 1 0 -5 6 2 3 1 3",`-3 4 2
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
3 2 6`,"layout"],["Text where a number should be",`3
2 4 -3
1 0 -5
6 2 3
1 abc`,0,"bad"],["Almost a number",`3
2 4 -3
1 0 12x
6 2 3
1 3`,0,"bad"]],big:{tpl:`{n}
⟦i,{nn},-10000,10000,456,{n}⟧
1 {n}`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTg5LjEsNDA0LjAsMzAxLjBbOiJ5cCIsXTcwNDAxLDcwNzIsMjM3Wzoic3BldHMiLCIuc3JlYm11biB3ZWYgYSB5bG5vIHNwZWVrIHRpICx4aXJ0YW0gZWh0IHNlZGlzZUIgLnNwZXRzILLCbiBzZWthdCB4aXJ0YW0gZWh0IGduaXRuaXJQIC5zd29yIG4gZWh0IGZvIGhjYWUgcm9mIGVnbmFoY3hlIGVuTyI6InlodyIsIikxKE8iOiJlY2FwcyIsIimywm4oTyI6ImVtaXQiLCJuXCl3b3IqKHRuaXJwICAgIG5cXTEgLSBwW3dvciAsXTEgLSBxW3dvciA9IF0xIC0gcVt3b3IgLF0xIC0gcFt3b3IgICAgblw6YSBuaSB3b3Igcm9mblxuXCldMyArIG4gKiBuOjEgKyBuICogblthdGFkICx0bmkocGFtID0gcSAscG5cXSluKGVnbmFyIG5pIGkgcm9mIF1uICogKTEgKyBpKDpuICogaVtzbXVuWyA9IGFuXCkpXTEgKyBuICogbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IHNtdW5uXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJ3b3IgaGNhZSBuaSBzZWlydG5lIG93dCBlZ25haGN4RSI6InQie1s6InRzaWwiew=="},464:{x:"Sort rows by ascending sum. Keep tied rows in their original order.",in:"One square integer matrix A.",out:"Print the resulting matrix.",lim:"1 ≤ n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
nums = list(map(int, data[1:n * n + 1]))
a = [nums[i * n:(i + 1) * n] for i in range(n)]
`,t:[["A single cell belongs to one row and one column",`1
0`,"0"],["Several cells have identical values",`2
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
-10000`,"-10000","one"],["Everything on one line","3 2 4 -3 1 0 -5 6 2 3",`1 0 -5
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
6 2 3`,"layout"],["Text where a number should be",`3
2 4 -3
1 0 -5
6 2 x`,0,"bad"],["Almost a number",`3
2 4 -3
1 3.5 -5
6 2 3`,0,"bad"]],big:{tpl:`{n}
⟦i,{nn},-10000,10000,457,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTI1LjEsNTgzLjAsNjc5MC4wWzoieXAiLF03MDMwMiw3NTE1LDIzMzFbOiJzcGV0cyIsIi53b3IgaGNhZSByb2YgbXVzIGVubyBzcGVlayB0cm9zIGVoVCAuc25vc2lyYXBtb2MgbiCCguJnb2wgbiB0dW9iYSBzZWthdCBzbXVzIG4gZ25pdHJvcyA7bGxhIG5pIHNwZXRzILLCbiAsZWNubyBwdSBkZWRkYSBzaSB3b3IgaGNhRSI6InlodyIsIiluKE8iOiJlY2FwcyIsIimywm4oTyI6ImVtaXQiLCJuXCl3b3IqKHRuaXJwICAgIG5cOmEgbmkgd29yIHJvZm5cZWxiYXRzIHNpIHRyb3MgZWh0IDpyZWRybyByaWVodCBwZWVrIHNtdXMgbGF1cWUgIyAgICAgICAgICAgICAgKW11cz15ZWsodHJvcy5hblxuXF0pbihlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgPSBhblwpKV0xICsgbiAqIG46MVthdGFkICx0bmkocGFtKHRzaWwgPSBzbXVublwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwic211cyByaWVodCB5YiBzd29yIGVodCB0cm9TIjoidCJ7WzoidHNpbCJ7"},465:{x:"Place all evens before the odds in row-major order, preserving the order within each group.",in:"One square integer matrix A.",out:"Print the resulting matrix.",lim:"1 ≤ n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
nums = list(map(int, data[1:n * n + 1]))
a = [nums[i * n:(i + 1) * n] for i in range(n)]
`,t:[["A single cell belongs to one row and one column",`1
0`,"0"],["Several cells have identical values",`2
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
-10000`,"-10000","one"],["Everything on one line","3 2 4 -3 1 0 -5 6 2 3",`2 4 0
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
1 -5 3`,"layout"],["Text where a number should be",`3
2 4 -3
1 0 -5
6 2 two`,0,"bad"],["Almost a number",`3
2 4 -3
1 1O -5
6 2 3`,0,"bad"]],big:{tpl:`{n}
⟦i,{nn},-10000,10000,458,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTU3LjIsOTA2LjAsMjUxLjBbOiJ5cCIsXTgwNDA0LDgwMjAxLDgwNjJbOiJzcGV0cyIsIi5zcmVibXVuILLCbiBkbG9oIHN0c2lsIGVoVCAucHVvcmcgc3RpIGZvIHJlZHJvIGVodCBnbmlwZWVrIGhjYWUgLHNsbGVjILLCbiBlaHQgcmV2byBzZXNzYXAgZWVyaFQiOiJ5aHciLCIpssJuKE8iOiJlY2FwcyIsIimywm4oTyI6ImVtaXQiLCJuXCldbiAqICkxICsgaSg6biAqIGlbc2xsZWMqKHRuaXJwICAgIG5cOiluKGVnbmFyIG5pIGkgcm9mblxdMCA9ISAyICUgdiBmaSBzbGxlYyBuaSB2IHJvZiB2WyArIF0wID09IDIgJSB2IGZpIHNsbGVjIG5pIHYgcm9mIHZbID0gc2xsZWNuXF13b3IgbmkgdiByb2YgYSBuaSB3b3Igcm9mIHZbID0gc2xsZWNuXG5cXSluKGVnbmFyIG5pIGkgcm9mIF1uICogKTEgKyBpKDpuICogaVtzbXVuWyA9IGFuXCkpXTEgKyBuICogbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IHNtdW5uXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJzZGRvIGVodCBuZWh0ICxzbmV2ZSBlaHQgeXBvQyI6InQie1s6InRzaWwiew=="},466:{x:"Sort only the strict upper triangle in ascending row-major order.",in:"One square integer matrix A.",out:"Print the resulting matrix.",lim:"3 ≤ n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
nums = list(map(int, data[1:n * n + 1]))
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
10000 10000 -10000`,"max"],["Everything on one line","3 1 2 3 4 5 6 7 8 9",`1 2 3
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
7 8 9`,"layout"],["Text where a number should be",`3
1 2 3
4 5 6
7 8 hello`,0,"bad"],["Almost a number",`3
1 2 3
4 --4 6
7 8 9`,0,"bad"]],big:{tpl:`{n}
⟦i,{nn},-10000,10000,459,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTg1LjMsMjE2LjAsNDQxLjBbOiJ5cCIsXTkwMjAzLDkwNjcsNDM5MVs6InNwZXRzIiwiLnNldWxhdiBOIGRuYSBzZWNhbHAgTiBkbG9oIHN0c2lsIGVoVCAuc3BldHMgssJuIHNla2F0IHhpcnRhbSBlaHQgZ25pdG5pcnAgZG5hICxzbm9zaXJhcG1vYyBOIIKC4mdvbCBOIHR1b2JhIHNla2F0IG1laHQgZ25pdHJvUyAuMDU5LDQgdHNvbSB0YSAsZWxnbmFpcnQgZWh0IG5pIHNsbGVjIGZvIHJlYm11biBlaHQgc2kgMi8pMSCSiOIgbihuID0gTiI6InlodyIsIilOKE8iOiJlY2FwcyIsIilOIGdvbCBOKE8iOiJlbWl0Iiwiblwpd29yKih0bmlycCAgICBuXDphIG5pIHdvciByb2ZuXHYgPSBdaltdaVthICAgIG5cOilzZXVsYXYgLHNlY2FscChwaXogbmkgdiAsKWogLGkoIHJvZm5cKV1zZWNhbHAgbmkgaiAsaSByb2YgXWpbXWlbYVsoZGV0cm9zID0gc2V1bGF2blxdKW4gLDEgKyBpKGVnbmFyIG5pIGogcm9mICluKGVnbmFyIG5pIGkgcm9mIClqICxpKFsgPSBzZWNhbHBuXG5cXSluKGVnbmFyIG5pIGkgcm9mIF1uICogKTEgKyBpKDpuICogaVtzbXVuWyA9IGFuXCkpXTEgKyBuICogbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IHNtdW5uXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJrY2FiIHRpIHR1cCAsdGkgdHJvcyAsdHVvIGVsZ25haXJ0IGVodCBla2FUIjoidCJ7WzoidHNpbCJ7"},467:{x:"Sort only the strict lower triangle in descending row-major order.",in:"One square integer matrix A.",out:"Print the resulting matrix.",lim:"3 ≤ n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
nums = list(map(int, data[1:n * n + 1]))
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
10000 -10000 -10000`,"max"],["Everything on one line","3 1 2 3 4 5 6 7 8 9",`1 2 3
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
7 4 9`,"layout"],["Text where a number should be",`3
1 2 3
4 5 6
7 8 ?`,0,"bad"],["Almost a number",`3
1 2 3
4 5a 6
7 8 9`,0,"bad"]],big:{tpl:`{n}
⟦i,{nn},-10000,10000,460,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTIuMywzMDcuMCwzNDEuMFs6InlwIixdOTAyMDMsOTA2Nyw0MzkxWzoic3BldHMiLCIuc2V1bGF2IE4gZG5hIHNlY2FscCBOIGRsb2ggc3RzaWwgZWhUIC5zcGV0cyCywm4gc2VrYXQgeGlydGFtIGVodCBnbml0bmlycCBkbmEgLHNub3NpcmFwbW9jIE4ggoLiZ29sIE4gdHVvYmEgc2VrYXQgbWVodCBnbml0cm9TIC4wNTksNCB0c29tIHRhICxlbGduYWlydCBlaHQgbmkgc2xsZWMgZm8gcmVibXVuIGVodCBzaSAyLykxIJKI4iBuKG4gPSBOIjoieWh3IiwiKU4oTyI6ImVjYXBzIiwiKU4gZ29sIE4oTyI6ImVtaXQiLCJuXCl3b3IqKHRuaXJwICAgIG5cOmEgbmkgd29yIHJvZm5cdiA9IF1qW11pW2EgICAgblw6KXNldWxhdiAsc2VjYWxwKHBpeiBuaSB2ICwpaiAsaSggcm9mblwpZXVyVD1lc3JldmVyICxdc2VjYWxwIG5pIGogLGkgcm9mIF1qW11pW2FbKGRldHJvcyA9IHNldWxhdm5cXSlpKGVnbmFyIG5pIGogcm9mICluKGVnbmFyIG5pIGkgcm9mIClqICxpKFsgPSBzZWNhbHBuXG5cXSluKGVnbmFyIG5pIGkgcm9mIF1uICogKTEgKyBpKDpuICogaVtzbXVuWyA9IGFuXCkpXTEgKyBuICogbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IHNtdW5uXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJrY2FiIHRpIHR1cCAsdGkgdHJvcyAsdHVvIGVsZ25haXJ0IGVodCBla2FUIjoidCJ7WzoidHNpbCJ7"},468:{x:"Arrange 1, …, n² exactly once so that the sum of every row, column and both diagonals is the same.",in:"One integer n.",out:"Print any valid square, or `NONE` if impossible. Each example shows one possible output.",lim:"1 ≤ n ≤ 100.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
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

`,"1","layout"],["Text where a number should be","five",0,"bad"],["Almost a number","2.0",0,"bad"]],big:{plain:1,i:"99"},s:"fV0iOTkiLCI5NCIsIjUyIls6InBuaSIsXTAwMSwwNSw1Mls6Im4iLDA6ImZlciIsXX1dMzIuMiwyMzQuMCwyMTEuMFs6InlwIixdNTE0OTQsNTEyMjEsOTMyM1s6InNwZXRzIiwiLnNyZWJtdW4gssJuIHNkbG9oIGVyYXVxcyBlaFQgLmVjbm8gdHNvbSB0YSBkZXZvbSBkbmEgZWNubyBkZWxsaWYgc2kgc2xsZWMgssJuIGVodCBmbyBoY2FFIjoieWh3IiwiKbLCbihPIjoiZWNhcHMiLCIpssJuKE8iOiJlbWl0Iiwiblwpd29yKih0bmlycCAgICAgICAgblw6KW4oY2lnYW0gbmkgd29yIHJvZiAgICBuXDplc2xlblxlcmF1cXMgY2lnYW0gYSB0dW9odGl3IGV6aXMgeWxubyBlaHQgIyAgICAgICAgICAgICkiXEVOT04iXCh0bmlycCAgICBuXDoyID09IG4gZmluXG5cblxhIG5ydXRlciAgICBuXF1qW11pW2EgLF1qW11oICsgaVthID0gXWpbXWggKyBpW2EgLF1qW11pW2EgICAgICAgICAgICBuXDpzbm11bG9jIG5pIGogcm9mICAgICAgICBuXCkpbiAsMSArIGsgLSBuKGVnbmFyKHRzaWwgKyApKTEgKyBrICwxKGVnbmFyKHRzaWwgPSBzbm11bG9jICAgICAgICAgICAgblx0aGdpciBlaHQgb3QgZWNhbHAgZW5vIGV2b20gLHdvciBlbGRkaW0gZWh0IG5pICMgICAgICA6MiAvLyBoID09IGkgZmkgICAgICAgIG5cKSluICwxICsgayAtIG4oZWduYXIodHNpbCArICkpayhlZ25hcih0c2lsID0gc25tdWxvYyAgICAgICAgblw6KWgoZWduYXIgbmkgaSByb2YgICAgblxoICogaCAqIDMgKyBdaltdaVtzID0gXWpbXWggKyBpW2EgICAgICAgICAgICBuXGggKiBoICogMiArIF1qW11pW3MgPSBdaCArIGpbXWlbYSAgICAgICAgICAgIG5caCAqIGggKyBdaltdaVtzID0gXWggKyBqW11oICsgaVthICAgICAgICAgICAgblxdaltdaVtzID0gXWpbXWlbYSAgICAgICAgICAgIG5cOiloKGVnbmFyIG5pIGogcm9mICAgICAgICBuXDopaChlZ25hciBuaSBpIHJvZiAgICBuXF0pbihlZ25hciBuaSBfIHJvZiBuICogXTBbWyA9IGEgICAgblwpaChlcmF1cXNfZGRvID0gcyAgICBuXDQgLy8gbiAsMiAvLyBuID0gayAsaCAgICBuXC5zZXZsYWggcmV3b2wgZG5hIHJlcHB1IGVodCBmbyBzbGxlYyBlbW9zIGVnbmFoY3hlIG5laHQgLGVkaXMgeWIgZWRpcyBzZXJhdXFzIGRkbyBydW9mIDoyICsgazQgPSBuICMgICAgblxdKW4oZWduYXIgbmkgaSByb2YgXSluKGVnbmFyIG5pIGogcm9mICAgICAgICAgICAgICAgICBuXDEgKyBqICsgbiAqIGkgZXNsZSAzID09IDQgJSBqICsgNCAlIGkgcm8gNCAlIGogPT0gNCAlIGkgZmkgKWogKyBuICogaSggLSBuICogbltbIG5ydXRlciAgICAgICAgblwua2NvbGIgNCB4IDQgeXJldmUgZm8gc2xhbm9nYWlkIGVodCBubyBud29kIHRudW9jIHR1YiAsd29yIHliIHdvciBwdSB0bnVvQyAjICAgICAgICBuXDowID09IDQgJSBuIGZpICAgIG5cKW4oZXJhdXFzX2RkbyBucnV0ZXIgICAgICAgIG5cOjEgPT0gMiAlIG4gZmkgICAgblw6KW4oY2lnYW0gZmVkblxuXG5cYSBucnV0ZXIgICAgblx0aGdpciAscHUgPSBqICxpICAgICAgICBuXGogLG4gJSApMSArIGkoID0gdGhnaXIgLHB1ICAgICAgICAgICAgblw6XXRoZ2lyW11wdVthIGZpICAgICAgICBuXG4gJSApMSArIGooICxuICUgKTEgLSBpKCA9IHRoZ2lyICxwdSAgICAgICAgblx2ID0gXWpbXWlbYSAgICAgICAgblw6KTEgKyBuICogbiAsMShlZ25hciBuaSB2IHJvZiAgICBuXDIgLy8gbiAsMCA9IGogLGkgICAgblxdKW4oZWduYXIgbmkgXyByb2YgbiAqIF0wW1sgPSBhICAgIG5cIlwiXCJcLmRhZXRzbmkgbndvZCBvZyAsbmVrYXQgc2kgbGxlYyB0YWh0IGZpIDt0aGdpciBkbmEgcHUgb2cgZG5hIHdvciBwb3QgZWh0IGZvIGVsZGRpbSBlaHQgbmkgdHJhdFMiXCJcIlwgICAgblw6KW4oZXJhdXFzX2RkbyBmZWRuXG5cblwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwibiBmbyBkbmlrIGhjYWUgcm9mIGRvaHRlbSBlbk8iOiJ0IntbOiJ0c2lsIns="},469:{x:"Compute A + B.",in:"Integer n once, then n rows of A and n rows of B, each with n integers.",out:"Print the resulting matrix.",lim:"1 ≤ n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
nums = list(map(int, data[1:2 * n * n + 1]))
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
-10000`,"-20000","one"],["Everything on one line","2 1 2 3 4 1 0 0 1",`2 2
3 5`,"layout"],["One value on each line",`2
1
2
3
4
1
0
0
1`,`2 2
3 5`,"layout"],["Text where a number should be",`2
1 2
3 4
1 0
0 abc`,0,"bad"],["Almost a number",`2
1 2
3 12x
1 0
0 1`,0,"bad"]],big:{tpl:`{n}
⟦i,{nn},-10000,10000,462,{n}⟧
⟦i,{nn},-10000,10000,1462,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTQsNjM3LjAsNzgxLjBbOiJ5cCIsXTcwNDAzLDcwNzcsMjg5MVs6InNwZXRzIiwiLmVtaXQgYSB0YSB3b3IgZW5vIHNkbGl1YiB0SSAuc2xsZWMgssJuIGVodCBmbyBoY2FlIHJvZiBub2l0aWRkYSBlbk8iOiJ5aHciLCIpbihPIjoiZWNhcHMiLCIpssJuKE8iOiJlbWl0IiwiblwpXSluKGVnbmFyIG5pIGogcm9mIF1qW11pW2IgKyBdaltdaVthWyoodG5pcnAgICAgblw6KW4oZWduYXIgbmkgaSByb2ZuXG5cXTpuW3N3b3IgLF1uOltzd29yID0gYiAsYW5cXSluICogMihlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgPSBzd29yblwpKV0xICsgbiAqIG4gKiAyOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gc211bm5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInJlaHRlZ290IHNlY2lydGFtIGh0b2IgaGd1b3JodCBvRyI6InQie1s6InRzaWwiew=="},470:{x:"Compute A − B.",in:"Integer n once, then n rows of A and n rows of B, each with n integers.",out:"Print the resulting matrix.",lim:"1 ≤ n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
nums = list(map(int, data[1:2 * n * n + 1]))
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
-10000`,"0","one"],["Everything on one line","2 1 2 3 4 1 0 0 1",`0 2
3 3`,"layout"],["One value on each line",`2
1
2
3
4
1
0
0
1`,`0 2
3 3`,"layout"],["Text where a number should be",`2
1 2
3 4
1 0
0 x`,0,"bad"],["Almost a number",`2
1 2
3 3.5
1 0
0 1`,0,"bad"]],big:{tpl:`{n}
⟦i,{nn},-10000,10000,463,{n}⟧
⟦i,{nn},-10000,10000,1463,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTUxLjQsMjcuMCw1ODEuMFs6InlwIixdNzA0MDMsNzA3NywyODkxWzoic3BldHMiLCIuZW1pdCBhIHRhIHdvciBlbm8gc2RsaXViIHRJIC5zbGxlYyCywm4gZWh0IGZvIGhjYWUgcm9mIG5vaXRjYXJ0YnVzIGVuTyI6InlodyIsIiluKE8iOiJlY2FwcyIsIimywm4oTyI6ImVtaXQiLCJuXCldKW4oZWduYXIgbmkgaiByb2YgXWpbXWlbYiAtIF1qW11pW2FbKih0bmlycCAgICBuXDopbihlZ25hciBuaSBpIHJvZm5cblxdOm5bc3dvciAsXW46W3N3b3IgPSBiICxhblxdKW4gKiAyKGVnbmFyIG5pIGkgcm9mIF1uICogKTEgKyBpKDpuICogaVtzbXVuWyA9IHN3b3JuXCkpXTEgKyBuICogbiAqIDI6MVthdGFkICx0bmkocGFtKHRzaWwgPSBzbXVublwpXTBbYXRhZCh0bmkgPSBublwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwicmVodGVnb3Qgc2VjaXJ0YW0gaHRvYiBoZ3Vvcmh0IG9HIjoidCJ7WzoidHNpbCJ7"},471:{x:"Compute AB.",in:"Integer n once, then n rows of A and n rows of B, each with n integers.",out:"Print the resulting matrix.",lim:"1 ≤ n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
nums = list(map(int, data[1:2 * n * n + 1]))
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
-10000`,"100000000","one"],["Everything on one line","2 1 2 3 4 1 0 0 1",`1 2
3 4`,"layout"],["One value on each line",`2
1
2
3
4
1
0
0
1`,`1 2
3 4`,"layout"],["Text where a number should be",`2
1 2
3 4
1 0
0 two`,0,"bad"],["Almost a number",`2
1 2
3 1O
1 0
0 1`,0,"bad"]],big:{tpl:`{n}
⟦i,{nn},-10000,10000,464,{n}⟧
⟦i,{nn},-10000,10000,1464,{n}⟧`,n:50},s:"fV0wNSw1MiwzMVs6Im4iLDA6ImZlciIsXX1dMzQuNywxLjEsMi4wWzoieXAiLF04NTc3NTIsODUyMzMsNDc5NFs6InNwZXRzIiwiLm5pYWdhIEIgZm8gc2VpcnRuZSCywm4gZWh0IHNkbG9oIHNubXVsb2MgZm8gdHNpbCBlaFQgLjAwMSA9IG4gcm9mIG5vaWxsaW0gYSA6c25vaXRhY2lscGl0bHVtIG4gc2VrYXQgdGN1ZG9ycCBlaHQgZm8gc2VpcnRuZSCywm4gZWh0IGZvIGhjYUUiOiJ5aHciLCIpssJuKE8iOiJlY2FwcyIsIimzwm4oTyI6ImVtaXQiLCJuXCldc25tdWxvYyBuaSBubXVsb2Mgcm9mICkpbm11bG9jICx3b3IocGl6IG5pIHkgLHggcm9mIHkgKiB4KG11c1sqKHRuaXJwICAgIG5cOmEgbmkgd29yIHJvZm5cQiBmbyBzbm11bG9jIGVodCAjICAgICAgKSliKihwaXoodHNpbCA9IHNubXVsb2NuXG5cXTpuW3N3b3IgLF1uOltzd29yID0gYiAsYW5cXSluICogMihlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgPSBzd29yblwpKV0xICsgbiAqIG4gKiAyOjFbYXRhZCAsdG5pKHBhbSh0c2lsID0gc211bm5cKV0wW2F0YWQodG5pID0gbm5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsIkIgZm8gc25tdWxvYyBzZW1pdCBBIGZvIHN3b1IiOiJ0IntbOiJ0c2lsIns="},472:{x:"Compute A⁻¹ if it exists.",in:"One square integer matrix A.",out:"Print the inverse, or `NONE` for a singular matrix.",lim:"1 ≤ n ≤ 25, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
nums = list(map(int, data[1:n * n + 1]))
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
7 8 9`,"NONE","other"],["Everything on one line","2 1 2 2 4","NONE","layout"],["One value on each line",`2
1
2
2
4`,"NONE","layout"],["Text where a number should be",`2
1 2
2 hello`,0,"bad"],["Almost a number",`2
1 --4
2 4`,0,"bad"]],big:{tpl:`{n}
⟦i,{nn},-10000,10000,465,{n}⟧`,n:25},s:"fV01MiwzMSw2WzoibiIsMDoiZmVyIixdfV0xMy45LDgxOS4wLDI2OTAuMFs6InlwIixdNjM2NDMsMDgzNSwzODZbOiJzcGV0cyIsIi5zcmVibXVuILLCbjIgc2Rsb2ggZWxiYXQgZWhUIC44MTEgZG5veWViIHJldmVuIGRuYSAsc3RpZ2lkIDYwMSB0dW9iYSBvdCB3b3JnIHllaHQgNTIgPSBuIHJvZiA7dG9ubmFjIHN0YW9sZiBoY2lodyAscmFsdWduaXMgc2kgeGlydGFtIGVodCByZWh0ZWh3IHlsdGNheGUgZWRpY2VkIHNyZWJtdW4gZWxvaFcgLjUyID0gbiByb2YgMDAwLDEzICxzcGV0cyCzwm4yIHR1b2JhIDpzcmVibXVuIG4yIGZvIHN3b3IgMSCSiOIgbiBzZWduYWhjIHRpIHNubXVsb2MgbiBlaHQgZm8gaGNhZSByb0YiOiJ5aHciLCIpssJuKE8iOiJlY2FwcyIsIimzwm4oTyI6ImVtaXQiLCJuXCldXTpuW11pW3N3b3IgbmkgeCByb2YgXWlbXWlbc3dvciAvIHhbKih0bmlycCAgICAgICAgblw6KW4oZWduYXIgbmkgaSByb2YgICAgblw6ZXNsZW5cKSJcRU5PTiJcKHRuaXJwICAgIG5cOnJhbHVnbmlzIGZpblx0b3ZpcCA9IHRzYWwgICAgblxdKV1jW3N3b3IgLF1pW3N3b3IocGl6IG5pIHkgLHggcm9mIHRzYWwgLy8gKXkgKiBmIC0geCAqIHRvdmlwKFsgPSBdaVtzd29yICAgICAgICAgICAgblxdY1tdaVtzd29yID0gZiAgICAgICAgICAgIG5cOmMgPSEgaSBmaSAgICAgICAgblw6KW4oZWduYXIgbmkgaSByb2YgICAgblxdY1tdY1tzd29yID0gdG92aXAgICAgblxdY1tzd29yICxdcFtzd29yID0gXXBbc3dvciAsXWNbc3dvciAgICBuXGthZXJiICAgICAgICBuXDAgc2kgdG5hbmltcmV0ZWQgZWh0IDpubXVsb2Mgc2lodCBuaSB0b3ZpcCBvbiAjICAgICAgZXVyVCA9IHJhbHVnbmlzICAgICAgICBuXDplbm9OIHNpIHAgZmkgICAgblwpZW5vTiAsKTAgPSEgXWNbXWlbc3dvciBmaSApbiAsYyhlZ25hciBuaSBpIHJvZiBpKCh0eGVuID0gcCAgICBuXDopbihlZ25hciBuaSBjIHJvZm5cZXNsYUYgPSByYWx1Z25pc25cMSA9IHRzYWxuXF0pbihlZ25hciBuaSBpIHJvZiBdKW4oZWduYXIgbmkgaiByb2YgMCBlc2xlIGogPT0gaSBmaSAxWyArIF1pW2FbID0gc3dvcm5cLmduaWRudW9yIG9uIHNpIGVyZWh0IG9zICx0Y2F4ZSBlcmEgd29sZWIgc25vaXNpdmlkIGxsQSAuZXNyZXZuaSBlaHQgc2VtaXQgZCBvdG5pIHl0aXRuZWRpIGVodCBucnV0ICNuXHl0aXRuZWRpIGVodCBzZW1pdCBkIG90bmkgQSBucnV0IHRhaHQgc25vaXRhcmVwbyB3b1IgLkEgb3QgdHhlbiB4aXJ0YW0geXRpdG5lZGkgZWh0IGV0aXJXICNuXG5cXSluKGVnbmFyIG5pIGkgcm9mIF1uICogKTEgKyBpKDpuICogaVtzbXVuWyA9IGFuXCkpXTEgKyBuICogbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IHNtdW5uXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJzbm9pdGNhcmYgdHVvaHRpdyBub2l0YW5pbWlsZSBuYWRyb0qTgOJzc3VhRyI6InQie1s6InRzaWwiew=="},473:{x:"Compute det(A).",in:"One square integer matrix A.",out:"Print one integer.",lim:"1 ≤ n ≤ 25, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
nums = list(map(int, data[1:n * n + 1]))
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
7 8 9`,"0","other"],["Everything on one line","2 1 2 2 4","0","layout"],["One value on each line",`2
1
2
2
4`,"0","layout"],["Text where a number should be",`2
1 2
2 ?`,0,"bad"],["Almost a number",`2
1 5a
2 4`,0,"bad"]],big:{tpl:`{n}
⟦i,{nn},-10000,10000,466,{n}⟧`,n:25},s:"fV01MiwzMSw2WzoibiIsMDoiZmVyIixdfV02OC4xLDkwMi4wLDcyMjAuMFs6InlwIixdNDMyMTEsODM3MSwzMzJbOiJzcGV0cyIsIi5zcGV0cyAhbiBla2F0IGRsdW93IHdvciBhIGdub2xhIGduaWRuYXB4RSAuODExIG5haHQgZXJvbSByZXZlbiBkbmEgLDUyID0gbiByb2Ygc3RpZ2lkIDYwMSB0dW9iYSA6ZWIgbmFjIHRuYW5pbXJldGVkIGEgc2EgbGxhbXMgc2EgZG5hIGVsb2h3IHJlYm11biB5cmV2ZSBzcGVlayBlcm9mZWIgdG92aXAgZWh0IHliIGduaWRpdmlEIC41MiA9IG4gcm9mIDAwMiw1ICxzcGV0cyAzL7PCbiB0dW9iQSI6InlodyIsIikxKE8iOiJlY2FwcyIsIimzwm4oTyI6ImVtaXQiLCJuXCl0c2FsICogbmdpcyh0bmlycG5cXWNbXWNbYSA9IHRzYWwgICAgblx0Y2F4ZSBzaSBub2lzaXZpZCBzaWh0ICMgICB0c2FsIC8vICldaltdY1thICogXWNbXWlbYSAtIF1qW11pW2EgKiBdY1tdY1thKCA9IF1qW11pW2EgICAgICAgICAgICBuXDopbiAsMSArIGMoZWduYXIgbmkgaiByb2YgICAgICAgIG5cOiluICwxICsgYyhlZ25hciBuaSBpIHJvZiAgICBuXG5naXMgZWh0IHNlZ25haGMgc3dvciBvd3QgZ25pZ25haGN4ZSAjICAgICAgICAgbmdpcy0gPSBuZ2lzICAgICAgICBuXF1jW2EgLF1wW2EgPSBdcFthICxdY1thICAgICAgICBuXDpjID0hIHAgZmkgICAgblxrYWVyYiAgICAgICAgblwwID0gdHNhbCA9IG5naXMgICAgICAgIG5cMCBzaSB0bmFuaW1yZXRlZCBlaHQgOnRvdmlwIGEgdHVvaHRpdyBubXVsb2MgYSAjICAgICAgICAgICAgOmVub04gc2kgcCBmaSAgICBuXCllbm9OICwpMCA9ISBdY1tdaVthIGZpICluICxjKGVnbmFyIG5pIGkgcm9mIGkoKHR4ZW4gPSBwICAgIG5cOiluKGVnbmFyIG5pIGMgcm9mblwxID0gdHNhbG5cMSA9IG5naXNuXG5cXSluKGVnbmFyIG5pIGkgcm9mIF1uICogKTEgKyBpKDpuICogaVtzbXVuWyA9IGFuXCkpXTEgKyBuICogbjoxW2F0YWQgLHRuaShwYW0odHNpbCA9IHNtdW5uXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJzcmVibXVuIGVsb2h3IGh0aXcgbm9pdGFuaW1pbGUgJ3NzaWVyYUIiOiJ0IntbOiJ0c2lsIns="},474:{x:"Arrange 1, …, n² exactly once so that the sum of every row, column and both diagonals is the same.",in:"One integer n.",out:"Print any valid square, or `NONE` if impossible. Each example shows one possible output.",lim:"1 ≤ n ≤ 100.",rd:`import sys

data = sys.stdin.read().split()
n = int(data[0])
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
4 9 2`,"layout"],["Text where a number should be","five",0,"bad"],["Almost a number","2.0",0,"bad"]],big:{plain:1,i:"99"},s:"fV0iOTkiLCI5NCIsIjUyIls6InBuaSIsXTAwMSwwNSw1Mls6Im4iLDA6ImZlciIsXX1dOC4xLDc5My4wLDkwMS4wWzoieXAiLF01MTQ5NCw1MTIyMSw5MzIzWzoic3BldHMiLCIuc3JlYm11biCywm4gc2Rsb2ggZXJhdXFzIGVoVCAuZWNubyB0c29tIHRhIGRldm9tIGRuYSBlY25vIGRlbGxpZiBzaSBzbGxlYyCywm4gZWh0IGZvIGhjYUUiOiJ5aHciLCIpssJuKE8iOiJlY2FwcyIsIimywm4oTyI6ImVtaXQiLCJuXCl3b3IqKHRuaXJwICAgICAgICBuXDopbihjaWdhbSBuaSB3b3Igcm9mICAgIG5cOmVzbGVuXGVyYXVxcyBjaWdhbSBhIHR1b2h0aXcgZXppcyB5bG5vIGVodCAjICAgICAgICAgICAgKSJcRU5PTiJcKHRuaXJwICAgIG5cOjIgPT0gbiBmaW5cblxuXGEgbnJ1dGVyICAgIG5cXWpbXWlbYSAsXWpbXWggKyBpW2EgPSBdaltdaCArIGlbYSAsXWpbXWlbYSAgICAgICAgICAgIG5cOnNubXVsb2MgbmkgaiByb2YgICAgICAgIG5cKSluICwxICsgayAtIG4oZWduYXIodHNpbCArICkpMSArIGsgLDEoZWduYXIodHNpbCA9IHNubXVsb2MgICAgICAgICAgICBuXHRoZ2lyIGVodCBvdCBlY2FscCBlbm8gZXZvbSAsd29yIGVsZGRpbSBlaHQgbmkgIyAgICAgIDoyIC8vIGggPT0gaSBmaSAgICAgICAgblwpKW4gLDEgKyBrIC0gbihlZ25hcih0c2lsICsgKSlrKGVnbmFyKHRzaWwgPSBzbm11bG9jICAgICAgICBuXDopaChlZ25hciBuaSBpIHJvZiAgICBuXGggKiBoICogMyArIF1qW11pW3MgPSBdaltdaCArIGlbYSAgICAgICAgICAgIG5caCAqIGggKiAyICsgXWpbXWlbcyA9IF1oICsgaltdaVthICAgICAgICAgICAgblxoICogaCArIF1qW11pW3MgPSBdaCArIGpbXWggKyBpW2EgICAgICAgICAgICBuXF1qW11pW3MgPSBdaltdaVthICAgICAgICAgICAgblw6KWgoZWduYXIgbmkgaiByb2YgICAgICAgIG5cOiloKGVnbmFyIG5pIGkgcm9mICAgIG5cXSluKGVnbmFyIG5pIF8gcm9mIG4gKiBdMFtbID0gYSAgICBuXCloKGVyYXVxc19kZG8gPSBzICAgIG5cNCAvLyBuICwyIC8vIG4gPSBrICxoICAgIG5cLnNldmxhaCByZXdvbCBkbmEgcmVwcHUgZWh0IGZvIHNsbGVjIGVtb3MgZWduYWhjeGUgbmVodCAsZWRpcyB5YiBlZGlzIHNlcmF1cXMgZGRvIHJ1b2YgOjIgKyBrNCA9IG4gIyAgICBuXF0pbihlZ25hciBuaSBpIHJvZiBdKW4oZWduYXIgbmkgaiByb2YgICAgICAgICAgICAgICAgIG5cMSArIGogKyBuICogaSBlc2xlIDMgPT0gNCAlIGogKyA0ICUgaSBybyA0ICUgaiA9PSA0ICUgaSBmaSApaiArIG4gKiBpKCAtIG4gKiBuW1sgbnJ1dGVyICAgICAgICBuXC5rY29sYiA0IHggNCB5cmV2ZSBmbyBzbGFub2dhaWQgZWh0IG5vIG53b2QgdG51b2MgdHViICx3b3IgeWIgd29yIHB1IHRudW9DICMgICAgICAgIG5cOjAgPT0gNCAlIG4gZmkgICAgblwpbihlcmF1cXNfZGRvIG5ydXRlciAgICAgICAgblw6MSA9PSAyICUgbiBmaSAgICBuXDopbihjaWdhbSBmZWRuXG5cblxhIG5ydXRlciAgICBuXHRoZ2lyICxwdSA9IGogLGkgICAgICAgIG5caiAsbiAlICkxICsgaSggPSB0aGdpciAscHUgICAgICAgICAgICBuXDpddGhnaXJbXXB1W2EgZmkgICAgICAgIG5cbiAlICkxICsgaiggLG4gJSApMSAtIGkoID0gdGhnaXIgLHB1ICAgICAgICBuXHYgPSBdaltdaVthICAgICAgICBuXDopMSArIG4gKiBuICwxKGVnbmFyIG5pIHYgcm9mICAgIG5cMiAvLyBuICwwID0gaiAsaSAgICBuXF0pbihlZ25hciBuaSBfIHJvZiBuICogXTBbWyA9IGEgICAgblwiXCJcIlwuZGFldHNuaSBud29kIG9nICxuZWthdCBzaSBsbGVjIHRhaHQgZmkgO3RoZ2lyIGRuYSBwdSBvZyBkbmEgd29yIHBvdCBlaHQgZm8gZWxkZGltIGVodCBuaSB0cmF0UyJcIlwiXCAgICBuXDopbihlcmF1cXNfZGRvIGZlZG5cblxuXCldMFthdGFkKHRuaSA9IG5uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJuIGZvIGRuaWsgaGNhZSByb2YgZG9odGVtIGVuTyI6InQie1s6InRzaWwiew=="}};
