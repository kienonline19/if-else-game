EX_BODY[6]={311:{x:"Read the matrix in row order.",in:"One integer matrix A.",out:"Print the rows unchanged.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,t:[["A single cell belongs to one row and one column",`1 1
0`,"0"],["Only one row, with no cells above or below",`1 3
3 1 -2`,"3 1 -2"],["The row and column counts differ",`2 3
2 -3 2
0 4 -1`,`2 -3 2
0 4 -1`],["One positive entry",`1 1
1`,"1"],["One negative entry",`1 1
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
-8`,"one"],["Everything on one line","2 3 2 -3 2 0 4 -1",`2 -3 2
0 4 -1`,"layout"],["One value on each line",`2
3
2
-3
2
0
4
-1`,`2 -3 2
0 4 -1`,"layout"],["Text where a number should be",`2 3
2 -3 2
0 4 ?`,0,"bad"],["Almost a number",`2 3
2 -3 5a
0 4 -1`,0,"bad"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,304,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTg1LjEsOTczLjAsNDU5MC4wWzoieXAiLF02MDMwMSw2NTYyLDYwN1s6InNwZXRzIiwiLmxsYSBtZWh0IHNkbG9oIHN3b3IgZm8gdHNpbCBlaFQgLnNsbGVjIG4gt8IgbSBlaHQgZm8gaGNhZSByb2YgcGV0cyBlbm8gZWthdCBnbml0bmlycCBkbmEgZ25pZGFlUiI6InlodyIsIiluILfCIG0oTyI6ImVjYXBzIiwiKW4gt8IgbShPIjoiZW1pdCIsIm5cKXdvcioodG5pcnAgICAgblw6YSBuaSB3b3Igcm9mblxuXF0pbShlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgPSBhblwpKV0yICsgbiAqIG06MlthdGFkICx0bmkocGFtKHRzaWwgPSBzbXVublwpXTFbYXRhZCh0bmkgLCldMFthdGFkKHRuaSA9IG4gLG1uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJ0c2lsIGEgbmkgc3dvciBlaHQgZXJvdFMiOiJ0IntbOiJ0c2lsIns="},312:{x:"Read the matrix in row order.",in:"One decimal matrix A.",out:"Print the rows unchanged.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(float, data[2:m * n + 2]))
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,real:1e-6,t:[["One zero entry",`1 1
0`,"0"],["No entry is zero or positive",`1 3
-1.5 -2 -1.5`,"-1.5 -2 -1.5"],["Positive and negative values occur together",`2 3
2.5 0 -1
1 -3.5 2.5`,`2.5 0 -1
1 -3.5 2.5`],["One positive entry",`1 1
1`,"1"],["One negative entry",`1 1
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
-2 1`],["Includes 0.5 and −0.5",`2 2
0.5 -0.5
1.49 -1.51`,`0.5 -0.5
1.49 -1.51`],["Two rows of primes",`2 3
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
-7.5 -1 -8`,`-4 -9 -2
-7.5 -1 -8`,"neg"],["Every value is the largest allowed",`2 3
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
-10000 10000 -10000`,"max"],["Values very close to zero",`2 2
0.01 -0.01
0 0.02`,`0.01 -0.01
0 0.02`,"min"],["A single cell",`1 1
-10000`,"-10000","one"],["A single row",`1 5
3 -1 4 -1 5`,"3 -1 4 -1 5","one"],["A single column",`4 1
2
-7
1
-8`,`2
-7
1
-8`,"one"],["Everything on one line","2 3 2.5 0 -1 1 -3.5 2.5",`2.5 0 -1
1 -3.5 2.5`,"layout"],["One value on each line",`2
3
2.5
0
-1
1
-3.5
2.5`,`2.5 0 -1
1 -3.5 2.5`,"layout"],["Text where a number should be",`2 3
2.5 0 -1
1 -3.5 ten`,0,"bad"],["Almost a number",`2 3
2.5 0 0.5.
1 -3.5 2.5`,0,"bad"]],big:{tpl:`{n} {n}
⟦d,{nn},-10000,10000,305,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTYuNCw1MjguMCw0MDIuMFs6InlwIixdNjAzMDEsNjU2Miw2MDdbOiJzcGV0cyIsIi5sbGEgbWVodCBzZGxvaCBzd29yIGZvIHRzaWwgZWhUIC5zbGxlYyBuILfCIG0gZWh0IGZvIGhjYWUgcm9mIHBldHMgZW5vIGVrYXQgZ25pdG5pcnAgZG5hIGduaWRhZVIiOiJ5aHciLCIpbiC3wiBtKE8iOiJlY2FwcyIsIiluILfCIG0oTyI6ImVtaXQiLCJuXCl3b3IqKHRuaXJwICAgIG5cOmEgbmkgd29yIHJvZm5cblxdKW0oZWduYXIgbmkgaSByb2YgXW4gKiApMSArIGkoOm4gKiBpW3NtdW5bID0gYW5cKSldMiArIG4gKiBtOjJbYXRhZCAsdGFvbGYocGFtKHRzaWwgPSBzbXVublwpXTFbYXRhZCh0bmkgLCldMFthdGFkKHRuaSA9IG4gLG1uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJ0c2lsIGEgbmkgc3dvciBlaHQgZXJvdFMiOiJ0IntbOiJ0c2lsIns="},313:{x:"Write the matrix in row order.",in:"One integer matrix A.",out:"Print the rows unchanged.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,t:[["A single cell belongs to one row and one column",`1 1
0`,"0"],["Only one row, with no cells above or below",`1 3
3 1 -2`,"3 1 -2"],["The row and column counts differ",`2 3
2 -3 2
0 4 -1`,`2 -3 2
0 4 -1`],["One positive entry",`1 1
1`,"1"],["One negative entry",`1 1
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
-8`,"one"],["Everything on one line","2 3 2 -3 2 0 4 -1",`2 -3 2
0 4 -1`,"layout"],["One value on each line",`2
3
2
-3
2
0
4
-1`,`2 -3 2
0 4 -1`,"layout"],["Text where a number should be",`2 3
2 -3 2
0 4 abc`,0,"bad"],["Almost a number",`2 3
2 -3 12x
0 4 -1`,0,"bad"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,306,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTM2LjEsNzczLjAsMTU5MC4wWzoieXAiLF02MDMwMSw2NTYyLDYwN1s6InNwZXRzIiwiLmxsYSBtZWh0IHNkbG9oIHN3b3IgZm8gdHNpbCBlaFQgLnNsbGVjIG4gt8IgbSBlaHQgZm8gaGNhZSByb2YgcGV0cyBlbm8gZWthdCBnbml0bmlycCBkbmEgZ25pZGFlUiI6InlodyIsIiluILfCIG0oTyI6ImVjYXBzIiwiKW4gt8IgbShPIjoiZW1pdCIsIm5cKXdvcioodG5pcnAgICAgblw6YSBuaSB3b3Igcm9mblxuXF0pbShlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgPSBhblwpKV0yICsgbiAqIG06MlthdGFkICx0bmkocGFtKHRzaWwgPSBzbXVublwpXTFbYXRhZCh0bmkgLCldMFthdGFkKHRuaSA9IG4gLG1uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJ0c2lsIGEgbmkgc3dvciBlaHQgZXJvdFMiOiJ0IntbOiJ0c2lsIns="},314:{x:"Write the matrix in row order.",in:"One decimal matrix A.",out:"Print the rows unchanged.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(float, data[2:m * n + 2]))
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,real:1e-6,t:[["One zero entry",`1 1
0`,"0"],["No entry is zero or positive",`1 3
-1.5 -2 -1.5`,"-1.5 -2 -1.5"],["Positive and negative values occur together",`2 3
2.5 0 -1
1 -3.5 2.5`,`2.5 0 -1
1 -3.5 2.5`],["One positive entry",`1 1
1`,"1"],["One negative entry",`1 1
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
-2 1`],["Includes 0.5 and −0.5",`2 2
0.5 -0.5
1.49 -1.51`,`0.5 -0.5
1.49 -1.51`],["Two rows of primes",`2 3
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
-7.5 -1 -8`,`-4 -9 -2
-7.5 -1 -8`,"neg"],["Every value is the largest allowed",`2 3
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
-10000 10000 -10000`,"max"],["Values very close to zero",`2 2
0.01 -0.01
0 0.02`,`0.01 -0.01
0 0.02`,"min"],["A single cell",`1 1
-10000`,"-10000","one"],["A single row",`1 5
3 -1 4 -1 5`,"3 -1 4 -1 5","one"],["A single column",`4 1
2
-7
1
-8`,`2
-7
1
-8`,"one"],["Everything on one line","2 3 2.5 0 -1 1 -3.5 2.5",`2.5 0 -1
1 -3.5 2.5`,"layout"],["One value on each line",`2
3
2.5
0
-1
1
-3.5
2.5`,`2.5 0 -1
1 -3.5 2.5`,"layout"],["Text where a number should be",`2 3
2.5 0 -1
1 -3.5 x`,0,"bad"],["Almost a number",`2 3
2.5 0 2,5
1 -3.5 2.5`,0,"bad"]],big:{tpl:`{n} {n}
⟦d,{nn},-10000,10000,307,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTU3LjMsNTguMCw1MDIuMFs6InlwIixdNjAzMDEsNjU2Miw2MDdbOiJzcGV0cyIsIi5sbGEgbWVodCBzZGxvaCBzd29yIGZvIHRzaWwgZWhUIC5zbGxlYyBuILfCIG0gZWh0IGZvIGhjYWUgcm9mIHBldHMgZW5vIGVrYXQgZ25pdG5pcnAgZG5hIGduaWRhZVIiOiJ5aHciLCIpbiC3wiBtKE8iOiJlY2FwcyIsIiluILfCIG0oTyI6ImVtaXQiLCJuXCl3b3IqKHRuaXJwICAgIG5cOmEgbmkgd29yIHJvZm5cblxdKW0oZWduYXIgbmkgaSByb2YgXW4gKiApMSArIGkoOm4gKiBpW3NtdW5bID0gYW5cKSldMiArIG4gKiBtOjJbYXRhZCAsdGFvbGYocGFtKHRzaWwgPSBzbXVublwpXTFbYXRhZCh0bmkgLCldMFthdGFkKHRuaSA9IG4gLG1uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJ0c2lsIGEgbmkgc3dvciBlaHQgZXJvdFMiOiJ0IntbOiJ0c2lsIns="},315:{x:"Find the largest entry.",in:"One decimal matrix A.",out:"Print the value.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(float, data[2:m * n + 2]))
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,real:1e-6,t:[["One zero entry",`1 1
0`,"0"],["No entry is zero or positive",`1 3
-1.5 -2 -1.5`,"-1.5"],["Positive and negative values occur together",`2 3
2.5 0 -1
1 -3.5 2.5`,"2.5"],["One positive entry",`1 1
1`,"1"],["One negative entry",`1 1
-1`,"-1"],["All cells are zero",`2 2
0 0
0 0`,"0"],["Only one column, with no horizontal neighbors",`3 1
1
2
3`,"3"],["One descending row",`1 4
4 3 2 1`,"4"],["Symmetric mixed signs",`2 2
1 -2
-2 1`,"1"],["Includes 0.5 and −0.5",`2 2
0.5 -0.5
1.49 -1.51`,"1.49"],["Two rows of primes",`2 3
2 3 5
7 11 13`,"13"],["All row, column and main diagonal sums match",`3 3
8 1 6
3 5 7
4 9 2`,"9"],["Both value limits occur in the matrix",`2 2
-10000 10000
10000 -10000`,"10000"],["Tied interior maxima and equal corners",`3 4
9 -2 9 0
-1 10 10 -1
9 1 0 9`,"10"],["Every value is negative",`2 3
-4 -9 -2
-7.5 -1 -8`,"-1","neg"],["Every value is the largest allowed",`2 3
10000 10000 10000
10000 10000 10000`,"10000","max"],["Every value is the smallest allowed",`3 2
-10000 -10000
-10000 -10000
-10000 -10000`,"-10000","min"],["Largest and smallest values mixed",`2 3
10000 -10000 10000
-10000 10000 -10000`,"10000","max"],["Values very close to zero",`2 2
0.01 -0.01
0 0.02`,"0.02","min"],["A single cell",`1 1
-10000`,"-10000","one"],["A single row",`1 5
3 -1 4 -1 5`,"5","one"],["A single column",`4 1
2
-7
1
-8`,"2","one"],["Everything on one line","2 3 2.5 0 -1 1 -3.5 2.5","2.5","layout"],["One value on each line",`2
3
2.5
0
-1
1
-3.5
2.5`,"2.5","layout"],["Text where a number should be",`2 3
2.5 0 -1
1 -3.5 two`,0,"bad"],["Almost a number",`2 3
2.5 0 4..5
1 -3.5 2.5`,0,"bad"]],big:{tpl:`{n} {n}
⟦d,{nn},-10000,10000,308,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTIyLjEsODkyLjAsMzU3MC4wWzoieXAiLF04MTMwMyw4NjY3LDU2OTFbOiJzcGV0cyIsIi5zcmVibXVuIHdlZiBhIHlsbm8gc3BlZWsgdGkgLHhpcnRhbSBlaHQgc2VkaXNlQiAuaGNhZSByb2Ygc25vaXRhcmVwbyBmbyByZWJtdW4gZGV4aWYgYSBodGl3ICxlY25vIHNsbGVjIG4gt8IgbSBlaHQgZm8gaGNhZSBzdGlzaXYgdEkiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpbiC3wiBtKE8iOiJlbWl0IiwiblwpdHNlYih0bmlycG5cdiA9IHRzZWIgICAgICAgICAgICBuXDp0c2ViID4gdiBmaSAgICAgICAgblw6d29yIG5pIHYgcm9mICAgIG5cOmEgbmkgd29yIHJvZm5cXTBbXTBbYSA9IHRzZWJuXG5cXSltKGVnbmFyIG5pIGkgcm9mIF1uICogKTEgKyBpKDpuICogaVtzbXVuWyA9IGFuXCkpXTIgKyBuICogbToyW2F0YWQgLHRhb2xmKHBhbSh0c2lsID0gc211bm5cKV0xW2F0YWQodG5pICwpXTBbYXRhZCh0bmkgPSBuICxtblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwicmFmIG9zIHRzZWdyYWwgZWh0IHBlZUsiOiJ0IntbOiJ0c2lsIns="},316:{x:"Does any even entry fall strictly below 2015?",in:"One integer matrix A.",out:"Print 1 for yes and 0 for no.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,t:[["Above limit",`1 1
2016`,"0"],["Below limit",`2 2
2014 2015
2015 2017`,"1"],["Nonpositive",`2 2
0 -1
-2 9`,"1"],["One positive entry",`1 1
1`,"0"],["One negative entry",`1 1
-1`,"0"],["Around the cutoff",`2 2
2014 2015
2016 2017`,"1"],["Only one column, with no horizontal neighbors",`3 1
1
2
3`,"1"],["One descending row",`1 4
4 3 2 1`,"1"],["Symmetric mixed signs",`2 2
1 -2
-2 1`,"1"],["Several perfect numbers",`2 2
6 28
496 0`,"1"],["Two rows of primes",`2 3
2 3 5
7 11 13`,"1"],["All row, column and main diagonal sums match",`3 3
8 1 6
3 5 7
4 9 2`,"1"],["Both value limits occur in the matrix",`2 2
-10000 10000
10000 -10000`,"1"],["Tied interior maxima and equal corners",`3 4
9 -2 9 0
-1 10 10 -1
9 1 0 9`,"1"],["Every value is negative",`2 3
-4 -9 -2
-7 -1 -8`,"1","neg"],["Every value is the largest allowed",`2 3
10000 10000 10000
10000 10000 10000`,"0","max"],["Every value is the smallest allowed",`3 2
-10000 -10000
-10000 -10000
-10000 -10000`,"1","min"],["Largest and smallest values mixed",`2 3
10000 -10000 10000
-10000 10000 -10000`,"1","max"],["A single cell",`1 1
-10000`,"1","one"],["A single row",`1 5
3 -1 4 -1 5`,"1","one"],["A single column",`4 1
2
-7
1
-8`,"1","one"],["Everything on one line","2 2 0 -1 -2 9","1","layout"],["One value on each line",`2
2
0
-1
-2
9`,"1","layout"],["Text where a number should be",`2 2
0 -1
-2 hello`,0,"bad"],["Almost a number",`2 2
0 --4
-2 9`,0,"bad"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,309,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTYxNi4wLDg1MS4wLDU2MzAuMFs6InlwIixdMTIxMDEsMTc1MiwxNzZbOiJzcGV0cyIsIi5zcmVibXVuIHdlZiBhIHlsbm8gc3BlZWsgdGkgLHhpcnRhbSBlaHQgc2VkaXNlQiAuaGN0YW0gdHNyaWYgZWh0IHRhIHNwb3RzIGRuYSBlY25vIHRzb20gdGEgc2xsZWMgbiC3wiBtIGVodCBmbyBoY2FlIHN0aXNpdiB0SSI6InlodyIsIikxKE8iOiJlY2FwcyIsIiluILfCIG0oTyI6ImVtaXQiLCJuXCkpKGhjcmFlcyh0bmlycG5cblxuXDAgbnJ1dGVyICAgIG5cZWNubyB0YSBwb3RzICMgICAgIDEgbnJ1dGVyICAgICAgICAgICAgICAgIG5cOjUxMDIgPCB2IGRuYSAwID09IDIgJSB2IGZpICAgICAgICAgICAgblw6d29yIG5pIHYgcm9mICAgICAgICBuXDphIG5pIHdvciByb2YgICAgblw6KShoY3JhZXMgZmVkblxuXG5cXSltKGVnbmFyIG5pIGkgcm9mIF1uICogKTEgKyBpKDpuICogaVtzbXVuWyA9IGFuXCkpXTIgKyBuICogbToyW2F0YWQgLHRuaShwYW0odHNpbCA9IHNtdW5uXCldMVthdGFkKHRuaSAsKV0wW2F0YWQodG5pID0gbiAsbW5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsImhjdGFtIHRzcmlmIGVodCB0YSBwb3RTIjoidCJ7WzoidHNpbCJ7"},317:{x:"Count all prime entries.",in:"One integer matrix A.",out:"Print the count.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,t:[["No prime appears in the input",`1 1
1`,"0"],["Repeated prime",`1 2
2 2`,"2"],["Mixed values",`2 3
9 3 4
7 11 -5`,"3"],["One negative entry",`1 1
-1`,"0"],["All cells are zero",`2 2
0 0
0 0`,"0"],["Only one column, with no horizontal neighbors",`3 1
1
2
3`,"2"],["One descending row",`1 4
4 3 2 1`,"2"],["Symmetric mixed signs",`2 2
1 -2
-2 1`,"0"],["Several perfect numbers",`2 2
6 28
496 0`,"0"],["Two rows of primes",`2 3
2 3 5
7 11 13`,"6"],["All row, column and main diagonal sums match",`3 3
8 1 6
3 5 7
4 9 2`,"4"],["Both value limits occur in the matrix",`2 2
-10000 10000
10000 -10000`,"0"],["Every value is negative",`2 3
-4 -9 -2
-7 -1 -8`,"0","neg"],["Every value is the largest allowed",`2 3
10000 10000 10000
10000 10000 10000`,"0","max"],["Every value is the smallest allowed",`3 2
-10000 -10000
-10000 -10000
-10000 -10000`,"0","min"],["Largest and smallest values mixed",`2 3
10000 -10000 10000
-10000 10000 -10000`,"0","max"],["A single cell",`1 1
-10000`,"0","one"],["A single row",`1 5
3 -1 4 -1 5`,"2","one"],["A single column",`4 1
2
-7
1
-8`,"1","one"],["Everything on one line","2 3 9 3 4 7 11 -5","3","layout"],["One value on each line",`2
3
9
3
4
7
11
-5`,"3","layout"],["Text where a number should be",`2 3
9 3 4
7 11 ?`,0,"bad"],["Almost a number",`2 3
9 3 5a
7 11 -5`,0,"bad"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,310,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwxOiJmZXIiLF19XTQ2LjEsODgzLjAsNjUxLjBbOiJ5cCIsXTg0MjE0LDg5NTAxLDI2ODJbOiJzcGV0cyIsIi5zZXVsYXYgMSArIFYgc2Rsb2ggZXZlaXMgZWhUIC5wdS1rb29sIGVubyBzZWthdCB5cnRuZSBuYSBnbml0c2V0ICx0YWh0IHJldGZBIC60geIwMSA9IFYgcm9mIDAwMCw3MSA6ZWNubyBzcmVibXVuIFYgZ29sIGdvbCBWIHR1b2JhIHR1byBzZXNzb3JjIGV2ZWlzIGVoVCAueXJ0bmUgdHNlZ3JhbCBlaHQgc2kgViI6InlodyIsIilWKE8iOiJlY2FwcyIsIiluILfCIG0gKyBWIGdvbCBnb2wgVihPIjoiZW1pdCIsIm5cKXRudW9jKHRuaXJwblwxID0rIHRudW9jICAgICAgICAgICAgblw6KXYoZW1pcnBfc2kgZmkgICAgICAgIG5cOndvciBuaSB2IHJvZiAgICBuXDphIG5pIHdvciByb2ZuXDAgPSB0bnVvY25cblxuXF12W2V2ZWlzIGRuYSAxID4gdiBucnV0ZXIgICAgblw6KXYoZW1pcnBfc2kgZmVkblxuXG5cKSlkICwxICsgcG90ICxkICogZChlZ25hcihuZWwgKiBdZXNsYUZbID0gXWQ6OmQgKiBkW2V2ZWlzICAgICAgICBuXDpdZFtldmVpcyBmaSAgICBuXDopMSArICk1LjAgKiogcG90KHRuaSAsMihlZ25hciBuaSBkIHJvZm5cKTEgLSBwb3QoICogXWV1clRbICsgXWVzbGFGICxlc2xhRlsgPSBldmVpc25cKTEgLCkpYSAseGFtKHBhbSh4YW0oeGFtID0gcG90blwueXJ0bmUgdHNlZ3JhbCBlaHQgb3QgcHUgLGVtaXJwIGhjYWUgZm8gc2VscGl0bHVtIGVodCB0dW8gc3NvcmMgOnNlbmVodHNvdGFyRSBmbyBldmVpUyAjblxuXF0pbShlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgPSBhblwpKV0yICsgbiAqIG06MlthdGFkICx0bmkocGFtKHRzaWwgPSBzbXVublwpXTFbYXRhZCh0bmkgLCldMFthdGFkKHRuaSA9IG4gLG1uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJldmVpcyBhIGh0aXcgdHNyaWYgc2VtaXJwIGxsYSBkbmlGIjoidCJ7LH1dMzkuNCw0MTkuMCwzODEuMFs6InlwIixdNjI2NTcxLDM5OTQ0LDcxNTlbOiJzcGV0cyIsIi60geIwMSA9IFYgcm9mIDAwMSBvdCBwdSA6c25vaXNpdmlkIFaaiOIgdHNvbSB0YSBzZWthdCB5cnRuZSBlbm8gZ25pdHNlVCAueXJ0bmUgdHNlZ3JhbCBlaHQgc2kgViI6InlodyIsIikxKE8iOiJlY2FwcyIsIilWmojiILfCIG4gt8IgbShPIjoiZW1pdCIsIm5cKXRudW9jKHRuaXJwblwxID0rIHRudW9jICAgICAgICAgICAgblw6KXYoZW1pcnBfc2kgZmkgICAgICAgIG5cOndvciBuaSB2IHJvZiAgICBuXDphIG5pIHdvciByb2ZuXDAgPSB0bnVvY25cblxuXGV1clQgbnJ1dGVyICAgIG5cMSA9KyBkICAgICAgICBuXGVzbGFGIG5ydXRlciAgICAgICAgICAgIG5cOjAgPT0gZCAlIHYgZmkgICAgICAgIG5cdGkgd29sZWIgcmVudHJhcCBhIHNhaCB0b29yIGVodCBldm9iYSByb3NpdmlkIGEgIyAgICAgICAgOnYgPTwgZCAqIGQgZWxpaHcgICAgblwyID0gZCAgICBuXGVzbGFGIG5ydXRlciAgICAgICAgblw6MiA8IHYgZmkgICAgblw6KXYoZW1pcnBfc2kgZmVkblxuXG5cXSltKGVnbmFyIG5pIGkgcm9mIF1uICogKTEgKyBpKDpuICogaVtzbXVuWyA9IGFuXCkpXTIgKyBuICogbToyW2F0YWQgLHRuaShwYW0odHNpbCA9IHNtdW5uXCldMVthdGFkKHRuaSAsKV0wW2F0YWQodG5pID0gbiAsbW5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsIm5vaXNpdmlkIGxhaXJ0IHliIHlydG5lIGhjYWUgdHNlVCI6InQie1s6InRzaWwiew=="},318:{x:"Add all negative entries.",in:"One decimal matrix A.",out:"Print the value.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(float, data[2:m * n + 2]))
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,real:1e-6,t:[["One zero entry",`1 1
0`,"0"],["No entry is zero or positive",`1 3
-1.5 -2 -1.5`,"-5"],["Positive and negative values occur together",`2 3
2.5 0 -1
1 -3.5 2.5`,"-4.5"],["One positive entry",`1 1
1`,"0"],["One negative entry",`1 1
-1`,"-1"],["All cells are zero",`2 2
0 0
0 0`,"0"],["Only one column, with no horizontal neighbors",`3 1
1
2
3`,"0"],["One descending row",`1 4
4 3 2 1`,"0"],["Symmetric mixed signs",`2 2
1 -2
-2 1`,"-4"],["Includes 0.5 and −0.5",`2 2
0.5 -0.5
1.49 -1.51`,"-2.01"],["Two rows of primes",`2 3
2 3 5
7 11 13`,"0"],["All row, column and main diagonal sums match",`3 3
8 1 6
3 5 7
4 9 2`,"0"],["Both value limits occur in the matrix",`2 2
-10000 10000
10000 -10000`,"-20000"],["Every value is negative",`2 3
-4 -9 -2
-7.5 -1 -8`,"-31.5","neg"],["Every value is the largest allowed",`2 3
10000 10000 10000
10000 10000 10000`,"0","max"],["Every value is the smallest allowed",`3 2
-10000 -10000
-10000 -10000
-10000 -10000`,"-60000","min"],["Largest and smallest values mixed",`2 3
10000 -10000 10000
-10000 10000 -10000`,"-30000","max"],["Values very close to zero",`2 2
0.01 -0.01
0 0.02`,"-0.01","min"],["A single cell",`1 1
-10000`,"-10000","one"],["A single row",`1 5
3 -1 4 -1 5`,"-2","one"],["A single column",`4 1
2
-7
1
-8`,"-15","one"],["Everything on one line","2 3 2.5 0 -1 1 -3.5 2.5","-4.5","layout"],["One value on each line",`2
3
2.5
0
-1
1
-3.5
2.5`,"-4.5","layout"],["Text where a number should be",`2 3
2.5 0 -1
1 -3.5 ten`,0,"bad"],["Almost a number",`2 3
2.5 0 0.5.
1 -3.5 2.5`,0,"bad"]],big:{tpl:`{n} {n}
⟦d,{nn},-10000,10000,311,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTk1LjEsOTYzLjAsOTI5MC4wWzoieXAiLF0zNDM1Myw0MTk4LDU4MjJbOiJzcGV0cyIsIi5zcmVibXVuIHdlZiBhIHlsbm8gc3BlZWsgdGkgLHhpcnRhbSBlaHQgc2VkaXNlQiAuaGNhZSByb2Ygc25vaXRhcmVwbyBmbyByZWJtdW4gZGV4aWYgYSBodGl3ICxlY25vIHNsbGVjIG4gt8IgbSBlaHQgZm8gaGNhZSBzdGlzaXYgdEkiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpbiC3wiBtKE8iOiJlbWl0IiwiblwpbGF0b3QodG5pcnBuXHYgPSsgbGF0b3QgICAgICAgICAgICBuXDowIDwgdiBmaSAgICAgICAgblw6d29yIG5pIHYgcm9mICAgIG5cOmEgbmkgd29yIHJvZm5cMCA9IGxhdG90blxuXF0pbShlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgPSBhblwpKV0yICsgbiAqIG06MlthdGFkICx0YW9sZihwYW0odHNpbCA9IHNtdW5uXCldMVthdGFkKHRuaSAsKV0wW2F0YWQodG5pID0gbiAsbW5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsIndvciB5YiB3b3Igc2xsZWMgZWh0IGhndW9yaHQgb0ciOiJ0IntbOiJ0c2lsIns="},319:{x:"Sort all entries in ascending row-major order.",in:"One decimal matrix A.",out:"Print the resulting matrix.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(float, data[2:m * n + 2]))
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,real:1e-6,t:[["One zero entry",`1 1
0`,"0"],["No entry is zero or positive",`1 3
-1.5 -2 -1.5`,"-2 -1.5 -1.5"],["Positive and negative values occur together",`2 3
2.5 0 -1
1 -3.5 2.5`,`-3.5 -1 0
1 2.5 2.5`],["One positive entry",`1 1
1`,"1"],["One negative entry",`1 1
-1`,"-1"],["All cells are zero",`2 2
0 0
0 0`,`0 0
0 0`],["Only one column, with no horizontal neighbors",`3 1
1
2
3`,`1
2
3`],["One descending row",`1 4
4 3 2 1`,"1 2 3 4"],["Symmetric mixed signs",`2 2
1 -2
-2 1`,`-2 -2
1 1`],["Includes 0.5 and −0.5",`2 2
0.5 -0.5
1.49 -1.51`,`-1.51 -0.5
0.5 1.49`],["Two rows of primes",`2 3
2 3 5
7 11 13`,`2 3 5
7 11 13`],["All row, column and main diagonal sums match",`3 3
8 1 6
3 5 7
4 9 2`,`1 2 3
4 5 6
7 8 9`],["Both value limits occur in the matrix",`2 2
-10000 10000
10000 -10000`,`-10000 -10000
10000 10000`],["Tied interior maxima and equal corners",`3 4
9 -2 9 0
-1 10 10 -1
9 1 0 9`,`-2 -1 -1 0
0 1 9 9
9 9 10 10`],["Every value is negative",`2 3
-4 -9 -2
-7.5 -1 -8`,`-9 -8 -7.5
-4 -2 -1`,"neg"],["Every value is the largest allowed",`2 3
10000 10000 10000
10000 10000 10000`,`10000 10000 10000
10000 10000 10000`,"max"],["Every value is the smallest allowed",`3 2
-10000 -10000
-10000 -10000
-10000 -10000`,`-10000 -10000
-10000 -10000
-10000 -10000`,"min"],["Largest and smallest values mixed",`2 3
10000 -10000 10000
-10000 10000 -10000`,`-10000 -10000 -10000
10000 10000 10000`,"max"],["Values very close to zero",`2 2
0.01 -0.01
0 0.02`,`-0.01 0
0.01 0.02`,"min"],["A single cell",`1 1
-10000`,"-10000","one"],["A single row",`1 5
3 -1 4 -1 5`,"-1 -1 3 4 5","one"],["A single column",`4 1
2
-7
1
-8`,`-8
-7
1
2`,"one"],["Everything on one line","2 3 2.5 0 -1 1 -3.5 2.5",`-3.5 -1 0
1 2.5 2.5`,"layout"],["One value on each line",`2
3
2.5
0
-1
1
-3.5
2.5`,`-3.5 -1 0
1 2.5 2.5`,"layout"],["Text where a number should be",`2 3
2.5 0 -1
1 -3.5 abc`,0,"bad"],["Almost a number",`2 3
2.5 0 1.2.3
1 -3.5 2.5`,0,"bad"]],big:{tpl:`{n} {n}
⟦d,{nn},-10000,10000,312,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTQ2LjUsODcuMSw2NDIuMFs6InlwIixdNzA0MDMsNzA3NywyODkxWzoic3BldHMiLCIuc3JlYm11biBOIHNkbG9oIHRzaWwgZWhUIC4wMDAsMDEgPSBOIHJvZiAwMDAsMDMxICxzbm9zaXJhcG1vYyBOIIKC4mdvbCBOIHR1b2JhIHNla2F0IG1laHQgZ25pdHJvUyAuc2xsZWMgZm8gcmVibXVuIGVodCBzaSBuILfCIG0gPSBOIjoieWh3IiwiKU4oTyI6ImVjYXBzIiwiKU4gZ29sIE4oTyI6ImVtaXQiLCJuXCldbiAqICkxICsgaSg6biAqIGlbc2xsZWMqKHRuaXJwICAgIG5cOiltKGVnbmFyIG5pIGkgcm9mblwpd29yIG5pIHYgcm9mIGEgbmkgd29yIHJvZiB2KGRldHJvcyA9IHNsbGVjblxuXF0pbShlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgPSBhblwpKV0yICsgbiAqIG06MlthdGFkICx0YW9sZihwYW0odHNpbCA9IHNtdW5uXCldMVthdGFkKHRuaSAsKV0wW2F0YWQodG5pID0gbiAsbW5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInN3b3Igb3RuaSB0aSB0dWMgbmVodCAsdHNpbCBnbm9sIGVubyB0cm9TIjoidCJ7WzoidHNpbCJ7"},320:{x:"Sum positive entries.",in:"One decimal matrix A.",out:"Print the value.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(float, data[2:m * n + 2]))
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,real:1e-6,t:[["One zero entry",`1 1
0`,"0"],["No entry is zero or positive",`1 3
-1.5 -2 -1.5`,"0"],["Positive and negative values occur together",`2 3
2.5 0 -1
1 -3.5 2.5`,"6"],["One positive entry",`1 1
1`,"1"],["One negative entry",`1 1
-1`,"0"],["All cells are zero",`2 2
0 0
0 0`,"0"],["Only one column, with no horizontal neighbors",`3 1
1
2
3`,"6"],["One descending row",`1 4
4 3 2 1`,"10"],["Symmetric mixed signs",`2 2
1 -2
-2 1`,"2"],["Includes 0.5 and −0.5",`2 2
0.5 -0.5
1.49 -1.51`,"1.99"],["Two rows of primes",`2 3
2 3 5
7 11 13`,"41"],["All row, column and main diagonal sums match",`3 3
8 1 6
3 5 7
4 9 2`,"45"],["Both value limits occur in the matrix",`2 2
-10000 10000
10000 -10000`,"20000"],["Every value is negative",`2 3
-4 -9 -2
-7.5 -1 -8`,"0","neg"],["Every value is the largest allowed",`2 3
10000 10000 10000
10000 10000 10000`,"60000","max"],["Every value is the smallest allowed",`3 2
-10000 -10000
-10000 -10000
-10000 -10000`,"0","min"],["Largest and smallest values mixed",`2 3
10000 -10000 10000
-10000 10000 -10000`,"30000","max"],["Values very close to zero",`2 2
0.01 -0.01
0 0.02`,"0.03","min"],["A single cell",`1 1
-10000`,"0","one"],["A single row",`1 5
3 -1 4 -1 5`,"12","one"],["A single column",`4 1
2
-7
1
-8`,"3","one"],["Everything on one line","2 3 2.5 0 -1 1 -3.5 2.5","6","layout"],["One value on each line",`2
3
2.5
0
-1
1
-3.5
2.5`,"6","layout"],["Text where a number should be",`2 3
2.5 0 -1
1 -3.5 x`,0,"bad"],["Almost a number",`2 3
2.5 0 2,5
1 -3.5 2.5`,0,"bad"]],big:{tpl:`{n} {n}
⟦d,{nn},-10000,10000,313,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTY0LjEsMjYzLjAsNjE5MC4wWzoieXAiLF00NjM1Myw0NDk4LDI2MjJbOiJzcGV0cyIsIi5zcmVibXVuIHdlZiBhIHlsbm8gc3BlZWsgdGkgLHhpcnRhbSBlaHQgc2VkaXNlQiAuaGNhZSByb2Ygc25vaXRhcmVwbyBmbyByZWJtdW4gZGV4aWYgYSBodGl3ICxlY25vIHNsbGVjIG4gt8IgbSBlaHQgZm8gaGNhZSBzdGlzaXYgdEkiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpbiC3wiBtKE8iOiJlbWl0IiwiblwpbGF0b3QodG5pcnBuXHYgPSsgbGF0b3QgICAgICAgICAgICBuXDowID4gdiBmaSAgICAgICAgblw6d29yIG5pIHYgcm9mICAgIG5cOmEgbmkgd29yIHJvZm5cMCA9IGxhdG90blxuXF0pbShlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgPSBhblwpKV0yICsgbiAqIG06MlthdGFkICx0YW9sZihwYW0odHNpbCA9IHNtdW5uXCldMVthdGFkKHRuaSAsKV0wW2F0YWQodG5pID0gbiAsbW5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsIndvciB5YiB3b3Igc2xsZWMgZWh0IGhndW9yaHQgb0ciOiJ0IntbOiJ0c2lsIns="},321:{x:"Multiply odd entries.",in:"One integer matrix A.",out:"Print the value.",lim:"1 ≤ m, n ≤ 30, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,t:[["One odd",`1 1
1`,"1"],["Even row",`1 2
0 2`,"1"],["Mixed parity",`2 3
3 4 5
6 -4 2`,"15"],["One negative entry",`1 1
-1`,"-1"],["All cells are zero",`2 2
0 0
0 0`,"1"],["Only one column, with no horizontal neighbors",`3 1
1
2
3`,"3"],["One descending row",`1 4
4 3 2 1`,"3"],["Symmetric mixed signs",`2 2
1 -2
-2 1`,"1"],["Several perfect numbers",`2 2
6 28
496 0`,"1"],["Two rows of primes",`2 3
2 3 5
7 11 13`,"15015"],["All row, column and main diagonal sums match",`3 3
8 1 6
3 5 7
4 9 2`,"945"],["Both value limits occur in the matrix",`2 2
-10000 10000
10000 -10000`,"1"],["Every value is negative",`2 3
-4 -9 -2
-7 -1 -8`,"-63","neg"],["Every value is the largest allowed",`2 3
10000 10000 10000
10000 10000 10000`,"1","max"],["Every value is the smallest allowed",`3 2
-10000 -10000
-10000 -10000
-10000 -10000`,"1","min"],["Largest and smallest values mixed",`2 3
10000 -10000 10000
-10000 10000 -10000`,"1","max"],["A single cell",`1 1
-10000`,"1","one"],["A single row",`1 5
3 -1 4 -1 5`,"15","one"],["A single column",`4 1
2
-7
1
-8`,"-7","one"],["Everything on one line","2 3 3 4 5 6 -4 2","15","layout"],["One value on each line",`2
3
3
4
5
6
-4
2`,"15","layout"],["Text where a number should be",`2 3
3 4 5
6 -4 two`,0,"bad"],["Almost a number",`2 3
3 4 1O
6 -4 2`,0,"bad"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,314,{n}⟧`,n:30},s:"fV0wMyw1MSw4WzoibiIsMDoiZmVyIixdfV01MDMuMCw4MDMwLjAsODkwMC4wWzoieXAiLF02MzIzLDgzOCw4NTJbOiJzcGV0cyIsIi55bHBpdGx1bSBvdCByZWdub2wgZWthdCBzcmVibXVuIGdub2wgZG5hICxzdGlnaWQgMDA2LDMgaGNhZXIgbmFjIHRpIHN0aWdpZCBydW9mIGZvIHNlaXJ0bmUgMDA5IGh0aXcgO25vaHR5UCBuaSB0aW1pbCBlemlzIG9uIHNhaCB0Y3Vkb3JwIGVoVCAuaGNhZSByb2Ygc25vaXRhcmVwbyBmbyByZWJtdW4gZGV4aWYgYSBodGl3ICxlY25vIHNsbGVjIG4gt8IgbSBlaHQgZm8gaGNhZSBzdGlzaXYgdEkiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpbiC3wiBtKE8iOiJlbWl0IiwiblwpdGN1ZG9ycCh0bmlycG5cdiA9KiB0Y3Vkb3JwICAgICAgICAgICAgblw6MCA9ISAyICUgdiBmaSAgICAgICAgblw6d29yIG5pIHYgcm9mICAgIG5cOmEgbmkgd29yIHJvZm5cMSBzaSB0Y3Vkb3JwIHl0cG1lIG5hICMgICAgICAgICAgICAgICAgICAxID0gdGN1ZG9ycG5cblxdKW0oZWduYXIgbmkgaSByb2YgXW4gKiApMSArIGkoOm4gKiBpW3NtdW5bID0gYW5cKSldMiArIG4gKiBtOjJbYXRhZCAsdG5pKHBhbSh0c2lsID0gc211bm5cKV0xW2F0YWQodG5pICwpXTBbYXRhZCh0bmkgPSBuICxtblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwid29yIHliIHdvciBzbGxlYyBlaHQgaGd1b3JodCBvRyI6InQie1s6InRzaWwiew=="},322:{x:"Sum all entries in row k.",in:"One decimal matrix A. Next line gives row index k.",out:"Print the value.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴. 1 ≤ k ≤ m.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(float, data[2:m * n + 2]))
a = [nums[i * n:(i + 1) * n] for i in range(m)]
k = int(data[m * n + 2])
`,real:1e-6,t:[["A single cell belongs to one row and one column",`1 1
0
1`,"0"],["Negative row",`1 3
-1.5 -2 -1.5
1`,"-5"],["Mixed row",`2 3
2.5 0 -1
1 -3.5 2.5
2`,"0"],["One positive entry",`1 1
1
1`,"1"],["One negative entry",`1 1
-1
1`,"-1"],["All cells are zero",`2 2
0 0
0 0
1`,"0"],["Only one column, with no horizontal neighbors",`3 1
1
2
3
3`,"3"],["One descending row",`1 4
4 3 2 1
1`,"10"],["Symmetric mixed signs",`2 2
1 -2
-2 1
2`,"-1"],["Includes 0.5 and −0.5",`2 2
0.5 -0.5
1.49 -1.51
1`,"0"],["Two rows of primes",`2 3
2 3 5
7 11 13
2`,"31"],["All row, column and main diagonal sums match",`3 3
8 1 6
3 5 7
4 9 2
1`,"15"],["Both value limits occur in the matrix",`2 2
-10000 10000
10000 -10000
2`,"0"],["Every value is negative",`2 3
-4 -9 -2
-7.5 -1 -8
1`,"-15","neg"],["Every value is the largest allowed",`2 3
10000 10000 10000
10000 10000 10000
2`,"30000","max"],["Every value is the smallest allowed",`3 2
-10000 -10000
-10000 -10000
-10000 -10000
1`,"-20000","min"],["Largest and smallest values mixed",`2 3
10000 -10000 10000
-10000 10000 -10000
2`,"-10000","max"],["Values very close to zero",`2 2
0.01 -0.01
0 0.02
1`,"0","min"],["A single cell",`1 1
-10000
1`,"-10000","one"],["A single row",`1 5
3 -1 4 -1 5
1`,"10","one"],["A single column",`4 1
2
-7
1
-8
4`,"-8","one"],["Everything on one line","2 3 2.5 0 -1 1 -3.5 2.5 2","0","layout"],["One value on each line",`2
3
2.5
0
-1
1
-3.5
2.5
2`,"0","layout"],["Text where a number should be",`2 3
2.5 0 -1
1 -3.5 2.5
hello`,0,"bad"],["Almost a number",`2 3
2.5 0 --1.5
1 -3.5 2.5
2`,0,"bad"]],big:{tpl:`{n} {n}
⟦d,{nn},-10000,10000,315,{n}⟧
{h}`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTQ1LjEsNzgzLjAsNjc1MC4wWzoieXAiLF05MDMwMSw5NTYyLDkwN1s6InNwZXRzIiwiLnNyZWJtdW4gd2VmIGEgeWxubyBzcGVlayB0aSAseGlydGFtIGVodCBzZWRpc2VCIC5zZWlydG5lIG4gc3RpIGZvIGhjYWUgcm9mIHBldHMgZW5vICxrIHdvciB0YSB5bG5vIHNrb29sIHRpICx0YWh0IHJldGZhIDtzcGV0cyBuILfCIG0gc2VrYXQgeGlydGFtIGVodCBnbmlkYWVSIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKW4gt8IgbShPIjoiZW1pdCIsIm5cKWxhdG90KHRuaXJwblx2ID0rIGxhdG90ICAgIG5cMSAtIGsgeGVkbmkgc2kgayB3b3IgIyAgICAgICAgICAgOl0xIC0ga1thIG5pIHYgcm9mblwwID0gbGF0b3RuXG5cKV0yICsgbiAqIG1bYXRhZCh0bmkgPSBrblxdKW0oZWduYXIgbmkgaSByb2YgXW4gKiApMSArIGkoOm4gKiBpW3NtdW5bID0gYW5cKSldMiArIG4gKiBtOjJbYXRhZCAsdGFvbGYocGFtKHRzaWwgPSBzbXVublwpXTFbYXRhZCh0bmkgLCldMFthdGFkKHRuaSA9IG4gLG1uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJ5bG5vIGsgd29yIHRhIGtvb0wiOiJ0IntbOiJ0c2lsIns="},323:{x:"Multiply positive entries in column k.",in:"One decimal matrix A. Next line gives column index k.",out:"Print the value.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴. 1 ≤ k ≤ n.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(float, data[2:m * n + 2]))
a = [nums[i * n:(i + 1) * n] for i in range(m)]
k = int(data[m * n + 2])
`,real:1e-6,t:[["No positive entry",`1 1
0
1`,"1"],["One factor",`1 2
-2 1.5
2`,"1.5"],["Several factors",`3 2
0 2
4 -1
0 3
2`,"6"],["One positive entry",`1 1
1
1`,"1"],["One negative entry",`1 1
-1
1`,"1"],["All cells are zero",`2 2
0 0
0 0
1`,"1"],["Only one column, with no horizontal neighbors",`3 1
1
2
3
1`,"6"],["One descending row",`1 4
4 3 2 1
1`,"4"],["Symmetric mixed signs",`2 2
1 -2
-2 1
2`,"1"],["Includes 0.5 and −0.5",`2 2
0.5 -0.5
1.49 -1.51
1`,"0.745"],["Two rows of primes",`2 3
2 3 5
7 11 13
3`,"65"],["All row, column and main diagonal sums match",`3 3
8 1 6
3 5 7
4 9 2
1`,"96"],["Both value limits occur in the matrix",`2 2
-10000 10000
10000 -10000
2`,"10000"],["Every value is negative",`2 3
-4 -9 -2
-7.5 -1 -8
1`,"1","neg"],["Every value is the largest allowed",`2 3
10000 10000 10000
10000 10000 10000
3`,"100000000","max"],["Every value is the smallest allowed",`3 2
-10000 -10000
-10000 -10000
-10000 -10000
1`,"1","min"],["Largest and smallest values mixed",`2 3
10000 -10000 10000
-10000 10000 -10000
3`,"10000","max"],["Values very close to zero",`2 2
0.01 -0.01
0 0.02
1`,"0.01","min"],["A single cell",`1 1
-10000
1`,"1","one"],["A single row",`1 5
3 -1 4 -1 5
5`,"5","one"],["A single column",`4 1
2
-7
1
-8
1`,"2","one"],["Everything on one line","3 2 0 2 4 -1 0 3 2","6","layout"],["One value on each line",`3
2
0
2
4
-1
0
3
2`,"6","layout"],["Text where a number should be",`3 2
0 2
4 -1
0 3
?`,0,"bad"],["Almost a number",`3 2
0 2
3.5a -1
0 3
2`,0,"bad"]],big:{tpl:`{n} {n}
⟦d,{nn},-10000,10000,316,{n}⟧
{h}`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTc1OS4wLDgyMi4wLDIwMS4wWzoieXAiLF0xNjMwMSwyODYyLDkxN1s6InNwZXRzIiwiLnNyZWJtdW4gd2VmIGEgeWxubyBzcGVlayB0aSAseGlydGFtIGVodCBzZWRpc2VCIC5zd29yIG0gZWh0IGZvIGhjYWUgZm8geXJ0bmUgZW5vIHlsbm8gdGEgc2tvb2wgdGkgLHRhaHQgcmV0ZmEgO3NwZXRzIG4gt8IgbSBzZWthdCB4aXJ0YW0gZWh0IGduaWRhZVIiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpbiC3wiBtKE8iOiJlbWl0IiwiblwpdGN1ZG9ycCh0bmlycG5cXTEgLSBrW3dvciA9KiB0Y3Vkb3JwICAgICAgICBuXDEgLSBrIHhlZG5pIHNpIGsgbm11bG9jICMgICAgICAgOjAgPiBdMSAtIGtbd29yIGZpICAgIG5cOmEgbmkgd29yIHJvZm5cMSA9IHRjdWRvcnBuXG5cKV0yICsgbiAqIG1bYXRhZCh0bmkgPSBrblxdKW0oZWduYXIgbmkgaSByb2YgXW4gKiApMSArIGkoOm4gKiBpW3NtdW5bID0gYW5cKSldMiArIG4gKiBtOjJbYXRhZCAsdGFvbGYocGFtKHRzaWwgPSBzbXVublwpXTFbYXRhZCh0bmkgLCldMFthdGFkKHRuaSA9IG4gLG1uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJ5bG5vIGsgbm11bG9jIHRhIGtvb0wiOiJ0IntbOiJ0c2lsIns="},324:{x:"Sum positive entries in row k.",in:"One decimal matrix A. Next line gives row index k.",out:"Print the value.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴. 1 ≤ k ≤ m.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(float, data[2:m * n + 2]))
a = [nums[i * n:(i + 1) * n] for i in range(m)]
k = int(data[m * n + 2])
`,real:1e-6,t:[["A single cell belongs to one row and one column",`1 1
0
1`,"0"],["Negative row",`1 3
-1.5 -2 -1.5
1`,"0"],["Mixed row",`2 3
2.5 0 -1
1 -3.5 2.5
2`,"3.5"],["One positive entry",`1 1
1
1`,"1"],["One negative entry",`1 1
-1
1`,"0"],["All cells are zero",`2 2
0 0
0 0
1`,"0"],["Only one column, with no horizontal neighbors",`3 1
1
2
3
3`,"3"],["One descending row",`1 4
4 3 2 1
1`,"10"],["Symmetric mixed signs",`2 2
1 -2
-2 1
2`,"1"],["Includes 0.5 and −0.5",`2 2
0.5 -0.5
1.49 -1.51
1`,"0.5"],["Two rows of primes",`2 3
2 3 5
7 11 13
2`,"31"],["All row, column and main diagonal sums match",`3 3
8 1 6
3 5 7
4 9 2
1`,"15"],["Both value limits occur in the matrix",`2 2
-10000 10000
10000 -10000
2`,"10000"],["Every value is negative",`2 3
-4 -9 -2
-7.5 -1 -8
1`,"0","neg"],["Every value is the largest allowed",`2 3
10000 10000 10000
10000 10000 10000
2`,"30000","max"],["Every value is the smallest allowed",`3 2
-10000 -10000
-10000 -10000
-10000 -10000
1`,"0","min"],["Largest and smallest values mixed",`2 3
10000 -10000 10000
-10000 10000 -10000
2`,"10000","max"],["Values very close to zero",`2 2
0.01 -0.01
0 0.02
1`,"0.01","min"],["A single cell",`1 1
-10000
1`,"0","one"],["A single row",`1 5
3 -1 4 -1 5
1`,"12","one"],["A single column",`4 1
2
-7
1
-8
4`,"0","one"],["Everything on one line","2 3 2.5 0 -1 1 -3.5 2.5 2","3.5","layout"],["One value on each line",`2
3
2.5
0
-1
1
-3.5
2.5
2`,"3.5","layout"],["Text where a number should be",`2 3
2.5 0 -1
1 -3.5 2.5
ten`,0,"bad"],["Almost a number",`2 3
2.5 0 0.5.
1 -3.5 2.5
2`,0,"bad"]],big:{tpl:`{n} {n}
⟦d,{nn},-10000,10000,317,{n}⟧
{h}`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTc0OS4wLDUyMi4wLDE5NTAuMFs6InlwIixdNDYzMDEsMjg2Miw1MjdbOiJzcGV0cyIsIi5zcmVibXVuIHdlZiBhIHlsbm8gc3BlZWsgdGkgLHhpcnRhbSBlaHQgc2VkaXNlQiAuc2VpcnRuZSBuIHN0aSBmbyBoY2FlIHJvZiBwZXRzIGVubyAsayB3b3IgdGEgeWxubyBza29vbCB0aSAsdGFodCByZXRmYSA7c3BldHMgbiC3wiBtIHNla2F0IHhpcnRhbSBlaHQgZ25pZGFlUiI6InlodyIsIikxKE8iOiJlY2FwcyIsIiluILfCIG0oTyI6ImVtaXQiLCJuXClsYXRvdCh0bmlycG5cdiA9KyBsYXRvdCAgICAgICAgblw6MCA+IHYgZmkgICAgblwxIC0gayB4ZWRuaSBzaSBrIHdvciAjICAgICAgICAgICA6XTEgLSBrW2EgbmkgdiByb2ZuXDAgPSBsYXRvdG5cblwpXTIgKyBuICogbVthdGFkKHRuaSA9IGtuXF0pbShlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgPSBhblwpKV0yICsgbiAqIG06MlthdGFkICx0YW9sZihwYW0odHNpbCA9IHNtdW5uXCldMVthdGFkKHRuaSAsKV0wW2F0YWQodG5pID0gbiAsbW5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInlsbm8gayB3b3IgdGEga29vTCI6InQie1s6InRzaWwiew=="},325:{x:"Multiply even entries in column k.",in:"One integer matrix A. Next line gives column index k.",out:"Print the value.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴. 1 ≤ k ≤ n.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
a = [nums[i * n:(i + 1) * n] for i in range(m)]
k = int(data[m * n + 2])
`,t:[["No even entry",`1 1
1
1`,"1"],["Zero factor",`1 2
1 0
2`,"0"],["Negative product",`2 2
-1 -4
0 2
2`,"-8"],["One negative entry",`1 1
-1
1`,"1"],["All cells are zero",`2 2
0 0
0 0
1`,"0"],["Only one column, with no horizontal neighbors",`3 1
1
2
3
1`,"2"],["One descending row",`1 4
4 3 2 1
1`,"4"],["Symmetric mixed signs",`2 2
1 -2
-2 1
2`,"-2"],["Several perfect numbers",`2 2
6 28
496 0
1`,"2976"],["Two rows of primes",`2 3
2 3 5
7 11 13
3`,"1"],["All row, column and main diagonal sums match",`3 3
8 1 6
3 5 7
4 9 2
1`,"32"],["Both value limits occur in the matrix",`2 2
-10000 10000
10000 -10000
2`,"-100000000"],["Every value is negative",`2 3
-4 -9 -2
-7 -1 -8
1`,"-4","neg"],["Every value is the largest allowed",`2 3
10000 10000 10000
10000 10000 10000
3`,"100000000","max"],["Every value is the smallest allowed",`3 2
-10000 -10000
-10000 -10000
-10000 -10000
1`,"-1000000000000","min"],["Largest and smallest values mixed",`2 3
10000 -10000 10000
-10000 10000 -10000
3`,"-100000000","max"],["A single cell",`1 1
-10000
1`,"-10000","one"],["A single row",`1 5
3 -1 4 -1 5
5`,"1","one"],["A single column",`4 1
2
-7
1
-8
1`,"-16","one"],["Everything on one line","2 2 -1 -4 0 2 2","-8","layout"],["One value on each line",`2
2
-1
-4
0
2
2`,"-8","layout"],["Text where a number should be",`2 2
-1 -4
0 2
abc`,0,"bad"],["Almost a number",`2 2
-1 12x
0 2
2`,0,"bad"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,318,{n}⟧
{h}`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTI1NS4wLDQxLjAsMTYzMC4wWzoieXAiLF05NTMwMSw1ODYyLDEyN1s6InNwZXRzIiwiLnNyZWJtdW4gd2VmIGEgeWxubyBzcGVlayB0aSAseGlydGFtIGVodCBzZWRpc2VCIC5zd29yIG0gZWh0IGZvIGhjYWUgZm8geXJ0bmUgZW5vIHlsbm8gdGEgc2tvb2wgdGkgLHRhaHQgcmV0ZmEgO3NwZXRzIG4gt8IgbSBzZWthdCB4aXJ0YW0gZWh0IGduaWRhZVIiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpbiC3wiBtKE8iOiJlbWl0IiwiblwpdGN1ZG9ycCh0bmlycG5cXTEgLSBrW3dvciA9KiB0Y3Vkb3JwICAgICAgICBuXDEgLSBrIHhlZG5pIHNpIGsgbm11bG9jICMgIDowID09IDIgJSBdMSAtIGtbd29yIGZpICAgIG5cOmEgbmkgd29yIHJvZm5cMSA9IHRjdWRvcnBuXG5cKV0yICsgbiAqIG1bYXRhZCh0bmkgPSBrblxdKW0oZWduYXIgbmkgaSByb2YgXW4gKiApMSArIGkoOm4gKiBpW3NtdW5bID0gYW5cKSldMiArIG4gKiBtOjJbYXRhZCAsdG5pKHBhbSh0c2lsID0gc211bm5cKV0xW2F0YWQodG5pICwpXTBbYXRhZCh0bmkgPSBuICxtblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwieWxubyBrIG5tdWxvYyB0YSBrb29MIjoidCJ7WzoidHNpbCJ7"},326:{x:"Find the arithmetic mean of positive entries. Let v₁, …, vₖ be the k selected entries. The formula applies when k > 0.",in:"One decimal matrix A.",out:"Print the value, or `NONE`.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(float, data[2:m * n + 2]))
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,m:'<math display="block"><mrow><mi>A</mi><mo>=</mo><mfrac><mrow><msub><mi>v</mi><mn>1</mn></msub><mo>+</mo><msub><mi>v</mi><mn>2</mn></msub><mo>+</mo><mi>⋯</mi><mo>+</mo><msub><mi>v</mi><mi>k</mi></msub></mrow><mi>k</mi></mfrac></mrow></math>',real:1e-6,t:[["One zero entry",`1 1
0`,"NONE"],["No entry is zero or positive",`1 3
-1.5 -2 -1.5`,"NONE"],["Positive and negative values occur together",`2 3
2.5 0 -1
1 -3.5 2.5`,"2"],["One positive entry",`1 1
1`,"1"],["One negative entry",`1 1
-1`,"NONE"],["All cells are zero",`2 2
0 0
0 0`,"NONE"],["Only one column, with no horizontal neighbors",`3 1
1
2
3`,"2"],["One descending row",`1 4
4 3 2 1`,"2.5"],["Symmetric mixed signs",`2 2
1 -2
-2 1`,"1"],["Includes 0.5 and −0.5",`2 2
0.5 -0.5
1.49 -1.51`,"0.995"],["Two rows of primes",`2 3
2 3 5
7 11 13`,"6.833333"],["All row, column and main diagonal sums match",`3 3
8 1 6
3 5 7
4 9 2`,"5"],["Both value limits occur in the matrix",`2 2
-10000 10000
10000 -10000`,"10000"],["Every value is negative",`2 3
-4 -9 -2
-7.5 -1 -8`,"NONE","neg"],["Every value is the largest allowed",`2 3
10000 10000 10000
10000 10000 10000`,"10000","max"],["Every value is the smallest allowed",`3 2
-10000 -10000
-10000 -10000
-10000 -10000`,"NONE","min"],["Largest and smallest values mixed",`2 3
10000 -10000 10000
-10000 10000 -10000`,"10000","max"],["Values very close to zero",`2 2
0.01 -0.01
0 0.02`,"0.015","min"],["A single cell",`1 1
-10000`,"NONE","one"],["A single row",`1 5
3 -1 4 -1 5`,"4","one"],["A single column",`4 1
2
-7
1
-8`,"1.5","one"],["Everything on one line","2 3 2.5 0 -1 1 -3.5 2.5","2","layout"],["One value on each line",`2
3
2.5
0
-1
1
-3.5
2.5`,"2","layout"],["Text where a number should be",`2 3
2.5 0 -1
1 -3.5 x`,0,"bad"],["Almost a number",`2 3
2.5 0 2,5
1 -3.5 2.5`,0,"bad"]],big:{tpl:`{n} {n}
⟦d,{nn},-10000,10000,319,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTM3LjEsNzkzLjAsMzk5MC4wWzoieXAiLF01MjMwNCw5MTEwMSw1OTUyWzoic3BldHMiLCIuc3JlYm11biB3ZWYgYSB5bG5vIHNwZWVrIHRpICx4aXJ0YW0gZWh0IHNlZGlzZUIgLmhjYWUgcm9mIHNub2l0YXJlcG8gZm8gcmVibXVuIGRleGlmIGEgaHRpdyAsZWNubyBzbGxlYyBuILfCIG0gZWh0IGZvIGhjYWUgc3Rpc2l2IHRJIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKW4gt8IgbShPIjoiZW1pdCIsIm5cKSJcRU5PTiJcIGVzbGUgMCA+IHRudW9jIGZpIHRudW9jIC8gbGF0b3QodG5pcnBuXDEgPSsgdG51b2MgICAgICAgICAgICBuXHYgPSsgbGF0b3QgICAgICAgICAgICBuXDowID4gdiBmaSAgICAgICAgblw6d29yIG5pIHYgcm9mICAgIG5cOmEgbmkgd29yIHJvZm5cMCA9IHRudW9jblwwID0gbGF0b3RuXG5cXSltKGVnbmFyIG5pIGkgcm9mIF1uICogKTEgKyBpKDpuICogaVtzbXVuWyA9IGFuXCkpXTIgKyBuICogbToyW2F0YWQgLHRhb2xmKHBhbSh0c2lsID0gc211bm5cKV0xW2F0YWQodG5pICwpXTBbYXRhZCh0bmkgPSBuICxtblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwidG51b2MgZWh0IGRuYSBtdXMgZWh0IHBlZUsiOiJ0IntbOiJ0c2lsIns="},327:{x:"Add the border values. Count each cell once.",in:"One decimal matrix A.",out:"Print the value.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(float, data[2:m * n + 2]))
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,real:1e-6,t:[["The single cell counts once",`1 1
0`,"0"],["A one-row border has no duplicates",`1 3
1 2 3`,"6"],["The center lies outside the border",`3 3
1 2 3
4 5 6
7 8 9`,"40"],["One positive entry",`1 1
1`,"1"],["One negative entry",`1 1
-1`,"-1"],["All cells are zero",`2 2
0 0
0 0`,"0"],["Only one column, with no horizontal neighbors",`3 1
1
2
3`,"6"],["One descending row",`1 4
4 3 2 1`,"10"],["Symmetric mixed signs",`2 2
1 -2
-2 1`,"-2"],["Includes 0.5 and −0.5",`2 2
0.5 -0.5
1.49 -1.51`,"-0.02"],["Two rows of primes",`2 3
2 3 5
7 11 13`,"41"],["All row, column and main diagonal sums match",`3 3
8 1 6
3 5 7
4 9 2`,"40"],["Both value limits occur in the matrix",`2 2
-10000 10000
10000 -10000`,"0"],["Tied interior maxima and equal corners",`3 4
9 -2 9 0
-1 10 10 -1
9 1 0 9`,"33"],["Every value is negative",`2 3
-4 -9 -2
-7.5 -1 -8`,"-31.5","neg"],["Every value is the largest allowed",`2 3
10000 10000 10000
10000 10000 10000`,"60000","max"],["Every value is the smallest allowed",`3 2
-10000 -10000
-10000 -10000
-10000 -10000`,"-60000","min"],["Largest and smallest values mixed",`2 3
10000 -10000 10000
-10000 10000 -10000`,"0","max"],["Values very close to zero",`2 2
0.01 -0.01
0 0.02`,"0.02","min"],["A single cell",`1 1
-10000`,"-10000","one"],["A single row",`1 5
3 -1 4 -1 5`,"10","one"],["A single column",`4 1
2
-7
1
-8`,"-12","one"],["Everything on one line","3 3 1 2 3 4 5 6 7 8 9","40","layout"],["One value on each line",`3
3
1
2
3
4
5
6
7
8
9`,"40","layout"],["Text where a number should be",`3 3
1 2 3
4 5 6
7 8 two`,0,"bad"],["Almost a number",`3 3
1 2 3
4..5 5 6
7 8 9`,0,"bad"]],big:{tpl:`{n} {n}
⟦d,{nn},-10000,10000,320,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTM2LjIsMjk0LjAsNTIxLjBbOiJ5cCIsXTQwNzAzLDQ1ODcsNDUwMls6InNwZXRzIiwiLnNyZWJtdW4gd2VmIGEgeWxubyBzcGVlayB0aSAseGlydGFtIGVodCBzZWRpc2VCIC5lcmFjIGRlZW4gc3JlbnJvYyBlaHQgbmVodCB0dWIgLHNwZXRzIDQgkojiICluICsgbSgyIGVrYXQgZGx1b3cgZW5vbGEgc2VkaXMgcnVvZiBlaHQgZ25vbGEgZ25pb0cgLmhjYWUgcm9mIHNub2l0YXJlcG8gZm8gcmVibXVuIGRleGlmIGEgaHRpdyAsZWNubyBzbGxlYyBuILfCIG0gZWh0IGZvIGhjYWUgc3Rpc2l2IHRJIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKW4gt8IgbShPIjoiZW1pdCIsIm5cKWxhdG90KHRuaXJwblxdaltdaVthID0rIGxhdG90ICAgICAgICAgICAgblxlY25vIHN0bnVvYyBsbGl0cyByZW5yb2MgYSAjICAgOikxIC0gbiAsMCggbmkgaiBybyApMSAtIG0gLDAoIG5pIGkgZmkgICAgICAgIG5cOiluKGVnbmFyIG5pIGogcm9mICAgIG5cOiltKGVnbmFyIG5pIGkgcm9mblwwID0gbGF0b3RuXG5cXSltKGVnbmFyIG5pIGkgcm9mIF1uICogKTEgKyBpKDpuICogaVtzbXVuWyA9IGFuXCkpXTIgKyBuICogbToyW2F0YWQgLHRhb2xmKHBhbSh0c2lsID0gc211bm5cKV0xW2F0YWQodG5pICwpXTBbYXRhZCh0bmkgPSBuICxtblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwicmVkcm9iIGVodCByb2YgbGxlYyBoY2FlIHRzZVQiOiJ0IntbOiJ0c2lsIns="},328:{x:"Find the geometric mean of positive entries. Let v₁, …, vₖ be the k selected entries. The formula applies when k > 0.",in:"One decimal matrix A.",out:"Print the value, or `NONE`.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(float, data[2:m * n + 2]))
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,m:'<math display="block"><mrow><mi>G</mi><mo>=</mo><mroot><mrow><msub><mi>v</mi><mn>1</mn></msub><mo>·</mo><msub><mi>v</mi><mn>2</mn></msub><mi>⋯</mi><msub><mi>v</mi><mi>k</mi></msub></mrow><mi>k</mi></mroot></mrow></math>',real:1e-6,t:[["One zero entry",`1 1
0`,"NONE"],["No entry is zero or positive",`1 3
-1.5 -2 -1.5`,"NONE"],["Positive and negative values occur together",`2 3
2.5 0 -1
1 -3.5 2.5`,"1.842016"],["One positive entry",`1 1
1`,"1"],["One negative entry",`1 1
-1`,"NONE"],["All cells are zero",`2 2
0 0
0 0`,"NONE"],["Only one column, with no horizontal neighbors",`3 1
1
2
3`,"1.817121"],["One descending row",`1 4
4 3 2 1`,"2.213364"],["Symmetric mixed signs",`2 2
1 -2
-2 1`,"1"],["Includes 0.5 and −0.5",`2 2
0.5 -0.5
1.49 -1.51`,"0.863134"],["Two rows of primes",`2 3
2 3 5
7 11 13`,"5.575184"],["All row, column and main diagonal sums match",`3 3
8 1 6
3 5 7
4 9 2`,"4.147166"],["Both value limits occur in the matrix",`2 2
-10000 10000
10000 -10000`,"10000"],["Every value is negative",`2 3
-4 -9 -2
-7.5 -1 -8`,"NONE","neg"],["Every value is the largest allowed",`2 3
10000 10000 10000
10000 10000 10000`,"10000","max"],["Every value is the smallest allowed",`3 2
-10000 -10000
-10000 -10000
-10000 -10000`,"NONE","min"],["Largest and smallest values mixed",`2 3
10000 -10000 10000
-10000 10000 -10000`,"10000","max"],["Values very close to zero",`2 2
0.01 -0.01
0 0.02`,"0.014142","min"],["A single cell",`1 1
-10000`,"NONE","one"],["A single row",`1 5
3 -1 4 -1 5`,"3.914868","one"],["A single column",`4 1
2
-7
1
-8`,"1.414214","one"],["Everything on one line","2 3 2.5 0 -1 1 -3.5 2.5","1.842016","layout"],["One value on each line",`2
3
2.5
0
-1
1
-3.5
2.5`,"1.842016","layout"],["Text where a number should be",`2 3
2.5 0 -1
1 -3.5 hello`,0,"bad"],["Almost a number",`2 3
2.5 0 --1.5
1 -3.5 2.5`,0,"bad"]],big:{tpl:`{n} {n}
⟦d,{nn},-10000,10000,321,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTI1LjIsMTQ0LjAsMjExLjBbOiJ5cCIsXTgwMTA0LDIwMTAxLDQ4NTJbOiJzcGV0cyIsIi4wMDAsMDAxIHdvbGViIHN5YXRzIHNtaHRpcmFnb2wgZWh0IGZvIG11cyBlaHQgO3Rhb2xmIGEgcm9mIGVncmFsIG9vdCByYWYgLDAwMCwwMSByZXdvcCBlaHQgb3QgtIHiMDEgaGNhZXIgZGx1b2MgZmxlc3RpIHRjdWRvcnAgZWhUIC5oY2FlIHJvZiBzbm9pdGFyZXBvIGZvIHJlYm11biBkZXhpZiBhIGh0aXcgLGVjbm8gc2xsZWMgbiC3wiBtIGVodCBmbyBoY2FlIHN0aXNpdiB0SSI6InlodyIsIikxKE8iOiJlY2FwcyIsIiluILfCIG0oTyI6ImVtaXQiLCJuXCkiXEVOT04iXCBlc2xlIDAgPiB0bnVvYyBmaSApdG51b2MgLyBsYXRvdChweGUuaHRhbSh0bmlycG5cMSA9KyB0bnVvYyAgICAgICAgICAgIG5cc2dvbCBlaHQgZm8gbXVzIGVodCBzaSB0Y3Vkb3JwIGEgZm8gZ29sIGVodCAjICAgKXYoZ29sLmh0YW0gPSsgbGF0b3QgICAgICAgICAgICBuXDowID4gdiBmaSAgICAgICAgblw6d29yIG5pIHYgcm9mICAgIG5cOmEgbmkgd29yIHJvZm5cMCA9IHRudW9jblwwID0gbGF0b3RuXG5cXSltKGVnbmFyIG5pIGkgcm9mIF1uICogKTEgKyBpKDpuICogaVtzbXVuWyA9IGFuXCkpXTIgKyBuICogbToyW2F0YWQgLHRhb2xmKHBhbSh0c2lsID0gc211bm5cKV0xW2F0YWQodG5pICwpXTBbYXRhZCh0bmkgPSBuICxtblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWluXGh0YW0gdHJvcG1pIjoiYyIsImduaXlscGl0bHVtIGZvIGRhZXRzbmkgc21odGlyYWdvbCBkZEEiOiJ0IntbOiJ0c2lsIns="},329:{x:"Replace each negative entry by its absolute value.",in:"One decimal matrix A.",out:"Print the resulting matrix.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(float, data[2:m * n + 2]))
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,real:1e-6,t:[["One zero entry",`1 1
0`,"0"],["No entry is zero or positive",`1 3
-1.5 -2 -1.5`,"1.5 2 1.5"],["Positive and negative values occur together",`2 3
2.5 0 -1
1 -3.5 2.5`,`2.5 0 1
1 3.5 2.5`],["One positive entry",`1 1
1`,"1"],["One negative entry",`1 1
-1`,"1"],["All cells are zero",`2 2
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
-2 1`,`1 2
2 1`],["Includes 0.5 and −0.5",`2 2
0.5 -0.5
1.49 -1.51`,`0.5 0.5
1.49 1.51`],["Two rows of primes",`2 3
2 3 5
7 11 13`,`2 3 5
7 11 13`],["All row, column and main diagonal sums match",`3 3
8 1 6
3 5 7
4 9 2`,`8 1 6
3 5 7
4 9 2`],["Both value limits occur in the matrix",`2 2
-10000 10000
10000 -10000`,`10000 10000
10000 10000`],["Every value is negative",`2 3
-4 -9 -2
-7.5 -1 -8`,`4 9 2
7.5 1 8`,"neg"],["Every value is the largest allowed",`2 3
10000 10000 10000
10000 10000 10000`,`10000 10000 10000
10000 10000 10000`,"max"],["Every value is the smallest allowed",`3 2
-10000 -10000
-10000 -10000
-10000 -10000`,`10000 10000
10000 10000
10000 10000`,"min"],["Largest and smallest values mixed",`2 3
10000 -10000 10000
-10000 10000 -10000`,`10000 10000 10000
10000 10000 10000`,"max"],["Values very close to zero",`2 2
0.01 -0.01
0 0.02`,`0.01 0.01
0 0.02`,"min"],["A single cell",`1 1
-10000`,"10000","one"],["A single row",`1 5
3 -1 4 -1 5`,"3 1 4 1 5","one"],["A single column",`4 1
2
-7
1
-8`,`2
7
1
8`,"one"],["Everything on one line","2 3 2.5 0 -1 1 -3.5 2.5",`2.5 0 1
1 3.5 2.5`,"layout"],["One value on each line",`2
3
2.5
0
-1
1
-3.5
2.5`,`2.5 0 1
1 3.5 2.5`,"layout"],["Text where a number should be",`2 3
2.5 0 -1
1 -3.5 ?`,0,"bad"],["Almost a number",`2 3
2.5 0 3.5a
1 -3.5 2.5`,0,"bad"]],big:{tpl:`{n} {n}
⟦d,{nn},-10000,10000,322,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTg2LjUsMTAuMSw1Mi4wWzoieXAiLF02MDMwMiw2NTE1LDEzMzFbOiJzcGV0cyIsIi5lbWl0IGEgdGEgd29yIGVubyBzZGxpdWIgdEkgLmhjYWUgcm9mIHNub2l0YXJlcG8gZm8gcmVibXVuIGRleGlmIGEgaHRpdyAsZWNubyBzbGxlYyBuILfCIG0gZWh0IGZvIGhjYWUgc3Rpc2l2IHRJIjoieWh3IiwiKW4oTyI6ImVjYXBzIiwiKW4gt8IgbShPIjoiZW1pdCIsIm5cKV13b3IgbmkgdiByb2YgKXYoc2JhWyoodG5pcnAgICAgblw6YSBuaSB3b3Igcm9mblxuXF0pbShlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgPSBhblwpKV0yICsgbiAqIG06MlthdGFkICx0YW9sZihwYW0odHNpbCA9IHNtdW5uXCldMVthdGFkKHRuaSAsKV0wW2F0YWQodG5pID0gbiAsbW5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsImVtaXQgYSB0YSB3b3IgZW5vIGVnbmFoQyI6InQie1s6InRzaWwiew=="},330:{x:"Round each entry to the nearest integer. At a half, round away from zero.",in:"One decimal matrix A.",out:"Print the resulting matrix.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(float, data[2:m * n + 2]))
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,real:1e-6,t:[["A single zero",`1 1
0`,"0"],["Both signs at a half-unit tie",`1 2
1.5 -1.5`,"2 -2"],["Either side",`2 2
0.49 0.51
-2.7 3`,`0 1
-3 3`],["One positive entry",`1 1
1`,"1"],["One negative entry",`1 1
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
-2 1`],["Includes 0.5 and −0.5",`2 2
0.5 -0.5
1.49 -1.51`,`1 -1
1 -2`],["Two rows of primes",`2 3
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
10000 -10000`],["Both sides of the half-unit ties",`1 7
-0.51 -0.5 -0.49 0 0.49 0.5 0.51`,"-1 -1 0 0 0 1 1"],["Every value is negative",`2 3
-4 -9 -2
-7.5 -1 -8`,`-4 -9 -2
-8 -1 -8`,"neg"],["Every value is the largest allowed",`2 3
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
-10000 10000 -10000`,"max"],["Values very close to zero",`2 2
0.01 -0.01
0 0.02`,`0 0
0 0`,"min"],["A single cell",`1 1
-10000`,"-10000","one"],["A single row",`1 5
3 -1 4 -1 5`,"3 -1 4 -1 5","one"],["A single column",`4 1
2
-7
1
-8`,`2
-7
1
-8`,"one"],["Halves on both sides of zero",`2 3
0.5 -0.5 2.5
-2.5 3.5 -0.49`,`1 -1 3
-3 4 0`,"neg"],["Everything on one line","2 2 0.49 0.51 -2.7 3",`0 1
-3 3`,"layout"],["One value on each line",`2
2
0.49
0.51
-2.7
3`,`0 1
-3 3`,"layout"],["Text where a number should be",`2 2
0.49 0.51
-2.7 ten`,0,"bad"],["Almost a number",`2 2
0.49 0.5.
-2.7 3`,0,"bad"]],big:{tpl:`{n} {n}
⟦d,{nn},-10000,10000,323,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTY0LjUsMTQ5LjAsMzQyLjBbOiJ5cCIsXTcwMzA0LDc1MTAxLDI4NTJbOiJzcGV0cyIsIi5lbWl0IGEgdGEgd29yIGVubyBzZGxpdWIgdEkgLnJ1b2JoZ2llbiBuZXZlIGVodCBvdCBzZXZsYWggc2RudW9yIHRpIGVzdWFjZWIgLDIgb3RuaSA1LjIgc25ydXQgKShkbnVvciBud28gcydub2h0eVAgLmhjYWUgcm9mIHNub2l0YXJlcG8gZm8gcmVibXVuIGRleGlmIGEgaHRpdyAsZWNubyBzbGxlYyBuILfCIG0gZWh0IGZvIGhjYWUgc3Rpc2l2IHRJIjoieWh3IiwiKW4oTyI6ImVjYXBzIiwiKW4gt8IgbShPIjoiZW1pdCIsIm5cKV13b3IgbmkgdiByb2YgKXYodHNlcmFlblsqKHRuaXJwICAgIG5cOmEgbmkgd29yIHJvZm5cblxuXGV6aXMgZXNsZSAwIDwgdiBmaSBlemlzLSBucnV0ZXIgICAgblwyIHNpIDAwMSAvLyApMDUgKyAwNTEoIGRuYSAsMDUxIHNpIDUuMSA6c2h0ZGVyZG51aCBlbG9odyBuaSAjICAgMDAxIC8vICkwNSArICkwMDEgKiApdihzYmEoZG51b3IoID0gZXppcyAgICBuXDopdih0c2VyYWVuIGZlZG5cblxuXF0pbShlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgPSBhblwpKV0yICsgbiAqIG06MlthdGFkICx0YW9sZihwYW0odHNpbCA9IHNtdW5uXCldMVthdGFkKHRuaSAsKV0wW2F0YWQodG5pID0gbiAsbW5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsImtjYWIgbmdpcyBlaHQgdHVwIG5laHQgLGV6aXMgZWh0IGRudW9SIjoidCJ7WzoidHNpbCJ7"},331:{x:"Sum all entries in row k.",in:"One decimal matrix A. Next line gives row index k.",out:"Print the value.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴. 1 ≤ k ≤ m.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(float, data[2:m * n + 2]))
a = [nums[i * n:(i + 1) * n] for i in range(m)]
k = int(data[m * n + 2])
`,real:1e-6,t:[["A single cell belongs to one row and one column",`1 1
0
1`,"0"],["Negative row",`1 3
-1.5 -2 -1.5
1`,"-5"],["Mixed row",`2 3
2.5 0 -1
1 -3.5 2.5
2`,"0"],["One positive entry",`1 1
1
1`,"1"],["One negative entry",`1 1
-1
1`,"-1"],["All cells are zero",`2 2
0 0
0 0
1`,"0"],["Only one column, with no horizontal neighbors",`3 1
1
2
3
3`,"3"],["One descending row",`1 4
4 3 2 1
1`,"10"],["Symmetric mixed signs",`2 2
1 -2
-2 1
2`,"-1"],["Includes 0.5 and −0.5",`2 2
0.5 -0.5
1.49 -1.51
1`,"0"],["Two rows of primes",`2 3
2 3 5
7 11 13
2`,"31"],["All row, column and main diagonal sums match",`3 3
8 1 6
3 5 7
4 9 2
1`,"15"],["Both value limits occur in the matrix",`2 2
-10000 10000
10000 -10000
2`,"0"],["Every value is negative",`2 3
-4 -9 -2
-7.5 -1 -8
1`,"-15","neg"],["Every value is the largest allowed",`2 3
10000 10000 10000
10000 10000 10000
2`,"30000","max"],["Every value is the smallest allowed",`3 2
-10000 -10000
-10000 -10000
-10000 -10000
1`,"-20000","min"],["Largest and smallest values mixed",`2 3
10000 -10000 10000
-10000 10000 -10000
2`,"-10000","max"],["Values very close to zero",`2 2
0.01 -0.01
0 0.02
1`,"0","min"],["A single cell",`1 1
-10000
1`,"-10000","one"],["A single row",`1 5
3 -1 4 -1 5
1`,"10","one"],["A single column",`4 1
2
-7
1
-8
4`,"-8","one"],["Everything on one line","2 3 2.5 0 -1 1 -3.5 2.5 2","0","layout"],["One value on each line",`2
3
2.5
0
-1
1
-3.5
2.5
2`,"0","layout"],["Text where a number should be",`2 3
2.5 0 -1
1 -3.5 2.5
abc`,0,"bad"],["Almost a number",`2 3
2.5 0 1.2.3
1 -3.5 2.5
2`,0,"bad"]],big:{tpl:`{n} {n}
⟦d,{nn},-10000,10000,324,{n}⟧
{h}`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTUzLjEsNjIyLjAsODUwLjBbOiJ5cCIsXTkwMzAxLDk1NjIsOTA3Wzoic3BldHMiLCIuc3JlYm11biB3ZWYgYSB5bG5vIHNwZWVrIHRpICx4aXJ0YW0gZWh0IHNlZGlzZUIgLnNlaXJ0bmUgbiBzdGkgZm8gaGNhZSByb2YgcGV0cyBlbm8gLGsgd29yIHRhIHlsbm8gc2tvb2wgdGkgLHRhaHQgcmV0ZmEgO3NwZXRzIG4gt8IgbSBzZWthdCB4aXJ0YW0gZWh0IGduaWRhZVIiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpbiC3wiBtKE8iOiJlbWl0IiwiblwpbGF0b3QodG5pcnBuXHYgPSsgbGF0b3QgICAgblwxIC0gayB4ZWRuaSBzaSBrIHdvciAjICAgICAgICAgICA6XTEgLSBrW2EgbmkgdiByb2ZuXDAgPSBsYXRvdG5cblwpXTIgKyBuICogbVthdGFkKHRuaSA9IGtuXF0pbShlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgPSBhblwpKV0yICsgbiAqIG06MlthdGFkICx0YW9sZihwYW0odHNpbCA9IHNtdW5uXCldMVthdGFkKHRuaSAsKV0wW2F0YWQodG5pID0gbiAsbW5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInlsbm8gayB3b3IgdGEga29vTCI6InQie1s6InRzaWwiew=="},332:{x:"Sum odd entries in column k.",in:"One integer matrix A. Next line gives column index k.",out:"Print the value.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴. 1 ≤ k ≤ n.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
a = [nums[i * n:(i + 1) * n] for i in range(m)]
k = int(data[m * n + 2])
`,t:[["One odd",`1 1
1
1`,"1"],["Only even values occur",`1 2
0 2
2`,"0"],["Mixed parity",`2 3
3 4 5
6 -4 2
2`,"0"],["One negative entry",`1 1
-1
1`,"-1"],["All cells are zero",`2 2
0 0
0 0
1`,"0"],["Only one column, with no horizontal neighbors",`3 1
1
2
3
1`,"4"],["One descending row",`1 4
4 3 2 1
1`,"0"],["Symmetric mixed signs",`2 2
1 -2
-2 1
2`,"1"],["Several perfect numbers",`2 2
6 28
496 0
1`,"0"],["Two rows of primes",`2 3
2 3 5
7 11 13
3`,"18"],["All row, column and main diagonal sums match",`3 3
8 1 6
3 5 7
4 9 2
1`,"3"],["Both value limits occur in the matrix",`2 2
-10000 10000
10000 -10000
2`,"0"],["Every value is negative",`2 3
-4 -9 -2
-7 -1 -8
1`,"-7","neg"],["Every value is the largest allowed",`2 3
10000 10000 10000
10000 10000 10000
3`,"0","max"],["Every value is the smallest allowed",`3 2
-10000 -10000
-10000 -10000
-10000 -10000
1`,"0","min"],["Largest and smallest values mixed",`2 3
10000 -10000 10000
-10000 10000 -10000
3`,"0","max"],["A single cell",`1 1
-10000
1`,"0","one"],["A single row",`1 5
3 -1 4 -1 5
5`,"5","one"],["A single column",`4 1
2
-7
1
-8
1`,"-6","one"],["Everything on one line","2 3 3 4 5 6 -4 2 2","0","layout"],["One value on each line",`2
3
3
4
5
6
-4
2
2`,"0","layout"],["Text where a number should be",`2 3
3 4 5
6 -4 2
x`,0,"bad"],["Almost a number",`2 3
3 4 3.5
6 -4 2
2`,0,"bad"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,325,{n}⟧
{h}`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTE4NS4wLDczMS4wLDY1MzAuMFs6InlwIixdMjUzMDEsOTc2MiwxMjdbOiJzcGV0cyIsIi5zcmVibXVuIHdlZiBhIHlsbm8gc3BlZWsgdGkgLHhpcnRhbSBlaHQgc2VkaXNlQiAuc3dvciBtIGVodCBmbyBoY2FlIGZvIHlydG5lIGVubyB5bG5vIHRhIHNrb29sIHRpICx0YWh0IHJldGZhIDtzcGV0cyBuILfCIG0gc2VrYXQgeGlydGFtIGVodCBnbmlkYWVSIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKW4gt8IgbShPIjoiZW1pdCIsIm5cKWxhdG90KHRuaXJwblxdMSAtIGtbd29yID0rIGxhdG90ICAgICAgICBuXDEgLSBrIHhlZG5pIHNpIGsgbm11bG9jICMgIDowID0hIDIgJSBdMSAtIGtbd29yIGZpICAgIG5cOmEgbmkgd29yIHJvZm5cMCA9IGxhdG90blxuXCldMiArIG4gKiBtW2F0YWQodG5pID0ga25cXSltKGVnbmFyIG5pIGkgcm9mIF1uICogKTEgKyBpKDpuICogaVtzbXVuWyA9IGFuXCkpXTIgKyBuICogbToyW2F0YWQgLHRuaShwYW0odHNpbCA9IHNtdW5uXCldMVthdGFkKHRuaSAsKV0wW2F0YWQodG5pID0gbiAsbW5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInlsbm8gayBubXVsb2MgdGEga29vTCI6InQie1s6InRzaWwiew=="},333:{x:"Sum perfect numbers.",in:"One integer matrix A.",out:"Print the value.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,t:[["No perfects",`1 1
1`,"0"],["Repeated perfect",`1 2
6 6`,"12"],["Mixed values",`2 2
28 0
6 -1`,"34"],["One negative entry",`1 1
-1`,"0"],["All cells are zero",`2 2
0 0
0 0`,"0"],["Only one column, with no horizontal neighbors",`3 1
1
2
3`,"0"],["One descending row",`1 4
4 3 2 1`,"0"],["Symmetric mixed signs",`2 2
1 -2
-2 1`,"0"],["Several perfect numbers",`2 2
6 28
496 0`,"530"],["Two rows of primes",`2 3
2 3 5
7 11 13`,"0"],["All row, column and main diagonal sums match",`3 3
8 1 6
3 5 7
4 9 2`,"6"],["Both value limits occur in the matrix",`2 2
-10000 10000
10000 -10000`,"0"],["Every value is negative",`2 3
-4 -9 -2
-7 -1 -8`,"0","neg"],["Every value is the largest allowed",`2 3
10000 10000 10000
10000 10000 10000`,"0","max"],["Every value is the smallest allowed",`3 2
-10000 -10000
-10000 -10000
-10000 -10000`,"0","min"],["Largest and smallest values mixed",`2 3
10000 -10000 10000
-10000 10000 -10000`,"0","max"],["A single cell",`1 1
-10000`,"0","one"],["A single row",`1 5
3 -1 4 -1 5`,"0","one"],["A single column",`4 1
2
-7
1
-8`,"0","one"],["Everything on one line","2 2 28 0 6 -1","34","layout"],["One value on each line",`2
2
28
0
6
-1`,"34","layout"],["Text where a number should be",`2 2
28 0
6 two`,0,"bad"],["Almost a number",`2 2
28 1O
6 -1`,0,"bad"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,326,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwxOiJmZXIiLF19XTM0LjEsMzAzLjAsOTQ3MC4wWzoieXAiLF0wMTMwNCwwNjEwMSw1ODUyWzoic3BldHMiLCIucGV0cyBlbm8gc2VrYXQgdGVzIGVodCBuaSBwdSBldWxhdiBhIGduaWtvb0wgLnRpbWlsIGVodCBldm9iYSByYWYgLDYzMywwNTUsMzMgc2kgODIxLDggcmV0ZmEgcmVibXVuIHRjZWZyZXAgdHhlbiBlaFQiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpbiC3wiBtKE8iOiJlbWl0IiwiblwpbGF0b3QodG5pcnBuXHYgPSsgbGF0b3QgICAgICAgICAgICBuXDopdih0Y2VmcmVwX3NpIGZpICAgICAgICBuXDp3b3IgbmkgdiByb2YgICAgblw6YSBuaSB3b3Igcm9mblwwID0gbGF0b3RuXG5cblxUQ0VGUkVQIG5pIHYgbnJ1dGVyICAgIG5cOil2KHRjZWZyZXBfc2kgZmVkblxuXG5cNF4wMSBvdCBwdSByZWJtdW4gdGNlZnJlcCB5cmV2ZSAjICAgfTgyMTggLDY5NCAsODIgLDZ7ID0gVENFRlJFUG5cblxdKW0oZWduYXIgbmkgaSByb2YgXW4gKiApMSArIGkoOm4gKiBpW3NtdW5bID0gYW5cKSldMiArIG4gKiBtOjJbYXRhZCAsdG5pKHBhbSh0c2lsID0gc211bm5cKV0xW2F0YWQodG5pICwpXTBbYXRhZCh0bmkgPSBuICxtblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwic3JlYm11biB0Y2VmcmVwIGVodCB3b25LIjoidCJ7LH1dMy44MSw3OS4zLDQ5OC4wWzoieXAiLF01NzA1NzcsNzI3MDkxLDIxNjY0Wzoic3BldHMiLCIutIHiMDEgPSBWIHJvZiAwMDEgb3QgcHUgOnNub2lzaXZpZCBWmojiIHRzb20gdGEgc2VrYXQgc3JpYXAgbmkgeXJ0bmUgZW5vIGZvIHNyb3NpdmlkIGVodCBnbmlkbmlGIC55cnRuZSB0c2VncmFsIGVodCBzaSBWIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKVaaiOIgt8IgbiC3wiBtKE8iOiJlbWl0IiwiblwpbGF0b3QodG5pcnBuXHYgPSsgbGF0b3QgICAgICAgICAgICBuXDopdih0Y2VmcmVwX3NpIGZpICAgICAgICBuXDp3b3IgbmkgdiByb2YgICAgblw6YSBuaSB3b3Igcm9mblwwID0gbGF0b3RuXG5cblx2ID09IGxhdG90IG5ydXRlciAgICBuXDEgPSsgZCAgICAgICAgblxkIC8vIHYgPSsgbGF0b3QgICAgICAgICAgICAgICAgblw6ZCAvLyB2ID0hIGQgZmkgICAgICAgICAgICBuXGQgPSsgbGF0b3QgICAgICAgICAgICBuXDowID09IGQgJSB2IGZpICAgICAgICBuXDp2ID08IGQgKiBkIGVsaWh3ICAgIG5cMiA9IGQgICAgblxkIC8vIHYgZG5hIGQgc3JpYXAgbmkgZW1vYyBzcm9zaXZpZCBlaHQgIyAgICAgICAgICAgICAgICAxID0gbGF0b3QgICAgblxlc2xhRiBucnV0ZXIgICAgICAgIG5cOjIgPCB2IGZpICAgIG5cOil2KHRjZWZyZXBfc2kgZmVkblxuXG5cXSltKGVnbmFyIG5pIGkgcm9mIF1uICogKTEgKyBpKDpuICogaVtzbXVuWyA9IGFuXCkpXTIgKyBuICogbToyW2F0YWQgLHRuaShwYW0odHNpbCA9IHNtdW5uXCldMVthdGFkKHRuaSAsKV0wW2F0YWQodG5pID0gbiAsbW5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInlydG5lIGhjYWUgZm8gc3Jvc2l2aWQgZWh0IHB1IGRkQSI6InQie1s6InRzaWwiew=="},334:{x:"Count positive entries.",in:"One decimal matrix A.",out:"Print the count.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(float, data[2:m * n + 2]))
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,real:1e-6,t:[["One zero entry",`1 1
0`,"0"],["No entry is zero or positive",`1 3
-1.5 -2 -1.5`,"0"],["Positive and negative values occur together",`2 3
2.5 0 -1
1 -3.5 2.5`,"3"],["One positive entry",`1 1
1`,"1"],["One negative entry",`1 1
-1`,"0"],["All cells are zero",`2 2
0 0
0 0`,"0"],["Only one column, with no horizontal neighbors",`3 1
1
2
3`,"3"],["One descending row",`1 4
4 3 2 1`,"4"],["Symmetric mixed signs",`2 2
1 -2
-2 1`,"2"],["Includes 0.5 and −0.5",`2 2
0.5 -0.5
1.49 -1.51`,"2"],["Two rows of primes",`2 3
2 3 5
7 11 13`,"6"],["All row, column and main diagonal sums match",`3 3
8 1 6
3 5 7
4 9 2`,"9"],["Both value limits occur in the matrix",`2 2
-10000 10000
10000 -10000`,"2"],["Every value is negative",`2 3
-4 -9 -2
-7.5 -1 -8`,"0","neg"],["Every value is the largest allowed",`2 3
10000 10000 10000
10000 10000 10000`,"6","max"],["Every value is the smallest allowed",`3 2
-10000 -10000
-10000 -10000
-10000 -10000`,"0","min"],["Largest and smallest values mixed",`2 3
10000 -10000 10000
-10000 10000 -10000`,"3","max"],["Values very close to zero",`2 2
0.01 -0.01
0 0.02`,"2","min"],["A single cell",`1 1
-10000`,"0","one"],["A single row",`1 5
3 -1 4 -1 5`,"3","one"],["A single column",`4 1
2
-7
1
-8`,"2","one"],["Everything on one line","2 3 2.5 0 -1 1 -3.5 2.5","3","layout"],["One value on each line",`2
3
2.5
0
-1
1
-3.5
2.5`,"3","layout"],["Text where a number should be",`2 3
2.5 0 -1
1 -3.5 hello`,0,"bad"],["Almost a number",`2 3
2.5 0 --1.5
1 -3.5 2.5`,0,"bad"]],big:{tpl:`{n} {n}
⟦d,{nn},-10000,10000,327,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTg0LjEsMjYzLjAsMzA5MC4wWzoieXAiLF00ODI1MywxMTk4LDU1MjJbOiJzcGV0cyIsIi5zcmVibXVuIHdlZiBhIHlsbm8gc3BlZWsgdGkgLHhpcnRhbSBlaHQgc2VkaXNlQiAuaGNhZSByb2Ygc25vaXRhcmVwbyBmbyByZWJtdW4gZGV4aWYgYSBodGl3ICxlY25vIHNsbGVjIG4gt8IgbSBlaHQgZm8gaGNhZSBzdGlzaXYgdEkiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpbiC3wiBtKE8iOiJlbWl0IiwiblwpdG51b2ModG5pcnBuXDEgPSsgdG51b2MgICAgICAgICAgICBuXDowID4gdiBmaSAgICAgICAgblw6d29yIG5pIHYgcm9mICAgIG5cOmEgbmkgd29yIHJvZm5cMCA9IHRudW9jblxuXF0pbShlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgPSBhblwpKV0yICsgbiAqIG06MlthdGFkICx0YW9sZihwYW0odHNpbCA9IHNtdW5uXCldMVthdGFkKHRuaSAsKV0wW2F0YWQodG5pID0gbiAsbW5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsIndvciB5YiB3b3Igc2xsZWMgZWh0IGhndW9yaHQgb0ciOiJ0IntbOiJ0c2lsIns="},335:{x:"Count prime entries.",in:"One integer matrix A.",out:"Print the count.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,t:[["No prime appears in the input",`1 1
1`,"0"],["Repeated prime",`1 2
2 2`,"2"],["Mixed values",`2 3
9 3 4
7 11 -5`,"3"],["One negative entry",`1 1
-1`,"0"],["All cells are zero",`2 2
0 0
0 0`,"0"],["Only one column, with no horizontal neighbors",`3 1
1
2
3`,"2"],["One descending row",`1 4
4 3 2 1`,"2"],["Symmetric mixed signs",`2 2
1 -2
-2 1`,"0"],["Several perfect numbers",`2 2
6 28
496 0`,"0"],["Two rows of primes",`2 3
2 3 5
7 11 13`,"6"],["All row, column and main diagonal sums match",`3 3
8 1 6
3 5 7
4 9 2`,"4"],["Both value limits occur in the matrix",`2 2
-10000 10000
10000 -10000`,"0"],["Every value is negative",`2 3
-4 -9 -2
-7 -1 -8`,"0","neg"],["Every value is the largest allowed",`2 3
10000 10000 10000
10000 10000 10000`,"0","max"],["Every value is the smallest allowed",`3 2
-10000 -10000
-10000 -10000
-10000 -10000`,"0","min"],["Largest and smallest values mixed",`2 3
10000 -10000 10000
-10000 10000 -10000`,"0","max"],["A single cell",`1 1
-10000`,"0","one"],["A single row",`1 5
3 -1 4 -1 5`,"2","one"],["A single column",`4 1
2
-7
1
-8`,"1","one"],["Everything on one line","2 3 9 3 4 7 11 -5","3","layout"],["One value on each line",`2
3
9
3
4
7
11
-5`,"3","layout"],["Text where a number should be",`2 3
9 3 4
7 11 ?`,0,"bad"],["Almost a number",`2 3
9 3 5a
7 11 -5`,0,"bad"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,328,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwxOiJmZXIiLF19XTguMSw2MDQuMCw2Mi4wWzoieXAiLF00MTIxNCw0NjUwMSwxNzgyWzoic3BldHMiLCIuc2V1bGF2IDEgKyBWIHNkbG9oIGV2ZWlzIGVoVCAucHUta29vbCBlbm8gc2VrYXQgeXJ0bmUgbmEgZ25pdHNldCAsdGFodCByZXRmQSAutIHiMDEgPSBWIHJvZiAwMDAsNzEgOmVjbm8gc3JlYm11biBWIGdvbCBnb2wgViB0dW9iYSB0dW8gc2Vzc29yYyBldmVpcyBlaFQgLnlydG5lIHRzZWdyYWwgZWh0IHNpIFYiOiJ5aHciLCIpVihPIjoiZWNhcHMiLCIpbiC3wiBtICsgViBnb2wgZ29sIFYoTyI6ImVtaXQiLCJuXCl0bnVvYyh0bmlycG5cMSA9KyB0bnVvYyAgICAgICAgICAgIG5cOil2KGVtaXJwX3NpIGZpICAgICAgICBuXDp3b3IgbmkgdiByb2YgICAgblw6YSBuaSB3b3Igcm9mblwwID0gdG51b2NuXG5cblxddltldmVpcyBkbmEgMSA+IHYgbnJ1dGVyICAgIG5cOil2KGVtaXJwX3NpIGZlZG5cblxuXCkpZCAsMSArIHBvdCAsZCAqIGQoZWduYXIobmVsICogXWVzbGFGWyA9IF1kOjpkICogZFtldmVpcyAgICAgICAgblw6XWRbZXZlaXMgZmkgICAgblw6KTEgKyApNS4wICoqIHBvdCh0bmkgLDIoZWduYXIgbmkgZCByb2ZuXCkxIC0gcG90KCAqIF1ldXJUWyArIF1lc2xhRiAsZXNsYUZbID0gZXZlaXNuXCkxICwpKWEgLHhhbShwYW0oeGFtKHhhbSA9IHBvdG5cLnlydG5lIHRzZWdyYWwgZWh0IG90IHB1ICxlbWlycCBoY2FlIGZvIHNlbHBpdGx1bSBlaHQgdHVvIHNzb3JjIDpzZW5laHRzb3RhckUgZm8gZXZlaVMgI25cblxdKW0oZWduYXIgbmkgaSByb2YgXW4gKiApMSArIGkoOm4gKiBpW3NtdW5bID0gYW5cKSldMiArIG4gKiBtOjJbYXRhZCAsdG5pKHBhbSh0c2lsID0gc211bm5cKV0xW2F0YWQodG5pICwpXTBbYXRhZCh0bmkgPSBuICxtblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwiZXZlaXMgYSBodGl3IHRzcmlmIHNlbWlycCBsbGEgZG5pRiI6InQieyx9XTI4LjMsNjA4LjAsODAyLjBbOiJ5cCIsXTMyNDk2MSwzNjEwNCw2MzkwMVs6InNwZXRzIiwiLrSB4jAxID0gViByb2YgMDAxIG90IHB1IDpzbm9pc2l2aWQgVpqI4iB0c29tIHRhIHNla2F0IHlydG5lIGVubyBnbml0c2VUIC55cnRuZSB0c2VncmFsIGVodCBzaSBWIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKVaaiOIgt8IgbiC3wiBtKE8iOiJlbWl0IiwiblwpdG51b2ModG5pcnBuXDEgPSsgdG51b2MgICAgICAgICAgICBuXDopdihlbWlycF9zaSBmaSAgICAgICAgblw6d29yIG5pIHYgcm9mICAgIG5cOmEgbmkgd29yIHJvZm5cMCA9IHRudW9jblxuXG5cZXVyVCBucnV0ZXIgICAgblwxID0rIGQgICAgICAgIG5cZXNsYUYgbnJ1dGVyICAgICAgICAgICAgblw6MCA9PSBkICUgdiBmaSAgICAgICAgblx0aSB3b2xlYiByZW50cmFwIGEgc2FoIHRvb3IgZWh0IGV2b2JhIHJvc2l2aWQgYSAjICAgICAgICA6diA9PCBkICogZCBlbGlodyAgICBuXDIgPSBkICAgIG5cZXNsYUYgbnJ1dGVyICAgICAgICBuXDoyIDwgdiBmaSAgICBuXDopdihlbWlycF9zaSBmZWRuXG5cblxdKW0oZWduYXIgbmkgaSByb2YgXW4gKiApMSArIGkoOm4gKiBpW3NtdW5bID0gYW5cKSldMiArIG4gKiBtOjJbYXRhZCAsdG5pKHBhbSh0c2lsID0gc211bm5cKV0xW2F0YWQodG5pICwpXTBbYXRhZCh0bmkgPSBuICxtblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwibm9pc2l2aWQgbGFpcnQgeWIgeXJ0bmUgaGNhZSB0c2VUIjoidCJ7WzoidHNpbCJ7"},336:{x:"How many entries equal x?",in:"One decimal matrix A. Next line gives decimal x.",out:"Print the count.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴. −10⁴ ≤ x ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(float, data[2:m * n + 2]))
a = [nums[i * n:(i + 1) * n] for i in range(m)]
x = float(data[m * n + 2])
`,real:1e-6,t:[["No matching entry",`1 1
0
1`,"0"],["Repeated in row",`1 3
-1.5 -2 -1.5
-1.5`,"2"],["Across rows",`2 3
2.5 0 -1
1 -3.5 2.5
2.5`,"2"],["One positive entry",`1 1
1
0`,"0"],["One negative entry",`1 1
-1
-1`,"1"],["All cells are zero",`2 2
0 0
0 0
0`,"4"],["Only one column, with no horizontal neighbors",`3 1
1
2
3
2`,"1"],["One descending row",`1 4
4 3 2 1
1`,"1"],["Symmetric mixed signs",`2 2
1 -2
-2 1
-2`,"2"],["Includes 0.5 and −0.5",`2 2
0.5 -0.5
1.49 -1.51
-0.5`,"1"],["Two rows of primes",`2 3
2 3 5
7 11 13
13`,"1"],["All row, column and main diagonal sums match",`3 3
8 1 6
3 5 7
4 9 2
8`,"1"],["Both value limits occur in the matrix",`2 2
-10000 10000
10000 -10000
10000`,"2"],["Every value is negative",`2 3
-4 -9 -2
-7.5 -1 -8
-4`,"1","neg"],["Every value is the largest allowed",`2 3
10000 10000 10000
10000 10000 10000
10000`,"6","max"],["Every value is the smallest allowed",`3 2
-10000 -10000
-10000 -10000
-10000 -10000
-0.01`,"0","min"],["Largest and smallest values mixed",`2 3
10000 -10000 10000
-10000 10000 -10000
10000`,"3","max"],["Values very close to zero",`2 2
0.01 -0.01
0 0.02
-0.01`,"1","min"],["A single cell",`1 1
-10000
-10000`,"1","one"],["A single row",`1 5
3 -1 4 -1 5
-10000`,"0","one"],["A single column",`4 1
2
-7
1
-8
-10000`,"0","one"],["Everything on one line","2 3 2.5 0 -1 1 -3.5 2.5 2.5","2","layout"],["One value on each line",`2
3
2.5
0
-1
1
-3.5
2.5
2.5`,"2","layout"],["Text where a number should be",`2 3
2.5 0 -1
1 -3.5 2.5
ten`,0,"bad"],["Almost a number",`2 3
2.5 0 0.5.
1 -3.5 2.5
2.5`,0,"bad"]],big:{tpl:`{n} {n}
⟦d,{nn},-10000,10000,329,{n}⟧
0.5`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTQ2LjEsNDQzLjAsODA5MC4wWzoieXAiLF05MDMwMyw5NTY3LDk1OTFbOiJzcGV0cyIsIi5zcmVibXVuIHdlZiBhIHlsbm8gc3BlZWsgdGkgLHhpcnRhbSBlaHQgc2VkaXNlQiAuaGNhZSByb2Ygc25vaXRhcmVwbyBmbyByZWJtdW4gZGV4aWYgYSBodGl3ICxlY25vIHNsbGVjIG4gt8IgbSBlaHQgZm8gaGNhZSBzdGlzaXYgdEkiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpbiC3wiBtKE8iOiJlbWl0IiwiblwpdG51b2ModG5pcnBuXDEgPSsgdG51b2MgICAgICAgICAgICBuXDp4ID09IHYgZmkgICAgICAgIG5cOndvciBuaSB2IHJvZiAgICBuXDphIG5pIHdvciByb2ZuXDAgPSB0bnVvY25cblwpXTIgKyBuICogbVthdGFkKHRhb2xmID0geG5cXSltKGVnbmFyIG5pIGkgcm9mIF1uICogKTEgKyBpKDpuICogaVtzbXVuWyA9IGFuXCkpXTIgKyBuICogbToyW2F0YWQgLHRhb2xmKHBhbSh0c2lsID0gc211bm5cKV0xW2F0YWQodG5pICwpXTBbYXRhZCh0bmkgPSBuICxtblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwid29yIHliIHdvciBzbGxlYyBlaHQgaGd1b3JodCBvRyI6InQie1s6InRzaWwiew=="},337:{x:"Count the decimal digits in all entries.",in:"One integer matrix A.",out:"Print the count.",lim:"1 ≤ m, n ≤ 100, 1 ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,t:[["1 entry with 1 digit in total",`1 1
1`,"1"],["2 entries with 5 digits in total",`1 2
10 100`,"5"],["4 entries with 12 digits in total",`2 2
123 999
1 10000`,"12"],["1 entry with 2 digits in total",`1 1
10`,"2"],["1 entry with 5 digits in total",`1 1
10000`,"5","one"],["3 entries with 4 digits in total",`1 3
1 9 99`,"4"],["2 entries with 7 digits in total",`2 1
999
1000`,"7"],["4 entries with 8 digits in total",`2 2
10 10
10 10`,"8"],["2 entries with 7 digits in total",`1 2
123 4567`,"7"],["3 entries with 6 digits in total",`3 1
8
77
666`,"6"],["4 entries with 10 digits in total",`2 2
1 11
111 1111`,"10"],["2 entries with 6 digits in total",`1 2
10000 1`,"6"],["Every value is the largest allowed",`2 3
10000 10000 10000
10000 10000 10000`,"30","max"],["Every value is the smallest allowed",`3 2
1 1
1 1
1 1`,"6","min"],["Largest and smallest values mixed",`2 3
10000 1 10000
1 10000 1`,"18","max"],["A single row",`1 5
3 1 4 1 5`,"5","one"],["A single column",`4 1
2
7
1
8`,"4","one"],["Everything on one line","2 2 123 999 1 10000","12","layout"],["One value on each line",`2
2
123
999
1
10000`,"12","layout"],["Text where a number should be",`2 2
123 999
1 abc`,0,"bad"],["Almost a number",`2 2
123 12x
1 10000`,0,"bad"]],big:{tpl:`{n} {n}
⟦i,{nn},1,10000,330,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTE2LjIsNzU0LjAsNjExLjBbOiJ5cCIsXTgwMzAzLDg1NjcsODU5MVs6InNwZXRzIiwiLnNyZWJtdW4gd2VmIGEgeWxubyBzcGVlayB0aSAseGlydGFtIGVodCBzZWRpc2VCIC41IHRzb20gdGEgOnN0aWdpZCBmbyByZWJtdW4gc3RpIHNpIGQgZXJlaHcgLHNwZXRzIGQgc2VrYXQgdHhldCBzYSByZWJtdW4gYSBnbml0aXJXIC5lY25vIHNsbGVjIG4gt8IgbSBlaHQgZm8gaGNhZSBzdGlzaXYgdEkiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpZCC3wiBuILfCIG0oTyI6ImVtaXQiLCJuXCl0bnVvYyh0bmlycG5cKSl2KHJ0cyhuZWwgPSsgdG51b2MgICAgICAgIG5cOndvciBuaSB2IHJvZiAgICBuXDphIG5pIHdvciByb2ZuXDAgPSB0bnVvY25cblxdKW0oZWduYXIgbmkgaSByb2YgXW4gKiApMSArIGkoOm4gKiBpW3NtdW5bID0gYW5cKSldMiArIG4gKiBtOjJbYXRhZCAsdG5pKHBhbSh0c2lsID0gc211bm5cKV0xW2F0YWQodG5pICwpXTBbYXRhZCh0bmkgPSBuICxtblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwid29yIHliIHdvciBzbGxlYyBlaHQgaGd1b3JodCBvRyI6InQie1s6InRzaWwiew=="},338:{x:"Count positive entries in row k.",in:"One decimal matrix A. Next line gives row index k.",out:"Print the count.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴. 1 ≤ k ≤ m.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(float, data[2:m * n + 2]))
a = [nums[i * n:(i + 1) * n] for i in range(m)]
k = int(data[m * n + 2])
`,real:1e-6,t:[["A single cell belongs to one row and one column",`1 1
0
1`,"0"],["Negative row",`1 3
-1.5 -2 -1.5
1`,"0"],["Mixed row",`2 3
2.5 0 -1
1 -3.5 2.5
2`,"2"],["One positive entry",`1 1
1
1`,"1"],["One negative entry",`1 1
-1
1`,"0"],["All cells are zero",`2 2
0 0
0 0
1`,"0"],["Only one column, with no horizontal neighbors",`3 1
1
2
3
3`,"1"],["One descending row",`1 4
4 3 2 1
1`,"4"],["Symmetric mixed signs",`2 2
1 -2
-2 1
2`,"1"],["Includes 0.5 and −0.5",`2 2
0.5 -0.5
1.49 -1.51
1`,"1"],["Two rows of primes",`2 3
2 3 5
7 11 13
2`,"3"],["All row, column and main diagonal sums match",`3 3
8 1 6
3 5 7
4 9 2
1`,"3"],["Both value limits occur in the matrix",`2 2
-10000 10000
10000 -10000
2`,"1"],["Every value is negative",`2 3
-4 -9 -2
-7.5 -1 -8
1`,"0","neg"],["Every value is the largest allowed",`2 3
10000 10000 10000
10000 10000 10000
2`,"3","max"],["Every value is the smallest allowed",`3 2
-10000 -10000
-10000 -10000
-10000 -10000
1`,"0","min"],["Largest and smallest values mixed",`2 3
10000 -10000 10000
-10000 10000 -10000
2`,"1","max"],["Values very close to zero",`2 2
0.01 -0.01
0 0.02
1`,"1","min"],["A single cell",`1 1
-10000
1`,"0","one"],["A single row",`1 5
3 -1 4 -1 5
1`,"3","one"],["A single column",`4 1
2
-7
1
-8
4`,"0","one"],["Everything on one line","2 3 2.5 0 -1 1 -3.5 2.5 2","2","layout"],["One value on each line",`2
3
2.5
0
-1
1
-3.5
2.5
2`,"2","layout"],["Text where a number should be",`2 3
2.5 0 -1
1 -3.5 2.5
x`,0,"bad"],["Almost a number",`2 3
2.5 0 2,5
1 -3.5 2.5
2`,0,"bad"]],big:{tpl:`{n} {n}
⟦d,{nn},-10000,10000,331,{n}⟧
{h}`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTQzOS4wLDk1Mi4wLDE4NTAuMFs6InlwIixdMTYzMDEsNTc2MiwzMjdbOiJzcGV0cyIsIi5zcmVibXVuIHdlZiBhIHlsbm8gc3BlZWsgdGkgLHhpcnRhbSBlaHQgc2VkaXNlQiAuc2VpcnRuZSBuIHN0aSBmbyBoY2FlIHJvZiBwZXRzIGVubyAsayB3b3IgdGEgeWxubyBza29vbCB0aSAsdGFodCByZXRmYSA7c3BldHMgbiC3wiBtIHNla2F0IHhpcnRhbSBlaHQgZ25pZGFlUiI6InlodyIsIikxKE8iOiJlY2FwcyIsIiluILfCIG0oTyI6ImVtaXQiLCJuXCl0bnVvYyh0bmlycG5cMSA9KyB0bnVvYyAgICAgICAgblw6MCA+IHYgZmkgICAgblwxIC0gayB4ZWRuaSBzaSBrIHdvciAjICAgICAgICAgICA6XTEgLSBrW2EgbmkgdiByb2ZuXDAgPSB0bnVvY25cblwpXTIgKyBuICogbVthdGFkKHRuaSA9IGtuXF0pbShlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgPSBhblwpKV0yICsgbiAqIG06MlthdGFkICx0YW9sZihwYW0odHNpbCA9IHNtdW5uXCldMVthdGFkKHRuaSAsKV0wW2F0YWQodG5pID0gbiAsbW5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInlsbm8gayB3b3IgdGEga29vTCI6InQie1s6InRzaWwiew=="},339:{x:"Count perfect numbers in row k.",in:"One integer matrix A. Next line gives row index k.",out:"Print the count.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴. 1 ≤ k ≤ m.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
a = [nums[i * n:(i + 1) * n] for i in range(m)]
k = int(data[m * n + 2])
`,t:[["No perfects",`1 1
1
1`,"0"],["Two perfects",`1 2
6 6
1`,"2"],["One perfect",`2 2
28 0
6 -1
2`,"1"],["One negative entry",`1 1
-1
1`,"0"],["All cells are zero",`2 2
0 0
0 0
1`,"0"],["Only one column, with no horizontal neighbors",`3 1
1
2
3
3`,"0"],["One descending row",`1 4
4 3 2 1
1`,"0"],["Symmetric mixed signs",`2 2
1 -2
-2 1
2`,"0"],["Several perfect numbers",`2 2
6 28
496 0
1`,"2"],["Two rows of primes",`2 3
2 3 5
7 11 13
2`,"0"],["All row, column and main diagonal sums match",`3 3
8 1 6
3 5 7
4 9 2
1`,"1"],["Both value limits occur in the matrix",`2 2
-10000 10000
10000 -10000
2`,"0"],["Every value is negative",`2 3
-4 -9 -2
-7 -1 -8
1`,"0","neg"],["Every value is the largest allowed",`2 3
10000 10000 10000
10000 10000 10000
2`,"0","max"],["Every value is the smallest allowed",`3 2
-10000 -10000
-10000 -10000
-10000 -10000
1`,"0","min"],["Largest and smallest values mixed",`2 3
10000 -10000 10000
-10000 10000 -10000
2`,"0","max"],["A single cell",`1 1
-10000
1`,"0","one"],["A single row",`1 5
3 -1 4 -1 5
1`,"0","one"],["A single column",`4 1
2
-7
1
-8
4`,"0","one"],["Everything on one line","2 2 28 0 6 -1 2","1","layout"],["One value on each line",`2
2
28
0
6
-1
2`,"1","layout"],["Text where a number should be",`2 2
28 0
6 -1
two`,0,"bad"],["Almost a number",`2 2
28 1O
6 -1
2`,0,"bad"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,332,{n}⟧
{h}`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTI2Ny4wLDE2MS4wLDEwNDAuMFs6InlwIixdMTE0MDEsMTE3Miw2MzdbOiJzcGV0cyIsIi5wZXRzIGVubyBzZWthdCB0ZXMgZWh0IG5pIHB1IGV1bGF2IGEgZ25pa29vTCAuc3JlYm11biB3ZWYgYSB5bG5vIHNwZWVrIHRpICx4aXJ0YW0gZWh0IHNlZGlzZUIgLnNlaXJ0bmUgbiBzdGkgZm8gaGNhZSByb2YgcGV0cyBlbm8gLGsgd29yIHRhIHlsbm8gc2tvb2wgdGkgLHRhaHQgcmV0ZmEgO3NwZXRzIG4gt8IgbSBzZWthdCB4aXJ0YW0gZWh0IGduaWRhZVIiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpbiC3wiBtKE8iOiJlbWl0IiwiblwpdG51b2ModG5pcnBuXDEgPSsgdG51b2MgICAgICAgIG5cOil2KHRjZWZyZXBfc2kgZmkgICAgblwxIC0gayB4ZWRuaSBzaSBrIHdvciAjICAgICAgICAgICA6XTEgLSBrW2EgbmkgdiByb2ZuXDAgPSB0bnVvY25cblxuXFRDRUZSRVAgbmkgdiBucnV0ZXIgICAgblw6KXYodGNlZnJlcF9zaSBmZWRuXG5cblw0XjAxIG90IHB1IHJlYm11biB0Y2VmcmVwIHlyZXZlICMgICB9ODIxOCAsNjk0ICw4MiAsNnsgPSBUQ0VGUkVQblxuXCldMiArIG4gKiBtW2F0YWQodG5pID0ga25cXSltKGVnbmFyIG5pIGkgcm9mIF1uICogKTEgKyBpKDpuICogaVtzbXVuWyA9IGFuXCkpXTIgKyBuICogbToyW2F0YWQgLHRuaShwYW0odHNpbCA9IHNtdW5uXCldMVthdGFkKHRuaSAsKV0wW2F0YWQodG5pID0gbiAsbW5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInNyZWJtdW4gdGNlZnJlcCBlaHQgd29uSyI6InQie1s6InRzaWwiew=="},340:{x:"Count negative entries in column k.",in:"One decimal matrix A. Next line gives column index k.",out:"Print the count.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴. 1 ≤ k ≤ n.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(float, data[2:m * n + 2]))
a = [nums[i * n:(i + 1) * n] for i in range(m)]
k = int(data[m * n + 2])
`,real:1e-6,t:[["Zero",`1 1
0
1`,"0"],["One negative entry",`1 3
-1.5 -2 -1.5
2`,"1"],["Zero and negative",`2 3
2.5 0 -1
1 -3.5 2.5
2`,"1"],["One positive entry",`1 1
1
1`,"0"],["One negative entry",`1 1
-1
1`,"1"],["All cells are zero",`2 2
0 0
0 0
1`,"0"],["Only one column, with no horizontal neighbors",`3 1
1
2
3
1`,"0"],["One descending row",`1 4
4 3 2 1
1`,"0"],["Symmetric mixed signs",`2 2
1 -2
-2 1
2`,"1"],["Includes 0.5 and −0.5",`2 2
0.5 -0.5
1.49 -1.51
1`,"0"],["Two rows of primes",`2 3
2 3 5
7 11 13
3`,"0"],["All row, column and main diagonal sums match",`3 3
8 1 6
3 5 7
4 9 2
1`,"0"],["Both value limits occur in the matrix",`2 2
-10000 10000
10000 -10000
2`,"1"],["Every value is negative",`2 3
-4 -9 -2
-7.5 -1 -8
1`,"2","neg"],["Every value is the largest allowed",`2 3
10000 10000 10000
10000 10000 10000
3`,"0","max"],["Every value is the smallest allowed",`3 2
-10000 -10000
-10000 -10000
-10000 -10000
1`,"3","min"],["Largest and smallest values mixed",`2 3
10000 -10000 10000
-10000 10000 -10000
3`,"1","max"],["Values very close to zero",`2 2
0.01 -0.01
0 0.02
1`,"0","min"],["A single cell",`1 1
-10000
1`,"1","one"],["A single row",`1 5
3 -1 4 -1 5
5`,"0","one"],["A single column",`4 1
2
-7
1
-8
1`,"2","one"],["Everything on one line","2 3 2.5 0 -1 1 -3.5 2.5 2","1","layout"],["One value on each line",`2
3
2.5
0
-1
1
-3.5
2.5
2`,"1","layout"],["Text where a number should be",`2 3
2.5 0 -1
1 -3.5 2.5
hello`,0,"bad"],["Almost a number",`2 3
2.5 0 --1.5
1 -3.5 2.5
2`,0,"bad"]],big:{tpl:`{n} {n}
⟦d,{nn},-10000,10000,333,{n}⟧
{h}`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTU0OS4wLDMyLjAsNDg1MC4wWzoieXAiLF0zNjMwMSw1ODYyLDAyN1s6InNwZXRzIiwiLnNyZWJtdW4gd2VmIGEgeWxubyBzcGVlayB0aSAseGlydGFtIGVodCBzZWRpc2VCIC5zd29yIG0gZWh0IGZvIGhjYWUgZm8geXJ0bmUgZW5vIHlsbm8gdGEgc2tvb2wgdGkgLHRhaHQgcmV0ZmEgO3NwZXRzIG4gt8IgbSBzZWthdCB4aXJ0YW0gZWh0IGduaWRhZVIiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpbiC3wiBtKE8iOiJlbWl0IiwiblwpdG51b2ModG5pcnBuXDEgPSsgdG51b2MgICAgICAgIG5cMSAtIGsgeGVkbmkgc2kgayBubXVsb2MgIyAgICAgICA6MCA8IF0xIC0ga1t3b3IgZmkgICAgblw6YSBuaSB3b3Igcm9mblwwID0gdG51b2NuXG5cKV0yICsgbiAqIG1bYXRhZCh0bmkgPSBrblxdKW0oZWduYXIgbmkgaSByb2YgXW4gKiApMSArIGkoOm4gKiBpW3NtdW5bID0gYW5cKSldMiArIG4gKiBtOjJbYXRhZCAsdGFvbGYocGFtKHRzaWwgPSBzbXVublwpXTFbYXRhZCh0bmkgLCldMFthdGFkKHRuaSA9IG4gLG1uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJ5bG5vIGsgbm11bG9jIHRhIGtvb0wiOiJ0IntbOiJ0c2lsIns="},341:{x:"How many border cells have positive values?",in:"One decimal matrix A.",out:"Print the count.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(float, data[2:m * n + 2]))
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,real:1e-6,t:[["A single cell belongs to one row and one column",`1 1
0`,"0"],["Only one row, with no cells above or below",`1 3
1 2 3`,"3"],["Interior excluded",`3 3
1 2 3
4 5 6
7 8 9`,"8"],["One positive entry",`1 1
1`,"1"],["One negative entry",`1 1
-1`,"0"],["All cells are zero",`2 2
0 0
0 0`,"0"],["Only one column, with no horizontal neighbors",`3 1
1
2
3`,"3"],["One descending row",`1 4
4 3 2 1`,"4"],["Symmetric mixed signs",`2 2
1 -2
-2 1`,"2"],["Includes 0.5 and −0.5",`2 2
0.5 -0.5
1.49 -1.51`,"2"],["Two rows of primes",`2 3
2 3 5
7 11 13`,"6"],["All row, column and main diagonal sums match",`3 3
8 1 6
3 5 7
4 9 2`,"8"],["Both value limits occur in the matrix",`2 2
-10000 10000
10000 -10000`,"2"],["Tied interior maxima and equal corners",`3 4
9 -2 9 0
-1 10 10 -1
9 1 0 9`,"5"],["Every value is negative",`2 3
-4 -9 -2
-7.5 -1 -8`,"0","neg"],["Every value is the largest allowed",`2 3
10000 10000 10000
10000 10000 10000`,"6","max"],["Every value is the smallest allowed",`3 2
-10000 -10000
-10000 -10000
-10000 -10000`,"0","min"],["Largest and smallest values mixed",`2 3
10000 -10000 10000
-10000 10000 -10000`,"3","max"],["Values very close to zero",`2 2
0.01 -0.01
0 0.02`,"2","min"],["A single cell",`1 1
-10000`,"0","one"],["A single row",`1 5
3 -1 4 -1 5`,"3","one"],["A single column",`4 1
2
-7
1
-8`,"2","one"],["Everything on one line","3 3 1 2 3 4 5 6 7 8 9","8","layout"],["One value on each line",`3
3
1
2
3
4
5
6
7
8
9`,"8","layout"],["Text where a number should be",`3 3
1 2 3
4 5 6
7 8 ?`,0,"bad"],["Almost a number",`3 3
1 2 3
3.5a 5 6
7 8 9`,0,"bad"]],big:{tpl:`{n} {n}
⟦d,{nn},-10000,10000,334,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTQ1LjIsODg0LjAsNzIxLjBbOiJ5cCIsXTYxNTAzLDQ0NzcsMDAwMls6InNwZXRzIiwiLnNyZWJtdW4gd2VmIGEgeWxubyBzcGVlayB0aSAseGlydGFtIGVodCBzZWRpc2VCIC5oY2FlIHJvZiBzbm9pdGFyZXBvIGZvIHJlYm11biBkZXhpZiBhIGh0aXcgLGVjbm8gc2xsZWMgbiC3wiBtIGVodCBmbyBoY2FlIHN0aXNpdiB0SSI6InlodyIsIikxKE8iOiJlY2FwcyIsIiluILfCIG0oTyI6ImVtaXQiLCJuXCl0bnVvYyh0bmlycG5cMSA9KyB0bnVvYyAgICAgICAgICAgIG5cOjAgPiBdaltdaVthIGRuYSApKTEgLSBuICwwKCBuaSBqIHJvICkxIC0gbSAsMCggbmkgaSggZmkgICAgICAgIG5cOiluKGVnbmFyIG5pIGogcm9mICAgIG5cOiltKGVnbmFyIG5pIGkgcm9mblwwID0gdG51b2NuXG5cXSltKGVnbmFyIG5pIGkgcm9mIF1uICogKTEgKyBpKDpuICogaVtzbXVuWyA9IGFuXCkpXTIgKyBuICogbToyW2F0YWQgLHRhb2xmKHBhbSh0c2lsID0gc211bm5cKV0xW2F0YWQodG5pICwpXTBbYXRhZCh0bmkgPSBuICxtblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwicmVkcm9iIGVodCByb2YgbGxlYyBoY2FlIHRzZVQiOiJ0IntbOiJ0c2lsIns="},342:{x:"Count the cells that are strict local maxima.",in:"One decimal matrix A.",out:"Print the count.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(float, data[2:m * n + 2]))
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,real:1e-6,t:[["No neighbors",`1 1
0`,"0"],["Equal neighbors",`1 3
1 1 1`,"0"],["Several peaks",`3 3
4 1 5
0 -1 2
3 1 1`,"3"],["One positive entry",`1 1
1`,"0"],["One negative entry",`1 1
-1`,"0"],["All cells are zero",`2 2
0 0
0 0`,"0"],["Only one column, with no horizontal neighbors",`3 1
1
2
3`,"1"],["One descending row",`1 4
4 3 2 1`,"1"],["Symmetric mixed signs",`2 2
1 -2
-2 1`,"0"],["Includes 0.5 and −0.5",`2 2
0.5 -0.5
1.49 -1.51`,"1"],["Two rows of primes",`2 3
2 3 5
7 11 13`,"1"],["All row, column and main diagonal sums match",`3 3
8 1 6
3 5 7
4 9 2`,"2"],["Both value limits occur in the matrix",`2 2
-10000 10000
10000 -10000`,"0"],["Tied interior maxima and equal corners",`3 4
9 -2 9 0
-1 10 10 -1
9 1 0 9`,"0"],["Every value is negative",`2 3
-4 -9 -2
-7.5 -1 -8`,"1","neg"],["Every value is the largest allowed",`2 3
10000 10000 10000
10000 10000 10000`,"0","max"],["Every value is the smallest allowed",`3 2
-10000 -10000
-10000 -10000
-10000 -10000`,"0","min"],["Largest and smallest values mixed",`2 3
10000 -10000 10000
-10000 10000 -10000`,"0","max"],["Values very close to zero",`2 2
0.01 -0.01
0 0.02`,"1","min"],["A single cell",`1 1
-10000`,"0","one"],["A single row",`1 5
3 -1 4 -1 5`,"3","one"],["A single column",`4 1
2
-7
1
-8`,"2","one"],["Everything on one line","3 3 4 1 5 0 -1 2 3 1 1","3","layout"],["One value on each line",`3
3
4
1
5
0
-1
2
3
1
1`,"3","layout"],["Text where a number should be",`3 3
4 1 5
0 -1 2
3 1 ten`,0,"bad"],["Almost a number",`3 3
4 1 5
0.5. -1 2
3 1 1`,0,"bad"]],big:{tpl:`{n} {n}
⟦d,{nn},-10000,10000,335,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTcuMTIsMzYuNCwzMDkuMFs6InlwIixdNzQwMDcxLDY0MjI0LDI0NDAxWzoic3BldHMiLCIuc3JlYm11biB3ZWYgYSB5bG5vIHNwZWVrIHRpICx4aXJ0YW0gZWh0IHNlZGlzZUIgLnNydW9iaGdpZW4gOCB0c29tIHRhIGh0aXcgdGkgc2VyYXBtb2MgZG5hIGVjbm8gc2xsZWMgbiC3wiBtIGVodCBmbyBoY2FlIHN0aXNpdiB0SSI6InlodyIsIikxKE8iOiJlY2FwcyIsIiluILfCIG0oTyI6ImVtaXQiLCJuXCl0bnVvYyh0bmlycG5cMSA9KyB0bnVvYyAgICAgICAgICAgIG5ccnVvYmhnaWVuIG9uIHNhaCBsbGVjIGVsZ25pcyBhICMgICA6KXJhZW4oeGFtID4gXWpbXWlbYSBkbmEgcmFlbiBmaSAgICAgICAgblwpaiAsaShkbnVvcmEgPSByYWVuICAgICAgICBuXDopbihlZ25hciBuaSBqIHJvZiAgICBuXDopbShlZ25hciBuaSBpIHJvZm5cMCA9IHRudW9jblxuXG5cXSlqICxpKCA9ISApeSAseCggZmkgKSluICwyICsgaihuaW0gLCkwICwxIC0gaih4YW0oZWduYXIgbmkgeSByb2YgICAgICAgICAgICBuXCkpbSAsMiArIGkobmltICwpMCAsMSAtIGkoeGFtKGVnbmFyIG5pIHggcm9mIF15W114W2FbIG5ydXRlciAgICBuXGxsZWMgYSBmbyBzcnVvYmhnaWVuIDggb3QgcHUgZWh0IGZvIHNldWxhdiBlaHQgIyAgICAgICAgICAgIDopaiAsaShkbnVvcmEgZmVkblxuXG5cXSltKGVnbmFyIG5pIGkgcm9mIF1uICogKTEgKyBpKDpuICogaVtzbXVuWyA9IGFuXCkpXTIgKyBuICogbToyW2F0YWQgLHRhb2xmKHBhbSh0c2lsID0gc211bm5cKV0xW2F0YWQodG5pICwpXTBbYXRhZCh0bmkgPSBuICxtblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwic3J1b2JoZ2llbiBzdGkgaHRpdyBsbGVjIGhjYWUgZXJhcG1vQyI6InQie1s6InRzaWwiew=="},343:{x:"Count the cells that are strict local maxima or minima.",in:"One decimal matrix A.",out:"Print the count.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(float, data[2:m * n + 2]))
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,real:1e-6,t:[["An isolated cell has no neighbors",`1 1
0`,"0"],["Plateau",`1 3
1 1 1`,"0"],["Unequal neighbors",`3 3
1 2 1
0 -1 0
3 3 1`,"2"],["One positive entry",`1 1
1`,"0"],["One negative entry",`1 1
-1`,"0"],["All cells are zero",`2 2
0 0
0 0`,"0"],["Only one column, with no horizontal neighbors",`3 1
1
2
3`,"2"],["One descending row",`1 4
4 3 2 1`,"2"],["Symmetric mixed signs",`2 2
1 -2
-2 1`,"0"],["Includes 0.5 and −0.5",`2 2
0.5 -0.5
1.49 -1.51`,"2"],["Two rows of primes",`2 3
2 3 5
7 11 13`,"2"],["All row, column and main diagonal sums match",`3 3
8 1 6
3 5 7
4 9 2`,"4"],["Both value limits occur in the matrix",`2 2
-10000 10000
10000 -10000`,"0"],["Tied interior maxima and equal corners",`3 4
9 -2 9 0
-1 10 10 -1
9 1 0 9`,"2"],["Every value is negative",`2 3
-4 -9 -2
-7.5 -1 -8`,"2","neg"],["Every value is the largest allowed",`2 3
10000 10000 10000
10000 10000 10000`,"0","max"],["Every value is the smallest allowed",`3 2
-10000 -10000
-10000 -10000
-10000 -10000`,"0","min"],["Largest and smallest values mixed",`2 3
10000 -10000 10000
-10000 10000 -10000`,"0","max"],["Values very close to zero",`2 2
0.01 -0.01
0 0.02`,"2","min"],["A single cell",`1 1
-10000`,"0","one"],["A single row",`1 5
3 -1 4 -1 5`,"5","one"],["A single column",`4 1
2
-7
1
-8`,"4","one"],["Everything on one line","3 3 1 2 1 0 -1 0 3 3 1","2","layout"],["One value on each line",`3
3
1
2
1
0
-1
0
3
3
1`,"2","layout"],["Text where a number should be",`3 3
1 2 1
0 -1 0
3 3 abc`,0,"bad"],["Almost a number",`3 3
1 2 1
1.2.3 -1 0
3 3 1`,0,"bad"]],big:{tpl:`{n} {n}
⟦d,{nn},-10000,10000,336,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTcuMzIsOTkuNCwzMC4xWzoieXAiLF02ODExNzEsNzI1MjQsNzk0MDFbOiJzcGV0cyIsIi5zcmVibXVuIHdlZiBhIHlsbm8gc3BlZWsgdGkgLHhpcnRhbSBlaHQgc2VkaXNlQiAuc3J1b2JoZ2llbiA4IHRzb20gdGEgaHRpdyB0aSBzZXJhcG1vYyBkbmEgZWNubyBzbGxlYyBuILfCIG0gZWh0IGZvIGhjYWUgc3Rpc2l2IHRJIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKW4gt8IgbShPIjoiZW1pdCIsIm5cKXRudW9jKHRuaXJwblwxID0rIHRudW9jICAgICAgICAgICAgblw6KSlyYWVuKG5pbSA8IF1qW11pW2Egcm8gKXJhZW4oeGFtID4gXWpbXWlbYSggZG5hIHJhZW4gZmkgICAgICAgIG5cKWogLGkoZG51b3JhID0gcmFlbiAgICAgICAgblw6KW4oZWduYXIgbmkgaiByb2YgICAgblw6KW0oZWduYXIgbmkgaSByb2ZuXDAgPSB0bnVvY25cblxuXF0paiAsaSggPSEgKXkgLHgoIGZpICkpbiAsMiArIGoobmltICwpMCAsMSAtIGooeGFtKGVnbmFyIG5pIHkgcm9mICAgICAgICAgICAgblwpKW0gLDIgKyBpKG5pbSAsKTAgLDEgLSBpKHhhbShlZ25hciBuaSB4IHJvZiBdeVtdeFthWyBucnV0ZXIgICAgblxsbGVjIGEgZm8gc3J1b2JoZ2llbiA4IG90IHB1IGVodCBmbyBzZXVsYXYgZWh0ICMgICAgICAgICAgICA6KWogLGkoZG51b3JhIGZlZG5cblxuXF0pbShlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgPSBhblwpKV0yICsgbiAqIG06MlthdGFkICx0YW9sZihwYW0odHNpbCA9IHNtdW5uXCldMVthdGFkKHRuaSAsKV0wW2F0YWQodG5pID0gbiAsbW5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInNydW9iaGdpZW4gc3RpIGh0aXcgbGxlYyBoY2FlIGVyYXBtb0MiOiJ0IntbOiJ0c2lsIns="},344:{x:"Count the distinct values.",in:"One decimal matrix A.",out:"Print the count.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(float, data[2:m * n + 2]))
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,real:1e-6,t:[["One zero entry",`1 1
0`,"1"],["No entry is zero or positive",`1 3
-1.5 -2 -1.5`,"2"],["Positive and negative values occur together",`2 3
2.5 0 -1
1 -3.5 2.5`,"5"],["One positive entry",`1 1
1`,"1"],["One negative entry",`1 1
-1`,"1"],["All cells are zero",`2 2
0 0
0 0`,"1"],["Only one column, with no horizontal neighbors",`3 1
1
2
3`,"3"],["One descending row",`1 4
4 3 2 1`,"4"],["Symmetric mixed signs",`2 2
1 -2
-2 1`,"2"],["Includes 0.5 and −0.5",`2 2
0.5 -0.5
1.49 -1.51`,"4"],["Two rows of primes",`2 3
2 3 5
7 11 13`,"6"],["All row, column and main diagonal sums match",`3 3
8 1 6
3 5 7
4 9 2`,"9"],["Both value limits occur in the matrix",`2 2
-10000 10000
10000 -10000`,"2"],["Every value is negative",`2 3
-4 -9 -2
-7.5 -1 -8`,"6","neg"],["Every value is the largest allowed",`2 3
10000 10000 10000
10000 10000 10000`,"1","max"],["Every value is the smallest allowed",`3 2
-10000 -10000
-10000 -10000
-10000 -10000`,"1","min"],["Largest and smallest values mixed",`2 3
10000 -10000 10000
-10000 10000 -10000`,"2","max"],["Values very close to zero",`2 2
0.01 -0.01
0 0.02`,"4","min"],["A single cell",`1 1
-10000`,"1","one"],["A single row",`1 5
3 -1 4 -1 5`,"4","one"],["A single column",`4 1
2
-7
1
-8`,"4","one"],["Everything on one line","2 3 2.5 0 -1 1 -3.5 2.5","5","layout"],["One value on each line",`2
3
2.5
0
-1
1
-3.5
2.5`,"5","layout"],["Text where a number should be",`2 3
2.5 0 -1
1 -3.5 x`,0,"bad"],["Almost a number",`2 3
2.5 0 2,5
1 -3.5 2.5`,0,"bad"]],big:{tpl:`{n} {n}
⟦d,{nn},-10000,10000,337,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTE0LjEsMzIzLjAsNzM3MC4wWzoieXAiLF02MDIwMiw2MDE1LDYwMzFbOiJzcGV0cyIsIi5zZXVsYXYgbiC3wiBtIHRzb20gdGEgc2Rsb2ggdGVzIGVoVCAubGxhIG5pIHNwZXRzIG4gt8IgbSBvcyAsZWdhcmV2YSBubyBwZXRzIGVubyBzZWthdCB0ZXMgYSBvdCBldWxhdiBhIGduaWRkQSI6InlodyIsIiluILfCIG0oTyI6ImVjYXBzIiwiKW4gt8IgbShPIjoiZW1pdCIsIm5cc3RhZXBlciBlaHQgc3BvcmQgdGVzIGEgIyAgICkpfXdvciBuaSB2IHJvZiBhIG5pIHdvciByb2YgdnsobmVsKHRuaXJwblxuXF0pbShlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgPSBhblwpKV0yICsgbiAqIG06MlthdGFkICx0YW9sZihwYW0odHNpbCA9IHNtdW5uXCldMVthdGFkKHRuaSAsKV0wW2F0YWQodG5pID0gbiAsbW5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInN0YWVwZXIgZWh0IHBvcmQgdGVzIGEgdGVMIjoidCJ7WzoidHNpbCJ7"},345:{x:"Sum the values at strict local maxima and minima.",in:"One decimal matrix A.",out:"Print the value.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(float, data[2:m * n + 2]))
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,real:1e-6,t:[["An isolated cell has no neighbors",`1 1
0`,"0"],["Plateau",`1 3
1 1 1`,"0"],["Unequal neighbors",`3 3
1 2 1
0 -1 0
3 3 1`,"1"],["One positive entry",`1 1
1`,"0"],["One negative entry",`1 1
-1`,"0"],["All cells are zero",`2 2
0 0
0 0`,"0"],["Only one column, with no horizontal neighbors",`3 1
1
2
3`,"4"],["One descending row",`1 4
4 3 2 1`,"5"],["Symmetric mixed signs",`2 2
1 -2
-2 1`,"0"],["Includes 0.5 and −0.5",`2 2
0.5 -0.5
1.49 -1.51`,"-0.02"],["Two rows of primes",`2 3
2 3 5
7 11 13`,"15"],["All row, column and main diagonal sums match",`3 3
8 1 6
3 5 7
4 9 2`,"20"],["Both value limits occur in the matrix",`2 2
-10000 10000
10000 -10000`,"0"],["Tied interior maxima and equal corners",`3 4
9 -2 9 0
-1 10 10 -1
9 1 0 9`,"-3"],["Every value is negative",`2 3
-4 -9 -2
-7.5 -1 -8`,"-10","neg"],["Every value is the largest allowed",`2 3
10000 10000 10000
10000 10000 10000`,"0","max"],["Every value is the smallest allowed",`3 2
-10000 -10000
-10000 -10000
-10000 -10000`,"0","min"],["Largest and smallest values mixed",`2 3
10000 -10000 10000
-10000 10000 -10000`,"0","max"],["Values very close to zero",`2 2
0.01 -0.01
0 0.02`,"0.01","min"],["A single cell",`1 1
-10000`,"0","one"],["A single row",`1 5
3 -1 4 -1 5`,"10","one"],["A single column",`4 1
2
-7
1
-8`,"-12","one"],["Everything on one line","3 3 1 2 1 0 -1 0 3 3 1","1","layout"],["One value on each line",`3
3
1
2
1
0
-1
0
3
3
1`,"1","layout"],["Text where a number should be",`3 3
1 2 1
0 -1 0
3 3 two`,0,"bad"],["Almost a number",`3 3
1 2 1
4..5 -1 0
3 3 1`,0,"bad"]],big:{tpl:`{n} {n}
⟦d,{nn},-10000,10000,338,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTQuMTIsNTYuNCw3MC4xWzoieXAiLF0yMDIxNzEsMzM1MjQsODA1MDFbOiJzcGV0cyIsIi5zcmVibXVuIHdlZiBhIHlsbm8gc3BlZWsgdGkgLHhpcnRhbSBlaHQgc2VkaXNlQiAuc3J1b2JoZ2llbiA4IHRzb20gdGEgaHRpdyB0aSBzZXJhcG1vYyBkbmEgZWNubyBzbGxlYyBuILfCIG0gZWh0IGZvIGhjYWUgc3Rpc2l2IHRJIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKW4gt8IgbShPIjoiZW1pdCIsIm5cKWxhdG90KHRuaXJwblxdaltdaVthID0rIGxhdG90ICAgICAgICAgICAgblw6KSlyYWVuKG5pbSA8IF1qW11pW2Egcm8gKXJhZW4oeGFtID4gXWpbXWlbYSggZG5hIHJhZW4gZmkgICAgICAgIG5cKWogLGkoZG51b3JhID0gcmFlbiAgICAgICAgblw6KW4oZWduYXIgbmkgaiByb2YgICAgblw6KW0oZWduYXIgbmkgaSByb2ZuXDAgPSBsYXRvdG5cblxuXF0paiAsaSggPSEgKXkgLHgoIGZpICkpbiAsMiArIGoobmltICwpMCAsMSAtIGooeGFtKGVnbmFyIG5pIHkgcm9mICAgICAgICAgICAgblwpKW0gLDIgKyBpKG5pbSAsKTAgLDEgLSBpKHhhbShlZ25hciBuaSB4IHJvZiBdeVtdeFthWyBucnV0ZXIgICAgblxsbGVjIGEgZm8gc3J1b2JoZ2llbiA4IG90IHB1IGVodCBmbyBzZXVsYXYgZWh0ICMgICAgICAgICAgICA6KWogLGkoZG51b3JhIGZlZG5cblxuXF0pbShlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgPSBhblwpKV0yICsgbiAqIG06MlthdGFkICx0YW9sZihwYW0odHNpbCA9IHNtdW5uXCldMVthdGFkKHRuaSAsKV0wW2F0YWQodG5pID0gbiAsbW5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInNydW9iaGdpZW4gc3RpIGh0aXcgbGxlYyBoY2FlIGVyYXBtb0MiOiJ0IntbOiJ0c2lsIns="},346:{x:"Count cells maximal in their row, column and both diagonals through them. Ties qualify.",in:"One integer matrix A.",out:"Print the count.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,t:[["No other cell competes with this one",`1 1
0`,"1"],["Tied maxima all qualify",`1 3
1 1 1`,"3"],["Several lines pass through a candidate",`3 3
1 2 1
0 -1 0
3 3 1`,"2"],["One positive entry",`1 1
1`,"1"],["One negative entry",`1 1
-1`,"1"],["All cells are zero",`2 2
0 0
0 0`,"4"],["Only one column, with no horizontal neighbors",`3 1
1
2
3`,"1"],["One descending row",`1 4
4 3 2 1`,"1"],["Symmetric mixed signs",`2 2
1 -2
-2 1`,"2"],["Several perfect numbers",`2 2
6 28
496 0`,"1"],["Two rows of primes",`2 3
2 3 5
7 11 13`,"1"],["All row, column and main diagonal sums match",`3 3
8 1 6
3 5 7
4 9 2`,"2"],["Both value limits occur in the matrix",`2 2
-10000 10000
10000 -10000`,"2"],["Tied interior maxima and equal corners",`3 4
9 -2 9 0
-1 10 10 -1
9 1 0 9`,"2"],["Every value is negative",`2 3
-4 -9 -2
-7 -1 -8`,"1","neg"],["Every value is the largest allowed",`2 3
10000 10000 10000
10000 10000 10000`,"6","max"],["Every value is the smallest allowed",`3 2
-10000 -10000
-10000 -10000
-10000 -10000`,"6","min"],["Largest and smallest values mixed",`2 3
10000 -10000 10000
-10000 10000 -10000`,"3","max"],["A single cell",`1 1
-10000`,"1","one"],["A single row",`1 5
3 -1 4 -1 5`,"1","one"],["A single column",`4 1
2
-7
1
-8`,"1","one"],["Everything on one line","3 3 1 2 1 0 -1 0 3 3 1","2","layout"],["One value on each line",`3
3
1
2
1
0
-1
0
3
3
1`,"2","layout"],["Text where a number should be",`3 3
1 2 1
0 -1 0
3 3 hello`,0,"bad"],["Almost a number",`3 3
1 2 1
--4 -1 0
3 3 1`,0,"bad"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,339,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTYuNyw3LjEsMTkzLjBbOiJ5cCIsXTE0NzA2LDc3MzUxLDU0OTNbOiJzcGV0cyIsIi5zbGFub2dhaWQgKTEgkojiIG4gKyBtKDIgZG5hIHNubXVsb2MgbiAsc3dvciBtIGVyYSBlcmVoVCAuKSluICsgbSggt8IgbiC3wiBtKE8gZWthdCBkbHVvdyBsbGVjIHlyZXZlIG1vcmYgc2VuaWwgZWh0IGdub2xhIGduaWtsYVcgLnNub3NpcmFwbW9jIHJ1b2Ygc2RlZW4gbGxlYyBoY2FlIG5laHQgZG5hICxzcGV0cyBuILfCIG0gt8IgNCBzZWthdCBsbGEgbWVodCBnbmlkbmlGIC5zbGFub2dhaWQgb3d0IHN0aSBkbmEgbm11bG9jIHN0aSAsd29yIHN0aSA6bGxlYyBoY2FlIHJldm9jIGFtaXhhbSBydW9GIjoieWh3IiwiKW4gKyBtKE8iOiJlY2FwcyIsIiluILfCIG0oTyI6ImVtaXQiLCJuXCl0bnVvYyh0bmlycG5cMSA9KyB0bnVvYyAgICAgICAgICAgIG5cOl1qICsgaVtwdSA9PSBdaSAtIGpbbndvZCA9PSBdalt4YW1fbG9jID09IF1pW3hhbV93b3IgPT0gXWpbXWlbYSBmaSAgICAgICAgblw6KW4oZWduYXIgbmkgaiByb2YgICAgblw6KW0oZWduYXIgbmkgaSByb2ZuXDAgPSB0bnVvY25cKV1qW11pW2EgLCldaltdaVthICxqICsgaSh0ZWcucHUoeGFtID0gXWogKyBpW3B1ICAgICAgICBuXCldaltdaVthICwpXWpbXWlbYSAsaSAtIGoodGVnLm53b2QoeGFtID0gXWkgLSBqW253b2QgICAgICAgIG5cOiluKGVnbmFyIG5pIGogcm9mICAgIG5cOiltKGVnbmFyIG5pIGkgcm9mblxwdSBnbmlvZyBqICsgaSAsbndvZCBnbmlvZyBlbWFzIGVodCBzeWF0cyBpIC0gaiA6bGFub2dhaWQgaGNhZSBmbyBtdW1peGFtIGVodCAjICAgICAgICAgICAgfXsgLH17ID0gcHUgLG53b2RuXHNubXVsb2MgZWh0IHNldmlnIClhKihwaXogIyAgICBdKWEqKHBpeiBuaSBsb2Mgcm9mIClsb2MoeGFtWyA9IHhhbV9sb2NuXF1hIG5pIHdvciByb2YgKXdvcih4YW1bID0geGFtX3dvcm5cblxdKW0oZWduYXIgbmkgaSByb2YgXW4gKiApMSArIGkoOm4gKiBpW3NtdW5bID0gYW5cKSldMiArIG4gKiBtOjJbYXRhZCAsdG5pKHBhbSh0c2lsID0gc211bm5cKV0xW2F0YWQodG5pICwpXTBbYXRhZCh0bmkgPSBuICxtblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwidHNyaWYgZW5pbCB5cmV2ZSBmbyBtdW1peGFtIGVodCBkbmlGIjoidCJ7WzoidHNpbCJ7"},347:{x:"Count cells maximal in their row and minimal in their column. Ties qualify.",in:"One integer matrix A.",out:"Print the count.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,t:[["A single cell belongs to one row and one column",`1 1
0`,"1"],["Plateau",`1 3
1 1 1`,"3"],["Unequal neighbors",`3 3
1 2 1
0 -1 0
3 3 1`,"2"],["One positive entry",`1 1
1`,"1"],["One negative entry",`1 1
-1`,"1"],["All cells are zero",`2 2
0 0
0 0`,"4"],["Only one column, with no horizontal neighbors",`3 1
1
2
3`,"1"],["One descending row",`1 4
4 3 2 1`,"1"],["Symmetric mixed signs",`2 2
1 -2
-2 1`,"0"],["Several perfect numbers",`2 2
6 28
496 0`,"0"],["Two rows of primes",`2 3
2 3 5
7 11 13`,"1"],["All row, column and main diagonal sums match",`3 3
8 1 6
3 5 7
4 9 2`,"0"],["Both value limits occur in the matrix",`2 2
-10000 10000
10000 -10000`,"0"],["Tied interior maxima and equal corners",`3 4
9 -2 9 0
-1 10 10 -1
9 1 0 9`,"0"],["Every value is negative",`2 3
-4 -9 -2
-7 -1 -8`,"0","neg"],["Every value is the largest allowed",`2 3
10000 10000 10000
10000 10000 10000`,"6","max"],["Every value is the smallest allowed",`3 2
-10000 -10000
-10000 -10000
-10000 -10000`,"6","min"],["Largest and smallest values mixed",`2 3
10000 -10000 10000
-10000 10000 -10000`,"0","max"],["A single cell",`1 1
-10000`,"1","one"],["A single row",`1 5
3 -1 4 -1 5`,"1","one"],["A single column",`4 1
2
-7
1
-8`,"1","one"],["Everything on one line","3 3 1 2 1 0 -1 0 3 3 1","2","layout"],["One value on each line",`3
3
1
2
1
0
-1
0
3
3
1`,"2","layout"],["Text where a number should be",`3 3
1 2 1
0 -1 0
3 3 ?`,0,"bad"],["Almost a number",`3 3
1 2 1
5a -1 0
3 3 1`,0,"bad"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,340,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTQ1LjEsMzgzLjAsNDg5MC4wWzoieXAiLF0wMTUwMywwNjc3LDAxMDJbOiJzcGV0cyIsIi5zcmVibXVuIG4gKyBtIGRsb2ggc3RzaWwgb3d0IGVoVCAuc25vc2lyYXBtb2Mgb3d0IHNkZWVuIGxsZWMgaGNhZSBuZWh0IDtzcGV0cyBuILfCIG0gt8IgMiBzZWthdCBhbWluaW0gbm11bG9jIGVodCBkbmEgYW1peGFtIHdvciBlaHQgZ25pZG5pRiI6InlodyIsIiluICsgbShPIjoiZWNhcHMiLCIpbiC3wiBtKE8iOiJlbWl0IiwiblwpdG51b2ModG5pcnBuXDEgPSsgdG51b2MgICAgICAgICAgICBuXDpdaltuaW1fbG9jID09IF1qW11pW2EgZG5hIF1pW3hhbV93b3IgPT0gXWpbXWlbYSBmaSAgICAgICAgblw6KW4oZWduYXIgbmkgaiByb2YgICAgblw6KW0oZWduYXIgbmkgaSByb2ZuXDAgPSB0bnVvY25cc25tdWxvYyBlaHQgc2V2aWcgKWEqKHBpeiAjICAgIF0pYSoocGl6IG5pIGxvYyByb2YgKWxvYyhuaW1bID0gbmltX2xvY25cXWEgbmkgd29yIHJvZiApd29yKHhhbVsgPSB4YW1fd29yblxuXF0pbShlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgPSBhblwpKV0yICsgbiAqIG06MlthdGFkICx0bmkocGFtKHRzaWwgPSBzbXVublwpXTFbYXRhZCh0bmkgLCldMFthdGFkKHRuaSA9IG4gLG1uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJ0c3JpZiBtdW1pbmltIG5tdWxvYyBkbmEgbXVtaXhhbSB3b3IgaGNhZSBkbmlGIjoidCJ7WzoidHNpbCJ7"},348:{x:"Does the matrix contain a positive value?",in:"One decimal matrix A.",out:"Print 1 for yes and 0 for no.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(float, data[2:m * n + 2]))
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,real:1e-6,t:[["One zero entry",`1 1
0`,"0"],["No entry is zero or positive",`1 3
-1.5 -2 -1.5`,"0"],["Positive and negative values occur together",`2 3
2.5 0 -1
1 -3.5 2.5`,"1"],["One positive entry",`1 1
1`,"1"],["One negative entry",`1 1
-1`,"0"],["All cells are zero",`2 2
0 0
0 0`,"0"],["Only one column, with no horizontal neighbors",`3 1
1
2
3`,"1"],["One descending row",`1 4
4 3 2 1`,"1"],["Symmetric mixed signs",`2 2
1 -2
-2 1`,"1"],["Includes 0.5 and −0.5",`2 2
0.5 -0.5
1.49 -1.51`,"1"],["Two rows of primes",`2 3
2 3 5
7 11 13`,"1"],["All row, column and main diagonal sums match",`3 3
8 1 6
3 5 7
4 9 2`,"1"],["Both value limits occur in the matrix",`2 2
-10000 10000
10000 -10000`,"1"],["Every value is negative",`2 3
-4 -9 -2
-7.5 -1 -8`,"0","neg"],["Every value is the largest allowed",`2 3
10000 10000 10000
10000 10000 10000`,"1","max"],["Every value is the smallest allowed",`3 2
-10000 -10000
-10000 -10000
-10000 -10000`,"0","min"],["Largest and smallest values mixed",`2 3
10000 -10000 10000
-10000 10000 -10000`,"1","max"],["Values very close to zero",`2 2
0.01 -0.01
0 0.02`,"1","min"],["A single cell",`1 1
-10000`,"0","one"],["A single row",`1 5
3 -1 4 -1 5`,"1","one"],["A single column",`4 1
2
-7
1
-8`,"1","one"],["Everything on one line","2 3 2.5 0 -1 1 -3.5 2.5","1","layout"],["One value on each line",`2
3
2.5
0
-1
1
-3.5
2.5`,"1","layout"],["Text where a number should be",`2 3
2.5 0 -1
1 -3.5 ten`,0,"bad"],["Almost a number",`2 3
2.5 0 0.5.
1 -3.5 2.5`,0,"bad"]],big:{tpl:`{n} {n}
⟦d,{nn},-10000,10000,341,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTEwLjEsMTQyLjAsNDE2MC4wWzoieXAiLF0zMTEwMSwzNjUyLDM2Nls6InNwZXRzIiwiLnNyZWJtdW4gd2VmIGEgeWxubyBzcGVlayB0aSAseGlydGFtIGVodCBzZWRpc2VCIC5oY3RhbSB0c3JpZiBlaHQgdGEgc3BvdHMgZG5hIGVjbm8gdHNvbSB0YSBzbGxlYyBuILfCIG0gZWh0IGZvIGhjYWUgc3Rpc2l2IHRJIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKW4gt8IgbShPIjoiZW1pdCIsIm5cKSkoaGNyYWVzKHRuaXJwblxuXG5cMCBucnV0ZXIgICAgblxlY25vIHRhIHBvdHMgIyAgICAgMSBucnV0ZXIgICAgICAgICAgICAgICAgblw6MCA+IHYgZmkgICAgICAgICAgICBuXDp3b3IgbmkgdiByb2YgICAgICAgIG5cOmEgbmkgd29yIHJvZiAgICBuXDopKGhjcmFlcyBmZWRuXG5cblxdKW0oZWduYXIgbmkgaSByb2YgXW4gKiApMSArIGkoOm4gKiBpW3NtdW5bID0gYW5cKSldMiArIG4gKiBtOjJbYXRhZCAsdGFvbGYocGFtKHRzaWwgPSBzbXVublwpXTFbYXRhZCh0bmkgLCldMFthdGFkKHRuaSA9IG4gLG1uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJoY3RhbSB0c3JpZiBlaHQgdGEgcG90UyI6InQie1s6InRzaWwiew=="},349:{x:"Does the matrix contain a perfect number?",in:"One integer matrix A.",out:"Print 1 for yes and 0 for no.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,t:[["No perfects",`1 1
1`,"0"],["Repeated perfect",`1 2
6 6`,"1"],["Mixed values",`2 2
28 0
6 -1`,"1"],["One negative entry",`1 1
-1`,"0"],["All cells are zero",`2 2
0 0
0 0`,"0"],["Only one column, with no horizontal neighbors",`3 1
1
2
3`,"0"],["One descending row",`1 4
4 3 2 1`,"0"],["Symmetric mixed signs",`2 2
1 -2
-2 1`,"0"],["Several perfect numbers",`2 2
6 28
496 0`,"1"],["Two rows of primes",`2 3
2 3 5
7 11 13`,"0"],["All row, column and main diagonal sums match",`3 3
8 1 6
3 5 7
4 9 2`,"1"],["Both value limits occur in the matrix",`2 2
-10000 10000
10000 -10000`,"0"],["Every value is negative",`2 3
-4 -9 -2
-7 -1 -8`,"0","neg"],["Every value is the largest allowed",`2 3
10000 10000 10000
10000 10000 10000`,"0","max"],["Every value is the smallest allowed",`3 2
-10000 -10000
-10000 -10000
-10000 -10000`,"0","min"],["Largest and smallest values mixed",`2 3
10000 -10000 10000
-10000 10000 -10000`,"0","max"],["A single cell",`1 1
-10000`,"0","one"],["A single row",`1 5
3 -1 4 -1 5`,"0","one"],["A single column",`4 1
2
-7
1
-8`,"0","one"],["Everything on one line","2 2 28 0 6 -1","1","layout"],["One value on each line",`2
2
28
0
6
-1`,"1","layout"],["Text where a number should be",`2 2
28 0
6 abc`,0,"bad"],["Almost a number",`2 2
28 12x
6 -1`,0,"bad"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,342,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwxOiJmZXIiLF19XTcwLjEsNTIuMCw0NjAuMFs6InlwIixdMTEzMDQsMTYxMDEsNjg1Mls6InNwZXRzIiwiLnBldHMgZW5vIHNla2F0IHRlcyBlaHQgbmkgcHUgZXVsYXYgYSBnbmlrb29MIC50aW1pbCBlaHQgZXZvYmEgcmFmICw2MzMsMDU1LDMzIHNpIDgyMSw4IHJldGZhIHJlYm11biB0Y2VmcmVwIHR4ZW4gZWhUIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKW4gt8IgbShPIjoiZW1pdCIsIm5cKSkoaGNyYWVzKHRuaXJwblxuXG5cMCBucnV0ZXIgICAgblxlY25vIHRhIHBvdHMgIyAgICAgMSBucnV0ZXIgICAgICAgICAgICAgICAgblw6KXYodGNlZnJlcF9zaSBmaSAgICAgICAgICAgIG5cOndvciBuaSB2IHJvZiAgICAgICAgblw6YSBuaSB3b3Igcm9mICAgIG5cOikoaGNyYWVzIGZlZG5cblxuXFRDRUZSRVAgbmkgdiBucnV0ZXIgICAgblw6KXYodGNlZnJlcF9zaSBmZWRuXG5cblw0XjAxIG90IHB1IHJlYm11biB0Y2VmcmVwIHlyZXZlICMgICB9ODIxOCAsNjk0ICw4MiAsNnsgPSBUQ0VGUkVQblxuXF0pbShlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgPSBhblwpKV0yICsgbiAqIG06MlthdGFkICx0bmkocGFtKHRzaWwgPSBzbXVublwpXTFbYXRhZCh0bmkgLCldMFthdGFkKHRuaSA9IG4gLG1uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJzcmVibXVuIHRjZWZyZXAgZWh0IHdvbksiOiJ0InssfV0zLjgxLDg0LjQsNzAuMVs6InlwIixdNzAzMjc3LDUzMDE5MSw4MDY5NFs6InNwZXRzIiwiLrSB4jAxID0gViByb2YgMDAxIG90IHB1IDpzbm9pc2l2aWQgVpqI4iB0c29tIHRhIHNla2F0IHNyaWFwIG5pIHlydG5lIGVubyBmbyBzcm9zaXZpZCBlaHQgZ25pZG5pRiAueXJ0bmUgdHNlZ3JhbCBlaHQgc2kgViI6InlodyIsIikxKE8iOiJlY2FwcyIsIilWmojiILfCIG4gt8IgbShPIjoiZW1pdCIsIm5cKSkoaGNyYWVzKHRuaXJwblxuXG5cMCBucnV0ZXIgICAgblxlY25vIHRhIHBvdHMgIyAgICAgMSBucnV0ZXIgICAgICAgICAgICAgICAgblw6KXYodGNlZnJlcF9zaSBmaSAgICAgICAgICAgIG5cOndvciBuaSB2IHJvZiAgICAgICAgblw6YSBuaSB3b3Igcm9mICAgIG5cOikoaGNyYWVzIGZlZG5cblxuXHYgPT0gbGF0b3QgbnJ1dGVyICAgIG5cMSA9KyBkICAgICAgICBuXGQgLy8gdiA9KyBsYXRvdCAgICAgICAgICAgICAgICBuXDpkIC8vIHYgPSEgZCBmaSAgICAgICAgICAgIG5cZCA9KyBsYXRvdCAgICAgICAgICAgIG5cOjAgPT0gZCAlIHYgZmkgICAgICAgIG5cOnYgPTwgZCAqIGQgZWxpaHcgICAgblwyID0gZCAgICBuXGQgLy8gdiBkbmEgZCBzcmlhcCBuaSBlbW9jIHNyb3NpdmlkIGVodCAjICAgICAgICAgICAgICAgIDEgPSBsYXRvdCAgICBuXGVzbGFGIG5ydXRlciAgICAgICAgblw6MiA8IHYgZmkgICAgblw6KXYodGNlZnJlcF9zaSBmZWRuXG5cblxdKW0oZWduYXIgbmkgaSByb2YgXW4gKiApMSArIGkoOm4gKiBpW3NtdW5bID0gYW5cKSldMiArIG4gKiBtOjJbYXRhZCAsdG5pKHBhbSh0c2lsID0gc211bm5cKV0xW2F0YWQodG5pICwpXTBbYXRhZCh0bmkgPSBuICxtblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwieXJ0bmUgaGNhZSBmbyBzcm9zaXZpZCBlaHQgcHUgZGRBIjoidCJ7WzoidHNpbCJ7"},350:{x:"Does the matrix contain an odd value?",in:"One integer matrix A.",out:"Print 1 for yes and 0 for no.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,t:[["One odd",`1 1
1`,"1"],["Even row",`1 2
0 2`,"0"],["Mixed parity",`2 3
3 4 5
6 -4 2`,"1"],["One negative entry",`1 1
-1`,"1"],["All cells are zero",`2 2
0 0
0 0`,"0"],["Only one column, with no horizontal neighbors",`3 1
1
2
3`,"1"],["One descending row",`1 4
4 3 2 1`,"1"],["Symmetric mixed signs",`2 2
1 -2
-2 1`,"1"],["Several perfect numbers",`2 2
6 28
496 0`,"0"],["Two rows of primes",`2 3
2 3 5
7 11 13`,"1"],["All row, column and main diagonal sums match",`3 3
8 1 6
3 5 7
4 9 2`,"1"],["Both value limits occur in the matrix",`2 2
-10000 10000
10000 -10000`,"0"],["Every value is negative",`2 3
-4 -9 -2
-7 -1 -8`,"1","neg"],["Every value is the largest allowed",`2 3
10000 10000 10000
10000 10000 10000`,"0","max"],["Every value is the smallest allowed",`3 2
-10000 -10000
-10000 -10000
-10000 -10000`,"0","min"],["Largest and smallest values mixed",`2 3
10000 -10000 10000
-10000 10000 -10000`,"0","max"],["A single cell",`1 1
-10000`,"0","one"],["A single row",`1 5
3 -1 4 -1 5`,"1","one"],["A single column",`4 1
2
-7
1
-8`,"1","one"],["Everything on one line","2 3 3 4 5 6 -4 2","1","layout"],["One value on each line",`2
3
3
4
5
6
-4
2`,"1","layout"],["Text where a number should be",`2 3
3 4 5
6 -4 x`,0,"bad"],["Almost a number",`2 3
3 4 3.5
6 -4 2`,0,"bad"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,343,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTg1LjAsNDQxLjAsMjczMC4wWzoieXAiLF01MTEwMSw1NjUyLDU2Nls6InNwZXRzIiwiLnNyZWJtdW4gd2VmIGEgeWxubyBzcGVlayB0aSAseGlydGFtIGVodCBzZWRpc2VCIC5oY3RhbSB0c3JpZiBlaHQgdGEgc3BvdHMgZG5hIGVjbm8gdHNvbSB0YSBzbGxlYyBuILfCIG0gZWh0IGZvIGhjYWUgc3Rpc2l2IHRJIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKW4gt8IgbShPIjoiZW1pdCIsIm5cKSkoaGNyYWVzKHRuaXJwblxuXG5cMCBucnV0ZXIgICAgblxlY25vIHRhIHBvdHMgIyAgICAgMSBucnV0ZXIgICAgICAgICAgICAgICAgblw6MCA9ISAyICUgdiBmaSAgICAgICAgICAgIG5cOndvciBuaSB2IHJvZiAgICAgICAgblw6YSBuaSB3b3Igcm9mICAgIG5cOikoaGNyYWVzIGZlZG5cblxuXF0pbShlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgPSBhblwpKV0yICsgbiAqIG06MlthdGFkICx0bmkocGFtKHRzaWwgPSBzbXVublwpXTFbYXRhZCh0bmkgLCldMFthdGFkKHRuaSA9IG4gLG1uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJoY3RhbSB0c3JpZiBlaHQgdGEgcG90UyI6InQie1s6InRzaWwiew=="},351:{x:"Does the matrix contain only positive values?",in:"One decimal matrix A.",out:"Print 1 for yes and 0 for no.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(float, data[2:m * n + 2]))
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,real:1e-6,t:[["A single zero",`1 1
0`,"0"],["All positive",`1 2
2 3`,"1"],["Positive and negative values occur together",`2 2
1 0
-1 4`,"0"],["One positive entry",`1 1
1`,"1"],["One negative entry",`1 1
-1`,"0"],["All cells are zero",`2 2
0 0
0 0`,"0"],["Only one column, with no horizontal neighbors",`3 1
1
2
3`,"1"],["One descending row",`1 4
4 3 2 1`,"1"],["Symmetric mixed signs",`2 2
1 -2
-2 1`,"0"],["Includes 0.5 and −0.5",`2 2
0.5 -0.5
1.49 -1.51`,"0"],["Two rows of primes",`2 3
2 3 5
7 11 13`,"1"],["All row, column and main diagonal sums match",`3 3
8 1 6
3 5 7
4 9 2`,"1"],["Both value limits occur in the matrix",`2 2
-10000 10000
10000 -10000`,"0"],["Every value is negative",`2 3
-4 -9 -2
-7.5 -1 -8`,"0","neg"],["Every value is the largest allowed",`2 3
10000 10000 10000
10000 10000 10000`,"1","max"],["Every value is the smallest allowed",`3 2
-10000 -10000
-10000 -10000
-10000 -10000`,"0","min"],["Largest and smallest values mixed",`2 3
10000 -10000 10000
-10000 10000 -10000`,"0","max"],["Values very close to zero",`2 2
0.01 -0.01
0 0.02`,"0","min"],["A single cell",`1 1
-10000`,"0","one"],["A single row",`1 5
3 -1 4 -1 5`,"0","one"],["A single column",`4 1
2
-7
1
-8`,"0","one"],["Everything on one line","2 2 1 0 -1 4","0","layout"],["One value on each line",`2
2
1
0
-1
4`,"0","layout"],["Text where a number should be",`2 2
1 0
-1 two`,0,"bad"],["Almost a number",`2 2
1 4..5
-1 4`,0,"bad"]],big:{tpl:`{n} {n}
⟦d,{nn},-10000,10000,344,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTUxLjEsNTUyLjAsMzE2MC4wWzoieXAiLF0xMTEwMSwxNjUyLDE2Nls6InNwZXRzIiwiLnNyZWJtdW4gd2VmIGEgeWxubyBzcGVlayB0aSAseGlydGFtIGVodCBzZWRpc2VCIC5ldml0aXNvcCB0b24gc2kgdGFodCBlbm8gdHNyaWYgZWh0IHRhIHNwb3RzIGRuYSBlY25vIHRzb20gdGEgc2xsZWMgbiC3wiBtIGVodCBmbyBoY2FlIHN0aXNpdiB0SSI6InlodyIsIikxKE8iOiJlY2FwcyIsIiluILfCIG0oTyI6ImVtaXQiLCJuXCkpKGhjcmFlcyh0bmlycG5cblxuXDEgbnJ1dGVyICAgIG5cZWNubyB0YSBwb3RzICMgICAgIDAgbnJ1dGVyICAgICAgICAgICAgICAgIG5cOjAgPTwgdiBmaSAgICAgICAgICAgIG5cOndvciBuaSB2IHJvZiAgICAgICAgblw6YSBuaSB3b3Igcm9mICAgIG5cOikoaGNyYWVzIGZlZG5cblxuXF0pbShlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgPSBhblwpKV0yICsgbiAqIG06MlthdGFkICx0YW9sZihwYW0odHNpbCA9IHNtdW5uXCldMVthdGFkKHRuaSAsKV0wW2F0YWQodG5pID0gbiAsbW5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsIm5vaXRwZWN4ZSBuYSByb2Yga29vTCI6InQie1s6InRzaWwiew=="},352:{x:"Is row k strictly increasing?",in:"One integer matrix A. Next line gives row index k.",out:"Print 1 for yes and 0 for no.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴. 1 ≤ k ≤ m.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
a = [nums[i * n:(i + 1) * n] for i in range(m)]
k = int(data[m * n + 2])
`,t:[["A single cell belongs to one row and one column",`1 1
2
1`,"1"],["Strict rise",`1 3
1 2 3
1`,"1"],["Decrease",`2 2
2 3
2 1
2`,"0"],["One positive entry",`1 1
1
1`,"1"],["One negative entry",`1 1
-1
1`,"1"],["All cells are zero",`2 2
0 0
0 0
1`,"0"],["Only one column, with no horizontal neighbors",`3 1
1
2
3
3`,"1"],["One descending row",`1 4
4 3 2 1
1`,"0"],["Symmetric mixed signs",`2 2
1 -2
-2 1
2`,"1"],["Several perfect numbers",`2 2
6 28
496 0
1`,"1"],["Two rows of primes",`2 3
2 3 5
7 11 13
2`,"1"],["All row, column and main diagonal sums match",`3 3
8 1 6
3 5 7
4 9 2
1`,"0"],["Both value limits occur in the matrix",`2 2
-10000 10000
10000 -10000
2`,"0"],["Every value is negative",`2 3
-4 -9 -2
-7 -1 -8
1`,"0","neg"],["Every value is the largest allowed",`2 3
10000 10000 10000
10000 10000 10000
2`,"0","max"],["Every value is the smallest allowed",`3 2
-10000 -10000
-10000 -10000
-10000 -10000
1`,"0","min"],["Largest and smallest values mixed",`2 3
10000 -10000 10000
-10000 10000 -10000
2`,"0","max"],["A single cell",`1 1
-10000
1`,"1","one"],["A single row",`1 5
3 -1 4 -1 5
1`,"0","one"],["A single column",`4 1
2
-7
1
-8
4`,"1","one"],["Everything on one line","2 2 2 3 2 1 2","0","layout"],["One value on each line",`2
2
2
3
2
1
2`,"0","layout"],["Text where a number should be",`2 2
2 3
2 1
hello`,0,"bad"],["Almost a number",`2 2
2 --4
2 1
2`,0,"bad"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,345,{n}⟧
{h}`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTE1NS4wLDIzMS4wLDczMzAuMFs6InlwIixdMjExMDEsMDY1MiwwNjZbOiJzcGV0cyIsIi5zcmVibXVuIHdlZiBhIHlsbm8gc3BlZWsgdGkgLHhpcnRhbSBlaHQgc2VkaXNlQiAucmVkcm8gZm8gdHVvIHJpYXAgdHNyaWYgZWh0IHRhIGduaXBwb3RzICxzbm9zaXJhcG1vYyAxIJKI4iBuIHRzb20gdGEgLHRhaHQgcmV0ZmEgO3NwZXRzIG4gt8IgbSBzZWthdCB4aXJ0YW0gZWh0IGduaWRhZVIiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpbiC3wiBtKE8iOiJlbWl0IiwiblwpMCBlc2xlICkpMSAtIG4oZWduYXIgbmkgaiByb2YgXTEgKyBqW3dvciA8IF1qW3dvcihsbGEgZmkgMSh0bmlycG5cXTEgLSBrW2EgPSB3b3JuXG5cKV0yICsgbiAqIG1bYXRhZCh0bmkgPSBrblxdKW0oZWduYXIgbmkgaSByb2YgXW4gKiApMSArIGkoOm4gKiBpW3NtdW5bID0gYW5cKSldMiArIG4gKiBtOjJbYXRhZCAsdG5pKHBhbSh0c2lsID0gc211bm5cKV0xW2F0YWQodG5pICwpXTBbYXRhZCh0bmkgPSBuICxtblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwiayB3b3Igbmkgc3J1b2JoZ2llbiBlcmFwbW9DIjoidCJ7WzoidHNpbCJ7"},353:{x:"Is column k strictly decreasing?",in:"One integer matrix A. Next line gives column index k.",out:"Print 1 for yes and 0 for no.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴. 1 ≤ k ≤ n.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
a = [nums[i * n:(i + 1) * n] for i in range(m)]
k = int(data[m * n + 2])
`,t:[["A single cell belongs to one row and one column",`1 1
2
1`,"1"],["Decreasing",`3 1
3
2
1
1`,"1"],["Equal neighbors",`2 2
2 3
2 3
2`,"0"],["One positive entry",`1 1
1
1`,"1"],["One negative entry",`1 1
-1
1`,"1"],["All cells are zero",`2 2
0 0
0 0
1`,"0"],["Only one column, with no horizontal neighbors",`3 1
1
2
3
1`,"0"],["One descending row",`1 4
4 3 2 1
1`,"1"],["Symmetric mixed signs",`2 2
1 -2
-2 1
2`,"0"],["Several perfect numbers",`2 2
6 28
496 0
1`,"0"],["Two rows of primes",`2 3
2 3 5
7 11 13
3`,"0"],["All row, column and main diagonal sums match",`3 3
8 1 6
3 5 7
4 9 2
1`,"0"],["Both value limits occur in the matrix",`2 2
-10000 10000
10000 -10000
2`,"1"],["Every value is negative",`2 3
-4 -9 -2
-7 -1 -8
1`,"1","neg"],["Every value is the largest allowed",`2 3
10000 10000 10000
10000 10000 10000
3`,"0","max"],["Every value is the smallest allowed",`3 2
-10000 -10000
-10000 -10000
-10000 -10000
1`,"0","min"],["Largest and smallest values mixed",`2 3
10000 -10000 10000
-10000 10000 -10000
3`,"1","max"],["A single cell",`1 1
-10000
1`,"1","one"],["A single row",`1 5
3 -1 4 -1 5
5`,"1","one"],["A single column",`4 1
2
-7
1
-8
1`,"0","one"],["Everything on one line","2 2 2 3 2 3 2","0","layout"],["One value on each line",`2
2
2
3
2
3
2`,"0","layout"],["Text where a number should be",`2 2
2 3
2 3
?`,0,"bad"],["Almost a number",`2 2
2 5a
2 3
2`,0,"bad"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,346,{n}⟧
{h}`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTQ1NS4wLDUzMS4wLDc0MzAuMFs6InlwIixdMjExMDEsMDY1MiwyNjZbOiJzcGV0cyIsIi5zcmVibXVuIHdlZiBhIHlsbm8gc3BlZWsgdGkgLHhpcnRhbSBlaHQgc2VkaXNlQiAucmVkcm8gZm8gdHVvIHJpYXAgdHNyaWYgZWh0IHRhIGduaXBwb3RzICxzbm9zaXJhcG1vYyAxIJKI4iBtIHRzb20gdGEgLHRhaHQgcmV0ZmEgO3NwZXRzIG4gt8IgbSBzZWthdCB4aXJ0YW0gZWh0IGduaWRhZVIiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpbiC3wiBtKE8iOiJlbWl0IiwiblwpMCBlc2xlIGtvIGZpIDEodG5pcnBuXCkpMSAtIG0oZWduYXIgbmkgaSByb2YgXTEgLSBrW10xICsgaVthID4gXTEgLSBrW11pW2EobGxhID0ga29uXG5cKV0yICsgbiAqIG1bYXRhZCh0bmkgPSBrblxdKW0oZWduYXIgbmkgaSByb2YgXW4gKiApMSArIGkoOm4gKiBpW3NtdW5bID0gYW5cKSldMiArIG4gKiBtOjJbYXRhZCAsdG5pKHBhbSh0c2lsID0gc211bm5cKV0xW2F0YWQodG5pICwpXTBbYXRhZCh0bmkgPSBuICxtblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwiayBubXVsb2Mgbmkgc3J1b2JoZ2llbiBlcmFwbW9DIjoidCJ7WzoidHNpbCJ7"},354:{x:"Does every row decrease strictly to the right and every column strictly downward?",in:"One integer matrix A.",out:"Print 1 for yes and 0 for no.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,t:[["A single cell belongs to one row and one column",`1 1
1`,"1"],["Strict both ways",`2 2
3 2
2 1`,"1"],["Tied column",`2 2
3 2
3 1`,"0"],["One negative entry",`1 1
-1`,"1"],["All cells are zero",`2 2
0 0
0 0`,"0"],["Only one column, with no horizontal neighbors",`3 1
1
2
3`,"0"],["One descending row",`1 4
4 3 2 1`,"1"],["Symmetric mixed signs",`2 2
1 -2
-2 1`,"0"],["Several perfect numbers",`2 2
6 28
496 0`,"0"],["Two rows of primes",`2 3
2 3 5
7 11 13`,"0"],["All row, column and main diagonal sums match",`3 3
8 1 6
3 5 7
4 9 2`,"0"],["Both value limits occur in the matrix",`2 2
-10000 10000
10000 -10000`,"0"],["Tied interior maxima and equal corners",`3 4
9 -2 9 0
-1 10 10 -1
9 1 0 9`,"0"],["Every value is negative",`2 3
-4 -9 -2
-7 -1 -8`,"0","neg"],["Every value is the largest allowed",`2 3
10000 10000 10000
10000 10000 10000`,"0","max"],["Every value is the smallest allowed",`3 2
-10000 -10000
-10000 -10000
-10000 -10000`,"0","min"],["Largest and smallest values mixed",`2 3
10000 -10000 10000
-10000 10000 -10000`,"0","max"],["A single cell",`1 1
-10000`,"1","one"],["A single row",`1 5
3 -1 4 -1 5`,"0","one"],["A single column",`4 1
2
-7
1
-8`,"0","one"],["Everything on one line","2 2 3 2 2 1","1","layout"],["One value on each line",`2
2
3
2
2
1`,"1","layout"],["Text where a number should be",`2 2
3 2
2 five`,0,"bad"],["Almost a number",`2 2
3 2.0
2 1`,0,"bad"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,347,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTc2LjIsMzE2LjAsNTUxLjBbOiJ5cCIsXTMxMjA1LDg3NTIxLDY2MTNbOiJzcGV0cyIsIi5zcmVibXVuIHdlZiBhIHlsbm8gc3BlZWsgdGkgLHhpcnRhbSBlaHQgc2VkaXNlQiAuc2xsZWMgbiC3wiBtIGVodCBmbyBoY2FlIHJvZiBzbm9zaXJhcG1vYyBvd3QgdHNvbSB0QSI6InlodyIsIikxKE8iOiJlY2FwcyIsIiluILfCIG0oTyI6ImVtaXQiLCJuXClrbyh0bmlycG5cMCA9IGtvICAgICAgICAgICAgblxldm9iYSBsbGVjIGVodCAjICAgOl1qW11pW2EgPTwgXWpbXTEgLSBpW2EgZG5hIDAgPiBpIGZpICAgICAgICBuXDAgPSBrbyAgICAgICAgICAgIG5cdGZlbCBlaHQgbm8gbGxlYyBlaHQgIyAgIDpdaltdaVthID08IF0xIC0galtdaVthIGRuYSAwID4gaiBmaSAgICAgICAgblw6KW4oZWduYXIgbmkgaiByb2YgICAgblw6KW0oZWduYXIgbmkgaSByb2ZuXDEgPSBrb25cblxdKW0oZWduYXIgbmkgaSByb2YgXW4gKiApMSArIGkoOm4gKiBpW3NtdW5bID0gYW5cKSldMiArIG4gKiBtOjJbYXRhZCAsdG5pKHBhbSh0c2lsID0gc211bm5cKV0xW2F0YWQodG5pICwpXTBbYXRhZCh0bmkgPSBuICxtblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwiZXZvYmEgZG5hIHRmZWwgc3RpIG5vIHNlbm8gZWh0IGh0aXcgbGxlYyBoY2FlIGVyYXBtb0MiOiJ0IntbOiJ0c2lsIns="},355:{x:"List the indices of rows with only negative entries.",in:"One decimal matrix A.",out:"Print the positions in increasing order, or `EMPTY`.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(float, data[2:m * n + 2]))
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,real:1e-6,t:[["One zero entry",`1 1
0`,"EMPTY"],["No entry is zero or positive",`1 3
-1.5 -2 -1.5`,"1"],["Positive and negative values occur together",`2 3
2.5 0 -1
1 -3.5 2.5`,"EMPTY"],["One positive entry",`1 1
1`,"EMPTY"],["One negative entry",`1 1
-1`,"1"],["All cells are zero",`2 2
0 0
0 0`,"EMPTY"],["Only one column, with no horizontal neighbors",`3 1
1
2
3`,"EMPTY"],["One descending row",`1 4
4 3 2 1`,"EMPTY"],["Symmetric mixed signs",`2 2
1 -2
-2 1`,"EMPTY"],["Includes 0.5 and −0.5",`2 2
0.5 -0.5
1.49 -1.51`,"EMPTY"],["Two rows of primes",`2 3
2 3 5
7 11 13`,"EMPTY"],["All row, column and main diagonal sums match",`3 3
8 1 6
3 5 7
4 9 2`,"EMPTY"],["Both value limits occur in the matrix",`2 2
-10000 10000
10000 -10000`,"EMPTY"],["Every value is negative",`2 3
-4 -9 -2
-7.5 -1 -8`,"1 2","neg"],["Every value is the largest allowed",`2 3
10000 10000 10000
10000 10000 10000`,"EMPTY","max"],["Every value is the smallest allowed",`3 2
-10000 -10000
-10000 -10000
-10000 -10000`,"1 2 3","min"],["Largest and smallest values mixed",`2 3
10000 -10000 10000
-10000 10000 -10000`,"EMPTY","max"],["Values very close to zero",`2 2
0.01 -0.01
0 0.02`,"EMPTY","min"],["A single cell",`1 1
-10000`,"1","one"],["A single row",`1 5
3 -1 4 -1 5`,"EMPTY","one"],["A single column",`4 1
2
-7
1
-8`,"2 4","one"],["Everything on one line","2 3 2.5 0 -1 1 -3.5 2.5","EMPTY","layout"],["One value on each line",`2
3
2.5
0
-1
1
-3.5
2.5`,"EMPTY","layout"],["Text where a number should be",`2 3
2.5 0 -1
1 -3.5 abc`,0,"bad"],["Almost a number",`2 3
2.5 0 1.2.3
1 -3.5 2.5`,0,"bad"]],big:{tpl:`{n} {n}
⟦d,{nn},-10000,10000,348,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTk1LjEsNTMyLjAsODI2MC4wWzoieXAiLF05ODUwMSw5NzcyLDY2N1s6InNwZXRzIiwiLnNyZWJtdW4gd29yIG0gdHNvbSB0YSBzZGxvaCB0c2lsIGVoVCAubndvbmsgc2kgdGkgcm9mIHJld3NuYSBlaHQgc2Egbm9vcyBzYSBlbm9kIHNpIHdvciBhIDplY25vIHRzb20gdGEgc2xsZWMgbiC3wiBtIGVodCBmbyBoY2FlIHN0aXNpdiB0SSI6InlodyIsIiltKE8iOiJlY2FwcyIsIiluILfCIG0oTyI6ImVtaXQiLCJuXCkpXSJcWVRQTUUiXFsgcm8gc3dvcigqKHRuaXJwblxdKV1pW2EgbmkgdiByb2YgMCA8IHYobGxhIGZpICltKGVnbmFyIG5pIGkgcm9mIDEgKyBpWyA9IHN3b3JuXG5cXSltKGVnbmFyIG5pIGkgcm9mIF1uICogKTEgKyBpKDpuICogaVtzbXVuWyA9IGFuXCkpXTIgKyBuICogbToyW2F0YWQgLHRhb2xmKHBhbSh0c2lsID0gc211bm5cKV0xW2F0YWQodG5pICwpXTBbYXRhZCh0bmkgPSBuICxtblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwid29yIGhjYWUgdHNlVCI6InQie1s6InRzaWwiew=="},356:{x:"List the indices of rows with only even entries.",in:"One integer matrix A.",out:"Print the positions in increasing order, or `EMPTY`.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,t:[["One odd",`1 1
1`,"EMPTY"],["Even row",`1 2
0 2`,"1"],["Mixed parity",`2 3
3 4 5
6 -4 2`,"2"],["One negative entry",`1 1
-1`,"EMPTY"],["All cells are zero",`2 2
0 0
0 0`,"1 2"],["Only one column, with no horizontal neighbors",`3 1
1
2
3`,"2"],["One descending row",`1 4
4 3 2 1`,"EMPTY"],["Symmetric mixed signs",`2 2
1 -2
-2 1`,"EMPTY"],["Several perfect numbers",`2 2
6 28
496 0`,"1 2"],["Two rows of primes",`2 3
2 3 5
7 11 13`,"EMPTY"],["All row, column and main diagonal sums match",`3 3
8 1 6
3 5 7
4 9 2`,"EMPTY"],["Both value limits occur in the matrix",`2 2
-10000 10000
10000 -10000`,"1 2"],["Every value is negative",`2 3
-4 -9 -2
-7 -1 -8`,"EMPTY","neg"],["Every value is the largest allowed",`2 3
10000 10000 10000
10000 10000 10000`,"1 2","max"],["Every value is the smallest allowed",`3 2
-10000 -10000
-10000 -10000
-10000 -10000`,"1 2 3","min"],["Largest and smallest values mixed",`2 3
10000 -10000 10000
-10000 10000 -10000`,"1 2","max"],["A single cell",`1 1
-10000`,"1","one"],["A single row",`1 5
3 -1 4 -1 5`,"EMPTY","one"],["A single column",`4 1
2
-7
1
-8`,"1 4","one"],["Everything on one line","2 3 3 4 5 6 -4 2","2","layout"],["One value on each line",`2
3
3
4
5
6
-4
2`,"2","layout"],["Text where a number should be",`2 3
3 4 5
6 -4 x`,0,"bad"],["Almost a number",`2 3
3 4 3.5
6 -4 2`,0,"bad"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,349,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTg2NS4wLDUxLjAsOTkzMC4wWzoieXAiLF05MTYwMSwxMzgyLDY3N1s6InNwZXRzIiwiLnNyZWJtdW4gd29yIG0gdHNvbSB0YSBzZGxvaCB0c2lsIGVoVCAubndvbmsgc2kgdGkgcm9mIHJld3NuYSBlaHQgc2Egbm9vcyBzYSBlbm9kIHNpIHdvciBhIDplY25vIHRzb20gdGEgc2xsZWMgbiC3wiBtIGVodCBmbyBoY2FlIHN0aXNpdiB0SSI6InlodyIsIiltKE8iOiJlY2FwcyIsIiluILfCIG0oTyI6ImVtaXQiLCJuXCkpXSJcWVRQTUUiXFsgcm8gc3dvcigqKHRuaXJwblxdKV1pW2EgbmkgdiByb2YgMCA9PSAyICUgdihsbGEgZmkgKW0oZWduYXIgbmkgaSByb2YgMSArIGlbID0gc3dvcm5cblxdKW0oZWduYXIgbmkgaSByb2YgXW4gKiApMSArIGkoOm4gKiBpW3NtdW5bID0gYW5cKSldMiArIG4gKiBtOjJbYXRhZCAsdG5pKHBhbSh0c2lsID0gc211bm5cKV0xW2F0YWQodG5pICwpXTBbYXRhZCh0bmkgPSBuICxtblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwid29yIGhjYWUgdHNlVCI6InQie1s6InRzaWwiew=="},357:{x:"List the indices of rows with a prime.",in:"One integer matrix A.",out:"Print the positions in increasing order, or `EMPTY`.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,t:[["No prime appears in the input",`1 1
1`,"EMPTY"],["Repeated prime",`1 2
2 2`,"1"],["Mixed values",`2 3
9 3 4
7 11 -5`,"1 2"],["One negative entry",`1 1
-1`,"EMPTY"],["All cells are zero",`2 2
0 0
0 0`,"EMPTY"],["Only one column, with no horizontal neighbors",`3 1
1
2
3`,"2 3"],["One descending row",`1 4
4 3 2 1`,"1"],["Symmetric mixed signs",`2 2
1 -2
-2 1`,"EMPTY"],["Several perfect numbers",`2 2
6 28
496 0`,"EMPTY"],["Two rows of primes",`2 3
2 3 5
7 11 13`,"1 2"],["All row, column and main diagonal sums match",`3 3
8 1 6
3 5 7
4 9 2`,"2 3"],["Both value limits occur in the matrix",`2 2
-10000 10000
10000 -10000`,"EMPTY"],["Every value is negative",`2 3
-4 -9 -2
-7 -1 -8`,"EMPTY","neg"],["Every value is the largest allowed",`2 3
10000 10000 10000
10000 10000 10000`,"EMPTY","max"],["Every value is the smallest allowed",`3 2
-10000 -10000
-10000 -10000
-10000 -10000`,"EMPTY","min"],["Largest and smallest values mixed",`2 3
10000 -10000 10000
-10000 10000 -10000`,"EMPTY","max"],["A single cell",`1 1
-10000`,"EMPTY","one"],["A single row",`1 5
3 -1 4 -1 5`,"1","one"],["A single column",`4 1
2
-7
1
-8`,"1","one"],["Everything on one line","2 3 9 3 4 7 11 -5","1 2","layout"],["One value on each line",`2
3
9
3
4
7
11
-5`,"1 2","layout"],["Text where a number should be",`2 3
9 3 4
7 11 two`,0,"bad"],["Almost a number",`2 3
9 3 1O
7 11 -5`,0,"bad"]],big:{tpl:`{n} {n}
⟦i,{nn},9974,10000,344,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwxOiJmZXIiLF19XTMuMSwxNjMuMCw2NTEuMFs6InlwIixdNDM1MDQsNDgzMDEsOTA4Mls6InNwZXRzIiwiLnNyZWJtdW4gd29yIG0gdHNvbSB0YSBzZGxvaCB0c2lsIGVoVCAuc2V1bGF2IDEgKyBWIHNkbG9oIGV2ZWlzIGVoVCAucHUta29vbCBlbm8gc2VrYXQgeXJ0bmUgbmEgZ25pdHNldCAsdGFodCByZXRmQSAutIHiMDEgPSBWIHJvZiAwMDAsNzEgOmVjbm8gc3JlYm11biBWIGdvbCBnb2wgViB0dW9iYSB0dW8gc2Vzc29yYyBldmVpcyBlaFQgLnlydG5lIHRzZWdyYWwgZWh0IHNpIFYiOiJ5aHciLCIpbSArIFYoTyI6ImVjYXBzIiwiKW4gt8IgbSArIFYgZ29sIGdvbCBWKE8iOiJlbWl0IiwiblwpKV0iXFlUUE1FIlxbIHJvIHN3b3IoKih0bmlycG5cXSldaVthIG5pIHYgcm9mICl2KGVtaXJwX3NpKHluYSBmaSApbShlZ25hciBuaSBpIHJvZiAxICsgaVsgPSBzd29yblxuXG5cXXZbZXZlaXMgZG5hIDEgPiB2IG5ydXRlciAgICBuXDopdihlbWlycF9zaSBmZWRuXG5cblwpKWQgLDEgKyBwb3QgLGQgKiBkKGVnbmFyKG5lbCAqIF1lc2xhRlsgPSBdZDo6ZCAqIGRbZXZlaXMgICAgICAgIG5cOl1kW2V2ZWlzIGZpICAgIG5cOikxICsgKTUuMCAqKiBwb3QodG5pICwyKGVnbmFyIG5pIGQgcm9mblwpMSAtIHBvdCggKiBdZXVyVFsgKyBdZXNsYUYgLGVzbGFGWyA9IGV2ZWlzblwpMSAsKSlhICx4YW0ocGFtKHhhbSh4YW0gPSBwb3RuXC55cnRuZSB0c2VncmFsIGVodCBvdCBwdSAsZW1pcnAgaGNhZSBmbyBzZWxwaXRsdW0gZWh0IHR1byBzc29yYyA6c2VuZWh0c290YXJFIGZvIGV2ZWlTICNuXG5cXSltKGVnbmFyIG5pIGkgcm9mIF1uICogKTEgKyBpKDpuICogaVtzbXVuWyA9IGFuXCkpXTIgKyBuICogbToyW2F0YWQgLHRuaShwYW0odHNpbCA9IHNtdW5uXCldMVthdGFkKHRuaSAsKV0wW2F0YWQodG5pID0gbiAsbW5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsImV2ZWlzIGEgaHRpdyB0c3JpZiBzZW1pcnAgbGxhIGRuaUYiOiJ0InssfV05OS40LDQ0LjEsMzgyLjBbOiJ5cCIsXTQyMzIzMiwwMTcwNiw2NzY1MVs6InNwZXRzIiwiLnNyZWJtdW4gd29yIG0gdHNvbSB0YSBzZGxvaCB0c2lsIGVoVCAutIHiMDEgPSBWIHJvZiAwMDEgb3QgcHUgOnNub2lzaXZpZCBWmojiIHRzb20gdGEgc2VrYXQgeXJ0bmUgZW5vIGduaXRzZVQgLnlydG5lIHRzZWdyYWwgZWh0IHNpIFYiOiJ5aHciLCIpbShPIjoiZWNhcHMiLCIpVpqI4iC3wiBuILfCIG0oTyI6ImVtaXQiLCJuXCkpXSJcWVRQTUUiXFsgcm8gc3dvcigqKHRuaXJwblxdKV1pW2EgbmkgdiByb2YgKXYoZW1pcnBfc2koeW5hIGZpICltKGVnbmFyIG5pIGkgcm9mIDEgKyBpWyA9IHN3b3JuXG5cblxldXJUIG5ydXRlciAgICBuXDEgPSsgZCAgICAgICAgblxlc2xhRiBucnV0ZXIgICAgICAgICAgICBuXDowID09IGQgJSB2IGZpICAgICAgICBuXHRpIHdvbGViIHJlbnRyYXAgYSBzYWggdG9vciBlaHQgZXZvYmEgcm9zaXZpZCBhICMgICAgICAgIDp2ID08IGQgKiBkIGVsaWh3ICAgIG5cMiA9IGQgICAgblxlc2xhRiBucnV0ZXIgICAgICAgIG5cOjIgPCB2IGZpICAgIG5cOil2KGVtaXJwX3NpIGZlZG5cblxuXF0pbShlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgPSBhblwpKV0yICsgbiAqIG06MlthdGFkICx0bmkocGFtKHRzaWwgPSBzbXVublwpXTFbYXRhZCh0bmkgLCldMFthdGFkKHRuaSA9IG4gLG1uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJub2lzaXZpZCBsYWlydCB5YiB5cnRuZSBoY2FlIHRzZVQiOiJ0IntbOiJ0c2lsIns="},358:{x:"List the indices of rows with an even value.",in:"One integer matrix A.",out:"Print the positions in increasing order, or `EMPTY`.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,t:[["One odd",`1 1
1`,"EMPTY"],["Even row",`1 2
0 2`,"1"],["Mixed parity",`2 3
3 4 5
6 -4 2`,"1 2"],["One negative entry",`1 1
-1`,"EMPTY"],["All cells are zero",`2 2
0 0
0 0`,"1 2"],["Only one column, with no horizontal neighbors",`3 1
1
2
3`,"2"],["One descending row",`1 4
4 3 2 1`,"1"],["Symmetric mixed signs",`2 2
1 -2
-2 1`,"1 2"],["Several perfect numbers",`2 2
6 28
496 0`,"1 2"],["Two rows of primes",`2 3
2 3 5
7 11 13`,"1"],["All row, column and main diagonal sums match",`3 3
8 1 6
3 5 7
4 9 2`,"1 3"],["Both value limits occur in the matrix",`2 2
-10000 10000
10000 -10000`,"1 2"],["Every value is negative",`2 3
-4 -9 -2
-7 -1 -8`,"1 2","neg"],["Every value is the largest allowed",`2 3
10000 10000 10000
10000 10000 10000`,"1 2","max"],["Every value is the smallest allowed",`3 2
-10000 -10000
-10000 -10000
-10000 -10000`,"1 2 3","min"],["Largest and smallest values mixed",`2 3
10000 -10000 10000
-10000 10000 -10000`,"1 2","max"],["A single cell",`1 1
-10000`,"1","one"],["A single row",`1 5
3 -1 4 -1 5`,"1","one"],["A single column",`4 1
2
-7
1
-8`,"1 4","one"],["Everything on one line","2 3 3 4 5 6 -4 2","1 2","layout"],["One value on each line",`2
3
3
4
5
6
-4
2`,"1 2","layout"],["Text where a number should be",`2 3
3 4 5
6 -4 hello`,0,"bad"],["Almost a number",`2 3
3 4 --4
6 -4 2`,0,"bad"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,351,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTg4NS4wLDM1MS4wLDIzNDAuMFs6InlwIixdOTM2MDEsMzE4Miw0NzdbOiJzcGV0cyIsIi5zcmVibXVuIHdvciBtIHRzb20gdGEgc2Rsb2ggdHNpbCBlaFQgLm53b25rIHNpIHRpIHJvZiByZXdzbmEgZWh0IHNhIG5vb3Mgc2EgZW5vZCBzaSB3b3IgYSA6ZWNubyB0c29tIHRhIHNsbGVjIG4gt8IgbSBlaHQgZm8gaGNhZSBzdGlzaXYgdEkiOiJ5aHciLCIpbShPIjoiZWNhcHMiLCIpbiC3wiBtKE8iOiJlbWl0IiwiblwpKV0iXFlUUE1FIlxbIHJvIHN3b3IoKih0bmlycG5cXSldaVthIG5pIHYgcm9mIDAgPT0gMiAlIHYoeW5hIGZpICltKGVnbmFyIG5pIGkgcm9mIDEgKyBpWyA9IHN3b3JuXG5cXSltKGVnbmFyIG5pIGkgcm9mIF1uICogKTEgKyBpKDpuICogaVtzbXVuWyA9IGFuXCkpXTIgKyBuICogbToyW2F0YWQgLHRuaShwYW0odHNpbCA9IHNtdW5uXCldMVthdGFkKHRuaSAsKV0wW2F0YWQodG5pID0gbiAsbW5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsIndvciBoY2FlIHRzZVQiOiJ0IntbOiJ0c2lsIns="},359:{x:"List the indices of rows with a negative value.",in:"One decimal matrix A.",out:"Print the positions in increasing order, or `EMPTY`.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(float, data[2:m * n + 2]))
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,real:1e-6,t:[["One zero entry",`1 1
0`,"EMPTY"],["No entry is zero or positive",`1 3
-1.5 -2 -1.5`,"1"],["Positive and negative values occur together",`2 3
2.5 0 -1
1 -3.5 2.5`,"1 2"],["One positive entry",`1 1
1`,"EMPTY"],["One negative entry",`1 1
-1`,"1"],["All cells are zero",`2 2
0 0
0 0`,"EMPTY"],["Only one column, with no horizontal neighbors",`3 1
1
2
3`,"EMPTY"],["One descending row",`1 4
4 3 2 1`,"EMPTY"],["Symmetric mixed signs",`2 2
1 -2
-2 1`,"1 2"],["Includes 0.5 and −0.5",`2 2
0.5 -0.5
1.49 -1.51`,"1 2"],["Two rows of primes",`2 3
2 3 5
7 11 13`,"EMPTY"],["All row, column and main diagonal sums match",`3 3
8 1 6
3 5 7
4 9 2`,"EMPTY"],["Both value limits occur in the matrix",`2 2
-10000 10000
10000 -10000`,"1 2"],["Every value is negative",`2 3
-4 -9 -2
-7.5 -1 -8`,"1 2","neg"],["Every value is the largest allowed",`2 3
10000 10000 10000
10000 10000 10000`,"EMPTY","max"],["Every value is the smallest allowed",`3 2
-10000 -10000
-10000 -10000
-10000 -10000`,"1 2 3","min"],["Largest and smallest values mixed",`2 3
10000 -10000 10000
-10000 10000 -10000`,"1 2","max"],["Values very close to zero",`2 2
0.01 -0.01
0 0.02`,"1","min"],["A single cell",`1 1
-10000`,"1","one"],["A single row",`1 5
3 -1 4 -1 5`,"1","one"],["A single column",`4 1
2
-7
1
-8`,"2 4","one"],["Everything on one line","2 3 2.5 0 -1 1 -3.5 2.5","1 2","layout"],["One value on each line",`2
3
2.5
0
-1
1
-3.5
2.5`,"1 2","layout"],["Text where a number should be",`2 3
2.5 0 -1
1 -3.5 ?`,0,"bad"],["Almost a number",`2 3
2.5 0 3.5a
1 -3.5 2.5`,0,"bad"]],big:{tpl:`{n} {n}
⟦d,{nn},-10000,10000,352,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTMzOS4wLDczMi4wLDY1NjAuMFs6InlwIixdMTk1MDEsNzk3Miw2ODdbOiJzcGV0cyIsIi5zcmVibXVuIHdvciBtIHRzb20gdGEgc2Rsb2ggdHNpbCBlaFQgLm53b25rIHNpIHRpIHJvZiByZXdzbmEgZWh0IHNhIG5vb3Mgc2EgZW5vZCBzaSB3b3IgYSA6ZWNubyB0c29tIHRhIHNsbGVjIG4gt8IgbSBlaHQgZm8gaGNhZSBzdGlzaXYgdEkiOiJ5aHciLCIpbShPIjoiZWNhcHMiLCIpbiC3wiBtKE8iOiJlbWl0IiwiblwpKV0iXFlUUE1FIlxbIHJvIHN3b3IoKih0bmlycG5cXSldaVthIG5pIHYgcm9mIDAgPCB2KHluYSBmaSApbShlZ25hciBuaSBpIHJvZiAxICsgaVsgPSBzd29yblxuXF0pbShlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgPSBhblwpKV0yICsgbiAqIG06MlthdGFkICx0YW9sZihwYW0odHNpbCA9IHNtdW5uXCldMVthdGFkKHRuaSAsKV0wW2F0YWQodG5pID0gbiAsbW5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsIndvciBoY2FlIHRzZVQiOiJ0IntbOiJ0c2lsIns="},360:{x:"List the indices of columns with a perfect square.",in:"One integer matrix A.",out:"Print the positions in increasing order, or `EMPTY`.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,t:[["No squares",`1 1
2`,"EMPTY"],["Zero and one",`1 3
0 1 2`,"1 2"],["Mixed columns",`2 2
2 4
9 8`,"1 2"],["One positive entry",`1 1
1`,"1"],["One negative entry",`1 1
-1`,"EMPTY"],["All cells are zero",`2 2
0 0
0 0`,"1 2"],["Only one column, with no horizontal neighbors",`3 1
1
2
3`,"1"],["One descending row",`1 4
4 3 2 1`,"1 4"],["Symmetric mixed signs",`2 2
1 -2
-2 1`,"1 2"],["Several perfect numbers",`2 2
6 28
496 0`,"2"],["Two rows of primes",`2 3
2 3 5
7 11 13`,"EMPTY"],["All row, column and main diagonal sums match",`3 3
8 1 6
3 5 7
4 9 2`,"1 2"],["Both value limits occur in the matrix",`2 2
-10000 10000
10000 -10000`,"1 2"],["Every value is negative",`2 3
-4 -9 -2
-7 -1 -8`,"EMPTY","neg"],["Every value is the largest allowed",`2 3
10000 10000 10000
10000 10000 10000`,"1 2 3","max"],["Every value is the smallest allowed",`3 2
-10000 -10000
-10000 -10000
-10000 -10000`,"EMPTY","min"],["Largest and smallest values mixed",`2 3
10000 -10000 10000
-10000 10000 -10000`,"1 2 3","max"],["A single cell",`1 1
-10000`,"EMPTY","one"],["A single row",`1 5
3 -1 4 -1 5`,"3","one"],["A single column",`4 1
2
-7
1
-8`,"1","one"],["Everything on one line","2 2 2 4 9 8","1 2","layout"],["One value on each line",`2
2
2
4
9
8`,"1 2","layout"],["Text where a number should be",`2 2
2 4
9 five`,0,"bad"],["Almost a number",`2 2
2 2.0
9 8`,0,"bad"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,353,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTU0LjEsODQzLjAsNzk4MC4wWzoieXAiLF03NDQzMyw5NDQ5LDc1NDJbOiJzcGV0cyIsIi5zcmVibXVuIG5tdWxvYyBuIHRzb20gdGEgc2Rsb2ggdHNpbCBlaFQgLnRpIG5pIGRudW9mIHNpIGVyYXVxcyBhIHNhIG5vb3Mgc2EgZW5vZCBzaSBubXVsb2MgYSA6ZWNubyB0c29tIHRhIHNsbGVjIG4gt8IgbSBlaHQgZm8gaGNhZSBzdGlzaXYgdEkiOiJ5aHciLCIpbihPIjoiZWNhcHMiLCIpbiC3wiBtKE8iOiJlbWl0IiwiblwpKV0iXFlUUE1FIlxbIHJvIHNubXVsb2MoKih0bmlycG5cXSlhIG5pIHdvciByb2YgKV1qW3dvcihlcmF1cXNfc2koeW5hIGZpICluKGVnbmFyIG5pIGogcm9mIDEgKyBqWyA9IHNubXVsb2NuXG5cblx2ID09IDIgKiogKXYodHJxc2kuaHRhbSBkbmEgMCA9PiB2IG5ydXRlciAgICBuXDopdihlcmF1cXNfc2kgZmVkblxuXG5cXSltKGVnbmFyIG5pIGkgcm9mIF1uICogKTEgKyBpKDpuICogaVtzbXVuWyA9IGFuXCkpXTIgKyBuICogbToyW2F0YWQgLHRuaShwYW0odHNpbCA9IHNtdW5uXCldMVthdGFkKHRuaSAsKV0wW2F0YWQodG5pID0gbiAsbW5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pblxodGFtIHRyb3BtaSI6ImMiLCJzdG9vciBlbG9odyBodGl3IG5tdWxvYyBoY2FlIHRzZVQiOiJ0IntbOiJ0c2lsIns="},361:{x:"List the indices of rows with a negative value, a zero and a positive value.",in:"One decimal matrix A.",out:"Print the positions in increasing order, or `EMPTY`.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(float, data[2:m * n + 2]))
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,real:1e-6,t:[["Zero alone",`1 1
0`,"EMPTY"],["One row",`1 3
0 1 -1`,"1"],["Two matches",`2 3
-2 0 1
0 -1 5`,"1 2"],["One positive entry",`1 1
1`,"EMPTY"],["One negative entry",`1 1
-1`,"EMPTY"],["All cells are zero",`2 2
0 0
0 0`,"EMPTY"],["Only one column, with no horizontal neighbors",`3 1
1
2
3`,"EMPTY"],["One descending row",`1 4
4 3 2 1`,"EMPTY"],["Symmetric mixed signs",`2 2
1 -2
-2 1`,"EMPTY"],["Includes 0.5 and −0.5",`2 2
0.5 -0.5
1.49 -1.51`,"EMPTY"],["Two rows of primes",`2 3
2 3 5
7 11 13`,"EMPTY"],["All row, column and main diagonal sums match",`3 3
8 1 6
3 5 7
4 9 2`,"EMPTY"],["Both value limits occur in the matrix",`2 2
-10000 10000
10000 -10000`,"EMPTY"],["Every value is negative",`2 3
-4 -9 -2
-7.5 -1 -8`,"EMPTY","neg"],["Every value is the largest allowed",`2 3
10000 10000 10000
10000 10000 10000`,"EMPTY","max"],["Every value is the smallest allowed",`3 2
-10000 -10000
-10000 -10000
-10000 -10000`,"EMPTY","min"],["Largest and smallest values mixed",`2 3
10000 -10000 10000
-10000 10000 -10000`,"EMPTY","max"],["Values very close to zero",`2 2
0.01 -0.01
0 0.02`,"EMPTY","min"],["A single cell",`1 1
-10000`,"EMPTY","one"],["A single row",`1 5
3 -1 4 -1 5`,"EMPTY","one"],["A single column",`4 1
2
-7
1
-8`,"EMPTY","one"],["Everything on one line","2 3 -2 0 1 0 -1 5","1 2","layout"],["One value on each line",`2
3
-2
0
1
0
-1
5`,"1 2","layout"],["Text where a number should be",`2 3
-2 0 1
0 -1 abc`,0,"bad"],["Almost a number",`2 3
-2 0 1.2.3
0 -1 5`,0,"bad"]],big:{tpl:`{n} {n}
⟦d,{nn},-10000,10000,354,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTkxLjEsMy4wLDQ4NzAuMFs6InlwIixdNzAyMDEsNzA2MiwyODZbOiJzcGV0cyIsIi5zcmVibXVuIHdvciBtIHRzb20gdGEgc2Rsb2ggdHNpbCBlaFQgLnNwZXRzIG4gt8IgbSC3wiAzIHRzb20gdGEgc2kgdGFoVCAuMCByb2YgaGNyYWVzIGVodCBkbmEgbXVtaXhhbSBzdGkgLG11bWluaW0gc3RpIDp3b3IgaGNhZSByZXZvIHNlc3NhcCBlZXJoVCI6InlodyIsIiltKE8iOiJlY2FwcyIsIiluILfCIG0oTyI6ImVtaXQiLCJuXCkpXSJcWVRQTUUiXFsgcm8gc3dvcigqKHRuaXJwblxdXWlbYSBuaSAwIGRuYSApXWlbYSh4YW0gPCAwIDwgKV1pW2EobmltIGZpICltKGVnbmFyIG5pIGkgcm9mIDEgKyBpWyA9IHN3b3JuXG5cXSltKGVnbmFyIG5pIGkgcm9mIF1uICogKTEgKyBpKDpuICogaVtzbXVuWyA9IGFuXCkpXTIgKyBuICogbToyW2F0YWQgLHRhb2xmKHBhbSh0c2lsID0gc211bm5cKV0xW2F0YWQodG5pICwpXTBbYXRhZCh0bmkgPSBuICxtblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwibXVtaXhhbSBlaHQgZG5hIG11bWluaW0gZWh0IGVzVSI6InQie1s6InRzaWwiew=="},362:{x:"List the indices of rows with strictly decreasing entries.",in:"One integer matrix A.",out:"Print the positions in increasing order, or `EMPTY`.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,t:[["Only one entry is present",`1 1
1`,"1"],["Tied entries",`1 2
2 2`,"EMPTY"],["Mixed rows",`2 2
2 1
3 4`,"1"],["One negative entry",`1 1
-1`,"1"],["All cells are zero",`2 2
0 0
0 0`,"EMPTY"],["Only one column, with no horizontal neighbors",`3 1
1
2
3`,"1 2 3"],["One descending row",`1 4
4 3 2 1`,"1"],["Symmetric mixed signs",`2 2
1 -2
-2 1`,"1"],["Several perfect numbers",`2 2
6 28
496 0`,"2"],["Two rows of primes",`2 3
2 3 5
7 11 13`,"EMPTY"],["All row, column and main diagonal sums match",`3 3
8 1 6
3 5 7
4 9 2`,"EMPTY"],["Both value limits occur in the matrix",`2 2
-10000 10000
10000 -10000`,"2"],["Every value is negative",`2 3
-4 -9 -2
-7 -1 -8`,"EMPTY","neg"],["Every value is the largest allowed",`2 3
10000 10000 10000
10000 10000 10000`,"EMPTY","max"],["Every value is the smallest allowed",`3 2
-10000 -10000
-10000 -10000
-10000 -10000`,"EMPTY","min"],["Largest and smallest values mixed",`2 3
10000 -10000 10000
-10000 10000 -10000`,"EMPTY","max"],["A single cell",`1 1
-10000`,"1","one"],["A single row",`1 5
3 -1 4 -1 5`,"EMPTY","one"],["A single column",`4 1
2
-7
1
-8`,"1 2 3 4","one"],["Everything on one line","2 2 2 1 3 4","1","layout"],["One value on each line",`2
2
2
1
3
4`,"1","layout"],["Text where a number should be",`2 2
2 1
3 x`,0,"bad"],["Almost a number",`2 2
2 3.5
3 4`,0,"bad"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,355,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTEwNi4wLDU1MS4wLDgzNDAuMFs6InlwIixdOTc1MDEsMzA4Miw2NjdbOiJzcGV0cyIsIi5zcmVibXVuIHdvciBtIHRzb20gdGEgc2Rsb2ggdHNpbCBlaFQgLnN3b3IgbSBlaHQgZm8gaGNhZSByb2Ygc25vc2lyYXBtb2MgMSCSiOIgbiB0c29tIHRBIjoieWh3IiwiKW0oTyI6ImVjYXBzIiwiKW4gt8IgbShPIjoiZW1pdCIsIm5cKSldIlxZVFBNRSJcWyBybyBzd29yKCoodG5pcnBuXF0pKTEgLSBuKGVnbmFyIG5pIGogcm9mIF0xICsgaltdaVthID4gXWpbXWlbYShsbGEgZmkgKW0oZWduYXIgbmkgaSByb2YgMSArIGlbID0gc3dvcm5cblxdKW0oZWduYXIgbmkgaSByb2YgXW4gKiApMSArIGkoOm4gKiBpW3NtdW5bID0gYW5cKSldMiArIG4gKiBtOjJbYXRhZCAsdG5pKHBhbSh0c2lsID0gc211bm5cKV0xW2F0YWQodG5pICwpXTBbYXRhZCh0bmkgPSBuICxtblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwid29yIGhjYWUgbmkgc3J1b2JoZ2llbiBlcmFwbW9DIjoidCJ7WzoidHNpbCJ7"},363:{x:"List the indices of columns with strictly increasing entries.",in:"One integer matrix A.",out:"Print the positions in increasing order, or `EMPTY`.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,t:[["Only one entry is present",`1 1
1`,"1"],["Tied entries",`2 1
2
2`,"EMPTY"],["Mixed columns",`2 2
2 1
3 0`,"1"],["One negative entry",`1 1
-1`,"1"],["All cells are zero",`2 2
0 0
0 0`,"EMPTY"],["Only one column, with no horizontal neighbors",`3 1
1
2
3`,"1"],["One descending row",`1 4
4 3 2 1`,"1 2 3 4"],["Symmetric mixed signs",`2 2
1 -2
-2 1`,"2"],["Several perfect numbers",`2 2
6 28
496 0`,"1"],["Two rows of primes",`2 3
2 3 5
7 11 13`,"1 2 3"],["All row, column and main diagonal sums match",`3 3
8 1 6
3 5 7
4 9 2`,"2"],["Both value limits occur in the matrix",`2 2
-10000 10000
10000 -10000`,"1"],["Every value is negative",`2 3
-4 -9 -2
-7 -1 -8`,"2","neg"],["Every value is the largest allowed",`2 3
10000 10000 10000
10000 10000 10000`,"EMPTY","max"],["Every value is the smallest allowed",`3 2
-10000 -10000
-10000 -10000
-10000 -10000`,"EMPTY","min"],["Largest and smallest values mixed",`2 3
10000 -10000 10000
-10000 10000 -10000`,"2","max"],["A single cell",`1 1
-10000`,"1","one"],["A single row",`1 5
3 -1 4 -1 5`,"1 2 3 4 5","one"],["A single column",`4 1
2
-7
1
-8`,"EMPTY","one"],["Everything on one line","2 2 2 1 3 0","1","layout"],["One value on each line",`2
2
2
1
3
0`,"1","layout"],["Text where a number should be",`2 2
2 1
3 two`,0,"bad"],["Almost a number",`2 2
2 1O
3 0`,0,"bad"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,356,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTQ4NS4wLDY1MS4wLDQ0MC4wWzoieXAiLF01NDUwMSwxNzcyLDg3N1s6InNwZXRzIiwiLnNyZWJtdW4gbm11bG9jIG4gdHNvbSB0YSBzZGxvaCB0c2lsIGVoVCAuc25tdWxvYyBuIGVodCBmbyBoY2FlIHJvZiBzbm9zaXJhcG1vYyAxIJKI4iBtIHRzb20gdEEiOiJ5aHciLCIpbihPIjoiZWNhcHMiLCIpbiC3wiBtKE8iOiJlbWl0IiwiblwpKV0iXFlUUE1FIlxbIHJvIHNubXVsb2MoKih0bmlycG5cXSkpMSAtIG0oZWduYXIgbmkgaSByb2YgXWpbXTEgKyBpW2EgPCBdaltdaVthKGxsYSBmaSApbihlZ25hciBuaSBqIHJvZiAxICsgalsgPSBzbm11bG9jblxuXF0pbShlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgPSBhblwpKV0yICsgbiAqIG06MlthdGFkICx0bmkocGFtKHRzaWwgPSBzbXVublwpXTFbYXRhZCh0bmkgLCldMFthdGFkKHRuaSA9IG4gLG1uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJubXVsb2MgaGNhZSBuaSBzcnVvYmhnaWVuIGVyYXBtb0MiOiJ0IntbOiJ0c2lsIns="},364:{x:"Does A occur as a contiguous rectangle of B?",in:"Integer matrices A and B, each with its own dimensions.",out:"Print 1 for yes and 0 for no.",lim:"All dimensions are 1 to 40. Each entry v satisfies −10⁴ ≤ v ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
def matrix(data):            # read one matrix; return its rows and what comes after it
    m, n = int(data[0]), int(data[1])
    nums = list(map(int, data[2:m * n + 2]))
    return [nums[i * n:(i + 1) * n] for i in range(m)], data[m * n + 2:]


a, data = matrix(data)
b, data = matrix(data)
`,t:[["Larger pattern",`2 1
1
2
1 1
1`,"0"],["Exact fit",`1 2
1 2
1 2
1 2`,"1"],["Overlap",`1 2
3 3
2 3
3 3 3
3 3 3`,"1"],["One equal cell",`1 1
0
1 1
0`,"1"],["No match",`1 1
1
1 1
2`,"0"],["Three positions",`1 1
1
2 2
1 1
1 0`,"1"],["Width mismatch",`1 2
1 1
2 1
1
1`,"0"],["Vertical overlap",`2 1
2
2
3 1
2
2
2`,"1"],["Full matrix",`2 2
1 2
3 4
2 2
1 2
3 4`,"1"],["Last column",`1 1
0
1 3
1 2 0`,"1"],["Diagonal matches",`1 1
-1
2 2
-1 0
0 -1`,"1"],["Every place matches",`2 2
5 5
5 5
4 5
5 5 5 5 5
5 5 5 5 5
5 5 5 5 5
5 5 5 5 5`,"1","max"],["Negative values",`1 2
-1 -10000
2 3
-1 -10000 -1
10000 -1 -10000`,"1","neg"],["A is wider than B",`1 3
1 2 3
3 1
1
2
3`,"0","one"],["A is a single cell",`1 1
0
2 2
0 1
1 0`,"1","one"],["A differs only in its last cell",`2 2
1 2
3 4
2 2
1 2
3 5`,"0","other"],["Everything on one line","1 2 3 3 2 3 3 3 3 3 3 3","1","layout"],["One value on each line",`1
2
3
3
2
3
3
3
3
3
3
3`,"1","layout"],["Text where a number should be",`1 2
3 3
2 3
3 3 3
3 3 hello`,0,"bad"],["Almost a number",`1 2
3 3
2 3
--4 3 3
3 3 3`,0,"bad"]],big:{tpl:`{h} {h}
⟦i,{hh-},1,1,1,{h}⟧ 2
{n} {n}
⟦i,{nn},1,1,1,{n}⟧`,n:40},s:"fV0wNCwwMiwwMVs6Im4iLDA6ImZlciIsXX1dNTkuMSwyMTIuMCwyMjQwLjBbOiJ5cCIsXTk1MDEyLDkzMzMsOTI2Wzoic3BldHMiLCIuc2VpcnRuZSBxIHNlaXBvYyBlY2lscyBoY2FFIC53b3IgdHNyaWYgZWh0IG5vIGxpYWYgc2VjYWxwIHRzb00gLkIgc2EgZWdyYWwgc2EgZmxhaCBzaSBBIG5laHcgLGxsYSBuaSAwMDQsNjcxIHRzb20gdGEgOnNwZXRzIHEgt8IgcCB0c29tIHRhIHNla2F0IGVubyBnbmlyYXBtb2MgZG5hICxzZWNhbHAgKTEgKyBxIJKI4iBzKCkxICsgcCCSiOIgciggZXJhIGVyZWhUIC5zIJfDIHIgc2kgQiBkbmEgcSCXwyBwIHNpIEEiOiJ5aHciLCIpcShPIjoiZWNhcHMiLCIpcSC3wiBwILfCIHMgt8IgcihPIjoiZW1pdCIsIm5cKTAgZXNsZSApKTEgKyBxIC0gcyhlZ25hciBuaSBqIHJvZiApMSArIHAgLSByKGVnbmFyIG5pIGkgcm9mIClqICxpKHNlaGN0YW0oeW5hIGZpIDEodG5pcnBuXCldMFtiKG5lbCAsKWIobmVsID0gcyAscm5cKV0wW2EobmVsICwpYShuZWwgPSBxICxwblxuXG5cKSlwKGVnbmFyIG5pIHggcm9mIF14W2EgPT0gXXEgKyBqOmpbXXggKyBpW2IobGxhIG5ydXRlciAgICBuXD9CIGZvIClqICxpKCBsbGVjIG5vIHJlbnJvYyB0ZmVsIHBvdCBzdGkgaHRpdyB0aWYgQSBzZW9kICMgICAgICAgICAgIDopaiAsaShzZWhjdGFtIGZlZG5cblxuXClhdGFkKHhpcnRhbSA9IGF0YWQgLGJuXClhdGFkKHhpcnRhbSA9IGF0YWQgLGFuXG5cblxdOjIgKyBuICogbVthdGFkICxdKW0oZWduYXIgbmkgaSByb2YgXW4gKiApMSArIGkoOm4gKiBpW3NtdW5bIG5ydXRlciAgICBuXCkpXTIgKyBuICogbToyW2F0YWQgLHRuaShwYW0odHNpbCA9IHNtdW4gICAgblwpXTFbYXRhZCh0bmkgLCldMFthdGFkKHRuaSA9IG4gLG0gICAgblx0aSByZXRmYSBzZW1vYyB0YWh3IGRuYSBzd29yIHN0aSBucnV0ZXIgO3hpcnRhbSBlbm8gZGFlciAjICAgICAgICAgICAgOilhdGFkKHhpcnRhbSBmZWRuXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJlY2FscCB5cmV2ZSB0YSBlcmFwbW9DIjoidCJ7WzoidHNpbCJ7"},365:{x:"Count occurrences of A as a contiguous rectangle of B. Overlaps count.",in:"Integer matrices A and B, each with its own dimensions.",out:"Print the count.",lim:"All dimensions are 1 to 40. Each entry v satisfies −10⁴ ≤ v ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
def matrix(data):            # read one matrix; return its rows and what comes after it
    m, n = int(data[0]), int(data[1])
    nums = list(map(int, data[2:m * n + 2]))
    return [nums[i * n:(i + 1) * n] for i in range(m)], data[m * n + 2:]


a, data = matrix(data)
b, data = matrix(data)
`,t:[["Larger pattern",`2 1
1
2
1 1
1`,"0"],["Exact fit",`1 2
1 2
1 2
1 2`,"1"],["Overlap",`1 2
3 3
2 3
3 3 3
3 3 3`,"4"],["One equal cell",`1 1
0
1 1
0`,"1"],["No match",`1 1
1
1 1
2`,"0"],["Three positions",`1 1
1
2 2
1 1
1 0`,"3"],["Width mismatch",`1 2
1 1
2 1
1
1`,"0"],["Vertical overlap",`2 1
2
2
3 1
2
2
2`,"2"],["Full matrix",`2 2
1 2
3 4
2 2
1 2
3 4`,"1"],["Last column",`1 1
0
1 3
1 2 0`,"1"],["Diagonal matches",`1 1
-1
2 2
-1 0
0 -1`,"2"],["Every place matches",`2 2
5 5
5 5
4 5
5 5 5 5 5
5 5 5 5 5
5 5 5 5 5
5 5 5 5 5`,"12","max"],["Negative values",`1 2
-1 -10000
2 3
-1 -10000 -1
10000 -1 -10000`,"2","neg"],["A is wider than B",`1 3
1 2 3
3 1
1
2
3`,"0","one"],["A is a single cell",`1 1
0
2 2
0 1
1 0`,"2","one"],["A differs only in its last cell",`2 2
1 2
3 4
2 2
1 2
3 5`,"0","other"],["Everything on one line","1 2 3 3 2 3 3 3 3 3 3 3","4","layout"],["One value on each line",`1
2
3
3
2
3
3
3
3
3
3
3`,"4","layout"],["Text where a number should be",`1 2
3 3
2 3
3 3 3
3 3 ?`,0,"bad"],["Almost a number",`1 2
3 3
2 3
5a 3 3
3 3 3`,0,"bad"]],big:{tpl:`{h} {h}
⟦i,{hh},1,1,1,{h}⟧
{n} {n}
⟦i,{nn},1,1,1,{n}⟧`,n:40},s:"fV0wNCwwMiwwMVs6Im4iLDA6ImZlciIsXX1dNDQuMSwzMTIuMCwzMzQwLjBbOiJ5cCIsXTk1MDEyLDkzMzMsOTI2Wzoic3BldHMiLCIuc2VpcnRuZSBxIHNlaXBvYyBlY2lscyBoY2FFIC53b3IgdHNyaWYgZWh0IG5vIGxpYWYgc2VjYWxwIHRzb00gLkIgc2EgZWdyYWwgc2EgZmxhaCBzaSBBIG5laHcgLGxsYSBuaSAwMDQsNjcxIHRzb20gdGEgOnNwZXRzIHEgt8IgcCB0c29tIHRhIHNla2F0IGVubyBnbmlyYXBtb2MgZG5hICxzZWNhbHAgKTEgKyBxIJKI4iBzKCkxICsgcCCSiOIgciggZXJhIGVyZWhUIC5zIJfDIHIgc2kgQiBkbmEgcSCXwyBwIHNpIEEiOiJ5aHciLCIpcShPIjoiZWNhcHMiLCIpcSC3wiBwILfCIHMgt8IgcihPIjoiZW1pdCIsIm5cKSkpaiAsaShzZWhjdGFtIGZpICkxICsgcSAtIHMoZWduYXIgbmkgaiByb2YgKTEgKyBwIC0gcihlZ25hciBuaSBpIHJvZiAxKG11cyh0bmlycG5cKV0wW2IobmVsICwpYihuZWwgPSBzICxyblwpXTBbYShuZWwgLClhKG5lbCA9IHEgLHBuXG5cblwpKXAoZWduYXIgbmkgeCByb2YgXXhbYSA9PSBdcSArIGo6altdeCArIGlbYihsbGEgbnJ1dGVyICAgIG5cP0IgZm8gKWogLGkoIGxsZWMgbm8gcmVucm9jIHRmZWwgcG90IHN0aSBodGl3IHRpZiBBIHNlb2QgIyAgICAgICAgICAgOilqICxpKHNlaGN0YW0gZmVkblxuXG5cKWF0YWQoeGlydGFtID0gYXRhZCAsYm5cKWF0YWQoeGlydGFtID0gYXRhZCAsYW5cblxuXF06MiArIG4gKiBtW2F0YWQgLF0pbShlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgbnJ1dGVyICAgIG5cKSldMiArIG4gKiBtOjJbYXRhZCAsdG5pKHBhbSh0c2lsID0gc211biAgICBuXCldMVthdGFkKHRuaSAsKV0wW2F0YWQodG5pID0gbiAsbSAgICBuXHRpIHJldGZhIHNlbW9jIHRhaHcgZG5hIHN3b3Igc3RpIG5ydXRlciA7eGlydGFtIGVubyBkYWVyICMgICAgICAgICAgICA6KWF0YWQoeGlydGFtIGZlZG5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsImVjYWxwIHlyZXZlIHRhIGVyYXBtb0MiOiJ0IntbOiJ0c2lsIns="},366:{x:"Find the first even entry.",in:"One integer matrix A.",out:"Print the value, or `NONE`.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,t:[["One odd",`1 1
1`,"NONE"],["Even row",`1 2
0 2`,"0"],["Mixed parity",`2 3
3 4 5
6 -4 2`,"4"],["One negative entry",`1 1
-1`,"NONE"],["All cells are zero",`2 2
0 0
0 0`,"0"],["Only one column, with no horizontal neighbors",`3 1
1
2
3`,"2"],["One descending row",`1 4
4 3 2 1`,"4"],["Symmetric mixed signs",`2 2
1 -2
-2 1`,"-2"],["Several perfect numbers",`2 2
6 28
496 0`,"6"],["Two rows of primes",`2 3
2 3 5
7 11 13`,"2"],["All row, column and main diagonal sums match",`3 3
8 1 6
3 5 7
4 9 2`,"8"],["Both value limits occur in the matrix",`2 2
-10000 10000
10000 -10000`,"-10000"],["Every value is negative",`2 3
-4 -9 -2
-7 -1 -8`,"-4","neg"],["Every value is the largest allowed",`2 3
10000 10000 10000
10000 10000 10000`,"10000","max"],["Every value is the smallest allowed",`3 2
-10000 -10000
-10000 -10000
-10000 -10000`,"-10000","min"],["Largest and smallest values mixed",`2 3
10000 -10000 10000
-10000 10000 -10000`,"10000","max"],["A single cell",`1 1
-10000`,"-10000","one"],["A single row",`1 5
3 -1 4 -1 5`,"4","one"],["A single column",`4 1
2
-7
1
-8`,"2","one"],["Everything on one line","2 3 3 4 5 6 -4 2","4","layout"],["One value on each line",`2
3
3
4
5
6
-4
2`,"4","layout"],["Text where a number should be",`2 3
3 4 5
6 -4 five`,0,"bad"],["Almost a number",`2 3
3 4 2.0
6 -4 2`,0,"bad"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,359,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTk5NS4wLDk0MS4wLDE3MzAuMFs6InlwIixdMTIxMDEsMTc1MiwxNzZbOiJzcGV0cyIsIi5zcmVibXVuIHdlZiBhIHlsbm8gc3BlZWsgdGkgLHhpcnRhbSBlaHQgc2VkaXNlQiAuaGN0YW0gdHNyaWYgZWh0IHRhIHNwb3RzIGRuYSBlY25vIHRzb20gdGEgc2xsZWMgbiC3wiBtIGVodCBmbyBoY2FlIHN0aXNpdiB0SSI6InlodyIsIikxKE8iOiJlY2FwcyIsIiluILfCIG0oTyI6ImVtaXQiLCJuXCkpKGhjcmFlcyh0bmlycG5cblxuXCJcRU5PTiJcIG5ydXRlciAgICBuXGVjbm8gdGEgcG90cyAjICAgICB2IG5ydXRlciAgICAgICAgICAgICAgICBuXDowID09IDIgJSB2IGZpICAgICAgICAgICAgblw6d29yIG5pIHYgcm9mICAgICAgICBuXDphIG5pIHdvciByb2YgICAgblw6KShoY3JhZXMgZmVkblxuXG5cXSltKGVnbmFyIG5pIGkgcm9mIF1uICogKTEgKyBpKDpuICogaVtzbXVuWyA9IGFuXCkpXTIgKyBuICogbToyW2F0YWQgLHRuaShwYW0odHNpbCA9IHNtdW5uXCldMVthdGFkKHRuaSAsKV0wW2F0YWQodG5pID0gbiAsbW5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsImhjdGFtIHRzcmlmIGVodCB0YSBwb3RTIjoidCJ7WzoidHNpbCJ7"},367:{x:"Find the largest entry.",in:"One integer matrix A.",out:"Print the value.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,t:[["A single cell belongs to one row and one column",`1 1
0`,"0"],["Only one row, with no cells above or below",`1 3
3 1 -2`,"3"],["The row and column counts differ",`2 3
2 -3 2
0 4 -1`,"4"],["One positive entry",`1 1
1`,"1"],["One negative entry",`1 1
-1`,"-1"],["All cells are zero",`2 2
0 0
0 0`,"0"],["Only one column, with no horizontal neighbors",`3 1
1
2
3`,"3"],["One descending row",`1 4
4 3 2 1`,"4"],["Symmetric mixed signs",`2 2
1 -2
-2 1`,"1"],["Several perfect numbers",`2 2
6 28
496 0`,"496"],["Two rows of primes",`2 3
2 3 5
7 11 13`,"13"],["All row, column and main diagonal sums match",`3 3
8 1 6
3 5 7
4 9 2`,"9"],["Both value limits occur in the matrix",`2 2
-10000 10000
10000 -10000`,"10000"],["Every value is negative",`2 3
-4 -9 -2
-7 -1 -8`,"-1","neg"],["Every value is the largest allowed",`2 3
10000 10000 10000
10000 10000 10000`,"10000","max"],["Every value is the smallest allowed",`3 2
-10000 -10000
-10000 -10000
-10000 -10000`,"-10000","min"],["Largest and smallest values mixed",`2 3
10000 -10000 10000
-10000 10000 -10000`,"10000","max"],["A single cell",`1 1
-10000`,"-10000","one"],["A single row",`1 5
3 -1 4 -1 5`,"5","one"],["A single column",`4 1
2
-7
1
-8`,"2","one"],["Everything on one line","2 3 2 -3 2 0 4 -1","4","layout"],["One value on each line",`2
3
2
-3
2
0
4
-1`,"4","layout"],["Text where a number should be",`2 3
2 -3 2
0 4 abc`,0,"bad"],["Almost a number",`2 3
2 -3 12x
0 4 -1`,0,"bad"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,360,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTkzOS4wLDIxMi4wLDQzNTAuMFs6InlwIixdNTEzMDMsMzY2NywzNjkxWzoic3BldHMiLCIuc3JlYm11biB3ZWYgYSB5bG5vIHNwZWVrIHRpICx4aXJ0YW0gZWh0IHNlZGlzZUIgLmhjYWUgcm9mIHNub2l0YXJlcG8gZm8gcmVibXVuIGRleGlmIGEgaHRpdyAsZWNubyBzbGxlYyBuILfCIG0gZWh0IGZvIGhjYWUgc3Rpc2l2IHRJIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKW4gt8IgbShPIjoiZW1pdCIsIm5cKXRzZWIodG5pcnBuXHYgPSB0c2ViICAgICAgICAgICAgblw6dHNlYiA+IHYgZmkgICAgICAgIG5cOndvciBuaSB2IHJvZiAgICBuXDphIG5pIHdvciByb2ZuXF0wW10wW2EgPSB0c2ViblxuXF0pbShlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgPSBhblwpKV0yICsgbiAqIG06MlthdGFkICx0bmkocGFtKHRzaWwgPSBzbXVublwpXTFbYXRhZCh0bmkgLCldMFthdGFkKHRuaSA9IG4gLG1uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJyYWYgb3MgdHNlZ3JhbCBlaHQgcGVlSyI6InQie1s6InRzaWwiew=="},368:{x:"Find the second largest distinct value.",in:"One integer matrix A.",out:"Print the value, or `NONE`.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,t:[["A single cell belongs to one row and one column",`1 1
0`,"NONE"],["Only one row, with no cells above or below",`1 3
3 1 -2`,"1"],["The row and column counts differ",`2 3
2 -3 2
0 4 -1`,"2"],["One positive entry",`1 1
1`,"NONE"],["One negative entry",`1 1
-1`,"NONE"],["All cells are zero",`2 2
0 0
0 0`,"NONE"],["Only one column, with no horizontal neighbors",`3 1
1
2
3`,"2"],["One descending row",`1 4
4 3 2 1`,"3"],["Symmetric mixed signs",`2 2
1 -2
-2 1`,"-2"],["Several perfect numbers",`2 2
6 28
496 0`,"28"],["Two rows of primes",`2 3
2 3 5
7 11 13`,"11"],["All row, column and main diagonal sums match",`3 3
8 1 6
3 5 7
4 9 2`,"8"],["Both value limits occur in the matrix",`2 2
-10000 10000
10000 -10000`,"-10000"],["Every value is negative",`2 3
-4 -9 -2
-7 -1 -8`,"-2","neg"],["Every value is the largest allowed",`2 3
10000 10000 10000
10000 10000 10000`,"NONE","max"],["Every value is the smallest allowed",`3 2
-10000 -10000
-10000 -10000
-10000 -10000`,"NONE","min"],["Largest and smallest values mixed",`2 3
10000 -10000 10000
-10000 10000 -10000`,"-10000","max"],["A single cell",`1 1
-10000`,"NONE","one"],["A single row",`1 5
3 -1 4 -1 5`,"4","one"],["A single column",`4 1
2
-7
1
-8`,"1","one"],["Everything on one line","2 3 2 -3 2 0 4 -1","2","layout"],["One value on each line",`2
3
2
-3
2
0
4
-1`,"2","layout"],["Text where a number should be",`2 3
2 -3 2
0 4 x`,0,"bad"],["Almost a number",`2 3
2 -3 3.5
0 4 -1`,0,"bad"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,361,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTE5OS4wLDkwMy4wLDkwNzAuMFs6InlwIixdMDIwODIsMDY0Nyw1MjkxWzoic3BldHMiLCIuc25vc2lyYXBtb2MgTiCCguJnb2wgTiB0dW9iYSBzZXVsYXYgTiB0c29tIHRhIGduaXRyb3MgZG5hICxlZ2FyZXZhIG5vIHNwZXRzIE4gc2VrYXQgdGVzIGVodCBnbmlkbGl1QiAuc2xsZWMgZm8gcmVibXVuIGVodCBzaSBuILfCIG0gPSBOIjoieWh3IiwiKU4oTyI6ImVjYXBzIiwiKU4gZ29sIE4oTyI6ImVtaXQiLCJuXCkiXEVOT04iXCBlc2xlIDEgPiApc2V1bGF2KG5lbCBmaSBdMVtzZXVsYXYodG5pcnBuXHN0YWVwZXIgZWh0IHNwb3JkIHRlcyBhICMgICApZXVyVD1lc3JldmVyICx9d29yIG5pIHYgcm9mIGEgbmkgd29yIHJvZiB2eyhkZXRyb3MgPSBzZXVsYXZuXG5cXSltKGVnbmFyIG5pIGkgcm9mIF1uICogKTEgKyBpKDpuICogaVtzbXVuWyA9IGFuXCkpXTIgKyBuICogbToyW2F0YWQgLHRuaShwYW0odHNpbCA9IHNtdW5uXCldMVthdGFkKHRuaSAsKV0wW2F0YWQodG5pID0gbiAsbW5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInNldWxhdiB0bmVyZWZmaWQgZWh0IHRyb1MiOiJ0IntbOiJ0c2lsIns="},369:{x:"Find the first positive entry.",in:"One decimal matrix A.",out:"Print the value, or `NONE`.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(float, data[2:m * n + 2]))
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,real:1e-6,t:[["One zero entry",`1 1
0`,"NONE"],["No entry is zero or positive",`1 3
-1.5 -2 -1.5`,"NONE"],["Positive and negative values occur together",`2 3
2.5 0 -1
1 -3.5 2.5`,"2.5"],["One positive entry",`1 1
1`,"1"],["One negative entry",`1 1
-1`,"NONE"],["All cells are zero",`2 2
0 0
0 0`,"NONE"],["Only one column, with no horizontal neighbors",`3 1
1
2
3`,"1"],["One descending row",`1 4
4 3 2 1`,"4"],["Symmetric mixed signs",`2 2
1 -2
-2 1`,"1"],["Includes 0.5 and −0.5",`2 2
0.5 -0.5
1.49 -1.51`,"0.5"],["Two rows of primes",`2 3
2 3 5
7 11 13`,"2"],["All row, column and main diagonal sums match",`3 3
8 1 6
3 5 7
4 9 2`,"8"],["Both value limits occur in the matrix",`2 2
-10000 10000
10000 -10000`,"10000"],["Every value is negative",`2 3
-4 -9 -2
-7.5 -1 -8`,"NONE","neg"],["Every value is the largest allowed",`2 3
10000 10000 10000
10000 10000 10000`,"10000","max"],["Every value is the smallest allowed",`3 2
-10000 -10000
-10000 -10000
-10000 -10000`,"NONE","min"],["Largest and smallest values mixed",`2 3
10000 -10000 10000
-10000 10000 -10000`,"10000","max"],["Values very close to zero",`2 2
0.01 -0.01
0 0.02`,"0.01","min"],["A single cell",`1 1
-10000`,"NONE","one"],["A single row",`1 5
3 -1 4 -1 5`,"3","one"],["A single column",`4 1
2
-7
1
-8`,"2","one"],["Everything on one line","2 3 2.5 0 -1 1 -3.5 2.5","2.5","layout"],["One value on each line",`2
3
2.5
0
-1
1
-3.5
2.5`,"2.5","layout"],["Text where a number should be",`2 3
2.5 0 -1
1 -3.5 two`,0,"bad"],["Almost a number",`2 3
2.5 0 4..5
1 -3.5 2.5`,0,"bad"]],big:{tpl:`{n} {n}
⟦d,{nn},-10000,10000,362,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTgzLjEsNDMyLjAsODA2MC4wWzoieXAiLF0xMTEwMSwxNjUyLDE2Nls6InNwZXRzIiwiLnNyZWJtdW4gd2VmIGEgeWxubyBzcGVlayB0aSAseGlydGFtIGVodCBzZWRpc2VCIC5oY3RhbSB0c3JpZiBlaHQgdGEgc3BvdHMgZG5hIGVjbm8gdHNvbSB0YSBzbGxlYyBuILfCIG0gZWh0IGZvIGhjYWUgc3Rpc2l2IHRJIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKW4gt8IgbShPIjoiZW1pdCIsIm5cKSkoaGNyYWVzKHRuaXJwblxuXG5cIlxFTk9OIlwgbnJ1dGVyICAgIG5cZWNubyB0YSBwb3RzICMgICAgIHYgbnJ1dGVyICAgICAgICAgICAgICAgIG5cOjAgPiB2IGZpICAgICAgICAgICAgblw6d29yIG5pIHYgcm9mICAgICAgICBuXDphIG5pIHdvciByb2YgICAgblw6KShoY3JhZXMgZmVkblxuXG5cXSltKGVnbmFyIG5pIGkgcm9mIF1uICogKTEgKyBpKDpuICogaVtzbXVuWyA9IGFuXCkpXTIgKyBuICogbToyW2F0YWQgLHRhb2xmKHBhbSh0c2lsID0gc211bm5cKV0xW2F0YWQodG5pICwpXTBbYXRhZCh0bmkgPSBuICxtblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwiaGN0YW0gdHNyaWYgZWh0IHRhIHBvdFMiOiJ0IntbOiJ0c2lsIns="},370:{x:"Find the largest negative entry.",in:"One decimal matrix A.",out:"Print the value, or `NONE`.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(float, data[2:m * n + 2]))
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,real:1e-6,t:[["One zero entry",`1 1
0`,"NONE"],["No entry is zero or positive",`1 3
-1.5 -2 -1.5`,"-1.5"],["Positive and negative values occur together",`2 3
2.5 0 -1
1 -3.5 2.5`,"-1"],["One positive entry",`1 1
1`,"NONE"],["One negative entry",`1 1
-1`,"-1"],["All cells are zero",`2 2
0 0
0 0`,"NONE"],["Only one column, with no horizontal neighbors",`3 1
1
2
3`,"NONE"],["One descending row",`1 4
4 3 2 1`,"NONE"],["Symmetric mixed signs",`2 2
1 -2
-2 1`,"-2"],["Includes 0.5 and −0.5",`2 2
0.5 -0.5
1.49 -1.51`,"-0.5"],["Two rows of primes",`2 3
2 3 5
7 11 13`,"NONE"],["All row, column and main diagonal sums match",`3 3
8 1 6
3 5 7
4 9 2`,"NONE"],["Both value limits occur in the matrix",`2 2
-10000 10000
10000 -10000`,"-10000"],["Every value is negative",`2 3
-4 -9 -2
-7.5 -1 -8`,"-1","neg"],["Every value is the largest allowed",`2 3
10000 10000 10000
10000 10000 10000`,"NONE","max"],["Every value is the smallest allowed",`3 2
-10000 -10000
-10000 -10000
-10000 -10000`,"-10000","min"],["Largest and smallest values mixed",`2 3
10000 -10000 10000
-10000 10000 -10000`,"-10000","max"],["Values very close to zero",`2 2
0.01 -0.01
0 0.02`,"-0.01","min"],["A single cell",`1 1
-10000`,"-10000","one"],["A single row",`1 5
3 -1 4 -1 5`,"-1","one"],["A single column",`4 1
2
-7
1
-8`,"-7","one"],["Everything on one line","2 3 2.5 0 -1 1 -3.5 2.5","-1","layout"],["One value on each line",`2
3
2.5
0
-1
1
-3.5
2.5`,"-1","layout"],["Text where a number should be",`2 3
2.5 0 -1
1 -3.5 hello`,0,"bad"],["Almost a number",`2 3
2.5 0 --1.5
1 -3.5 2.5`,0,"bad"]],big:{tpl:`{n} {n}
⟦d,{nn},-10000,10000,363,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTk1LjEsNDYzLjAsMjM5MC4wWzoieXAiLF02MTMwMyw2NjY3LDU2OTFbOiJzcGV0cyIsIi5zcmVibXVuIHdlZiBhIHlsbm8gc3BlZWsgdGkgLHhpcnRhbSBlaHQgc2VkaXNlQiAuaGNhZSByb2Ygc25vaXRhcmVwbyBmbyByZWJtdW4gZGV4aWYgYSBodGl3ICxlY25vIHNsbGVjIG4gt8IgbSBlaHQgZm8gaGNhZSBzdGlzaXYgdEkiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpbiC3wiBtKE8iOiJlbWl0IiwiblwpdHNlYiBlc2xlIGVub04gc2kgdHNlYiBmaSAiXEVOT04iXCh0bmlycG5cdiA9IHRzZWIgICAgICAgICAgICBuXDopdHNlYiA+IHYgcm8gZW5vTiBzaSB0c2ViKCBkbmEgMCA8IHYgZmkgICAgICAgIG5cOndvciBuaSB2IHJvZiAgICBuXDphIG5pIHdvciByb2ZuXGVub04gPSB0c2ViblxuXF0pbShlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgPSBhblwpKV0yICsgbiAqIG06MlthdGFkICx0YW9sZihwYW0odHNpbCA9IHNtdW5uXCldMVthdGFkKHRuaSAsKV0wW2F0YWQodG5pID0gbiAsbW5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInJhZiBvcyB5cnRuZSBldml0YWdlbiB0c2VncmFsIGVodCBwZWVLIjoidCJ7WzoidHNpbCJ7"},371:{x:"Which rows contain the global maximum?",in:"One integer matrix A.",out:"Print the positions in increasing order, or `EMPTY`.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,t:[["A single cell belongs to one row and one column",`1 1
0`,"1"],["Plateau",`1 3
1 1 1`,"1"],["Unequal neighbors",`3 3
1 2 1
0 -1 0
3 3 1`,"3"],["One positive entry",`1 1
1`,"1"],["One negative entry",`1 1
-1`,"1"],["All cells are zero",`2 2
0 0
0 0`,"1 2"],["Only one column, with no horizontal neighbors",`3 1
1
2
3`,"3"],["One descending row",`1 4
4 3 2 1`,"1"],["Symmetric mixed signs",`2 2
1 -2
-2 1`,"1 2"],["Several perfect numbers",`2 2
6 28
496 0`,"2"],["Two rows of primes",`2 3
2 3 5
7 11 13`,"2"],["All row, column and main diagonal sums match",`3 3
8 1 6
3 5 7
4 9 2`,"3"],["Both value limits occur in the matrix",`2 2
-10000 10000
10000 -10000`,"1 2"],["Every value is negative",`2 3
-4 -9 -2
-7 -1 -8`,"2","neg"],["Every value is the largest allowed",`2 3
10000 10000 10000
10000 10000 10000`,"1 2","max"],["Every value is the smallest allowed",`3 2
-10000 -10000
-10000 -10000
-10000 -10000`,"1 2 3","min"],["Largest and smallest values mixed",`2 3
10000 -10000 10000
-10000 10000 -10000`,"1 2","max"],["A single cell",`1 1
-10000`,"1","one"],["A single row",`1 5
3 -1 4 -1 5`,"1","one"],["A single column",`4 1
2
-7
1
-8`,"1","one"],["Everything on one line","3 3 1 2 1 0 -1 0 3 3 1","3","layout"],["One value on each line",`3
3
1
2
1
0
-1
0
3
3
1`,"3","layout"],["Text where a number should be",`3 3
1 2 1
0 -1 0
3 3 ?`,0,"bad"],["Almost a number",`3 3
1 2 1
5a -1 0
3 3 1`,0,"bad"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,364,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTg3Ni4wLDU4Mi4wLDYyNDAuMFs6InlwIixdNzAzMDEsNzU2Miw3MDdbOiJzcGV0cyIsIi5zcmVibXVuIHdvciBtIHRzb20gdGEgc2Rsb2ggdHNpbCBlaFQgLndvciBoY2FlIG5pIHRpIHJvZiBrb29sIG90IGVubyAsbXVtaXhhbSBlaHQgcm9mIGVubyA6c2xsZWMgbiC3wiBtIGVodCByZXZvIHNlc3NhcCBvd1QiOiJ5aHciLCIpbShPIjoiZWNhcHMiLCIpbiC3wiBtKE8iOiJlbWl0IiwiblwpXV1pW2EgbmkgcG90IGZpICltKGVnbmFyIG5pIGkgcm9mIDEgKyBpWyoodG5pcnBuXCkpYSAseGFtKHBhbSh4YW0gPSBwb3RuXG5cXSltKGVnbmFyIG5pIGkgcm9mIF1uICogKTEgKyBpKDpuICogaVtzbXVuWyA9IGFuXCkpXTIgKyBuICogbToyW2F0YWQgLHRuaShwYW0odHNpbCA9IHNtdW5uXCldMVthdGFkKHRuaSAsKV0wW2F0YWQodG5pID0gbiAsbW5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInRpIGh0aXcgc3dvciBlaHQgbmVodCAsbXVtaXhhbSBlaHQgZG5pRiI6InQie1s6InRzaWwiew=="},372:{x:"Find the maximum in row k.",in:"One decimal matrix A. Next line gives row index k.",out:"Print the value.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴. 1 ≤ k ≤ m.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(float, data[2:m * n + 2]))
a = [nums[i * n:(i + 1) * n] for i in range(m)]
k = int(data[m * n + 2])
`,real:1e-6,t:[["A single cell belongs to one row and one column",`1 1
0
1`,"0"],["Negative row",`1 3
-1.5 -2 -1.5
1`,"-1.5"],["Mixed row",`2 3
2.5 0 -1
1 -3.5 2.5
2`,"2.5"],["One positive entry",`1 1
1
1`,"1"],["One negative entry",`1 1
-1
1`,"-1"],["All cells are zero",`2 2
0 0
0 0
1`,"0"],["Only one column, with no horizontal neighbors",`3 1
1
2
3
3`,"3"],["One descending row",`1 4
4 3 2 1
1`,"4"],["Symmetric mixed signs",`2 2
1 -2
-2 1
2`,"1"],["Includes 0.5 and −0.5",`2 2
0.5 -0.5
1.49 -1.51
1`,"0.5"],["Two rows of primes",`2 3
2 3 5
7 11 13
2`,"13"],["All row, column and main diagonal sums match",`3 3
8 1 6
3 5 7
4 9 2
1`,"8"],["Both value limits occur in the matrix",`2 2
-10000 10000
10000 -10000
2`,"10000"],["Every value is negative",`2 3
-4 -9 -2
-7.5 -1 -8
1`,"-2","neg"],["Every value is the largest allowed",`2 3
10000 10000 10000
10000 10000 10000
2`,"10000","max"],["Every value is the smallest allowed",`3 2
-10000 -10000
-10000 -10000
-10000 -10000
1`,"-10000","min"],["Largest and smallest values mixed",`2 3
10000 -10000 10000
-10000 10000 -10000
2`,"10000","max"],["Values very close to zero",`2 2
0.01 -0.01
0 0.02
1`,"0.01","min"],["A single cell",`1 1
-10000
1`,"-10000","one"],["A single row",`1 5
3 -1 4 -1 5
1`,"5","one"],["A single column",`4 1
2
-7
1
-8
4`,"-8","one"],["Everything on one line","2 3 2.5 0 -1 1 -3.5 2.5 2","2.5","layout"],["One value on each line",`2
3
2.5
0
-1
1
-3.5
2.5
2`,"2.5","layout"],["Text where a number should be",`2 3
2.5 0 -1
1 -3.5 2.5
ten`,0,"bad"],["Almost a number",`2 3
2.5 0 0.5.
1 -3.5 2.5
2`,0,"bad"]],big:{tpl:`{n} {n}
⟦d,{nn},-10000,10000,365,{n}⟧
{h}`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTc5OC4wLDIyMi4wLDc3NTAuMFs6InlwIixdNzAxMDEsNzU1Miw3NTZbOiJzcGV0cyIsIi5zcmVibXVuIHdlZiBhIHlsbm8gc3BlZWsgdGkgLHhpcnRhbSBlaHQgc2VkaXNlQiAuc2VpcnRuZSBuIHN0aSBmbyBoY2FlIHJvZiBwZXRzIGVubyAsayB3b3IgdGEgeWxubyBza29vbCB0aSAsdGFodCByZXRmYSA7c3BldHMgbiC3wiBtIHNla2F0IHhpcnRhbSBlaHQgZ25pZGFlUiI6InlodyIsIikxKE8iOiJlY2FwcyIsIiluILfCIG0oTyI6ImVtaXQiLCJuXDEgLSBrIHhlZG5pIHNpIGsgd29yICMgICAgICAgICAgKSldMSAtIGtbYSh4YW0odG5pcnBuXG5cKV0yICsgbiAqIG1bYXRhZCh0bmkgPSBrblxdKW0oZWduYXIgbmkgaSByb2YgXW4gKiApMSArIGkoOm4gKiBpW3NtdW5bID0gYW5cKSldMiArIG4gKiBtOjJbYXRhZCAsdGFvbGYocGFtKHRzaWwgPSBzbXVublwpXTFbYXRhZCh0bmkgLCldMFthdGFkKHRuaSA9IG4gLG1uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJ5bG5vIGsgd29yIHRhIGtvb0wiOiJ0IntbOiJ0c2lsIns="},373:{x:"Find the minimum in column k.",in:"One decimal matrix A. Next line gives column index k.",out:"Print the value.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴. 1 ≤ k ≤ n.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(float, data[2:m * n + 2]))
a = [nums[i * n:(i + 1) * n] for i in range(m)]
k = int(data[m * n + 2])
`,real:1e-6,t:[["Zero",`1 1
0
1`,"0"],["One negative entry",`1 3
-1.5 -2 -1.5
2`,"-2"],["Zero and negative",`2 3
2.5 0 -1
1 -3.5 2.5
2`,"-3.5"],["One positive entry",`1 1
1
1`,"1"],["One negative entry",`1 1
-1
1`,"-1"],["All cells are zero",`2 2
0 0
0 0
1`,"0"],["Only one column, with no horizontal neighbors",`3 1
1
2
3
1`,"1"],["One descending row",`1 4
4 3 2 1
1`,"4"],["Symmetric mixed signs",`2 2
1 -2
-2 1
2`,"-2"],["Includes 0.5 and −0.5",`2 2
0.5 -0.5
1.49 -1.51
1`,"0.5"],["Two rows of primes",`2 3
2 3 5
7 11 13
3`,"5"],["All row, column and main diagonal sums match",`3 3
8 1 6
3 5 7
4 9 2
1`,"3"],["Both value limits occur in the matrix",`2 2
-10000 10000
10000 -10000
2`,"-10000"],["Every value is negative",`2 3
-4 -9 -2
-7.5 -1 -8
1`,"-7.5","neg"],["Every value is the largest allowed",`2 3
10000 10000 10000
10000 10000 10000
3`,"10000","max"],["Every value is the smallest allowed",`3 2
-10000 -10000
-10000 -10000
-10000 -10000
1`,"-10000","min"],["Largest and smallest values mixed",`2 3
10000 -10000 10000
-10000 10000 -10000
3`,"-10000","max"],["Values very close to zero",`2 2
0.01 -0.01
0 0.02
1`,"0","min"],["A single cell",`1 1
-10000
1`,"-10000","one"],["A single row",`1 5
3 -1 4 -1 5
5`,"5","one"],["A single column",`4 1
2
-7
1
-8
1`,"-8","one"],["Everything on one line","2 3 2.5 0 -1 1 -3.5 2.5 2","-3.5","layout"],["One value on each line",`2
3
2.5
0
-1
1
-3.5
2.5
2`,"-3.5","layout"],["Text where a number should be",`2 3
2.5 0 -1
1 -3.5 2.5
abc`,0,"bad"],["Almost a number",`2 3
2.5 0 1.2.3
1 -3.5 2.5
2`,0,"bad"]],big:{tpl:`{n} {n}
⟦d,{nn},-10000,10000,366,{n}⟧
{h}`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTMxOS4wLDIyMi4wLDc3NTAuMFs6InlwIixdNzAzMDEsNzU2Miw3MDdbOiJzcGV0cyIsIi5zcmVibXVuIHdlZiBhIHlsbm8gc3BlZWsgdGkgLHhpcnRhbSBlaHQgc2VkaXNlQiAuc3dvciBtIGVodCBmbyBoY2FlIGZvIHlydG5lIGVubyB5bG5vIHRhIHNrb29sIHRpICx0YWh0IHJldGZhIDtzcGV0cyBuILfCIG0gc2VrYXQgeGlydGFtIGVodCBnbmlkYWVSIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKW4gt8IgbShPIjoiZW1pdCIsIm5cMSAtIGsgeGVkbmkgc2kgayBubXVsb2MgIyAgICkpYSBuaSB3b3Igcm9mIF0xIC0ga1t3b3IobmltKHRuaXJwblxuXCldMiArIG4gKiBtW2F0YWQodG5pID0ga25cXSltKGVnbmFyIG5pIGkgcm9mIF1uICogKTEgKyBpKDpuICogaVtzbXVuWyA9IGFuXCkpXTIgKyBuICogbToyW2F0YWQgLHRhb2xmKHBhbSh0c2lsID0gc211bm5cKV0xW2F0YWQodG5pICwpXTBbYXRhZCh0bmkgPSBuICxtblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwieWxubyBrIG5tdWxvYyB0YSBrb29MIjoidCJ7WzoidHNpbCJ7"},374:{x:"Find the first prime.",in:"One integer matrix A.",out:"Print the value, or `NONE`.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,t:[["No prime appears in the input",`1 1
1`,"NONE"],["Repeated prime",`1 2
2 2`,"2"],["Mixed values",`2 3
9 3 4
7 11 -5`,"3"],["One negative entry",`1 1
-1`,"NONE"],["All cells are zero",`2 2
0 0
0 0`,"NONE"],["Only one column, with no horizontal neighbors",`3 1
1
2
3`,"2"],["One descending row",`1 4
4 3 2 1`,"3"],["Symmetric mixed signs",`2 2
1 -2
-2 1`,"NONE"],["Several perfect numbers",`2 2
6 28
496 0`,"NONE"],["Two rows of primes",`2 3
2 3 5
7 11 13`,"2"],["All row, column and main diagonal sums match",`3 3
8 1 6
3 5 7
4 9 2`,"3"],["Both value limits occur in the matrix",`2 2
-10000 10000
10000 -10000`,"NONE"],["Every value is negative",`2 3
-4 -9 -2
-7 -1 -8`,"NONE","neg"],["Every value is the largest allowed",`2 3
10000 10000 10000
10000 10000 10000`,"NONE","max"],["Every value is the smallest allowed",`3 2
-10000 -10000
-10000 -10000
-10000 -10000`,"NONE","min"],["Largest and smallest values mixed",`2 3
10000 -10000 10000
-10000 10000 -10000`,"NONE","max"],["A single cell",`1 1
-10000`,"NONE","one"],["A single row",`1 5
3 -1 4 -1 5`,"3","one"],["A single column",`4 1
2
-7
1
-8`,"2","one"],["Everything on one line","2 3 9 3 4 7 11 -5","3","layout"],["One value on each line",`2
3
9
3
4
7
11
-5`,"3","layout"],["Text where a number should be",`2 3
9 3 4
7 11 x`,0,"bad"],["Almost a number",`2 3
9 3 3.5
7 11 -5`,0,"bad"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,367,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTg3Ny4wLDczMi4wLDUwMS4wWzoieXAiLF0wNjQwMSwwNjgyLDMzOVs6InNwZXRzIiwiLnNldWxhdiAxICsgViBzZGxvaCBldmVpcyBlaFQgLnB1LWtvb2wgZW5vIHNla2F0IHlydG5lIG5hIGduaXRzZXQgLHRhaHQgcmV0ZkEgLrSB4jAxID0gViByb2YgMDAwLDcxIDplY25vIHNyZWJtdW4gViBnb2wgZ29sIFYgdHVvYmEgdHVvIHNlc3NvcmMgZXZlaXMgZWhUIC55cnRuZSB0c2VncmFsIGVodCBzaSBWIjoieWh3IiwiKVYoTyI6ImVjYXBzIiwiKW4gt8IgbSArIFYgZ29sIGdvbCBWKE8iOiJlbWl0IiwiblwpKShoY3JhZXModG5pcnBuXG5cblwiXEVOT04iXCBucnV0ZXIgICAgblxlY25vIHRhIHBvdHMgIyAgICAgdiBucnV0ZXIgICAgICAgICAgICAgICAgblw6KXYoZW1pcnBfc2kgZmkgICAgICAgICAgICBuXDp3b3IgbmkgdiByb2YgICAgICAgIG5cOmEgbmkgd29yIHJvZiAgICBuXDopKGhjcmFlcyBmZWRuXG5cblxddltldmVpcyBkbmEgMSA+IHYgbnJ1dGVyICAgIG5cOil2KGVtaXJwX3NpIGZlZG5cblxuXCkpZCAsMSArIHBvdCAsZCAqIGQoZWduYXIobmVsICogXWVzbGFGWyA9IF1kOjpkICogZFtldmVpcyAgICAgICAgblw6XWRbZXZlaXMgZmkgICAgblw6KTEgKyApNS4wICoqIHBvdCh0bmkgLDIoZWduYXIgbmkgZCByb2ZuXCkxIC0gcG90KCAqIF1ldXJUWyArIF1lc2xhRiAsZXNsYUZbID0gZXZlaXNuXCkxICwpKWEgLHhhbShwYW0oeGFtKHhhbSA9IHBvdG5cLnlydG5lIHRzZWdyYWwgZWh0IG90IHB1ICxlbWlycCBoY2FlIGZvIHNlbHBpdGx1bSBlaHQgdHVvIHNzb3JjIDpzZW5laHRzb3RhckUgZm8gZXZlaVMgI25cblxdKW0oZWduYXIgbmkgaSByb2YgXW4gKiApMSArIGkoOm4gKiBpW3NtdW5bID0gYW5cKSldMiArIG4gKiBtOjJbYXRhZCAsdG5pKHBhbSh0c2lsID0gc211bm5cKV0xW2F0YWQodG5pICwpXTBbYXRhZCh0bmkgPSBuICxtblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwiZXZlaXMgYSBodGl3IHRzcmlmIHNlbWlycCBsbGEgZG5pRiI6InQieyx9XTM4Ni4wLDQ1MS4wLDIyNDAuMFs6InlwIixdOTIzMDEsOTc3Miw5NzhbOiJzcGV0cyIsIi60geIwMSA9IFYgcm9mIDAwMSBvdCBwdSA6c25vaXNpdmlkIFaaiOIgdHNvbSB0YSBzZWthdCB5cnRuZSBlbm8gZ25pdHNlVCAueXJ0bmUgdHNlZ3JhbCBlaHQgc2kgViI6InlodyIsIikxKE8iOiJlY2FwcyIsIilWmojiILfCIG4gt8IgbShPIjoiZW1pdCIsIm5cKSkoaGNyYWVzKHRuaXJwblxuXG5cIlxFTk9OIlwgbnJ1dGVyICAgIG5cZWNubyB0YSBwb3RzICMgICAgIHYgbnJ1dGVyICAgICAgICAgICAgICAgIG5cOil2KGVtaXJwX3NpIGZpICAgICAgICAgICAgblw6d29yIG5pIHYgcm9mICAgICAgICBuXDphIG5pIHdvciByb2YgICAgblw6KShoY3JhZXMgZmVkblxuXG5cZXVyVCBucnV0ZXIgICAgblwxID0rIGQgICAgICAgIG5cZXNsYUYgbnJ1dGVyICAgICAgICAgICAgblw6MCA9PSBkICUgdiBmaSAgICAgICAgblx0aSB3b2xlYiByZW50cmFwIGEgc2FoIHRvb3IgZWh0IGV2b2JhIHJvc2l2aWQgYSAjICAgICAgICA6diA9PCBkICogZCBlbGlodyAgICBuXDIgPSBkICAgIG5cZXNsYUYgbnJ1dGVyICAgICAgICBuXDoyIDwgdiBmaSAgICBuXDopdihlbWlycF9zaSBmZWRuXG5cblxdKW0oZWduYXIgbmkgaSByb2YgXW4gKiApMSArIGkoOm4gKiBpW3NtdW5bID0gYW5cKSldMiArIG4gKiBtOjJbYXRhZCAsdG5pKHBhbSh0c2lsID0gc211bm5cKV0xW2F0YWQodG5pICwpXTBbYXRhZCh0bmkgPSBuICxtblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwibm9pc2l2aWQgbGFpcnQgeWIgeXJ0bmUgaGNhZSB0c2VUIjoidCJ7WzoidHNpbCJ7"},375:{x:"Find the largest even entry.",in:"One integer matrix A.",out:"Print the value, or `NONE`.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,t:[["One odd",`1 1
1`,"NONE"],["Even row",`1 2
0 2`,"2"],["Mixed parity",`2 3
3 4 5
6 -4 2`,"6"],["One negative entry",`1 1
-1`,"NONE"],["All cells are zero",`2 2
0 0
0 0`,"0"],["Only one column, with no horizontal neighbors",`3 1
1
2
3`,"2"],["One descending row",`1 4
4 3 2 1`,"4"],["Symmetric mixed signs",`2 2
1 -2
-2 1`,"-2"],["Several perfect numbers",`2 2
6 28
496 0`,"496"],["Two rows of primes",`2 3
2 3 5
7 11 13`,"2"],["All row, column and main diagonal sums match",`3 3
8 1 6
3 5 7
4 9 2`,"8"],["Both value limits occur in the matrix",`2 2
-10000 10000
10000 -10000`,"10000"],["Every value is negative",`2 3
-4 -9 -2
-7 -1 -8`,"-2","neg"],["Every value is the largest allowed",`2 3
10000 10000 10000
10000 10000 10000`,"10000","max"],["Every value is the smallest allowed",`3 2
-10000 -10000
-10000 -10000
-10000 -10000`,"-10000","min"],["Largest and smallest values mixed",`2 3
10000 -10000 10000
-10000 10000 -10000`,"10000","max"],["A single cell",`1 1
-10000`,"-10000","one"],["A single row",`1 5
3 -1 4 -1 5`,"4","one"],["A single column",`4 1
2
-7
1
-8`,"2","one"],["Everything on one line","2 3 3 4 5 6 -4 2","6","layout"],["One value on each line",`2
3
3
4
5
6
-4
2`,"6","layout"],["Text where a number should be",`2 3
3 4 5
6 -4 two`,0,"bad"],["Almost a number",`2 3
3 4 1O
6 -4 2`,0,"bad"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,368,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTYxLjEsNzgyLjAsMjcwLjBbOiJ5cCIsXTcxMzAzLDc2NjcsNjY5MVs6InNwZXRzIiwiLnNyZWJtdW4gd2VmIGEgeWxubyBzcGVlayB0aSAseGlydGFtIGVodCBzZWRpc2VCIC5oY2FlIHJvZiBzbm9pdGFyZXBvIGZvIHJlYm11biBkZXhpZiBhIGh0aXcgLGVjbm8gc2xsZWMgbiC3wiBtIGVodCBmbyBoY2FlIHN0aXNpdiB0SSI6InlodyIsIikxKE8iOiJlY2FwcyIsIiluILfCIG0oTyI6ImVtaXQiLCJuXCl0c2ViIGVzbGUgZW5vTiBzaSB0c2ViIGZpICJcRU5PTiJcKHRuaXJwblx2ID0gdHNlYiAgICAgICAgICAgIG5cOil0c2ViID4gdiBybyBlbm9OIHNpIHRzZWIoIGRuYSAwID09IDIgJSB2IGZpICAgICAgICBuXDp3b3IgbmkgdiByb2YgICAgblw6YSBuaSB3b3Igcm9mblxlbm9OID0gdHNlYm5cblxdKW0oZWduYXIgbmkgaSByb2YgXW4gKiApMSArIGkoOm4gKiBpW3NtdW5bID0gYW5cKSldMiArIG4gKiBtOjJbYXRhZCAsdG5pKHBhbSh0c2lsID0gc211bm5cKV0xW2F0YWQodG5pICwpXTBbYXRhZCh0bmkgPSBuICxtblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwicmFmIG9zIHlydG5lIG5ldmUgdHNlZ3JhbCBlaHQgcGVlSyI6InQie1s6InRzaWwiew=="},376:{x:"Find the smallest positive entry.",in:"One decimal matrix A.",out:"Print the value, or `NONE`.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(float, data[2:m * n + 2]))
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,real:1e-6,t:[["One zero entry",`1 1
0`,"NONE"],["No entry is zero or positive",`1 3
-1.5 -2 -1.5`,"NONE"],["Positive and negative values occur together",`2 3
2.5 0 -1
1 -3.5 2.5`,"1"],["One positive entry",`1 1
1`,"1"],["One negative entry",`1 1
-1`,"NONE"],["All cells are zero",`2 2
0 0
0 0`,"NONE"],["Only one column, with no horizontal neighbors",`3 1
1
2
3`,"1"],["One descending row",`1 4
4 3 2 1`,"1"],["Symmetric mixed signs",`2 2
1 -2
-2 1`,"1"],["Includes 0.5 and −0.5",`2 2
0.5 -0.5
1.49 -1.51`,"0.5"],["Two rows of primes",`2 3
2 3 5
7 11 13`,"2"],["All row, column and main diagonal sums match",`3 3
8 1 6
3 5 7
4 9 2`,"1"],["Both value limits occur in the matrix",`2 2
-10000 10000
10000 -10000`,"10000"],["Every value is negative",`2 3
-4 -9 -2
-7.5 -1 -8`,"NONE","neg"],["Every value is the largest allowed",`2 3
10000 10000 10000
10000 10000 10000`,"10000","max"],["Every value is the smallest allowed",`3 2
-10000 -10000
-10000 -10000
-10000 -10000`,"NONE","min"],["Largest and smallest values mixed",`2 3
10000 -10000 10000
-10000 10000 -10000`,"10000","max"],["Values very close to zero",`2 2
0.01 -0.01
0 0.02`,"0.01","min"],["A single cell",`1 1
-10000`,"NONE","one"],["A single row",`1 5
3 -1 4 -1 5`,"3","one"],["A single column",`4 1
2
-7
1
-8`,"1","one"],["Everything on one line","2 3 2.5 0 -1 1 -3.5 2.5","1","layout"],["One value on each line",`2
3
2.5
0
-1
1
-3.5
2.5`,"1","layout"],["Text where a number should be",`2 3
2.5 0 -1
1 -3.5 hello`,0,"bad"],["Almost a number",`2 3
2.5 0 --1.5
1 -3.5 2.5`,0,"bad"]],big:{tpl:`{n} {n}
⟦d,{nn},-10000,10000,369,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTQ3LjEsMTczLjAsNDI5MC4wWzoieXAiLF04MTMwMyw1NjY3LDU2OTFbOiJzcGV0cyIsIi5zcmVibXVuIHdlZiBhIHlsbm8gc3BlZWsgdGkgLHhpcnRhbSBlaHQgc2VkaXNlQiAuaGNhZSByb2Ygc25vaXRhcmVwbyBmbyByZWJtdW4gZGV4aWYgYSBodGl3ICxlY25vIHNsbGVjIG4gt8IgbSBlaHQgZm8gaGNhZSBzdGlzaXYgdEkiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpbiC3wiBtKE8iOiJlbWl0IiwiblwpdHNlYiBlc2xlIGVub04gc2kgdHNlYiBmaSAiXEVOT04iXCh0bmlycG5cdiA9IHRzZWIgICAgICAgICAgICBuXDopdHNlYiA8IHYgcm8gZW5vTiBzaSB0c2ViKCBkbmEgMCA+IHYgZmkgICAgICAgIG5cOndvciBuaSB2IHJvZiAgICBuXDphIG5pIHdvciByb2ZuXGVub04gPSB0c2ViblxuXF0pbShlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgPSBhblwpKV0yICsgbiAqIG06MlthdGFkICx0YW9sZihwYW0odHNpbCA9IHNtdW5uXCldMVthdGFkKHRuaSAsKV0wW2F0YWQodG5pID0gbiAsbW5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInJhZiBvcyB5cnRuZSBldml0aXNvcCB0c2VsbGFtcyBlaHQgcGVlSyI6InQie1s6InRzaWwiew=="},377:{x:"Find the largest prime.",in:"One integer matrix A.",out:"Print the value, or `NONE`.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,t:[["No prime appears in the input",`1 1
1`,"NONE"],["Repeated prime",`1 2
2 2`,"2"],["Mixed values",`2 3
9 3 4
7 11 -5`,"11"],["One negative entry",`1 1
-1`,"NONE"],["All cells are zero",`2 2
0 0
0 0`,"NONE"],["Only one column, with no horizontal neighbors",`3 1
1
2
3`,"3"],["One descending row",`1 4
4 3 2 1`,"3"],["Symmetric mixed signs",`2 2
1 -2
-2 1`,"NONE"],["Several perfect numbers",`2 2
6 28
496 0`,"NONE"],["Two rows of primes",`2 3
2 3 5
7 11 13`,"13"],["All row, column and main diagonal sums match",`3 3
8 1 6
3 5 7
4 9 2`,"7"],["Both value limits occur in the matrix",`2 2
-10000 10000
10000 -10000`,"NONE"],["Every value is negative",`2 3
-4 -9 -2
-7 -1 -8`,"NONE","neg"],["Every value is the largest allowed",`2 3
10000 10000 10000
10000 10000 10000`,"NONE","max"],["Every value is the smallest allowed",`3 2
-10000 -10000
-10000 -10000
-10000 -10000`,"NONE","min"],["Largest and smallest values mixed",`2 3
10000 -10000 10000
-10000 10000 -10000`,"NONE","max"],["A single cell",`1 1
-10000`,"NONE","one"],["A single row",`1 5
3 -1 4 -1 5`,"5","one"],["A single column",`4 1
2
-7
1
-8`,"2","one"],["Everything on one line","2 3 9 3 4 7 11 -5","11","layout"],["One value on each line",`2
3
9
3
4
7
11
-5`,"11","layout"],["Text where a number should be",`2 3
9 3 4
7 11 ?`,0,"bad"],["Almost a number",`2 3
9 3 5a
7 11 -5`,0,"bad"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,370,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwxOiJmZXIiLF19XTQ0LjEsNzYzLjAsNzQxLjBbOiJ5cCIsXTUxNzAzLDM4OTcsMzQyMls6InNwZXRzIiwiLnNldWxhdiAxICsgViBzZGxvaCBldmVpcyBlaFQgLnB1LWtvb2wgZW5vIHNla2F0IHlydG5lIG5hIGduaXRzZXQgLHRhaHQgcmV0ZkEgLrSB4jAxID0gViByb2YgMDAwLDcxIDplY25vIHNyZWJtdW4gViBnb2wgZ29sIFYgdHVvYmEgdHVvIHNlc3NvcmMgZXZlaXMgZWhUIC55cnRuZSB0c2VncmFsIGVodCBzaSBWIjoieWh3IiwiKVYoTyI6ImVjYXBzIiwiKW4gt8IgbSArIFYgZ29sIGdvbCBWKE8iOiJlbWl0IiwiblwpdHNlYiBlc2xlIGVub04gc2kgdHNlYiBmaSAiXEVOT04iXCh0bmlycG5cdiA9IHRzZWIgICAgICAgICAgICBuXDopdihlbWlycF9zaSBkbmEgKXRzZWIgPiB2IHJvIGVub04gc2kgdHNlYiggZmkgICAgICAgIG5cOndvciBuaSB2IHJvZiAgICBuXDphIG5pIHdvciByb2ZuXGVub04gPSB0c2ViblxuXG5cXXZbZXZlaXMgZG5hIDEgPiB2IG5ydXRlciAgICBuXDopdihlbWlycF9zaSBmZWRuXG5cblwpKWQgLDEgKyBwb3QgLGQgKiBkKGVnbmFyKG5lbCAqIF1lc2xhRlsgPSBdZDo6ZCAqIGRbZXZlaXMgICAgICAgIG5cOl1kW2V2ZWlzIGZpICAgIG5cOikxICsgKTUuMCAqKiBwb3QodG5pICwyKGVnbmFyIG5pIGQgcm9mblwpMSAtIHBvdCggKiBdZXVyVFsgKyBdZXNsYUYgLGVzbGFGWyA9IGV2ZWlzblwpMSAsKSlhICx4YW0ocGFtKHhhbSh4YW0gPSBwb3RuXC55cnRuZSB0c2VncmFsIGVodCBvdCBwdSAsZW1pcnAgaGNhZSBmbyBzZWxwaXRsdW0gZWh0IHR1byBzc29yYyA6c2VuZWh0c290YXJFIGZvIGV2ZWlTICNuXG5cXSltKGVnbmFyIG5pIGkgcm9mIF1uICogKTEgKyBpKDpuICogaVtzbXVuWyA9IGFuXCkpXTIgKyBuICogbToyW2F0YWQgLHRuaShwYW0odHNpbCA9IHNtdW5uXCldMVthdGFkKHRuaSAsKV0wW2F0YWQodG5pID0gbiAsbW5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsImV2ZWlzIGEgaHRpdyB0c3JpZiBzZW1pcnAgbGxhIGRuaUYiOiJ0InssfV0xMS4xLDM2Mi4wLDc5NzAuMFs6InlwIixdMjgwMjMsNDg1OCw1MDcyWzoic3BldHMiLCIutIHiMDEgPSBWIHJvZiAwMDEgb3QgcHUgOnNub2lzaXZpZCBWmojiIHRzb20gdGEgc2VrYXQgeXJ0bmUgZW5vIGduaXRzZVQgLnlydG5lIHRzZWdyYWwgZWh0IHNpIFYiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpVpqI4iC3wiBuILfCIG0oTyI6ImVtaXQiLCJuXCl0c2ViIGVzbGUgZW5vTiBzaSB0c2ViIGZpICJcRU5PTiJcKHRuaXJwblx2ID0gdHNlYiAgICAgICAgICAgIG5cOil2KGVtaXJwX3NpIGRuYSApdHNlYiA+IHYgcm8gZW5vTiBzaSB0c2ViKCBmaSAgICAgICAgblw6d29yIG5pIHYgcm9mICAgIG5cOmEgbmkgd29yIHJvZm5cZW5vTiA9IHRzZWJuXG5cblxldXJUIG5ydXRlciAgICBuXDEgPSsgZCAgICAgICAgblxlc2xhRiBucnV0ZXIgICAgICAgICAgICBuXDowID09IGQgJSB2IGZpICAgICAgICBuXHRpIHdvbGViIHJlbnRyYXAgYSBzYWggdG9vciBlaHQgZXZvYmEgcm9zaXZpZCBhICMgICAgICAgIDp2ID08IGQgKiBkIGVsaWh3ICAgIG5cMiA9IGQgICAgblxlc2xhRiBucnV0ZXIgICAgICAgIG5cOjIgPCB2IGZpICAgIG5cOil2KGVtaXJwX3NpIGZlZG5cblxuXF0pbShlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgPSBhblwpKV0yICsgbiAqIG06MlthdGFkICx0bmkocGFtKHRzaWwgPSBzbXVublwpXTFbYXRhZCh0bmkgLCldMFthdGFkKHRuaSA9IG4gLG1uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJub2lzaXZpZCBsYWlydCB5YiB5cnRuZSBoY2FlIHRzZVQiOiJ0IntbOiJ0c2lsIns="},378:{x:"Find the most frequent digit.",in:"One integer matrix A.",out:"Print the smallest tied digit.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,t:[["A single zero",`1 1
0`,"0"],["Tie",`1 2
12 21`,"1"],["Several repeats",`2 2
12 12
-2 0`,"2"],["One positive entry",`1 1
1`,"1"],["One negative entry",`1 1
-1`,"1"],["All cells are zero",`2 2
0 0
0 0`,"0"],["Only one column, with no horizontal neighbors",`3 1
1
2
3`,"1"],["One descending row",`1 4
4 3 2 1`,"1"],["Symmetric mixed signs",`2 2
1 -2
-2 1`,"1"],["Several perfect numbers",`2 2
6 28
496 0`,"6"],["Two rows of primes",`2 3
2 3 5
7 11 13`,"1"],["All row, column and main diagonal sums match",`3 3
8 1 6
3 5 7
4 9 2`,"1"],["Both value limits occur in the matrix",`2 2
-10000 10000
10000 -10000`,"0"],["Every value is negative",`2 3
-4 -9 -2
-7 -1 -8`,"1","neg"],["Every value is the largest allowed",`2 3
10000 10000 10000
10000 10000 10000`,"0","max"],["Every value is the smallest allowed",`3 2
-10000 -10000
-10000 -10000
-10000 -10000`,"0","min"],["Largest and smallest values mixed",`2 3
10000 -10000 10000
-10000 10000 -10000`,"0","max"],["A single cell",`1 1
-10000`,"0","one"],["A single row",`1 5
3 -1 4 -1 5`,"1","one"],["A single column",`4 1
2
-7
1
-8`,"1","one"],["Everything on one line","2 2 12 12 -2 0","2","layout"],["One value on each line",`2
2
12
12
-2
0`,"2","layout"],["Text where a number should be",`2 2
12 12
-2 five`,0,"bad"],["Almost a number",`2 2
12 2.0
-2 0`,0,"bad"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,371,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTc3LjgsOTYuMSwzNzMuMFs6InlwIixdNjAwODAxLDI0MTcyLDA0ODZbOiJzcGV0cyIsIi54aXJ0YW0gZWh0IGZvIGV6aXMgZWh0IHJldmV0YWh3ICxoZ3VvbmUgZXJhIHNyZXRudW9jIG5lVCAuNSB0c29tIHRhICxzdGlnaWQgZCBzdGkgdGEgc2tvb2wgZG5hIGVjbm8gc2xsZWMgbiC3wiBtIGVodCBmbyBoY2FlIHN0aXNpdiB0SSI6InlodyIsIikxKE8iOiJlY2FwcyIsIilkILfCIG4gt8IgbShPIjoiZW1pdCIsIm5cdGlnaWQgdHNlbGxhbXMgZWh0IG9zICx0c3JpZiBlaHQgc2RuaWYgKSh4ZWRuaSAjICAgKSkpc3RudW9jKHhhbSh4ZWRuaS5zdG51b2ModG5pcnBuXDEgPSsgXSljKHRuaVtzdG51b2MgICAgICAgICAgICBuXDopKXYoc2JhKHJ0cyBuaSBjIHJvZiAgICAgICAgblw6d29yIG5pIHYgcm9mICAgIG5cOmEgbmkgd29yIHJvZm5cMDEgKiBdMFsgPSBzdG51b2NuXG5cXSltKGVnbmFyIG5pIGkgcm9mIF1uICogKTEgKyBpKDpuICogaVtzbXVuWyA9IGFuXCkpXTIgKyBuICogbToyW2F0YWQgLHRuaShwYW0odHNpbCA9IHNtdW5uXCldMVthdGFkKHRuaSAsKV0wW2F0YWQodG5pID0gbiAsbW5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInRpZ2lkIGhjYWUgdG51b0MiOiJ0IntbOiJ0c2lsIns="},379:{x:"Find the frequency of the minimum.",in:"One integer matrix A.",out:"Print the value.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,t:[["A single cell belongs to one row and one column",`1 1
0`,"1"],["Tied minimum",`2 2
1 -2
-2 0`,"2"],["All positions hold the same value",`1 3
7 7 7`,"3"],["One positive entry",`1 1
1`,"1"],["One negative entry",`1 1
-1`,"1"],["All cells are zero",`2 2
0 0
0 0`,"4"],["Only one column, with no horizontal neighbors",`3 1
1
2
3`,"1"],["One descending row",`1 4
4 3 2 1`,"1"],["Symmetric mixed signs",`2 2
1 -2
-2 1`,"2"],["Several perfect numbers",`2 2
6 28
496 0`,"1"],["Two rows of primes",`2 3
2 3 5
7 11 13`,"1"],["All row, column and main diagonal sums match",`3 3
8 1 6
3 5 7
4 9 2`,"1"],["Both value limits occur in the matrix",`2 2
-10000 10000
10000 -10000`,"2"],["Every value is negative",`2 3
-4 -9 -2
-7 -1 -8`,"1","neg"],["Every value is the largest allowed",`2 3
10000 10000 10000
10000 10000 10000`,"6","max"],["Every value is the smallest allowed",`3 2
-10000 -10000
-10000 -10000
-10000 -10000`,"6","min"],["Largest and smallest values mixed",`2 3
10000 -10000 10000
-10000 10000 -10000`,"3","max"],["A single cell",`1 1
-10000`,"1","one"],["A single row",`1 5
3 -1 4 -1 5`,"2","one"],["A single column",`4 1
2
-7
1
-8`,"1","one"],["Everything on one line","2 2 1 -2 -2 0","2","layout"],["One value on each line",`2
2
1
-2
-2
0`,"2","layout"],["Text where a number should be",`2 2
1 -2
-2 abc`,0,"bad"],["Almost a number",`2 2
1 12x
-2 0`,0,"bad"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,372,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTYxNy4wLDgyLjAsMTM3MC4wWzoieXAiLF03MDQwMSw3MDcyLDIzN1s6InNwZXRzIiwiLnNyZWJtdW4gd2VmIGEgeWxubyBzcGVlayB0aSAseGlydGFtIGVodCBzZWRpc2VCIC50aSB0bnVvYyBvdCBlbm8gLG11bWluaW0gZWh0IHJvZiBlbm8gOnNsbGVjIG4gt8IgbSBlaHQgcmV2byBzZXNzYXAgb3dUIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKW4gt8IgbShPIjoiZW1pdCIsIm5cKSlhIG5pIHdvciByb2YgKXdvbCh0bnVvYy53b3IobXVzKHRuaXJwblwpKWEgLG5pbShwYW0obmltID0gd29sblxuXF0pbShlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgPSBhblwpKV0yICsgbiAqIG06MlthdGFkICx0bmkocGFtKHRzaWwgPSBzbXVublwpXTFbYXRhZCh0bmkgLCldMFthdGFkKHRuaSA9IG4gLG1uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJ0aSB0bnVvYyBuZWh0ICxtdW1pbmltIGVodCBkbmlGIjoidCJ7WzoidHNpbCJ7"},380:{x:"Find the frequency of the smallest even entry.",in:"One integer matrix A.",out:"Print 0 if there is no even value, otherwise print the frequency.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,t:[["No even value",`1 1
1`,"0"],["One minimum",`1 2
0 2`,"1"],["Repeated minimum",`2 2
-2 4
6 -2`,"2"],["One negative entry",`1 1
-1`,"0"],["All cells are zero",`2 2
0 0
0 0`,"4"],["Only one column, with no horizontal neighbors",`3 1
1
2
3`,"1"],["One descending row",`1 4
4 3 2 1`,"1"],["Symmetric mixed signs",`2 2
1 -2
-2 1`,"2"],["Several perfect numbers",`2 2
6 28
496 0`,"1"],["Two rows of primes",`2 3
2 3 5
7 11 13`,"1"],["All row, column and main diagonal sums match",`3 3
8 1 6
3 5 7
4 9 2`,"1"],["Both value limits occur in the matrix",`2 2
-10000 10000
10000 -10000`,"2"],["Every value is negative",`2 3
-4 -9 -2
-7 -1 -8`,"1","neg"],["Every value is the largest allowed",`2 3
10000 10000 10000
10000 10000 10000`,"6","max"],["Every value is the smallest allowed",`3 2
-10000 -10000
-10000 -10000
-10000 -10000`,"6","min"],["Largest and smallest values mixed",`2 3
10000 -10000 10000
-10000 10000 -10000`,"3","max"],["A single cell",`1 1
-10000`,"1","one"],["A single row",`1 5
3 -1 4 -1 5`,"1","one"],["A single column",`4 1
2
-7
1
-8`,"1","one"],["Everything on one line","2 2 -2 4 6 -2","2","layout"],["One value on each line",`2
2
-2
4
6
-2`,"2","layout"],["Text where a number should be",`2 2
-2 4
6 x`,0,"bad"],["Almost a number",`2 2
-2 3.5
6 -2`,0,"bad"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,373,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTEwLjEsNTMyLjAsMjk1MC4wWzoieXAiLF03MDIwMiw3MDE1LDcwMzFbOiJzcGV0cyIsIi5zcmVibXVuIG4gt8IgbSB0c29tIHRhIHNkbG9oIHRzaWwgZWhUIC50aSB0bnVvYyBvdCBlbm8gZG5hIHNlaXJ0bmUgbmV2ZSBlaHQgZm8gbXVtaW5pbSBlaHQgcm9mIGVubyBuZWh0ICxzbGxlYyBuILfCIG0gZWh0IHJldm8gZW5vIDpzZXNzYXAgZWVyaFQiOiJ5aHciLCIpbiC3wiBtKE8iOiJlY2FwcyIsIiluILfCIG0oTyI6ImVtaXQiLCJuXCkwIGVzbGUgc25ldmUgZmkgKSlzbmV2ZShuaW0odG51b2Muc25ldmUodG5pcnBuXF0wID09IDIgJSB2IGZpIHdvciBuaSB2IHJvZiBhIG5pIHdvciByb2YgdlsgPSBzbmV2ZW5cblxdKW0oZWduYXIgbmkgaSByb2YgXW4gKiApMSArIGkoOm4gKiBpW3NtdW5bID0gYW5cKSldMiArIG4gKiBtOjJbYXRhZCAsdG5pKHBhbSh0c2lsID0gc211bm5cKV0xW2F0YWQodG5pICwpXTBbYXRhZCh0bmkgPSBuICxtblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwidHNyaWYgc2VpcnRuZSBuZXZlIGVodCB0Y2VsbG9DIjoidCJ7WzoidHNpbCJ7"},381:{x:"Find the most frequent value.",in:"One integer matrix A.",out:"Print the smallest tied value.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,t:[["A single zero",`1 1
0`,"0"],["Tie",`1 2
12 21`,"12"],["Several repeats",`2 2
12 12
-2 0`,"12"],["One positive entry",`1 1
1`,"1"],["One negative entry",`1 1
-1`,"-1"],["All cells are zero",`2 2
0 0
0 0`,"0"],["Only one column, with no horizontal neighbors",`3 1
1
2
3`,"1"],["One descending row",`1 4
4 3 2 1`,"1"],["Symmetric mixed signs",`2 2
1 -2
-2 1`,"-2"],["Several perfect numbers",`2 2
6 28
496 0`,"0"],["Two rows of primes",`2 3
2 3 5
7 11 13`,"2"],["All row, column and main diagonal sums match",`3 3
8 1 6
3 5 7
4 9 2`,"1"],["Both value limits occur in the matrix",`2 2
-10000 10000
10000 -10000`,"-10000"],["Every value is negative",`2 3
-4 -9 -2
-7 -1 -8`,"-9","neg"],["Every value is the largest allowed",`2 3
10000 10000 10000
10000 10000 10000`,"10000","max"],["Every value is the smallest allowed",`3 2
-10000 -10000
-10000 -10000
-10000 -10000`,"-10000","min"],["Largest and smallest values mixed",`2 3
10000 -10000 10000
-10000 10000 -10000`,"-10000","max"],["A single cell",`1 1
-10000`,"-10000","one"],["A single row",`1 5
3 -1 4 -1 5`,"-1","one"],["A single column",`4 1
2
-7
1
-8`,"-8","one"],["Everything on one line","2 2 12 12 -2 0","12","layout"],["One value on each line",`2
2
12
12
-2
0`,"12","layout"],["Text where a number should be",`2 2
12 12
-2 two`,0,"bad"],["Almost a number",`2 2
12 1O
-2 0`,0,"bad"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,374,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTE1LjIsOTc0LjAsMzIxLjBbOiJ5cCIsXTAwMjY0LDc5MzIxLDQwMjNbOiJzcGV0cyIsIi5zZXVsYXYgdG5lcmVmZmlkIG4gt8IgbSB0c29tIHRhIHNkbG9oIHlyYW5vaXRjaWQgZWhUIC5lZ2FyZXZhIG5vIHBldHMgZW5vIHNla2F0IHlyYW5vaXRjaWQgYSBuaSBwdS1rb29sIGEgO3NsbGVjIG4gt8IgbSBlaHQgcmV2byBzc2FwIGVuTyI6InlodyIsIiluILfCIG0oTyI6ImVjYXBzIiwiKW4gt8IgbShPIjoiZW1pdCIsIm5cKSlwb3QgPT0gXXZbc3RudW9jIGZpIHN0bnVvYyBuaSB2IHJvZiB2KG5pbSh0bmlycG5cKSkoc2V1bGF2LnN0bnVvYyh4YW0gPSBwb3RuXDEgKyApMCAsdih0ZWcuc3RudW9jID0gXXZbc3RudW9jICAgICAgICBuXDp3b3IgbmkgdiByb2YgICAgblw6YSBuaSB3b3Igcm9mblx9eyA9IHN0bnVvY25cblxdKW0oZWduYXIgbmkgaSByb2YgXW4gKiApMSArIGkoOm4gKiBpW3NtdW5bID0gYW5cKSldMiArIG4gKiBtOjJbYXRhZCAsdG5pKHBhbSh0c2lsID0gc211bm5cKV0xW2F0YWQodG5pICwpXTBbYXRhZCh0bmkgPSBuICxtblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwieXJhbm9pdGNpZCBhIGh0aXcgdG51b0MiOiJ0IntbOiJ0c2lsIns="},382:{x:"Find the largest perfect square.",in:"One integer matrix A.",out:"Print the value, or `NONE`.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,t:[["Negative",`1 1
-1`,"NONE"],["Zero and one",`1 2
0 1`,"1"],["Multiple squares",`2 2
2 4
9 16`,"16"],["One positive entry",`1 1
1`,"1"],["All cells are zero",`2 2
0 0
0 0`,"0"],["Only one column, with no horizontal neighbors",`3 1
1
2
3`,"1"],["One descending row",`1 4
4 3 2 1`,"4"],["Symmetric mixed signs",`2 2
1 -2
-2 1`,"1"],["Several perfect numbers",`2 2
6 28
496 0`,"0"],["Two rows of primes",`2 3
2 3 5
7 11 13`,"NONE"],["All row, column and main diagonal sums match",`3 3
8 1 6
3 5 7
4 9 2`,"9"],["Both value limits occur in the matrix",`2 2
-10000 10000
10000 -10000`,"10000"],["Every value is negative",`2 3
-4 -9 -2
-7 -1 -8`,"NONE","neg"],["Every value is the largest allowed",`2 3
10000 10000 10000
10000 10000 10000`,"10000","max"],["Every value is the smallest allowed",`3 2
-10000 -10000
-10000 -10000
-10000 -10000`,"NONE","min"],["Largest and smallest values mixed",`2 3
10000 -10000 10000
-10000 10000 -10000`,"10000","max"],["A single cell",`1 1
-10000`,"NONE","one"],["A single row",`1 5
3 -1 4 -1 5`,"4","one"],["A single column",`4 1
2
-7
1
-8`,"1","one"],["Everything on one line","2 2 2 4 9 16","16","layout"],["One value on each line",`2
2
2
4
9
16`,"16","layout"],["Text where a number should be",`2 2
2 4
9 hello`,0,"bad"],["Almost a number",`2 2
2 --4
9 16`,0,"bad"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,375,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTgxLjIsMzUzLjAsOTg4MC4wWzoieXAiLF02MTMwNCw2NjEwMSw3ODUyWzoic3BldHMiLCIuc3JlYm11biB3ZWYgYSB5bG5vIHNwZWVrIHRpICx4aXJ0YW0gZWh0IHNlZGlzZUIgLmhjYWUgcm9mIHNub2l0YXJlcG8gZm8gcmVibXVuIGRleGlmIGEgaHRpdyAsZWNubyBzbGxlYyBuILfCIG0gZWh0IGZvIGhjYWUgc3Rpc2l2IHRJIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKW4gt8IgbShPIjoiZW1pdCIsIm5cKXRzZWIgZXNsZSBlbm9OIHNpIHRzZWIgZmkgIlxFTk9OIlwodG5pcnBuXHYgPSB0c2ViICAgICAgICAgICAgblw6KXRzZWIgPiB2IHJvIGVub04gc2kgdHNlYiggZG5hICl2KGVyYXVxc19zaSBmaSAgICAgICAgblw6d29yIG5pIHYgcm9mICAgIG5cOmEgbmkgd29yIHJvZm5cZW5vTiA9IHRzZWJuXG5cblx2ID09IDIgKiogKXYodHJxc2kuaHRhbSBkbmEgMCA9PiB2IG5ydXRlciAgICBuXDopdihlcmF1cXNfc2kgZmVkblxuXG5cXSltKGVnbmFyIG5pIGkgcm9mIF1uICogKTEgKyBpKDpuICogaVtzbXVuWyA9IGFuXCkpXTIgKyBuICogbToyW2F0YWQgLHRuaShwYW0odHNpbCA9IHNtdW5uXCldMVthdGFkKHRuaSAsKV0wW2F0YWQodG5pID0gbiAsbW5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pblxodGFtIHRyb3BtaSI6ImMiLCJ0b29yIGVsb2h3IHN0aSBodGl3IHlydG5lIGhjYWUgdHNlVCI6InQie1s6InRzaWwiew=="},383:{x:"Find the smallest perfect number.",in:"One integer matrix A.",out:"Print the value, or `NONE`.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,t:[["No perfects",`1 1
1`,"NONE"],["Repeated perfect",`1 2
6 6`,"6"],["Mixed values",`2 2
28 0
6 -1`,"6"],["One negative entry",`1 1
-1`,"NONE"],["All cells are zero",`2 2
0 0
0 0`,"NONE"],["Only one column, with no horizontal neighbors",`3 1
1
2
3`,"NONE"],["One descending row",`1 4
4 3 2 1`,"NONE"],["Symmetric mixed signs",`2 2
1 -2
-2 1`,"NONE"],["Several perfect numbers",`2 2
6 28
496 0`,"6"],["Two rows of primes",`2 3
2 3 5
7 11 13`,"NONE"],["All row, column and main diagonal sums match",`3 3
8 1 6
3 5 7
4 9 2`,"6"],["Both value limits occur in the matrix",`2 2
-10000 10000
10000 -10000`,"NONE"],["Every value is negative",`2 3
-4 -9 -2
-7 -1 -8`,"NONE","neg"],["Every value is the largest allowed",`2 3
10000 10000 10000
10000 10000 10000`,"NONE","max"],["Every value is the smallest allowed",`3 2
-10000 -10000
-10000 -10000
-10000 -10000`,"NONE","min"],["Largest and smallest values mixed",`2 3
10000 -10000 10000
-10000 10000 -10000`,"NONE","max"],["A single cell",`1 1
-10000`,"NONE","one"],["A single row",`1 5
3 -1 4 -1 5`,"NONE","one"],["A single column",`4 1
2
-7
1
-8`,"NONE","one"],["Everything on one line","2 2 28 0 6 -1","6","layout"],["One value on each line",`2
2
28
0
6
-1`,"6","layout"],["Text where a number should be",`2 2
28 0
6 ?`,0,"bad"],["Almost a number",`2 2
28 5a
6 -1`,0,"bad"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,376,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwxOiJmZXIiLF19XTcyLjEsMjAzLjAsNDU3MC4wWzoieXAiLF0xMTMwNCwxNjEwMSw1ODUyWzoic3BldHMiLCIucGV0cyBlbm8gc2VrYXQgdGVzIGVodCBuaSBwdSBldWxhdiBhIGduaWtvb0wgLnRpbWlsIGVodCBldm9iYSByYWYgLDYzMywwNTUsMzMgc2kgODIxLDggcmV0ZmEgcmVibXVuIHRjZWZyZXAgdHhlbiBlaFQiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpbiC3wiBtKE8iOiJlbWl0IiwiblwpdHNlYiBlc2xlIGVub04gc2kgdHNlYiBmaSAiXEVOT04iXCh0bmlycG5cdiA9IHRzZWIgICAgICAgICAgICBuXDopdHNlYiA8IHYgcm8gZW5vTiBzaSB0c2ViKCBkbmEgKXYodGNlZnJlcF9zaSBmaSAgICAgICAgblw6d29yIG5pIHYgcm9mICAgIG5cOmEgbmkgd29yIHJvZm5cZW5vTiA9IHRzZWJuXG5cblxUQ0VGUkVQIG5pIHYgbnJ1dGVyICAgIG5cOil2KHRjZWZyZXBfc2kgZmVkblxuXG5cNF4wMSBvdCBwdSByZWJtdW4gdGNlZnJlcCB5cmV2ZSAjICAgfTgyMTggLDY5NCAsODIgLDZ7ID0gVENFRlJFUG5cblxdKW0oZWduYXIgbmkgaSByb2YgXW4gKiApMSArIGkoOm4gKiBpW3NtdW5bID0gYW5cKSldMiArIG4gKiBtOjJbYXRhZCAsdG5pKHBhbSh0c2lsID0gc211bm5cKV0xW2F0YWQodG5pICwpXTBbYXRhZCh0bmkgPSBuICxtblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwic3JlYm11biB0Y2VmcmVwIGVodCB3b25LIjoidCJ7LH1dNS4xMiw1NC40LDY5OS4wWzoieXAiLF0zNzYyODcsMDE2MzkxLDY4MDk0Wzoic3BldHMiLCIutIHiMDEgPSBWIHJvZiAwMDEgb3QgcHUgOnNub2lzaXZpZCBWmojiIHRzb20gdGEgc2VrYXQgc3JpYXAgbmkgeXJ0bmUgZW5vIGZvIHNyb3NpdmlkIGVodCBnbmlkbmlGIC55cnRuZSB0c2VncmFsIGVodCBzaSBWIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKVaaiOIgt8IgbiC3wiBtKE8iOiJlbWl0IiwiblwpdHNlYiBlc2xlIGVub04gc2kgdHNlYiBmaSAiXEVOT04iXCh0bmlycG5cdiA9IHRzZWIgICAgICAgICAgICBuXDopdHNlYiA8IHYgcm8gZW5vTiBzaSB0c2ViKCBkbmEgKXYodGNlZnJlcF9zaSBmaSAgICAgICAgblw6d29yIG5pIHYgcm9mICAgIG5cOmEgbmkgd29yIHJvZm5cZW5vTiA9IHRzZWJuXG5cblx2ID09IGxhdG90IG5ydXRlciAgICBuXDEgPSsgZCAgICAgICAgblxkIC8vIHYgPSsgbGF0b3QgICAgICAgICAgICAgICAgblw6ZCAvLyB2ID0hIGQgZmkgICAgICAgICAgICBuXGQgPSsgbGF0b3QgICAgICAgICAgICBuXDowID09IGQgJSB2IGZpICAgICAgICBuXDp2ID08IGQgKiBkIGVsaWh3ICAgIG5cMiA9IGQgICAgblxkIC8vIHYgZG5hIGQgc3JpYXAgbmkgZW1vYyBzcm9zaXZpZCBlaHQgIyAgICAgICAgICAgICAgICAxID0gbGF0b3QgICAgblxlc2xhRiBucnV0ZXIgICAgICAgIG5cOjIgPCB2IGZpICAgIG5cOil2KHRjZWZyZXBfc2kgZmVkblxuXG5cXSltKGVnbmFyIG5pIGkgcm9mIF1uICogKTEgKyBpKDpuICogaVtzbXVuWyA9IGFuXCkpXTIgKyBuICogbToyW2F0YWQgLHRuaShwYW0odHNpbCA9IHNtdW5uXCldMVthdGFkKHRuaSAsKV0wW2F0YWQodG5pID0gbiAsbW5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInlydG5lIGhjYWUgZm8gc3Jvc2l2aWQgZWh0IHB1IGRkQSI6InQie1s6InRzaWwiew=="},384:{x:"Find all most frequent digits.",in:"One integer matrix A.",out:"Print all tied digits in increasing order.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,t:[["A single zero",`1 1
0`,"0"],["Tie",`1 2
12 21`,"1 2"],["Several repeats",`2 2
12 12
-2 0`,"2"],["One positive entry",`1 1
1`,"1"],["One negative entry",`1 1
-1`,"1"],["All cells are zero",`2 2
0 0
0 0`,"0"],["Only one column, with no horizontal neighbors",`3 1
1
2
3`,"1 2 3"],["One descending row",`1 4
4 3 2 1`,"1 2 3 4"],["Symmetric mixed signs",`2 2
1 -2
-2 1`,"1 2"],["Several perfect numbers",`2 2
6 28
496 0`,"6"],["Two rows of primes",`2 3
2 3 5
7 11 13`,"1"],["All row, column and main diagonal sums match",`3 3
8 1 6
3 5 7
4 9 2`,"1 2 3 4 5 6 7 8 9"],["Both value limits occur in the matrix",`2 2
-10000 10000
10000 -10000`,"0"],["Every value is negative",`2 3
-4 -9 -2
-7 -1 -8`,"1 2 4 7 8 9","neg"],["Every value is the largest allowed",`2 3
10000 10000 10000
10000 10000 10000`,"0","max"],["Every value is the smallest allowed",`3 2
-10000 -10000
-10000 -10000
-10000 -10000`,"0","min"],["Largest and smallest values mixed",`2 3
10000 -10000 10000
-10000 10000 -10000`,"0","max"],["A single cell",`1 1
-10000`,"0","one"],["A single row",`1 5
3 -1 4 -1 5`,"1","one"],["A single column",`4 1
2
-7
1
-8`,"1 2 7 8","one"],["Everything on one line","2 2 12 12 -2 0","2","layout"],["One value on each line",`2
2
12
12
-2
0`,"2","layout"],["Text where a number should be",`2 2
12 12
-2 five`,0,"bad"],["Almost a number",`2 2
12 2.0
-2 0`,0,"bad"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,377,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTc2LjcsMTguMSwxNjMuMFs6InlwIixdMzAwODAxLDUwMTcyLDk5NzZbOiJzcGV0cyIsIi54aXJ0YW0gZWh0IGZvIGV6aXMgZWh0IHJldmV0YWh3ICxoZ3VvbmUgZXJhIHNyZXRudW9jIG5lVCAuNSB0c29tIHRhICxzdGlnaWQgZCBzdGkgdGEgc2tvb2wgZG5hIGVjbm8gc2xsZWMgbiC3wiBtIGVodCBmbyBoY2FlIHN0aXNpdiB0SSI6InlodyIsIikxKE8iOiJlY2FwcyIsIilkILfCIG4gt8IgbShPIjoiZW1pdCIsIm5cKV1wb3QgPT0gXXRpZ2lkW3N0bnVvYyBmaSApMDEoZWduYXIgbmkgdGlnaWQgcm9mIHRpZ2lkWyoodG5pcnBuXClzdG51b2MoeGFtID0gcG90blwxID0rIF0pYyh0bmlbc3RudW9jICAgICAgICAgICAgblw6KSl2KHNiYShydHMgbmkgYyByb2YgICAgICAgIG5cOndvciBuaSB2IHJvZiAgICBuXDphIG5pIHdvciByb2ZuXDAxICogXTBbID0gc3RudW9jblxuXF0pbShlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgPSBhblwpKV0yICsgbiAqIG06MlthdGFkICx0bmkocGFtKHRzaWwgPSBzbXVublwpXTFbYXRhZCh0bmkgLCldMFthdGFkKHRuaSA9IG4gLG1uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJ0aWdpZCBoY2FlIHRudW9DIjoidCJ7WzoidHNpbCJ7"},385:{x:"List all rows with the largest sum.",in:"One integer matrix A.",out:"Print the positions in increasing order, or `EMPTY`.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,t:[["A single cell belongs to one row and one column",`1 1
0`,"1"],["Only one row, with no cells above or below",`1 3
3 1 -2`,"1"],["The row and column counts differ",`2 3
2 -3 2
0 4 -1`,"2"],["One positive entry",`1 1
1`,"1"],["One negative entry",`1 1
-1`,"1"],["All cells are zero",`2 2
0 0
0 0`,"1 2"],["Only one column, with no horizontal neighbors",`3 1
1
2
3`,"3"],["One descending row",`1 4
4 3 2 1`,"1"],["Symmetric mixed signs",`2 2
1 -2
-2 1`,"1 2"],["Several perfect numbers",`2 2
6 28
496 0`,"2"],["Two rows of primes",`2 3
2 3 5
7 11 13`,"2"],["All row, column and main diagonal sums match",`3 3
8 1 6
3 5 7
4 9 2`,"1 2 3"],["Both value limits occur in the matrix",`2 2
-10000 10000
10000 -10000`,"1 2"],["Every value is negative",`2 3
-4 -9 -2
-7 -1 -8`,"1","neg"],["Every value is the largest allowed",`2 3
10000 10000 10000
10000 10000 10000`,"1 2","max"],["Every value is the smallest allowed",`3 2
-10000 -10000
-10000 -10000
-10000 -10000`,"1 2 3","min"],["Largest and smallest values mixed",`2 3
10000 -10000 10000
-10000 10000 -10000`,"1","max"],["A single cell",`1 1
-10000`,"1","one"],["A single row",`1 5
3 -1 4 -1 5`,"1","one"],["A single column",`4 1
2
-7
1
-8`,"1","one"],["Everything on one line","2 3 2 -3 2 0 4 -1","2","layout"],["One value on each line",`2
3
2
-3
2
0
4
-1`,"2","layout"],["Text where a number should be",`2 3
2 -3 2
0 4 abc`,0,"bad"],["Almost a number",`2 3
2 -3 12x
0 4 -1`,0,"bad"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,378,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTk5NS4wLDc0MS4wLDY4MzAuMFs6InlwIixdODAzMDIsODUxNSwzMzMxWzoic3BldHMiLCIuc3JlYm11biBtIHNkbG9oIHRzaWwgZWhUIC5zZXJvY3MgbSBzZXJhcG1vYyBuZWh0IGRuYSAsc3dvciBlaHQgZXJvY3Mgb3QgZWNubyBzbGxlYyBuILfCIG0gZWh0IGZvIGhjYWUgc3Rpc2l2IHRJIjoieWh3IiwiKW0oTyI6ImVjYXBzIiwiKW4gt8IgbShPIjoiZW1pdCIsIm5cKV10c2ViID09IF1pW2Vyb2NzIGZpICltKGVnbmFyIG5pIGkgcm9mIDEgKyBpWyoodG5pcnBuXCllcm9jcyh4YW0gPSB0c2ViblxdYSBuaSB3b3Igcm9mICl3b3IobXVzWyA9IGVyb2NzblxuXF0pbShlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgPSBhblwpKV0yICsgbiAqIG06MlthdGFkICx0bmkocGFtKHRzaWwgPSBzbXVublwpXTFbYXRhZCh0bmkgLCldMFthdGFkKHRuaSA9IG4gLG1uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJlcmFwbW9jIG5laHQgLHdvciBoY2FlIGVyb2NTIjoidCJ7WzoidHNpbCJ7"},386:{x:"List all columns with the smallest sum.",in:"One integer matrix A.",out:"Print the positions in increasing order, or `EMPTY`.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,t:[["A single cell belongs to one row and one column",`1 1
0`,"1"],["Only one row, with no cells above or below",`1 3
3 1 -2`,"3"],["The row and column counts differ",`2 3
2 -3 2
0 4 -1`,"2 3"],["One positive entry",`1 1
1`,"1"],["One negative entry",`1 1
-1`,"1"],["All cells are zero",`2 2
0 0
0 0`,"1 2"],["Only one column, with no horizontal neighbors",`3 1
1
2
3`,"1"],["One descending row",`1 4
4 3 2 1`,"4"],["Symmetric mixed signs",`2 2
1 -2
-2 1`,"1 2"],["Several perfect numbers",`2 2
6 28
496 0`,"2"],["Two rows of primes",`2 3
2 3 5
7 11 13`,"1"],["All row, column and main diagonal sums match",`3 3
8 1 6
3 5 7
4 9 2`,"1 2 3"],["Both value limits occur in the matrix",`2 2
-10000 10000
10000 -10000`,"1 2"],["Every value is negative",`2 3
-4 -9 -2
-7 -1 -8`,"1","neg"],["Every value is the largest allowed",`2 3
10000 10000 10000
10000 10000 10000`,"1 2 3","max"],["Every value is the smallest allowed",`3 2
-10000 -10000
-10000 -10000
-10000 -10000`,"1 2","min"],["Largest and smallest values mixed",`2 3
10000 -10000 10000
-10000 10000 -10000`,"1 2 3","max"],["A single cell",`1 1
-10000`,"1","one"],["A single row",`1 5
3 -1 4 -1 5`,"2 4","one"],["A single column",`4 1
2
-7
1
-8`,"1","one"],["Everything on one line","2 3 2 -3 2 0 4 -1","2 3","layout"],["One value on each line",`2
3
2
-3
2
0
4
-1`,"2 3","layout"],["Text where a number should be",`2 3
2 -3 2
0 4 x`,0,"bad"],["Almost a number",`2 3
2 -3 3.5
0 4 -1`,0,"bad"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,379,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTk2OC4wLDIyLjAsMTk1MC4wWzoieXAiLF04MDMwMyw4NTY3LDg1OTFbOiJzcGV0cyIsIi5zcmVibXVuIG4gc2Rsb2ggdHNpbCBlaFQgLnNlcm9jcyBuIHNlcmFwbW9jIG5laHQgZG5hICxzbm11bG9jIGVodCBlcm9jcyBvdCBlY25vIHNsbGVjIG4gt8IgbSBlaHQgZm8gaGNhZSBzdGlzaXYgdEkiOiJ5aHciLCIpbihPIjoiZWNhcHMiLCIpbiC3wiBtKE8iOiJlbWl0IiwiblwpXXRzZWIgPT0gXWpbZXJvY3MgZmkgKW4oZWduYXIgbmkgaiByb2YgMSArIGpbKih0bmlycG5cKWVyb2NzKG5pbSA9IHRzZWJuXF0pbihlZ25hciBuaSBqIHJvZiApYSBuaSB3b3Igcm9mIF1qW3dvcihtdXNbID0gZXJvY3NuXG5cXSltKGVnbmFyIG5pIGkgcm9mIF1uICogKTEgKyBpKDpuICogaVtzbXVuWyA9IGFuXCkpXTIgKyBuICogbToyW2F0YWQgLHRuaShwYW0odHNpbCA9IHNtdW5uXCldMVthdGFkKHRuaSAsKV0wW2F0YWQodG5pID0gbiAsbW5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsImVyYXBtb2MgbmVodCAsbm11bG9jIGhjYWUgZXJvY1MiOiJ0IntbOiJ0c2lsIns="},387:{x:"List all rows with the most even entries.",in:"One integer matrix A.",out:"Print the positions in increasing order, or `EMPTY`.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,t:[["One odd",`1 1
1`,"1"],["Even row",`1 2
0 2`,"1"],["Mixed parity",`2 3
3 4 5
6 -4 2`,"2"],["One negative entry",`1 1
-1`,"1"],["All cells are zero",`2 2
0 0
0 0`,"1 2"],["Only one column, with no horizontal neighbors",`3 1
1
2
3`,"2"],["One descending row",`1 4
4 3 2 1`,"1"],["Symmetric mixed signs",`2 2
1 -2
-2 1`,"1 2"],["Several perfect numbers",`2 2
6 28
496 0`,"1 2"],["Two rows of primes",`2 3
2 3 5
7 11 13`,"1"],["All row, column and main diagonal sums match",`3 3
8 1 6
3 5 7
4 9 2`,"1 3"],["Both value limits occur in the matrix",`2 2
-10000 10000
10000 -10000`,"1 2"],["Every value is negative",`2 3
-4 -9 -2
-7 -1 -8`,"1","neg"],["Every value is the largest allowed",`2 3
10000 10000 10000
10000 10000 10000`,"1 2","max"],["Every value is the smallest allowed",`3 2
-10000 -10000
-10000 -10000
-10000 -10000`,"1 2 3","min"],["Largest and smallest values mixed",`2 3
10000 -10000 10000
-10000 10000 -10000`,"1 2","max"],["A single cell",`1 1
-10000`,"1","one"],["A single row",`1 5
3 -1 4 -1 5`,"1","one"],["A single column",`4 1
2
-7
1
-8`,"1 4","one"],["Everything on one line","2 3 3 4 5 6 -4 2","2","layout"],["One value on each line",`2
3
3
4
5
6
-4
2`,"2","layout"],["Text where a number should be",`2 3
3 4 5
6 -4 two`,0,"bad"],["Almost a number",`2 3
3 4 1O
6 -4 2`,0,"bad"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,380,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTQ4OS4wLDY0Mi4wLDM0NjAuMFs6InlwIixdODkzNTIsNDQ0Niw5NDYxWzoic3BldHMiLCIuc3JlYm11biBtIHNkbG9oIHRzaWwgZWhUIC5zZXJvY3MgbSBzZXJhcG1vYyBuZWh0IGRuYSAsc3dvciBlaHQgZXJvY3Mgb3QgZWNubyBzbGxlYyBuILfCIG0gZWh0IGZvIGhjYWUgc3Rpc2l2IHRJIjoieWh3IiwiKW0oTyI6ImVjYXBzIiwiKW4gt8IgbShPIjoiZW1pdCIsIm5cKV10c2ViID09IF1pW2Vyb2NzIGZpICltKGVnbmFyIG5pIGkgcm9mIDEgKyBpWyoodG5pcnBuXCllcm9jcyh4YW0gPSB0c2ViblxdYSBuaSB3b3Igcm9mICkwID09IDIgJSB2IGZpIHdvciBuaSB2IHJvZiAxKG11c1sgPSBlcm9jc25cblxdKW0oZWduYXIgbmkgaSByb2YgXW4gKiApMSArIGkoOm4gKiBpW3NtdW5bID0gYW5cKSldMiArIG4gKiBtOjJbYXRhZCAsdG5pKHBhbSh0c2lsID0gc211bm5cKV0xW2F0YWQodG5pICwpXTBbYXRhZCh0bmkgPSBuICxtblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwiZXJhcG1vYyBuZWh0ICx3b3IgaGNhZSBlcm9jUyI6InQie1s6InRzaWwiew=="},388:{x:"List all rows with the most primes.",in:"One integer matrix A.",out:"Print the positions in increasing order, or `EMPTY`.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,t:[["No prime appears in the input",`1 1
1`,"1"],["Repeated prime",`1 2
2 2`,"1"],["Mixed values",`2 3
9 3 4
7 11 -5`,"2"],["One negative entry",`1 1
-1`,"1"],["All cells are zero",`2 2
0 0
0 0`,"1 2"],["Only one column, with no horizontal neighbors",`3 1
1
2
3`,"2 3"],["One descending row",`1 4
4 3 2 1`,"1"],["Symmetric mixed signs",`2 2
1 -2
-2 1`,"1 2"],["Several perfect numbers",`2 2
6 28
496 0`,"1 2"],["Two rows of primes",`2 3
2 3 5
7 11 13`,"1 2"],["All row, column and main diagonal sums match",`3 3
8 1 6
3 5 7
4 9 2`,"2"],["Both value limits occur in the matrix",`2 2
-10000 10000
10000 -10000`,"1 2"],["Every value is negative",`2 3
-4 -9 -2
-7 -1 -8`,"1 2","neg"],["Every value is the largest allowed",`2 3
10000 10000 10000
10000 10000 10000`,"1 2","max"],["Every value is the smallest allowed",`3 2
-10000 -10000
-10000 -10000
-10000 -10000`,"1 2 3","min"],["Largest and smallest values mixed",`2 3
10000 -10000 10000
-10000 10000 -10000`,"1 2","max"],["A single cell",`1 1
-10000`,"1","one"],["A single row",`1 5
3 -1 4 -1 5`,"1","one"],["A single column",`4 1
2
-7
1
-8`,"1","one"],["Everything on one line","2 3 9 3 4 7 11 -5","2","layout"],["One value on each line",`2
3
9
3
4
7
11
-5`,"2","layout"],["Text where a number should be",`2 3
9 3 4
7 11 hello`,0,"bad"],["Almost a number",`2 3
9 3 --4
7 11 -5`,0,"bad"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,381,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwxOiJmZXIiLF19XTcwLjIsMTYzLjAsNzQxLjBbOiJ5cCIsXTk1MjEzLDM4MDgsNjQyMls6InNwZXRzIiwiLnNyZWJtdW4gbSBzZGxvaCBzZXJvY3MgZm8gdHNpbCBlaFQgLnNldWxhdiAxICsgViBzZGxvaCBldmVpcyBlaFQgLnB1LWtvb2wgZW5vIHNla2F0IHlydG5lIG5hIGduaXRzZXQgLHRhaHQgcmV0ZkEgLrSB4jAxID0gViByb2YgMDAwLDcxIDplY25vIHNyZWJtdW4gViBnb2wgZ29sIFYgdHVvYmEgdHVvIHNlc3NvcmMgZXZlaXMgZWhUIC55cnRuZSB0c2VncmFsIGVodCBzaSBWIjoieWh3IiwiKW0gKyBWKE8iOiJlY2FwcyIsIiluILfCIG0gKyBWIGdvbCBnb2wgVihPIjoiZW1pdCIsIm5cKV10c2ViID09IF1pW2Vyb2NzIGZpICltKGVnbmFyIG5pIGkgcm9mIDEgKyBpWyoodG5pcnBuXCllcm9jcyh4YW0gPSB0c2ViblxdYSBuaSB3b3Igcm9mICkpdihlbWlycF9zaSBmaSB3b3IgbmkgdiByb2YgMShtdXNbID0gZXJvY3NuXG5cblxddltldmVpcyBkbmEgMSA+IHYgbnJ1dGVyICAgIG5cOil2KGVtaXJwX3NpIGZlZG5cblxuXCkpZCAsMSArIHBvdCAsZCAqIGQoZWduYXIobmVsICogXWVzbGFGWyA9IF1kOjpkICogZFtldmVpcyAgICAgICAgblw6XWRbZXZlaXMgZmkgICAgblw6KTEgKyApNS4wICoqIHBvdCh0bmkgLDIoZWduYXIgbmkgZCByb2ZuXCkxIC0gcG90KCAqIF1ldXJUWyArIF1lc2xhRiAsZXNsYUZbID0gZXZlaXNuXCkxICwpKWEgLHhhbShwYW0oeGFtKHhhbSA9IHBvdG5cLnlydG5lIHRzZWdyYWwgZWh0IG90IHB1ICxlbWlycCBoY2FlIGZvIHNlbHBpdGx1bSBlaHQgdHVvIHNzb3JjIDpzZW5laHRzb3RhckUgZm8gZXZlaVMgI25cblxdKW0oZWduYXIgbmkgaSByb2YgXW4gKiApMSArIGkoOm4gKiBpW3NtdW5bID0gYW5cKSldMiArIG4gKiBtOjJbYXRhZCAsdG5pKHBhbSh0c2lsID0gc211bm5cKV0xW2F0YWQodG5pICwpXTBbYXRhZCh0bmkgPSBuICxtblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwiZXZlaXMgYSBodGl3IHRzcmlmIHNlbWlycCBsbGEgZG5pRiI6InQieyx9XTgyLjQsNDQ4LjAsMzIyLjBbOiJ5cCIsXTEwMjk2MSwwMDgxNCw2MjExMVs6InNwZXRzIiwiLnNyZWJtdW4gbSBzZGxvaCBzZXJvY3MgZm8gdHNpbCBlaFQgLrSB4jAxID0gViByb2YgMDAxIG90IHB1IDpzbm9pc2l2aWQgVpqI4iB0c29tIHRhIHNla2F0IHlydG5lIGVubyBnbml0c2VUIC55cnRuZSB0c2VncmFsIGVodCBzaSBWIjoieWh3IiwiKW0oTyI6ImVjYXBzIiwiKVaaiOIgt8IgbiC3wiBtKE8iOiJlbWl0IiwiblwpXXRzZWIgPT0gXWlbZXJvY3MgZmkgKW0oZWduYXIgbmkgaSByb2YgMSArIGlbKih0bmlycG5cKWVyb2NzKHhhbSA9IHRzZWJuXF1hIG5pIHdvciByb2YgKSl2KGVtaXJwX3NpIGZpIHdvciBuaSB2IHJvZiAxKG11c1sgPSBlcm9jc25cblxuXGV1clQgbnJ1dGVyICAgIG5cMSA9KyBkICAgICAgICBuXGVzbGFGIG5ydXRlciAgICAgICAgICAgIG5cOjAgPT0gZCAlIHYgZmkgICAgICAgIG5cdGkgd29sZWIgcmVudHJhcCBhIHNhaCB0b29yIGVodCBldm9iYSByb3NpdmlkIGEgIyAgICAgICAgOnYgPTwgZCAqIGQgZWxpaHcgICAgblwyID0gZCAgICBuXGVzbGFGIG5ydXRlciAgICAgICAgblw6MiA8IHYgZmkgICAgblw6KXYoZW1pcnBfc2kgZmVkblxuXG5cXSltKGVnbmFyIG5pIGkgcm9mIF1uICogKTEgKyBpKDpuICogaVtzbXVuWyA9IGFuXCkpXTIgKyBuICogbToyW2F0YWQgLHRuaShwYW0odHNpbCA9IHNtdW5uXCldMVthdGFkKHRuaSAsKV0wW2F0YWQodG5pID0gbiAsbW5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsIm5vaXNpdmlkIGxhaXJ0IHliIHlydG5lIGhjYWUgdHNlVCI6InQie1s6InRzaWwiew=="},389:{x:"List all rows with the most perfect numbers.",in:"One integer matrix A.",out:"Print the positions in increasing order, or `EMPTY`.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,t:[["No perfects",`1 1
1`,"1"],["Repeated perfect",`1 2
6 6`,"1"],["Mixed values",`2 2
28 0
6 -1`,"1 2"],["One negative entry",`1 1
-1`,"1"],["All cells are zero",`2 2
0 0
0 0`,"1 2"],["Only one column, with no horizontal neighbors",`3 1
1
2
3`,"1 2 3"],["One descending row",`1 4
4 3 2 1`,"1"],["Symmetric mixed signs",`2 2
1 -2
-2 1`,"1 2"],["Several perfect numbers",`2 2
6 28
496 0`,"1"],["Two rows of primes",`2 3
2 3 5
7 11 13`,"1 2"],["All row, column and main diagonal sums match",`3 3
8 1 6
3 5 7
4 9 2`,"1"],["Both value limits occur in the matrix",`2 2
-10000 10000
10000 -10000`,"1 2"],["Every value is negative",`2 3
-4 -9 -2
-7 -1 -8`,"1 2","neg"],["Every value is the largest allowed",`2 3
10000 10000 10000
10000 10000 10000`,"1 2","max"],["Every value is the smallest allowed",`3 2
-10000 -10000
-10000 -10000
-10000 -10000`,"1 2 3","min"],["Largest and smallest values mixed",`2 3
10000 -10000 10000
-10000 10000 -10000`,"1 2","max"],["A single cell",`1 1
-10000`,"1","one"],["A single row",`1 5
3 -1 4 -1 5`,"1","one"],["A single column",`4 1
2
-7
1
-8`,"1 2 3 4","one"],["Everything on one line","2 2 28 0 6 -1","1 2","layout"],["One value on each line",`2
2
28
0
6
-1`,"1 2","layout"],["Text where a number should be",`2 2
28 0
6 ?`,0,"bad"],["Almost a number",`2 2
28 5a
6 -1`,0,"bad"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,382,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwxOiJmZXIiLF19XTI1LjEsMTgyLjAsODQ3MC4wWzoieXAiLF0yMTMwMywwNjY3LDA2OTFbOiJzcGV0cyIsIi5zcmVibXVuIG0gc2Rsb2ggc2Vyb2NzIGZvIHRzaWwgZWhUIC5wZXRzIGVubyBzZWthdCB0ZXMgZWh0IG5pIHB1IGV1bGF2IGEgZ25pa29vTCAudGltaWwgZWh0IGV2b2JhIHJhZiAsNjMzLDA1NSwzMyBzaSA4MjEsOCByZXRmYSByZWJtdW4gdGNlZnJlcCB0eGVuIGVoVCI6InlodyIsIiltKE8iOiJlY2FwcyIsIiluILfCIG0oTyI6ImVtaXQiLCJuXClddHNlYiA9PSBdaVtlcm9jcyBmaSApbShlZ25hciBuaSBpIHJvZiAxICsgaVsqKHRuaXJwblwpZXJvY3MoeGFtID0gdHNlYm5cXWEgbmkgd29yIHJvZiApKXYodGNlZnJlcF9zaSBmaSB3b3IgbmkgdiByb2YgMShtdXNbID0gZXJvY3NuXG5cblxUQ0VGUkVQIG5pIHYgbnJ1dGVyICAgIG5cOil2KHRjZWZyZXBfc2kgZmVkblxuXG5cNF4wMSBvdCBwdSByZWJtdW4gdGNlZnJlcCB5cmV2ZSAjICAgfTgyMTggLDY5NCAsODIgLDZ7ID0gVENFRlJFUG5cblxdKW0oZWduYXIgbmkgaSByb2YgXW4gKiApMSArIGkoOm4gKiBpW3NtdW5bID0gYW5cKSldMiArIG4gKiBtOjJbYXRhZCAsdG5pKHBhbSh0c2lsID0gc211bm5cKV0xW2F0YWQodG5pICwpXTBbYXRhZCh0bmkgPSBuICxtblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwic3JlYm11biB0Y2VmcmVwIGVodCB3b25LIjoidCJ7LH1dMS4xMiwxOS40LDk3OS4wWzoieXAiLF02MjM2NjcsODkzNjkxLDIyNTA1Wzoic3BldHMiLCIuc3JlYm11biBtIHNkbG9oIHNlcm9jcyBmbyB0c2lsIGVoVCAutIHiMDEgPSBWIHJvZiAwMDEgb3QgcHUgOnNub2lzaXZpZCBWmojiIHRzb20gdGEgc2VrYXQgc3JpYXAgbmkgeXJ0bmUgZW5vIGZvIHNyb3NpdmlkIGVodCBnbmlkbmlGIC55cnRuZSB0c2VncmFsIGVodCBzaSBWIjoieWh3IiwiKW0oTyI6ImVjYXBzIiwiKVaaiOIgt8IgbiC3wiBtKE8iOiJlbWl0IiwiblwpXXRzZWIgPT0gXWlbZXJvY3MgZmkgKW0oZWduYXIgbmkgaSByb2YgMSArIGlbKih0bmlycG5cKWVyb2NzKHhhbSA9IHRzZWJuXF1hIG5pIHdvciByb2YgKSl2KHRjZWZyZXBfc2kgZmkgd29yIG5pIHYgcm9mIDEobXVzWyA9IGVyb2NzblxuXG5cdiA9PSBsYXRvdCBucnV0ZXIgICAgblwxID0rIGQgICAgICAgIG5cZCAvLyB2ID0rIGxhdG90ICAgICAgICAgICAgICAgIG5cOmQgLy8gdiA9ISBkIGZpICAgICAgICAgICAgblxkID0rIGxhdG90ICAgICAgICAgICAgblw6MCA9PSBkICUgdiBmaSAgICAgICAgblw6diA9PCBkICogZCBlbGlodyAgICBuXDIgPSBkICAgIG5cZCAvLyB2IGRuYSBkIHNyaWFwIG5pIGVtb2Mgc3Jvc2l2aWQgZWh0ICMgICAgICAgICAgICAgICAgMSA9IGxhdG90ICAgIG5cZXNsYUYgbnJ1dGVyICAgICAgICBuXDoyIDwgdiBmaSAgICBuXDopdih0Y2VmcmVwX3NpIGZlZG5cblxuXF0pbShlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgPSBhblwpKV0yICsgbiAqIG06MlthdGFkICx0bmkocGFtKHRzaWwgPSBzbXVublwpXTFbYXRhZCh0bmkgLCldMFthdGFkKHRuaSA9IG4gLG1uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJ5cnRuZSBoY2FlIGZvIHNyb3NpdmlkIGVodCBwdSBkZEEiOiJ0IntbOiJ0c2lsIns="},390:{x:"List all columns with the most decimal digits in total.",in:"One integer matrix A.",out:"Print the positions in increasing order, or `EMPTY`.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,t:[["A single zero",`1 1
0`,"1"],["Only one row, with no cells above or below",`1 3
12 3 11`,"1 3"],["Tied totals",`2 2
12 222
10 1`,"1 2"],["One positive entry",`1 1
1`,"1"],["One negative entry",`1 1
-1`,"1"],["All cells are zero",`2 2
0 0
0 0`,"1 2"],["Only one column, with no horizontal neighbors",`3 1
1
2
3`,"1"],["One descending row",`1 4
4 3 2 1`,"1 2 3 4"],["Symmetric mixed signs",`2 2
1 -2
-2 1`,"1 2"],["Several perfect numbers",`2 2
6 28
496 0`,"1"],["Two rows of primes",`2 3
2 3 5
7 11 13`,"2 3"],["All row, column and main diagonal sums match",`3 3
8 1 6
3 5 7
4 9 2`,"1 2 3"],["Both value limits occur in the matrix",`2 2
-10000 10000
10000 -10000`,"1 2"],["Every value is negative",`2 3
-4 -9 -2
-7 -1 -8`,"1 2 3","neg"],["Every value is the largest allowed",`2 3
10000 10000 10000
10000 10000 10000`,"1 2 3","max"],["Every value is the smallest allowed",`3 2
-10000 -10000
-10000 -10000
-10000 -10000`,"1 2","min"],["Largest and smallest values mixed",`2 3
10000 -10000 10000
-10000 10000 -10000`,"1 2 3","max"],["A single cell",`1 1
-10000`,"1","one"],["A single row",`1 5
3 -1 4 -1 5`,"1 2 3 4 5","one"],["A single column",`4 1
2
-7
1
-8`,"1","one"],["Everything on one line","2 2 12 222 10 1","1 2","layout"],["One value on each line",`2
2
12
222
10
1`,"1 2","layout"],["Text where a number should be",`2 2
12 222
10 five`,0,"bad"],["Almost a number",`2 2
12 2.0
10 1`,0,"bad"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,383,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTg2LjEsODkzLjAsMzg5MC4wWzoieXAiLF04MDMwMyw4NTY3LDg1OTFbOiJzcGV0cyIsIi5zcmVibXVuIG4gc2Rsb2ggdHNpbCBlaFQgLjUgdHNvbSB0YSA6c3RpZ2lkIGZvIHJlYm11biBzdGkgc2kgZCBlcmVodyAsc3BldHMgZCBzZWthdCB0eGV0IHNhIHJlYm11biBhIGduaXRpclcgLmVjbm8gc2xsZWMgbiC3wiBtIGVodCBmbyBoY2FlIHN0aXNpdiB0SSI6InlodyIsIiluKE8iOiJlY2FwcyIsIilkILfCIG4gt8IgbShPIjoiZW1pdCIsIm5cKV10c2ViID09IF1qW2Vyb2NzIGZpICluKGVnbmFyIG5pIGogcm9mIDEgKyBqWyoodG5pcnBuXCllcm9jcyh4YW0gPSB0c2ViblxdKW4oZWduYXIgbmkgaiByb2YgKWEgbmkgd29yIHJvZiApKSldalt3b3Ioc2JhKHJ0cyhuZWwobXVzWyA9IGVyb2NzblxuXF0pbShlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgPSBhblwpKV0yICsgbiAqIG06MlthdGFkICx0bmkocGFtKHRzaWwgPSBzbXVublwpXTFbYXRhZCh0bmkgLCldMFthdGFkKHRuaSA9IG4gLG1uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJlcmFwbW9jIG5laHQgLG5tdWxvYyBoY2FlIGVyb2NTIjoidCJ7WzoidHNpbCJ7"},391:{x:"Find a nonempty contiguous rectangle with the largest sum.",in:"One integer matrix A.",out:"Print sum, top, left, bottom and right. Break ties by the smallest coordinate tuple.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,t:[["Even the best rectangle is negative",`1 2
-3 -1`,"-1 1 2 1 2"],["The earliest coordinate tuple wins",`1 2
0 0`,"0 1 1 1 1"],["The best region spans multiple rows",`2 3
1 -2 3
4 -1 4`,"9 1 1 2 3"],["One positive entry",`1 1
1`,"1 1 1 1 1"],["One negative entry",`1 1
-1`,"-1 1 1 1 1"],["All cells are zero",`2 2
0 0
0 0`,"0 1 1 1 1"],["Only one column, with no horizontal neighbors",`3 1
1
2
3`,"6 1 1 3 1"],["One descending row",`1 4
4 3 2 1`,"10 1 1 1 4"],["Symmetric mixed signs",`2 2
1 -2
-2 1`,"1 1 1 1 1"],["Several perfect numbers",`2 2
6 28
496 0`,"530 1 1 2 2"],["Two rows of primes",`2 3
2 3 5
7 11 13`,"41 1 1 2 3"],["All row, column and main diagonal sums match",`3 3
8 1 6
3 5 7
4 9 2`,"45 1 1 3 3"],["Both value limits occur in the matrix",`2 2
-10000 10000
10000 -10000`,"10000 1 2 1 2"],["Tied interior maxima and equal corners",`3 4
9 -2 9 0
-1 10 10 -1
9 1 0 9`,"53 1 1 3 4"],["Every value is negative",`2 3
-4 -9 -2
-7 -1 -8`,"-1 2 2 2 2","neg"],["Every value is the largest allowed",`2 3
10000 10000 10000
10000 10000 10000`,"60000 1 1 2 3","max"],["Every value is the smallest allowed",`3 2
-10000 -10000
-10000 -10000
-10000 -10000`,"-10000 1 1 1 1","min"],["Largest and smallest values mixed",`2 3
10000 -10000 10000
-10000 10000 -10000`,"10000 1 1 1 1","max"],["A single cell",`1 1
-10000`,"-10000 1 1 1 1","one"],["A single row",`1 5
3 -1 4 -1 5`,"10 1 1 1 5","one"],["A single column",`4 1
2
-7
1
-8`,"2 1 1 1 1","one"],["The best sum of a matrix without positive entries",`2 2
-5 -2
-2 -9`,"-2 1 2 1 2","neg"],["Several rectangles with the same sum",`2 3
1 -1 1
-1 1 -1`,"1 1 1 1 1","one"],["Zeros around the best cell",`3 3
0 0 0
0 7 0
0 0 0`,"7 1 1 2 2","one"],["Everything on one line","2 3 1 -2 3 4 -1 4","9 1 1 2 3","layout"],["One value on each line",`2
3
1
-2
3
4
-1
4`,"9 1 1 2 3","layout"],["Text where a number should be",`2 3
1 -2 3
4 -1 abc`,0,"bad"],["Almost a number",`2 3
1 -2 12x
4 -1 4`,0,"bad"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,384,{n}⟧`,n:50},s:"fV0wNSw1MiwzMVs6Im4iLDA6ImZlciIsXX1dNy42MSw5OC4xLDU2Mi4wWzoieXAiLF0xNDI1NTMsMTU0ODQsOTA1N1s6InNwZXRzIiwiLnNyZWJtdW4gbiBla2F0IHNtdXMgbm11bG9jIGVoVCAuc211cyB4aWZlcnAgaHRpdyBuZXZlICxub2lsbGltIDUyIHJldm8gZWthdCBkbHVvdyBlbGduYXRjZXIgeXJldmUgZ25peXJUIC54aXJ0YW0gMDAxIJfDIDAwMSBhIHJvZiBzcGV0cyAwMDAsNTA1IDpzc2FwIGVubyBuaSBzbm11bG9jIHRzZWIgZWh0IHNkbmlmIG1odGlyb2dsYSBzJ2VuYWRhSyByaWFwIGhjYWUgcm9mIGRuYSAsc3dvciBmbyBzcmlhcCAyLykxICsgbShtIGVyYSBlcmVoVCI6InlodyIsIiluKE8iOiJlY2FwcyIsIiluILfCILLCbShPIjoiZW1pdCIsIm5cKTEgKyB0aGdpciAsMSArIG1vdHRvYiAsMSArIHRmZWwgLDEgKyBwb3QgLGxhdG90LSh0bmlycG5cdHNlYiA9IHRoZ2lyICxtb3R0b2IgLHRmZWwgLHBvdCAsbGF0b3RuXHllayA9IHRzZWIgICAgICAgICAgICBuXDp0c2ViIDwgeWVrIHJvIGVub04gc2kgdHNlYiBmaSAgICAgICAgblwpciAsbW90dG9iICxsICxwb3QgLGRudW9mLSggPSB5ZWsgICAgICAgIG5caiAsdGZlbCAsbGF0b3QgPSByICxsICxkbnVvZiAgICAgICAgICAgICAgICBuXDpkbnVvZiA+IGxhdG90IHJvIGVub04gc2kgZG51b2YgZmkgICAgICAgICAgICBuXF1qW25tdWxvYyA9KyBsYXRvdCAgICAgICAgICAgIG5caiAsMCA9IHRmZWwgLGxhdG90ICAgICAgICAgICAgICAgIG5cOjAgPCBsYXRvdCBmaSAgICAgICAgICAgIG5cXWpbd29yID0rIF1qW25tdWxvYyAgICAgICAgICAgIG5cc211cyBubXVsb2MgZWh0IG5vIG1odGlyb2dsYSBzJ2VuYWRhSyAjICAgOiluKGVnbmFyIG5pIGogcm9mICAgICAgICBuXGVub04gPSBkbnVvZiAgICAgICAgblwwICwwID0gdGZlbCAsbGF0b3QgICAgICAgIG5cXW1vdHRvYlthID0gd29yICAgICAgICBuXDopbSAscG90KGVnbmFyIG5pIG1vdHRvYiByb2YgICAgblxtb3R0b2Igd29yIG90IG53b2QgcG90IHdvciBtb3JmIG5tdWxvYyBoY2FlIGZvIHNtdXMgIyAgICAgICAgIG4gKiBdMFsgPSBubXVsb2MgICAgblw6KW0oZWduYXIgbmkgcG90IHJvZm5cc25pdyBlbm8gdHNlbGxhbXMgZWh0IDopdGhnaXIgLG1vdHRvYiAsdGZlbCAscG90ICxtdXMgZWh0IHN1bmltKCAjICAgICAgICAgICAgICAgICAgZW5vTiA9IHRzZWJuXG5cXSltKGVnbmFyIG5pIGkgcm9mIF1uICogKTEgKyBpKDpuICogaVtzbXVuWyA9IGFuXCkpXTIgKyBuICogbToyW2F0YWQgLHRuaShwYW0odHNpbCA9IHNtdW5uXCldMVthdGFkKHRuaSAsKV0wW2F0YWQodG5pID0gbiAsbW5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsImVubyBvdG5pIG1vdHRvYiBkbmEgcG90IG5lZXd0ZWIgc3dvciBlaHQgZXplZXVxUyI6InQie1s6InRzaWwiew=="},392:{x:"Swap rows p and q. Equal indices leave the matrix unchanged.",in:"One integer matrix A. Next line gives row indices p, q.",out:"Print the resulting matrix.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴. 1 ≤ p, q ≤ m.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
a = [nums[i * n:(i + 1) * n] for i in range(m)]
p, q = map(int, data[m * n + 2:m * n + 4])
`,t:[["Both indices refer to the same position",`1 1
1
1 1`,"1"],["Only one column, with no horizontal neighbors",`2 1
1
2
1 2`,`2
1`],["Two rows",`2 3
1 2 3
4 5 6
1 2`,`4 5 6
1 2 3`],["One negative entry",`1 1
-1
1 1`,"-1"],["All cells are zero",`2 2
0 0
0 0
1 2`,`0 0
0 0`],["Only one column, with no horizontal neighbors",`3 1
1
2
3
3 3`,`1
2
3`],["One descending row",`1 4
4 3 2 1
1 1`,"4 3 2 1"],["Symmetric mixed signs",`2 2
1 -2
-2 1
1 2`,`-2 1
1 -2`],["Several perfect numbers",`2 2
6 28
496 0
2 2`,`6 28
496 0`],["Two rows of primes",`2 3
2 3 5
7 11 13
1 2`,`7 11 13
2 3 5`],["All row, column and main diagonal sums match",`3 3
8 1 6
3 5 7
4 9 2
1 3`,`4 9 2
3 5 7
8 1 6`],["Both value limits occur in the matrix",`2 2
-10000 10000
10000 -10000
2 2`,`-10000 10000
10000 -10000`],["Every value is negative",`2 3
-4 -9 -2
-7 -1 -8
1 2`,`-7 -1 -8
-4 -9 -2`,"neg"],["Every value is the largest allowed",`2 3
10000 10000 10000
10000 10000 10000
2 1`,`10000 10000 10000
10000 10000 10000`,"max"],["Every value is the smallest allowed",`3 2
-10000 -10000
-10000 -10000
-10000 -10000
1 1`,`-10000 -10000
-10000 -10000
-10000 -10000`,"min"],["Largest and smallest values mixed",`2 3
10000 -10000 10000
-10000 10000 -10000
2 1`,`-10000 10000 -10000
10000 -10000 10000`,"max"],["A single cell",`1 1
-10000
1 1`,"-10000","one"],["A single row",`1 5
3 -1 4 -1 5
1 1`,"3 -1 4 -1 5","one"],["A single column",`4 1
2
-7
1
-8
1 4`,`-8
-7
1
2`,"one"],["Everything on one line","2 3 1 2 3 4 5 6 1 2",`4 5 6
1 2 3`,"layout"],["One value on each line",`2
3
1
2
3
4
5
6
1
2`,`4 5 6
1 2 3`,"layout"],["Text where a number should be",`2 3
1 2 3
4 5 6
1 x`,0,"bad"],["Almost a number",`2 3
1 2 3
3.5 5 6
1 2`,0,"bad"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,385,{n}⟧
1 {n}`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTk2LjEsMzczLjAsMzU5MC4wWzoieXAiLF04MDMwMSw4NTYyLDgwN1s6InNwZXRzIiwiLnNwZXRzIG4gt8IgbSBzZWthdCB4aXJ0YW0gZWh0IGduaXRuaXJQIC5zd29yIHN0aSBvdCBzZWNuZXJlZmVyIHNkbG9oIHlsbm8gdHNpbCBlaHQgOnBldHMgZW5vIHNla2F0IGZsZXN0aSBlZ25haGN4ZSBlaFQiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpbiC3wiBtKE8iOiJlbWl0Iiwiblwpd29yKih0bmlycCAgICBuXDphIG5pIHdvciByb2ZuXF0xIC0gcFthICxdMSAtIHFbYSA9IF0xIC0gcVthICxdMSAtIHBbYW5cblwpXTQgKyBuICogbToyICsgbiAqIG1bYXRhZCAsdG5pKHBhbSA9IHEgLHBuXF0pbShlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgPSBhblwpKV0yICsgbiAqIG06MlthdGFkICx0bmkocGFtKHRzaWwgPSBzbXVublwpXTFbYXRhZCh0bmkgLCldMFthdGFkKHRuaSA9IG4gLG1uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJ0c2lsIGVodCBmbyBzd29yIG93dCBlZ25haGN4RSI6InQie1s6InRzaWwiew=="},393:{x:"Swap columns p and q. Equal indices leave the matrix unchanged.",in:"One integer matrix A. Next line gives column indices p, q.",out:"Print the resulting matrix.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴. 1 ≤ p, q ≤ n.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
a = [nums[i * n:(i + 1) * n] for i in range(m)]
p, q = map(int, data[m * n + 2:m * n + 4])
`,t:[["Both indices refer to the same position",`1 1
1
1 1`,"1"],["One row",`1 3
1 2 3
1 2`,"2 1 3"],["Outer columns",`2 3
1 2 3
4 5 6
1 3`,`3 2 1
6 5 4`],["One negative entry",`1 1
-1
1 1`,"-1"],["All cells are zero",`2 2
0 0
0 0
1 2`,`0 0
0 0`],["Only one column, with no horizontal neighbors",`3 1
1
2
3
1 1`,`1
2
3`],["One descending row",`1 4
4 3 2 1
1 4`,"1 3 2 4"],["Symmetric mixed signs",`2 2
1 -2
-2 1
1 2`,`-2 1
1 -2`],["Several perfect numbers",`2 2
6 28
496 0
2 2`,`6 28
496 0`],["Two rows of primes",`2 3
2 3 5
7 11 13
1 3`,`5 3 2
13 11 7`],["All row, column and main diagonal sums match",`3 3
8 1 6
3 5 7
4 9 2
1 3`,`6 1 8
7 5 3
2 9 4`],["Both value limits occur in the matrix",`2 2
-10000 10000
10000 -10000
2 2`,`-10000 10000
10000 -10000`],["Every value is negative",`2 3
-4 -9 -2
-7 -1 -8
1 3`,`-2 -9 -4
-8 -1 -7`,"neg"],["Every value is the largest allowed",`2 3
10000 10000 10000
10000 10000 10000
3 1`,`10000 10000 10000
10000 10000 10000`,"max"],["Every value is the smallest allowed",`3 2
-10000 -10000
-10000 -10000
-10000 -10000
1 1`,`-10000 -10000
-10000 -10000
-10000 -10000`,"min"],["Largest and smallest values mixed",`2 3
10000 -10000 10000
-10000 10000 -10000
3 1`,`10000 -10000 10000
-10000 10000 -10000`,"max"],["A single cell",`1 1
-10000
1 1`,"-10000","one"],["A single row",`1 5
3 -1 4 -1 5
1 5`,"5 -1 4 -1 3","one"],["A single column",`4 1
2
-7
1
-8
1 1`,`2
-7
1
-8`,"one"],["Everything on one line","2 3 1 2 3 4 5 6 1 3",`3 2 1
6 5 4`,"layout"],["One value on each line",`2
3
1
2
3
4
5
6
1
3`,`3 2 1
6 5 4`,"layout"],["Text where a number should be",`2 3
1 2 3
4 5 6
1 two`,0,"bad"],["Almost a number",`2 3
1 2 3
1O 5 6
1 3`,0,"bad"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,386,{n}⟧
1 {n}`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTY1LjEsNjczLjAsODg5MC4wWzoieXAiLF03MDQwMSw3MDcyLDIzN1s6InNwZXRzIiwiLnNyZWJtdW4gd2VmIGEgeWxubyBzcGVlayB0aSAseGlydGFtIGVodCBzZWRpc2VCIC5zcGV0cyBuILfCIG0gc2VrYXQgeGlydGFtIGVodCBnbml0bmlyUCAuc3dvciBtIGVodCBmbyBoY2FlIHJvZiBlZ25haGN4ZSBlbk8iOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpbiC3wiBtKE8iOiJlbWl0Iiwiblwpd29yKih0bmlycCAgICBuXF0xIC0gcFt3b3IgLF0xIC0gcVt3b3IgPSBdMSAtIHFbd29yICxdMSAtIHBbd29yICAgIG5cOmEgbmkgd29yIHJvZm5cblwpXTQgKyBuICogbToyICsgbiAqIG1bYXRhZCAsdG5pKHBhbSA9IHEgLHBuXF0pbShlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgPSBhblwpKV0yICsgbiAqIG06MlthdGFkICx0bmkocGFtKHRzaWwgPSBzbXVublwpXTFbYXRhZCh0bmkgLCldMFthdGFkKHRuaSA9IG4gLG1uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJ3b3IgaGNhZSBuaSBzZWlydG5lIG93dCBlZ25haGN4RSI6InQie1s6InRzaWwiew=="},394:{x:"Move all rows one step down with wraparound.",in:"One integer matrix A.",out:"Print the resulting matrix.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,t:[["A single cell belongs to one row and one column",`1 1
1`,"1"],["Only one row, with no cells above or below",`1 3
1 2 3`,"1 2 3"],["The row and column counts differ",`3 2
1 2
3 4
5 6`,`5 6
1 2
3 4`],["One negative entry",`1 1
-1`,"-1"],["All cells are zero",`2 2
0 0
0 0`,`0 0
0 0`],["Only one column, with no horizontal neighbors",`3 1
1
2
3`,`3
1
2`],["One descending row",`1 4
4 3 2 1`,"4 3 2 1"],["Symmetric mixed signs",`2 2
1 -2
-2 1`,`-2 1
1 -2`],["Several perfect numbers",`2 2
6 28
496 0`,`496 0
6 28`],["Two rows of primes",`2 3
2 3 5
7 11 13`,`7 11 13
2 3 5`],["All row, column and main diagonal sums match",`3 3
8 1 6
3 5 7
4 9 2`,`4 9 2
8 1 6
3 5 7`],["Both value limits occur in the matrix",`2 2
-10000 10000
10000 -10000`,`10000 -10000
-10000 10000`],["Every value is negative",`2 3
-4 -9 -2
-7 -1 -8`,`-7 -1 -8
-4 -9 -2`,"neg"],["Every value is the largest allowed",`2 3
10000 10000 10000
10000 10000 10000`,`10000 10000 10000
10000 10000 10000`,"max"],["Every value is the smallest allowed",`3 2
-10000 -10000
-10000 -10000
-10000 -10000`,`-10000 -10000
-10000 -10000
-10000 -10000`,"min"],["Largest and smallest values mixed",`2 3
10000 -10000 10000
-10000 10000 -10000`,`-10000 10000 -10000
10000 -10000 10000`,"max"],["A single cell",`1 1
-10000`,"-10000","one"],["A single row",`1 5
3 -1 4 -1 5`,"3 -1 4 -1 5","one"],["A single column",`4 1
2
-7
1
-8`,`-8
2
-7
1`,"one"],["Everything on one line","3 2 1 2 3 4 5 6",`5 6
1 2
3 4`,"layout"],["One value on each line",`3
2
1
2
3
4
5
6`,`5 6
1 2
3 4`,"layout"],["Text where a number should be",`3 2
1 2
3 4
5 hello`,0,"bad"],["Almost a number",`3 2
1 2
--4 4
5 6`,0,"bad"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,387,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTI2LjEsNjczLjAsNzU5MC4wWzoieXAiLF03MDMwMSw3NTYyLDcwN1s6InNwZXRzIiwiLnNwZXRzIG4gt8IgbSBzZWthdCB4aXJ0YW0gZWh0IGduaXRuaXJQIC5tZWh0IGZvIG0gLGV2b20gc3dvciBlaHQgb3Qgc2VjbmVyZWZlciB5bG5PIjoieWh3IiwiKW0oTyI6ImVjYXBzIiwiKW4gt8IgbShPIjoiZW1pdCIsIm5cKXdvcioodG5pcnAgICAgblw6YSBuaSB3b3Igcm9mblx0c3JpZiBzZW1vYyB3b3IgdHNhbCBlaHQgIyAgICAgICAgICBdMS06W2EgKyBdXTEtW2FbID0gYW5cblxdKW0oZWduYXIgbmkgaSByb2YgXW4gKiApMSArIGkoOm4gKiBpW3NtdW5bID0gYW5cKSldMiArIG4gKiBtOjJbYXRhZCAsdG5pKHBhbSh0c2lsID0gc211bm5cKV0xW2F0YWQodG5pICwpXTBbYXRhZCh0bmkgPSBuICxtblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwic3dvciBmbyB0c2lsIGVodCB0dUMiOiJ0IntbOiJ0c2lsIns="},395:{x:"Move all rows one step up with wraparound.",in:"One integer matrix A.",out:"Print the resulting matrix.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,t:[["A single cell belongs to one row and one column",`1 1
1`,"1"],["Only one row, with no cells above or below",`1 3
1 2 3`,"1 2 3"],["The row and column counts differ",`3 2
1 2
3 4
5 6`,`3 4
5 6
1 2`],["One negative entry",`1 1
-1`,"-1"],["All cells are zero",`2 2
0 0
0 0`,`0 0
0 0`],["Only one column, with no horizontal neighbors",`3 1
1
2
3`,`2
3
1`],["One descending row",`1 4
4 3 2 1`,"4 3 2 1"],["Symmetric mixed signs",`2 2
1 -2
-2 1`,`-2 1
1 -2`],["Several perfect numbers",`2 2
6 28
496 0`,`496 0
6 28`],["Two rows of primes",`2 3
2 3 5
7 11 13`,`7 11 13
2 3 5`],["All row, column and main diagonal sums match",`3 3
8 1 6
3 5 7
4 9 2`,`3 5 7
4 9 2
8 1 6`],["Both value limits occur in the matrix",`2 2
-10000 10000
10000 -10000`,`10000 -10000
-10000 10000`],["Every value is negative",`2 3
-4 -9 -2
-7 -1 -8`,`-7 -1 -8
-4 -9 -2`,"neg"],["Every value is the largest allowed",`2 3
10000 10000 10000
10000 10000 10000`,`10000 10000 10000
10000 10000 10000`,"max"],["Every value is the smallest allowed",`3 2
-10000 -10000
-10000 -10000
-10000 -10000`,`-10000 -10000
-10000 -10000
-10000 -10000`,"min"],["Largest and smallest values mixed",`2 3
10000 -10000 10000
-10000 10000 -10000`,`-10000 10000 -10000
10000 -10000 10000`,"max"],["A single cell",`1 1
-10000`,"-10000","one"],["A single row",`1 5
3 -1 4 -1 5`,"3 -1 4 -1 5","one"],["A single column",`4 1
2
-7
1
-8`,`-7
1
-8
2`,"one"],["Everything on one line","3 2 1 2 3 4 5 6",`3 4
5 6
1 2`,"layout"],["One value on each line",`3
2
1
2
3
4
5
6`,`3 4
5 6
1 2`,"layout"],["Text where a number should be",`3 2
1 2
3 4
5 ?`,0,"bad"],["Almost a number",`3 2
1 2
5a 4
5 6`,0,"bad"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,388,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTYxLjIsMjkzLjAsODQ5MC4wWzoieXAiLF03MDMwMSw3NTYyLDcwN1s6InNwZXRzIiwiLnNwZXRzIG4gt8IgbSBzZWthdCB4aXJ0YW0gZWh0IGduaXRuaXJQIC5tZWh0IGZvIG0gLGV2b20gc3dvciBlaHQgb3Qgc2VjbmVyZWZlciB5bG5PIjoieWh3IiwiKW0oTyI6ImVjYXBzIiwiKW4gt8IgbShPIjoiZW1pdCIsIm5cKXdvcioodG5pcnAgICAgblw6YSBuaSB3b3Igcm9mblx0c2FsIHNlbW9jIHdvciB0c3JpZiBlaHQgIyAgICAgICAgICAgXV0wW2FbICsgXToxW2EgPSBhblxuXF0pbShlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgPSBhblwpKV0yICsgbiAqIG06MlthdGFkICx0bmkocGFtKHRzaWwgPSBzbXVublwpXTFbYXRhZCh0bmkgLCldMFthdGFkKHRuaSA9IG4gLG1uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJzd29yIGZvIHRzaWwgZWh0IHR1QyI6InQie1s6InRzaWwiew=="},396:{x:"Move all columns one step left with wraparound.",in:"One integer matrix A.",out:"Print the resulting matrix.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,t:[["A single cell belongs to one row and one column",`1 1
1`,"1"],["Only one row, with no cells above or below",`1 3
1 2 3`,"2 3 1"],["The row and column counts differ",`3 2
1 2
3 4
5 6`,`2 1
4 3
6 5`],["One negative entry",`1 1
-1`,"-1"],["All cells are zero",`2 2
0 0
0 0`,`0 0
0 0`],["Only one column, with no horizontal neighbors",`3 1
1
2
3`,`1
2
3`],["One descending row",`1 4
4 3 2 1`,"3 2 1 4"],["Symmetric mixed signs",`2 2
1 -2
-2 1`,`-2 1
1 -2`],["Several perfect numbers",`2 2
6 28
496 0`,`28 6
0 496`],["Two rows of primes",`2 3
2 3 5
7 11 13`,`3 5 2
11 13 7`],["All row, column and main diagonal sums match",`3 3
8 1 6
3 5 7
4 9 2`,`1 6 8
5 7 3
9 2 4`],["Both value limits occur in the matrix",`2 2
-10000 10000
10000 -10000`,`10000 -10000
-10000 10000`],["Every value is negative",`2 3
-4 -9 -2
-7 -1 -8`,`-9 -2 -4
-1 -8 -7`,"neg"],["Every value is the largest allowed",`2 3
10000 10000 10000
10000 10000 10000`,`10000 10000 10000
10000 10000 10000`,"max"],["Every value is the smallest allowed",`3 2
-10000 -10000
-10000 -10000
-10000 -10000`,`-10000 -10000
-10000 -10000
-10000 -10000`,"min"],["Largest and smallest values mixed",`2 3
10000 -10000 10000
-10000 10000 -10000`,`-10000 10000 10000
10000 -10000 -10000`,"max"],["A single cell",`1 1
-10000`,"-10000","one"],["A single row",`1 5
3 -1 4 -1 5`,"-1 4 -1 5 3","one"],["A single column",`4 1
2
-7
1
-8`,`2
-7
1
-8`,"one"],["Everything on one line","3 2 1 2 3 4 5 6",`2 1
4 3
6 5`,"layout"],["One value on each line",`3
2
1
2
3
4
5
6`,`2 1
4 3
6 5`,"layout"],["Text where a number should be",`3 2
1 2
3 4
5 five`,0,"bad"],["Almost a number",`3 2
1 2
2.0 4
5 6`,0,"bad"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,389,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTk3LjEsNzkzLjAsMjAxLjBbOiJ5cCIsXTYwMzAxLDY1NjIsNjA3Wzoic3BldHMiLCIuZW1pdCBhIHRhIHdvciBlbm8gc2VpcG9jIHRJIC5oY2FlIHJvZiBzbm9pdGFyZXBvIGZvIHJlYm11biBkZXhpZiBhIGh0aXcgLGVjbm8gc2xsZWMgbiC3wiBtIGVodCBmbyBoY2FlIHN0aXNpdiB0SSI6InlodyIsIiluKE8iOiJlY2FwcyIsIiluILfCIG0oTyI6ImVtaXQiLCJuXCldMFt3b3IgLF06MVt3b3IqKHRuaXJwICAgIG5cOmEgbmkgd29yIHJvZm5cblxdKW0oZWduYXIgbmkgaSByb2YgXW4gKiApMSArIGkoOm4gKiBpW3NtdW5bID0gYW5cKSldMiArIG4gKiBtOjJbYXRhZCAsdG5pKHBhbSh0c2lsID0gc211bm5cKV0xW2F0YWQodG5pICwpXTBbYXRhZCh0bmkgPSBuICxtblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwid29yIGhjYWUgdHVDIjoidCJ7WzoidHNpbCJ7"},397:{x:"Move all columns one step right with wraparound.",in:"One integer matrix A.",out:"Print the resulting matrix.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,t:[["A single cell belongs to one row and one column",`1 1
1`,"1"],["Only one row, with no cells above or below",`1 3
1 2 3`,"3 1 2"],["The row and column counts differ",`3 2
1 2
3 4
5 6`,`2 1
4 3
6 5`],["One negative entry",`1 1
-1`,"-1"],["All cells are zero",`2 2
0 0
0 0`,`0 0
0 0`],["Only one column, with no horizontal neighbors",`3 1
1
2
3`,`1
2
3`],["One descending row",`1 4
4 3 2 1`,"1 4 3 2"],["Symmetric mixed signs",`2 2
1 -2
-2 1`,`-2 1
1 -2`],["Several perfect numbers",`2 2
6 28
496 0`,`28 6
0 496`],["Two rows of primes",`2 3
2 3 5
7 11 13`,`5 2 3
13 7 11`],["All row, column and main diagonal sums match",`3 3
8 1 6
3 5 7
4 9 2`,`6 8 1
7 3 5
2 4 9`],["Both value limits occur in the matrix",`2 2
-10000 10000
10000 -10000`,`10000 -10000
-10000 10000`],["Every value is negative",`2 3
-4 -9 -2
-7 -1 -8`,`-2 -4 -9
-8 -7 -1`,"neg"],["Every value is the largest allowed",`2 3
10000 10000 10000
10000 10000 10000`,`10000 10000 10000
10000 10000 10000`,"max"],["Every value is the smallest allowed",`3 2
-10000 -10000
-10000 -10000
-10000 -10000`,`-10000 -10000
-10000 -10000
-10000 -10000`,"min"],["Largest and smallest values mixed",`2 3
10000 -10000 10000
-10000 10000 -10000`,`10000 10000 -10000
-10000 -10000 10000`,"max"],["A single cell",`1 1
-10000`,"-10000","one"],["A single row",`1 5
3 -1 4 -1 5`,"5 3 -1 4 -1","one"],["A single column",`4 1
2
-7
1
-8`,`2
-7
1
-8`,"one"],["Everything on one line","3 2 1 2 3 4 5 6",`2 1
4 3
6 5`,"layout"],["One value on each line",`3
2
1
2
3
4
5
6`,`2 1
4 3
6 5`,"layout"],["Text where a number should be",`3 2
1 2
3 4
5 abc`,0,"bad"],["Almost a number",`3 2
1 2
12x 4
5 6`,0,"bad"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,390,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTY4LjEsOTgzLjAsMS4wWzoieXAiLF02MDMwMSw2NTYyLDYwN1s6InNwZXRzIiwiLmVtaXQgYSB0YSB3b3IgZW5vIHNlaXBvYyB0SSAuaGNhZSByb2Ygc25vaXRhcmVwbyBmbyByZWJtdW4gZGV4aWYgYSBodGl3ICxlY25vIHNsbGVjIG4gt8IgbSBlaHQgZm8gaGNhZSBzdGlzaXYgdEkiOiJ5aHciLCIpbihPIjoiZWNhcHMiLCIpbiC3wiBtKE8iOiJlbWl0IiwiblwpXTEtOlt3b3IqICxdMS1bd29yKHRuaXJwICAgIG5cOmEgbmkgd29yIHJvZm5cblxdKW0oZWduYXIgbmkgaSByb2YgXW4gKiApMSArIGkoOm4gKiBpW3NtdW5bID0gYW5cKSldMiArIG4gKiBtOjJbYXRhZCAsdG5pKHBhbSh0c2lsID0gc211bm5cKV0xW2F0YWQodG5pICwpXTBbYXRhZCh0bmkgPSBuICxtblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwid29yIGhjYWUgdHVDIjoidCJ7WzoidHNpbCJ7"},398:{x:"Shift the border one place clockwise. Leave interior cells fixed.",in:"One integer matrix A.",out:"Print the resulting matrix.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,t:[["A single cell belongs to one row and one column",`1 1
0`,"0"],["Only one row, with no cells above or below",`1 3
1 2 3`,"3 1 2"],["Interior excluded",`3 3
1 2 3
4 5 6
7 8 9`,`4 1 2
7 5 3
8 9 6`],["One positive entry",`1 1
1`,"1"],["One negative entry",`1 1
-1`,"-1"],["All cells are zero",`2 2
0 0
0 0`,`0 0
0 0`],["Only one column, with no horizontal neighbors",`3 1
1
2
3`,`3
1
2`],["One descending row",`1 4
4 3 2 1`,"1 4 3 2"],["Symmetric mixed signs",`2 2
1 -2
-2 1`,`-2 1
1 -2`],["Several perfect numbers",`2 2
6 28
496 0`,`496 6
0 28`],["Two rows of primes",`2 3
2 3 5
7 11 13`,`7 2 3
11 13 5`],["All row, column and main diagonal sums match",`3 3
8 1 6
3 5 7
4 9 2`,`3 8 1
4 5 6
9 2 7`],["Both value limits occur in the matrix",`2 2
-10000 10000
10000 -10000`,`10000 -10000
-10000 10000`],["Tied interior maxima and equal corners",`3 4
9 -2 9 0
-1 10 10 -1
9 1 0 9`,`-1 9 -2 9
9 10 10 0
1 0 9 -1`],["Every value is negative",`2 3
-4 -9 -2
-7 -1 -8`,`-7 -4 -9
-1 -8 -2`,"neg"],["Every value is the largest allowed",`2 3
10000 10000 10000
10000 10000 10000`,`10000 10000 10000
10000 10000 10000`,"max"],["Every value is the smallest allowed",`3 2
-10000 -10000
-10000 -10000
-10000 -10000`,`-10000 -10000
-10000 -10000
-10000 -10000`,"min"],["Largest and smallest values mixed",`2 3
10000 -10000 10000
-10000 10000 -10000`,`-10000 10000 -10000
10000 -10000 10000`,"max"],["A single cell",`1 1
-10000`,"-10000","one"],["A single row",`1 5
3 -1 4 -1 5`,"5 3 -1 4 -1","one"],["A single column",`4 1
2
-7
1
-8`,`-8
2
-7
1`,"one"],["Everything on one line","3 3 1 2 3 4 5 6 7 8 9",`4 1 2
7 5 3
8 9 6`,"layout"],["One value on each line",`3
3
1
2
3
4
5
6
7
8
9`,`4 1 2
7 5 3
8 9 6`,"layout"],["Text where a number should be",`3 3
1 2 3
4 5 6
7 8 x`,0,"bad"],["Almost a number",`3 3
1 2 3
3.5 5 6
7 8 9`,0,"bad"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,391,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTc4LjEsMjA0LjAsMTEuMFs6InlwIixdODk4MTEsODQ0Myw4OTAxWzoic3BldHMiLCIucmVkcm9iIGVodCBkbG9oIHN0c2lsIG93dCBlaFQgLnNwZXRzIG4gt8IgbSBla2F0IHhpcnRhbSBlaHQgZ25pdG5pcnAgZG5hIGduaWRhZVIgLmVjbm8gc2V2b20gaGNhZSBkbmEgLHNsbGVjIDQgkojiICluICsgbSgyIHNhaCByZWRyb2IgZWhUIjoieWh3IiwiKW4gKyBtKE8iOiJlY2FwcyIsIiluILfCIG0oTyI6ImVtaXQiLCJuXCl3b3IqKHRuaXJwICAgIG5cOmEgbmkgd29yIHJvZm5cdiA9IF1qW11pW2EgICAgblw6KXNldWxhdiAscmVkcm9iKHBpeiBuaSB2ICwpaiAsaSggcm9mblxyZWh0cnVmIGVjYWxwIGVubyBzZW9nIGV1bGF2IGhjYWUgIyAgICBdMS06W3NldWxhdiArIF1dMS1bc2V1bGF2WyA9IHNldWxhdm5cXXJlZHJvYiBuaSBqICxpIHJvZiBdaltdaVthWyA9IHNldWxhdm5cblxdKTEtICwwICwyIC0gbShlZ25hciBuaSBpIHJvZiApMCAsaShbID0rIHJlZHJvYiAgICBuXDoxID4gbiBmaW5cXSkxLSAsMS0gLDIgLSBuKGVnbmFyIG5pIGogcm9mIClqICwxIC0gbShbID0rIHJlZHJvYiAgICBuXDoxID4gbSBmaW5cXSltICwxKGVnbmFyIG5pIGkgcm9mICkxIC0gbiAsaShbICsgXSluKGVnbmFyIG5pIGogcm9mIClqICwwKFsgPSByZWRyb2JuXC5yZW5yb2MgdGZlbCBwb3QgZWh0IG1vcmYgLHJlZHJvIGVzaXdrY29sYyBuaSBzbGxlYyByZWRyb2IgZWhUICNuXG5cXSltKGVnbmFyIG5pIGkgcm9mIF1uICogKTEgKyBpKDpuICogaVtzbXVuWyA9IGFuXCkpXTIgKyBuICogbToyW2F0YWQgLHRuaShwYW0odHNpbCA9IHNtdW5uXCldMVthdGFkKHRuaSAsKV0wW2F0YWQodG5pID0gbiAsbW5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInJlZHJvIG5pIHNsbGVjIHJlZHJvYiBlaHQgdHNpTCI6InQie1s6InRzaWwiew=="},399:{x:"Shift the border one place counterclockwise. Leave interior cells fixed.",in:"One integer matrix A.",out:"Print the resulting matrix.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,t:[["A single cell belongs to one row and one column",`1 1
0`,"0"],["Only one row, with no cells above or below",`1 3
1 2 3`,"2 3 1"],["Interior excluded",`3 3
1 2 3
4 5 6
7 8 9`,`2 3 6
1 5 9
4 7 8`],["One positive entry",`1 1
1`,"1"],["One negative entry",`1 1
-1`,"-1"],["All cells are zero",`2 2
0 0
0 0`,`0 0
0 0`],["Only one column, with no horizontal neighbors",`3 1
1
2
3`,`2
3
1`],["One descending row",`1 4
4 3 2 1`,"3 2 1 4"],["Symmetric mixed signs",`2 2
1 -2
-2 1`,`-2 1
1 -2`],["Several perfect numbers",`2 2
6 28
496 0`,`28 0
6 496`],["Two rows of primes",`2 3
2 3 5
7 11 13`,`3 5 13
2 7 11`],["All row, column and main diagonal sums match",`3 3
8 1 6
3 5 7
4 9 2`,`1 6 7
8 5 2
3 4 9`],["Both value limits occur in the matrix",`2 2
-10000 10000
10000 -10000`,`10000 -10000
-10000 10000`],["Tied interior maxima and equal corners",`3 4
9 -2 9 0
-1 10 10 -1
9 1 0 9`,`-2 9 0 -1
9 10 10 9
-1 9 1 0`],["Every value is negative",`2 3
-4 -9 -2
-7 -1 -8`,`-9 -2 -8
-4 -7 -1`,"neg"],["Every value is the largest allowed",`2 3
10000 10000 10000
10000 10000 10000`,`10000 10000 10000
10000 10000 10000`,"max"],["Every value is the smallest allowed",`3 2
-10000 -10000
-10000 -10000
-10000 -10000`,`-10000 -10000
-10000 -10000
-10000 -10000`,"min"],["Largest and smallest values mixed",`2 3
10000 -10000 10000
-10000 10000 -10000`,`-10000 10000 -10000
10000 -10000 10000`,"max"],["A single cell",`1 1
-10000`,"-10000","one"],["A single row",`1 5
3 -1 4 -1 5`,"-1 4 -1 5 3","one"],["A single column",`4 1
2
-7
1
-8`,`-7
1
-8
2`,"one"],["Everything on one line","3 3 1 2 3 4 5 6 7 8 9",`2 3 6
1 5 9
4 7 8`,"layout"],["One value on each line",`3
3
1
2
3
4
5
6
7
8
9`,`2 3 6
1 5 9
4 7 8`,"layout"],["Text where a number should be",`3 3
1 2 3
4 5 6
7 8 two`,0,"bad"],["Almost a number",`3 3
1 2 3
1O 5 6
7 8 9`,0,"bad"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,392,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTU5LjEsNTA0LjAsMzExLjBbOiJ5cCIsXTg5ODExLDg0NDMsODkwMVs6InNwZXRzIiwiLnJlZHJvYiBlaHQgZGxvaCBzdHNpbCBvd3QgZWhUIC5zcGV0cyBuILfCIG0gZWthdCB4aXJ0YW0gZWh0IGduaXRuaXJwIGRuYSBnbmlkYWVSIC5lY25vIHNldm9tIGhjYWUgZG5hICxzbGxlYyA0IJKI4iApbiArIG0oMiBzYWggcmVkcm9iIGVoVCI6InlodyIsIiluICsgbShPIjoiZWNhcHMiLCIpbiC3wiBtKE8iOiJlbWl0Iiwiblwpd29yKih0bmlycCAgICBuXDphIG5pIHdvciByb2ZuXHYgPSBdaltdaVthICAgIG5cOilzZXVsYXYgLHJlZHJvYihwaXogbmkgdiAsKWogLGkoIHJvZm5ca2NhYiBlY2FscCBlbm8gc2VvZyBldWxhdiBoY2FlICMgICAgICBdXTBbc2V1bGF2WyArIF06MVtzZXVsYXYgPSBzZXVsYXZuXF1yZWRyb2IgbmkgaiAsaSByb2YgXWpbXWlbYVsgPSBzZXVsYXZuXG5cXSkxLSAsMCAsMiAtIG0oZWduYXIgbmkgaSByb2YgKTAgLGkoWyA9KyByZWRyb2IgICAgblw6MSA+IG4gZmluXF0pMS0gLDEtICwyIC0gbihlZ25hciBuaSBqIHJvZiApaiAsMSAtIG0oWyA9KyByZWRyb2IgICAgblw6MSA+IG0gZmluXF0pbSAsMShlZ25hciBuaSBpIHJvZiApMSAtIG4gLGkoWyArIF0pbihlZ25hciBuaSBqIHJvZiApaiAsMChbID0gcmVkcm9iblwucmVucm9jIHRmZWwgcG90IGVodCBtb3JmICxyZWRybyBlc2l3a2NvbGMgbmkgc2xsZWMgcmVkcm9iIGVoVCAjblxuXF0pbShlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgPSBhblwpKV0yICsgbiAqIG06MlthdGFkICx0bmkocGFtKHRzaWwgPSBzbXVublwpXTFbYXRhZCh0bmkgLCldMFthdGFkKHRuaSA9IG4gLG1uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJyZWRybyBuaSBzbGxlYyByZWRyb2IgZWh0IHRzaUwiOiJ0IntbOiJ0c2lsIns="},400:{x:"Delete row k.",in:"One integer matrix A. Next line gives row index k.",out:"Print the resulting matrix. Print `EMPTY` if no cells remain.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴. 1 ≤ k ≤ m.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
a = [nums[i * n:(i + 1) * n] for i in range(m)]
k = int(data[m * n + 2])
`,t:[["Only row",`1 1
1
1`,"EMPTY"],["First row",`3 1
1
2
3
1`,`2
3`],["Last row",`2 3
1 2 3
4 5 6
2`,"1 2 3"],["One negative entry",`1 1
-1
1`,"EMPTY"],["All cells are zero",`2 2
0 0
0 0
1`,"0 0"],["Only one column, with no horizontal neighbors",`3 1
1
2
3
3`,`1
2`],["One descending row",`1 4
4 3 2 1
1`,"EMPTY"],["Symmetric mixed signs",`2 2
1 -2
-2 1
2`,"1 -2"],["Several perfect numbers",`2 2
6 28
496 0
1`,"496 0"],["Two rows of primes",`2 3
2 3 5
7 11 13
2`,"2 3 5"],["All row, column and main diagonal sums match",`3 3
8 1 6
3 5 7
4 9 2
1`,`3 5 7
4 9 2`],["Both value limits occur in the matrix",`2 2
-10000 10000
10000 -10000
2`,"-10000 10000"],["Every value is negative",`2 3
-4 -9 -2
-7 -1 -8
1`,"-7 -1 -8","neg"],["Every value is the largest allowed",`2 3
10000 10000 10000
10000 10000 10000
2`,"10000 10000 10000","max"],["Every value is the smallest allowed",`3 2
-10000 -10000
-10000 -10000
-10000 -10000
1`,`-10000 -10000
-10000 -10000`,"min"],["Largest and smallest values mixed",`2 3
10000 -10000 10000
-10000 10000 -10000
2`,"10000 -10000 10000","max"],["A single cell",`1 1
-10000
1`,"EMPTY","one"],["A single row",`1 5
3 -1 4 -1 5
1`,"EMPTY","one"],["A single column",`4 1
2
-7
1
-8
4`,`2
-7
1`,"one"],["Everything on one line","2 3 1 2 3 4 5 6 2","1 2 3","layout"],["One value on each line",`2
3
1
2
3
4
5
6
2`,"1 2 3","layout"],["Text where a number should be",`2 3
1 2 3
4 5 6
hello`,0,"bad"],["Almost a number",`2 3
1 2 --4
4 5 6
2`,0,"bad"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,393,{n}⟧
{h}`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTc3LjEsMTYzLjAsMTE5MC4wWzoieXAiLF03MDMwMSw3NTYyLDcwN1s6InNwZXRzIiwiLnNwZXRzIG4gt8IgbSB0c29tIHRhIHNla2F0IHRzZXIgZWh0IGduaXRuaXJQIC5zd29yIG90IHNlY25lcmVmZXIgMSCSiOIgbSB0c29tIHRhIHNldm9tIGduaXRlbGVEIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKW4gt8IgbShPIjoiZW1pdCIsIm5cKXdvcioodG5pcnAgICAgblw6YSBuaSB3b3Igcm9mblwpIlxZVFBNRSJcKHRuaXJwICAgIG5cOmEgdG9uIGZpblwxIC0gayB4ZWRuaSBzaSBrIHdvciAjICAgICAgICAgICAgICAgICBdMSAtIGtbYSBsZWRuXG5cKV0yICsgbiAqIG1bYXRhZCh0bmkgPSBrblxdKW0oZWduYXIgbmkgaSByb2YgXW4gKiApMSArIGkoOm4gKiBpW3NtdW5bID0gYW5cKSldMiArIG4gKiBtOjJbYXRhZCAsdG5pKHBhbSh0c2lsID0gc211bm5cKV0xW2F0YWQodG5pICwpXTBbYXRhZCh0bmkgPSBuICxtblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwidHNpbCBlaHQgZm8gd29yIGVubyBldGVsZUQiOiJ0IntbOiJ0c2lsIns="},401:{x:"Delete column k.",in:"One integer matrix A. Next line gives column index k.",out:"Print the resulting matrix. Print `EMPTY` if no cells remain.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴. 1 ≤ k ≤ n.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
a = [nums[i * n:(i + 1) * n] for i in range(m)]
k = int(data[m * n + 2])
`,t:[["Only column",`1 1
1
1`,"EMPTY"],["First column",`1 3
1 2 3
1`,"2 3"],["Middle column",`2 3
1 2 3
4 5 6
2`,`1 3
4 6`],["One negative entry",`1 1
-1
1`,"EMPTY"],["All cells are zero",`2 2
0 0
0 0
1`,`0
0`],["Only one column, with no horizontal neighbors",`3 1
1
2
3
1`,"EMPTY"],["One descending row",`1 4
4 3 2 1
1`,"3 2 1"],["Symmetric mixed signs",`2 2
1 -2
-2 1
2`,`1
-2`],["Several perfect numbers",`2 2
6 28
496 0
1`,`28
0`],["Two rows of primes",`2 3
2 3 5
7 11 13
3`,`2 3
7 11`],["All row, column and main diagonal sums match",`3 3
8 1 6
3 5 7
4 9 2
1`,`1 6
5 7
9 2`],["Both value limits occur in the matrix",`2 2
-10000 10000
10000 -10000
2`,`-10000
10000`],["Every value is negative",`2 3
-4 -9 -2
-7 -1 -8
1`,`-9 -2
-1 -8`,"neg"],["Every value is the largest allowed",`2 3
10000 10000 10000
10000 10000 10000
3`,`10000 10000
10000 10000`,"max"],["Every value is the smallest allowed",`3 2
-10000 -10000
-10000 -10000
-10000 -10000
1`,`-10000
-10000
-10000`,"min"],["Largest and smallest values mixed",`2 3
10000 -10000 10000
-10000 10000 -10000
3`,`10000 -10000
-10000 10000`,"max"],["A single cell",`1 1
-10000
1`,"EMPTY","one"],["A single row",`1 5
3 -1 4 -1 5
5`,"3 -1 4 -1","one"],["A single column",`4 1
2
-7
1
-8
1`,"EMPTY","one"],["Everything on one line","2 3 1 2 3 4 5 6 2",`1 3
4 6`,"layout"],["One value on each line",`2
3
1
2
3
4
5
6
2`,`1 3
4 6`,"layout"],["Text where a number should be",`2 3
1 2 3
4 5 6
?`,0,"bad"],["Almost a number",`2 3
1 2 5a
4 5 6
2`,0,"bad"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,394,{n}⟧
{h}`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTU1LjEsNDczLjAsNzI5MC4wWzoieXAiLF04MDQwMSw4MDcyLDMzN1s6InNwZXRzIiwiLmxsYSBuaSBuILfCIG0gdHNvbSB0YSBvcyAsc2VpcnRuZSAxIJKI4iBuIHRzb20gdGEgc2V2b20gd29yIGEgbW9yZiBnbml0ZWxlRCI6InlodyIsIikxKE8iOiJlY2FwcyIsIiluILfCIG0oTyI6ImVtaXQiLCJuXCl3b3IqKHRuaXJwICAgICAgICBuXDEgLSBrIHhlZG5pIHNpIGsgbm11bG9jICMgICAgICAgXTEgLSBrW3dvciBsZWQgICAgICAgIG5cOmEgbmkgd29yIHJvZiAgICBuXDplc2xlblwpIlxZVFBNRSJcKHRuaXJwICAgIG5cOjEgPT0gbiBmaW5cblwpXTIgKyBuICogbVthdGFkKHRuaSA9IGtuXF0pbShlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgPSBhblwpKV0yICsgbiAqIG06MlthdGFkICx0bmkocGFtKHRzaWwgPSBzbXVublwpXTFbYXRhZCh0bmkgLCldMFthdGFkKHRuaSA9IG4gLG1uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJ3b3IgaGNhZSBmbyB5cnRuZSBlbm8gZXRlbGVEIjoidCJ7WzoidHNpbCJ7"},402:{x:"Rotate 90 degrees clockwise about the matrix center.",in:"One integer matrix A.",out:"Print the resulting matrix.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,t:[["A single cell belongs to one row and one column",`1 1
1`,"1"],["Only one row, with no cells above or below",`1 3
1 2 3`,`1
2
3`],["The row and column counts differ",`2 3
1 2 3
4 5 6`,`4 1
5 2
6 3`],["One negative entry",`1 1
-1`,"-1"],["All cells are zero",`2 2
0 0
0 0`,`0 0
0 0`],["Only one column, with no horizontal neighbors",`3 1
1
2
3`,"3 2 1"],["One descending row",`1 4
4 3 2 1`,`4
3
2
1`],["Symmetric mixed signs",`2 2
1 -2
-2 1`,`-2 1
1 -2`],["Several perfect numbers",`2 2
6 28
496 0`,`496 6
0 28`],["Two rows of primes",`2 3
2 3 5
7 11 13`,`7 2
11 3
13 5`],["All row, column and main diagonal sums match",`3 3
8 1 6
3 5 7
4 9 2`,`4 3 8
9 5 1
2 7 6`],["Both value limits occur in the matrix",`2 2
-10000 10000
10000 -10000`,`10000 -10000
-10000 10000`],["Every value is negative",`2 3
-4 -9 -2
-7 -1 -8`,`-7 -4
-1 -9
-8 -2`,"neg"],["Every value is the largest allowed",`2 3
10000 10000 10000
10000 10000 10000`,`10000 10000
10000 10000
10000 10000`,"max"],["Every value is the smallest allowed",`3 2
-10000 -10000
-10000 -10000
-10000 -10000`,`-10000 -10000 -10000
-10000 -10000 -10000`,"min"],["Largest and smallest values mixed",`2 3
10000 -10000 10000
-10000 10000 -10000`,`-10000 10000
10000 -10000
-10000 10000`,"max"],["A single cell",`1 1
-10000`,"-10000","one"],["A single row",`1 5
3 -1 4 -1 5`,`3
-1
4
-1
5`,"one"],["A single column",`4 1
2
-7
1
-8`,"-8 1 -7 2","one"],["Everything on one line","2 3 1 2 3 4 5 6",`4 1
5 2
6 3`,"layout"],["One value on each line",`2
3
1
2
3
4
5
6`,`4 1
5 2
6 3`,"layout"],["Text where a number should be",`2 3
1 2 3
4 5 five`,0,"bad"],["Almost a number",`2 3
1 2 2.0
4 5 6`,0,"bad"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,395,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTkuMSwxMTcuMCwxODkwLjBbOiJ5cCIsXTYwMzAxLDY1NjIsNjA3Wzoic3BldHMiLCIuc3JlYm11biBuILfCIG0gc2Rsb2ggeGlydGFtIHdlbiBlaFQgLmVjYWxwIHdlbiBzdGkgb3QgZWNubyBkZWlwb2Mgc2kgc2xsZWMgbiC3wiBtIGVodCBmbyBoY2FFIjoieWh3IiwiKW4gt8IgbShPIjoiZWNhcHMiLCIpbiC3wiBtKE8iOiJlbWl0Iiwiblwpbm11bG9jKih0bmlycCAgICBuXDopXTEtOjpbYSoocGl6IG5pIG5tdWxvYyByb2ZuXC5wdSBtb3R0b2IgZWh0IG1vcmYgZGFlciAsQSBmbyBpIG5tdWxvYyBzaSB0bHVzZXIgZWh0IGZvIGkgd29SICNuXG5cXSltKGVnbmFyIG5pIGkgcm9mIF1uICogKTEgKyBpKDpuICogaVtzbXVuWyA9IGFuXCkpXTIgKyBuICogbToyW2F0YWQgLHRuaShwYW0odHNpbCA9IHNtdW5uXCldMVthdGFkKHRuaSAsKV0wW2F0YWQodG5pID0gbiAsbW5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInN3b3IgZW1vY2ViIHNubXVsb0MiOiJ0IntbOiJ0c2lsIns="},403:{x:"Rotate 180 degrees about the matrix center.",in:"One integer matrix A.",out:"Print the resulting matrix.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,t:[["A single cell belongs to one row and one column",`1 1
1`,"1"],["Only one row, with no cells above or below",`1 3
1 2 3`,"3 2 1"],["The row and column counts differ",`2 3
1 2 3
4 5 6`,`6 5 4
3 2 1`],["One negative entry",`1 1
-1`,"-1"],["All cells are zero",`2 2
0 0
0 0`,`0 0
0 0`],["Only one column, with no horizontal neighbors",`3 1
1
2
3`,`3
2
1`],["One descending row",`1 4
4 3 2 1`,"1 2 3 4"],["Symmetric mixed signs",`2 2
1 -2
-2 1`,`1 -2
-2 1`],["Several perfect numbers",`2 2
6 28
496 0`,`0 496
28 6`],["Two rows of primes",`2 3
2 3 5
7 11 13`,`13 11 7
5 3 2`],["All row, column and main diagonal sums match",`3 3
8 1 6
3 5 7
4 9 2`,`2 9 4
7 5 3
6 1 8`],["Both value limits occur in the matrix",`2 2
-10000 10000
10000 -10000`,`-10000 10000
10000 -10000`],["Every value is negative",`2 3
-4 -9 -2
-7 -1 -8`,`-8 -1 -7
-2 -9 -4`,"neg"],["Every value is the largest allowed",`2 3
10000 10000 10000
10000 10000 10000`,`10000 10000 10000
10000 10000 10000`,"max"],["Every value is the smallest allowed",`3 2
-10000 -10000
-10000 -10000
-10000 -10000`,`-10000 -10000
-10000 -10000
-10000 -10000`,"min"],["Largest and smallest values mixed",`2 3
10000 -10000 10000
-10000 10000 -10000`,`-10000 10000 -10000
10000 -10000 10000`,"max"],["A single cell",`1 1
-10000`,"-10000","one"],["A single row",`1 5
3 -1 4 -1 5`,"5 -1 4 -1 3","one"],["A single column",`4 1
2
-7
1
-8`,`-8
1
-7
2`,"one"],["Everything on one line","2 3 1 2 3 4 5 6",`6 5 4
3 2 1`,"layout"],["One value on each line",`2
3
1
2
3
4
5
6`,`6 5 4
3 2 1`,"layout"],["Text where a number should be",`2 3
1 2 3
4 5 abc`,0,"bad"],["Almost a number",`2 3
1 2 12x
4 5 6`,0,"bad"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,396,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTM5LjEsNTI0LjAsMjAxLjBbOiJ5cCIsXTYwMzAxLDY1NjIsNjA3Wzoic3BldHMiLCIuZW1pdCBhIHRhIHdvciBlbm8gZG5hIHN3b3IgZm8gdHNpbCBlaHQgc2VpcG9jIHRJIC5oY2FlIHJvZiBzbm9pdGFyZXBvIGZvIHJlYm11biBkZXhpZiBhIGh0aXcgLGVjbm8gc2xsZWMgbiC3wiBtIGVodCBmbyBoY2FlIHN0aXNpdiB0SSI6InlodyIsIiluICsgbShPIjoiZWNhcHMiLCIpbiC3wiBtKE8iOiJlbWl0IiwiblwpXTEtOjpbd29yKih0bmlycCAgICBuXDpdMS06OlthIG5pIHdvciByb2ZuXG5cXSltKGVnbmFyIG5pIGkgcm9mIF1uICogKTEgKyBpKDpuICogaVtzbXVuWyA9IGFuXCkpXTIgKyBuICogbToyW2F0YWQgLHRuaShwYW0odHNpbCA9IHNtdW5uXCldMVthdGFkKHRuaSAsKV0wW2F0YWQodG5pID0gbiAsbW5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsImRudW9yYSBzcmVkcm8gaHRvYiBucnVUIjoidCJ7WzoidHNpbCJ7"},404:{x:"Rotate 270 degrees clockwise about the matrix center.",in:"One integer matrix A.",out:"Print the resulting matrix.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,t:[["A single cell belongs to one row and one column",`1 1
1`,"1"],["Only one row, with no cells above or below",`1 3
1 2 3`,`3
2
1`],["The row and column counts differ",`2 3
1 2 3
4 5 6`,`3 6
2 5
1 4`],["One negative entry",`1 1
-1`,"-1"],["All cells are zero",`2 2
0 0
0 0`,`0 0
0 0`],["Only one column, with no horizontal neighbors",`3 1
1
2
3`,"1 2 3"],["One descending row",`1 4
4 3 2 1`,`1
2
3
4`],["Symmetric mixed signs",`2 2
1 -2
-2 1`,`-2 1
1 -2`],["Several perfect numbers",`2 2
6 28
496 0`,`28 0
6 496`],["Two rows of primes",`2 3
2 3 5
7 11 13`,`5 13
3 11
2 7`],["All row, column and main diagonal sums match",`3 3
8 1 6
3 5 7
4 9 2`,`6 7 2
1 5 9
8 3 4`],["Both value limits occur in the matrix",`2 2
-10000 10000
10000 -10000`,`10000 -10000
-10000 10000`],["Every value is negative",`2 3
-4 -9 -2
-7 -1 -8`,`-2 -8
-9 -1
-4 -7`,"neg"],["Every value is the largest allowed",`2 3
10000 10000 10000
10000 10000 10000`,`10000 10000
10000 10000
10000 10000`,"max"],["Every value is the smallest allowed",`3 2
-10000 -10000
-10000 -10000
-10000 -10000`,`-10000 -10000 -10000
-10000 -10000 -10000`,"min"],["Largest and smallest values mixed",`2 3
10000 -10000 10000
-10000 10000 -10000`,`10000 -10000
-10000 10000
10000 -10000`,"max"],["A single cell",`1 1
-10000`,"-10000","one"],["A single row",`1 5
3 -1 4 -1 5`,`5
-1
4
-1
3`,"one"],["A single column",`4 1
2
-7
1
-8`,"2 -7 1 -8","one"],["Everything on one line","2 3 1 2 3 4 5 6",`3 6
2 5
1 4`,"layout"],["One value on each line",`2
3
1
2
3
4
5
6`,`3 6
2 5
1 4`,"layout"],["Text where a number should be",`2 3
1 2 3
4 5 x`,0,"bad"],["Almost a number",`2 3
1 2 3.5
4 5 6`,0,"bad"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,397,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTY2LjEsMTQuMCwxLjBbOiJ5cCIsXTYwNDAxLDYwNzIsMTM3Wzoic3BldHMiLCIuc3JlYm11biBuILfCIG0gc2Rsb2ggeGlydGFtIHdlbiBlaFQgLmVjYWxwIHdlbiBzdGkgb3QgZWNubyBkZWlwb2Mgc2kgc2xsZWMgbiC3wiBtIGVodCBmbyBoY2FFIjoieWh3IiwiKW4gt8IgbShPIjoiZWNhcHMiLCIpbiC3wiBtKE8iOiJlbWl0Iiwiblwpbm11bG9jKih0bmlycCAgICBuXDpdMS06OlspKWEqKHBpeih0c2lsIG5pIG5tdWxvYyByb2ZuXC53b3IgdHNyaWYgZWh0IHNlbW9jZWIgQSBmbyBubXVsb2MgdHNhbCBlaFQgI25cblxdKW0oZWduYXIgbmkgaSByb2YgXW4gKiApMSArIGkoOm4gKiBpW3NtdW5bID0gYW5cKSldMiArIG4gKiBtOjJbYXRhZCAsdG5pKHBhbSh0c2lsID0gc211bm5cKV0xW2F0YWQodG5pICwpXTBbYXRhZCh0bmkgPSBuICxtblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwic3dvciBlbW9jZWIgc25tdWxvQyI6InQie1s6InRzaWwiew=="},405:{x:"Reflect across the vertical axis through the center.",in:"One integer matrix A.",out:"Print the resulting matrix.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,t:[["A single cell belongs to one row and one column",`1 1
1`,"1"],["Only one row, with no cells above or below",`1 3
1 2 3`,"3 2 1"],["The row and column counts differ",`2 3
1 2 3
4 5 6`,`3 2 1
6 5 4`],["One negative entry",`1 1
-1`,"-1"],["All cells are zero",`2 2
0 0
0 0`,`0 0
0 0`],["Only one column, with no horizontal neighbors",`3 1
1
2
3`,`1
2
3`],["One descending row",`1 4
4 3 2 1`,"1 2 3 4"],["Symmetric mixed signs",`2 2
1 -2
-2 1`,`-2 1
1 -2`],["Several perfect numbers",`2 2
6 28
496 0`,`28 6
0 496`],["Two rows of primes",`2 3
2 3 5
7 11 13`,`5 3 2
13 11 7`],["All row, column and main diagonal sums match",`3 3
8 1 6
3 5 7
4 9 2`,`6 1 8
7 5 3
2 9 4`],["Both value limits occur in the matrix",`2 2
-10000 10000
10000 -10000`,`10000 -10000
-10000 10000`],["Every value is negative",`2 3
-4 -9 -2
-7 -1 -8`,`-2 -9 -4
-8 -1 -7`,"neg"],["Every value is the largest allowed",`2 3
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
3 -1 4 -1 5`,"5 -1 4 -1 3","one"],["A single column",`4 1
2
-7
1
-8`,`2
-7
1
-8`,"one"],["Everything on one line","2 3 1 2 3 4 5 6",`3 2 1
6 5 4`,"layout"],["One value on each line",`2
3
1
2
3
4
5
6`,`3 2 1
6 5 4`,"layout"],["Text where a number should be",`2 3
1 2 3
4 5 two`,0,"bad"],["Almost a number",`2 3
1 2 1O
4 5 6`,0,"bad"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,398,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTY2LjEsOTMuMCwzNzkwLjBbOiJ5cCIsXTYwMzAxLDY1NjIsNjA3Wzoic3BldHMiLCIuZW1pdCBhIHRhIHdvciBlbm8gc2VpcG9jIHRJIC5oY2FlIHJvZiBzbm9pdGFyZXBvIGZvIHJlYm11biBkZXhpZiBhIGh0aXcgLGVjbm8gc2xsZWMgbiC3wiBtIGVodCBmbyBoY2FlIHN0aXNpdiB0SSI6InlodyIsIiluKE8iOiJlY2FwcyIsIiluILfCIG0oTyI6ImVtaXQiLCJuXCldMS06Olt3b3IqKHRuaXJwICAgIG5cOmEgbmkgd29yIHJvZm5cblxdKW0oZWduYXIgbmkgaSByb2YgXW4gKiApMSArIGkoOm4gKiBpW3NtdW5bID0gYW5cKSldMiArIG4gKiBtOjJbYXRhZCAsdG5pKHBhbSh0c2lsID0gc211bm5cKV0xW2F0YWQodG5pICwpXTBbYXRhZCh0bmkgPSBuICxtblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwiZG51b3JhIHdvciBoY2FlIG5ydVQiOiJ0IntbOiJ0c2lsIns="},406:{x:"Reflect across the horizontal axis through the center.",in:"One integer matrix A.",out:"Print the resulting matrix.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,t:[["A single cell belongs to one row and one column",`1 1
1`,"1"],["Only one row, with no cells above or below",`1 3
1 2 3`,"1 2 3"],["The row and column counts differ",`2 3
1 2 3
4 5 6`,`4 5 6
1 2 3`],["One negative entry",`1 1
-1`,"-1"],["All cells are zero",`2 2
0 0
0 0`,`0 0
0 0`],["Only one column, with no horizontal neighbors",`3 1
1
2
3`,`3
2
1`],["One descending row",`1 4
4 3 2 1`,"4 3 2 1"],["Symmetric mixed signs",`2 2
1 -2
-2 1`,`-2 1
1 -2`],["Several perfect numbers",`2 2
6 28
496 0`,`496 0
6 28`],["Two rows of primes",`2 3
2 3 5
7 11 13`,`7 11 13
2 3 5`],["All row, column and main diagonal sums match",`3 3
8 1 6
3 5 7
4 9 2`,`4 9 2
3 5 7
8 1 6`],["Both value limits occur in the matrix",`2 2
-10000 10000
10000 -10000`,`10000 -10000
-10000 10000`],["Every value is negative",`2 3
-4 -9 -2
-7 -1 -8`,`-7 -1 -8
-4 -9 -2`,"neg"],["Every value is the largest allowed",`2 3
10000 10000 10000
10000 10000 10000`,`10000 10000 10000
10000 10000 10000`,"max"],["Every value is the smallest allowed",`3 2
-10000 -10000
-10000 -10000
-10000 -10000`,`-10000 -10000
-10000 -10000
-10000 -10000`,"min"],["Largest and smallest values mixed",`2 3
10000 -10000 10000
-10000 10000 -10000`,`-10000 10000 -10000
10000 -10000 10000`,"max"],["A single cell",`1 1
-10000`,"-10000","one"],["A single row",`1 5
3 -1 4 -1 5`,"3 -1 4 -1 5","one"],["A single column",`4 1
2
-7
1
-8`,`-8
1
-7
2`,"one"],["Everything on one line","2 3 1 2 3 4 5 6",`4 5 6
1 2 3`,"layout"],["One value on each line",`2
3
1
2
3
4
5
6`,`4 5 6
1 2 3`,"layout"],["Text where a number should be",`2 3
1 2 3
4 5 hello`,0,"bad"],["Almost a number",`2 3
1 2 --4
4 5 6`,0,"bad"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,399,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTU3LjEsNjgzLjAsMTQ5MC4wWzoieXAiLF02MDMwMSw2NTYyLDYwN1s6InNwZXRzIiwiLnNwZXRzIG4gt8IgbSBzZWthdCB4aXJ0YW0gZWh0IGduaXRuaXJQIC5tZWh0IGZvIG0gLGV2b20gc3dvciBlaHQgb3Qgc2VjbmVyZWZlciB5bG5PIjoieWh3IiwiKW0oTyI6ImVjYXBzIiwiKW4gt8IgbShPIjoiZW1pdCIsIm5cKXdvcioodG5pcnAgICAgblw6XTEtOjpbYSBuaSB3b3Igcm9mblxuXF0pbShlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgPSBhblwpKV0yICsgbiAqIG06MlthdGFkICx0bmkocGFtKHRzaWwgPSBzbXVublwpXTFbYXRhZCh0bmkgLCldMFthdGFkKHRuaSA9IG4gLG1uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJkbnVvcmEgc3dvciBmbyB0c2lsIGVodCBucnVUIjoidCJ7WzoidHNpbCJ7"},407:{x:"Sort only row k in ascending order.",in:"One integer matrix A. Next line gives row index k.",out:"Print the resulting matrix.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴. 1 ≤ k ≤ m.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
a = [nums[i * n:(i + 1) * n] for i in range(m)]
k = int(data[m * n + 2])
`,t:[["A single cell belongs to one row and one column",`1 1
0
1`,"0"],["Equal entries occupy different positions",`1 3
3 1 3
1`,"1 3 3"],["Middle row",`3 3
9 4 1
5 3 8
2 7 6
2`,`9 4 1
3 5 8
2 7 6`],["One positive entry",`1 1
1
1`,"1"],["One negative entry",`1 1
-1
1`,"-1"],["All cells are zero",`2 2
0 0
0 0
1`,`0 0
0 0`],["Only one column, with no horizontal neighbors",`3 1
1
2
3
3`,`1
2
3`],["One descending row",`1 4
4 3 2 1
1`,"1 2 3 4"],["Symmetric mixed signs",`2 2
1 -2
-2 1
2`,`1 -2
-2 1`],["Several perfect numbers",`2 2
6 28
496 0
1`,`6 28
496 0`],["Two rows of primes",`2 3
2 3 5
7 11 13
2`,`2 3 5
7 11 13`],["All row, column and main diagonal sums match",`3 3
8 1 6
3 5 7
4 9 2
1`,`1 6 8
3 5 7
4 9 2`],["Both value limits occur in the matrix",`2 2
-10000 10000
10000 -10000
2`,`-10000 10000
-10000 10000`],["Every value is negative",`2 3
-4 -9 -2
-7 -1 -8
1`,`-9 -4 -2
-7 -1 -8`,"neg"],["Every value is the largest allowed",`2 3
10000 10000 10000
10000 10000 10000
2`,`10000 10000 10000
10000 10000 10000`,"max"],["Every value is the smallest allowed",`3 2
-10000 -10000
-10000 -10000
-10000 -10000
1`,`-10000 -10000
-10000 -10000
-10000 -10000`,"min"],["Largest and smallest values mixed",`2 3
10000 -10000 10000
-10000 10000 -10000
2`,`10000 -10000 10000
-10000 -10000 10000`,"max"],["A single cell",`1 1
-10000
1`,"-10000","one"],["A single row",`1 5
3 -1 4 -1 5
1`,"-1 -1 3 4 5","one"],["A single column",`4 1
2
-7
1
-8
4`,`2
-7
1
-8`,"one"],["Everything on one line","3 3 9 4 1 5 3 8 2 7 6 2",`9 4 1
3 5 8
2 7 6`,"layout"],["One value on each line",`3
3
9
4
1
5
3
8
2
7
6
2`,`9 4 1
3 5 8
2 7 6`,"layout"],["Text where a number should be",`3 3
9 4 1
5 3 8
2 7 6
?`,0,"bad"],["Almost a number",`3 3
9 4 1
5 5a 8
2 7 6
2`,0,"bad"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,400,{n}⟧
{h}`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTQ1LjEsMjgzLjAsMTQ5MC4wWzoieXAiLF04MDMwMSw4NTYyLDgwN1s6InNwZXRzIiwiLnNlY2FscCBhcnR4ZSAyL24gZXN1IHlhbSB0cm9zIHMnbm9odHlQIC5zcGV0cyBuILfCIG0gc2VrYXQgeGlydGFtIGVodCBnbml0bmlycCA7c25vc2lyYXBtb2MgbiCCguJnb2wgbiB0dW9iYSBzZWthdCBrIHdvciBnbml0cm9TIjoieWh3IiwiKW4oTyI6ImVjYXBzIiwiKW4gt8IgbSArIG4gZ29sIG4oTyI6ImVtaXQiLCJuXCl3b3IqKHRuaXJwICAgIG5cOmEgbmkgd29yIHJvZm5cKSh0cm9zLl0xIC0ga1thblxuXCldMiArIG4gKiBtW2F0YWQodG5pID0ga25cXSltKGVnbmFyIG5pIGkgcm9mIF1uICogKTEgKyBpKDpuICogaVtzbXVuWyA9IGFuXCkpXTIgKyBuICogbToyW2F0YWQgLHRuaShwYW0odHNpbCA9IHNtdW5uXCldMVthdGFkKHRuaSAsKV0wW2F0YWQodG5pID0gbiAsbW5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsIndvciBlbm8gdHJvUyI6InQie1s6InRzaWwiew=="},408:{x:"Sort only row k in descending order.",in:"One integer matrix A. Next line gives row index k.",out:"Print the resulting matrix.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴. 1 ≤ k ≤ m.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
a = [nums[i * n:(i + 1) * n] for i in range(m)]
k = int(data[m * n + 2])
`,t:[["A single cell belongs to one row and one column",`1 1
0
1`,"0"],["Equal entries occupy different positions",`1 3
3 1 3
1`,"3 3 1"],["Middle row",`3 3
9 4 1
5 3 8
2 7 6
2`,`9 4 1
8 5 3
2 7 6`],["One positive entry",`1 1
1
1`,"1"],["One negative entry",`1 1
-1
1`,"-1"],["All cells are zero",`2 2
0 0
0 0
1`,`0 0
0 0`],["Only one column, with no horizontal neighbors",`3 1
1
2
3
3`,`1
2
3`],["One descending row",`1 4
4 3 2 1
1`,"4 3 2 1"],["Symmetric mixed signs",`2 2
1 -2
-2 1
2`,`1 -2
1 -2`],["Several perfect numbers",`2 2
6 28
496 0
1`,`28 6
496 0`],["Two rows of primes",`2 3
2 3 5
7 11 13
2`,`2 3 5
13 11 7`],["All row, column and main diagonal sums match",`3 3
8 1 6
3 5 7
4 9 2
1`,`8 6 1
3 5 7
4 9 2`],["Both value limits occur in the matrix",`2 2
-10000 10000
10000 -10000
2`,`-10000 10000
10000 -10000`],["Every value is negative",`2 3
-4 -9 -2
-7 -1 -8
1`,`-2 -4 -9
-7 -1 -8`,"neg"],["Every value is the largest allowed",`2 3
10000 10000 10000
10000 10000 10000
2`,`10000 10000 10000
10000 10000 10000`,"max"],["Every value is the smallest allowed",`3 2
-10000 -10000
-10000 -10000
-10000 -10000
1`,`-10000 -10000
-10000 -10000
-10000 -10000`,"min"],["Largest and smallest values mixed",`2 3
10000 -10000 10000
-10000 10000 -10000
2`,`10000 -10000 10000
10000 -10000 -10000`,"max"],["A single cell",`1 1
-10000
1`,"-10000","one"],["A single row",`1 5
3 -1 4 -1 5
1`,"5 4 3 -1 -1","one"],["A single column",`4 1
2
-7
1
-8
4`,`2
-7
1
-8`,"one"],["Everything on one line","3 3 9 4 1 5 3 8 2 7 6 2",`9 4 1
8 5 3
2 7 6`,"layout"],["One value on each line",`3
3
9
4
1
5
3
8
2
7
6
2`,`9 4 1
8 5 3
2 7 6`,"layout"],["Text where a number should be",`3 3
9 4 1
5 3 8
2 7 6
five`,0,"bad"],["Almost a number",`3 3
9 4 1
5 2.0 8
2 7 6
2`,0,"bad"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,401,{n}⟧
{h}`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTE1LjEsODgzLjAsODY5MC4wWzoieXAiLF04MDMwMSw4NTYyLDgwN1s6InNwZXRzIiwiLnNlY2FscCBhcnR4ZSAyL24gZXN1IHlhbSB0cm9zIHMnbm9odHlQIC5zcGV0cyBuILfCIG0gc2VrYXQgeGlydGFtIGVodCBnbml0bmlycCA7c25vc2lyYXBtb2MgbiCCguJnb2wgbiB0dW9iYSBzZWthdCBrIHdvciBnbml0cm9TIjoieWh3IiwiKW4oTyI6ImVjYXBzIiwiKW4gt8IgbSArIG4gZ29sIG4oTyI6ImVtaXQiLCJuXCl3b3IqKHRuaXJwICAgIG5cOmEgbmkgd29yIHJvZm5cKWV1clQ9ZXNyZXZlcih0cm9zLl0xIC0ga1thblxuXCldMiArIG4gKiBtW2F0YWQodG5pID0ga25cXSltKGVnbmFyIG5pIGkgcm9mIF1uICogKTEgKyBpKDpuICogaVtzbXVuWyA9IGFuXCkpXTIgKyBuICogbToyW2F0YWQgLHRuaShwYW0odHNpbCA9IHNtdW5uXCldMVthdGFkKHRuaSAsKV0wW2F0YWQodG5pID0gbiAsbW5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsIndvciBlbm8gdHJvUyI6InQie1s6InRzaWwiew=="},409:{x:"Sort only column k in ascending order.",in:"One integer matrix A. Next line gives column index k.",out:"Print the resulting matrix.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴. 1 ≤ k ≤ n.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
a = [nums[i * n:(i + 1) * n] for i in range(m)]
k = int(data[m * n + 2])
`,t:[["Single entry",`1 1
1
1`,"1"],["Equal entries",`2 1
2
2
1`,`2
2`],["Unsorted column",`3 2
4 2
3 1
1 3
2`,`4 1
3 2
1 3`],["One negative entry",`1 1
-1
1`,"-1"],["All cells are zero",`2 2
0 0
0 0
1`,`0 0
0 0`],["Only one column, with no horizontal neighbors",`3 1
1
2
3
1`,`1
2
3`],["One descending row",`1 4
4 3 2 1
1`,"4 3 2 1"],["Symmetric mixed signs",`2 2
1 -2
-2 1
2`,`1 -2
-2 1`],["Several perfect numbers",`2 2
6 28
496 0
1`,`6 28
496 0`],["Two rows of primes",`2 3
2 3 5
7 11 13
3`,`2 3 5
7 11 13`],["All row, column and main diagonal sums match",`3 3
8 1 6
3 5 7
4 9 2
1`,`3 1 6
4 5 7
8 9 2`],["Both value limits occur in the matrix",`2 2
-10000 10000
10000 -10000
2`,`-10000 -10000
10000 10000`],["Every value is negative",`2 3
-4 -9 -2
-7 -1 -8
1`,`-7 -9 -2
-4 -1 -8`,"neg"],["Every value is the largest allowed",`2 3
10000 10000 10000
10000 10000 10000
3`,`10000 10000 10000
10000 10000 10000`,"max"],["Every value is the smallest allowed",`3 2
-10000 -10000
-10000 -10000
-10000 -10000
1`,`-10000 -10000
-10000 -10000
-10000 -10000`,"min"],["Largest and smallest values mixed",`2 3
10000 -10000 10000
-10000 10000 -10000
3`,`10000 -10000 -10000
-10000 10000 10000`,"max"],["A single cell",`1 1
-10000
1`,"-10000","one"],["A single row",`1 5
3 -1 4 -1 5
5`,"3 -1 4 -1 5","one"],["A single column",`4 1
2
-7
1
-8
1`,`-8
-7
1
2`,"one"],["Everything on one line","3 2 4 2 3 1 1 3 2",`4 1
3 2
1 3`,"layout"],["One value on each line",`3
2
4
2
3
1
1
3
2`,`4 1
3 2
1 3`,"layout"],["Text where a number should be",`3 2
4 2
3 1
1 3
abc`,0,"bad"],["Almost a number",`3 2
4 2
12x 1
1 3
2`,0,"bad"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,402,{n}⟧
{h}`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTM1LjEsOTgzLjAsNDk5MC4wWzoieXAiLF05MDYwMSw5MDgyLDQ4N1s6InNwZXRzIiwiLnNyZWJtdW4gbSBzZGxvaCBubXVsb2MgZWhUIC5zcGV0cyBuILfCIG0gc2VrYXQgeGlydGFtIGVodCBnbml0bmlycCA7c25vc2lyYXBtb2MgbSCCguJnb2wgbSB0dW9iYSBzZWthdCBrIG5tdWxvYyBmbyBzZWlydG5lIG0gZWh0IGduaXRyb1MiOiJ5aHciLCIpbShPIjoiZWNhcHMiLCIpbiC3wiBtICsgbSBnb2wgbShPIjoiZW1pdCIsIm5cKXdvcioodG5pcnAgICAgblw6YSBuaSB3b3Igcm9mblx2ID0gXTEgLSBrW3dvciAgICBuXDopbm11bG9jICxhKHBpeiBuaSB2ICx3b3Igcm9mblwpXWEgbmkgd29yIHJvZiBdMSAtIGtbd29yWyhkZXRyb3MgPSBubXVsb2NuXG5cKV0yICsgbiAqIG1bYXRhZCh0bmkgPSBrblxdKW0oZWduYXIgbmkgaSByb2YgXW4gKiApMSArIGkoOm4gKiBpW3NtdW5bID0gYW5cKSldMiArIG4gKiBtOjJbYXRhZCAsdG5pKHBhbSh0c2lsID0gc211bm5cKV0xW2F0YWQodG5pICwpXTBbYXRhZCh0bmkgPSBuICxtblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwia2NhYiB0aSB0dXAgLHRpIHRyb3MgLHR1byBubXVsb2MgZWh0IGVrYVQiOiJ0IntbOiJ0c2lsIns="},410:{x:"Sort only column k in descending order.",in:"One integer matrix A. Next line gives column index k.",out:"Print the resulting matrix.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴. 1 ≤ k ≤ n.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
a = [nums[i * n:(i + 1) * n] for i in range(m)]
k = int(data[m * n + 2])
`,t:[["Single entry",`1 1
1
1`,"1"],["Equal entries",`2 1
2
2
1`,`2
2`],["Unsorted column",`3 2
4 2
3 1
1 3
2`,`4 3
3 2
1 1`],["One negative entry",`1 1
-1
1`,"-1"],["All cells are zero",`2 2
0 0
0 0
1`,`0 0
0 0`],["Only one column, with no horizontal neighbors",`3 1
1
2
3
1`,`3
2
1`],["One descending row",`1 4
4 3 2 1
1`,"4 3 2 1"],["Symmetric mixed signs",`2 2
1 -2
-2 1
2`,`1 1
-2 -2`],["Several perfect numbers",`2 2
6 28
496 0
1`,`496 28
6 0`],["Two rows of primes",`2 3
2 3 5
7 11 13
3`,`2 3 13
7 11 5`],["All row, column and main diagonal sums match",`3 3
8 1 6
3 5 7
4 9 2
1`,`8 1 6
4 5 7
3 9 2`],["Both value limits occur in the matrix",`2 2
-10000 10000
10000 -10000
2`,`-10000 10000
10000 -10000`],["Every value is negative",`2 3
-4 -9 -2
-7 -1 -8
1`,`-4 -9 -2
-7 -1 -8`,"neg"],["Every value is the largest allowed",`2 3
10000 10000 10000
10000 10000 10000
3`,`10000 10000 10000
10000 10000 10000`,"max"],["Every value is the smallest allowed",`3 2
-10000 -10000
-10000 -10000
-10000 -10000
1`,`-10000 -10000
-10000 -10000
-10000 -10000`,"min"],["Largest and smallest values mixed",`2 3
10000 -10000 10000
-10000 10000 -10000
3`,`10000 -10000 10000
-10000 10000 -10000`,"max"],["A single cell",`1 1
-10000
1`,"-10000","one"],["A single row",`1 5
3 -1 4 -1 5
5`,"3 -1 4 -1 5","one"],["A single column",`4 1
2
-7
1
-8
1`,`2
1
-7
-8`,"one"],["Everything on one line","3 2 4 2 3 1 1 3 2",`4 3
3 2
1 1`,"layout"],["One value on each line",`3
2
4
2
3
1
1
3
2`,`4 3
3 2
1 1`,"layout"],["Text where a number should be",`3 2
4 2
3 1
1 3
x`,0,"bad"],["Almost a number",`3 2
4 2
3.5 1
1 3
2`,0,"bad"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,403,{n}⟧
{h}`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTQ3LjEsNTkzLjAsMS4wWzoieXAiLF05MDYwMSw5MDgyLDQ4N1s6InNwZXRzIiwiLnNyZWJtdW4gbSBzZGxvaCBubXVsb2MgZWhUIC5zcGV0cyBuILfCIG0gc2VrYXQgeGlydGFtIGVodCBnbml0bmlycCA7c25vc2lyYXBtb2MgbSCCguJnb2wgbSB0dW9iYSBzZWthdCBrIG5tdWxvYyBmbyBzZWlydG5lIG0gZWh0IGduaXRyb1MiOiJ5aHciLCIpbShPIjoiZWNhcHMiLCIpbiC3wiBtICsgbSBnb2wgbShPIjoiZW1pdCIsIm5cKXdvcioodG5pcnAgICAgblw6YSBuaSB3b3Igcm9mblx2ID0gXTEgLSBrW3dvciAgICBuXDopbm11bG9jICxhKHBpeiBuaSB2ICx3b3Igcm9mblwpZXVyVD1lc3JldmVyICxdYSBuaSB3b3Igcm9mIF0xIC0ga1t3b3JbKGRldHJvcyA9IG5tdWxvY25cblwpXTIgKyBuICogbVthdGFkKHRuaSA9IGtuXF0pbShlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgPSBhblwpKV0yICsgbiAqIG06MlthdGFkICx0bmkocGFtKHRzaWwgPSBzbXVublwpXTFbYXRhZCh0bmkgLCldMFthdGFkKHRuaSA9IG4gLG1uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJrY2FiIHRpIHR1cCAsdGkgdHJvcyAsdHVvIG5tdWxvYyBlaHQgZWthVCI6InQie1s6InRzaWwiew=="},411:{x:"List all even entries in descending order.",in:"One integer matrix A.",out:"Print the sorted list, or `EMPTY`.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,t:[["One odd",`1 1
1`,"EMPTY"],["Even row",`1 2
0 2`,"2 0"],["Mixed parity",`2 3
3 4 5
6 -4 2`,"6 4 2 -4"],["One negative entry",`1 1
-1`,"EMPTY"],["All cells are zero",`2 2
0 0
0 0`,"0 0 0 0"],["Only one column, with no horizontal neighbors",`3 1
1
2
3`,"2"],["One descending row",`1 4
4 3 2 1`,"4 2"],["Symmetric mixed signs",`2 2
1 -2
-2 1`,"-2 -2"],["Several perfect numbers",`2 2
6 28
496 0`,"496 28 6 0"],["Two rows of primes",`2 3
2 3 5
7 11 13`,"2"],["All row, column and main diagonal sums match",`3 3
8 1 6
3 5 7
4 9 2`,"8 6 4 2"],["Both value limits occur in the matrix",`2 2
-10000 10000
10000 -10000`,"10000 10000 -10000 -10000"],["Every value is negative",`2 3
-4 -9 -2
-7 -1 -8`,"-2 -4 -8","neg"],["Every value is the largest allowed",`2 3
10000 10000 10000
10000 10000 10000`,"10000 10000 10000 10000 10000 10000","max"],["Every value is the smallest allowed",`3 2
-10000 -10000
-10000 -10000
-10000 -10000`,"-10000 -10000 -10000 -10000 -10000 -10000","min"],["Largest and smallest values mixed",`2 3
10000 -10000 10000
-10000 10000 -10000`,"10000 10000 10000 -10000 -10000 -10000","max"],["A single cell",`1 1
-10000`,"-10000","one"],["A single row",`1 5
3 -1 4 -1 5`,"4","one"],["A single column",`4 1
2
-7
1
-8`,"2 -8","one"],["Everything on one line","2 3 3 4 5 6 -4 2","6 4 2 -4","layout"],["One value on each line",`2
3
3
4
5
6
-4
2`,"6 4 2 -4","layout"],["Text where a number should be",`2 3
3 4 5
6 -4 two`,0,"bad"],["Almost a number",`2 3
3 4 1O
6 -4 2`,0,"bad"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,404,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTQwLjIsNDI0LjAsNDE5MC4wWzoieXAiLF03MDIwMiw3MDE1LDcwMzFbOiJzcGV0cyIsIi5zcmVibXVuIE4gdHNvbSB0YSBzZGxvaCB0c2lsIGVoVCAuc25vc2lyYXBtb2MgTiCCguJnb2wgTiB0dW9iYSBzZWthdCBtZWh0IGduaXRyb3MgZG5hICxzZWlydG5lIGVodCBzdGNlbGxvYyBzc2FwIGVuTyAuc2xsZWMgZm8gcmVibXVuIGVodCBzaSBuILfCIG0gPSBOIjoieWh3IiwiKU4oTyI6ImVjYXBzIiwiKU4gZ29sIE4oTyI6ImVtaXQiLCJuXCkpXSJcWVRQTUUiXFsgcm8gZG51b2YoKih0bmlycG5cKWV1clQ9ZXNyZXZlciAsXTAgPT0gMiAlIHYgZmkgd29yIG5pIHYgcm9mIGEgbmkgd29yIHJvZiB2WyhkZXRyb3MgPSBkbnVvZm5cblxdKW0oZWduYXIgbmkgaSByb2YgXW4gKiApMSArIGkoOm4gKiBpW3NtdW5bID0gYW5cKSldMiArIG4gKiBtOjJbYXRhZCAsdG5pKHBhbSh0c2lsID0gc211bm5cKV0xW2F0YWQodG5pICwpXTBbYXRhZCh0bmkgPSBuICxtblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwidHJvcyBuZWh0ICxtZWh0IHRjZWxsb0MiOiJ0IntbOiJ0c2lsIns="},412:{x:"List all primes in ascending order.",in:"One integer matrix A.",out:"Print the sorted list, or `EMPTY`.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,t:[["No prime appears in the input",`1 1
1`,"EMPTY"],["Repeated prime",`1 2
2 2`,"2 2"],["Mixed values",`2 3
9 3 4
7 11 -5`,"3 7 11"],["One negative entry",`1 1
-1`,"EMPTY"],["All cells are zero",`2 2
0 0
0 0`,"EMPTY"],["Only one column, with no horizontal neighbors",`3 1
1
2
3`,"2 3"],["One descending row",`1 4
4 3 2 1`,"2 3"],["Symmetric mixed signs",`2 2
1 -2
-2 1`,"EMPTY"],["Several perfect numbers",`2 2
6 28
496 0`,"EMPTY"],["Two rows of primes",`2 3
2 3 5
7 11 13`,"2 3 5 7 11 13"],["All row, column and main diagonal sums match",`3 3
8 1 6
3 5 7
4 9 2`,"2 3 5 7"],["Both value limits occur in the matrix",`2 2
-10000 10000
10000 -10000`,"EMPTY"],["Every value is negative",`2 3
-4 -9 -2
-7 -1 -8`,"EMPTY","neg"],["Every value is the largest allowed",`2 3
10000 10000 10000
10000 10000 10000`,"EMPTY","max"],["Every value is the smallest allowed",`3 2
-10000 -10000
-10000 -10000
-10000 -10000`,"EMPTY","min"],["Largest and smallest values mixed",`2 3
10000 -10000 10000
-10000 10000 -10000`,"EMPTY","max"],["A single cell",`1 1
-10000`,"EMPTY","one"],["A single row",`1 5
3 -1 4 -1 5`,"3 5","one"],["A single column",`4 1
2
-7
1
-8`,"2","one"],["Everything on one line","2 3 9 3 4 7 11 -5","3 7 11","layout"],["One value on each line",`2
3
9
3
4
7
11
-5`,"3 7 11","layout"],["Text where a number should be",`2 3
9 3 4
7 11 hello`,0,"bad"],["Almost a number",`2 3
9 3 --4
7 11 -5`,0,"bad"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,405,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTg0LjQsNDA5LjAsOTEyLjBbOiJ5cCIsXTc3ODU2MSwyNzQzNCw5ODkwMVs6InNwZXRzIiwiLnNyZWJtdW4gTiB0c29tIHRhIHNkbG9oIHRzaWwgZWhUIC5zbm9zaXJhcG1vYyBOIIKC4mdvbCBOIHR1b2JhIHNla2F0IGduaXRyb3MgOzAwMSBvdCBwdSAsc25vaXNpdmlkIFaaiOIgdHNvbSB0YSBzZWthdCB5cnRuZSBuYSBnbml0c2VUIC55cnRuZSB0c2VncmFsIGVodCBWIGRuYSBzbGxlYyBmbyByZWJtdW4gZWh0IHNpIG4gt8IgbSA9IE4iOiJ5aHciLCIpTihPIjoiZWNhcHMiLCIpTiBnb2wgTiArIFaaiOJOKE8iOiJlbWl0IiwiblwpKV0iXFlUUE1FIlxbIHJvIGRudW9mKCoodG5pcnBuXCkpdihlbWlycF9zaSBmaSB3b3IgbmkgdiByb2YgYSBuaSB3b3Igcm9mIHYoZGV0cm9zID0gZG51b2ZuXG5cblxldXJUIG5ydXRlciAgICBuXDEgPSsgZCAgICAgICAgblxlc2xhRiBucnV0ZXIgICAgICAgICAgICBuXDowID09IGQgJSB2IGZpICAgICAgICBuXHRpIHdvbGViIHJlbnRyYXAgYSBzYWggdG9vciBlaHQgZXZvYmEgcm9zaXZpZCBhICMgICAgICAgIDp2ID08IGQgKiBkIGVsaWh3ICAgIG5cMiA9IGQgICAgblxlc2xhRiBucnV0ZXIgICAgICAgIG5cOjIgPCB2IGZpICAgIG5cOil2KGVtaXJwX3NpIGZlZG5cblxuXF0pbShlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgPSBhblwpKV0yICsgbiAqIG06MlthdGFkICx0bmkocGFtKHRzaWwgPSBzbXVublwpXTFbYXRhZCh0bmkgLCldMFthdGFkKHRuaSA9IG4gLG1uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJ0cm9zIG5laHQgLG1laHQgdGNlbGxvQyI6InQie1s6InRzaWwiew=="},413:{x:"Sort odd rows descending and even rows ascending.",in:"One integer matrix A.",out:"Print the resulting matrix.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,t:[["A single cell belongs to one row and one column",`1 1
0`,"0"],["Equal entries occupy different positions",`1 3
3 1 3`,"3 3 1"],["Interior cell",`3 3
9 4 1
5 3 8
2 7 6`,`9 4 1
3 5 8
7 6 2`],["One positive entry",`1 1
1`,"1"],["One negative entry",`1 1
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
496 0`,`28 6
0 496`],["Two rows of primes",`2 3
2 3 5
7 11 13`,`5 3 2
7 11 13`],["All row, column and main diagonal sums match",`3 3
8 1 6
3 5 7
4 9 2`,`8 6 1
3 5 7
9 4 2`],["Both value limits occur in the matrix",`2 2
-10000 10000
10000 -10000`,`10000 -10000
-10000 10000`],["Every value is negative",`2 3
-4 -9 -2
-7 -1 -8`,`-2 -4 -9
-8 -7 -1`,"neg"],["Every value is the largest allowed",`2 3
10000 10000 10000
10000 10000 10000`,`10000 10000 10000
10000 10000 10000`,"max"],["Every value is the smallest allowed",`3 2
-10000 -10000
-10000 -10000
-10000 -10000`,`-10000 -10000
-10000 -10000
-10000 -10000`,"min"],["Largest and smallest values mixed",`2 3
10000 -10000 10000
-10000 10000 -10000`,`10000 10000 -10000
-10000 -10000 10000`,"max"],["A single cell",`1 1
-10000`,"-10000","one"],["A single row",`1 5
3 -1 4 -1 5`,"5 4 3 -1 -1","one"],["A single column",`4 1
2
-7
1
-8`,`2
-7
1
-8`,"one"],["Everything on one line","3 3 9 4 1 5 3 8 2 7 6",`9 4 1
3 5 8
7 6 2`,"layout"],["One value on each line",`3
3
9
4
1
5
3
8
2
7
6`,`9 4 1
3 5 8
7 6 2`,"layout"],["Text where a number should be",`3 3
9 4 1
5 3 8
2 7 ?`,0,"bad"],["Almost a number",`3 3
9 4 1
5a 3 8
2 7 6`,0,"bad"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,406,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTk0LjIsMzY0LjAsMTExLjBbOiJ5cCIsXTcwNTAxLDc1NzIsNzU3Wzoic3BldHMiLCIuc2VjYWxwIGFydHhlIDIvbiBlc3UgeWFtIHRyb3Mgcydub2h0eVAgLnN3b3IgbSBlcmEgZXJlaHQgZG5hICxzbm9zaXJhcG1vYyBuIIKC4mdvbCBuIHR1b2JhIHNla2F0IHdvciBlbm8gZ25pdHJvUyI6InlodyIsIiluKE8iOiJlY2FwcyIsIiluIGdvbCBuILfCIG0oTyI6ImVtaXQiLCJuXCl3b3IqKHRuaXJwICAgIG5cOmEgbmkgd29yIHJvZm5cd29yIGRkbyBuYSAsMSB3b3Igc2kgMCB4ZWRuaSAjICAgKTAgPT0gMiAlIGk9ZXNyZXZlcih0cm9zLl1pW2EgICAgblw6KW0oZWduYXIgbmkgaSByb2ZuXG5cXSltKGVnbmFyIG5pIGkgcm9mIF1uICogKTEgKyBpKDpuICogaVtzbXVuWyA9IGFuXCkpXTIgKyBuICogbToyW2F0YWQgLHRuaShwYW0odHNpbCA9IHNtdW5uXCldMVthdGFkKHRuaSAsKV0wW2F0YWQodG5pID0gbiAsbW5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsIm53byBzdGkgbm8gd29yIGhjYWUgdHJvUyI6InQie1s6InRzaWwiew=="},414:{x:"Sort odd columns ascending and even columns descending.",in:"One integer matrix A.",out:"Print the resulting matrix.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,t:[["A single cell belongs to one row and one column",`1 1
0`,"0"],["Equal entries occupy different positions",`1 3
3 1 3`,"3 1 3"],["Interior cell",`3 3
9 4 1
5 3 8
2 7 6`,`2 7 1
5 4 6
9 3 8`],["One positive entry",`1 1
1`,"1"],["One negative entry",`1 1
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
-2 1`,`-2 1
1 -2`],["Several perfect numbers",`2 2
6 28
496 0`,`6 28
496 0`],["Two rows of primes",`2 3
2 3 5
7 11 13`,`2 11 5
7 3 13`],["All row, column and main diagonal sums match",`3 3
8 1 6
3 5 7
4 9 2`,`3 9 2
4 5 6
8 1 7`],["Both value limits occur in the matrix",`2 2
-10000 10000
10000 -10000`,`-10000 10000
10000 -10000`],["Every value is negative",`2 3
-4 -9 -2
-7 -1 -8`,`-7 -1 -8
-4 -9 -2`,"neg"],["Every value is the largest allowed",`2 3
10000 10000 10000
10000 10000 10000`,`10000 10000 10000
10000 10000 10000`,"max"],["Every value is the smallest allowed",`3 2
-10000 -10000
-10000 -10000
-10000 -10000`,`-10000 -10000
-10000 -10000
-10000 -10000`,"min"],["Largest and smallest values mixed",`2 3
10000 -10000 10000
-10000 10000 -10000`,`-10000 10000 -10000
10000 -10000 10000`,"max"],["A single cell",`1 1
-10000`,"-10000","one"],["A single row",`1 5
3 -1 4 -1 5`,"3 -1 4 -1 5","one"],["A single column",`4 1
2
-7
1
-8`,`-8
-7
1
2`,"one"],["Everything on one line","3 3 9 4 1 5 3 8 2 7 6",`2 7 1
5 4 6
9 3 8`,"layout"],["One value on each line",`3
3
9
4
1
5
3
8
2
7
6`,`2 7 1
5 4 6
9 3 8`,"layout"],["Text where a number should be",`3 3
9 4 1
5 3 8
2 7 five`,0,"bad"],["Almost a number",`3 3
9 4 1
2.0 3 8
2 7 6`,0,"bad"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,407,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTIzLjIsNDE1LjAsMzExLjBbOiJ5cCIsXTcwNDAxLDcwNzIsMjM3Wzoic3BldHMiLCIuc3JlYm11biBuILfCIG0gc2Rsb2ggeGlydGFtIHdlbiBlaFQgLnNubXVsb2MgbiBlcmEgZXJlaHQgZG5hICxzbm9zaXJhcG1vYyBtIIKC4mdvbCBtIHR1b2JhIHNla2F0IG5tdWxvYyBlbm8gZ25pdHJvUyI6InlodyIsIiluILfCIG0oTyI6ImVjYXBzIiwiKW0gZ29sIG0gt8IgbihPIjoiZW1pdCIsIm5cKXdvcioodG5pcnAgICAgblxuaWFnYSBzd29yIGVtb2NlYiBzbm11bG9jICMgICAgOilzbm11bG9jKihwaXogbmkgd29yIHJvZm5cZW5vIGRkbyBuYSAsMSBubXVsb2Mgc2kgMCB4ZWRuaSAjICAgXSkpYSoocGl6KGV0YXJlbXVuZSBuaSBjICxqIHJvZiApMSA9PSAyICUgaj1lc3JldmVyICxjKGRldHJvc1sgPSBzbm11bG9jblxuXF0pbShlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgPSBhblwpKV0yICsgbiAqIG06MlthdGFkICx0bmkocGFtKHRzaWwgPSBzbXVublwpXTFbYXRhZCh0bmkgLCldMFthdGFkKHRuaSA9IG4gLG1uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJud28gc3RpIG5vIG5tdWxvYyBoY2FlIHRyb1MiOiJ0IntbOiJ0c2lsIns="},415:{x:"Sort all entries in ascending row-major order.",in:"One integer matrix A. Next line gives a mode.",out:"Print the resulting matrix.",lim:"1 ≤ m, n ≤ 30, −10⁴ ≤ aᵢⱼ ≤ 10⁴. B allows a buffer. I permits only constant auxiliary space for sorting.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
a = [nums[i * n:(i + 1) * n] for i in range(m)]
mode = data[m * n + 2]
`,t:[["A single cell belongs to one row and one column",`1 1
0
I`,"0"],["Buffer mode",`1 3
4 2 2
B`,"2 2 4"],["In place",`2 3
3 -2 4
2 0 9
I`,`-2 0 2
3 4 9`],["One positive entry",`1 1
1
I`,"1"],["One negative entry",`1 1
-1
B`,"-1"],["All cells are zero",`2 2
0 0
0 0
I`,`0 0
0 0`],["Only one column, with no horizontal neighbors",`3 1
1
2
3
B`,`1
2
3`],["One descending row",`1 4
4 3 2 1
I`,"1 2 3 4"],["Symmetric mixed signs",`2 2
1 -2
-2 1
B`,`-2 -2
1 1`],["Several perfect numbers",`2 2
6 28
496 0
I`,`0 6
28 496`],["Two rows of primes",`2 3
2 3 5
7 11 13
B`,`2 3 5
7 11 13`],["All row, column and main diagonal sums match",`3 3
8 1 6
3 5 7
4 9 2
I`,`1 2 3
4 5 6
7 8 9`],["Both value limits occur in the matrix",`2 2
-10000 10000
10000 -10000
B`,`-10000 -10000
10000 10000`],["Every value is negative",`2 3
-4 -9 -2
-7 -1 -8
I`,`-9 -8 -7
-4 -2 -1`,"neg"],["Every value is the largest allowed",`2 3
10000 10000 10000
10000 10000 10000
B`,`10000 10000 10000
10000 10000 10000`,"max"],["Every value is the smallest allowed",`3 2
-10000 -10000
-10000 -10000
-10000 -10000
B`,`-10000 -10000
-10000 -10000
-10000 -10000`,"min"],["Largest and smallest values mixed",`2 3
10000 -10000 10000
-10000 10000 -10000
B`,`-10000 -10000 -10000
10000 10000 10000`,"max"],["A single cell",`1 1
-10000
I`,"-10000","one"],["A single row",`1 5
3 -1 4 -1 5
I`,"-1 -1 3 4 5","one"],["A single column",`4 1
2
-7
1
-8
I`,`-8
-7
1
2`,"one"],["Everything on one line","2 3 3 -2 4 2 0 9 I",`-2 0 2
3 4 9`,"layout"],["One value on each line",`2
3
3
-2
4
2
0
9
I`,`-2 0 2
3 4 9`,"layout"],["Text where a number should be",`2 3
3 -2 4
2 0 abc
I`,0,"bad"],["Almost a number",`2 3
3 -2 12x
2 0 9
I`,0,"bad"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,408,{n}⟧
I`,n:20},s:"fV0wMiwwMSw1WzoibiIsMDoiZmVyIixdfV05LjMyLDgwLjEsNDk3MC4wWzoieXAiLF00MjQwNjMsMTY1MjIsNDA1MVs6InNwZXRzIiwiLnhpcnRhbSAwMyCXwyAwMyBhIHJvZiAwNTUsNDA0ICxzbm9zaXJhcG1vYyAyLykxIJKI4iBOKE4gLGVubyByZXRhbCB5cmV2ZSBodGl3IGxsZWMgaGNhZSBzZXJhcG1vYyB0aSA6dHNpbCBvbiBzZXN1IEkgZWRvTSAuc25vc2lyYXBtb2MgTiCCguJnb2wgTiB0dW9iYSBodGl3IHNyZWJtdW4gTiBvdCBwdSBmbyB0c2lsIGEgc3Ryb3MgQiBlZG9NIC5zbGxlYyBmbyByZWJtdW4gZWh0IHNpIG4gt8IgbSA9IE4iOiJ5aHciLCIpMShPIHJvIClOKE8iOiJlY2FwcyIsIimywk4oTyBybyApTiBnb2wgTihPIjoiZW1pdCIsIm5cKXdvcioodG5pcnAgICAgblw6YSBuaSB3b3Igcm9mblxdaltdaVthICxdeVtdeFthID0gXXlbXXhbYSAsXWpbXWlbYSAgICAgICAgICAgICAgICBuXDpdaltdaVthIDwgXXlbXXhbYSBmaSAgICAgICAgICAgIG5cKXQobGxlYyA9IHkgLHggICAgICAgICAgICBuXDopbiAqIG0gLDEgKyBzKGVnbmFyIG5pIHQgcm9mICAgICAgICBuXClzKGxsZWMgPSBqICxpICAgICAgICBuXDpzZWNhbHAgbmkgcyByb2YgICAgblx4aXJ0YW0gZWh0IGVkaXNuaSB0cm9zIG5vaXRjZWxlcyAjICAgICAgICAgICAgICAgICAgICAgICAgOmVzbGVuXHYgPSBdaltdaVthICAgICAgICBuXDopc2V1bGF2ICwpc2VjYWxwICxsbGVjKHBhbShwaXogbmkgdiAsKWogLGkoIHJvZiAgICBuXCldKXNlY2FscCAsbGxlYyhwYW0gbmkgaiAsaSByb2YgXWpbXWlbYVsoZGV0cm9zID0gc2V1bGF2ICAgIG5ccmVmZnViIGEgaHRpdyAjICAgICAgICAgICAgICA6IlxCIlwgPT0gZWRvbSBmaW5cKW4gKiBtKGVnbmFyID0gc2VjYWxwblxuXG5cbiAlIHQgLG4gLy8gdCBucnV0ZXIgICAgblxubXVsb2MgZG5hIHdvciBzdGkgOnJlZHJvIHdvciBuaSB0IGVjYWxwICMgICAgICAgICAgICAgICAgIDopdChsbGVjIGZlZG5cblxuXF0yICsgbiAqIG1bYXRhZCA9IGVkb21uXF0pbShlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgPSBhblwpKV0yICsgbiAqIG06MlthdGFkICx0bmkocGFtKHRzaWwgPSBzbXVublwpXTFbYXRhZCh0bmkgLCldMFthdGFkKHRuaSA9IG4gLG1uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJlY2FscCBuaSBzcGF3cyBybyAscmVmZnViIEEiOiJ0IntbOiJ0c2lsIns="},416:{x:"Sort positive entries in ascending row-major order. Other positions stay fixed.",in:"One integer matrix A. Next line gives a mode.",out:"Print the resulting matrix.",lim:"1 ≤ m, n ≤ 30, −10⁴ ≤ aᵢⱼ ≤ 10⁴. B allows a buffer. I permits only constant auxiliary space for sorting.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
a = [nums[i * n:(i + 1) * n] for i in range(m)]
mode = data[m * n + 2]
`,t:[["A single cell belongs to one row and one column",`1 1
0
I`,"0"],["Buffer mode",`1 3
4 2 2
B`,"2 2 4"],["In place",`2 3
3 -2 4
2 0 9
I`,`2 -2 3
4 0 9`],["One positive entry",`1 1
1
I`,"1"],["One negative entry",`1 1
-1
B`,"-1"],["All cells are zero",`2 2
0 0
0 0
I`,`0 0
0 0`],["Only one column, with no horizontal neighbors",`3 1
1
2
3
B`,`1
2
3`],["One descending row",`1 4
4 3 2 1
I`,"1 2 3 4"],["Symmetric mixed signs",`2 2
1 -2
-2 1
B`,`1 -2
-2 1`],["Several perfect numbers",`2 2
6 28
496 0
I`,`6 28
496 0`],["Two rows of primes",`2 3
2 3 5
7 11 13
B`,`2 3 5
7 11 13`],["All row, column and main diagonal sums match",`3 3
8 1 6
3 5 7
4 9 2
I`,`1 2 3
4 5 6
7 8 9`],["Both value limits occur in the matrix",`2 2
-10000 10000
10000 -10000
B`,`-10000 10000
10000 -10000`],["Every value is negative",`2 3
-4 -9 -2
-7 -1 -8
I`,`-4 -9 -2
-7 -1 -8`,"neg"],["Every value is the largest allowed",`2 3
10000 10000 10000
10000 10000 10000
B`,`10000 10000 10000
10000 10000 10000`,"max"],["Every value is the smallest allowed",`3 2
-10000 -10000
-10000 -10000
-10000 -10000
B`,`-10000 -10000
-10000 -10000
-10000 -10000`,"min"],["Largest and smallest values mixed",`2 3
10000 -10000 10000
-10000 10000 -10000
B`,`10000 -10000 10000
-10000 10000 -10000`,"max"],["A single cell",`1 1
-10000
I`,"-10000","one"],["A single row",`1 5
3 -1 4 -1 5
I`,"3 -1 4 -1 5","one"],["A single column",`4 1
2
-7
1
-8
I`,`1
-7
2
-8`,"one"],["Everything on one line","2 3 3 -2 4 2 0 9 I",`2 -2 3
4 0 9`,"layout"],["One value on each line",`2
3
3
-2
4
2
0
9
I`,`2 -2 3
4 0 9`,"layout"],["Text where a number should be",`2 3
3 -2 4
2 0 x
I`,0,"bad"],["Almost a number",`2 3
3 -2 3.5
2 0 9
I`,0,"bad"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,409,{n}⟧
I`,n:20},s:"fV0wMiwwMSw1WzoibiIsMDoiZmVyIixdfV02MSwyMzcuMCw5NTUwLjBbOiJ5cCIsXTEzNTM4MiwzODQ4MSwyNDIxWzoic3BldHMiLCIueGlydGFtIDAzIJfDIDAzIGEgcm9mIDA1NSw0MDQgLHNub3NpcmFwbW9jIDIvKTEgkojiIE4oTiAsZW5vIHJldGFsIHlyZXZlIGh0aXcgbGxlYyBoY2FlIHNlcmFwbW9jIHRpIDp0c2lsIG9uIHNlc3UgSSBlZG9NIC5zbm9zaXJhcG1vYyBOIIKC4mdvbCBOIHR1b2JhIGh0aXcgc3JlYm11biBOIG90IHB1IGZvIHRzaWwgYSBzdHJvcyBCIGVkb00gLnNsbGVjIGZvIHJlYm11biBlaHQgc2kgbiC3wiBtID0gTiI6InlodyIsIikxKE8gcm8gKU4oTyI6ImVjYXBzIiwiKbLCTihPIHJvIClOIGdvbCBOKE8iOiJlbWl0Iiwiblwpd29yKih0bmlycCAgICBuXDphIG5pIHdvciByb2ZuXF1qW11pW2EgLF15W114W2EgPSBdeVtdeFthICxdaltdaVthICAgICAgICAgICAgICAgICAgICBuXDpdaltdaVthIDwgXXlbXXhbYSBkbmEgKXQoc2V2b20gZmkgICAgICAgICAgICAgICAgblwpdChsbGVjID0geSAseCAgICAgICAgICAgICAgICBuXDopbiAqIG0gLDEgKyBzKGVnbmFyIG5pIHQgcm9mICAgICAgICAgICAgblwpcyhsbGVjID0gaiAsaSAgICAgICAgICAgIG5cOilzKHNldm9tIGZpICAgICAgICBuXDopbiAqIG0oZWduYXIgbmkgcyByb2YgICAgblx0c2lsIG9uIGh0aXcgLHhpcnRhbSBlaHQgZWRpc25pIHRyb3Mgbm9pdGNlbGVzICMgICAgICAgICAgICAgICAgICAgICAgICA6ZXNsZW5cKSldc2VjYWxwIG5pIHQgcm9mIF1uICUgdFtdbiAvLyB0W2FbKGRldHJvcyAsc2VjYWxwKHR1cCAgICBuXF0pdChzZXZvbSBmaSApbiAqIG0oZWduYXIgbmkgdCByb2YgdFsgPSBzZWNhbHAgICAgblxyZWZmdWIgYSBodGl3ICMgICAgICAgICAgICAgIDoiXEIiXCA9PSBlZG9tIGZpblxuXG5cdiA9IF1qW11pW2EgICAgICAgIG5cKXQobGxlYyA9IGogLGkgICAgICAgIG5cOilzZXVsYXYgLHNlY2FscChwaXogbmkgdiAsdCByb2YgICAgblw6KXNldWxhdiAsc2VjYWxwKHR1cCBmZWRuXG5cblwwID4gXWpbXWlbYSBucnV0ZXIgICAgblwpdChsbGVjID0gaiAsaSAgICBuXD90cmFwIGVrYXQgdCBlY2FscCB0YSB5cnRuZSBlaHQgc2VvZCAjICAgICAgICAgICAgICAgIDopdChzZXZvbSBmZWRuXG5cblxuICUgdCAsbiAvLyB0IG5ydXRlciAgICBuXG5tdWxvYyBkbmEgd29yIHN0aSA6cmVkcm8gd29yIG5pIHQgZWNhbHAgIyAgICAgICAgICAgICAgICAgOil0KGxsZWMgZmVkblxuXG5cXTIgKyBuICogbVthdGFkID0gZWRvbW5cXSltKGVnbmFyIG5pIGkgcm9mIF1uICogKTEgKyBpKDpuICogaVtzbXVuWyA9IGFuXCkpXTIgKyBuICogbToyW2F0YWQgLHRuaShwYW0odHNpbCA9IHNtdW5uXCldMVthdGFkKHRuaSAsKV0wW2F0YWQodG5pID0gbiAsbW5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsImVjYWxwIG5pIHNwYXdzIHJvICxyZWZmdWIgQSI6InQie1s6InRzaWwiew=="},417:{x:"Sort even entries in descending row-major order. Other positions stay fixed.",in:"One integer matrix A. Next line gives a mode.",out:"Print the resulting matrix.",lim:"1 ≤ m, n ≤ 30, −10⁴ ≤ aᵢⱼ ≤ 10⁴. B allows a buffer. I permits only constant auxiliary space for sorting.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
a = [nums[i * n:(i + 1) * n] for i in range(m)]
mode = data[m * n + 2]
`,t:[["A single cell belongs to one row and one column",`1 1
0
I`,"0"],["Buffer mode",`1 3
4 2 2
B`,"4 2 2"],["In place",`2 3
3 -2 4
2 0 9
I`,`3 4 2
0 -2 9`],["One positive entry",`1 1
1
I`,"1"],["One negative entry",`1 1
-1
B`,"-1"],["All cells are zero",`2 2
0 0
0 0
I`,`0 0
0 0`],["Only one column, with no horizontal neighbors",`3 1
1
2
3
B`,`1
2
3`],["One descending row",`1 4
4 3 2 1
I`,"4 3 2 1"],["Symmetric mixed signs",`2 2
1 -2
-2 1
B`,`1 -2
-2 1`],["Several perfect numbers",`2 2
6 28
496 0
I`,`496 28
6 0`],["Two rows of primes",`2 3
2 3 5
7 11 13
B`,`2 3 5
7 11 13`],["All row, column and main diagonal sums match",`3 3
8 1 6
3 5 7
4 9 2
I`,`8 1 6
3 5 7
4 9 2`],["Both value limits occur in the matrix",`2 2
-10000 10000
10000 -10000
B`,`10000 10000
-10000 -10000`],["Every value is negative",`2 3
-4 -9 -2
-7 -1 -8
I`,`-2 -9 -4
-7 -1 -8`,"neg"],["Every value is the largest allowed",`2 3
10000 10000 10000
10000 10000 10000
B`,`10000 10000 10000
10000 10000 10000`,"max"],["Every value is the smallest allowed",`3 2
-10000 -10000
-10000 -10000
-10000 -10000
B`,`-10000 -10000
-10000 -10000
-10000 -10000`,"min"],["Largest and smallest values mixed",`2 3
10000 -10000 10000
-10000 10000 -10000
B`,`10000 10000 10000
-10000 -10000 -10000`,"max"],["A single cell",`1 1
-10000
I`,"-10000","one"],["A single row",`1 5
3 -1 4 -1 5
I`,"3 -1 4 -1 5","one"],["A single column",`4 1
2
-7
1
-8
I`,`2
-7
1
-8`,"one"],["Everything on one line","2 3 3 -2 4 2 0 9 I",`3 4 2
0 -2 9`,"layout"],["One value on each line",`2
3
3
-2
4
2
0
9
I`,`3 4 2
0 -2 9`,"layout"],["Text where a number should be",`2 3
3 -2 4
2 0 two
I`,0,"bad"],["Almost a number",`2 3
3 -2 1O
2 0 9
I`,0,"bad"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,410,{n}⟧
I`,n:20},s:"fV0wMiwwMSw1WzoibiIsMDoiZmVyIixdfV03LjUxLDQ1Ny4wLDgwNzAuMFs6InlwIixdNjMxNTgyLDY2ODcxLDM4NDFbOiJzcGV0cyIsIi54aXJ0YW0gMDMgl8MgMDMgYSByb2YgMDU1LDQwNCAsc25vc2lyYXBtb2MgMi8pMSCSiOIgTihOICxlbm8gcmV0YWwgeXJldmUgaHRpdyBsbGVjIGhjYWUgc2VyYXBtb2MgdGkgOnRzaWwgb24gc2VzdSBJIGVkb00gLnNub3NpcmFwbW9jIE4ggoLiZ29sIE4gdHVvYmEgaHRpdyBzcmVibXVuIE4gb3QgcHUgZm8gdHNpbCBhIHN0cm9zIEIgZWRvTSAuc2xsZWMgZm8gcmVibXVuIGVodCBzaSBuILfCIG0gPSBOIjoieWh3IiwiKTEoTyBybyApTihPIjoiZWNhcHMiLCIpssJOKE8gcm8gKU4gZ29sIE4oTyI6ImVtaXQiLCJuXCl3b3IqKHRuaXJwICAgIG5cOmEgbmkgd29yIHJvZm5cXWpbXWlbYSAsXXlbXXhbYSA9IF15W114W2EgLF1qW11pW2EgICAgICAgICAgICAgICAgICAgIG5cOl1qW11pW2EgPiBdeVtdeFthIGRuYSApdChzZXZvbSBmaSAgICAgICAgICAgICAgICBuXCl0KGxsZWMgPSB5ICx4ICAgICAgICAgICAgICAgIG5cOiluICogbSAsMSArIHMoZWduYXIgbmkgdCByb2YgICAgICAgICAgICBuXClzKGxsZWMgPSBqICxpICAgICAgICAgICAgblw6KXMoc2V2b20gZmkgICAgICAgIG5cOiluICogbShlZ25hciBuaSBzIHJvZiAgICBuXHRzaWwgb24gaHRpdyAseGlydGFtIGVodCBlZGlzbmkgdHJvcyBub2l0Y2VsZXMgIyAgICAgICAgICAgICAgICAgICAgICAgIDplc2xlblwpKWV1clQ9ZXNyZXZlciAsXXNlY2FscCBuaSB0IHJvZiBdbiAlIHRbXW4gLy8gdFthWyhkZXRyb3MgLHNlY2FscCh0dXAgICAgblxdKXQoc2V2b20gZmkgKW4gKiBtKGVnbmFyIG5pIHQgcm9mIHRbID0gc2VjYWxwICAgIG5ccmVmZnViIGEgaHRpdyAjICAgICAgICAgICAgICA6IlxCIlwgPT0gZWRvbSBmaW5cblxuXHYgPSBdaltdaVthICAgICAgICBuXCl0KGxsZWMgPSBqICxpICAgICAgICBuXDopc2V1bGF2ICxzZWNhbHAocGl6IG5pIHYgLHQgcm9mICAgIG5cOilzZXVsYXYgLHNlY2FscCh0dXAgZmVkblxuXG5cMCA9PSAyICUgXWpbXWlbYSBucnV0ZXIgICAgblwpdChsbGVjID0gaiAsaSAgICBuXD90cmFwIGVrYXQgdCBlY2FscCB0YSB5cnRuZSBlaHQgc2VvZCAjICAgICAgICAgICAgICAgIDopdChzZXZvbSBmZWRuXG5cblxuICUgdCAsbiAvLyB0IG5ydXRlciAgICBuXG5tdWxvYyBkbmEgd29yIHN0aSA6cmVkcm8gd29yIG5pIHQgZWNhbHAgIyAgICAgICAgICAgICAgICAgOil0KGxsZWMgZmVkblxuXG5cXTIgKyBuICogbVthdGFkID0gZWRvbW5cXSltKGVnbmFyIG5pIGkgcm9mIF1uICogKTEgKyBpKDpuICogaVtzbXVuWyA9IGFuXCkpXTIgKyBuICogbToyW2F0YWQgLHRuaShwYW0odHNpbCA9IHNtdW5uXCldMVthdGFkKHRuaSAsKV0wW2F0YWQodG5pID0gbiAsbW5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsImVjYWxwIG5pIHNwYXdzIHJvICxyZWZmdWIgQSI6InQie1s6InRzaWwiew=="},418:{x:"Sort negatives ascending and positives descending, keeping zeros fixed. Keep each group in its original slots.",in:"One integer matrix A.",out:"Print the resulting matrix.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,t:[["A single cell belongs to one row and one column",`1 1
0`,"0"],["Equal entries occupy different positions",`1 3
2 2 1`,"2 2 1"],["Positive and negative values occur together",`2 3
3 -1 2
4 -2 0`,`4 -2 3
2 -1 0`],["One positive entry",`1 1
1`,"1"],["One negative entry",`1 1
-1`,"-1"],["All cells are zero",`2 2
0 0
0 0`,`0 0
0 0`],["Only one column, with no horizontal neighbors",`3 1
1
2
3`,`3
2
1`],["One descending row",`1 4
4 3 2 1`,"4 3 2 1"],["Symmetric mixed signs",`2 2
1 -2
-2 1`,`1 -2
-2 1`],["Several perfect numbers",`2 2
6 28
496 0`,`496 28
6 0`],["Two rows of primes",`2 3
2 3 5
7 11 13`,`13 11 7
5 3 2`],["All row, column and main diagonal sums match",`3 3
8 1 6
3 5 7
4 9 2`,`9 8 7
6 5 4
3 2 1`],["Both value limits occur in the matrix",`2 2
-10000 10000
10000 -10000`,`-10000 10000
10000 -10000`],["Every value is negative",`2 3
-4 -9 -2
-7 -1 -8`,`-9 -8 -7
-4 -2 -1`,"neg"],["Every value is the largest allowed",`2 3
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
3 -1 4 -1 5`,"5 -1 4 -1 3","one"],["A single column",`4 1
2
-7
1
-8`,`2
-8
1
-7`,"one"],["Everything on one line","2 3 3 -1 2 4 -2 0",`4 -2 3
2 -1 0`,"layout"],["One value on each line",`2
3
3
-1
2
4
-2
0`,`4 -2 3
2 -1 0`,"layout"],["Text where a number should be",`2 3
3 -1 2
4 -2 hello`,0,"bad"],["Almost a number",`2 3
3 -1 --4
4 -2 0`,0,"bad"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,411,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTY3LjUsMzEuMSwxNjIuMFs6InlwIixdNTE1MDgsNTYyMDIsMDQxNVs6InNwZXRzIiwiLnNldWxhdiBkbmEgc2VjYWxwIE4gdHNvbSB0YSBkbG9oIHN0c2lsIGVoVCAuc25vc2lyYXBtb2MgTiCCguJnb2wgTiB0dW9iYSBzZWthdCBtZWh0IGduaXRyb3MgO3NwZXRzIE4gc2VrYXQga2NhYiBtZWh0IGduaXR0dXAgZG5hIHR1byBzZWlydG5lIGVodCBnbmlrY2lQIC5zbGxlYyBmbyByZWJtdW4gZWh0IHNpIG4gt8IgbSA9IE4iOiJ5aHciLCIpTihPIjoiZWNhcHMiLCIpTiBnb2wgTihPIjoiZW1pdCIsIm5cKXdvcioodG5pcnAgICAgblw6YSBuaSB3b3Igcm9mblwpZXVyVD1ud29kICwwID4gdiA6diBhZGJtYWwoZXJlaHdfdHJvc25cKTAgPCB2IDp2IGFkYm1hbChlcmVod190cm9zblxuXG5cdiA9IF1qW11pW2EgICAgICAgIG5cOilzZXVsYXYgLHNlY2FscChwaXogbmkgdiAsKWogLGkoIHJvZiAgICBuXClud29kPWVzcmV2ZXIgLF1zZWNhbHAgbmkgaiAsaSByb2YgXWpbXWlbYVsoZGV0cm9zID0gc2V1bGF2ICAgIG5cXSldaltdaVthKHRzZXQgZmkgKW4oZWduYXIgbmkgaiByb2YgKW0oZWduYXIgbmkgaSByb2YgKWogLGkoWyA9IHNlY2FscCAgICBuXHNlY2FscCBud28gcmllaHQgbmkgLHRzZXQgZWh0IHNzYXAgdGFodCBzZWlydG5lIGVodCB5bG5vIHRyb3MgIyAgIDopZXNsYUY9bndvZCAsdHNldChlcmVod190cm9zIGZlZG5cblxuXF0pbShlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgPSBhblwpKV0yICsgbiAqIG06MlthdGFkICx0bmkocGFtKHRzaWwgPSBzbXVublwpXTFbYXRhZCh0bmkgLCldMFthdGFkKHRuaSA9IG4gLG1uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJzZWNhbHAgbndvIHN0aSBuaSBwdW9yZyBoY2FlIHRyb1MiOiJ0IntbOiJ0c2lsIns="},419:{x:"Sort evens ascending and odds descending. Keep each group in its original slots.",in:"One integer matrix A.",out:"Print the resulting matrix.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,t:[["A single cell belongs to one row and one column",`1 1
0`,"0"],["Equal entries occupy different positions",`1 3
2 2 1`,"2 2 1"],["Positive and negative values occur together",`2 3
3 -1 2
4 -2 0`,`3 -1 -2
0 2 4`],["One positive entry",`1 1
1`,"1"],["One negative entry",`1 1
-1`,"-1"],["All cells are zero",`2 2
0 0
0 0`,`0 0
0 0`],["Only one column, with no horizontal neighbors",`3 1
1
2
3`,`3
2
1`],["One descending row",`1 4
4 3 2 1`,"2 3 4 1"],["Symmetric mixed signs",`2 2
1 -2
-2 1`,`1 -2
-2 1`],["Several perfect numbers",`2 2
6 28
496 0`,`0 6
28 496`],["Two rows of primes",`2 3
2 3 5
7 11 13`,`2 13 11
7 5 3`],["All row, column and main diagonal sums match",`3 3
8 1 6
3 5 7
4 9 2`,`2 9 4
7 5 3
6 1 8`],["Both value limits occur in the matrix",`2 2
-10000 10000
10000 -10000`,`-10000 -10000
10000 10000`],["Every value is negative",`2 3
-4 -9 -2
-7 -1 -8`,`-8 -1 -4
-7 -9 -2`,"neg"],["Every value is the largest allowed",`2 3
10000 10000 10000
10000 10000 10000`,`10000 10000 10000
10000 10000 10000`,"max"],["Every value is the smallest allowed",`3 2
-10000 -10000
-10000 -10000
-10000 -10000`,`-10000 -10000
-10000 -10000
-10000 -10000`,"min"],["Largest and smallest values mixed",`2 3
10000 -10000 10000
-10000 10000 -10000`,`-10000 -10000 -10000
10000 10000 10000`,"max"],["A single cell",`1 1
-10000`,"-10000","one"],["A single row",`1 5
3 -1 4 -1 5`,"5 3 4 -1 -1","one"],["A single column",`4 1
2
-7
1
-8`,`-8
1
-7
2`,"one"],["Everything on one line","2 3 3 -1 2 4 -2 0",`3 -1 -2
0 2 4`,"layout"],["One value on each line",`2
3
3
-1
2
4
-2
0`,`3 -1 -2
0 2 4`,"layout"],["Text where a number should be",`2 3
3 -1 2
4 -2 ?`,0,"bad"],["Almost a number",`2 3
3 -1 5a
4 -2 0`,0,"bad"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,412,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTIyLjYsMjEuMSw3NTIuMFs6InlwIixdNTE1MDgsNTYyMDIsMDQxNVs6InNwZXRzIiwiLnNldWxhdiBkbmEgc2VjYWxwIE4gdHNvbSB0YSBkbG9oIHN0c2lsIGVoVCAuc25vc2lyYXBtb2MgTiCCguJnb2wgTiB0dW9iYSBzZWthdCBtZWh0IGduaXRyb3MgO3NwZXRzIE4gc2VrYXQga2NhYiBtZWh0IGduaXR0dXAgZG5hIHR1byBzZWlydG5lIGVodCBnbmlrY2lQIC5zbGxlYyBmbyByZWJtdW4gZWh0IHNpIG4gt8IgbSA9IE4iOiJ5aHciLCIpTihPIjoiZWNhcHMiLCIpTiBnb2wgTihPIjoiZW1pdCIsIm5cKXdvcioodG5pcnAgICAgblw6YSBuaSB3b3Igcm9mblwpZXVyVD1ud29kICwwID0hIDIgJSB2IDp2IGFkYm1hbChlcmVod190cm9zblwpMCA9PSAyICUgdiA6diBhZGJtYWwoZXJlaHdfdHJvc25cblxuXHYgPSBdaltdaVthICAgICAgICBuXDopc2V1bGF2ICxzZWNhbHAocGl6IG5pIHYgLClqICxpKCByb2YgICAgblwpbndvZD1lc3JldmVyICxdc2VjYWxwIG5pIGogLGkgcm9mIF1qW11pW2FbKGRldHJvcyA9IHNldWxhdiAgICBuXF0pXWpbXWlbYSh0c2V0IGZpICluKGVnbmFyIG5pIGogcm9mICltKGVnbmFyIG5pIGkgcm9mIClqICxpKFsgPSBzZWNhbHAgICAgblxzZWNhbHAgbndvIHJpZWh0IG5pICx0c2V0IGVodCBzc2FwIHRhaHQgc2VpcnRuZSBlaHQgeWxubyB0cm9zICMgICA6KWVzbGFGPW53b2QgLHRzZXQoZXJlaHdfdHJvcyBmZWRuXG5cblxdKW0oZWduYXIgbmkgaSByb2YgXW4gKiApMSArIGkoOm4gKiBpW3NtdW5bID0gYW5cKSldMiArIG4gKiBtOjJbYXRhZCAsdG5pKHBhbSh0c2lsID0gc211bm5cKV0xW2F0YWQodG5pICwpXTBbYXRhZCh0bmkgPSBuICxtblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwic2VjYWxwIG53byBzdGkgbmkgcHVvcmcgaGNhZSB0cm9TIjoidCJ7WzoidHNpbCJ7"},420:{x:"Sort all border values in ascending clockwise order. Leave all other cells fixed.",in:"One integer matrix A.",out:"Print the resulting matrix.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,t:[["A single cell belongs to one row and one column",`1 1
0`,"0"],["Equal entries occupy different positions",`1 3
3 1 3`,"1 3 3"],["Interior cell",`3 3
9 4 1
5 3 8
2 7 6`,`1 2 4
9 3 5
8 7 6`],["One positive entry",`1 1
1`,"1"],["One negative entry",`1 1
-1`,"-1"],["All cells are zero",`2 2
0 0
0 0`,`0 0
0 0`],["Only one column, with no horizontal neighbors",`3 1
1
2
3`,`1
2
3`],["One descending row",`1 4
4 3 2 1`,"1 2 3 4"],["Symmetric mixed signs",`2 2
1 -2
-2 1`,`-2 -2
1 1`],["Several perfect numbers",`2 2
6 28
496 0`,`0 6
496 28`],["Two rows of primes",`2 3
2 3 5
7 11 13`,`2 3 5
13 11 7`],["All row, column and main diagonal sums match",`3 3
8 1 6
3 5 7
4 9 2`,`1 2 3
9 5 4
8 7 6`],["Both value limits occur in the matrix",`2 2
-10000 10000
10000 -10000`,`-10000 -10000
10000 10000`],["Tied interior maxima and equal corners",`3 4
9 -2 9 0
-1 10 10 -1
9 1 0 9`,`-2 -1 -1 0
9 10 10 0
9 9 9 1`],["Every value is negative",`2 3
-4 -9 -2
-7 -1 -8`,`-9 -8 -7
-1 -2 -4`,"neg"],["Every value is the largest allowed",`2 3
10000 10000 10000
10000 10000 10000`,`10000 10000 10000
10000 10000 10000`,"max"],["Every value is the smallest allowed",`3 2
-10000 -10000
-10000 -10000
-10000 -10000`,`-10000 -10000
-10000 -10000
-10000 -10000`,"min"],["Largest and smallest values mixed",`2 3
10000 -10000 10000
-10000 10000 -10000`,`-10000 -10000 -10000
10000 10000 10000`,"max"],["A single cell",`1 1
-10000`,"-10000","one"],["A single row",`1 5
3 -1 4 -1 5`,"-1 -1 3 4 5","one"],["A single column",`4 1
2
-7
1
-8`,`-8
-7
1
2`,"one"],["Everything on one line","3 3 9 4 1 5 3 8 2 7 6",`1 2 4
9 3 5
8 7 6`,"layout"],["One value on each line",`3
3
9
4
1
5
3
8
2
7
6`,`1 2 4
9 3 5
8 7 6`,"layout"],["Text where a number should be",`3 3
9 4 1
5 3 8
2 7 five`,0,"bad"],["Almost a number",`3 3
9 4 1
2.0 3 8
2 7 6`,0,"bad"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,413,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTE5LjEsMTI0LjAsNTExLjBbOiJ5cCIsXTM5MjIxLDM0NjMsMzkxMVs6InNwZXRzIiwiLnNwZXRzIG4gt8IgbSBzZWthdCB4aXJ0YW0gZWh0IGduaXRuaXJwIDtzbm9zaXJhcG1vYyBiIIKC4mdvbCBiIHR1b2JhIHNla2F0IHNldWxhdiByaWVodCBnbml0cm9TIC42OTMgdHNvbSB0YSAsc2xsZWMgNCCSiOIgKW4gKyBtKDIgPSBiIHNhaCByZWRyb2IgZWhUIjoieWh3IiwiKWIoTyI6ImVjYXBzIiwiKW4gt8IgbSArIGIgZ29sIGIoTyI6ImVtaXQiLCJuXCl3b3IqKHRuaXJwICAgIG5cOmEgbmkgd29yIHJvZm5cdiA9IF1qW11pW2EgICAgblw6KXNldWxhdiAscmVkcm9iKHBpeiBuaSB2ICwpaiAsaSggcm9mblwpcmVkcm9iIG5pIGogLGkgcm9mIF1qW11pW2EoZGV0cm9zID0gc2V1bGF2blxuXF0pMS0gLDAgLDIgLSBtKGVnbmFyIG5pIGkgcm9mICkwICxpKFsgPSsgcmVkcm9iICAgIG5cOjEgPiBuIGZpblxdKTEtICwxLSAsMiAtIG4oZWduYXIgbmkgaiByb2YgKWogLDEgLSBtKFsgPSsgcmVkcm9iICAgIG5cOjEgPiBtIGZpblxdKW0gLDEoZWduYXIgbmkgaSByb2YgKTEgLSBuICxpKFsgKyBdKW4oZWduYXIgbmkgaiByb2YgKWogLDAoWyA9IHJlZHJvYm5cLnJlbnJvYyB0ZmVsIHBvdCBlaHQgbW9yZiAscmVkcm8gZXNpd2tjb2xjIG5pIHNsbGVjIHJlZHJvYiBlaFQgI25cblxdKW0oZWduYXIgbmkgaSByb2YgXW4gKiApMSArIGkoOm4gKiBpW3NtdW5bID0gYW5cKSldMiArIG4gKiBtOjJbYXRhZCAsdG5pKHBhbSh0c2lsID0gc211bm5cKV0xW2F0YWQodG5pICwpXTBbYXRhZCh0bmkgPSBuICxtblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwidHJvcyBuZWh0ICxyZWRybyBuaSBzbGxlYyByZWRyb2IgZWh0IHRzaUwiOiJ0IntbOiJ0c2lsIns="},421:{x:"Sort only positive border values in ascending clockwise order. Leave all other cells fixed.",in:"One integer matrix A.",out:"Print the resulting matrix.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,t:[["No entry is strictly positive",`1 1
0`,"0"],["Negative fixed",`1 3
2 -1 1`,"1 -1 2"],["Interior fixed",`3 3
3 0 2
-1 4 5
9 7 8`,`2 0 3
-1 4 5
9 8 7`],["One positive entry",`1 1
1`,"1"],["One negative entry",`1 1
-1`,"-1"],["All cells are zero",`2 2
0 0
0 0`,`0 0
0 0`],["Only one column, with no horizontal neighbors",`3 1
1
2
3`,`1
2
3`],["One descending row",`1 4
4 3 2 1`,"1 2 3 4"],["Symmetric mixed signs",`2 2
1 -2
-2 1`,`1 -2
-2 1`],["Several perfect numbers",`2 2
6 28
496 0`,`6 28
496 0`],["Two rows of primes",`2 3
2 3 5
7 11 13`,`2 3 5
13 11 7`],["All row, column and main diagonal sums match",`3 3
8 1 6
3 5 7
4 9 2`,`1 2 3
9 5 4
8 7 6`],["Both value limits occur in the matrix",`2 2
-10000 10000
10000 -10000`,`-10000 10000
10000 -10000`],["Tied interior maxima and equal corners",`3 4
9 -2 9 0
-1 10 10 -1
9 1 0 9`,`1 -2 9 0
-1 10 10 -1
9 9 0 9`],["Every value is negative",`2 3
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
-8`,`1
-7
2
-8`,"one"],["Everything on one line","3 3 3 0 2 -1 4 5 9 7 8",`2 0 3
-1 4 5
9 8 7`,"layout"],["One value on each line",`3
3
3
0
2
-1
4
5
9
7
8`,`2 0 3
-1 4 5
9 8 7`,"layout"],["Text where a number should be",`3 3
3 0 2
-1 4 5
9 7 abc`,0,"bad"],["Almost a number",`3 3
3 0 2
12x 4 5
9 7 8`,0,"bad"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,414,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTQ4LjEsMzE0LjAsNDExLjBbOiJ5cCIsXTQ3ODExLDYzNDMsMDExMVs6InNwZXRzIiwiLnNwZXRzIG4gt8IgbSBzZWthdCB4aXJ0YW0gZWh0IGduaXRuaXJwIDtzbm9zaXJhcG1vYyBiIIKC4mdvbCBiIHR1b2JhIHNla2F0IHNldWxhdiByaWVodCBnbml0cm9TIC42OTMgdHNvbSB0YSAsc2xsZWMgNCCSiOIgKW4gKyBtKDIgPSBiIHNhaCByZWRyb2IgZWhUIjoieWh3IiwiKWIoTyI6ImVjYXBzIiwiKW4gt8IgbSArIGIgZ29sIGIoTyI6ImVtaXQiLCJuXCl3b3IqKHRuaXJwICAgIG5cOmEgbmkgd29yIHJvZm5cdiA9IF1qW11pW2EgICAgblw6KXNldWxhdiAscmVkcm9iKHBpeiBuaSB2ICwpaiAsaSggcm9mblwpcmVkcm9iIG5pIGogLGkgcm9mIF1qW11pW2EoZGV0cm9zID0gc2V1bGF2blxldm9tIHNlbm8gZXZpdGlzb3AgZWh0IHlsbm8gIyAgIF0wID4gXWpbXWlbYSBmaSByZWRyb2IgbmkgaiAsaSByb2YgKWogLGkoWyA9IHJlZHJvYm5cblxdKTEtICwwICwyIC0gbShlZ25hciBuaSBpIHJvZiApMCAsaShbID0rIHJlZHJvYiAgICBuXDoxID4gbiBmaW5cXSkxLSAsMS0gLDIgLSBuKGVnbmFyIG5pIGogcm9mIClqICwxIC0gbShbID0rIHJlZHJvYiAgICBuXDoxID4gbSBmaW5cXSltICwxKGVnbmFyIG5pIGkgcm9mICkxIC0gbiAsaShbICsgXSluKGVnbmFyIG5pIGogcm9mIClqICwwKFsgPSByZWRyb2JuXC5yZW5yb2MgdGZlbCBwb3QgZWh0IG1vcmYgLHJlZHJvIGVzaXdrY29sYyBuaSBzbGxlYyByZWRyb2IgZWhUICNuXG5cXSltKGVnbmFyIG5pIGkgcm9mIF1uICogKTEgKyBpKDpuICogaVtzbXVuWyA9IGFuXCkpXTIgKyBuICogbToyW2F0YWQgLHRuaShwYW0odHNpbCA9IHNtdW5uXCldMVthdGFkKHRuaSAsKV0wW2F0YWQodG5pID0gbiAsbW5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInRyb3MgbmVodCAscmVkcm8gbmkgc2xsZWMgcmVkcm9iIGVodCB0c2lMIjoidCJ7WzoidHNpbCJ7"},422:{x:"Sort rows by increasing sum, retaining input order for ties.",in:"One integer matrix A.",out:"Print the resulting matrix.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,t:[["A single cell belongs to one row and one column",`1 1
0`,"0"],["Tied sums",`2 2
2 1
1 2`,`2 1
1 2`],["Negative entries",`3 2
3 2
1 0
-1 1`,`-1 1
1 0
3 2`],["One positive entry",`1 1
1`,"1"],["One negative entry",`1 1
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
-7 -1 -8`,`-7 -1 -8
-4 -9 -2`,"neg"],["Every value is the largest allowed",`2 3
10000 10000 10000
10000 10000 10000`,`10000 10000 10000
10000 10000 10000`,"max"],["Every value is the smallest allowed",`3 2
-10000 -10000
-10000 -10000
-10000 -10000`,`-10000 -10000
-10000 -10000
-10000 -10000`,"min"],["Largest and smallest values mixed",`2 3
10000 -10000 10000
-10000 10000 -10000`,`-10000 10000 -10000
10000 -10000 10000`,"max"],["A single cell",`1 1
-10000`,"-10000","one"],["A single row",`1 5
3 -1 4 -1 5`,"3 -1 4 -1 5","one"],["A single column",`4 1
2
-7
1
-8`,`-8
-7
1
2`,"one"],["Everything on one line","3 2 3 2 1 0 -1 1",`-1 1
1 0
3 2`,"layout"],["One value on each line",`3
2
3
2
1
0
-1
1`,`-1 1
1 0
3 2`,"layout"],["Text where a number should be",`3 2
3 2
1 0
-1 x`,0,"bad"],["Almost a number",`3 2
3 2
3.5 0
-1 1`,0,"bad"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,415,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTcwLjIsMzkzLjAsMTc5MC4wWzoieXAiLF03MDMwMiw3NTE1LDIzMzFbOiJzcGV0cyIsIi53b3IgaGNhZSByb2YgbXVzIGVubyBzcGVlayB0cm9zIGVoVCAuc25vc2lyYXBtb2MgbSCCguJnb2wgbSB0dW9iYSBzZWthdCBzbXVzIG0gZ25pdHJvcyA7bGxhIG5pIHNwZXRzIG4gt8IgbSAsZWNubyBwdSBkZWRkYSBzaSB3b3IgaGNhRSI6InlodyIsIiltKE8iOiJlY2FwcyIsIiluILfCIG0gKyBtIGdvbCBtKE8iOiJlbWl0Iiwiblwpd29yKih0bmlycCAgICBuXDphIG5pIHdvciByb2ZuXGVsYmF0cyBzaSB0cm9zIGVodCA6cmVkcm8gcmllaHQgcGVlayBzbXVzIGxhdXFlICMgICAgICAgICAgICAgICltdXM9eWVrKHRyb3MuYW5cblxdKW0oZWduYXIgbmkgaSByb2YgXW4gKiApMSArIGkoOm4gKiBpW3NtdW5bID0gYW5cKSldMiArIG4gKiBtOjJbYXRhZCAsdG5pKHBhbSh0c2lsID0gc211bm5cKV0xW2F0YWQodG5pICwpXTBbYXRhZCh0bmkgPSBuICxtblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwic211cyByaWVodCB5YiBzd29yIGVodCB0cm9TIjoidCJ7WzoidHNpbCJ7"},423:{x:"Place all entries in ascending order along a clockwise inward spiral, starting at the top left and moving right.",in:"One integer matrix A.",out:"Print the resulting matrix.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,t:[["A single cell belongs to one row and one column",`1 1
0`,"0"],["Equal entries occupy different positions",`1 3
3 1 3`,"1 3 3"],["Interior cell",`3 3
9 4 1
5 3 8
2 7 6`,`1 2 3
8 9 4
7 6 5`],["One positive entry",`1 1
1`,"1"],["One negative entry",`1 1
-1`,"-1"],["All cells are zero",`2 2
0 0
0 0`,`0 0
0 0`],["Only one column, with no horizontal neighbors",`3 1
1
2
3`,`1
2
3`],["One descending row",`1 4
4 3 2 1`,"1 2 3 4"],["Symmetric mixed signs",`2 2
1 -2
-2 1`,`-2 -2
1 1`],["Several perfect numbers",`2 2
6 28
496 0`,`0 6
496 28`],["Two rows of primes",`2 3
2 3 5
7 11 13`,`2 3 5
13 11 7`],["All row, column and main diagonal sums match",`3 3
8 1 6
3 5 7
4 9 2`,`1 2 3
8 9 4
7 6 5`],["Both value limits occur in the matrix",`2 2
-10000 10000
10000 -10000`,`-10000 -10000
10000 10000`],["Tied interior maxima and equal corners",`3 4
9 -2 9 0
-1 10 10 -1
9 1 0 9`,`-2 -1 -1 0
9 10 10 0
9 9 9 1`],["Every value is negative",`2 3
-4 -9 -2
-7 -1 -8`,`-9 -8 -7
-1 -2 -4`,"neg"],["Every value is the largest allowed",`2 3
10000 10000 10000
10000 10000 10000`,`10000 10000 10000
10000 10000 10000`,"max"],["Every value is the smallest allowed",`3 2
-10000 -10000
-10000 -10000
-10000 -10000`,`-10000 -10000
-10000 -10000
-10000 -10000`,"min"],["Largest and smallest values mixed",`2 3
10000 -10000 10000
-10000 10000 -10000`,`-10000 -10000 -10000
10000 10000 10000`,"max"],["A single cell",`1 1
-10000`,"-10000","one"],["A single row",`1 5
3 -1 4 -1 5`,"-1 -1 3 4 5","one"],["A single column",`4 1
2
-7
1
-8`,`-8
-7
1
2`,"one"],["Everything on one line","3 3 9 4 1 5 3 8 2 7 6",`1 2 3
8 9 4
7 6 5`,"layout"],["One value on each line",`3
3
9
4
1
5
3
8
2
7
6`,`1 2 3
8 9 4
7 6 5`,"layout"],["Text where a number should be",`3 3
9 4 1
5 3 8
2 7 two`,0,"bad"],["Almost a number",`3 3
9 4 1
1O 3 8
2 7 6`,0,"bad"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,416,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTcxLjUsNjQ5LjAsNzAyLjBbOiJ5cCIsXTE2NzA2LDY4MzUxLDA1OTNbOiJzcGV0cyIsIi5zZXVsYXYgTiBkbmEgc2VjYWxwIE4gZGxvaCBzdHNpbCBlaFQgLnNub3NpcmFwbW9jIE4ggoLiZ29sIE4gdHVvYmEgLGVtaXQgdHNvbSBlaHQgc2VrYXQgZ25pdHJvcyA7ZWNubyBsbGVjIGhjYWUgc3Rpc2l2IGtsYXcgZWhUIC5zbGxlYyBmbyByZWJtdW4gZWh0IHNpIG4gt8IgbSA9IE4iOiJ5aHciLCIpTihPIjoiZWNhcHMiLCIpTiBnb2wgTihPIjoiZW1pdCIsIm5cKXdvcioodG5pcnAgICAgblw6YSBuaSB3b3Igcm9mblx2ID0gXWpbXWlbYSAgICBuXDopc2V1bGF2ICxodGFwKHBpeiBuaSB2ICwpaiAsaSggcm9mblwxIC0gdGhnaXIgLDEgLSBtb3R0b2IgLDEgKyB0ZmVsICwxICsgcG90ID0gdGhnaXIgLG1vdHRvYiAsdGZlbCAscG90ICAgIG5cXSkxLSAscG90ICwxIC0gbW90dG9iKGVnbmFyIG5pIGkgcm9mICl0ZmVsICxpKFsgPSsgaHRhcCAgICAgICAgblw6dGhnaXIgPCB0ZmVsIGZpICAgIG5cXSkxLSAsMSAtIHRmZWwgLDEgLSB0aGdpcihlZ25hciBuaSBqIHJvZiApaiAsbW90dG9iKFsgPSsgaHRhcCAgICAgICAgblw6bW90dG9iIDwgcG90IGZpICAgIG5cXSkxICsgbW90dG9iICwxICsgcG90KGVnbmFyIG5pIGkgcm9mICl0aGdpciAsaShbID0rIGh0YXAgICAgblxdKTEgKyB0aGdpciAsdGZlbChlZ25hciBuaSBqIHJvZiApaiAscG90KFsgPSsgaHRhcCAgICBuXDp0aGdpciA9PCB0ZmVsIGRuYSBtb3R0b2IgPTwgcG90IGVsaWh3blxyZWRybyBsYXJpcHMgbmkgc2xsZWMgZWh0ICMgICAgICAgICAgICAgICAgICAgIF1bID0gaHRhcG5cMSAtIG4gLDEgLSBtICwwICwwID0gdGhnaXIgLG1vdHRvYiAsdGZlbCAscG90blwpd29yIG5pIHYgcm9mIGEgbmkgd29yIHJvZiB2KGRldHJvcyA9IHNldWxhdm5cblxdKW0oZWduYXIgbmkgaSByb2YgXW4gKiApMSArIGkoOm4gKiBpW3NtdW5bID0gYW5cKSldMiArIG4gKiBtOjJbYXRhZCAsdG5pKHBhbSh0c2lsID0gc211bm5cKV0xW2F0YWQodG5pICwpXTBbYXRhZCh0bmkgPSBuICxtblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwiZ25pciB5YiBnbmlyIGRudW9yYSBrbGFXIjoidCJ7WzoidHNpbCJ7"},424:{x:"Place sorted entries along alternating rows, starting left to right on row 1.",in:"One integer matrix A.",out:"Print the resulting matrix.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,t:[["A single cell belongs to one row and one column",`1 1
0`,"0"],["Equal entries occupy different positions",`1 3
3 1 3`,"1 3 3"],["Interior cell",`3 3
9 4 1
5 3 8
2 7 6`,`1 2 3
6 5 4
7 8 9`],["One positive entry",`1 1
1`,"1"],["One negative entry",`1 1
-1`,"-1"],["All cells are zero",`2 2
0 0
0 0`,`0 0
0 0`],["Only one column, with no horizontal neighbors",`3 1
1
2
3`,`1
2
3`],["One descending row",`1 4
4 3 2 1`,"1 2 3 4"],["Symmetric mixed signs",`2 2
1 -2
-2 1`,`-2 -2
1 1`],["Several perfect numbers",`2 2
6 28
496 0`,`0 6
496 28`],["Two rows of primes",`2 3
2 3 5
7 11 13`,`2 3 5
13 11 7`],["All row, column and main diagonal sums match",`3 3
8 1 6
3 5 7
4 9 2`,`1 2 3
6 5 4
7 8 9`],["Both value limits occur in the matrix",`2 2
-10000 10000
10000 -10000`,`-10000 -10000
10000 10000`],["Tied interior maxima and equal corners",`3 4
9 -2 9 0
-1 10 10 -1
9 1 0 9`,`-2 -1 -1 0
9 9 1 0
9 9 10 10`],["Every value is negative",`2 3
-4 -9 -2
-7 -1 -8`,`-9 -8 -7
-1 -2 -4`,"neg"],["Every value is the largest allowed",`2 3
10000 10000 10000
10000 10000 10000`,`10000 10000 10000
10000 10000 10000`,"max"],["Every value is the smallest allowed",`3 2
-10000 -10000
-10000 -10000
-10000 -10000`,`-10000 -10000
-10000 -10000
-10000 -10000`,"min"],["Largest and smallest values mixed",`2 3
10000 -10000 10000
-10000 10000 -10000`,`-10000 -10000 -10000
10000 10000 10000`,"max"],["A single cell",`1 1
-10000`,"-10000","one"],["A single row",`1 5
3 -1 4 -1 5`,"-1 -1 3 4 5","one"],["A single column",`4 1
2
-7
1
-8`,`-8
-7
1
2`,"one"],["Everything on one line","3 3 9 4 1 5 3 8 2 7 6",`1 2 3
6 5 4
7 8 9`,"layout"],["One value on each line",`3
3
9
4
1
5
3
8
2
7
6`,`1 2 3
6 5 4
7 8 9`,"layout"],["Text where a number should be",`3 3
9 4 1
5 3 8
2 7 hello`,0,"bad"],["Almost a number",`3 3
9 4 1
--4 3 8
2 7 6`,0,"bad"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,417,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTg3LjMsODA3LjAsMjQxLjBbOiJ5cCIsXTcwNTAzLDc1NzcsNzAwMls6InNwZXRzIiwiLnNyZWJtdW4gTiBzZGxvaCB0c2lsIGVoVCAuc3BldHMgTiBzZWthdCBzd29yIGVodCBnbmlucnV0IGRuYSBnbml0dHVjIDtzbm9zaXJhcG1vYyBOIIKC4mdvbCBOIHR1b2JhIHNla2F0IGduaXRyb1MgLnNsbGVjIGZvIHJlYm11biBlaHQgc2kgbiC3wiBtID0gTiI6InlodyIsIilOKE8iOiJlY2FwcyIsIilOIGdvbCBOKE8iOiJlbWl0IiwiblxzZHJhd2tjYWIgc251ciB3b3IgZG5vY2VzIHlyZXZlICMgICApKV0xLTo6W3dvciBlc2xlIDAgPT0gMiAlIGkgZmkgd29yKCoodG5pcnAgICAgblxdbiAqICkxICsgaSg6biAqIGlbc2V1bGF2ID0gd29yICAgIG5cOiltKGVnbmFyIG5pIGkgcm9mblwpd29yIG5pIHYgcm9mIGEgbmkgd29yIHJvZiB2KGRldHJvcyA9IHNldWxhdm5cblxdKW0oZWduYXIgbmkgaSByb2YgXW4gKiApMSArIGkoOm4gKiBpW3NtdW5bID0gYW5cKSldMiArIG4gKiBtOjJbYXRhZCAsdG5pKHBhbSh0c2lsID0gc211bm5cKV0xW2F0YWQodG5pICwpXTBbYXRhZCh0bmkgPSBuICxtblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwiZG51b3JhIHdvciBkbm9jZXMgeXJldmUgbnJ1dCBuZWh0ICx0cm9TIjoidCJ7WzoidHNpbCJ7"},425:{x:"List all negative entries in descending order.",in:"One decimal matrix A.",out:"Print the sorted list, or `EMPTY`.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(float, data[2:m * n + 2]))
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,real:1e-6,t:[["One zero entry",`1 1
0`,"EMPTY"],["No entry is zero or positive",`1 3
-1.5 -2 -1.5`,"-1.5 -1.5 -2"],["Positive and negative values occur together",`2 3
2.5 0 -1
1 -3.5 2.5`,"-1 -3.5"],["One positive entry",`1 1
1`,"EMPTY"],["One negative entry",`1 1
-1`,"-1"],["All cells are zero",`2 2
0 0
0 0`,"EMPTY"],["Only one column, with no horizontal neighbors",`3 1
1
2
3`,"EMPTY"],["One descending row",`1 4
4 3 2 1`,"EMPTY"],["Symmetric mixed signs",`2 2
1 -2
-2 1`,"-2 -2"],["Includes 0.5 and −0.5",`2 2
0.5 -0.5
1.49 -1.51`,"-0.5 -1.51"],["Two rows of primes",`2 3
2 3 5
7 11 13`,"EMPTY"],["All row, column and main diagonal sums match",`3 3
8 1 6
3 5 7
4 9 2`,"EMPTY"],["Both value limits occur in the matrix",`2 2
-10000 10000
10000 -10000`,"-10000 -10000"],["Every value is negative",`2 3
-4 -9 -2
-7.5 -1 -8`,"-1 -2 -4 -7.5 -8 -9","neg"],["Every value is the largest allowed",`2 3
10000 10000 10000
10000 10000 10000`,"EMPTY","max"],["Every value is the smallest allowed",`3 2
-10000 -10000
-10000 -10000
-10000 -10000`,"-10000 -10000 -10000 -10000 -10000 -10000","min"],["Largest and smallest values mixed",`2 3
10000 -10000 10000
-10000 10000 -10000`,"-10000 -10000 -10000","max"],["Values very close to zero",`2 2
0.01 -0.01
0 0.02`,"-0.01","min"],["A single cell",`1 1
-10000`,"-10000","one"],["A single row",`1 5
3 -1 4 -1 5`,"-1 -1","one"],["A single column",`4 1
2
-7
1
-8`,"-7 -8","one"],["Everything on one line","2 3 2.5 0 -1 1 -3.5 2.5","-1 -3.5","layout"],["One value on each line",`2
3
2.5
0
-1
1
-3.5
2.5`,"-1 -3.5","layout"],["Text where a number should be",`2 3
2.5 0 -1
1 -3.5 ?`,0,"bad"],["Almost a number",`2 3
2.5 0 3.5a
1 -3.5 2.5`,0,"bad"]],big:{tpl:`{n} {n}
⟦d,{nn},-10000,10000,418,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTQ3LjMsNzYuMCw3NTEuMFs6InlwIixdNzAyMDIsNzAxNSw3MDMxWzoic3BldHMiLCIuc3JlYm11biBOIHRzb20gdGEgc2Rsb2ggdHNpbCBlaFQgLnNub3NpcmFwbW9jIE4ggoLiZ29sIE4gdHVvYmEgc2VrYXQgbWVodCBnbml0cm9zIGRuYSAsc2VpcnRuZSBlaHQgc3RjZWxsb2Mgc3NhcCBlbk8gLnNsbGVjIGZvIHJlYm11biBlaHQgc2kgbiC3wiBtID0gTiI6InlodyIsIilOKE8iOiJlY2FwcyIsIilOIGdvbCBOKE8iOiJlbWl0IiwiblwpKV0iXFlUUE1FIlxbIHJvIGRudW9mKCoodG5pcnBuXClldXJUPWVzcmV2ZXIgLF0wIDwgdiBmaSB3b3IgbmkgdiByb2YgYSBuaSB3b3Igcm9mIHZbKGRldHJvcyA9IGRudW9mblxuXF0pbShlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgPSBhblwpKV0yICsgbiAqIG06MlthdGFkICx0YW9sZihwYW0odHNpbCA9IHNtdW5uXCldMVthdGFkKHRuaSAsKV0wW2F0YWQodG5pID0gbiAsbW5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInRyb3MgbmVodCAsbWVodCB0Y2VsbG9DIjoidCJ7WzoidHNpbCJ7"},426:{x:"Build B with bᵢⱼ = ∣aᵢⱼ∣.",in:"One decimal matrix A.",out:"Print the resulting matrix.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(float, data[2:m * n + 2]))
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,real:1e-6,t:[["One zero entry",`1 1
0`,"0"],["No entry is zero or positive",`1 3
-1.5 -2 -1.5`,"1.5 2 1.5"],["Positive and negative values occur together",`2 3
2.5 0 -1
1 -3.5 2.5`,`2.5 0 1
1 3.5 2.5`],["One positive entry",`1 1
1`,"1"],["One negative entry",`1 1
-1`,"1"],["All cells are zero",`2 2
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
-2 1`,`1 2
2 1`],["Includes 0.5 and −0.5",`2 2
0.5 -0.5
1.49 -1.51`,`0.5 0.5
1.49 1.51`],["Two rows of primes",`2 3
2 3 5
7 11 13`,`2 3 5
7 11 13`],["All row, column and main diagonal sums match",`3 3
8 1 6
3 5 7
4 9 2`,`8 1 6
3 5 7
4 9 2`],["Both value limits occur in the matrix",`2 2
-10000 10000
10000 -10000`,`10000 10000
10000 10000`],["Every value is negative",`2 3
-4 -9 -2
-7.5 -1 -8`,`4 9 2
7.5 1 8`,"neg"],["Every value is the largest allowed",`2 3
10000 10000 10000
10000 10000 10000`,`10000 10000 10000
10000 10000 10000`,"max"],["Every value is the smallest allowed",`3 2
-10000 -10000
-10000 -10000
-10000 -10000`,`10000 10000
10000 10000
10000 10000`,"min"],["Largest and smallest values mixed",`2 3
10000 -10000 10000
-10000 10000 -10000`,`10000 10000 10000
10000 10000 10000`,"max"],["Values very close to zero",`2 2
0.01 -0.01
0 0.02`,`0.01 0.01
0 0.02`,"min"],["A single cell",`1 1
-10000`,"10000","one"],["A single row",`1 5
3 -1 4 -1 5`,"3 1 4 1 5","one"],["A single column",`4 1
2
-7
1
-8`,`2
7
1
8`,"one"],["Everything on one line","2 3 2.5 0 -1 1 -3.5 2.5",`2.5 0 1
1 3.5 2.5`,"layout"],["One value on each line",`2
3
2.5
0
-1
1
-3.5
2.5`,`2.5 0 1
1 3.5 2.5`,"layout"],["Text where a number should be",`2 3
2.5 0 -1
1 -3.5 ten`,0,"bad"],["Almost a number",`2 3
2.5 0 0.5.
1 -3.5 2.5`,0,"bad"]],big:{tpl:`{n} {n}
⟦d,{nn},-10000,10000,419,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTM0LjUsODQ5LjAsOTMyLjBbOiJ5cCIsXTcwNDAyLDcwMjUsNzUzMVs6InNwZXRzIiwiLnNyZWJtdW4gbiC3wiBtIHNkbG9oIHhpcnRhbSB3ZW4gZWhUIC5oY2FlIHJvZiBzbm9pdGFyZXBvIGZvIHJlYm11biBkZXhpZiBhIGh0aXcgLGVjbm8gc2xsZWMgbiC3wiBtIGVodCBmbyBoY2FlIHN0aXNpdiB0SSI6InlodyIsIiluILfCIG0oTyI6ImVjYXBzIiwiKW4gt8IgbShPIjoiZW1pdCIsIm5cKXdvcioodG5pcnAgICAgblw6YiBuaSB3b3Igcm9mblxdYSBuaSB3b3Igcm9mIF13b3IgbmkgdiByb2YgKXYoc2JhW1sgPSBiblxuXF0pbShlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgPSBhblwpKV0yICsgbiAqIG06MlthdGFkICx0YW9sZihwYW0odHNpbCA9IHNtdW5uXCldMVthdGFkKHRuaSAsKV0wW2F0YWQodG5pID0gbiAsbW5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsIndvciB5YiB3b3IgeGlydGFtIHdlbiBlaHQgZGxpdUIiOiJ0IntbOiJ0c2lsIns="},427:{x:"Set bᵢⱼ to the largest entry in row i or column j of A.",in:"One integer matrix A.",out:"Print the resulting matrix.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,t:[["A single cell belongs to one row and one column",`1 1
0`,"0"],["Only one row, with no cells above or below",`1 3
3 1 -2`,"3 3 3"],["The row and column counts differ",`2 3
2 -3 2
0 4 -1`,`2 4 2
4 4 4`],["One positive entry",`1 1
1`,"1"],["One negative entry",`1 1
-1`,"-1"],["All cells are zero",`2 2
0 0
0 0`,`0 0
0 0`],["Only one column, with no horizontal neighbors",`3 1
1
2
3`,`3
3
3`],["One descending row",`1 4
4 3 2 1`,"4 4 4 4"],["Symmetric mixed signs",`2 2
1 -2
-2 1`,`1 1
1 1`],["Several perfect numbers",`2 2
6 28
496 0`,`496 28
496 496`],["Two rows of primes",`2 3
2 3 5
7 11 13`,`7 11 13
13 13 13`],["All row, column and main diagonal sums match",`3 3
8 1 6
3 5 7
4 9 2`,`8 9 8
8 9 7
9 9 9`],["Both value limits occur in the matrix",`2 2
-10000 10000
10000 -10000`,`10000 10000
10000 10000`],["Tied interior maxima and equal corners",`3 4
9 -2 9 0
-1 10 10 -1
9 1 0 9`,`9 10 10 9
10 10 10 10
9 10 10 9`],["Every value is negative",`2 3
-4 -9 -2
-7 -1 -8`,`-2 -1 -2
-1 -1 -1`,"neg"],["Every value is the largest allowed",`2 3
10000 10000 10000
10000 10000 10000`,`10000 10000 10000
10000 10000 10000`,"max"],["Every value is the smallest allowed",`3 2
-10000 -10000
-10000 -10000
-10000 -10000`,`-10000 -10000
-10000 -10000
-10000 -10000`,"min"],["Largest and smallest values mixed",`2 3
10000 -10000 10000
-10000 10000 -10000`,`10000 10000 10000
10000 10000 10000`,"max"],["A single cell",`1 1
-10000`,"-10000","one"],["A single row",`1 5
3 -1 4 -1 5`,"5 5 5 5 5","one"],["A single column",`4 1
2
-7
1
-8`,`2
2
2
2`,"one"],["Everything on one line","2 3 2 -3 2 0 4 -1",`2 4 2
4 4 4`,"layout"],["One value on each line",`2
3
2
-3
2
0
4
-1`,`2 4 2
4 4 4`,"layout"],["Text where a number should be",`2 3
2 -3 2
0 4 abc`,0,"bad"],["Almost a number",`2 3
2 -3 12x
0 4 -1`,0,"bad"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,420,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTk1LjMsMjA3LjAsODcxLjBbOiJ5cCIsXTgwNTAyLDg1MjUsMzgzMVs6InNwZXRzIiwiLnNyZWJtdW4gbiArIG0gZGxvaCBzdHNpbCBvd3QgZWhUIC4pKW4gKyBtKCC3wiBuILfCIG0oTyBla2F0IGRsdW93IGxsZWMgeXJldmUgcm9mIG5tdWxvYyBhIGRuYSB3b3IgYSBnbmloY3JhZVMgLm5vc2lyYXBtb2MgZW5vIHNkZWVuIGxsZWMgaGNhZSBuZWh0IDtzcGV0cyBuILfCIG0gt8IgMiBzZWthdCBhbWl4YW0gZWh0IGduaWRuaUYiOiJ5aHciLCIpbiArIG0oTyI6ImVjYXBzIiwiKW4gt8IgbShPIjoiZW1pdCIsIm5cKV0pbihlZ25hciBuaSBqIHJvZiApXWpbeGFtX2xvYyAsXWlbeGFtX3dvcih4YW1bKih0bmlycCAgICBuXDopbShlZ25hciBuaSBpIHJvZm5cc25tdWxvYyBlaHQgc2V2aWcgKWEqKHBpeiAjICAgXSlhKihwaXogbmkgbm11bG9jIHJvZiApbm11bG9jKHhhbVsgPSB4YW1fbG9jblxdYSBuaSB3b3Igcm9mICl3b3IoeGFtWyA9IHhhbV93b3JuXG5cXSltKGVnbmFyIG5pIGkgcm9mIF1uICogKTEgKyBpKDpuICogaVtzbXVuWyA9IGFuXCkpXTIgKyBuICogbToyW2F0YWQgLHRuaShwYW0odHNpbCA9IHNtdW5uXCldMVthdGFkKHRuaSAsKV0wW2F0YWQodG5pID0gbiAsbW5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInRzcmlmIG11bWl4YW0gbm11bG9jIGRuYSB3b3IgaGNhZSBkbmlGIjoidCJ7WzoidHNpbCJ7"},428:{x:"Set bᵢⱼ to the number of positive neighbors of cell (i, j).",in:"One integer matrix A.",out:"Print the resulting matrix.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,t:[["An isolated cell has no neighbors",`1 1
0`,"0"],["Plateau",`1 3
1 1 1`,"1 2 1"],["Unequal neighbors",`3 3
1 2 1
0 -1 0
3 3 1`,`1 2 1
4 6 4
1 2 1`],["One positive entry",`1 1
1`,"0"],["One negative entry",`1 1
-1`,"0"],["All cells are zero",`2 2
0 0
0 0`,`0 0
0 0`],["Only one column, with no horizontal neighbors",`3 1
1
2
3`,`1
2
1`],["One descending row",`1 4
4 3 2 1`,"1 2 2 1"],["Symmetric mixed signs",`2 2
1 -2
-2 1`,`1 2
2 1`],["Several perfect numbers",`2 2
6 28
496 0`,`2 2
2 3`],["Two rows of primes",`2 3
2 3 5
7 11 13`,`3 5 3
3 5 3`],["All row, column and main diagonal sums match",`3 3
8 1 6
3 5 7
4 9 2`,`3 5 3
5 8 5
3 5 3`],["Both value limits occur in the matrix",`2 2
-10000 10000
10000 -10000`,`2 1
1 2`],["Tied interior maxima and equal corners",`3 4
9 -2 9 0
-1 10 10 -1
9 1 0 9`,`1 4 2 2
4 5 4 3
2 3 4 1`],["Every value is negative",`2 3
-4 -9 -2
-7 -1 -8`,`0 0 0
0 0 0`,"neg"],["Every value is the largest allowed",`2 3
10000 10000 10000
10000 10000 10000`,`3 5 3
3 5 3`,"max"],["Every value is the smallest allowed",`3 2
-10000 -10000
-10000 -10000
-10000 -10000`,`0 0
0 0
0 0`,"min"],["Largest and smallest values mixed",`2 3
10000 -10000 10000
-10000 10000 -10000`,`1 3 1
2 2 2`,"max"],["A single cell",`1 1
-10000`,"0","one"],["A single row",`1 5
3 -1 4 -1 5`,"0 2 0 2 0","one"],["A single column",`4 1
2
-7
1
-8`,`0
2
0
1`,"one"],["Everything on one line","3 3 1 2 1 0 -1 0 3 3 1",`1 2 1
4 6 4
1 2 1`,"layout"],["One value on each line",`3
3
1
2
1
0
-1
0
3
3
1`,`1 2 1
4 6 4
1 2 1`,"layout"],["Text where a number should be",`3 3
1 2 1
0 -1 0
3 3 x`,0,"bad"],["Almost a number",`3 3
1 2 1
3.5 -1 0
3 3 1`,0,"bad"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,421,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTcuNDIsMS41LDUxLjFbOiJ5cCIsXTM0MzY2Miw3MjM2NiwyODE2MVs6InNwZXRzIiwiLmVtaXQgYSB0YSB3b3IgZW5vIHNkbGl1YiB0SSAuc3J1b2JoZ2llbiA4IHRzb20gdGEgc3RpIHRhIHNrb29sIGRuYSBlY25vIHNsbGVjIG4gt8IgbSBlaHQgZm8gaGNhZSBzdGlzaXYgdEkiOiJ5aHciLCIpbihPIjoiZWNhcHMiLCIpbiC3wiBtKE8iOiJlbWl0IiwiblwpXSluKGVnbmFyIG5pIGogcm9mICkwID4gdiBmaSApaiAsaShkbnVvcmEgbmkgdiByb2YgMShtdXNbKih0bmlycCAgICBuXDopbShlZ25hciBuaSBpIHJvZm5cblxuXF0paiAsaSggPSEgKXkgLHgoIGZpICkpbiAsMiArIGoobmltICwpMCAsMSAtIGooeGFtKGVnbmFyIG5pIHkgcm9mICAgICAgICAgICAgblwpKW0gLDIgKyBpKG5pbSAsKTAgLDEgLSBpKHhhbShlZ25hciBuaSB4IHJvZiBdeVtdeFthWyBucnV0ZXIgICAgblxsbGVjIGEgZm8gc3J1b2JoZ2llbiA4IG90IHB1IGVodCBmbyBzZXVsYXYgZWh0ICMgICAgICAgICAgICA6KWogLGkoZG51b3JhIGZlZG5cblxuXF0pbShlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgPSBhblwpKV0yICsgbiAqIG06MlthdGFkICx0bmkocGFtKHRzaWwgPSBzbXVublwpXTFbYXRhZCh0bmkgLCldMFthdGFkKHRuaSA9IG4gLG1uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJsbGVjIGhjYWUgZm8gc3J1b2JoZ2llbiBlaHQgdGEga29vTCI6InQie1s6InRzaWwiew=="}};
