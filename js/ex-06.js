EX_BODY[6]={311:{x:"Read the matrix in row order.",in:"One integer matrix A.",out:"Print the rows unchanged.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
if not (1 <= m <= 100 and 1 <= n <= 100 and len(nums) == m * n):
    raise ValueError("the size is wrong")
if min(nums) < -10**4 or max(nums) > 10**4:
    raise ValueError("a number is out of range")
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,t:[["A single cell belongs to one row and one column",`1 1
0`,"0","zero"],["Only one row, with no cells above or below",`1 3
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
-8`,"one"],["Negative values, zeros and positive values",`2 3
-4 7 0
0 3 -2`,`-4 7 0
0 3 -2`,"neg"],["Only zeros",`2 3
0 0 0
0 0 0`,`0 0 0
0 0 0`,"zero"],["A row and a column of zeros",`2 3
5 0 -2
0 0 0`,`5 0 -2
0 0 0`,"zero"],["Everything on one line","2 3 2 -3 2 0 4 -1",`2 -3 2
0 4 -1`,"layout"],["One value on each line",`2
3
2
-3
2
0
4
-1`,`2 -3 2
0 4 -1`,"layout"],["The same numbers, written in unusual ways",`+2 003
+02 -03 002
+0 +4 -1`,`2 -3 2
0 4 -1`,"odd"],["Text where a number should be",`2 3
2 -3 2
0 4 ?`,0,"bad"],["Almost a number",`2 3
2 -3 5a
0 4 -1`,0,"bad"],["A number just below the limits",`2 3
-10001 -3 2
0 4 -1`,0,"out"],["A number just above the limits",`2 3
2 -3 2
0 4 10001`,0,"out"],["A matrix without rows","0 3",0,"out"],["A matrix without columns","3 0",0,"out"],["A negative number of rows","-2 3",0,"out"],["A negative number of columns","3 -2",0,"out"],["One row more than the limits allow",`101 1
⟦i,101,1,9,304,1⟧`,0,"out"],["One column more than the limits allow",`1 101
⟦i,101,1,9,304⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`2 3
2 -3 2
0 4`,0,"miss"],["A number with 31 digits",`2 3
2 -3 2
0 4 1000000000000000000000000000000`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000 3
2 -3 2
0 4 -1`,0,"over"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,304,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTI3LjEsMTQuMCwzMDEuMFs6InlwIixdODAzMDQsODUxMDEsMzg1Mls6InNwZXRzIiwiLmxsYSBtZWh0IHNkbG9oIHN3b3IgZm8gdHNpbCBlaFQgLnNsbGVjIG4gt8IgbSBlaHQgZm8gaGNhZSByb2YgcGV0cyBlbm8gZWthdCBnbml0bmlycCBkbmEgZ25pZGFlUiI6InlodyIsIiluILfCIG0oTyI6ImVjYXBzIiwiKW4gt8IgbShPIjoiZW1pdCIsIm5cKXdvcioodG5pcnAgICAgblw6YSBuaSB3b3Igcm9mblxuXF0pbShlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgPSBhblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjQqKjAxID4gKXNtdW4oeGFtIHJvIDQqKjAxLSA8IClzbXVuKG5pbSBmaW5cKSJcZ25vcncgc2kgZXppcyBlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiluICogbSA9PSApc211bihuZWwgZG5hIDAwMSA9PCBuID08IDEgZG5hIDAwMSA9PCBtID08IDEoIHRvbiBmaW5cKSldMiArIG4gKiBtOjJbYXRhZCAsdG5pKHBhbSh0c2lsID0gc211bm5cKV0xW2F0YWQodG5pICwpXTBbYXRhZCh0bmkgPSBuICxtblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwidHNpbCBhIG5pIHN3b3IgZWh0IGVyb3RTIjoidCJ7WzoidHNpbCJ7"},312:{x:"Read the matrix in row order.",in:"One decimal matrix A.",out:"Print the rows unchanged.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(float, data[2:m * n + 2]))
if not (1 <= m <= 100 and 1 <= n <= 100 and len(nums) == m * n):
    raise ValueError("the size is wrong")
if not all(-10**4 <= v <= 10**4 for v in nums):
    raise ValueError("a number is out of range")
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,real:1e-6,t:[["One zero entry",`1 1
0`,"0","zero"],["No entry is zero or positive",`1 3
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
-8`,"one"],["Negative values, zeros and positive values",`2 3
-4.5 7.5 0
0 3.5 -2.5`,`-4.5 7.5 0
0 3.5 -2.5`,"neg"],["Only zeros",`2 3
0 0 0
0 0 0`,`0 0 0
0 0 0`,"zero"],["A row and a column of zeros",`2 3
5.5 0 -2.5
0 0 0`,`5.5 0 -2.5
0 0 0`,"zero"],["Everything on one line","2 3 2.5 0 -1 1 -3.5 2.5",`2.5 0 -1
1 -3.5 2.5`,"layout"],["One value on each line",`2
3
2.5
0
-1
1
-3.5
2.5`,`2.5 0 -1
1 -3.5 2.5`,"layout"],["The same numbers, written in unusual ways",`+2 003
2.500 +.0 -1.
+1. -3.5 2.5`,`2.5 0 -1
1 -3.5 2.5`,"odd"],["Text where a number should be",`2 3
2.5 0 -1
1 -3.5 ten`,0,"bad"],["Almost a number",`2 3
2.5 0 0.5.
1 -3.5 2.5`,0,"bad"],["A number just below the limits",`2 3
-10000.01 0 -1
1 -3.5 2.5`,0,"out"],["A number just above the limits",`2 3
2.5 0 -1
1 -3.5 10000.01`,0,"out"],["A matrix without rows","0 3",0,"out"],["A matrix without columns","3 0",0,"out"],["A negative number of rows","-2 3",0,"out"],["A negative number of columns","3 -2",0,"out"],["One row more than the limits allow",`101 1
⟦i,101,1,9,305,1⟧`,0,"out"],["One column more than the limits allow",`1 101
⟦i,101,1,9,305⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`2 3
2.5 0 -1
1 -3.5`,0,"miss"],["A number too large for a float",`2 3
2.5 0 -1
1 -3.5 1e400`,0,"over"],["nan, which stands for “not a number”",`2 3
2.5 0 -1
1 -3.5 nan`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000 3
2.5 0 -1
1 -3.5 2.5`,0,"over"]],big:{tpl:`{n} {n}
⟦d,{nn},-10000,10000,305,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTY2LjUsMTAuMSw0NTIuMFs6InlwIixdODAzMDQsODUxMDEsMzg1Mls6InNwZXRzIiwiLmxsYSBtZWh0IHNkbG9oIHN3b3IgZm8gdHNpbCBlaFQgLnNsbGVjIG4gt8IgbSBlaHQgZm8gaGNhZSByb2YgcGV0cyBlbm8gZWthdCBnbml0bmlycCBkbmEgZ25pZGFlUiI6InlodyIsIiluILfCIG0oTyI6ImVjYXBzIiwiKW4gt8IgbShPIjoiZW1pdCIsIm5cKXdvcioodG5pcnAgICAgblw6YSBuaSB3b3Igcm9mblxuXF0pbShlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgPSBhblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOilzbXVuIG5pIHYgcm9mIDQqKjAxID08IHYgPTwgNCoqMDEtKGxsYSB0b24gZmluXCkiXGdub3J3IHNpIGV6aXMgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiAqIG0gPT0gKXNtdW4obmVsIGRuYSAwMDEgPTwgbiA9PCAxIGRuYSAwMDEgPTwgbSA9PCAxKCB0b24gZmluXCkpXTIgKyBuICogbToyW2F0YWQgLHRhb2xmKHBhbSh0c2lsID0gc211bm5cKV0xW2F0YWQodG5pICwpXTBbYXRhZCh0bmkgPSBuICxtblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwidHNpbCBhIG5pIHN3b3IgZWh0IGVyb3RTIjoidCJ7WzoidHNpbCJ7"},313:{x:"Write the matrix in row order.",in:"One integer matrix A.",out:"Print the rows unchanged.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
if not (1 <= m <= 100 and 1 <= n <= 100 and len(nums) == m * n):
    raise ValueError("the size is wrong")
if min(nums) < -10**4 or max(nums) > 10**4:
    raise ValueError("a number is out of range")
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,t:[["A single cell belongs to one row and one column",`1 1
0`,"0","zero"],["Only one row, with no cells above or below",`1 3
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
-8`,"one"],["Negative values, zeros and positive values",`2 3
-4 7 0
0 3 -2`,`-4 7 0
0 3 -2`,"neg"],["Only zeros",`2 3
0 0 0
0 0 0`,`0 0 0
0 0 0`,"zero"],["A row and a column of zeros",`2 3
5 0 -2
0 0 0`,`5 0 -2
0 0 0`,"zero"],["Everything on one line","2 3 2 -3 2 0 4 -1",`2 -3 2
0 4 -1`,"layout"],["One value on each line",`2
3
2
-3
2
0
4
-1`,`2 -3 2
0 4 -1`,"layout"],["The same numbers, written in unusual ways",`+2 003
+02 -03 002
+0 +4 -1`,`2 -3 2
0 4 -1`,"odd"],["Text where a number should be",`2 3
2 -3 2
0 4 abc`,0,"bad"],["Almost a number",`2 3
2 -3 12x
0 4 -1`,0,"bad"],["A number just below the limits",`2 3
-10001 -3 2
0 4 -1`,0,"out"],["A number just above the limits",`2 3
2 -3 2
0 4 10001`,0,"out"],["A matrix without rows","0 3",0,"out"],["A matrix without columns","3 0",0,"out"],["A negative number of rows","-2 3",0,"out"],["A negative number of columns","3 -2",0,"out"],["One row more than the limits allow",`101 1
⟦i,101,1,9,306,1⟧`,0,"out"],["One column more than the limits allow",`1 101
⟦i,101,1,9,306⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`2 3
2 -3 2
0 4`,0,"miss"],["A number with 31 digits",`2 3
2 -3 2
0 4 1000000000000000000000000000000`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000 3
2 -3 2
0 4 -1`,0,"over"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,306,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTc2LjEsMTA0LjAsMTAxLjBbOiJ5cCIsXTgwMzA0LDg1MTAxLDM4NTJbOiJzcGV0cyIsIi5sbGEgbWVodCBzZGxvaCBzd29yIGZvIHRzaWwgZWhUIC5zbGxlYyBuILfCIG0gZWh0IGZvIGhjYWUgcm9mIHBldHMgZW5vIGVrYXQgZ25pdG5pcnAgZG5hIGduaWRhZVIiOiJ5aHciLCIpbiC3wiBtKE8iOiJlY2FwcyIsIiluILfCIG0oTyI6ImVtaXQiLCJuXCl3b3IqKHRuaXJwICAgIG5cOmEgbmkgd29yIHJvZm5cblxdKW0oZWduYXIgbmkgaSByb2YgXW4gKiApMSArIGkoOm4gKiBpW3NtdW5bID0gYW5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDo0KiowMSA+IClzbXVuKHhhbSBybyA0KiowMS0gPCApc211bihuaW0gZmluXCkiXGdub3J3IHNpIGV6aXMgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiAqIG0gPT0gKXNtdW4obmVsIGRuYSAwMDEgPTwgbiA9PCAxIGRuYSAwMDEgPTwgbSA9PCAxKCB0b24gZmluXCkpXTIgKyBuICogbToyW2F0YWQgLHRuaShwYW0odHNpbCA9IHNtdW5uXCldMVthdGFkKHRuaSAsKV0wW2F0YWQodG5pID0gbiAsbW5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInRzaWwgYSBuaSBzd29yIGVodCBlcm90UyI6InQie1s6InRzaWwiew=="},314:{x:"Write the matrix in row order.",in:"One decimal matrix A.",out:"Print the rows unchanged.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(float, data[2:m * n + 2]))
if not (1 <= m <= 100 and 1 <= n <= 100 and len(nums) == m * n):
    raise ValueError("the size is wrong")
if not all(-10**4 <= v <= 10**4 for v in nums):
    raise ValueError("a number is out of range")
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,real:1e-6,t:[["One zero entry",`1 1
0`,"0","zero"],["No entry is zero or positive",`1 3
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
-8`,"one"],["Negative values, zeros and positive values",`2 3
-4.5 7.5 0
0 3.5 -2.5`,`-4.5 7.5 0
0 3.5 -2.5`,"neg"],["Only zeros",`2 3
0 0 0
0 0 0`,`0 0 0
0 0 0`,"zero"],["A row and a column of zeros",`2 3
5.5 0 -2.5
0 0 0`,`5.5 0 -2.5
0 0 0`,"zero"],["Everything on one line","2 3 2.5 0 -1 1 -3.5 2.5",`2.5 0 -1
1 -3.5 2.5`,"layout"],["One value on each line",`2
3
2.5
0
-1
1
-3.5
2.5`,`2.5 0 -1
1 -3.5 2.5`,"layout"],["The same numbers, written in unusual ways",`+2 003
2.500 +.0 -1.
+1. -3.5 2.5`,`2.5 0 -1
1 -3.5 2.5`,"odd"],["Text where a number should be",`2 3
2.5 0 -1
1 -3.5 x`,0,"bad"],["Almost a number",`2 3
2.5 0 2,5
1 -3.5 2.5`,0,"bad"],["A number just below the limits",`2 3
-10000.01 0 -1
1 -3.5 2.5`,0,"out"],["A number just above the limits",`2 3
2.5 0 -1
1 -3.5 10000.01`,0,"out"],["A matrix without rows","0 3",0,"out"],["A matrix without columns","3 0",0,"out"],["A negative number of rows","-2 3",0,"out"],["A negative number of columns","3 -2",0,"out"],["One row more than the limits allow",`101 1
⟦i,101,1,9,307,1⟧`,0,"out"],["One column more than the limits allow",`1 101
⟦i,101,1,9,307⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`2 3
2.5 0 -1
1 -3.5`,0,"miss"],["A number too large for a float",`2 3
2.5 0 -1
1 -3.5 1e400`,0,"over"],["nan, which stands for “not a number”",`2 3
2.5 0 -1
1 -3.5 nan`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000 3
2.5 0 -1
1 -3.5 2.5`,0,"over"]],big:{tpl:`{n} {n}
⟦d,{nn},-10000,10000,307,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTU2LjUsMjAuMSwzNTIuMFs6InlwIixdODAzMDQsODUxMDEsMzg1Mls6InNwZXRzIiwiLmxsYSBtZWh0IHNkbG9oIHN3b3IgZm8gdHNpbCBlaFQgLnNsbGVjIG4gt8IgbSBlaHQgZm8gaGNhZSByb2YgcGV0cyBlbm8gZWthdCBnbml0bmlycCBkbmEgZ25pZGFlUiI6InlodyIsIiluILfCIG0oTyI6ImVjYXBzIiwiKW4gt8IgbShPIjoiZW1pdCIsIm5cKXdvcioodG5pcnAgICAgblw6YSBuaSB3b3Igcm9mblxuXF0pbShlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgPSBhblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOilzbXVuIG5pIHYgcm9mIDQqKjAxID08IHYgPTwgNCoqMDEtKGxsYSB0b24gZmluXCkiXGdub3J3IHNpIGV6aXMgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiAqIG0gPT0gKXNtdW4obmVsIGRuYSAwMDEgPTwgbiA9PCAxIGRuYSAwMDEgPTwgbSA9PCAxKCB0b24gZmluXCkpXTIgKyBuICogbToyW2F0YWQgLHRhb2xmKHBhbSh0c2lsID0gc211bm5cKV0xW2F0YWQodG5pICwpXTBbYXRhZCh0bmkgPSBuICxtblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwidHNpbCBhIG5pIHN3b3IgZWh0IGVyb3RTIjoidCJ7WzoidHNpbCJ7"},315:{x:"Find the largest entry.",in:"One decimal matrix A.",out:"Print the value.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(float, data[2:m * n + 2]))
if not (1 <= m <= 100 and 1 <= n <= 100 and len(nums) == m * n):
    raise ValueError("the size is wrong")
if not all(-10**4 <= v <= 10**4 for v in nums):
    raise ValueError("a number is out of range")
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,real:1e-6,t:[["One zero entry",`1 1
0`,"0","zero"],["No entry is zero or positive",`1 3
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
-8`,"2","one"],["Negative values, zeros and positive values",`2 3
-4.5 7.5 0
0 3.5 -2.5`,"7.5","neg"],["Only zeros",`2 3
0 0 0
0 0 0`,"0","zero"],["A row and a column of zeros",`2 3
5.5 0 -2.5
0 0 0`,"5.5","zero"],["Everything on one line","2 3 2.5 0 -1 1 -3.5 2.5","2.5","layout"],["One value on each line",`2
3
2.5
0
-1
1
-3.5
2.5`,"2.5","layout"],["The same numbers, written in unusual ways",`+2 003
2.500 +.0 -1.
+1. -3.5 2.5`,"2.5","odd"],["Text where a number should be",`2 3
2.5 0 -1
1 -3.5 two`,0,"bad"],["Almost a number",`2 3
2.5 0 4..5
1 -3.5 2.5`,0,"bad"],["A number just below the limits",`2 3
-10000.01 0 -1
1 -3.5 2.5`,0,"out"],["A number just above the limits",`2 3
2.5 0 -1
1 -3.5 10000.01`,0,"out"],["A matrix without rows","0 3",0,"out"],["A matrix without columns","3 0",0,"out"],["A negative number of rows","-2 3",0,"out"],["A negative number of columns","3 -2",0,"out"],["One row more than the limits allow",`101 1
⟦i,101,1,9,308,1⟧`,0,"out"],["One column more than the limits allow",`1 101
⟦i,101,1,9,308⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`2 3
2.5 0 -1
1 -3.5`,0,"miss"],["A number too large for a float",`2 3
2.5 0 -1
1 -3.5 1e400`,0,"over"],["nan, which stands for “not a number”",`2 3
2.5 0 -1
1 -3.5 nan`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000 3
2.5 0 -1
1 -3.5 2.5`,0,"over"]],big:{tpl:`{n} {n}
⟦d,{nn},-10000,10000,308,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTg1LjIsNzk0LjAsNjIxLjBbOiJ5cCIsXTAyMzA1LDA3NjIxLDcxMjNbOiJzcGV0cyIsIi5zcmVibXVuIHdlZiBhIHlsbm8gc3BlZWsgdGkgLHhpcnRhbSBlaHQgc2VkaXNlQiAuaGNhZSByb2Ygc25vaXRhcmVwbyBmbyByZWJtdW4gZGV4aWYgYSBodGl3ICxlY25vIHNsbGVjIG4gt8IgbSBlaHQgZm8gaGNhZSBzdGlzaXYgdEkiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpbiC3wiBtKE8iOiJlbWl0IiwiblwpdHNlYih0bmlycG5cdiA9IHRzZWIgICAgICAgICAgICBuXDp0c2ViID4gdiBmaSAgICAgICAgblw6d29yIG5pIHYgcm9mICAgIG5cOmEgbmkgd29yIHJvZm5cXTBbXTBbYSA9IHRzZWJuXG5cXSltKGVnbmFyIG5pIGkgcm9mIF1uICogKTEgKyBpKDpuICogaVtzbXVuWyA9IGFuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KXNtdW4gbmkgdiByb2YgNCoqMDEgPTwgdiA9PCA0KiowMS0obGxhIHRvbiBmaW5cKSJcZ25vcncgc2kgZXppcyBlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiluICogbSA9PSApc211bihuZWwgZG5hIDAwMSA9PCBuID08IDEgZG5hIDAwMSA9PCBtID08IDEoIHRvbiBmaW5cKSldMiArIG4gKiBtOjJbYXRhZCAsdGFvbGYocGFtKHRzaWwgPSBzbXVublwpXTFbYXRhZCh0bmkgLCldMFthdGFkKHRuaSA9IG4gLG1uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJyYWYgb3MgdHNlZ3JhbCBlaHQgcGVlSyI6InQie1s6InRzaWwiew=="},316:{x:"Does any even entry fall strictly below 2015?",in:"One integer matrix A.",out:"Print 1 for yes and 0 for no.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
if not (1 <= m <= 100 and 1 <= n <= 100 and len(nums) == m * n):
    raise ValueError("the size is wrong")
if min(nums) < -10**4 or max(nums) > 10**4:
    raise ValueError("a number is out of range")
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
-8`,"1","one"],["Negative values, zeros and positive values",`2 3
-4 7 0
0 3 -2`,"1","neg"],["Only zeros",`2 3
0 0 0
0 0 0`,"1","zero"],["A row and a column of zeros",`2 3
5 0 -2
0 0 0`,"1","zero"],["A single zero",`1 1
0`,"1","zero"],["Everything on one line","2 2 0 -1 -2 9","1","layout"],["One value on each line",`2
2
0
-1
-2
9`,"1","layout"],["The same numbers, written in unusual ways",`+2 002
-0 -01
-02 +09`,"1","odd"],["Text where a number should be",`2 2
0 -1
-2 hello`,0,"bad"],["Almost a number",`2 2
0 --4
-2 9`,0,"bad"],["A number just below the limits",`2 2
-10001 -1
-2 9`,0,"out"],["A number just above the limits",`2 2
0 -1
-2 10001`,0,"out"],["A matrix without rows","0 3",0,"out"],["A matrix without columns","3 0",0,"out"],["A negative number of rows","-2 3",0,"out"],["A negative number of columns","3 -2",0,"out"],["One row more than the limits allow",`101 1
⟦i,101,1,9,309,1⟧`,0,"out"],["One column more than the limits allow",`1 101
⟦i,101,1,9,309⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`2 2
0 -1
-2`,0,"miss"],["A number with 31 digits",`2 2
0 -1
-2 -1000000000000000000000000000000`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000 2
0 -1
-2 9`,0,"over"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,309,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTQyNy4wLDE4MS4wLDIzNDAuMFs6InlwIixdMzIxMDMsMzc1NywzMjkxWzoic3BldHMiLCIuc3JlYm11biB3ZWYgYSB5bG5vIHNwZWVrIHRpICx4aXJ0YW0gZWh0IHNlZGlzZUIgLmhjdGFtIHRzcmlmIGVodCB0YSBzcG90cyBkbmEgZWNubyB0c29tIHRhIHNsbGVjIG4gt8IgbSBlaHQgZm8gaGNhZSBzdGlzaXYgdEkiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpbiC3wiBtKE8iOiJlbWl0IiwiblwpKShoY3JhZXModG5pcnBuXG5cblwwIG5ydXRlciAgICBuXGVjbm8gdGEgcG90cyAjICAgICAxIG5ydXRlciAgICAgICAgICAgICAgICBuXDo1MTAyIDwgdiBkbmEgMCA9PSAyICUgdiBmaSAgICAgICAgICAgIG5cOndvciBuaSB2IHJvZiAgICAgICAgblw6YSBuaSB3b3Igcm9mICAgIG5cOikoaGNyYWVzIGZlZG5cblxuXF0pbShlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgPSBhblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjQqKjAxID4gKXNtdW4oeGFtIHJvIDQqKjAxLSA8IClzbXVuKG5pbSBmaW5cKSJcZ25vcncgc2kgZXppcyBlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiluICogbSA9PSApc211bihuZWwgZG5hIDAwMSA9PCBuID08IDEgZG5hIDAwMSA9PCBtID08IDEoIHRvbiBmaW5cKSldMiArIG4gKiBtOjJbYXRhZCAsdG5pKHBhbSh0c2lsID0gc211bm5cKV0xW2F0YWQodG5pICwpXTBbYXRhZCh0bmkgPSBuICxtblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwiaGN0YW0gdHNyaWYgZWh0IHRhIHBvdFMiOiJ0IntbOiJ0c2lsIns="},317:{x:"Count all prime entries.",in:"One integer matrix A.",out:"Print the count.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
if not (1 <= m <= 100 and 1 <= n <= 100 and len(nums) == m * n):
    raise ValueError("the size is wrong")
if min(nums) < -10**4 or max(nums) > 10**4:
    raise ValueError("a number is out of range")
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
-8`,"1","one"],["Negative values, zeros and positive values",`2 3
-4 7 0
0 3 -2`,"2","neg"],["Only zeros",`2 3
0 0 0
0 0 0`,"0","zero"],["A row and a column of zeros",`2 3
5 0 -2
0 0 0`,"1","zero"],["A single zero",`1 1
0`,"0","zero"],["Everything on one line","2 3 9 3 4 7 11 -5","3","layout"],["One value on each line",`2
3
9
3
4
7
11
-5`,"3","layout"],["The same numbers, written in unusual ways",`+2 003
+09 +3 004
+07 +11 -5`,"3","odd"],["Text where a number should be",`2 3
9 3 4
7 11 ?`,0,"bad"],["Almost a number",`2 3
9 3 5a
7 11 -5`,0,"bad"],["A number just below the limits",`2 3
-10001 3 4
7 11 -5`,0,"out"],["A number just above the limits",`2 3
9 3 4
7 11 10001`,0,"out"],["A matrix without rows","0 3",0,"out"],["A matrix without columns","3 0",0,"out"],["A negative number of rows","-2 3",0,"out"],["A negative number of columns","3 -2",0,"out"],["One row more than the limits allow",`101 1
⟦i,101,1,9,310,1⟧`,0,"out"],["One column more than the limits allow",`1 101
⟦i,101,1,9,310⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`2 3
9 3 4
7 11`,0,"miss"],["A number with 31 digits",`2 3
9 3 4
7 11 1000000000000000000000000000000`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000 3
9 3 4
7 11 -5`,0,"over"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,310,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwxOiJmZXIiLF19XTg3LjEsNDY0LjAsNjcxLjBbOiJ5cCIsXTA1MjE3LDAwMTgxLDkzNzRbOiJzcGV0cyIsIi5zZXVsYXYgMSArIFYgc2Rsb2ggZXZlaXMgZWhUIC5wdS1rb29sIGVubyBzZWthdCB5cnRuZSBuYSBnbml0c2V0ICx0YWh0IHJldGZBIC60geIwMSA9IFYgcm9mIDAwMCw3MSA6ZWNubyBzcmVibXVuIFYgZ29sIGdvbCBWIHR1b2JhIHR1byBzZXNzb3JjIGV2ZWlzIGVoVCAueXJ0bmUgdHNlZ3JhbCBlaHQgc2kgViI6InlodyIsIilWKE8iOiJlY2FwcyIsIiluILfCIG0gKyBWIGdvbCBnb2wgVihPIjoiZW1pdCIsIm5cKXRudW9jKHRuaXJwblwxID0rIHRudW9jICAgICAgICAgICAgblw6KXYoZW1pcnBfc2kgZmkgICAgICAgIG5cOndvciBuaSB2IHJvZiAgICBuXDphIG5pIHdvciByb2ZuXDAgPSB0bnVvY25cblxuXF12W2V2ZWlzIGRuYSAxID4gdiBucnV0ZXIgICAgblw6KXYoZW1pcnBfc2kgZmVkblxuXG5cKSlkICwxICsgcG90ICxkICogZChlZ25hcihuZWwgKiBdZXNsYUZbID0gXWQ6OmQgKiBkW2V2ZWlzICAgICAgICBuXDpdZFtldmVpcyBmaSAgICBuXDopMSArICk1LjAgKiogcG90KHRuaSAsMihlZ25hciBuaSBkIHJvZm5cKTEgLSBwb3QoICogXWV1clRbICsgXWVzbGFGICxlc2xhRlsgPSBldmVpc25cKTEgLCkpYSAseGFtKHBhbSh4YW0oeGFtID0gcG90blwueXJ0bmUgdHNlZ3JhbCBlaHQgb3QgcHUgLGVtaXJwIGhjYWUgZm8gc2VscGl0bHVtIGVodCB0dW8gc3NvcmMgOnNlbmVodHNvdGFyRSBmbyBldmVpUyAjblxuXF0pbShlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgPSBhblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjQqKjAxID4gKXNtdW4oeGFtIHJvIDQqKjAxLSA8IClzbXVuKG5pbSBmaW5cKSJcZ25vcncgc2kgZXppcyBlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiluICogbSA9PSApc211bihuZWwgZG5hIDAwMSA9PCBuID08IDEgZG5hIDAwMSA9PCBtID08IDEoIHRvbiBmaW5cKSldMiArIG4gKiBtOjJbYXRhZCAsdG5pKHBhbSh0c2lsID0gc211bm5cKV0xW2F0YWQodG5pICwpXTBbYXRhZCh0bmkgPSBuICxtblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwiZXZlaXMgYSBodGl3IHRzcmlmIHNlbWlycCBsbGEgZG5pRiI6InQieyx9XTczLjQsMjI5LjAsNjkxLjBbOiJ5cCIsXTgyNjU5MSw1OTk5NCw5NjcwMVs6InNwZXRzIiwiLrSB4jAxID0gViByb2YgMDAxIG90IHB1IDpzbm9pc2l2aWQgVpqI4iB0c29tIHRhIHNla2F0IHlydG5lIGVubyBnbml0c2VUIC55cnRuZSB0c2VncmFsIGVodCBzaSBWIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKVaaiOIgt8IgbiC3wiBtKE8iOiJlbWl0IiwiblwpdG51b2ModG5pcnBuXDEgPSsgdG51b2MgICAgICAgICAgICBuXDopdihlbWlycF9zaSBmaSAgICAgICAgblw6d29yIG5pIHYgcm9mICAgIG5cOmEgbmkgd29yIHJvZm5cMCA9IHRudW9jblxuXG5cZXVyVCBucnV0ZXIgICAgblwxID0rIGQgICAgICAgIG5cZXNsYUYgbnJ1dGVyICAgICAgICAgICAgblw6MCA9PSBkICUgdiBmaSAgICAgICAgblx0aSB3b2xlYiByZW50cmFwIGEgc2FoIHRvb3IgZWh0IGV2b2JhIHJvc2l2aWQgYSAjICAgICAgICA6diA9PCBkICogZCBlbGlodyAgICBuXDIgPSBkICAgIG5cZXNsYUYgbnJ1dGVyICAgICAgICBuXDoyIDwgdiBmaSAgICBuXDopdihlbWlycF9zaSBmZWRuXG5cblxdKW0oZWduYXIgbmkgaSByb2YgXW4gKiApMSArIGkoOm4gKiBpW3NtdW5bID0gYW5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDo0KiowMSA+IClzbXVuKHhhbSBybyA0KiowMS0gPCApc211bihuaW0gZmluXCkiXGdub3J3IHNpIGV6aXMgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiAqIG0gPT0gKXNtdW4obmVsIGRuYSAwMDEgPTwgbiA9PCAxIGRuYSAwMDEgPTwgbSA9PCAxKCB0b24gZmluXCkpXTIgKyBuICogbToyW2F0YWQgLHRuaShwYW0odHNpbCA9IHNtdW5uXCldMVthdGFkKHRuaSAsKV0wW2F0YWQodG5pID0gbiAsbW5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsIm5vaXNpdmlkIGxhaXJ0IHliIHlydG5lIGhjYWUgdHNlVCI6InQie1s6InRzaWwiew=="},318:{x:"Add all negative entries.",in:"One decimal matrix A.",out:"Print the value.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(float, data[2:m * n + 2]))
if not (1 <= m <= 100 and 1 <= n <= 100 and len(nums) == m * n):
    raise ValueError("the size is wrong")
if not all(-10**4 <= v <= 10**4 for v in nums):
    raise ValueError("a number is out of range")
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,real:1e-6,t:[["One zero entry",`1 1
0`,"0","zero"],["No entry is zero or positive",`1 3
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
-8`,"-15","one"],["Negative values, zeros and positive values",`2 3
-4.5 7.5 0
0 3.5 -2.5`,"-7","neg"],["Only zeros",`2 3
0 0 0
0 0 0`,"0","zero"],["A row and a column of zeros",`2 3
5.5 0 -2.5
0 0 0`,"-2.5","zero"],["Everything on one line","2 3 2.5 0 -1 1 -3.5 2.5","-4.5","layout"],["One value on each line",`2
3
2.5
0
-1
1
-3.5
2.5`,"-4.5","layout"],["The same numbers, written in unusual ways",`+2 003
2.500 +.0 -1.
+1. -3.5 2.5`,"-4.5","odd"],["Text where a number should be",`2 3
2.5 0 -1
1 -3.5 ten`,0,"bad"],["Almost a number",`2 3
2.5 0 0.5.
1 -3.5 2.5`,0,"bad"],["A number just below the limits",`2 3
-10000.01 0 -1
1 -3.5 2.5`,0,"out"],["A number just above the limits",`2 3
2.5 0 -1
1 -3.5 10000.01`,0,"out"],["A matrix without rows","0 3",0,"out"],["A matrix without columns","3 0",0,"out"],["A negative number of rows","-2 3",0,"out"],["A negative number of columns","3 -2",0,"out"],["One row more than the limits allow",`101 1
⟦i,101,1,9,311,1⟧`,0,"out"],["One column more than the limits allow",`1 101
⟦i,101,1,9,311⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`2 3
2.5 0 -1
1 -3.5`,0,"miss"],["A number too large for a float",`2 3
2.5 0 -1
1 -3.5 1e400`,0,"over"],["nan, which stands for “not a number”",`2 3
2.5 0 -1
1 -3.5 nan`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000 3
2.5 0 -1
1 -3.5 2.5`,0,"over"]],big:{tpl:`{n} {n}
⟦d,{nn},-10000,10000,311,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTU2LjIsNjc1LjAsODQxLjBbOiJ5cCIsXTU0MzU1LDYxOTMxLDczNTNbOiJzcGV0cyIsIi5zcmVibXVuIHdlZiBhIHlsbm8gc3BlZWsgdGkgLHhpcnRhbSBlaHQgc2VkaXNlQiAuaGNhZSByb2Ygc25vaXRhcmVwbyBmbyByZWJtdW4gZGV4aWYgYSBodGl3ICxlY25vIHNsbGVjIG4gt8IgbSBlaHQgZm8gaGNhZSBzdGlzaXYgdEkiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpbiC3wiBtKE8iOiJlbWl0IiwiblwpbGF0b3QodG5pcnBuXHYgPSsgbGF0b3QgICAgICAgICAgICBuXDowIDwgdiBmaSAgICAgICAgblw6d29yIG5pIHYgcm9mICAgIG5cOmEgbmkgd29yIHJvZm5cMCA9IGxhdG90blxuXF0pbShlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgPSBhblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOilzbXVuIG5pIHYgcm9mIDQqKjAxID08IHYgPTwgNCoqMDEtKGxsYSB0b24gZmluXCkiXGdub3J3IHNpIGV6aXMgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiAqIG0gPT0gKXNtdW4obmVsIGRuYSAwMDEgPTwgbiA9PCAxIGRuYSAwMDEgPTwgbSA9PCAxKCB0b24gZmluXCkpXTIgKyBuICogbToyW2F0YWQgLHRhb2xmKHBhbSh0c2lsID0gc211bm5cKV0xW2F0YWQodG5pICwpXTBbYXRhZCh0bmkgPSBuICxtblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwid29yIHliIHdvciBzbGxlYyBlaHQgaGd1b3JodCBvRyI6InQie1s6InRzaWwiew=="},319:{x:"Sort all entries in ascending row-major order.",in:"One decimal matrix A.",out:"Print the resulting matrix.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(float, data[2:m * n + 2]))
if not (1 <= m <= 100 and 1 <= n <= 100 and len(nums) == m * n):
    raise ValueError("the size is wrong")
if not all(-10**4 <= v <= 10**4 for v in nums):
    raise ValueError("a number is out of range")
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,real:1e-6,t:[["One zero entry",`1 1
0`,"0","zero"],["No entry is zero or positive",`1 3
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
2`,"one"],["Negative values, zeros and positive values",`2 3
-4.5 7.5 0
0 3.5 -2.5`,`-4.5 -2.5 0
0 3.5 7.5`,"neg"],["Only zeros",`2 3
0 0 0
0 0 0`,`0 0 0
0 0 0`,"zero"],["A row and a column of zeros",`2 3
5.5 0 -2.5
0 0 0`,`-2.5 0 0
0 0 5.5`,"zero"],["Everything on one line","2 3 2.5 0 -1 1 -3.5 2.5",`-3.5 -1 0
1 2.5 2.5`,"layout"],["One value on each line",`2
3
2.5
0
-1
1
-3.5
2.5`,`-3.5 -1 0
1 2.5 2.5`,"layout"],["The same numbers, written in unusual ways",`+2 003
2.500 +.0 -1.
+1. -3.5 2.5`,`-3.5 -1 0
1 2.5 2.5`,"odd"],["Text where a number should be",`2 3
2.5 0 -1
1 -3.5 abc`,0,"bad"],["Almost a number",`2 3
2.5 0 1.2.3
1 -3.5 2.5`,0,"bad"],["A number just below the limits",`2 3
-10000.01 0 -1
1 -3.5 2.5`,0,"out"],["A number just above the limits",`2 3
2.5 0 -1
1 -3.5 10000.01`,0,"out"],["A matrix without rows","0 3",0,"out"],["A matrix without columns","3 0",0,"out"],["A negative number of rows","-2 3",0,"out"],["A negative number of columns","3 -2",0,"out"],["One row more than the limits allow",`101 1
⟦i,101,1,9,312,1⟧`,0,"out"],["One column more than the limits allow",`1 101
⟦i,101,1,9,312⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`2 3
2.5 0 -1
1 -3.5`,0,"miss"],["A number too large for a float",`2 3
2.5 0 -1
1 -3.5 1e400`,0,"over"],["nan, which stands for “not a number”",`2 3
2.5 0 -1
1 -3.5 nan`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000 3
2.5 0 -1
1 -3.5 2.5`,0,"over"]],big:{tpl:`{n} {n}
⟦d,{nn},-10000,10000,312,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTE3LjYsNTIuMSwzLjBbOiJ5cCIsXTkwNDA2LDkwMjUxLDk1ODNbOiJzcGV0cyIsIi5zcmVibXVuIE4gc2Rsb2ggdHNpbCBlaFQgLjAwMCwwMSA9IE4gcm9mIDAwMCwwMzEgLHNub3NpcmFwbW9jIE4ggoLiZ29sIE4gdHVvYmEgc2VrYXQgbWVodCBnbml0cm9TIC5zbGxlYyBmbyByZWJtdW4gZWh0IHNpIG4gt8IgbSA9IE4iOiJ5aHciLCIpTihPIjoiZWNhcHMiLCIpTiBnb2wgTihPIjoiZW1pdCIsIm5cKV1uICogKTEgKyBpKDpuICogaVtzbGxlYyoodG5pcnAgICAgblw6KW0oZWduYXIgbmkgaSByb2ZuXCl3b3IgbmkgdiByb2YgYSBuaSB3b3Igcm9mIHYoZGV0cm9zID0gc2xsZWNuXG5cXSltKGVnbmFyIG5pIGkgcm9mIF1uICogKTEgKyBpKDpuICogaVtzbXVuWyA9IGFuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KXNtdW4gbmkgdiByb2YgNCoqMDEgPTwgdiA9PCA0KiowMS0obGxhIHRvbiBmaW5cKSJcZ25vcncgc2kgZXppcyBlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiluICogbSA9PSApc211bihuZWwgZG5hIDAwMSA9PCBuID08IDEgZG5hIDAwMSA9PCBtID08IDEoIHRvbiBmaW5cKSldMiArIG4gKiBtOjJbYXRhZCAsdGFvbGYocGFtKHRzaWwgPSBzbXVublwpXTFbYXRhZCh0bmkgLCldMFthdGFkKHRuaSA9IG4gLG1uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJzd29yIG90bmkgdGkgdHVjIG5laHQgLHRzaWwgZ25vbCBlbm8gdHJvUyI6InQie1s6InRzaWwiew=="},320:{x:"Sum positive entries.",in:"One decimal matrix A.",out:"Print the value.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(float, data[2:m * n + 2]))
if not (1 <= m <= 100 and 1 <= n <= 100 and len(nums) == m * n):
    raise ValueError("the size is wrong")
if not all(-10**4 <= v <= 10**4 for v in nums):
    raise ValueError("a number is out of range")
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,real:1e-6,t:[["One zero entry",`1 1
0`,"0","zero"],["No entry is zero or positive",`1 3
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
-8`,"3","one"],["Negative values, zeros and positive values",`2 3
-4.5 7.5 0
0 3.5 -2.5`,"11","neg"],["Only zeros",`2 3
0 0 0
0 0 0`,"0","zero"],["A row and a column of zeros",`2 3
5.5 0 -2.5
0 0 0`,"5.5","zero"],["Everything on one line","2 3 2.5 0 -1 1 -3.5 2.5","6","layout"],["One value on each line",`2
3
2.5
0
-1
1
-3.5
2.5`,"6","layout"],["The same numbers, written in unusual ways",`+2 003
2.500 +.0 -1.
+1. -3.5 2.5`,"6","odd"],["Text where a number should be",`2 3
2.5 0 -1
1 -3.5 x`,0,"bad"],["Almost a number",`2 3
2.5 0 2,5
1 -3.5 2.5`,0,"bad"],["A number just below the limits",`2 3
-10000.01 0 -1
1 -3.5 2.5`,0,"out"],["A number just above the limits",`2 3
2.5 0 -1
1 -3.5 10000.01`,0,"out"],["A matrix without rows","0 3",0,"out"],["A matrix without columns","3 0",0,"out"],["A negative number of rows","-2 3",0,"out"],["A negative number of columns","3 -2",0,"out"],["One row more than the limits allow",`101 1
⟦i,101,1,9,313,1⟧`,0,"out"],["One column more than the limits allow",`1 101
⟦i,101,1,9,313⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`2 3
2.5 0 -1
1 -3.5`,0,"miss"],["A number too large for a float",`2 3
2.5 0 -1
1 -3.5 1e400`,0,"over"],["nan, which stands for “not a number”",`2 3
2.5 0 -1
1 -3.5 nan`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000 3
2.5 0 -1
1 -3.5 2.5`,0,"over"]],big:{tpl:`{n} {n}
⟦d,{nn},-10000,10000,313,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTI0LjIsNDY1LjAsNDQxLjBbOiJ5cCIsXTY2MzU1LDY0OTMxLDQxNTNbOiJzcGV0cyIsIi5zcmVibXVuIHdlZiBhIHlsbm8gc3BlZWsgdGkgLHhpcnRhbSBlaHQgc2VkaXNlQiAuaGNhZSByb2Ygc25vaXRhcmVwbyBmbyByZWJtdW4gZGV4aWYgYSBodGl3ICxlY25vIHNsbGVjIG4gt8IgbSBlaHQgZm8gaGNhZSBzdGlzaXYgdEkiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpbiC3wiBtKE8iOiJlbWl0IiwiblwpbGF0b3QodG5pcnBuXHYgPSsgbGF0b3QgICAgICAgICAgICBuXDowID4gdiBmaSAgICAgICAgblw6d29yIG5pIHYgcm9mICAgIG5cOmEgbmkgd29yIHJvZm5cMCA9IGxhdG90blxuXF0pbShlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgPSBhblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOilzbXVuIG5pIHYgcm9mIDQqKjAxID08IHYgPTwgNCoqMDEtKGxsYSB0b24gZmluXCkiXGdub3J3IHNpIGV6aXMgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiAqIG0gPT0gKXNtdW4obmVsIGRuYSAwMDEgPTwgbiA9PCAxIGRuYSAwMDEgPTwgbSA9PCAxKCB0b24gZmluXCkpXTIgKyBuICogbToyW2F0YWQgLHRhb2xmKHBhbSh0c2lsID0gc211bm5cKV0xW2F0YWQodG5pICwpXTBbYXRhZCh0bmkgPSBuICxtblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwid29yIHliIHdvciBzbGxlYyBlaHQgaGd1b3JodCBvRyI6InQie1s6InRzaWwiew=="},321:{x:"Multiply odd entries.",in:"One integer matrix A.",out:"Print the value.",lim:"1 ≤ m, n ≤ 30, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
if not (1 <= m <= 30 and 1 <= n <= 30 and len(nums) == m * n):
    raise ValueError("the size is wrong")
if min(nums) < -10**4 or max(nums) > 10**4:
    raise ValueError("a number is out of range")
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
-8`,"-7","one"],["Negative values, zeros and positive values",`2 3
-4 7 0
0 3 -2`,"21","neg"],["Only zeros",`2 3
0 0 0
0 0 0`,"1","zero"],["A row and a column of zeros",`2 3
5 0 -2
0 0 0`,"5","zero"],["A single zero",`1 1
0`,"1","zero"],["Everything on one line","2 3 3 4 5 6 -4 2","15","layout"],["One value on each line",`2
3
3
4
5
6
-4
2`,"15","layout"],["The same numbers, written in unusual ways",`+2 003
+03 +4 005
+06 -04 2`,"15","odd"],["Text where a number should be",`2 3
3 4 5
6 -4 two`,0,"bad"],["Almost a number",`2 3
3 4 1O
6 -4 2`,0,"bad"],["A number just below the limits",`2 3
-10001 4 5
6 -4 2`,0,"out"],["A number just above the limits",`2 3
3 4 5
6 -4 10001`,0,"out"],["A matrix without rows","0 3",0,"out"],["A matrix without columns","3 0",0,"out"],["A negative number of rows","-2 3",0,"out"],["A negative number of columns","3 -2",0,"out"],["One row more than the limits allow",`31 1
⟦i,31,1,9,314,1⟧`,0,"out"],["One column more than the limits allow",`1 31
⟦i,31,1,9,314⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`2 3
3 4 5
6 -4`,0,"miss"],["A number with 31 digits",`2 3
3 4 5
6 -4 1000000000000000000000000000000`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000 3
3 4 5
6 -4 2`,0,"over"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,314,{n}⟧`,n:30},s:"fV0wMyw1MSw4WzoibiIsMDoiZmVyIixdfV03ODEuMCw1NDMwLjAsNzAxMC4wWzoieXAiLF04MzA1LDA5MjEsODgzWzoic3BldHMiLCIueWxwaXRsdW0gb3QgcmVnbm9sIGVrYXQgc3JlYm11biBnbm9sIGRuYSAsc3RpZ2lkIDAwNiwzIGhjYWVyIG5hYyB0aSBzdGlnaWQgcnVvZiBmbyBzZWlydG5lIDAwOSBodGl3IDtub2h0eVAgbmkgdGltaWwgZXppcyBvbiBzYWggdGN1ZG9ycCBlaFQgLmhjYWUgcm9mIHNub2l0YXJlcG8gZm8gcmVibXVuIGRleGlmIGEgaHRpdyAsZWNubyBzbGxlYyBuILfCIG0gZWh0IGZvIGhjYWUgc3Rpc2l2IHRJIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKW4gt8IgbShPIjoiZW1pdCIsIm5cKXRjdWRvcnAodG5pcnBuXHYgPSogdGN1ZG9ycCAgICAgICAgICAgIG5cOjAgPSEgMiAlIHYgZmkgICAgICAgIG5cOndvciBuaSB2IHJvZiAgICBuXDphIG5pIHdvciByb2ZuXDEgc2kgdGN1ZG9ycCB5dHBtZSBuYSAjICAgICAgICAgICAgICAgICAgMSA9IHRjdWRvcnBuXG5cXSltKGVnbmFyIG5pIGkgcm9mIF1uICogKTEgKyBpKDpuICogaVtzbXVuWyA9IGFuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6NCoqMDEgPiApc211bih4YW0gcm8gNCoqMDEtIDwgKXNtdW4obmltIGZpblwpIlxnbm9ydyBzaSBlemlzIGVodCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KW4gKiBtID09IClzbXVuKG5lbCBkbmEgMDMgPTwgbiA9PCAxIGRuYSAwMyA9PCBtID08IDEoIHRvbiBmaW5cKSldMiArIG4gKiBtOjJbYXRhZCAsdG5pKHBhbSh0c2lsID0gc211bm5cKV0xW2F0YWQodG5pICwpXTBbYXRhZCh0bmkgPSBuICxtblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwid29yIHliIHdvciBzbGxlYyBlaHQgaGd1b3JodCBvRyI6InQie1s6InRzaWwiew=="},322:{x:"Sum all entries in row k.",in:"One decimal matrix A. Next line gives row index k.",out:"Print the value.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴. 1 ≤ k ≤ m.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(float, data[2:m * n + 2]))
k = int(data[m * n + 2])
if not (1 <= m <= 100 and 1 <= n <= 100 and 1 <= k <= m):
    raise ValueError("m, n or k is out of range")
if not all(-10**4 <= v <= 10**4 for v in nums):
    raise ValueError("a number is out of range")
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,real:1e-6,t:[["A single cell belongs to one row and one column",`1 1
0
1`,"0","zero"],["Negative row",`1 3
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
4`,"-8","one"],["Negative values, zeros and positive values",`2 3
-4.5 7.5 0
0 3.5 -2.5
1`,"3","neg"],["Only zeros",`2 3
0 0 0
0 0 0
2`,"0","zero"],["A row and a column of zeros",`2 3
5.5 0 -2.5
0 0 0
2`,"0","zero"],["Everything on one line","2 3 2.5 0 -1 1 -3.5 2.5 2","0","layout"],["One value on each line",`2
3
2.5
0
-1
1
-3.5
2.5
2`,"0","layout"],["The same numbers, written in unusual ways",`+2 003
2.500 +.0 -1.
+1. -3.5 2.5
2`,"0","odd"],["Text where a number should be",`2 3
2.5 0 -1
1 -3.5 2.5
hello`,0,"bad"],["Almost a number",`2 3
2.5 0 --1.5
1 -3.5 2.5
2`,0,"bad"],["A number just below the limits",`2 3
-10000.01 0 -1
1 -3.5 2.5
2`,0,"out"],["A number just above the limits",`2 3
2.5 0 -1
1 -3.5 10000.01
2`,0,"out"],["k is just below its limits",`2 3
2.5 0 -1
1 -3.5 2.5
0`,0,"out"],["k is just above its limits",`2 3
2.5 0 -1
1 -3.5 2.5
3`,0,"out"],["k is negative",`2 3
2.5 0 -1
1 -3.5 2.5
-3`,0,"out"],["A matrix without rows",`0 3
2`,0,"out"],["A matrix without columns",`3 0
2`,0,"out"],["A negative number of rows",`-2 3
2`,0,"out"],["A negative number of columns",`3 -2
2`,0,"out"],["One row more than the limits allow",`101 1
⟦i,101,1,9,315,1⟧
2`,0,"out"],["One column more than the limits allow",`1 101
⟦i,101,1,9,315⟧
2`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`2 3
2.5 0 -1
1 -3.5
2`,0,"miss"],["The last line is missing",`2 3
2.5 0 -1
1 -3.5 2.5`,0,"miss"],["A number too large for a float",`2 3
2.5 0 -1
1 -3.5 1e400
2`,0,"over"],["nan, which stands for “not a number”",`2 3
2.5 0 -1
1 -3.5 nan
2`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000 3
2.5 0 -1
1 -3.5 2.5
2`,0,"over"]],big:{tpl:`{n} {n}
⟦d,{nn},-10000,10000,315,{n}⟧
{h}`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTY5LjEsNDE0LjAsNTAxLjBbOiJ5cCIsXTExMzAzLDE2NjcsMTY5MVs6InNwZXRzIiwiLnNyZWJtdW4gd2VmIGEgeWxubyBzcGVlayB0aSAseGlydGFtIGVodCBzZWRpc2VCIC5zZWlydG5lIG4gc3RpIGZvIGhjYWUgcm9mIHBldHMgZW5vICxrIHdvciB0YSB5bG5vIHNrb29sIHRpICx0YWh0IHJldGZhIDtzcGV0cyBuILfCIG0gc2VrYXQgeGlydGFtIGVodCBnbmlkYWVSIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKW4gt8IgbShPIjoiZW1pdCIsIm5cKWxhdG90KHRuaXJwblx2ID0rIGxhdG90ICAgIG5cMSAtIGsgeGVkbmkgc2kgayB3b3IgIyAgICAgICAgICAgOl0xIC0ga1thIG5pIHYgcm9mblwwID0gbGF0b3RuXG5cXSltKGVnbmFyIG5pIGkgcm9mIF1uICogKTEgKyBpKDpuICogaVtzbXVuWyA9IGFuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KXNtdW4gbmkgdiByb2YgNCoqMDEgPTwgdiA9PCA0KiowMS0obGxhIHRvbiBmaW5cKSJcZWduYXIgZm8gdHVvIHNpIGsgcm8gbiAsbSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KW0gPTwgayA9PCAxIGRuYSAwMDEgPTwgbiA9PCAxIGRuYSAwMDEgPTwgbSA9PCAxKCB0b24gZmluXCldMiArIG4gKiBtW2F0YWQodG5pID0ga25cKSldMiArIG4gKiBtOjJbYXRhZCAsdGFvbGYocGFtKHRzaWwgPSBzbXVublwpXTFbYXRhZCh0bmkgLCldMFthdGFkKHRuaSA9IG4gLG1uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJ5bG5vIGsgd29yIHRhIGtvb0wiOiJ0IntbOiJ0c2lsIns="},323:{x:"Multiply positive entries in column k.",in:"One decimal matrix A. Next line gives column index k.",out:"Print the value.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴. 1 ≤ k ≤ n.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(float, data[2:m * n + 2]))
k = int(data[m * n + 2])
if not (1 <= m <= 100 and 1 <= n <= 100 and 1 <= k <= n):
    raise ValueError("m, n or k is out of range")
if not all(-10**4 <= v <= 10**4 for v in nums):
    raise ValueError("a number is out of range")
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,real:1e-6,t:[["No positive entry",`1 1
0
1`,"1","zero"],["One factor",`1 2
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
1`,"2","one"],["Negative values, zeros and positive values",`2 3
-4.5 7.5 0
0 3.5 -2.5
1`,"1","neg"],["Only zeros",`2 3
0 0 0
0 0 0
2`,"1","zero"],["A row and a column of zeros",`2 3
5.5 0 -2.5
0 0 0
2`,"1","zero"],["Everything on one line","3 2 0 2 4 -1 0 3 2","6","layout"],["One value on each line",`3
2
0
2
4
-1
0
3
2`,"6","layout"],["The same numbers, written in unusual ways",`+3 002
0. +2.0
4. -1.
.0 3
2`,"6","odd"],["Text where a number should be",`3 2
0 2
4 -1
0 3
?`,0,"bad"],["Almost a number",`3 2
0 2
3.5a -1
0 3
2`,0,"bad"],["A number just below the limits",`3 2
-10000.01 2
4 -1
0 3
2`,0,"out"],["A number just above the limits",`3 2
0 2
4 -1
0 10000.01
2`,0,"out"],["k is just below its limits",`3 2
0 2
4 -1
0 3
0`,0,"out"],["k is just above its limits",`3 2
0 2
4 -1
0 3
3`,0,"out"],["k is negative",`3 2
0 2
4 -1
0 3
-3`,0,"out"],["A matrix without rows",`0 3
2`,0,"out"],["A matrix without columns",`3 0
2`,0,"out"],["A negative number of rows",`-2 3
2`,0,"out"],["A negative number of columns",`3 -2
2`,0,"out"],["One row more than the limits allow",`101 1
⟦i,101,1,9,316,1⟧
2`,0,"out"],["One column more than the limits allow",`1 101
⟦i,101,1,9,316⟧
2`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3 2
0 2
4 -1
0
2`,0,"miss"],["The last line is missing",`3 2
0 2
4 -1
0 3`,0,"miss"],["A number too large for a float",`3 2
0 2
4 -1
0 1e400
2`,0,"over"],["nan, which stands for “not a number”",`3 2
0 2
4 -1
0 nan
2`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000 2
0 2
4 -1
0 3
2`,0,"over"]],big:{tpl:`{n} {n}
⟦d,{nn},-10000,10000,316,{n}⟧
{h}`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTU3LjEsNDI0LjAsNzAxLjBbOiJ5cCIsXTM2MzAzLDQ4NjcsMTc5MVs6InNwZXRzIiwiLnNyZWJtdW4gd2VmIGEgeWxubyBzcGVlayB0aSAseGlydGFtIGVodCBzZWRpc2VCIC5zd29yIG0gZWh0IGZvIGhjYWUgZm8geXJ0bmUgZW5vIHlsbm8gdGEgc2tvb2wgdGkgLHRhaHQgcmV0ZmEgO3NwZXRzIG4gt8IgbSBzZWthdCB4aXJ0YW0gZWh0IGduaWRhZVIiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpbiC3wiBtKE8iOiJlbWl0IiwiblwpdGN1ZG9ycCh0bmlycG5cXTEgLSBrW3dvciA9KiB0Y3Vkb3JwICAgICAgICBuXDEgLSBrIHhlZG5pIHNpIGsgbm11bG9jICMgICAgICAgOjAgPiBdMSAtIGtbd29yIGZpICAgIG5cOmEgbmkgd29yIHJvZm5cMSA9IHRjdWRvcnBuXG5cXSltKGVnbmFyIG5pIGkgcm9mIF1uICogKTEgKyBpKDpuICogaVtzbXVuWyA9IGFuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KXNtdW4gbmkgdiByb2YgNCoqMDEgPTwgdiA9PCA0KiowMS0obGxhIHRvbiBmaW5cKSJcZWduYXIgZm8gdHVvIHNpIGsgcm8gbiAsbSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KW4gPTwgayA9PCAxIGRuYSAwMDEgPTwgbiA9PCAxIGRuYSAwMDEgPTwgbSA9PCAxKCB0b24gZmluXCldMiArIG4gKiBtW2F0YWQodG5pID0ga25cKSldMiArIG4gKiBtOjJbYXRhZCAsdGFvbGYocGFtKHRzaWwgPSBzbXVublwpXTFbYXRhZCh0bmkgLCldMFthdGFkKHRuaSA9IG4gLG1uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJ5bG5vIGsgbm11bG9jIHRhIGtvb0wiOiJ0IntbOiJ0c2lsIns="},324:{x:"Sum positive entries in row k.",in:"One decimal matrix A. Next line gives row index k.",out:"Print the value.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴. 1 ≤ k ≤ m.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(float, data[2:m * n + 2]))
k = int(data[m * n + 2])
if not (1 <= m <= 100 and 1 <= n <= 100 and 1 <= k <= m):
    raise ValueError("m, n or k is out of range")
if not all(-10**4 <= v <= 10**4 for v in nums):
    raise ValueError("a number is out of range")
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,real:1e-6,t:[["A single cell belongs to one row and one column",`1 1
0
1`,"0","zero"],["Negative row",`1 3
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
4`,"0","one"],["Negative values, zeros and positive values",`2 3
-4.5 7.5 0
0 3.5 -2.5
1`,"7.5","neg"],["Only zeros",`2 3
0 0 0
0 0 0
2`,"0","zero"],["A row and a column of zeros",`2 3
5.5 0 -2.5
0 0 0
2`,"0","zero"],["Everything on one line","2 3 2.5 0 -1 1 -3.5 2.5 2","3.5","layout"],["One value on each line",`2
3
2.5
0
-1
1
-3.5
2.5
2`,"3.5","layout"],["The same numbers, written in unusual ways",`+2 003
2.500 +.0 -1.
+1. -3.5 2.5
2`,"3.5","odd"],["Text where a number should be",`2 3
2.5 0 -1
1 -3.5 2.5
ten`,0,"bad"],["Almost a number",`2 3
2.5 0 0.5.
1 -3.5 2.5
2`,0,"bad"],["A number just below the limits",`2 3
-10000.01 0 -1
1 -3.5 2.5
2`,0,"out"],["A number just above the limits",`2 3
2.5 0 -1
1 -3.5 10000.01
2`,0,"out"],["k is just below its limits",`2 3
2.5 0 -1
1 -3.5 2.5
0`,0,"out"],["k is just above its limits",`2 3
2.5 0 -1
1 -3.5 2.5
3`,0,"out"],["k is negative",`2 3
2.5 0 -1
1 -3.5 2.5
-3`,0,"out"],["A matrix without rows",`0 3
2`,0,"out"],["A matrix without columns",`3 0
2`,0,"out"],["A negative number of rows",`-2 3
2`,0,"out"],["A negative number of columns",`3 -2
2`,0,"out"],["One row more than the limits allow",`101 1
⟦i,101,1,9,317,1⟧
2`,0,"out"],["One column more than the limits allow",`1 101
⟦i,101,1,9,317⟧
2`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`2 3
2.5 0 -1
1 -3.5
2`,0,"miss"],["The last line is missing",`2 3
2.5 0 -1
1 -3.5 2.5`,0,"miss"],["A number too large for a float",`2 3
2.5 0 -1
1 -3.5 1e400
2`,0,"over"],["nan, which stands for “not a number”",`2 3
2.5 0 -1
1 -3.5 nan
2`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000 3
2.5 0 -1
1 -3.5 2.5
2`,0,"over"]],big:{tpl:`{n} {n}
⟦d,{nn},-10000,10000,317,{n}⟧
{h}`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTY2LjEsNzE0LjAsNjAxLjBbOiJ5cCIsXTY2MzAzLDQ4NjcsNzc5MVs6InNwZXRzIiwiLnNyZWJtdW4gd2VmIGEgeWxubyBzcGVlayB0aSAseGlydGFtIGVodCBzZWRpc2VCIC5zZWlydG5lIG4gc3RpIGZvIGhjYWUgcm9mIHBldHMgZW5vICxrIHdvciB0YSB5bG5vIHNrb29sIHRpICx0YWh0IHJldGZhIDtzcGV0cyBuILfCIG0gc2VrYXQgeGlydGFtIGVodCBnbmlkYWVSIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKW4gt8IgbShPIjoiZW1pdCIsIm5cKWxhdG90KHRuaXJwblx2ID0rIGxhdG90ICAgICAgICBuXDowID4gdiBmaSAgICBuXDEgLSBrIHhlZG5pIHNpIGsgd29yICMgICAgICAgICAgIDpdMSAtIGtbYSBuaSB2IHJvZm5cMCA9IGxhdG90blxuXF0pbShlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgPSBhblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOilzbXVuIG5pIHYgcm9mIDQqKjAxID08IHYgPTwgNCoqMDEtKGxsYSB0b24gZmluXCkiXGVnbmFyIGZvIHR1byBzaSBrIHJvIG4gLG0iXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiltID08IGsgPTwgMSBkbmEgMDAxID08IG4gPTwgMSBkbmEgMDAxID08IG0gPTwgMSggdG9uIGZpblwpXTIgKyBuICogbVthdGFkKHRuaSA9IGtuXCkpXTIgKyBuICogbToyW2F0YWQgLHRhb2xmKHBhbSh0c2lsID0gc211bm5cKV0xW2F0YWQodG5pICwpXTBbYXRhZCh0bmkgPSBuICxtblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwieWxubyBrIHdvciB0YSBrb29MIjoidCJ7WzoidHNpbCJ7"},325:{x:"Multiply even entries in column k.",in:"One integer matrix A. Next line gives column index k.",out:"Print the value.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴. 1 ≤ k ≤ n.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
k = int(data[m * n + 2])
if not (1 <= m <= 100 and 1 <= n <= 100 and 1 <= k <= n):
    raise ValueError("m, n or k is out of range")
if min(nums) < -10**4 or max(nums) > 10**4:
    raise ValueError("a number is out of range")
a = [nums[i * n:(i + 1) * n] for i in range(m)]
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
1`,"-16","one"],["Negative values, zeros and positive values",`2 3
-4 7 0
0 3 -2
1`,"0","neg"],["Only zeros",`2 3
0 0 0
0 0 0
2`,"0","zero"],["A row and a column of zeros",`2 3
5 0 -2
0 0 0
2`,"0","zero"],["A single zero",`1 1
0
1`,"0","zero"],["Everything on one line","2 2 -1 -4 0 2 2","-8","layout"],["One value on each line",`2
2
-1
-4
0
2
2`,"-8","layout"],["The same numbers, written in unusual ways",`+2 002
-01 -04
-0 +02
+2`,"-8","odd"],["Text where a number should be",`2 2
-1 -4
0 2
abc`,0,"bad"],["Almost a number",`2 2
-1 12x
0 2
2`,0,"bad"],["A number just below the limits",`2 2
-10001 -4
0 2
2`,0,"out"],["A number just above the limits",`2 2
-1 -4
0 10001
2`,0,"out"],["k is just below its limits",`2 2
-1 -4
0 2
0`,0,"out"],["k is just above its limits",`2 2
-1 -4
0 2
3`,0,"out"],["k is negative",`2 2
-1 -4
0 2
-3`,0,"out"],["A matrix without rows",`0 3
2`,0,"out"],["A matrix without columns",`3 0
2`,0,"out"],["A negative number of rows",`-2 3
2`,0,"out"],["A negative number of columns",`3 -2
2`,0,"out"],["One row more than the limits allow",`101 1
⟦i,101,1,9,318,1⟧
2`,0,"out"],["One column more than the limits allow",`1 101
⟦i,101,1,9,318⟧
2`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`2 2
-1 -4
0
2`,0,"miss"],["The last line is missing",`2 2
-1 -4
0 2`,0,"miss"],["A number with 31 digits",`2 2
-1 -4
0 2
1000000000000000000000000000000`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000 2
-1 -4
0 2
2`,0,"over"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,318,{n}⟧
{h}`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTQxNy4wLDQ2MS4wLDczNDAuMFs6InlwIixdMTYzMDMsNzg2NywzNzkxWzoic3BldHMiLCIuc3JlYm11biB3ZWYgYSB5bG5vIHNwZWVrIHRpICx4aXJ0YW0gZWh0IHNlZGlzZUIgLnN3b3IgbSBlaHQgZm8gaGNhZSBmbyB5cnRuZSBlbm8geWxubyB0YSBza29vbCB0aSAsdGFodCByZXRmYSA7c3BldHMgbiC3wiBtIHNla2F0IHhpcnRhbSBlaHQgZ25pZGFlUiI6InlodyIsIikxKE8iOiJlY2FwcyIsIiluILfCIG0oTyI6ImVtaXQiLCJuXCl0Y3Vkb3JwKHRuaXJwblxdMSAtIGtbd29yID0qIHRjdWRvcnAgICAgICAgIG5cMSAtIGsgeGVkbmkgc2kgayBubXVsb2MgIyAgOjAgPT0gMiAlIF0xIC0ga1t3b3IgZmkgICAgblw6YSBuaSB3b3Igcm9mblwxID0gdGN1ZG9ycG5cblxdKW0oZWduYXIgbmkgaSByb2YgXW4gKiApMSArIGkoOm4gKiBpW3NtdW5bID0gYW5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDo0KiowMSA+IClzbXVuKHhhbSBybyA0KiowMS0gPCApc211bihuaW0gZmluXCkiXGVnbmFyIGZvIHR1byBzaSBrIHJvIG4gLG0iXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiluID08IGsgPTwgMSBkbmEgMDAxID08IG4gPTwgMSBkbmEgMDAxID08IG0gPTwgMSggdG9uIGZpblwpXTIgKyBuICogbVthdGFkKHRuaSA9IGtuXCkpXTIgKyBuICogbToyW2F0YWQgLHRuaShwYW0odHNpbCA9IHNtdW5uXCldMVthdGFkKHRuaSAsKV0wW2F0YWQodG5pID0gbiAsbW5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInlsbm8gayBubXVsb2MgdGEga29vTCI6InQie1s6InRzaWwiew=="},326:{x:"Find the arithmetic mean of positive entries. Let v₁, …, vₖ be the k selected entries. The formula applies when k > 0.",in:"One decimal matrix A.",out:"Print the value, or `NONE`.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(float, data[2:m * n + 2]))
if not (1 <= m <= 100 and 1 <= n <= 100 and len(nums) == m * n):
    raise ValueError("the size is wrong")
if not all(-10**4 <= v <= 10**4 for v in nums):
    raise ValueError("a number is out of range")
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,m:'<math display="block"><mrow><mi>A</mi><mo>=</mo><mfrac><mrow><msub><mi>v</mi><mn>1</mn></msub><mo>+</mo><msub><mi>v</mi><mn>2</mn></msub><mo>+</mo><mi>⋯</mi><mo>+</mo><msub><mi>v</mi><mi>k</mi></msub></mrow><mi>k</mi></mfrac></mrow></math>',real:1e-6,t:[["One zero entry",`1 1
0`,"NONE","zero"],["No entry is zero or positive",`1 3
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
-8`,"1.5","one"],["Negative values, zeros and positive values",`2 3
-4.5 7.5 0
0 3.5 -2.5`,"5.5","neg"],["Only zeros",`2 3
0 0 0
0 0 0`,"NONE","zero"],["A row and a column of zeros",`2 3
5.5 0 -2.5
0 0 0`,"5.5","zero"],["Everything on one line","2 3 2.5 0 -1 1 -3.5 2.5","2","layout"],["One value on each line",`2
3
2.5
0
-1
1
-3.5
2.5`,"2","layout"],["The same numbers, written in unusual ways",`+2 003
2.500 +.0 -1.
+1. -3.5 2.5`,"2","odd"],["Text where a number should be",`2 3
2.5 0 -1
1 -3.5 x`,0,"bad"],["Almost a number",`2 3
2.5 0 2,5
1 -3.5 2.5`,0,"bad"],["A number just below the limits",`2 3
-10000.01 0 -1
1 -3.5 2.5`,0,"out"],["A number just above the limits",`2 3
2.5 0 -1
1 -3.5 10000.01`,0,"out"],["A matrix without rows","0 3",0,"out"],["A matrix without columns","3 0",0,"out"],["A negative number of rows","-2 3",0,"out"],["A negative number of columns","3 -2",0,"out"],["One row more than the limits allow",`101 1
⟦i,101,1,9,319,1⟧`,0,"out"],["One column more than the limits allow",`1 101
⟦i,101,1,9,319⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`2 3
2.5 0 -1
1 -3.5`,0,"miss"],["A number too large for a float",`2 3
2.5 0 -1
1 -3.5 1e400`,0,"over"],["nan, which stands for “not a number”",`2 3
2.5 0 -1
1 -3.5 nan`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000 3
2.5 0 -1
1 -3.5 2.5`,0,"over"]],big:{tpl:`{n} {n}
⟦d,{nn},-10000,10000,319,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTI3LjIsNjA2LjAsNTUxLjBbOiJ5cCIsXTcyMzA2LDEyMTUxLDc0ODNbOiJzcGV0cyIsIi5zcmVibXVuIHdlZiBhIHlsbm8gc3BlZWsgdGkgLHhpcnRhbSBlaHQgc2VkaXNlQiAuaGNhZSByb2Ygc25vaXRhcmVwbyBmbyByZWJtdW4gZGV4aWYgYSBodGl3ICxlY25vIHNsbGVjIG4gt8IgbSBlaHQgZm8gaGNhZSBzdGlzaXYgdEkiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpbiC3wiBtKE8iOiJlbWl0IiwiblwpIlxFTk9OIlwgZXNsZSAwID4gdG51b2MgZmkgdG51b2MgLyBsYXRvdCh0bmlycG5cMSA9KyB0bnVvYyAgICAgICAgICAgIG5cdiA9KyBsYXRvdCAgICAgICAgICAgIG5cOjAgPiB2IGZpICAgICAgICBuXDp3b3IgbmkgdiByb2YgICAgblw6YSBuaSB3b3Igcm9mblwwID0gdG51b2NuXDAgPSBsYXRvdG5cblxdKW0oZWduYXIgbmkgaSByb2YgXW4gKiApMSArIGkoOm4gKiBpW3NtdW5bID0gYW5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDopc211biBuaSB2IHJvZiA0KiowMSA9PCB2ID08IDQqKjAxLShsbGEgdG9uIGZpblwpIlxnbm9ydyBzaSBlemlzIGVodCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KW4gKiBtID09IClzbXVuKG5lbCBkbmEgMDAxID08IG4gPTwgMSBkbmEgMDAxID08IG0gPTwgMSggdG9uIGZpblwpKV0yICsgbiAqIG06MlthdGFkICx0YW9sZihwYW0odHNpbCA9IHNtdW5uXCldMVthdGFkKHRuaSAsKV0wW2F0YWQodG5pID0gbiAsbW5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInRudW9jIGVodCBkbmEgbXVzIGVodCBwZWVLIjoidCJ7WzoidHNpbCJ7"},327:{x:"Add the border values. Count each cell once.",in:"One decimal matrix A.",out:"Print the value.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(float, data[2:m * n + 2]))
if not (1 <= m <= 100 and 1 <= n <= 100 and len(nums) == m * n):
    raise ValueError("the size is wrong")
if not all(-10**4 <= v <= 10**4 for v in nums):
    raise ValueError("a number is out of range")
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,real:1e-6,t:[["The single cell counts once",`1 1
0`,"0","zero"],["A one-row border has no duplicates",`1 3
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
-8`,"-12","one"],["Negative values, zeros and positive values",`2 3
-4.5 7.5 0
0 3.5 -2.5`,"4","neg"],["Only zeros",`2 3
0 0 0
0 0 0`,"0","zero"],["A row and a column of zeros",`2 3
5.5 0 -2.5
0 0 0`,"3","zero"],["Everything on one line","3 3 1 2 3 4 5 6 7 8 9","40","layout"],["One value on each line",`3
3
1
2
3
4
5
6
7
8
9`,"40","layout"],["The same numbers, written in unusual ways",`+3 003
1. +2.0 3.
+4. 5.0 6
7 8 9`,"40","odd"],["Text where a number should be",`3 3
1 2 3
4 5 6
7 8 two`,0,"bad"],["Almost a number",`3 3
1 2 3
4..5 5 6
7 8 9`,0,"bad"],["A number just below the limits",`3 3
-10000.01 2 3
4 5 6
7 8 9`,0,"out"],["A number just above the limits",`3 3
1 2 3
4 5 6
7 8 10000.01`,0,"out"],["A matrix without rows","0 3",0,"out"],["A matrix without columns","3 0",0,"out"],["A negative number of rows","-2 3",0,"out"],["A negative number of columns","3 -2",0,"out"],["One row more than the limits allow",`101 1
⟦i,101,1,9,320,1⟧`,0,"out"],["One column more than the limits allow",`1 101
⟦i,101,1,9,320⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3 3
1 2 3
4 5 6
7 8`,0,"miss"],["A number too large for a float",`3 3
1 2 3
4 5 6
7 8 1e400`,0,"over"],["nan, which stands for “not a number”",`3 3
1 2 3
4 5 6
7 8 nan`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000 3
1 2 3
4 5 6
7 8 9`,0,"over"]],big:{tpl:`{n} {n}
⟦d,{nn},-10000,10000,320,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTgzLjMsMTE3LjAsOTcxLjBbOiJ5cCIsXTIxNzk4LDI2MzIyLDI2NTVbOiJzcGV0cyIsIi5zcmVibXVuIHdlZiBhIHlsbm8gc3BlZWsgdGkgLHhpcnRhbSBlaHQgc2VkaXNlQiAuZXJhYyBkZWVuIHNyZW5yb2MgZWh0IG5laHQgdHViICxzcGV0cyA0IJKI4iApbiArIG0oMiBla2F0IGRsdW93IGVub2xhIHNlZGlzIHJ1b2YgZWh0IGdub2xhIGduaW9HIC5oY2FlIHJvZiBzbm9pdGFyZXBvIGZvIHJlYm11biBkZXhpZiBhIGh0aXcgLGVjbm8gc2xsZWMgbiC3wiBtIGVodCBmbyBoY2FlIHN0aXNpdiB0SSI6InlodyIsIikxKE8iOiJlY2FwcyIsIiluILfCIG0oTyI6ImVtaXQiLCJuXClsYXRvdCh0bmlycG5cXWpbXWlbYSA9KyBsYXRvdCAgICAgICAgICAgIG5cZWNubyBzdG51b2MgbGxpdHMgcmVucm9jIGEgIyAgIDopMSAtIG4gLDAoIG5pIGogcm8gKTEgLSBtICwwKCBuaSBpIGZpICAgICAgICBuXDopbihlZ25hciBuaSBqIHJvZiAgICBuXDopbShlZ25hciBuaSBpIHJvZm5cMCA9IGxhdG90blxuXF0pbShlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgPSBhblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOilzbXVuIG5pIHYgcm9mIDQqKjAxID08IHYgPTwgNCoqMDEtKGxsYSB0b24gZmluXCkiXGdub3J3IHNpIGV6aXMgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiAqIG0gPT0gKXNtdW4obmVsIGRuYSAwMDEgPTwgbiA9PCAxIGRuYSAwMDEgPTwgbSA9PCAxKCB0b24gZmluXCkpXTIgKyBuICogbToyW2F0YWQgLHRhb2xmKHBhbSh0c2lsID0gc211bm5cKV0xW2F0YWQodG5pICwpXTBbYXRhZCh0bmkgPSBuICxtblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwicmVkcm9iIGVodCByb2YgbGxlYyBoY2FlIHRzZVQiOiJ0IntbOiJ0c2lsIns="},328:{x:"Find the geometric mean of positive entries. Let v₁, …, vₖ be the k selected entries. The formula applies when k > 0.",in:"One decimal matrix A.",out:"Print the value, or `NONE`.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(float, data[2:m * n + 2]))
if not (1 <= m <= 100 and 1 <= n <= 100 and len(nums) == m * n):
    raise ValueError("the size is wrong")
if not all(-10**4 <= v <= 10**4 for v in nums):
    raise ValueError("a number is out of range")
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,m:'<math display="block"><mrow><mi>G</mi><mo>=</mo><mroot><mrow><msub><mi>v</mi><mn>1</mn></msub><mo>·</mo><msub><mi>v</mi><mn>2</mn></msub><mi>⋯</mi><msub><mi>v</mi><mi>k</mi></msub></mrow><mi>k</mi></mroot></mrow></math>',real:1e-6,t:[["One zero entry",`1 1
0`,"NONE","zero"],["No entry is zero or positive",`1 3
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
-8`,"1.414214","one"],["Negative values, zeros and positive values",`2 3
-4.5 7.5 0
0 3.5 -2.5`,"5.123475","neg"],["Only zeros",`2 3
0 0 0
0 0 0`,"NONE","zero"],["A row and a column of zeros",`2 3
5.5 0 -2.5
0 0 0`,"5.5","zero"],["Everything on one line","2 3 2.5 0 -1 1 -3.5 2.5","1.842016","layout"],["One value on each line",`2
3
2.5
0
-1
1
-3.5
2.5`,"1.842016","layout"],["The same numbers, written in unusual ways",`+2 003
2.500 +.0 -1.
+1. -3.5 2.5`,"1.842016","odd"],["Text where a number should be",`2 3
2.5 0 -1
1 -3.5 hello`,0,"bad"],["Almost a number",`2 3
2.5 0 --1.5
1 -3.5 2.5`,0,"bad"],["A number just below the limits",`2 3
-10000.01 0 -1
1 -3.5 2.5`,0,"out"],["A number just above the limits",`2 3
2.5 0 -1
1 -3.5 10000.01`,0,"out"],["A matrix without rows","0 3",0,"out"],["A matrix without columns","3 0",0,"out"],["A negative number of rows","-2 3",0,"out"],["A negative number of columns","3 -2",0,"out"],["One row more than the limits allow",`101 1
⟦i,101,1,9,321,1⟧`,0,"out"],["One column more than the limits allow",`1 101
⟦i,101,1,9,321⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`2 3
2.5 0 -1
1 -3.5`,0,"miss"],["A number too large for a float",`2 3
2.5 0 -1
1 -3.5 1e400`,0,"over"],["nan, which stands for “not a number”",`2 3
2.5 0 -1
1 -3.5 nan`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000 3
2.5 0 -1
1 -3.5 2.5`,0,"over"]],big:{tpl:`{n} {n}
⟦d,{nn},-10000,10000,321,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTM0LjMsOTU2LjAsNzYxLjBbOiJ5cCIsXTAxMTA2LDQwMTUxLDYzODNbOiJzcGV0cyIsIi4wMDAsMDAxIHdvbGViIHN5YXRzIHNtaHRpcmFnb2wgZWh0IGZvIG11cyBlaHQgO3Rhb2xmIGEgcm9mIGVncmFsIG9vdCByYWYgLDAwMCwwMSByZXdvcCBlaHQgb3QgtIHiMDEgaGNhZXIgZGx1b2MgZmxlc3RpIHRjdWRvcnAgZWhUIC5oY2FlIHJvZiBzbm9pdGFyZXBvIGZvIHJlYm11biBkZXhpZiBhIGh0aXcgLGVjbm8gc2xsZWMgbiC3wiBtIGVodCBmbyBoY2FlIHN0aXNpdiB0SSI6InlodyIsIikxKE8iOiJlY2FwcyIsIiluILfCIG0oTyI6ImVtaXQiLCJuXCkiXEVOT04iXCBlc2xlIDAgPiB0bnVvYyBmaSApdG51b2MgLyBsYXRvdChweGUuaHRhbSh0bmlycG5cMSA9KyB0bnVvYyAgICAgICAgICAgIG5cc2dvbCBlaHQgZm8gbXVzIGVodCBzaSB0Y3Vkb3JwIGEgZm8gZ29sIGVodCAjICAgKXYoZ29sLmh0YW0gPSsgbGF0b3QgICAgICAgICAgICBuXDowID4gdiBmaSAgICAgICAgblw6d29yIG5pIHYgcm9mICAgIG5cOmEgbmkgd29yIHJvZm5cMCA9IHRudW9jblwwID0gbGF0b3RuXG5cXSltKGVnbmFyIG5pIGkgcm9mIF1uICogKTEgKyBpKDpuICogaVtzbXVuWyA9IGFuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KXNtdW4gbmkgdiByb2YgNCoqMDEgPTwgdiA9PCA0KiowMS0obGxhIHRvbiBmaW5cKSJcZ25vcncgc2kgZXppcyBlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiluICogbSA9PSApc211bihuZWwgZG5hIDAwMSA9PCBuID08IDEgZG5hIDAwMSA9PCBtID08IDEoIHRvbiBmaW5cKSldMiArIG4gKiBtOjJbYXRhZCAsdGFvbGYocGFtKHRzaWwgPSBzbXVublwpXTFbYXRhZCh0bmkgLCldMFthdGFkKHRuaSA9IG4gLG1uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaW5caHRhbSB0cm9wbWkiOiJjIiwiZ25peWxwaXRsdW0gZm8gZGFldHNuaSBzbWh0aXJhZ29sIGRkQSI6InQie1s6InRzaWwiew=="},329:{x:"Replace each negative entry by its absolute value.",in:"One decimal matrix A.",out:"Print the resulting matrix.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(float, data[2:m * n + 2]))
if not (1 <= m <= 100 and 1 <= n <= 100 and len(nums) == m * n):
    raise ValueError("the size is wrong")
if not all(-10**4 <= v <= 10**4 for v in nums):
    raise ValueError("a number is out of range")
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,real:1e-6,t:[["One zero entry",`1 1
0`,"0","zero"],["No entry is zero or positive",`1 3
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
8`,"one"],["Negative values, zeros and positive values",`2 3
-4.5 7.5 0
0 3.5 -2.5`,`4.5 7.5 0
0 3.5 2.5`,"neg"],["Only zeros",`2 3
0 0 0
0 0 0`,`0 0 0
0 0 0`,"zero"],["A row and a column of zeros",`2 3
5.5 0 -2.5
0 0 0`,`5.5 0 2.5
0 0 0`,"zero"],["Everything on one line","2 3 2.5 0 -1 1 -3.5 2.5",`2.5 0 1
1 3.5 2.5`,"layout"],["One value on each line",`2
3
2.5
0
-1
1
-3.5
2.5`,`2.5 0 1
1 3.5 2.5`,"layout"],["The same numbers, written in unusual ways",`+2 003
2.500 +.0 -1.
+1. -3.5 2.5`,`2.5 0 1
1 3.5 2.5`,"odd"],["Text where a number should be",`2 3
2.5 0 -1
1 -3.5 ?`,0,"bad"],["Almost a number",`2 3
2.5 0 3.5a
1 -3.5 2.5`,0,"bad"],["A number just below the limits",`2 3
-10000.01 0 -1
1 -3.5 2.5`,0,"out"],["A number just above the limits",`2 3
2.5 0 -1
1 -3.5 10000.01`,0,"out"],["A matrix without rows","0 3",0,"out"],["A matrix without columns","3 0",0,"out"],["A negative number of rows","-2 3",0,"out"],["A negative number of columns","3 -2",0,"out"],["One row more than the limits allow",`101 1
⟦i,101,1,9,322,1⟧`,0,"out"],["One column more than the limits allow",`1 101
⟦i,101,1,9,322⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`2 3
2.5 0 -1
1 -3.5`,0,"miss"],["A number too large for a float",`2 3
2.5 0 -1
1 -3.5 1e400`,0,"over"],["nan, which stands for “not a number”",`2 3
2.5 0 -1
1 -3.5 nan`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000 3
2.5 0 -1
1 -3.5 2.5`,0,"over"]],big:{tpl:`{n} {n}
⟦d,{nn},-10000,10000,322,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTk0LjUsMTMuMSwzODIuMFs6InlwIixdODAzMDUsODU2MjEsODAyM1s6InNwZXRzIiwiLmVtaXQgYSB0YSB3b3IgZW5vIHNkbGl1YiB0SSAuaGNhZSByb2Ygc25vaXRhcmVwbyBmbyByZWJtdW4gZGV4aWYgYSBodGl3ICxlY25vIHNsbGVjIG4gt8IgbSBlaHQgZm8gaGNhZSBzdGlzaXYgdEkiOiJ5aHciLCIpbihPIjoiZWNhcHMiLCIpbiC3wiBtKE8iOiJlbWl0IiwiblwpXXdvciBuaSB2IHJvZiApdihzYmFbKih0bmlycCAgICBuXDphIG5pIHdvciByb2ZuXG5cXSltKGVnbmFyIG5pIGkgcm9mIF1uICogKTEgKyBpKDpuICogaVtzbXVuWyA9IGFuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KXNtdW4gbmkgdiByb2YgNCoqMDEgPTwgdiA9PCA0KiowMS0obGxhIHRvbiBmaW5cKSJcZ25vcncgc2kgZXppcyBlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiluICogbSA9PSApc211bihuZWwgZG5hIDAwMSA9PCBuID08IDEgZG5hIDAwMSA9PCBtID08IDEoIHRvbiBmaW5cKSldMiArIG4gKiBtOjJbYXRhZCAsdGFvbGYocGFtKHRzaWwgPSBzbXVublwpXTFbYXRhZCh0bmkgLCldMFthdGFkKHRuaSA9IG4gLG1uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJlbWl0IGEgdGEgd29yIGVubyBlZ25haEMiOiJ0IntbOiJ0c2lsIns="},330:{x:"Round each entry to the nearest integer. At a half, round away from zero.",in:"One decimal matrix A.",out:"Print the resulting matrix.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(float, data[2:m * n + 2]))
if not (1 <= m <= 100 and 1 <= n <= 100 and len(nums) == m * n):
    raise ValueError("the size is wrong")
if not all(-10**4 <= v <= 10**4 for v in nums):
    raise ValueError("a number is out of range")
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,real:1e-6,t:[["A single zero",`1 1
0`,"0","zero"],["Both signs at a half-unit tie",`1 2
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
-3 4 0`,"neg"],["Negative values, zeros and positive values",`2 3
-4.5 7.5 0
0 3.5 -2.5`,`-5 8 0
0 4 -3`,"neg"],["Only zeros",`2 3
0 0 0
0 0 0`,`0 0 0
0 0 0`,"zero"],["A row and a column of zeros",`2 3
5.5 0 -2.5
0 0 0`,`6 0 -3
0 0 0`,"zero"],["Everything on one line","2 2 0.49 0.51 -2.7 3",`0 1
-3 3`,"layout"],["One value on each line",`2
2
0.49
0.51
-2.7
3`,`0 1
-3 3`,"layout"],["The same numbers, written in unusual ways",`+2 002
.4900 +.51
-2.70 +3.`,`0 1
-3 3`,"odd"],["Text where a number should be",`2 2
0.49 0.51
-2.7 ten`,0,"bad"],["Almost a number",`2 2
0.49 0.5.
-2.7 3`,0,"bad"],["A number just below the limits",`2 2
-10000.01 0.51
-2.7 3`,0,"out"],["A number just above the limits",`2 2
0.49 0.51
-2.7 10000.01`,0,"out"],["A matrix without rows","0 3",0,"out"],["A matrix without columns","3 0",0,"out"],["A negative number of rows","-2 3",0,"out"],["A negative number of columns","3 -2",0,"out"],["One row more than the limits allow",`101 1
⟦i,101,1,9,323,1⟧`,0,"out"],["One column more than the limits allow",`1 101
⟦i,101,1,9,323⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`2 2
0.49 0.51
-2.7`,0,"miss"],["A number too large for a float",`2 2
0.49 0.51
-2.7 1e400`,0,"over"],["nan, which stands for “not a number”",`2 2
0.49 0.51
-2.7 nan`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000 2
0.49 0.51
-2.7 3`,0,"over"]],big:{tpl:`{n} {n}
⟦d,{nn},-10000,10000,323,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTk0LjUsMS4xLDE5Mi4wWzoieXAiLF05MDMwNyw5NTY3MSw5NTQ0Wzoic3BldHMiLCIuZW1pdCBhIHRhIHdvciBlbm8gc2RsaXViIHRJIC5ydW9iaGdpZW4gbmV2ZSBlaHQgb3Qgc2V2bGFoIHNkbnVvciB0aSBlc3VhY2ViICwyIG90bmkgNS4yIHNucnV0ICkoZG51b3IgbndvIHMnbm9odHlQIC5oY2FlIHJvZiBzbm9pdGFyZXBvIGZvIHJlYm11biBkZXhpZiBhIGh0aXcgLGVjbm8gc2xsZWMgbiC3wiBtIGVodCBmbyBoY2FlIHN0aXNpdiB0SSI6InlodyIsIiluKE8iOiJlY2FwcyIsIiluILfCIG0oTyI6ImVtaXQiLCJuXCldd29yIG5pIHYgcm9mICl2KHRzZXJhZW5bKih0bmlycCAgICBuXDphIG5pIHdvciByb2ZuXG5cblxlemlzIGVzbGUgMCA8IHYgZmkgZXppcy0gbnJ1dGVyICAgIG5cMiBzaSAwMDEgLy8gKTA1ICsgMDUxKCBkbmEgLDA1MSBzaSA1LjEgOnNodGRlcmRudWggZWxvaHcgbmkgIyAgIDAwMSAvLyApMDUgKyApMDAxICogKXYoc2JhKGRudW9yKCA9IGV6aXMgICAgblw6KXYodHNlcmFlbiBmZWRuXG5cblxdKW0oZWduYXIgbmkgaSByb2YgXW4gKiApMSArIGkoOm4gKiBpW3NtdW5bID0gYW5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDopc211biBuaSB2IHJvZiA0KiowMSA9PCB2ID08IDQqKjAxLShsbGEgdG9uIGZpblwpIlxnbm9ydyBzaSBlemlzIGVodCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KW4gKiBtID09IClzbXVuKG5lbCBkbmEgMDAxID08IG4gPTwgMSBkbmEgMDAxID08IG0gPTwgMSggdG9uIGZpblwpKV0yICsgbiAqIG06MlthdGFkICx0YW9sZihwYW0odHNpbCA9IHNtdW5uXCldMVthdGFkKHRuaSAsKV0wW2F0YWQodG5pID0gbiAsbW5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsImtjYWIgbmdpcyBlaHQgdHVwIG5laHQgLGV6aXMgZWh0IGRudW9SIjoidCJ7WzoidHNpbCJ7"},331:{x:"Sum all entries in row k.",in:"One decimal matrix A. Next line gives row index k.",out:"Print the value.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴. 1 ≤ k ≤ m.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(float, data[2:m * n + 2]))
k = int(data[m * n + 2])
if not (1 <= m <= 100 and 1 <= n <= 100 and 1 <= k <= m):
    raise ValueError("m, n or k is out of range")
if not all(-10**4 <= v <= 10**4 for v in nums):
    raise ValueError("a number is out of range")
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,real:1e-6,t:[["A single cell belongs to one row and one column",`1 1
0
1`,"0","zero"],["Negative row",`1 3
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
4`,"-8","one"],["Negative values, zeros and positive values",`2 3
-4.5 7.5 0
0 3.5 -2.5
1`,"3","neg"],["Only zeros",`2 3
0 0 0
0 0 0
2`,"0","zero"],["A row and a column of zeros",`2 3
5.5 0 -2.5
0 0 0
2`,"0","zero"],["Everything on one line","2 3 2.5 0 -1 1 -3.5 2.5 2","0","layout"],["One value on each line",`2
3
2.5
0
-1
1
-3.5
2.5
2`,"0","layout"],["The same numbers, written in unusual ways",`+2 003
2.500 +.0 -1.
+1. -3.5 2.5
2`,"0","odd"],["Text where a number should be",`2 3
2.5 0 -1
1 -3.5 2.5
abc`,0,"bad"],["Almost a number",`2 3
2.5 0 1.2.3
1 -3.5 2.5
2`,0,"bad"],["A number just below the limits",`2 3
-10000.01 0 -1
1 -3.5 2.5
2`,0,"out"],["A number just above the limits",`2 3
2.5 0 -1
1 -3.5 10000.01
2`,0,"out"],["k is just below its limits",`2 3
2.5 0 -1
1 -3.5 2.5
0`,0,"out"],["k is just above its limits",`2 3
2.5 0 -1
1 -3.5 2.5
3`,0,"out"],["k is negative",`2 3
2.5 0 -1
1 -3.5 2.5
-3`,0,"out"],["A matrix without rows",`0 3
2`,0,"out"],["A matrix without columns",`3 0
2`,0,"out"],["A negative number of rows",`-2 3
2`,0,"out"],["A negative number of columns",`3 -2
2`,0,"out"],["One row more than the limits allow",`101 1
⟦i,101,1,9,324,1⟧
2`,0,"out"],["One column more than the limits allow",`1 101
⟦i,101,1,9,324⟧
2`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`2 3
2.5 0 -1
1 -3.5
2`,0,"miss"],["The last line is missing",`2 3
2.5 0 -1
1 -3.5 2.5`,0,"miss"],["A number too large for a float",`2 3
2.5 0 -1
1 -3.5 1e400
2`,0,"over"],["nan, which stands for “not a number”",`2 3
2.5 0 -1
1 -3.5 nan
2`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000 3
2.5 0 -1
1 -3.5 2.5
2`,0,"over"]],big:{tpl:`{n} {n}
⟦d,{nn},-10000,10000,324,{n}⟧
{h}`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTI4LjEsMjM0LjAsNjAxLjBbOiJ5cCIsXTExMzAzLDE2NjcsMTY5MVs6InNwZXRzIiwiLnNyZWJtdW4gd2VmIGEgeWxubyBzcGVlayB0aSAseGlydGFtIGVodCBzZWRpc2VCIC5zZWlydG5lIG4gc3RpIGZvIGhjYWUgcm9mIHBldHMgZW5vICxrIHdvciB0YSB5bG5vIHNrb29sIHRpICx0YWh0IHJldGZhIDtzcGV0cyBuILfCIG0gc2VrYXQgeGlydGFtIGVodCBnbmlkYWVSIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKW4gt8IgbShPIjoiZW1pdCIsIm5cKWxhdG90KHRuaXJwblx2ID0rIGxhdG90ICAgIG5cMSAtIGsgeGVkbmkgc2kgayB3b3IgIyAgICAgICAgICAgOl0xIC0ga1thIG5pIHYgcm9mblwwID0gbGF0b3RuXG5cXSltKGVnbmFyIG5pIGkgcm9mIF1uICogKTEgKyBpKDpuICogaVtzbXVuWyA9IGFuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KXNtdW4gbmkgdiByb2YgNCoqMDEgPTwgdiA9PCA0KiowMS0obGxhIHRvbiBmaW5cKSJcZWduYXIgZm8gdHVvIHNpIGsgcm8gbiAsbSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KW0gPTwgayA9PCAxIGRuYSAwMDEgPTwgbiA9PCAxIGRuYSAwMDEgPTwgbSA9PCAxKCB0b24gZmluXCldMiArIG4gKiBtW2F0YWQodG5pID0ga25cKSldMiArIG4gKiBtOjJbYXRhZCAsdGFvbGYocGFtKHRzaWwgPSBzbXVublwpXTFbYXRhZCh0bmkgLCldMFthdGFkKHRuaSA9IG4gLG1uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJ5bG5vIGsgd29yIHRhIGtvb0wiOiJ0IntbOiJ0c2lsIns="},332:{x:"Sum odd entries in column k.",in:"One integer matrix A. Next line gives column index k.",out:"Print the value.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴. 1 ≤ k ≤ n.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
k = int(data[m * n + 2])
if not (1 <= m <= 100 and 1 <= n <= 100 and 1 <= k <= n):
    raise ValueError("m, n or k is out of range")
if min(nums) < -10**4 or max(nums) > 10**4:
    raise ValueError("a number is out of range")
a = [nums[i * n:(i + 1) * n] for i in range(m)]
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
1`,"-6","one"],["Negative values, zeros and positive values",`2 3
-4 7 0
0 3 -2
1`,"0","neg"],["Only zeros",`2 3
0 0 0
0 0 0
2`,"0","zero"],["A row and a column of zeros",`2 3
5 0 -2
0 0 0
2`,"0","zero"],["A single zero",`1 1
0
1`,"0","zero"],["Everything on one line","2 3 3 4 5 6 -4 2 2","0","layout"],["One value on each line",`2
3
3
4
5
6
-4
2
2`,"0","layout"],["The same numbers, written in unusual ways",`+2 003
+03 +4 005
+06 -04 2
2`,"0","odd"],["Text where a number should be",`2 3
3 4 5
6 -4 2
x`,0,"bad"],["Almost a number",`2 3
3 4 3.5
6 -4 2
2`,0,"bad"],["A number just below the limits",`2 3
-10001 4 5
6 -4 2
2`,0,"out"],["A number just above the limits",`2 3
3 4 5
6 -4 10001
2`,0,"out"],["k is just below its limits",`2 3
3 4 5
6 -4 2
0`,0,"out"],["k is just above its limits",`2 3
3 4 5
6 -4 2
4`,0,"out"],["k is negative",`2 3
3 4 5
6 -4 2
-3`,0,"out"],["A matrix without rows",`0 3
2`,0,"out"],["A matrix without columns",`3 0
2`,0,"out"],["A negative number of rows",`-2 3
2`,0,"out"],["A negative number of columns",`3 -2
2`,0,"out"],["One row more than the limits allow",`101 1
⟦i,101,1,9,325,1⟧
2`,0,"out"],["One column more than the limits allow",`1 101
⟦i,101,1,9,325⟧
2`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`2 3
3 4 5
6 -4
2`,0,"miss"],["The last line is missing",`2 3
3 4 5
6 -4 2`,0,"miss"],["A number with 31 digits",`2 3
3 4 5
6 -4 2
1000000000000000000000000000000`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000 3
3 4 5
6 -4 2
2`,0,"over"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,325,{n}⟧
{h}`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTMwNy4wLDY2MS4wLDcyNDAuMFs6InlwIixdNDUzMDMsMTg2NywzNzkxWzoic3BldHMiLCIuc3JlYm11biB3ZWYgYSB5bG5vIHNwZWVrIHRpICx4aXJ0YW0gZWh0IHNlZGlzZUIgLnN3b3IgbSBlaHQgZm8gaGNhZSBmbyB5cnRuZSBlbm8geWxubyB0YSBza29vbCB0aSAsdGFodCByZXRmYSA7c3BldHMgbiC3wiBtIHNla2F0IHhpcnRhbSBlaHQgZ25pZGFlUiI6InlodyIsIikxKE8iOiJlY2FwcyIsIiluILfCIG0oTyI6ImVtaXQiLCJuXClsYXRvdCh0bmlycG5cXTEgLSBrW3dvciA9KyBsYXRvdCAgICAgICAgblwxIC0gayB4ZWRuaSBzaSBrIG5tdWxvYyAjICA6MCA9ISAyICUgXTEgLSBrW3dvciBmaSAgICBuXDphIG5pIHdvciByb2ZuXDAgPSBsYXRvdG5cblxdKW0oZWduYXIgbmkgaSByb2YgXW4gKiApMSArIGkoOm4gKiBpW3NtdW5bID0gYW5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDo0KiowMSA+IClzbXVuKHhhbSBybyA0KiowMS0gPCApc211bihuaW0gZmluXCkiXGVnbmFyIGZvIHR1byBzaSBrIHJvIG4gLG0iXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiluID08IGsgPTwgMSBkbmEgMDAxID08IG4gPTwgMSBkbmEgMDAxID08IG0gPTwgMSggdG9uIGZpblwpXTIgKyBuICogbVthdGFkKHRuaSA9IGtuXCkpXTIgKyBuICogbToyW2F0YWQgLHRuaShwYW0odHNpbCA9IHNtdW5uXCldMVthdGFkKHRuaSAsKV0wW2F0YWQodG5pID0gbiAsbW5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInlsbm8gayBubXVsb2MgdGEga29vTCI6InQie1s6InRzaWwiew=="},333:{x:"Sum perfect numbers.",in:"One integer matrix A.",out:"Print the value.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
if not (1 <= m <= 100 and 1 <= n <= 100 and len(nums) == m * n):
    raise ValueError("the size is wrong")
if min(nums) < -10**4 or max(nums) > 10**4:
    raise ValueError("a number is out of range")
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
-8`,"0","one"],["Negative values, zeros and positive values",`2 3
-4 7 0
0 3 -2`,"0","neg"],["Only zeros",`2 3
0 0 0
0 0 0`,"0","zero"],["A row and a column of zeros",`2 3
5 0 -2
0 0 0`,"0","zero"],["A single zero",`1 1
0`,"0","zero"],["Everything on one line","2 2 28 0 6 -1","34","layout"],["One value on each line",`2
2
28
0
6
-1`,"34","layout"],["The same numbers, written in unusual ways",`+2 002
+028 +0
006 -01`,"34","odd"],["Text where a number should be",`2 2
28 0
6 two`,0,"bad"],["Almost a number",`2 2
28 1O
6 -1`,0,"bad"],["A number just below the limits",`2 2
-10001 0
6 -1`,0,"out"],["A number just above the limits",`2 2
28 0
6 10001`,0,"out"],["A matrix without rows","0 3",0,"out"],["A matrix without columns","3 0",0,"out"],["A negative number of rows","-2 3",0,"out"],["A negative number of columns","3 -2",0,"out"],["One row more than the limits allow",`101 1
⟦i,101,1,9,326,1⟧`,0,"out"],["One column more than the limits allow",`1 101
⟦i,101,1,9,326⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`2 2
28 0
6`,0,"miss"],["A number with 31 digits",`2 2
28 0
6 1000000000000000000000000000000`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000 2
28 0
6 -1`,0,"over"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,326,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwxOiJmZXIiLF19XTE0LjEsMzQzLjAsNDc4MC4wWzoieXAiLF0yMTMwNiwyNjE1MSw3MzgzWzoic3BldHMiLCIucGV0cyBlbm8gc2VrYXQgdGVzIGVodCBuaSBwdSBldWxhdiBhIGduaWtvb0wgLnRpbWlsIGVodCBldm9iYSByYWYgLDYzMywwNTUsMzMgc2kgODIxLDggcmV0ZmEgcmVibXVuIHRjZWZyZXAgdHhlbiBlaFQiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpbiC3wiBtKE8iOiJlbWl0IiwiblwpbGF0b3QodG5pcnBuXHYgPSsgbGF0b3QgICAgICAgICAgICBuXDopdih0Y2VmcmVwX3NpIGZpICAgICAgICBuXDp3b3IgbmkgdiByb2YgICAgblw6YSBuaSB3b3Igcm9mblwwID0gbGF0b3RuXG5cblxUQ0VGUkVQIG5pIHYgbnJ1dGVyICAgIG5cOil2KHRjZWZyZXBfc2kgZmVkblxuXG5cNF4wMSBvdCBwdSByZWJtdW4gdGNlZnJlcCB5cmV2ZSAjICAgfTgyMTggLDY5NCAsODIgLDZ7ID0gVENFRlJFUG5cblxdKW0oZWduYXIgbmkgaSByb2YgXW4gKiApMSArIGkoOm4gKiBpW3NtdW5bID0gYW5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDo0KiowMSA+IClzbXVuKHhhbSBybyA0KiowMS0gPCApc211bihuaW0gZmluXCkiXGdub3J3IHNpIGV6aXMgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiAqIG0gPT0gKXNtdW4obmVsIGRuYSAwMDEgPTwgbiA9PCAxIGRuYSAwMDEgPTwgbSA9PCAxKCB0b24gZmluXCkpXTIgKyBuICogbToyW2F0YWQgLHRuaShwYW0odHNpbCA9IHNtdW5uXCldMVthdGFkKHRuaSAsKV0wW2F0YWQodG5pID0gbiAsbW5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInNyZWJtdW4gdGNlZnJlcCBlaHQgd29uSyI6InQieyx9XTIuMDIsMzMuNCwxMTkuMFs6InlwIixdNzcwNTk3LDkyNzU5MSw0Njg3NFs6InNwZXRzIiwiLrSB4jAxID0gViByb2YgMDAxIG90IHB1IDpzbm9pc2l2aWQgVpqI4iB0c29tIHRhIHNla2F0IHNyaWFwIG5pIHlydG5lIGVubyBmbyBzcm9zaXZpZCBlaHQgZ25pZG5pRiAueXJ0bmUgdHNlZ3JhbCBlaHQgc2kgViI6InlodyIsIikxKE8iOiJlY2FwcyIsIilWmojiILfCIG4gt8IgbShPIjoiZW1pdCIsIm5cKWxhdG90KHRuaXJwblx2ID0rIGxhdG90ICAgICAgICAgICAgblw6KXYodGNlZnJlcF9zaSBmaSAgICAgICAgblw6d29yIG5pIHYgcm9mICAgIG5cOmEgbmkgd29yIHJvZm5cMCA9IGxhdG90blxuXG5cdiA9PSBsYXRvdCBucnV0ZXIgICAgblwxID0rIGQgICAgICAgIG5cZCAvLyB2ID0rIGxhdG90ICAgICAgICAgICAgICAgIG5cOmQgLy8gdiA9ISBkIGZpICAgICAgICAgICAgblxkID0rIGxhdG90ICAgICAgICAgICAgblw6MCA9PSBkICUgdiBmaSAgICAgICAgblw6diA9PCBkICogZCBlbGlodyAgICBuXDIgPSBkICAgIG5cZCAvLyB2IGRuYSBkIHNyaWFwIG5pIGVtb2Mgc3Jvc2l2aWQgZWh0ICMgICAgICAgICAgICAgICAgMSA9IGxhdG90ICAgIG5cZXNsYUYgbnJ1dGVyICAgICAgICBuXDoyIDwgdiBmaSAgICBuXDopdih0Y2VmcmVwX3NpIGZlZG5cblxuXF0pbShlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgPSBhblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjQqKjAxID4gKXNtdW4oeGFtIHJvIDQqKjAxLSA8IClzbXVuKG5pbSBmaW5cKSJcZ25vcncgc2kgZXppcyBlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiluICogbSA9PSApc211bihuZWwgZG5hIDAwMSA9PCBuID08IDEgZG5hIDAwMSA9PCBtID08IDEoIHRvbiBmaW5cKSldMiArIG4gKiBtOjJbYXRhZCAsdG5pKHBhbSh0c2lsID0gc211bm5cKV0xW2F0YWQodG5pICwpXTBbYXRhZCh0bmkgPSBuICxtblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwieXJ0bmUgaGNhZSBmbyBzcm9zaXZpZCBlaHQgcHUgZGRBIjoidCJ7WzoidHNpbCJ7"},334:{x:"Count positive entries.",in:"One decimal matrix A.",out:"Print the count.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(float, data[2:m * n + 2]))
if not (1 <= m <= 100 and 1 <= n <= 100 and len(nums) == m * n):
    raise ValueError("the size is wrong")
if not all(-10**4 <= v <= 10**4 for v in nums):
    raise ValueError("a number is out of range")
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,real:1e-6,t:[["One zero entry",`1 1
0`,"0","zero"],["No entry is zero or positive",`1 3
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
-8`,"2","one"],["Negative values, zeros and positive values",`2 3
-4.5 7.5 0
0 3.5 -2.5`,"2","neg"],["Only zeros",`2 3
0 0 0
0 0 0`,"0","zero"],["A row and a column of zeros",`2 3
5.5 0 -2.5
0 0 0`,"1","zero"],["Everything on one line","2 3 2.5 0 -1 1 -3.5 2.5","3","layout"],["One value on each line",`2
3
2.5
0
-1
1
-3.5
2.5`,"3","layout"],["The same numbers, written in unusual ways",`+2 003
2.500 +.0 -1.
+1. -3.5 2.5`,"3","odd"],["Text where a number should be",`2 3
2.5 0 -1
1 -3.5 hello`,0,"bad"],["Almost a number",`2 3
2.5 0 --1.5
1 -3.5 2.5`,0,"bad"],["A number just below the limits",`2 3
-10000.01 0 -1
1 -3.5 2.5`,0,"out"],["A number just above the limits",`2 3
2.5 0 -1
1 -3.5 10000.01`,0,"out"],["A matrix without rows","0 3",0,"out"],["A matrix without columns","3 0",0,"out"],["A negative number of rows","-2 3",0,"out"],["A negative number of columns","3 -2",0,"out"],["One row more than the limits allow",`101 1
⟦i,101,1,9,327,1⟧`,0,"out"],["One column more than the limits allow",`1 101
⟦i,101,1,9,327⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`2 3
2.5 0 -1
1 -3.5`,0,"miss"],["A number too large for a float",`2 3
2.5 0 -1
1 -3.5 1e400`,0,"over"],["nan, which stands for “not a number”",`2 3
2.5 0 -1
1 -3.5 nan`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000 3
2.5 0 -1
1 -3.5 2.5`,0,"over"]],big:{tpl:`{n} {n}
⟦d,{nn},-10000,10000,327,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTk0LjIsNDY1LjAsODMxLjBbOiJ5cCIsXTY4MjU1LDMxOTMxLDcwNTNbOiJzcGV0cyIsIi5zcmVibXVuIHdlZiBhIHlsbm8gc3BlZWsgdGkgLHhpcnRhbSBlaHQgc2VkaXNlQiAuaGNhZSByb2Ygc25vaXRhcmVwbyBmbyByZWJtdW4gZGV4aWYgYSBodGl3ICxlY25vIHNsbGVjIG4gt8IgbSBlaHQgZm8gaGNhZSBzdGlzaXYgdEkiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpbiC3wiBtKE8iOiJlbWl0IiwiblwpdG51b2ModG5pcnBuXDEgPSsgdG51b2MgICAgICAgICAgICBuXDowID4gdiBmaSAgICAgICAgblw6d29yIG5pIHYgcm9mICAgIG5cOmEgbmkgd29yIHJvZm5cMCA9IHRudW9jblxuXF0pbShlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgPSBhblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOilzbXVuIG5pIHYgcm9mIDQqKjAxID08IHYgPTwgNCoqMDEtKGxsYSB0b24gZmluXCkiXGdub3J3IHNpIGV6aXMgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiAqIG0gPT0gKXNtdW4obmVsIGRuYSAwMDEgPTwgbiA9PCAxIGRuYSAwMDEgPTwgbSA9PCAxKCB0b24gZmluXCkpXTIgKyBuICogbToyW2F0YWQgLHRhb2xmKHBhbSh0c2lsID0gc211bm5cKV0xW2F0YWQodG5pICwpXTBbYXRhZCh0bmkgPSBuICxtblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwid29yIHliIHdvciBzbGxlYyBlaHQgaGd1b3JodCBvRyI6InQie1s6InRzaWwiew=="},335:{x:"Count prime entries.",in:"One integer matrix A.",out:"Print the count.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
if not (1 <= m <= 100 and 1 <= n <= 100 and len(nums) == m * n):
    raise ValueError("the size is wrong")
if min(nums) < -10**4 or max(nums) > 10**4:
    raise ValueError("a number is out of range")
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
-8`,"1","one"],["Negative values, zeros and positive values",`2 3
-4 7 0
0 3 -2`,"2","neg"],["Only zeros",`2 3
0 0 0
0 0 0`,"0","zero"],["A row and a column of zeros",`2 3
5 0 -2
0 0 0`,"1","zero"],["A single zero",`1 1
0`,"0","zero"],["Everything on one line","2 3 9 3 4 7 11 -5","3","layout"],["One value on each line",`2
3
9
3
4
7
11
-5`,"3","layout"],["The same numbers, written in unusual ways",`+2 003
+09 +3 004
+07 +11 -5`,"3","odd"],["Text where a number should be",`2 3
9 3 4
7 11 ?`,0,"bad"],["Almost a number",`2 3
9 3 5a
7 11 -5`,0,"bad"],["A number just below the limits",`2 3
-10001 3 4
7 11 -5`,0,"out"],["A number just above the limits",`2 3
9 3 4
7 11 10001`,0,"out"],["A matrix without rows","0 3",0,"out"],["A matrix without columns","3 0",0,"out"],["A negative number of rows","-2 3",0,"out"],["A negative number of columns","3 -2",0,"out"],["One row more than the limits allow",`101 1
⟦i,101,1,9,328,1⟧`,0,"out"],["One column more than the limits allow",`1 101
⟦i,101,1,9,328⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`2 3
9 3 4
7 11`,0,"miss"],["A number with 31 digits",`2 3
9 3 4
7 11 1000000000000000000000000000000`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000 3
9 3 4
7 11 -5`,0,"over"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,328,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwxOiJmZXIiLF19XTUuMSw4MzQuMCw1NTEuMFs6InlwIixdNjEyMTcsNjYwODEsODQ3NFs6InNwZXRzIiwiLnNldWxhdiAxICsgViBzZGxvaCBldmVpcyBlaFQgLnB1LWtvb2wgZW5vIHNla2F0IHlydG5lIG5hIGduaXRzZXQgLHRhaHQgcmV0ZkEgLrSB4jAxID0gViByb2YgMDAwLDcxIDplY25vIHNyZWJtdW4gViBnb2wgZ29sIFYgdHVvYmEgdHVvIHNlc3NvcmMgZXZlaXMgZWhUIC55cnRuZSB0c2VncmFsIGVodCBzaSBWIjoieWh3IiwiKVYoTyI6ImVjYXBzIiwiKW4gt8IgbSArIFYgZ29sIGdvbCBWKE8iOiJlbWl0IiwiblwpdG51b2ModG5pcnBuXDEgPSsgdG51b2MgICAgICAgICAgICBuXDopdihlbWlycF9zaSBmaSAgICAgICAgblw6d29yIG5pIHYgcm9mICAgIG5cOmEgbmkgd29yIHJvZm5cMCA9IHRudW9jblxuXG5cXXZbZXZlaXMgZG5hIDEgPiB2IG5ydXRlciAgICBuXDopdihlbWlycF9zaSBmZWRuXG5cblwpKWQgLDEgKyBwb3QgLGQgKiBkKGVnbmFyKG5lbCAqIF1lc2xhRlsgPSBdZDo6ZCAqIGRbZXZlaXMgICAgICAgIG5cOl1kW2V2ZWlzIGZpICAgIG5cOikxICsgKTUuMCAqKiBwb3QodG5pICwyKGVnbmFyIG5pIGQgcm9mblwpMSAtIHBvdCggKiBdZXVyVFsgKyBdZXNsYUYgLGVzbGFGWyA9IGV2ZWlzblwpMSAsKSlhICx4YW0ocGFtKHhhbSh4YW0gPSBwb3RuXC55cnRuZSB0c2VncmFsIGVodCBvdCBwdSAsZW1pcnAgaGNhZSBmbyBzZWxwaXRsdW0gZWh0IHR1byBzc29yYyA6c2VuZWh0c290YXJFIGZvIGV2ZWlTICNuXG5cXSltKGVnbmFyIG5pIGkgcm9mIF1uICogKTEgKyBpKDpuICogaVtzbXVuWyA9IGFuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6NCoqMDEgPiApc211bih4YW0gcm8gNCoqMDEtIDwgKXNtdW4obmltIGZpblwpIlxnbm9ydyBzaSBlemlzIGVodCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KW4gKiBtID09IClzbXVuKG5lbCBkbmEgMDAxID08IG4gPTwgMSBkbmEgMDAxID08IG0gPTwgMSggdG9uIGZpblwpKV0yICsgbiAqIG06MlthdGFkICx0bmkocGFtKHRzaWwgPSBzbXVublwpXTFbYXRhZCh0bmkgLCldMFthdGFkKHRuaSA9IG4gLG1uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJldmVpcyBhIGh0aXcgdHNyaWYgc2VtaXJwIGxsYSBkbmlGIjoidCJ7LH1dNDMuNCw2ODguMCwyMi4wWzoieXAiLF01MjQ5ODEsNTYxNTQsODgxMjFbOiJzcGV0cyIsIi60geIwMSA9IFYgcm9mIDAwMSBvdCBwdSA6c25vaXNpdmlkIFaaiOIgdHNvbSB0YSBzZWthdCB5cnRuZSBlbm8gZ25pdHNlVCAueXJ0bmUgdHNlZ3JhbCBlaHQgc2kgViI6InlodyIsIikxKE8iOiJlY2FwcyIsIilWmojiILfCIG4gt8IgbShPIjoiZW1pdCIsIm5cKXRudW9jKHRuaXJwblwxID0rIHRudW9jICAgICAgICAgICAgblw6KXYoZW1pcnBfc2kgZmkgICAgICAgIG5cOndvciBuaSB2IHJvZiAgICBuXDphIG5pIHdvciByb2ZuXDAgPSB0bnVvY25cblxuXGV1clQgbnJ1dGVyICAgIG5cMSA9KyBkICAgICAgICBuXGVzbGFGIG5ydXRlciAgICAgICAgICAgIG5cOjAgPT0gZCAlIHYgZmkgICAgICAgIG5cdGkgd29sZWIgcmVudHJhcCBhIHNhaCB0b29yIGVodCBldm9iYSByb3NpdmlkIGEgIyAgICAgICAgOnYgPTwgZCAqIGQgZWxpaHcgICAgblwyID0gZCAgICBuXGVzbGFGIG5ydXRlciAgICAgICAgblw6MiA8IHYgZmkgICAgblw6KXYoZW1pcnBfc2kgZmVkblxuXG5cXSltKGVnbmFyIG5pIGkgcm9mIF1uICogKTEgKyBpKDpuICogaVtzbXVuWyA9IGFuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6NCoqMDEgPiApc211bih4YW0gcm8gNCoqMDEtIDwgKXNtdW4obmltIGZpblwpIlxnbm9ydyBzaSBlemlzIGVodCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KW4gKiBtID09IClzbXVuKG5lbCBkbmEgMDAxID08IG4gPTwgMSBkbmEgMDAxID08IG0gPTwgMSggdG9uIGZpblwpKV0yICsgbiAqIG06MlthdGFkICx0bmkocGFtKHRzaWwgPSBzbXVublwpXTFbYXRhZCh0bmkgLCldMFthdGFkKHRuaSA9IG4gLG1uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJub2lzaXZpZCBsYWlydCB5YiB5cnRuZSBoY2FlIHRzZVQiOiJ0IntbOiJ0c2lsIns="},336:{x:"How many entries equal x?",in:"One decimal matrix A. Next line gives decimal x.",out:"Print the count.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴. −10⁴ ≤ x ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(float, data[2:m * n + 2]))
x = float(data[m * n + 2])
if not (1 <= m <= 100 and 1 <= n <= 100 and -10**4 <= x <= 10**4):
    raise ValueError("m, n or x is out of range")
if not all(-10**4 <= v <= 10**4 for v in nums):
    raise ValueError("a number is out of range")
a = [nums[i * n:(i + 1) * n] for i in range(m)]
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
-10000`,"0","one"],["Negative values, zeros and positive values",`2 3
-4.5 7.5 0
0 3.5 -2.5
-4`,"0","neg"],["Only zeros",`2 3
0 0 0
0 0 0
0`,"6","zero"],["A row and a column of zeros",`2 3
5.5 0 -2.5
0 0 0
0`,"4","zero"],["A single zero",`1 1
0
0`,"1","zero"],["Everything on one line","2 3 2.5 0 -1 1 -3.5 2.5 2.5","2","layout"],["One value on each line",`2
3
2.5
0
-1
1
-3.5
2.5
2.5`,"2","layout"],["The same numbers, written in unusual ways",`+2 003
2.500 +.0 -1.
+1. -3.5 2.5
2.5`,"2","odd"],["Text where a number should be",`2 3
2.5 0 -1
1 -3.5 2.5
ten`,0,"bad"],["Almost a number",`2 3
2.5 0 0.5.
1 -3.5 2.5
2.5`,0,"bad"],["A number just below the limits",`2 3
-10000.01 0 -1
1 -3.5 2.5
2.5`,0,"out"],["A number just above the limits",`2 3
2.5 0 -1
1 -3.5 2.5
10000.01`,0,"out"],["A matrix without rows",`0 3
2.5`,0,"out"],["A matrix without columns",`3 0
2.5`,0,"out"],["A negative number of rows",`-2 3
2.5`,0,"out"],["A negative number of columns",`3 -2
2.5`,0,"out"],["One row more than the limits allow",`101 1
⟦i,101,1,9,329,1⟧
2.5`,0,"out"],["One column more than the limits allow",`1 101
⟦i,101,1,9,329⟧
2.5`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`2 3
2.5 0 -1
1 -3.5
2.5`,0,"miss"],["The last line is missing",`2 3
2.5 0 -1
1 -3.5 2.5`,0,"miss"],["A number too large for a float",`2 3
2.5 0 -1
1 -3.5 2.5
1e400`,0,"over"],["nan, which stands for “not a number”",`2 3
2.5 0 -1
1 -3.5 2.5
nan`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000 3
2.5 0 -1
1 -3.5 2.5
2.5`,0,"over"]],big:{tpl:`{n} {n}
⟦d,{nn},-10000,10000,329,{n}⟧
0.5`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTQxLjIsMjUuMCwxMzEuMFs6InlwIixdMTEzMDUsMTY2MjEsMTEyM1s6InNwZXRzIiwiLnNyZWJtdW4gd2VmIGEgeWxubyBzcGVlayB0aSAseGlydGFtIGVodCBzZWRpc2VCIC5oY2FlIHJvZiBzbm9pdGFyZXBvIGZvIHJlYm11biBkZXhpZiBhIGh0aXcgLGVjbm8gc2xsZWMgbiC3wiBtIGVodCBmbyBoY2FlIHN0aXNpdiB0SSI6InlodyIsIikxKE8iOiJlY2FwcyIsIiluILfCIG0oTyI6ImVtaXQiLCJuXCl0bnVvYyh0bmlycG5cMSA9KyB0bnVvYyAgICAgICAgICAgIG5cOnggPT0gdiBmaSAgICAgICAgblw6d29yIG5pIHYgcm9mICAgIG5cOmEgbmkgd29yIHJvZm5cMCA9IHRudW9jblxuXF0pbShlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgPSBhblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOilzbXVuIG5pIHYgcm9mIDQqKjAxID08IHYgPTwgNCoqMDEtKGxsYSB0b24gZmluXCkiXGVnbmFyIGZvIHR1byBzaSB4IHJvIG4gLG0iXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOik0KiowMSA9PCB4ID08IDQqKjAxLSBkbmEgMDAxID08IG4gPTwgMSBkbmEgMDAxID08IG0gPTwgMSggdG9uIGZpblwpXTIgKyBuICogbVthdGFkKHRhb2xmID0geG5cKSldMiArIG4gKiBtOjJbYXRhZCAsdGFvbGYocGFtKHRzaWwgPSBzbXVublwpXTFbYXRhZCh0bmkgLCldMFthdGFkKHRuaSA9IG4gLG1uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJ3b3IgeWIgd29yIHNsbGVjIGVodCBoZ3Vvcmh0IG9HIjoidCJ7WzoidHNpbCJ7"},337:{x:"Count the decimal digits in all entries.",in:"One integer matrix A.",out:"Print the count.",lim:"1 ≤ m, n ≤ 100, 1 ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
if not (1 <= m <= 100 and 1 <= n <= 100 and len(nums) == m * n):
    raise ValueError("the size is wrong")
if min(nums) < 1 or max(nums) > 10**4:
    raise ValueError("a number is out of range")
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
10000`,"12","layout"],["The same numbers, written in unusual ways",`+2 002
+0123 +999
001 +010000`,"12","odd"],["Text where a number should be",`2 2
123 999
1 abc`,0,"bad"],["Almost a number",`2 2
123 12x
1 10000`,0,"bad"],["A number just below the limits",`2 2
0 999
1 10000`,0,"out"],["A number just above the limits",`2 2
123 999
1 10001`,0,"out"],["A value is negative",`2 2
-3 999
1 10000`,0,"out"],["A matrix without rows","0 3",0,"out"],["A matrix without columns","3 0",0,"out"],["A negative number of rows","-2 3",0,"out"],["A negative number of columns","3 -2",0,"out"],["One row more than the limits allow",`101 1
⟦i,101,1,9,330,1⟧`,0,"out"],["One column more than the limits allow",`1 101
⟦i,101,1,9,330⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`2 2
123 999
1`,0,"miss"],["A number with 31 digits",`2 2
123 999
1 1000000000000000000000000000000`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000 2
123 999
1 10000`,0,"over"]],big:{tpl:`{n} {n}
⟦i,{nn},1,10000,330,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTEuMiw5NC4wLDUyMS4wWzoieXAiLF0wMTMwNSwwNjYyMSwwMTIzWzoic3BldHMiLCIuc3JlYm11biB3ZWYgYSB5bG5vIHNwZWVrIHRpICx4aXJ0YW0gZWh0IHNlZGlzZUIgLjUgdHNvbSB0YSA6c3RpZ2lkIGZvIHJlYm11biBzdGkgc2kgZCBlcmVodyAsc3BldHMgZCBzZWthdCB0eGV0IHNhIHJlYm11biBhIGduaXRpclcgLmVjbm8gc2xsZWMgbiC3wiBtIGVodCBmbyBoY2FlIHN0aXNpdiB0SSI6InlodyIsIikxKE8iOiJlY2FwcyIsIilkILfCIG4gt8IgbShPIjoiZW1pdCIsIm5cKXRudW9jKHRuaXJwblwpKXYocnRzKG5lbCA9KyB0bnVvYyAgICAgICAgblw6d29yIG5pIHYgcm9mICAgIG5cOmEgbmkgd29yIHJvZm5cMCA9IHRudW9jblxuXF0pbShlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgPSBhblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjQqKjAxID4gKXNtdW4oeGFtIHJvIDEgPCApc211bihuaW0gZmluXCkiXGdub3J3IHNpIGV6aXMgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiAqIG0gPT0gKXNtdW4obmVsIGRuYSAwMDEgPTwgbiA9PCAxIGRuYSAwMDEgPTwgbSA9PCAxKCB0b24gZmluXCkpXTIgKyBuICogbToyW2F0YWQgLHRuaShwYW0odHNpbCA9IHNtdW5uXCldMVthdGFkKHRuaSAsKV0wW2F0YWQodG5pID0gbiAsbW5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsIndvciB5YiB3b3Igc2xsZWMgZWh0IGhndW9yaHQgb0ciOiJ0IntbOiJ0c2lsIns="},338:{x:"Count positive entries in row k.",in:"One decimal matrix A. Next line gives row index k.",out:"Print the count.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴. 1 ≤ k ≤ m.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(float, data[2:m * n + 2]))
k = int(data[m * n + 2])
if not (1 <= m <= 100 and 1 <= n <= 100 and 1 <= k <= m):
    raise ValueError("m, n or k is out of range")
if not all(-10**4 <= v <= 10**4 for v in nums):
    raise ValueError("a number is out of range")
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,real:1e-6,t:[["A single cell belongs to one row and one column",`1 1
0
1`,"0","zero"],["Negative row",`1 3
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
4`,"0","one"],["Negative values, zeros and positive values",`2 3
-4.5 7.5 0
0 3.5 -2.5
1`,"1","neg"],["Only zeros",`2 3
0 0 0
0 0 0
2`,"0","zero"],["A row and a column of zeros",`2 3
5.5 0 -2.5
0 0 0
2`,"0","zero"],["Everything on one line","2 3 2.5 0 -1 1 -3.5 2.5 2","2","layout"],["One value on each line",`2
3
2.5
0
-1
1
-3.5
2.5
2`,"2","layout"],["The same numbers, written in unusual ways",`+2 003
2.500 +.0 -1.
+1. -3.5 2.5
2`,"2","odd"],["Text where a number should be",`2 3
2.5 0 -1
1 -3.5 2.5
x`,0,"bad"],["Almost a number",`2 3
2.5 0 2,5
1 -3.5 2.5
2`,0,"bad"],["A number just below the limits",`2 3
-10000.01 0 -1
1 -3.5 2.5
2`,0,"out"],["A number just above the limits",`2 3
2.5 0 -1
1 -3.5 10000.01
2`,0,"out"],["k is just below its limits",`2 3
2.5 0 -1
1 -3.5 2.5
0`,0,"out"],["k is just above its limits",`2 3
2.5 0 -1
1 -3.5 2.5
3`,0,"out"],["k is negative",`2 3
2.5 0 -1
1 -3.5 2.5
-3`,0,"out"],["A matrix without rows",`0 3
2`,0,"out"],["A matrix without columns",`3 0
2`,0,"out"],["A negative number of rows",`-2 3
2`,0,"out"],["A negative number of columns",`3 -2
2`,0,"out"],["One row more than the limits allow",`101 1
⟦i,101,1,9,331,1⟧
2`,0,"out"],["One column more than the limits allow",`1 101
⟦i,101,1,9,331⟧
2`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`2 3
2.5 0 -1
1 -3.5
2`,0,"miss"],["The last line is missing",`2 3
2.5 0 -1
1 -3.5 2.5`,0,"miss"],["A number too large for a float",`2 3
2.5 0 -1
1 -3.5 1e400
2`,0,"over"],["nan, which stands for “not a number”",`2 3
2.5 0 -1
1 -3.5 nan
2`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000 3
2.5 0 -1
1 -3.5 2.5
2`,0,"over"]],big:{tpl:`{n} {n}
⟦d,{nn},-10000,10000,331,{n}⟧
{h}`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTQ5LjEsMjQuMCw2MDEuMFs6InlwIixdMzYzMDMsNzc2Nyw1NzkxWzoic3BldHMiLCIuc3JlYm11biB3ZWYgYSB5bG5vIHNwZWVrIHRpICx4aXJ0YW0gZWh0IHNlZGlzZUIgLnNlaXJ0bmUgbiBzdGkgZm8gaGNhZSByb2YgcGV0cyBlbm8gLGsgd29yIHRhIHlsbm8gc2tvb2wgdGkgLHRhaHQgcmV0ZmEgO3NwZXRzIG4gt8IgbSBzZWthdCB4aXJ0YW0gZWh0IGduaWRhZVIiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpbiC3wiBtKE8iOiJlbWl0IiwiblwpdG51b2ModG5pcnBuXDEgPSsgdG51b2MgICAgICAgIG5cOjAgPiB2IGZpICAgIG5cMSAtIGsgeGVkbmkgc2kgayB3b3IgIyAgICAgICAgICAgOl0xIC0ga1thIG5pIHYgcm9mblwwID0gdG51b2NuXG5cXSltKGVnbmFyIG5pIGkgcm9mIF1uICogKTEgKyBpKDpuICogaVtzbXVuWyA9IGFuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KXNtdW4gbmkgdiByb2YgNCoqMDEgPTwgdiA9PCA0KiowMS0obGxhIHRvbiBmaW5cKSJcZWduYXIgZm8gdHVvIHNpIGsgcm8gbiAsbSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KW0gPTwgayA9PCAxIGRuYSAwMDEgPTwgbiA9PCAxIGRuYSAwMDEgPTwgbSA9PCAxKCB0b24gZmluXCldMiArIG4gKiBtW2F0YWQodG5pID0ga25cKSldMiArIG4gKiBtOjJbYXRhZCAsdGFvbGYocGFtKHRzaWwgPSBzbXVublwpXTFbYXRhZCh0bmkgLCldMFthdGFkKHRuaSA9IG4gLG1uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJ5bG5vIGsgd29yIHRhIGtvb0wiOiJ0IntbOiJ0c2lsIns="},339:{x:"Count perfect numbers in row k.",in:"One integer matrix A. Next line gives row index k.",out:"Print the count.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴. 1 ≤ k ≤ m.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
k = int(data[m * n + 2])
if not (1 <= m <= 100 and 1 <= n <= 100 and 1 <= k <= m):
    raise ValueError("m, n or k is out of range")
if min(nums) < -10**4 or max(nums) > 10**4:
    raise ValueError("a number is out of range")
a = [nums[i * n:(i + 1) * n] for i in range(m)]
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
4`,"0","one"],["Negative values, zeros and positive values",`2 3
-4 7 0
0 3 -2
1`,"0","neg"],["Only zeros",`2 3
0 0 0
0 0 0
2`,"0","zero"],["A row and a column of zeros",`2 3
5 0 -2
0 0 0
2`,"0","zero"],["A single zero",`1 1
0
1`,"0","zero"],["Everything on one line","2 2 28 0 6 -1 2","1","layout"],["One value on each line",`2
2
28
0
6
-1
2`,"1","layout"],["The same numbers, written in unusual ways",`+2 002
+028 +0
006 -01
+2`,"1","odd"],["Text where a number should be",`2 2
28 0
6 -1
two`,0,"bad"],["Almost a number",`2 2
28 1O
6 -1
2`,0,"bad"],["A number just below the limits",`2 2
-10001 0
6 -1
2`,0,"out"],["A number just above the limits",`2 2
28 0
6 10001
2`,0,"out"],["k is just below its limits",`2 2
28 0
6 -1
0`,0,"out"],["k is just above its limits",`2 2
28 0
6 -1
3`,0,"out"],["k is negative",`2 2
28 0
6 -1
-3`,0,"out"],["A matrix without rows",`0 3
2`,0,"out"],["A matrix without columns",`3 0
2`,0,"out"],["A negative number of rows",`-2 3
2`,0,"out"],["A negative number of columns",`3 -2
2`,0,"out"],["One row more than the limits allow",`101 1
⟦i,101,1,9,332,1⟧
2`,0,"out"],["One column more than the limits allow",`1 101
⟦i,101,1,9,332⟧
2`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`2 2
28 0
6
2`,0,"miss"],["The last line is missing",`2 2
28 0
6 -1`,0,"miss"],["A number with 31 digits",`2 2
28 0
6 -1
1000000000000000000000000000000`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000 2
28 0
6 -1
2`,0,"over"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,332,{n}⟧
{h}`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTI3OC4wLDY5MS4wLDE3NDAuMFs6InlwIixdMzE0MDMsMzE3Nyw4ODkxWzoic3BldHMiLCIucGV0cyBlbm8gc2VrYXQgdGVzIGVodCBuaSBwdSBldWxhdiBhIGduaWtvb0wgLnNyZWJtdW4gd2VmIGEgeWxubyBzcGVlayB0aSAseGlydGFtIGVodCBzZWRpc2VCIC5zZWlydG5lIG4gc3RpIGZvIGhjYWUgcm9mIHBldHMgZW5vICxrIHdvciB0YSB5bG5vIHNrb29sIHRpICx0YWh0IHJldGZhIDtzcGV0cyBuILfCIG0gc2VrYXQgeGlydGFtIGVodCBnbmlkYWVSIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKW4gt8IgbShPIjoiZW1pdCIsIm5cKXRudW9jKHRuaXJwblwxID0rIHRudW9jICAgICAgICBuXDopdih0Y2VmcmVwX3NpIGZpICAgIG5cMSAtIGsgeGVkbmkgc2kgayB3b3IgIyAgICAgICAgICAgOl0xIC0ga1thIG5pIHYgcm9mblwwID0gdG51b2NuXG5cblxUQ0VGUkVQIG5pIHYgbnJ1dGVyICAgIG5cOil2KHRjZWZyZXBfc2kgZmVkblxuXG5cNF4wMSBvdCBwdSByZWJtdW4gdGNlZnJlcCB5cmV2ZSAjICAgfTgyMTggLDY5NCAsODIgLDZ7ID0gVENFRlJFUG5cblxdKW0oZWduYXIgbmkgaSByb2YgXW4gKiApMSArIGkoOm4gKiBpW3NtdW5bID0gYW5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDo0KiowMSA+IClzbXVuKHhhbSBybyA0KiowMS0gPCApc211bihuaW0gZmluXCkiXGVnbmFyIGZvIHR1byBzaSBrIHJvIG4gLG0iXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiltID08IGsgPTwgMSBkbmEgMDAxID08IG4gPTwgMSBkbmEgMDAxID08IG0gPTwgMSggdG9uIGZpblwpXTIgKyBuICogbVthdGFkKHRuaSA9IGtuXCkpXTIgKyBuICogbToyW2F0YWQgLHRuaShwYW0odHNpbCA9IHNtdW5uXCldMVthdGFkKHRuaSAsKV0wW2F0YWQodG5pID0gbiAsbW5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInNyZWJtdW4gdGNlZnJlcCBlaHQgd29uSyI6InQie1s6InRzaWwiew=="},340:{x:"Count negative entries in column k.",in:"One decimal matrix A. Next line gives column index k.",out:"Print the count.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴. 1 ≤ k ≤ n.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(float, data[2:m * n + 2]))
k = int(data[m * n + 2])
if not (1 <= m <= 100 and 1 <= n <= 100 and 1 <= k <= n):
    raise ValueError("m, n or k is out of range")
if not all(-10**4 <= v <= 10**4 for v in nums):
    raise ValueError("a number is out of range")
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,real:1e-6,t:[["Zero",`1 1
0
1`,"0","zero"],["One negative entry",`1 3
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
1`,"2","one"],["Negative values, zeros and positive values",`2 3
-4.5 7.5 0
0 3.5 -2.5
1`,"1","neg"],["Only zeros",`2 3
0 0 0
0 0 0
2`,"0","zero"],["A row and a column of zeros",`2 3
5.5 0 -2.5
0 0 0
2`,"0","zero"],["Everything on one line","2 3 2.5 0 -1 1 -3.5 2.5 2","1","layout"],["One value on each line",`2
3
2.5
0
-1
1
-3.5
2.5
2`,"1","layout"],["The same numbers, written in unusual ways",`+2 003
2.500 +.0 -1.
+1. -3.5 2.5
2`,"1","odd"],["Text where a number should be",`2 3
2.5 0 -1
1 -3.5 2.5
hello`,0,"bad"],["Almost a number",`2 3
2.5 0 --1.5
1 -3.5 2.5
2`,0,"bad"],["A number just below the limits",`2 3
-10000.01 0 -1
1 -3.5 2.5
2`,0,"out"],["A number just above the limits",`2 3
2.5 0 -1
1 -3.5 10000.01
2`,0,"out"],["k is just below its limits",`2 3
2.5 0 -1
1 -3.5 2.5
0`,0,"out"],["k is just above its limits",`2 3
2.5 0 -1
1 -3.5 2.5
4`,0,"out"],["k is negative",`2 3
2.5 0 -1
1 -3.5 2.5
-3`,0,"out"],["A matrix without rows",`0 3
2`,0,"out"],["A matrix without columns",`3 0
2`,0,"out"],["A negative number of rows",`-2 3
2`,0,"out"],["A negative number of columns",`3 -2
2`,0,"out"],["One row more than the limits allow",`101 1
⟦i,101,1,9,333,1⟧
2`,0,"out"],["One column more than the limits allow",`1 101
⟦i,101,1,9,333⟧
2`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`2 3
2.5 0 -1
1 -3.5
2`,0,"miss"],["The last line is missing",`2 3
2.5 0 -1
1 -3.5 2.5`,0,"miss"],["A number too large for a float",`2 3
2.5 0 -1
1 -3.5 1e400
2`,0,"over"],["nan, which stands for “not a number”",`2 3
2.5 0 -1
1 -3.5 nan
2`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000 3
2.5 0 -1
1 -3.5 2.5
2`,0,"over"]],big:{tpl:`{n} {n}
⟦d,{nn},-10000,10000,333,{n}⟧
{h}`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTguMSw4MTQuMCw2MDEuMFs6InlwIixdNTYzMDMsNzg2NywyNzkxWzoic3BldHMiLCIuc3JlYm11biB3ZWYgYSB5bG5vIHNwZWVrIHRpICx4aXJ0YW0gZWh0IHNlZGlzZUIgLnN3b3IgbSBlaHQgZm8gaGNhZSBmbyB5cnRuZSBlbm8geWxubyB0YSBza29vbCB0aSAsdGFodCByZXRmYSA7c3BldHMgbiC3wiBtIHNla2F0IHhpcnRhbSBlaHQgZ25pZGFlUiI6InlodyIsIikxKE8iOiJlY2FwcyIsIiluILfCIG0oTyI6ImVtaXQiLCJuXCl0bnVvYyh0bmlycG5cMSA9KyB0bnVvYyAgICAgICAgblwxIC0gayB4ZWRuaSBzaSBrIG5tdWxvYyAjICAgICAgIDowIDwgXTEgLSBrW3dvciBmaSAgICBuXDphIG5pIHdvciByb2ZuXDAgPSB0bnVvY25cblxdKW0oZWduYXIgbmkgaSByb2YgXW4gKiApMSArIGkoOm4gKiBpW3NtdW5bID0gYW5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDopc211biBuaSB2IHJvZiA0KiowMSA9PCB2ID08IDQqKjAxLShsbGEgdG9uIGZpblwpIlxlZ25hciBmbyB0dW8gc2kgayBybyBuICxtIlwocm9yckVldWxhViBlc2lhciAgICBuXDopbiA9PCBrID08IDEgZG5hIDAwMSA9PCBuID08IDEgZG5hIDAwMSA9PCBtID08IDEoIHRvbiBmaW5cKV0yICsgbiAqIG1bYXRhZCh0bmkgPSBrblwpKV0yICsgbiAqIG06MlthdGFkICx0YW9sZihwYW0odHNpbCA9IHNtdW5uXCldMVthdGFkKHRuaSAsKV0wW2F0YWQodG5pID0gbiAsbW5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInlsbm8gayBubXVsb2MgdGEga29vTCI6InQie1s6InRzaWwiew=="},341:{x:"How many border cells have positive values?",in:"One decimal matrix A.",out:"Print the count.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(float, data[2:m * n + 2]))
if not (1 <= m <= 100 and 1 <= n <= 100 and len(nums) == m * n):
    raise ValueError("the size is wrong")
if not all(-10**4 <= v <= 10**4 for v in nums):
    raise ValueError("a number is out of range")
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,real:1e-6,t:[["A single cell belongs to one row and one column",`1 1
0`,"0","zero"],["Only one row, with no cells above or below",`1 3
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
-8`,"2","one"],["Negative values, zeros and positive values",`2 3
-4.5 7.5 0
0 3.5 -2.5`,"2","neg"],["Only zeros",`2 3
0 0 0
0 0 0`,"0","zero"],["A row and a column of zeros",`2 3
5.5 0 -2.5
0 0 0`,"1","zero"],["Everything on one line","3 3 1 2 3 4 5 6 7 8 9","8","layout"],["One value on each line",`3
3
1
2
3
4
5
6
7
8
9`,"8","layout"],["The same numbers, written in unusual ways",`+3 003
1. +2.0 3.
+4. 5.0 6
7 8 9`,"8","odd"],["Text where a number should be",`3 3
1 2 3
4 5 6
7 8 ?`,0,"bad"],["Almost a number",`3 3
1 2 3
3.5a 5 6
7 8 9`,0,"bad"],["A number just below the limits",`3 3
-10000.01 2 3
4 5 6
7 8 9`,0,"out"],["A number just above the limits",`3 3
1 2 3
4 5 6
7 8 10000.01`,0,"out"],["A matrix without rows","0 3",0,"out"],["A matrix without columns","3 0",0,"out"],["A negative number of rows","-2 3",0,"out"],["A negative number of columns","3 -2",0,"out"],["One row more than the limits allow",`101 1
⟦i,101,1,9,334,1⟧`,0,"out"],["One column more than the limits allow",`1 101
⟦i,101,1,9,334⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3 3
1 2 3
4 5 6
7 8`,0,"miss"],["A number too large for a float",`3 3
1 2 3
4 5 6
7 8 1e400`,0,"over"],["nan, which stands for “not a number”",`3 3
1 2 3
4 5 6
7 8 nan`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000 3
1 2 3
4 5 6
7 8 9`,0,"over"]],big:{tpl:`{n} {n}
⟦d,{nn},-10000,10000,334,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTUzLjMsNjk2LjAsOTcxLjBbOiJ5cCIsXTQyNTk4LDI1MjIyLDgwNTVbOiJzcGV0cyIsIi5zcmVibXVuIHdlZiBhIHlsbm8gc3BlZWsgdGkgLHhpcnRhbSBlaHQgc2VkaXNlQiAuaGNhZSByb2Ygc25vaXRhcmVwbyBmbyByZWJtdW4gZGV4aWYgYSBodGl3ICxlY25vIHNsbGVjIG4gt8IgbSBlaHQgZm8gaGNhZSBzdGlzaXYgdEkiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpbiC3wiBtKE8iOiJlbWl0IiwiblwpdG51b2ModG5pcnBuXDEgPSsgdG51b2MgICAgICAgICAgICBuXDowID4gXWpbXWlbYSBkbmEgKSkxIC0gbiAsMCggbmkgaiBybyApMSAtIG0gLDAoIG5pIGkoIGZpICAgICAgICBuXDopbihlZ25hciBuaSBqIHJvZiAgICBuXDopbShlZ25hciBuaSBpIHJvZm5cMCA9IHRudW9jblxuXF0pbShlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgPSBhblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOilzbXVuIG5pIHYgcm9mIDQqKjAxID08IHYgPTwgNCoqMDEtKGxsYSB0b24gZmluXCkiXGdub3J3IHNpIGV6aXMgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiAqIG0gPT0gKXNtdW4obmVsIGRuYSAwMDEgPTwgbiA9PCAxIGRuYSAwMDEgPTwgbSA9PCAxKCB0b24gZmluXCkpXTIgKyBuICogbToyW2F0YWQgLHRhb2xmKHBhbSh0c2lsID0gc211bm5cKV0xW2F0YWQodG5pICwpXTBbYXRhZCh0bmkgPSBuICxtblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwicmVkcm9iIGVodCByb2YgbGxlYyBoY2FlIHRzZVQiOiJ0IntbOiJ0c2lsIns="},342:{x:"Count the cells that are strict local maxima.",in:"One decimal matrix A.",out:"Print the count.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(float, data[2:m * n + 2]))
if not (1 <= m <= 100 and 1 <= n <= 100 and len(nums) == m * n):
    raise ValueError("the size is wrong")
if not all(-10**4 <= v <= 10**4 for v in nums):
    raise ValueError("a number is out of range")
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,real:1e-6,t:[["No neighbors",`1 1
0`,"0","zero"],["Equal neighbors",`1 3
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
-8`,"2","one"],["Negative values, zeros and positive values",`2 3
-4.5 7.5 0
0 3.5 -2.5`,"1","neg"],["Only zeros",`2 3
0 0 0
0 0 0`,"0","zero"],["A row and a column of zeros",`2 3
5.5 0 -2.5
0 0 0`,"1","zero"],["Everything on one line","3 3 4 1 5 0 -1 2 3 1 1","3","layout"],["One value on each line",`3
3
4
1
5
0
-1
2
3
1
1`,"3","layout"],["The same numbers, written in unusual ways",`+3 003
4. +1.0 5.
+0. -1.0 2
3 1 1`,"3","odd"],["Text where a number should be",`3 3
4 1 5
0 -1 2
3 1 ten`,0,"bad"],["Almost a number",`3 3
4 1 5
0.5. -1 2
3 1 1`,0,"bad"],["A number just below the limits",`3 3
-10000.01 1 5
0 -1 2
3 1 1`,0,"out"],["A number just above the limits",`3 3
4 1 5
0 -1 2
3 1 10000.01`,0,"out"],["A matrix without rows","0 3",0,"out"],["A matrix without columns","3 0",0,"out"],["A negative number of rows","-2 3",0,"out"],["A negative number of columns","3 -2",0,"out"],["One row more than the limits allow",`101 1
⟦i,101,1,9,335,1⟧`,0,"out"],["One column more than the limits allow",`1 101
⟦i,101,1,9,335⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3 3
4 1 5
0 -1 2
3 1`,0,"miss"],["A number too large for a float",`3 3
4 1 5
0 -1 2
3 1 1e400`,0,"over"],["nan, which stands for “not a number”",`3 3
4 1 5
0 -1 2
3 1 nan`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000 3
4 1 5
0 -1 2
3 1 1`,0,"over"]],big:{tpl:`{n} {n}
⟦d,{nn},-10000,10000,335,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTYuMDIsNzkuNCwyMC4xWzoieXAiLF0zNTY4MDMsMjU1NjcsODQ4ODFbOiJzcGV0cyIsIi5zcmVibXVuIHdlZiBhIHlsbm8gc3BlZWsgdGkgLHhpcnRhbSBlaHQgc2VkaXNlQiAuc3J1b2JoZ2llbiA4IHRzb20gdGEgaHRpdyB0aSBzZXJhcG1vYyBkbmEgZWNubyBzbGxlYyBuILfCIG0gZWh0IGZvIGhjYWUgc3Rpc2l2IHRJIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKW4gt8IgbShPIjoiZW1pdCIsIm5cKXRudW9jKHRuaXJwblwxID0rIHRudW9jICAgICAgICAgICAgblxydW9iaGdpZW4gb24gc2FoIGxsZWMgZWxnbmlzIGEgIyAgIDopcmFlbih4YW0gPiBdaltdaVthIGRuYSByYWVuIGZpICAgICAgICBuXClqICxpKGRudW9yYSA9IHJhZW4gICAgICAgIG5cOiluKGVnbmFyIG5pIGogcm9mICAgIG5cOiltKGVnbmFyIG5pIGkgcm9mblwwID0gdG51b2NuXG5cblxdKWogLGkoID0hICl5ICx4KCBmaSApKW4gLDIgKyBqKG5pbSAsKTAgLDEgLSBqKHhhbShlZ25hciBuaSB5IHJvZiAgICAgICAgICAgIG5cKSltICwyICsgaShuaW0gLCkwICwxIC0gaSh4YW0oZWduYXIgbmkgeCByb2YgXXlbXXhbYVsgbnJ1dGVyICAgIG5cbGxlYyBhIGZvIHNydW9iaGdpZW4gOCBvdCBwdSBlaHQgZm8gc2V1bGF2IGVodCAjICAgICAgICAgICAgOilqICxpKGRudW9yYSBmZWRuXG5cblxdKW0oZWduYXIgbmkgaSByb2YgXW4gKiApMSArIGkoOm4gKiBpW3NtdW5bID0gYW5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDopc211biBuaSB2IHJvZiA0KiowMSA9PCB2ID08IDQqKjAxLShsbGEgdG9uIGZpblwpIlxnbm9ydyBzaSBlemlzIGVodCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KW4gKiBtID09IClzbXVuKG5lbCBkbmEgMDAxID08IG4gPTwgMSBkbmEgMDAxID08IG0gPTwgMSggdG9uIGZpblwpKV0yICsgbiAqIG06MlthdGFkICx0YW9sZihwYW0odHNpbCA9IHNtdW5uXCldMVthdGFkKHRuaSAsKV0wW2F0YWQodG5pID0gbiAsbW5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInNydW9iaGdpZW4gc3RpIGh0aXcgbGxlYyBoY2FlIGVyYXBtb0MiOiJ0IntbOiJ0c2lsIns="},343:{x:"Count the cells that are strict local maxima or minima.",in:"One decimal matrix A.",out:"Print the count.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(float, data[2:m * n + 2]))
if not (1 <= m <= 100 and 1 <= n <= 100 and len(nums) == m * n):
    raise ValueError("the size is wrong")
if not all(-10**4 <= v <= 10**4 for v in nums):
    raise ValueError("a number is out of range")
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,real:1e-6,t:[["An isolated cell has no neighbors",`1 1
0`,"0","zero"],["Plateau",`1 3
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
-8`,"4","one"],["Negative values, zeros and positive values",`2 3
-4.5 7.5 0
0 3.5 -2.5`,"3","neg"],["Only zeros",`2 3
0 0 0
0 0 0`,"0","zero"],["A row and a column of zeros",`2 3
5.5 0 -2.5
0 0 0`,"2","zero"],["Everything on one line","3 3 1 2 1 0 -1 0 3 3 1","2","layout"],["One value on each line",`3
3
1
2
1
0
-1
0
3
3
1`,"2","layout"],["The same numbers, written in unusual ways",`+3 003
1. +2.0 1.
+0. -1.0 0
3 3 1`,"2","odd"],["Text where a number should be",`3 3
1 2 1
0 -1 0
3 3 abc`,0,"bad"],["Almost a number",`3 3
1 2 1
1.2.3 -1 0
3 3 1`,0,"bad"],["A number just below the limits",`3 3
-10000.01 2 1
0 -1 0
3 3 1`,0,"out"],["A number just above the limits",`3 3
1 2 1
0 -1 0
3 3 10000.01`,0,"out"],["A matrix without rows","0 3",0,"out"],["A matrix without columns","3 0",0,"out"],["A negative number of rows","-2 3",0,"out"],["A negative number of columns","3 -2",0,"out"],["One row more than the limits allow",`101 1
⟦i,101,1,9,336,1⟧`,0,"out"],["One column more than the limits allow",`1 101
⟦i,101,1,9,336⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3 3
1 2 1
0 -1 0
3 3`,0,"miss"],["A number too large for a float",`3 3
1 2 1
0 -1 0
3 3 1e400`,0,"over"],["nan, which stands for “not a number”",`3 3
1 2 1
0 -1 0
3 3 nan`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000 3
1 2 1
0 -1 0
3 3 1`,0,"over"]],big:{tpl:`{n} {n}
⟦d,{nn},-10000,10000,336,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTIuNDIsMjguNSw0MS4xWzoieXAiLF00NDc5NzMsMTYxNDksNDIxMzJbOiJzcGV0cyIsIi5zcmVibXVuIHdlZiBhIHlsbm8gc3BlZWsgdGkgLHhpcnRhbSBlaHQgc2VkaXNlQiAuc3J1b2JoZ2llbiA4IHRzb20gdGEgaHRpdyB0aSBzZXJhcG1vYyBkbmEgZWNubyBzbGxlYyBuILfCIG0gZWh0IGZvIGhjYWUgc3Rpc2l2IHRJIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKW4gt8IgbShPIjoiZW1pdCIsIm5cKXRudW9jKHRuaXJwblwxID0rIHRudW9jICAgICAgICAgICAgblw6KSlyYWVuKG5pbSA8IF1qW11pW2Egcm8gKXJhZW4oeGFtID4gXWpbXWlbYSggZG5hIHJhZW4gZmkgICAgICAgIG5cKWogLGkoZG51b3JhID0gcmFlbiAgICAgICAgblw6KW4oZWduYXIgbmkgaiByb2YgICAgblw6KW0oZWduYXIgbmkgaSByb2ZuXDAgPSB0bnVvY25cblxuXF0paiAsaSggPSEgKXkgLHgoIGZpICkpbiAsMiArIGoobmltICwpMCAsMSAtIGooeGFtKGVnbmFyIG5pIHkgcm9mICAgICAgICAgICAgblwpKW0gLDIgKyBpKG5pbSAsKTAgLDEgLSBpKHhhbShlZ25hciBuaSB4IHJvZiBdeVtdeFthWyBucnV0ZXIgICAgblxsbGVjIGEgZm8gc3J1b2JoZ2llbiA4IG90IHB1IGVodCBmbyBzZXVsYXYgZWh0ICMgICAgICAgICAgICA6KWogLGkoZG51b3JhIGZlZG5cblxuXF0pbShlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgPSBhblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOilzbXVuIG5pIHYgcm9mIDQqKjAxID08IHYgPTwgNCoqMDEtKGxsYSB0b24gZmluXCkiXGdub3J3IHNpIGV6aXMgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiAqIG0gPT0gKXNtdW4obmVsIGRuYSAwMDEgPTwgbiA9PCAxIGRuYSAwMDEgPTwgbSA9PCAxKCB0b24gZmluXCkpXTIgKyBuICogbToyW2F0YWQgLHRhb2xmKHBhbSh0c2lsID0gc211bm5cKV0xW2F0YWQodG5pICwpXTBbYXRhZCh0bmkgPSBuICxtblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwic3J1b2JoZ2llbiBzdGkgaHRpdyBsbGVjIGhjYWUgZXJhcG1vQyI6InQie1s6InRzaWwiew=="},344:{x:"Count the distinct values.",in:"One decimal matrix A.",out:"Print the count.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(float, data[2:m * n + 2]))
if not (1 <= m <= 100 and 1 <= n <= 100 and len(nums) == m * n):
    raise ValueError("the size is wrong")
if not all(-10**4 <= v <= 10**4 for v in nums):
    raise ValueError("a number is out of range")
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,real:1e-6,t:[["One zero entry",`1 1
0`,"1","zero"],["No entry is zero or positive",`1 3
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
-8`,"4","one"],["Negative values, zeros and positive values",`2 3
-4.5 7.5 0
0 3.5 -2.5`,"5","neg"],["Only zeros",`2 3
0 0 0
0 0 0`,"1","zero"],["A row and a column of zeros",`2 3
5.5 0 -2.5
0 0 0`,"3","zero"],["Everything on one line","2 3 2.5 0 -1 1 -3.5 2.5","5","layout"],["One value on each line",`2
3
2.5
0
-1
1
-3.5
2.5`,"5","layout"],["The same numbers, written in unusual ways",`+2 003
2.500 +.0 -1.
+1. -3.5 2.5`,"5","odd"],["Text where a number should be",`2 3
2.5 0 -1
1 -3.5 x`,0,"bad"],["Almost a number",`2 3
2.5 0 2,5
1 -3.5 2.5`,0,"bad"],["A number just below the limits",`2 3
-10000.01 0 -1
1 -3.5 2.5`,0,"out"],["A number just above the limits",`2 3
2.5 0 -1
1 -3.5 10000.01`,0,"out"],["A matrix without rows","0 3",0,"out"],["A matrix without columns","3 0",0,"out"],["A negative number of rows","-2 3",0,"out"],["A negative number of columns","3 -2",0,"out"],["One row more than the limits allow",`101 1
⟦i,101,1,9,337,1⟧`,0,"out"],["One column more than the limits allow",`1 101
⟦i,101,1,9,337⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`2 3
2.5 0 -1
1 -3.5`,0,"miss"],["A number too large for a float",`2 3
2.5 0 -1
1 -3.5 1e400`,0,"over"],["nan, which stands for “not a number”",`2 3
2.5 0 -1
1 -3.5 nan`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000 3
2.5 0 -1
1 -3.5 2.5`,0,"over"]],big:{tpl:`{n} {n}
⟦d,{nn},-10000,10000,337,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTc0LjIsMTM1LjAsNjIxLjBbOiJ5cCIsXTgwMjA0LDgwMTAxLDg1NTJbOiJzcGV0cyIsIi5zZXVsYXYgbiC3wiBtIHRzb20gdGEgc2Rsb2ggdGVzIGVoVCAubGxhIG5pIHNwZXRzIG4gt8IgbSBvcyAsZWdhcmV2YSBubyBwZXRzIGVubyBzZWthdCB0ZXMgYSBvdCBldWxhdiBhIGduaWRkQSI6InlodyIsIiluILfCIG0oTyI6ImVjYXBzIiwiKW4gt8IgbShPIjoiZW1pdCIsIm5cc3RhZXBlciBlaHQgc3BvcmQgdGVzIGEgIyAgICkpfXdvciBuaSB2IHJvZiBhIG5pIHdvciByb2YgdnsobmVsKHRuaXJwblxuXF0pbShlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgPSBhblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOilzbXVuIG5pIHYgcm9mIDQqKjAxID08IHYgPTwgNCoqMDEtKGxsYSB0b24gZmluXCkiXGdub3J3IHNpIGV6aXMgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiAqIG0gPT0gKXNtdW4obmVsIGRuYSAwMDEgPTwgbiA9PCAxIGRuYSAwMDEgPTwgbSA9PCAxKCB0b24gZmluXCkpXTIgKyBuICogbToyW2F0YWQgLHRhb2xmKHBhbSh0c2lsID0gc211bm5cKV0xW2F0YWQodG5pICwpXTBbYXRhZCh0bmkgPSBuICxtblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwic3RhZXBlciBlaHQgcG9yZCB0ZXMgYSB0ZUwiOiJ0IntbOiJ0c2lsIns="},345:{x:"Sum the values at strict local maxima and minima.",in:"One decimal matrix A.",out:"Print the value.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(float, data[2:m * n + 2]))
if not (1 <= m <= 100 and 1 <= n <= 100 and len(nums) == m * n):
    raise ValueError("the size is wrong")
if not all(-10**4 <= v <= 10**4 for v in nums):
    raise ValueError("a number is out of range")
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,real:1e-6,t:[["An isolated cell has no neighbors",`1 1
0`,"0","zero"],["Plateau",`1 3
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
-8`,"-12","one"],["Negative values, zeros and positive values",`2 3
-4.5 7.5 0
0 3.5 -2.5`,"0.5","neg"],["Only zeros",`2 3
0 0 0
0 0 0`,"0","zero"],["A row and a column of zeros",`2 3
5.5 0 -2.5
0 0 0`,"3","zero"],["Everything on one line","3 3 1 2 1 0 -1 0 3 3 1","1","layout"],["One value on each line",`3
3
1
2
1
0
-1
0
3
3
1`,"1","layout"],["The same numbers, written in unusual ways",`+3 003
1. +2.0 1.
+0. -1.0 0
3 3 1`,"1","odd"],["Text where a number should be",`3 3
1 2 1
0 -1 0
3 3 two`,0,"bad"],["Almost a number",`3 3
1 2 1
4..5 -1 0
3 3 1`,0,"bad"],["A number just below the limits",`3 3
-10000.01 2 1
0 -1 0
3 3 1`,0,"out"],["A number just above the limits",`3 3
1 2 1
0 -1 0
3 3 10000.01`,0,"out"],["A matrix without rows","0 3",0,"out"],["A matrix without columns","3 0",0,"out"],["A negative number of rows","-2 3",0,"out"],["A negative number of columns","3 -2",0,"out"],["One row more than the limits allow",`101 1
⟦i,101,1,9,338,1⟧`,0,"out"],["One column more than the limits allow",`1 101
⟦i,101,1,9,338⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3 3
1 2 1
0 -1 0
3 3`,0,"miss"],["A number too large for a float",`3 3
1 2 1
0 -1 0
3 3 1e400`,0,"over"],["nan, which stands for “not a number”",`3 3
1 2 1
0 -1 0
3 3 nan`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000 3
1 2 1
0 -1 0
3 3 1`,0,"over"]],big:{tpl:`{n} {n}
⟦d,{nn},-10000,10000,338,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTcuNTIsMTYuNSwxLjFbOiJ5cCIsXTM5NTk3Myw3MzA0OSw1MDEzMls6InNwZXRzIiwiLnNyZWJtdW4gd2VmIGEgeWxubyBzcGVlayB0aSAseGlydGFtIGVodCBzZWRpc2VCIC5zcnVvYmhnaWVuIDggdHNvbSB0YSBodGl3IHRpIHNlcmFwbW9jIGRuYSBlY25vIHNsbGVjIG4gt8IgbSBlaHQgZm8gaGNhZSBzdGlzaXYgdEkiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpbiC3wiBtKE8iOiJlbWl0IiwiblwpbGF0b3QodG5pcnBuXF1qW11pW2EgPSsgbGF0b3QgICAgICAgICAgICBuXDopKXJhZW4obmltIDwgXWpbXWlbYSBybyApcmFlbih4YW0gPiBdaltdaVthKCBkbmEgcmFlbiBmaSAgICAgICAgblwpaiAsaShkbnVvcmEgPSByYWVuICAgICAgICBuXDopbihlZ25hciBuaSBqIHJvZiAgICBuXDopbShlZ25hciBuaSBpIHJvZm5cMCA9IGxhdG90blxuXG5cXSlqICxpKCA9ISApeSAseCggZmkgKSluICwyICsgaihuaW0gLCkwICwxIC0gaih4YW0oZWduYXIgbmkgeSByb2YgICAgICAgICAgICBuXCkpbSAsMiArIGkobmltICwpMCAsMSAtIGkoeGFtKGVnbmFyIG5pIHggcm9mIF15W114W2FbIG5ydXRlciAgICBuXGxsZWMgYSBmbyBzcnVvYmhnaWVuIDggb3QgcHUgZWh0IGZvIHNldWxhdiBlaHQgIyAgICAgICAgICAgIDopaiAsaShkbnVvcmEgZmVkblxuXG5cXSltKGVnbmFyIG5pIGkgcm9mIF1uICogKTEgKyBpKDpuICogaVtzbXVuWyA9IGFuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KXNtdW4gbmkgdiByb2YgNCoqMDEgPTwgdiA9PCA0KiowMS0obGxhIHRvbiBmaW5cKSJcZ25vcncgc2kgZXppcyBlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiluICogbSA9PSApc211bihuZWwgZG5hIDAwMSA9PCBuID08IDEgZG5hIDAwMSA9PCBtID08IDEoIHRvbiBmaW5cKSldMiArIG4gKiBtOjJbYXRhZCAsdGFvbGYocGFtKHRzaWwgPSBzbXVublwpXTFbYXRhZCh0bmkgLCldMFthdGFkKHRuaSA9IG4gLG1uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJzcnVvYmhnaWVuIHN0aSBodGl3IGxsZWMgaGNhZSBlcmFwbW9DIjoidCJ7WzoidHNpbCJ7"},346:{x:"Count cells maximal in their row, column and both diagonals through them. Ties qualify.",in:"One integer matrix A.",out:"Print the count.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
if not (1 <= m <= 100 and 1 <= n <= 100 and len(nums) == m * n):
    raise ValueError("the size is wrong")
if min(nums) < -10**4 or max(nums) > 10**4:
    raise ValueError("a number is out of range")
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,t:[["No other cell competes with this one",`1 1
0`,"1","zero"],["Tied maxima all qualify",`1 3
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
-8`,"1","one"],["Negative values, zeros and positive values",`2 3
-4 7 0
0 3 -2`,"1","neg"],["Only zeros",`2 3
0 0 0
0 0 0`,"6","zero"],["A row and a column of zeros",`2 3
5 0 -2
0 0 0`,"2","zero"],["Everything on one line","3 3 1 2 1 0 -1 0 3 3 1","2","layout"],["One value on each line",`3
3
1
2
1
0
-1
0
3
3
1`,"2","layout"],["The same numbers, written in unusual ways",`+3 003
+01 +2 001
+0 -01 0
3 3 1`,"2","odd"],["Text where a number should be",`3 3
1 2 1
0 -1 0
3 3 hello`,0,"bad"],["Almost a number",`3 3
1 2 1
--4 -1 0
3 3 1`,0,"bad"],["A number just below the limits",`3 3
-10001 2 1
0 -1 0
3 3 1`,0,"out"],["A number just above the limits",`3 3
1 2 1
0 -1 0
3 3 10001`,0,"out"],["A matrix without rows","0 3",0,"out"],["A matrix without columns","3 0",0,"out"],["A negative number of rows","-2 3",0,"out"],["A negative number of columns","3 -2",0,"out"],["One row more than the limits allow",`101 1
⟦i,101,1,9,339,1⟧`,0,"out"],["One column more than the limits allow",`1 101
⟦i,101,1,9,339⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3 3
1 2 1
0 -1 0
3 3`,0,"miss"],["A number with 31 digits",`3 3
1 2 1
0 -1 0
3 3 -1000000000000000000000000000000`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000 3
1 2 1
0 -1 0
3 3 1`,0,"over"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,339,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTU0LjcsNTcuMSw5MTQuMFs6InlwIixdMzQ4MDAxLDkyNDUyLDI3NDZbOiJzcGV0cyIsIi5zbGFub2dhaWQgKTEgkojiIG4gKyBtKDIgZG5hIHNubXVsb2MgbiAsc3dvciBtIGVyYSBlcmVoVCAuKSluICsgbSggt8IgbiC3wiBtKE8gZWthdCBkbHVvdyBsbGVjIHlyZXZlIG1vcmYgc2VuaWwgZWh0IGdub2xhIGduaWtsYVcgLnNub3NpcmFwbW9jIHJ1b2Ygc2RlZW4gbGxlYyBoY2FlIG5laHQgZG5hICxzcGV0cyBuILfCIG0gt8IgNCBzZWthdCBsbGEgbWVodCBnbmlkbmlGIC5zbGFub2dhaWQgb3d0IHN0aSBkbmEgbm11bG9jIHN0aSAsd29yIHN0aSA6bGxlYyBoY2FlIHJldm9jIGFtaXhhbSBydW9GIjoieWh3IiwiKW4gKyBtKE8iOiJlY2FwcyIsIiluILfCIG0oTyI6ImVtaXQiLCJuXCl0bnVvYyh0bmlycG5cMSA9KyB0bnVvYyAgICAgICAgICAgIG5cOl1qICsgaVtwdSA9PSBdaSAtIGpbbndvZCA9PSBdalt4YW1fbG9jID09IF1pW3hhbV93b3IgPT0gXWpbXWlbYSBmaSAgICAgICAgblw6KW4oZWduYXIgbmkgaiByb2YgICAgblw6KW0oZWduYXIgbmkgaSByb2ZuXDAgPSB0bnVvY25cKV1qW11pW2EgLCldaltdaVthICxqICsgaSh0ZWcucHUoeGFtID0gXWogKyBpW3B1ICAgICAgICBuXCldaltdaVthICwpXWpbXWlbYSAsaSAtIGoodGVnLm53b2QoeGFtID0gXWkgLSBqW253b2QgICAgICAgIG5cOiluKGVnbmFyIG5pIGogcm9mICAgIG5cOiltKGVnbmFyIG5pIGkgcm9mblxwdSBnbmlvZyBqICsgaSAsbndvZCBnbmlvZyBlbWFzIGVodCBzeWF0cyBpIC0gaiA6bGFub2dhaWQgaGNhZSBmbyBtdW1peGFtIGVodCAjICAgICAgICAgICAgfXsgLH17ID0gcHUgLG53b2RuXHNubXVsb2MgZWh0IHNldmlnIClhKihwaXogIyAgICBdKWEqKHBpeiBuaSBsb2Mgcm9mIClsb2MoeGFtWyA9IHhhbV9sb2NuXF1hIG5pIHdvciByb2YgKXdvcih4YW1bID0geGFtX3dvcm5cblxdKW0oZWduYXIgbmkgaSByb2YgXW4gKiApMSArIGkoOm4gKiBpW3NtdW5bID0gYW5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDo0KiowMSA+IClzbXVuKHhhbSBybyA0KiowMS0gPCApc211bihuaW0gZmluXCkiXGdub3J3IHNpIGV6aXMgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiAqIG0gPT0gKXNtdW4obmVsIGRuYSAwMDEgPTwgbiA9PCAxIGRuYSAwMDEgPTwgbSA9PCAxKCB0b24gZmluXCkpXTIgKyBuICogbToyW2F0YWQgLHRuaShwYW0odHNpbCA9IHNtdW5uXCldMVthdGFkKHRuaSAsKV0wW2F0YWQodG5pID0gbiAsbW5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInRzcmlmIGVuaWwgeXJldmUgZm8gbXVtaXhhbSBlaHQgZG5pRiI6InQie1s6InRzaWwiew=="},347:{x:"Count cells maximal in their row and minimal in their column. Ties qualify.",in:"One integer matrix A.",out:"Print the count.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
if not (1 <= m <= 100 and 1 <= n <= 100 and len(nums) == m * n):
    raise ValueError("the size is wrong")
if min(nums) < -10**4 or max(nums) > 10**4:
    raise ValueError("a number is out of range")
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,t:[["A single cell belongs to one row and one column",`1 1
0`,"1","zero"],["Plateau",`1 3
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
-8`,"1","one"],["Negative values, zeros and positive values",`2 3
-4 7 0
0 3 -2`,"1","neg"],["Only zeros",`2 3
0 0 0
0 0 0`,"6","zero"],["A row and a column of zeros",`2 3
5 0 -2
0 0 0`,"2","zero"],["Everything on one line","3 3 1 2 1 0 -1 0 3 3 1","2","layout"],["One value on each line",`3
3
1
2
1
0
-1
0
3
3
1`,"2","layout"],["The same numbers, written in unusual ways",`+3 003
+01 +2 001
+0 -01 0
3 3 1`,"2","odd"],["Text where a number should be",`3 3
1 2 1
0 -1 0
3 3 ?`,0,"bad"],["Almost a number",`3 3
1 2 1
5a -1 0
3 3 1`,0,"bad"],["A number just below the limits",`3 3
-10001 2 1
0 -1 0
3 3 1`,0,"out"],["A number just above the limits",`3 3
1 2 1
0 -1 0
3 3 10001`,0,"out"],["A matrix without rows","0 3",0,"out"],["A matrix without columns","3 0",0,"out"],["A negative number of rows","-2 3",0,"out"],["A negative number of columns","3 -2",0,"out"],["One row more than the limits allow",`101 1
⟦i,101,1,9,340,1⟧`,0,"out"],["One column more than the limits allow",`1 101
⟦i,101,1,9,340⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3 3
1 2 1
0 -1 0
3 3`,0,"miss"],["A number with 31 digits",`3 3
1 2 1
0 -1 0
3 3 1000000000000000000000000000000`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000 3
1 2 1
0 -1 0
3 3 1`,0,"over"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,340,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTY4LjEsNTQuMCw3MTEuMFs6InlwIixdMjE2MDcsMjE4NzEsNzM1NFs6InNwZXRzIiwiLnNyZWJtdW4gbiArIG0gZGxvaCBzdHNpbCBvd3QgZWhUIC5zbm9zaXJhcG1vYyBvd3Qgc2RlZW4gbGxlYyBoY2FlIG5laHQgO3NwZXRzIG4gt8IgbSC3wiAyIHNla2F0IGFtaW5pbSBubXVsb2MgZWh0IGRuYSBhbWl4YW0gd29yIGVodCBnbmlkbmlGIjoieWh3IiwiKW4gKyBtKE8iOiJlY2FwcyIsIiluILfCIG0oTyI6ImVtaXQiLCJuXCl0bnVvYyh0bmlycG5cMSA9KyB0bnVvYyAgICAgICAgICAgIG5cOl1qW25pbV9sb2MgPT0gXWpbXWlbYSBkbmEgXWlbeGFtX3dvciA9PSBdaltdaVthIGZpICAgICAgICBuXDopbihlZ25hciBuaSBqIHJvZiAgICBuXDopbShlZ25hciBuaSBpIHJvZm5cMCA9IHRudW9jblxzbm11bG9jIGVodCBzZXZpZyApYSoocGl6ICMgICAgXSlhKihwaXogbmkgbG9jIHJvZiApbG9jKG5pbVsgPSBuaW1fbG9jblxdYSBuaSB3b3Igcm9mICl3b3IoeGFtWyA9IHhhbV93b3JuXG5cXSltKGVnbmFyIG5pIGkgcm9mIF1uICogKTEgKyBpKDpuICogaVtzbXVuWyA9IGFuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6NCoqMDEgPiApc211bih4YW0gcm8gNCoqMDEtIDwgKXNtdW4obmltIGZpblwpIlxnbm9ydyBzaSBlemlzIGVodCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KW4gKiBtID09IClzbXVuKG5lbCBkbmEgMDAxID08IG4gPTwgMSBkbmEgMDAxID08IG0gPTwgMSggdG9uIGZpblwpKV0yICsgbiAqIG06MlthdGFkICx0bmkocGFtKHRzaWwgPSBzbXVublwpXTFbYXRhZCh0bmkgLCldMFthdGFkKHRuaSA9IG4gLG1uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJ0c3JpZiBtdW1pbmltIG5tdWxvYyBkbmEgbXVtaXhhbSB3b3IgaGNhZSBkbmlGIjoidCJ7WzoidHNpbCJ7"},348:{x:"Does the matrix contain a positive value?",in:"One decimal matrix A.",out:"Print 1 for yes and 0 for no.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(float, data[2:m * n + 2]))
if not (1 <= m <= 100 and 1 <= n <= 100 and len(nums) == m * n):
    raise ValueError("the size is wrong")
if not all(-10**4 <= v <= 10**4 for v in nums):
    raise ValueError("a number is out of range")
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,real:1e-6,t:[["One zero entry",`1 1
0`,"0","zero"],["No entry is zero or positive",`1 3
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
-8`,"1","one"],["Negative values, zeros and positive values",`2 3
-4.5 7.5 0
0 3.5 -2.5`,"1","neg"],["Only zeros",`2 3
0 0 0
0 0 0`,"0","zero"],["A row and a column of zeros",`2 3
5.5 0 -2.5
0 0 0`,"1","zero"],["Everything on one line","2 3 2.5 0 -1 1 -3.5 2.5","1","layout"],["One value on each line",`2
3
2.5
0
-1
1
-3.5
2.5`,"1","layout"],["The same numbers, written in unusual ways",`+2 003
2.500 +.0 -1.
+1. -3.5 2.5`,"1","odd"],["Text where a number should be",`2 3
2.5 0 -1
1 -3.5 ten`,0,"bad"],["Almost a number",`2 3
2.5 0 0.5.
1 -3.5 2.5`,0,"bad"],["A number just below the limits",`2 3
-10000.01 0 -1
1 -3.5 2.5`,0,"out"],["A number just above the limits",`2 3
2.5 0 -1
1 -3.5 10000.01`,0,"out"],["A matrix without rows","0 3",0,"out"],["A matrix without columns","3 0",0,"out"],["A negative number of rows","-2 3",0,"out"],["A negative number of columns","3 -2",0,"out"],["One row more than the limits allow",`101 1
⟦i,101,1,9,341,1⟧`,0,"out"],["One column more than the limits allow",`1 101
⟦i,101,1,9,341⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`2 3
2.5 0 -1
1 -3.5`,0,"miss"],["A number too large for a float",`2 3
2.5 0 -1
1 -3.5 1e400`,0,"over"],["nan, which stands for “not a number”",`2 3
2.5 0 -1
1 -3.5 nan`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000 3
2.5 0 -1
1 -3.5 2.5`,0,"over"]],big:{tpl:`{n} {n}
⟦d,{nn},-10000,10000,341,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTM5LjEsMjU0LjAsNDIxLjBbOiJ5cCIsXTUxMTAzLDU2NTcsNTE5MVs6InNwZXRzIiwiLnNyZWJtdW4gd2VmIGEgeWxubyBzcGVlayB0aSAseGlydGFtIGVodCBzZWRpc2VCIC5oY3RhbSB0c3JpZiBlaHQgdGEgc3BvdHMgZG5hIGVjbm8gdHNvbSB0YSBzbGxlYyBuILfCIG0gZWh0IGZvIGhjYWUgc3Rpc2l2IHRJIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKW4gt8IgbShPIjoiZW1pdCIsIm5cKSkoaGNyYWVzKHRuaXJwblxuXG5cMCBucnV0ZXIgICAgblxlY25vIHRhIHBvdHMgIyAgICAgMSBucnV0ZXIgICAgICAgICAgICAgICAgblw6MCA+IHYgZmkgICAgICAgICAgICBuXDp3b3IgbmkgdiByb2YgICAgICAgIG5cOmEgbmkgd29yIHJvZiAgICBuXDopKGhjcmFlcyBmZWRuXG5cblxdKW0oZWduYXIgbmkgaSByb2YgXW4gKiApMSArIGkoOm4gKiBpW3NtdW5bID0gYW5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDopc211biBuaSB2IHJvZiA0KiowMSA9PCB2ID08IDQqKjAxLShsbGEgdG9uIGZpblwpIlxnbm9ydyBzaSBlemlzIGVodCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KW4gKiBtID09IClzbXVuKG5lbCBkbmEgMDAxID08IG4gPTwgMSBkbmEgMDAxID08IG0gPTwgMSggdG9uIGZpblwpKV0yICsgbiAqIG06MlthdGFkICx0YW9sZihwYW0odHNpbCA9IHNtdW5uXCldMVthdGFkKHRuaSAsKV0wW2F0YWQodG5pID0gbiAsbW5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsImhjdGFtIHRzcmlmIGVodCB0YSBwb3RTIjoidCJ7WzoidHNpbCJ7"},349:{x:"Does the matrix contain a perfect number?",in:"One integer matrix A.",out:"Print 1 for yes and 0 for no.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
if not (1 <= m <= 100 and 1 <= n <= 100 and len(nums) == m * n):
    raise ValueError("the size is wrong")
if min(nums) < -10**4 or max(nums) > 10**4:
    raise ValueError("a number is out of range")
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
-8`,"0","one"],["Negative values, zeros and positive values",`2 3
-4 7 0
0 3 -2`,"0","neg"],["Only zeros",`2 3
0 0 0
0 0 0`,"0","zero"],["A row and a column of zeros",`2 3
5 0 -2
0 0 0`,"0","zero"],["A single zero",`1 1
0`,"0","zero"],["Everything on one line","2 2 28 0 6 -1","1","layout"],["One value on each line",`2
2
28
0
6
-1`,"1","layout"],["The same numbers, written in unusual ways",`+2 002
+028 +0
006 -01`,"1","odd"],["Text where a number should be",`2 2
28 0
6 abc`,0,"bad"],["Almost a number",`2 2
28 12x
6 -1`,0,"bad"],["A number just below the limits",`2 2
-10001 0
6 -1`,0,"out"],["A number just above the limits",`2 2
28 0
6 10001`,0,"out"],["A matrix without rows","0 3",0,"out"],["A matrix without columns","3 0",0,"out"],["A negative number of rows","-2 3",0,"out"],["A negative number of columns","3 -2",0,"out"],["One row more than the limits allow",`101 1
⟦i,101,1,9,342,1⟧`,0,"out"],["One column more than the limits allow",`1 101
⟦i,101,1,9,342⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`2 2
28 0
6`,0,"miss"],["A number with 31 digits",`2 2
28 0
6 1000000000000000000000000000000`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000 2
28 0
6 -1`,0,"over"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,342,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwxOiJmZXIiLF19XTcyLjEsODEzLjAsMzM3MC4wWzoieXAiLF0zMTMwNiwzNjE1MSw4MzgzWzoic3BldHMiLCIucGV0cyBlbm8gc2VrYXQgdGVzIGVodCBuaSBwdSBldWxhdiBhIGduaWtvb0wgLnRpbWlsIGVodCBldm9iYSByYWYgLDYzMywwNTUsMzMgc2kgODIxLDggcmV0ZmEgcmVibXVuIHRjZWZyZXAgdHhlbiBlaFQiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpbiC3wiBtKE8iOiJlbWl0IiwiblwpKShoY3JhZXModG5pcnBuXG5cblwwIG5ydXRlciAgICBuXGVjbm8gdGEgcG90cyAjICAgICAxIG5ydXRlciAgICAgICAgICAgICAgICBuXDopdih0Y2VmcmVwX3NpIGZpICAgICAgICAgICAgblw6d29yIG5pIHYgcm9mICAgICAgICBuXDphIG5pIHdvciByb2YgICAgblw6KShoY3JhZXMgZmVkblxuXG5cVENFRlJFUCBuaSB2IG5ydXRlciAgICBuXDopdih0Y2VmcmVwX3NpIGZlZG5cblxuXDReMDEgb3QgcHUgcmVibXVuIHRjZWZyZXAgeXJldmUgIyAgIH04MjE4ICw2OTQgLDgyICw2eyA9IFRDRUZSRVBuXG5cXSltKGVnbmFyIG5pIGkgcm9mIF1uICogKTEgKyBpKDpuICogaVtzbXVuWyA9IGFuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6NCoqMDEgPiApc211bih4YW0gcm8gNCoqMDEtIDwgKXNtdW4obmltIGZpblwpIlxnbm9ydyBzaSBlemlzIGVodCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KW4gKiBtID09IClzbXVuKG5lbCBkbmEgMDAxID08IG4gPTwgMSBkbmEgMDAxID08IG0gPTwgMSggdG9uIGZpblwpKV0yICsgbiAqIG06MlthdGFkICx0bmkocGFtKHRzaWwgPSBzbXVublwpXTFbYXRhZCh0bmkgLCldMFthdGFkKHRuaSA9IG4gLG1uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJzcmVibXVuIHRjZWZyZXAgZWh0IHdvbksiOiJ0InssfV0zLjAyLDkyLjQsNDI5LjBbOiJ5cCIsXTkwMzI5Nyw3MzA2OTEsMDY4MDVbOiJzcGV0cyIsIi60geIwMSA9IFYgcm9mIDAwMSBvdCBwdSA6c25vaXNpdmlkIFaaiOIgdHNvbSB0YSBzZWthdCBzcmlhcCBuaSB5cnRuZSBlbm8gZm8gc3Jvc2l2aWQgZWh0IGduaWRuaUYgLnlydG5lIHRzZWdyYWwgZWh0IHNpIFYiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpVpqI4iC3wiBuILfCIG0oTyI6ImVtaXQiLCJuXCkpKGhjcmFlcyh0bmlycG5cblxuXDAgbnJ1dGVyICAgIG5cZWNubyB0YSBwb3RzICMgICAgIDEgbnJ1dGVyICAgICAgICAgICAgICAgIG5cOil2KHRjZWZyZXBfc2kgZmkgICAgICAgICAgICBuXDp3b3IgbmkgdiByb2YgICAgICAgIG5cOmEgbmkgd29yIHJvZiAgICBuXDopKGhjcmFlcyBmZWRuXG5cblx2ID09IGxhdG90IG5ydXRlciAgICBuXDEgPSsgZCAgICAgICAgblxkIC8vIHYgPSsgbGF0b3QgICAgICAgICAgICAgICAgblw6ZCAvLyB2ID0hIGQgZmkgICAgICAgICAgICBuXGQgPSsgbGF0b3QgICAgICAgICAgICBuXDowID09IGQgJSB2IGZpICAgICAgICBuXDp2ID08IGQgKiBkIGVsaWh3ICAgIG5cMiA9IGQgICAgblxkIC8vIHYgZG5hIGQgc3JpYXAgbmkgZW1vYyBzcm9zaXZpZCBlaHQgIyAgICAgICAgICAgICAgICAxID0gbGF0b3QgICAgblxlc2xhRiBucnV0ZXIgICAgICAgIG5cOjIgPCB2IGZpICAgIG5cOil2KHRjZWZyZXBfc2kgZmVkblxuXG5cXSltKGVnbmFyIG5pIGkgcm9mIF1uICogKTEgKyBpKDpuICogaVtzbXVuWyA9IGFuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6NCoqMDEgPiApc211bih4YW0gcm8gNCoqMDEtIDwgKXNtdW4obmltIGZpblwpIlxnbm9ydyBzaSBlemlzIGVodCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KW4gKiBtID09IClzbXVuKG5lbCBkbmEgMDAxID08IG4gPTwgMSBkbmEgMDAxID08IG0gPTwgMSggdG9uIGZpblwpKV0yICsgbiAqIG06MlthdGFkICx0bmkocGFtKHRzaWwgPSBzbXVublwpXTFbYXRhZCh0bmkgLCldMFthdGFkKHRuaSA9IG4gLG1uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJ5cnRuZSBoY2FlIGZvIHNyb3NpdmlkIGVodCBwdSBkZEEiOiJ0IntbOiJ0c2lsIns="},350:{x:"Does the matrix contain an odd value?",in:"One integer matrix A.",out:"Print 1 for yes and 0 for no.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
if not (1 <= m <= 100 and 1 <= n <= 100 and len(nums) == m * n):
    raise ValueError("the size is wrong")
if min(nums) < -10**4 or max(nums) > 10**4:
    raise ValueError("a number is out of range")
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
-8`,"1","one"],["Negative values, zeros and positive values",`2 3
-4 7 0
0 3 -2`,"1","neg"],["Only zeros",`2 3
0 0 0
0 0 0`,"0","zero"],["A row and a column of zeros",`2 3
5 0 -2
0 0 0`,"1","zero"],["A single zero",`1 1
0`,"0","zero"],["Everything on one line","2 3 3 4 5 6 -4 2","1","layout"],["One value on each line",`2
3
3
4
5
6
-4
2`,"1","layout"],["The same numbers, written in unusual ways",`+2 003
+03 +4 005
+06 -04 2`,"1","odd"],["Text where a number should be",`2 3
3 4 5
6 -4 x`,0,"bad"],["Almost a number",`2 3
3 4 3.5
6 -4 2`,0,"bad"],["A number just below the limits",`2 3
-10001 4 5
6 -4 2`,0,"out"],["A number just above the limits",`2 3
3 4 5
6 -4 10001`,0,"out"],["A matrix without rows","0 3",0,"out"],["A matrix without columns","3 0",0,"out"],["A negative number of rows","-2 3",0,"out"],["A negative number of columns","3 -2",0,"out"],["One row more than the limits allow",`101 1
⟦i,101,1,9,343,1⟧`,0,"out"],["One column more than the limits allow",`1 101
⟦i,101,1,9,343⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`2 3
3 4 5
6 -4`,0,"miss"],["A number with 31 digits",`2 3
3 4 5
6 -4 -1000000000000000000000000000000`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000 3
3 4 5
6 -4 2`,0,"over"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,343,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTU2Ny4wLDM4MS4wLDk0NDAuMFs6InlwIixdNzExMDMsNzY1Nyw3MTkxWzoic3BldHMiLCIuc3JlYm11biB3ZWYgYSB5bG5vIHNwZWVrIHRpICx4aXJ0YW0gZWh0IHNlZGlzZUIgLmhjdGFtIHRzcmlmIGVodCB0YSBzcG90cyBkbmEgZWNubyB0c29tIHRhIHNsbGVjIG4gt8IgbSBlaHQgZm8gaGNhZSBzdGlzaXYgdEkiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpbiC3wiBtKE8iOiJlbWl0IiwiblwpKShoY3JhZXModG5pcnBuXG5cblwwIG5ydXRlciAgICBuXGVjbm8gdGEgcG90cyAjICAgICAxIG5ydXRlciAgICAgICAgICAgICAgICBuXDowID0hIDIgJSB2IGZpICAgICAgICAgICAgblw6d29yIG5pIHYgcm9mICAgICAgICBuXDphIG5pIHdvciByb2YgICAgblw6KShoY3JhZXMgZmVkblxuXG5cXSltKGVnbmFyIG5pIGkgcm9mIF1uICogKTEgKyBpKDpuICogaVtzbXVuWyA9IGFuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6NCoqMDEgPiApc211bih4YW0gcm8gNCoqMDEtIDwgKXNtdW4obmltIGZpblwpIlxnbm9ydyBzaSBlemlzIGVodCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KW4gKiBtID09IClzbXVuKG5lbCBkbmEgMDAxID08IG4gPTwgMSBkbmEgMDAxID08IG0gPTwgMSggdG9uIGZpblwpKV0yICsgbiAqIG06MlthdGFkICx0bmkocGFtKHRzaWwgPSBzbXVublwpXTFbYXRhZCh0bmkgLCldMFthdGFkKHRuaSA9IG4gLG1uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJoY3RhbSB0c3JpZiBlaHQgdGEgcG90UyI6InQie1s6InRzaWwiew=="},351:{x:"Does the matrix contain only positive values?",in:"One decimal matrix A.",out:"Print 1 for yes and 0 for no.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(float, data[2:m * n + 2]))
if not (1 <= m <= 100 and 1 <= n <= 100 and len(nums) == m * n):
    raise ValueError("the size is wrong")
if not all(-10**4 <= v <= 10**4 for v in nums):
    raise ValueError("a number is out of range")
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,real:1e-6,t:[["A single zero",`1 1
0`,"0","zero"],["All positive",`1 2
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
-8`,"0","one"],["Negative values, zeros and positive values",`2 3
-4.5 7.5 0
0 3.5 -2.5`,"0","neg"],["Only zeros",`2 3
0 0 0
0 0 0`,"0","zero"],["A row and a column of zeros",`2 3
5.5 0 -2.5
0 0 0`,"0","zero"],["Everything on one line","2 2 1 0 -1 4","0","layout"],["One value on each line",`2
2
1
0
-1
4`,"0","layout"],["The same numbers, written in unusual ways",`+2 002
1. +.0
-1. +4.`,"0","odd"],["Text where a number should be",`2 2
1 0
-1 two`,0,"bad"],["Almost a number",`2 2
1 4..5
-1 4`,0,"bad"],["A number just below the limits",`2 2
-10000.01 0
-1 4`,0,"out"],["A number just above the limits",`2 2
1 0
-1 10000.01`,0,"out"],["A matrix without rows","0 3",0,"out"],["A matrix without columns","3 0",0,"out"],["A negative number of rows","-2 3",0,"out"],["A negative number of columns","3 -2",0,"out"],["One row more than the limits allow",`101 1
⟦i,101,1,9,344,1⟧`,0,"out"],["One column more than the limits allow",`1 101
⟦i,101,1,9,344⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`2 2
1 0
-1`,0,"miss"],["A number too large for a float",`2 2
1 0
-1 1e400`,0,"over"],["nan, which stands for “not a number”",`2 2
1 0
-1 nan`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000 2
1 0
-1 4`,0,"over"]],big:{tpl:`{n} {n}
⟦d,{nn},-10000,10000,344,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTg5LjEsODQ0LjAsOTAxLjBbOiJ5cCIsXTMxMTAzLDM2NTcsMzE5MVs6InNwZXRzIiwiLnNyZWJtdW4gd2VmIGEgeWxubyBzcGVlayB0aSAseGlydGFtIGVodCBzZWRpc2VCIC5ldml0aXNvcCB0b24gc2kgdGFodCBlbm8gdHNyaWYgZWh0IHRhIHNwb3RzIGRuYSBlY25vIHRzb20gdGEgc2xsZWMgbiC3wiBtIGVodCBmbyBoY2FlIHN0aXNpdiB0SSI6InlodyIsIikxKE8iOiJlY2FwcyIsIiluILfCIG0oTyI6ImVtaXQiLCJuXCkpKGhjcmFlcyh0bmlycG5cblxuXDEgbnJ1dGVyICAgIG5cZWNubyB0YSBwb3RzICMgICAgIDAgbnJ1dGVyICAgICAgICAgICAgICAgIG5cOjAgPTwgdiBmaSAgICAgICAgICAgIG5cOndvciBuaSB2IHJvZiAgICAgICAgblw6YSBuaSB3b3Igcm9mICAgIG5cOikoaGNyYWVzIGZlZG5cblxuXF0pbShlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgPSBhblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOilzbXVuIG5pIHYgcm9mIDQqKjAxID08IHYgPTwgNCoqMDEtKGxsYSB0b24gZmluXCkiXGdub3J3IHNpIGV6aXMgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiAqIG0gPT0gKXNtdW4obmVsIGRuYSAwMDEgPTwgbiA9PCAxIGRuYSAwMDEgPTwgbSA9PCAxKCB0b24gZmluXCkpXTIgKyBuICogbToyW2F0YWQgLHRhb2xmKHBhbSh0c2lsID0gc211bm5cKV0xW2F0YWQodG5pICwpXTBbYXRhZCh0bmkgPSBuICxtblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwibm9pdHBlY3hlIG5hIHJvZiBrb29MIjoidCJ7WzoidHNpbCJ7"},352:{x:"Is row k strictly increasing?",in:"One integer matrix A. Next line gives row index k.",out:"Print 1 for yes and 0 for no.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴. 1 ≤ k ≤ m.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
k = int(data[m * n + 2])
if not (1 <= m <= 100 and 1 <= n <= 100 and 1 <= k <= m):
    raise ValueError("m, n or k is out of range")
if min(nums) < -10**4 or max(nums) > 10**4:
    raise ValueError("a number is out of range")
a = [nums[i * n:(i + 1) * n] for i in range(m)]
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
4`,"1","one"],["Negative values, zeros and positive values",`2 3
-4 7 0
0 3 -2
1`,"0","neg"],["Only zeros",`2 3
0 0 0
0 0 0
2`,"0","zero"],["A row and a column of zeros",`2 3
5 0 -2
0 0 0
2`,"0","zero"],["A single zero",`1 1
0
1`,"1","zero"],["Everything on one line","2 2 2 3 2 1 2","0","layout"],["One value on each line",`2
2
2
3
2
1
2`,"0","layout"],["The same numbers, written in unusual ways",`+2 002
+02 +3
002 +01
+2`,"0","odd"],["Text where a number should be",`2 2
2 3
2 1
hello`,0,"bad"],["Almost a number",`2 2
2 --4
2 1
2`,0,"bad"],["A number just below the limits",`2 2
-10001 3
2 1
2`,0,"out"],["A number just above the limits",`2 2
2 3
2 10001
2`,0,"out"],["k is just below its limits",`2 2
2 3
2 1
0`,0,"out"],["k is just above its limits",`2 2
2 3
2 1
3`,0,"out"],["k is negative",`2 2
2 3
2 1
-3`,0,"out"],["A matrix without rows",`0 3
2`,0,"out"],["A matrix without columns",`3 0
2`,0,"out"],["A negative number of rows",`-2 3
2`,0,"out"],["A negative number of columns",`3 -2
2`,0,"out"],["One row more than the limits allow",`101 1
⟦i,101,1,9,345,1⟧
2`,0,"out"],["One column more than the limits allow",`1 101
⟦i,101,1,9,345⟧
2`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`2 2
2 3
2
2`,0,"miss"],["The last line is missing",`2 2
2 3
2 1`,0,"miss"],["A number with 31 digits",`2 2
2 3
2 1
1000000000000000000000000000000`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000 2
2 3
2 1
2`,0,"over"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,345,{n}⟧
{h}`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTgyNy4wLDM2MS4wLDUwNDAuMFs6InlwIixdNDExMDMsMjY1NywyMTkxWzoic3BldHMiLCIuc3JlYm11biB3ZWYgYSB5bG5vIHNwZWVrIHRpICx4aXJ0YW0gZWh0IHNlZGlzZUIgLnJlZHJvIGZvIHR1byByaWFwIHRzcmlmIGVodCB0YSBnbmlwcG90cyAsc25vc2lyYXBtb2MgMSCSiOIgbiB0c29tIHRhICx0YWh0IHJldGZhIDtzcGV0cyBuILfCIG0gc2VrYXQgeGlydGFtIGVodCBnbmlkYWVSIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKW4gt8IgbShPIjoiZW1pdCIsIm5cKTAgZXNsZSApKTEgLSBuKGVnbmFyIG5pIGogcm9mIF0xICsgalt3b3IgPCBdalt3b3IobGxhIGZpIDEodG5pcnBuXF0xIC0ga1thID0gd29yblxuXF0pbShlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgPSBhblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjQqKjAxID4gKXNtdW4oeGFtIHJvIDQqKjAxLSA8IClzbXVuKG5pbSBmaW5cKSJcZWduYXIgZm8gdHVvIHNpIGsgcm8gbiAsbSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KW0gPTwgayA9PCAxIGRuYSAwMDEgPTwgbiA9PCAxIGRuYSAwMDEgPTwgbSA9PCAxKCB0b24gZmluXCldMiArIG4gKiBtW2F0YWQodG5pID0ga25cKSldMiArIG4gKiBtOjJbYXRhZCAsdG5pKHBhbSh0c2lsID0gc211bm5cKV0xW2F0YWQodG5pICwpXTBbYXRhZCh0bmkgPSBuICxtblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwiayB3b3Igbmkgc3J1b2JoZ2llbiBlcmFwbW9DIjoidCJ7WzoidHNpbCJ7"},353:{x:"Is column k strictly decreasing?",in:"One integer matrix A. Next line gives column index k.",out:"Print 1 for yes and 0 for no.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴. 1 ≤ k ≤ n.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
k = int(data[m * n + 2])
if not (1 <= m <= 100 and 1 <= n <= 100 and 1 <= k <= n):
    raise ValueError("m, n or k is out of range")
if min(nums) < -10**4 or max(nums) > 10**4:
    raise ValueError("a number is out of range")
a = [nums[i * n:(i + 1) * n] for i in range(m)]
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
1`,"0","one"],["Negative values, zeros and positive values",`2 3
-4 7 0
0 3 -2
1`,"0","neg"],["Only zeros",`2 3
0 0 0
0 0 0
2`,"0","zero"],["A row and a column of zeros",`2 3
5 0 -2
0 0 0
2`,"0","zero"],["A single zero",`1 1
0
1`,"1","zero"],["Everything on one line","2 2 2 3 2 3 2","0","layout"],["One value on each line",`2
2
2
3
2
3
2`,"0","layout"],["The same numbers, written in unusual ways",`+2 002
+02 +3
002 +03
+2`,"0","odd"],["Text where a number should be",`2 2
2 3
2 3
?`,0,"bad"],["Almost a number",`2 2
2 5a
2 3
2`,0,"bad"],["A number just below the limits",`2 2
-10001 3
2 3
2`,0,"out"],["A number just above the limits",`2 2
2 3
2 10001
2`,0,"out"],["k is just below its limits",`2 2
2 3
2 3
0`,0,"out"],["k is just above its limits",`2 2
2 3
2 3
3`,0,"out"],["k is negative",`2 2
2 3
2 3
-3`,0,"out"],["A matrix without rows",`0 3
2`,0,"out"],["A matrix without columns",`3 0
2`,0,"out"],["A negative number of rows",`-2 3
2`,0,"out"],["A negative number of columns",`3 -2
2`,0,"out"],["One row more than the limits allow",`101 1
⟦i,101,1,9,346,1⟧
2`,0,"out"],["One column more than the limits allow",`1 101
⟦i,101,1,9,346⟧
2`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`2 2
2 3
2
2`,0,"miss"],["The last line is missing",`2 2
2 3
2 3`,0,"miss"],["A number with 31 digits",`2 2
2 3
2 3
1000000000000000000000000000000`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000 2
2 3
2 3
2`,0,"over"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,346,{n}⟧
{h}`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTk2LjAsMjYxLjAsOTA0MC4wWzoieXAiLF00MTEwMywyNjU3LDQxOTFbOiJzcGV0cyIsIi5zcmVibXVuIHdlZiBhIHlsbm8gc3BlZWsgdGkgLHhpcnRhbSBlaHQgc2VkaXNlQiAucmVkcm8gZm8gdHVvIHJpYXAgdHNyaWYgZWh0IHRhIGduaXBwb3RzICxzbm9zaXJhcG1vYyAxIJKI4iBtIHRzb20gdGEgLHRhaHQgcmV0ZmEgO3NwZXRzIG4gt8IgbSBzZWthdCB4aXJ0YW0gZWh0IGduaWRhZVIiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpbiC3wiBtKE8iOiJlbWl0IiwiblwpMCBlc2xlIGtvIGZpIDEodG5pcnBuXCkpMSAtIG0oZWduYXIgbmkgaSByb2YgXTEgLSBrW10xICsgaVthID4gXTEgLSBrW11pW2EobGxhID0ga29uXG5cXSltKGVnbmFyIG5pIGkgcm9mIF1uICogKTEgKyBpKDpuICogaVtzbXVuWyA9IGFuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6NCoqMDEgPiApc211bih4YW0gcm8gNCoqMDEtIDwgKXNtdW4obmltIGZpblwpIlxlZ25hciBmbyB0dW8gc2kgayBybyBuICxtIlwocm9yckVldWxhViBlc2lhciAgICBuXDopbiA9PCBrID08IDEgZG5hIDAwMSA9PCBuID08IDEgZG5hIDAwMSA9PCBtID08IDEoIHRvbiBmaW5cKV0yICsgbiAqIG1bYXRhZCh0bmkgPSBrblwpKV0yICsgbiAqIG06MlthdGFkICx0bmkocGFtKHRzaWwgPSBzbXVublwpXTFbYXRhZCh0bmkgLCldMFthdGFkKHRuaSA9IG4gLG1uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJrIG5tdWxvYyBuaSBzcnVvYmhnaWVuIGVyYXBtb0MiOiJ0IntbOiJ0c2lsIns="},354:{x:"Does every row decrease strictly to the right and every column strictly downward?",in:"One integer matrix A.",out:"Print 1 for yes and 0 for no.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
if not (1 <= m <= 100 and 1 <= n <= 100 and len(nums) == m * n):
    raise ValueError("the size is wrong")
if min(nums) < -10**4 or max(nums) > 10**4:
    raise ValueError("a number is out of range")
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
-8`,"0","one"],["Negative values, zeros and positive values",`2 3
-4 7 0
0 3 -2`,"0","neg"],["Only zeros",`2 3
0 0 0
0 0 0`,"0","zero"],["A row and a column of zeros",`2 3
5 0 -2
0 0 0`,"0","zero"],["A single zero",`1 1
0`,"1","zero"],["Everything on one line","2 2 3 2 2 1","1","layout"],["One value on each line",`2
2
3
2
2
1`,"1","layout"],["The same numbers, written in unusual ways",`+2 002
+03 +2
002 +01`,"1","odd"],["Text where a number should be",`2 2
3 2
2 five`,0,"bad"],["Almost a number",`2 2
3 2.0
2 1`,0,"bad"],["A number just below the limits",`2 2
-10001 2
2 1`,0,"out"],["A number just above the limits",`2 2
3 2
2 10001`,0,"out"],["A matrix without rows","0 3",0,"out"],["A matrix without columns","3 0",0,"out"],["A negative number of rows","-2 3",0,"out"],["A negative number of columns","3 -2",0,"out"],["One row more than the limits allow",`101 1
⟦i,101,1,9,347,1⟧`,0,"out"],["One column more than the limits allow",`1 101
⟦i,101,1,9,347⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`2 2
3 2
2`,0,"miss"],["A number with 31 digits",`2 2
3 2
2 -1000000000000000000000000000000`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000 2
3 2
2 1`,0,"over"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,347,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTk3LjMsNDA4LjAsMzkxLjBbOiJ5cCIsXTUxMjA3LDA4NTcxLDgxNDRbOiJzcGV0cyIsIi5zcmVibXVuIHdlZiBhIHlsbm8gc3BlZWsgdGkgLHhpcnRhbSBlaHQgc2VkaXNlQiAuc2xsZWMgbiC3wiBtIGVodCBmbyBoY2FlIHJvZiBzbm9zaXJhcG1vYyBvd3QgdHNvbSB0QSI6InlodyIsIikxKE8iOiJlY2FwcyIsIiluILfCIG0oTyI6ImVtaXQiLCJuXClrbyh0bmlycG5cMCA9IGtvICAgICAgICAgICAgblxldm9iYSBsbGVjIGVodCAjICAgOl1qW11pW2EgPTwgXWpbXTEgLSBpW2EgZG5hIDAgPiBpIGZpICAgICAgICBuXDAgPSBrbyAgICAgICAgICAgIG5cdGZlbCBlaHQgbm8gbGxlYyBlaHQgIyAgIDpdaltdaVthID08IF0xIC0galtdaVthIGRuYSAwID4gaiBmaSAgICAgICAgblw6KW4oZWduYXIgbmkgaiByb2YgICAgblw6KW0oZWduYXIgbmkgaSByb2ZuXDEgPSBrb25cblxdKW0oZWduYXIgbmkgaSByb2YgXW4gKiApMSArIGkoOm4gKiBpW3NtdW5bID0gYW5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDo0KiowMSA+IClzbXVuKHhhbSBybyA0KiowMS0gPCApc211bihuaW0gZmluXCkiXGdub3J3IHNpIGV6aXMgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiAqIG0gPT0gKXNtdW4obmVsIGRuYSAwMDEgPTwgbiA9PCAxIGRuYSAwMDEgPTwgbSA9PCAxKCB0b24gZmluXCkpXTIgKyBuICogbToyW2F0YWQgLHRuaShwYW0odHNpbCA9IHNtdW5uXCldMVthdGFkKHRuaSAsKV0wW2F0YWQodG5pID0gbiAsbW5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsImV2b2JhIGRuYSB0ZmVsIHN0aSBubyBzZW5vIGVodCBodGl3IGxsZWMgaGNhZSBlcmFwbW9DIjoidCJ7WzoidHNpbCJ7"},355:{x:"List the indices of rows with only negative entries.",in:"One decimal matrix A.",out:"Print the positions in increasing order, or `EMPTY`.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(float, data[2:m * n + 2]))
if not (1 <= m <= 100 and 1 <= n <= 100 and len(nums) == m * n):
    raise ValueError("the size is wrong")
if not all(-10**4 <= v <= 10**4 for v in nums):
    raise ValueError("a number is out of range")
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,real:1e-6,t:[["One zero entry",`1 1
0`,"EMPTY","zero"],["No entry is zero or positive",`1 3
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
-8`,"2 4","one"],["Negative values, zeros and positive values",`2 3
-4.5 7.5 0
0 3.5 -2.5`,"EMPTY","neg"],["Only zeros",`2 3
0 0 0
0 0 0`,"EMPTY","zero"],["A row and a column of zeros",`2 3
5.5 0 -2.5
0 0 0`,"EMPTY","zero"],["Everything on one line","2 3 2.5 0 -1 1 -3.5 2.5","EMPTY","layout"],["One value on each line",`2
3
2.5
0
-1
1
-3.5
2.5`,"EMPTY","layout"],["The same numbers, written in unusual ways",`+2 003
2.500 +.0 -1.
+1. -3.5 2.5`,"EMPTY","odd"],["Text where a number should be",`2 3
2.5 0 -1
1 -3.5 abc`,0,"bad"],["Almost a number",`2 3
2.5 0 1.2.3
1 -3.5 2.5`,0,"bad"],["A number just below the limits",`2 3
-10000.01 0 -1
1 -3.5 2.5`,0,"out"],["A number just above the limits",`2 3
2.5 0 -1
1 -3.5 10000.01`,0,"out"],["A matrix without rows","0 3",0,"out"],["A matrix without columns","3 0",0,"out"],["A negative number of rows","-2 3",0,"out"],["A negative number of columns","3 -2",0,"out"],["One row more than the limits allow",`101 1
⟦i,101,1,9,348,1⟧`,0,"out"],["One column more than the limits allow",`1 101
⟦i,101,1,9,348⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`2 3
2.5 0 -1
1 -3.5`,0,"miss"],["A number too large for a float",`2 3
2.5 0 -1
1 -3.5 1e400`,0,"over"],["nan, which stands for “not a number”",`2 3
2.5 0 -1
1 -3.5 nan`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000 3
2.5 0 -1
1 -3.5 2.5`,0,"over"]],big:{tpl:`{n} {n}
⟦d,{nn},-10000,10000,348,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTguMSwzMjQuMCw4MDEuMFs6InlwIixdMjk1MDMsMjg3Nyw5MTAyWzoic3BldHMiLCIuc3JlYm11biB3b3IgbSB0c29tIHRhIHNkbG9oIHRzaWwgZWhUIC5ud29uayBzaSB0aSByb2YgcmV3c25hIGVodCBzYSBub29zIHNhIGVub2Qgc2kgd29yIGEgOmVjbm8gdHNvbSB0YSBzbGxlYyBuILfCIG0gZWh0IGZvIGhjYWUgc3Rpc2l2IHRJIjoieWh3IiwiKW0oTyI6ImVjYXBzIiwiKW4gt8IgbShPIjoiZW1pdCIsIm5cKSldIlxZVFBNRSJcWyBybyBzd29yKCoodG5pcnBuXF0pXWlbYSBuaSB2IHJvZiAwIDwgdihsbGEgZmkgKW0oZWduYXIgbmkgaSByb2YgMSArIGlbID0gc3dvcm5cblxdKW0oZWduYXIgbmkgaSByb2YgXW4gKiApMSArIGkoOm4gKiBpW3NtdW5bID0gYW5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDopc211biBuaSB2IHJvZiA0KiowMSA9PCB2ID08IDQqKjAxLShsbGEgdG9uIGZpblwpIlxnbm9ydyBzaSBlemlzIGVodCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KW4gKiBtID09IClzbXVuKG5lbCBkbmEgMDAxID08IG4gPTwgMSBkbmEgMDAxID08IG0gPTwgMSggdG9uIGZpblwpKV0yICsgbiAqIG06MlthdGFkICx0YW9sZihwYW0odHNpbCA9IHNtdW5uXCldMVthdGFkKHRuaSAsKV0wW2F0YWQodG5pID0gbiAsbW5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsIndvciBoY2FlIHRzZVQiOiJ0IntbOiJ0c2lsIns="},356:{x:"List the indices of rows with only even entries.",in:"One integer matrix A.",out:"Print the positions in increasing order, or `EMPTY`.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
if not (1 <= m <= 100 and 1 <= n <= 100 and len(nums) == m * n):
    raise ValueError("the size is wrong")
if min(nums) < -10**4 or max(nums) > 10**4:
    raise ValueError("a number is out of range")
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
-8`,"1 4","one"],["Negative values, zeros and positive values",`2 3
-4 7 0
0 3 -2`,"EMPTY","neg"],["Only zeros",`2 3
0 0 0
0 0 0`,"1 2","zero"],["A row and a column of zeros",`2 3
5 0 -2
0 0 0`,"2","zero"],["A single zero",`1 1
0`,"1","zero"],["Everything on one line","2 3 3 4 5 6 -4 2","2","layout"],["One value on each line",`2
3
3
4
5
6
-4
2`,"2","layout"],["The same numbers, written in unusual ways",`+2 003
+03 +4 005
+06 -04 2`,"2","odd"],["Text where a number should be",`2 3
3 4 5
6 -4 x`,0,"bad"],["Almost a number",`2 3
3 4 3.5
6 -4 2`,0,"bad"],["A number just below the limits",`2 3
-10001 4 5
6 -4 2`,0,"out"],["A number just above the limits",`2 3
3 4 5
6 -4 10001`,0,"out"],["A matrix without rows","0 3",0,"out"],["A matrix without columns","3 0",0,"out"],["A negative number of rows","-2 3",0,"out"],["A negative number of columns","3 -2",0,"out"],["One row more than the limits allow",`101 1
⟦i,101,1,9,349,1⟧`,0,"out"],["One column more than the limits allow",`1 101
⟦i,101,1,9,349⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`2 3
3 4 5
6 -4`,0,"miss"],["A number with 31 digits",`2 3
3 4 5
6 -4 -1000000000000000000000000000000`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000 3
3 4 5
6 -4 2`,0,"over"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,349,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTM2Ny4wLDU3MS4wLDg3NDAuMFs6InlwIixdMjI2MDMsNDM4Nyw5MjAyWzoic3BldHMiLCIuc3JlYm11biB3b3IgbSB0c29tIHRhIHNkbG9oIHRzaWwgZWhUIC5ud29uayBzaSB0aSByb2YgcmV3c25hIGVodCBzYSBub29zIHNhIGVub2Qgc2kgd29yIGEgOmVjbm8gdHNvbSB0YSBzbGxlYyBuILfCIG0gZWh0IGZvIGhjYWUgc3Rpc2l2IHRJIjoieWh3IiwiKW0oTyI6ImVjYXBzIiwiKW4gt8IgbShPIjoiZW1pdCIsIm5cKSldIlxZVFBNRSJcWyBybyBzd29yKCoodG5pcnBuXF0pXWlbYSBuaSB2IHJvZiAwID09IDIgJSB2KGxsYSBmaSApbShlZ25hciBuaSBpIHJvZiAxICsgaVsgPSBzd29yblxuXF0pbShlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgPSBhblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjQqKjAxID4gKXNtdW4oeGFtIHJvIDQqKjAxLSA8IClzbXVuKG5pbSBmaW5cKSJcZ25vcncgc2kgZXppcyBlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiluICogbSA9PSApc211bihuZWwgZG5hIDAwMSA9PCBuID08IDEgZG5hIDAwMSA9PCBtID08IDEoIHRvbiBmaW5cKSldMiArIG4gKiBtOjJbYXRhZCAsdG5pKHBhbSh0c2lsID0gc211bm5cKV0xW2F0YWQodG5pICwpXTBbYXRhZCh0bmkgPSBuICxtblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwid29yIGhjYWUgdHNlVCI6InQie1s6InRzaWwiew=="},357:{x:"List the indices of rows with a prime.",in:"One integer matrix A.",out:"Print the positions in increasing order, or `EMPTY`.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
if not (1 <= m <= 100 and 1 <= n <= 100 and len(nums) == m * n):
    raise ValueError("the size is wrong")
if min(nums) < -10**4 or max(nums) > 10**4:
    raise ValueError("a number is out of range")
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
-8`,"1","one"],["Negative values, zeros and positive values",`2 3
-4 7 0
0 3 -2`,"1 2","neg"],["Only zeros",`2 3
0 0 0
0 0 0`,"EMPTY","zero"],["A row and a column of zeros",`2 3
5 0 -2
0 0 0`,"1","zero"],["A single zero",`1 1
0`,"EMPTY","zero"],["Everything on one line","2 3 9 3 4 7 11 -5","1 2","layout"],["One value on each line",`2
3
9
3
4
7
11
-5`,"1 2","layout"],["The same numbers, written in unusual ways",`+2 003
+09 +3 004
+07 +11 -5`,"1 2","odd"],["Text where a number should be",`2 3
9 3 4
7 11 two`,0,"bad"],["Almost a number",`2 3
9 3 1O
7 11 -5`,0,"bad"],["A number just below the limits",`2 3
-10001 3 4
7 11 -5`,0,"out"],["A number just above the limits",`2 3
9 3 4
7 11 10001`,0,"out"],["A matrix without rows","0 3",0,"out"],["A matrix without columns","3 0",0,"out"],["A negative number of rows","-2 3",0,"out"],["A negative number of columns","3 -2",0,"out"],["One row more than the limits allow",`101 1
⟦i,101,1,9,350,1⟧`,0,"out"],["One column more than the limits allow",`1 101
⟦i,101,1,9,350⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`2 3
9 3 4
7 11`,0,"miss"],["A number with 31 digits",`2 3
9 3 4
7 11 1000000000000000000000000000000`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000 3
9 3 4
7 11 -5`,0,"over"]],big:{tpl:`{n} {n}
⟦i,{nn},9974,10000,344,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwxOiJmZXIiLF19XTI0LjEsMzQ0LjAsMzUxLjBbOiJ5cCIsXTczNTA3LDc4ODcxLDc4NjRbOiJzcGV0cyIsIi5zcmVibXVuIHdvciBtIHRzb20gdGEgc2Rsb2ggdHNpbCBlaFQgLnNldWxhdiAxICsgViBzZGxvaCBldmVpcyBlaFQgLnB1LWtvb2wgZW5vIHNla2F0IHlydG5lIG5hIGduaXRzZXQgLHRhaHQgcmV0ZkEgLrSB4jAxID0gViByb2YgMDAwLDcxIDplY25vIHNyZWJtdW4gViBnb2wgZ29sIFYgdHVvYmEgdHVvIHNlc3NvcmMgZXZlaXMgZWhUIC55cnRuZSB0c2VncmFsIGVodCBzaSBWIjoieWh3IiwiKW0gKyBWKE8iOiJlY2FwcyIsIiluILfCIG0gKyBWIGdvbCBnb2wgVihPIjoiZW1pdCIsIm5cKSldIlxZVFBNRSJcWyBybyBzd29yKCoodG5pcnBuXF0pXWlbYSBuaSB2IHJvZiApdihlbWlycF9zaSh5bmEgZmkgKW0oZWduYXIgbmkgaSByb2YgMSArIGlbID0gc3dvcm5cblxuXF12W2V2ZWlzIGRuYSAxID4gdiBucnV0ZXIgICAgblw6KXYoZW1pcnBfc2kgZmVkblxuXG5cKSlkICwxICsgcG90ICxkICogZChlZ25hcihuZWwgKiBdZXNsYUZbID0gXWQ6OmQgKiBkW2V2ZWlzICAgICAgICBuXDpdZFtldmVpcyBmaSAgICBuXDopMSArICk1LjAgKiogcG90KHRuaSAsMihlZ25hciBuaSBkIHJvZm5cKTEgLSBwb3QoICogXWV1clRbICsgXWVzbGFGICxlc2xhRlsgPSBldmVpc25cKTEgLCkpYSAseGFtKHBhbSh4YW0oeGFtID0gcG90blwueXJ0bmUgdHNlZ3JhbCBlaHQgb3QgcHUgLGVtaXJwIGhjYWUgZm8gc2VscGl0bHVtIGVodCB0dW8gc3NvcmMgOnNlbmVodHNvdGFyRSBmbyBldmVpUyAjblxuXF0pbShlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgPSBhblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjQqKjAxID4gKXNtdW4oeGFtIHJvIDQqKjAxLSA8IClzbXVuKG5pbSBmaW5cKSJcZ25vcncgc2kgZXppcyBlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiluICogbSA9PSApc211bihuZWwgZG5hIDAwMSA9PCBuID08IDEgZG5hIDAwMSA9PCBtID08IDEoIHRvbiBmaW5cKSldMiArIG4gKiBtOjJbYXRhZCAsdG5pKHBhbSh0c2lsID0gc211bm5cKV0xW2F0YWQodG5pICwpXTBbYXRhZCh0bmkgPSBuICxtblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwiZXZlaXMgYSBodGl3IHRzcmlmIHNlbWlycCBsbGEgZG5pRiI6InQieyx9XTE4LjUsNDEuMSw0OTIuMFs6InlwIixdNzIzMjUyLDMxNzU2LDkyOTYxWzoic3BldHMiLCIuc3JlYm11biB3b3IgbSB0c29tIHRhIHNkbG9oIHRzaWwgZWhUIC60geIwMSA9IFYgcm9mIDAwMSBvdCBwdSA6c25vaXNpdmlkIFaaiOIgdHNvbSB0YSBzZWthdCB5cnRuZSBlbm8gZ25pdHNlVCAueXJ0bmUgdHNlZ3JhbCBlaHQgc2kgViI6InlodyIsIiltKE8iOiJlY2FwcyIsIilWmojiILfCIG4gt8IgbShPIjoiZW1pdCIsIm5cKSldIlxZVFBNRSJcWyBybyBzd29yKCoodG5pcnBuXF0pXWlbYSBuaSB2IHJvZiApdihlbWlycF9zaSh5bmEgZmkgKW0oZWduYXIgbmkgaSByb2YgMSArIGlbID0gc3dvcm5cblxuXGV1clQgbnJ1dGVyICAgIG5cMSA9KyBkICAgICAgICBuXGVzbGFGIG5ydXRlciAgICAgICAgICAgIG5cOjAgPT0gZCAlIHYgZmkgICAgICAgIG5cdGkgd29sZWIgcmVudHJhcCBhIHNhaCB0b29yIGVodCBldm9iYSByb3NpdmlkIGEgIyAgICAgICAgOnYgPTwgZCAqIGQgZWxpaHcgICAgblwyID0gZCAgICBuXGVzbGFGIG5ydXRlciAgICAgICAgblw6MiA8IHYgZmkgICAgblw6KXYoZW1pcnBfc2kgZmVkblxuXG5cXSltKGVnbmFyIG5pIGkgcm9mIF1uICogKTEgKyBpKDpuICogaVtzbXVuWyA9IGFuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6NCoqMDEgPiApc211bih4YW0gcm8gNCoqMDEtIDwgKXNtdW4obmltIGZpblwpIlxnbm9ydyBzaSBlemlzIGVodCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KW4gKiBtID09IClzbXVuKG5lbCBkbmEgMDAxID08IG4gPTwgMSBkbmEgMDAxID08IG0gPTwgMSggdG9uIGZpblwpKV0yICsgbiAqIG06MlthdGFkICx0bmkocGFtKHRzaWwgPSBzbXVublwpXTFbYXRhZCh0bmkgLCldMFthdGFkKHRuaSA9IG4gLG1uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJub2lzaXZpZCBsYWlydCB5YiB5cnRuZSBoY2FlIHRzZVQiOiJ0IntbOiJ0c2lsIns="},358:{x:"List the indices of rows with an even value.",in:"One integer matrix A.",out:"Print the positions in increasing order, or `EMPTY`.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
if not (1 <= m <= 100 and 1 <= n <= 100 and len(nums) == m * n):
    raise ValueError("the size is wrong")
if min(nums) < -10**4 or max(nums) > 10**4:
    raise ValueError("a number is out of range")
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
-8`,"1 4","one"],["Negative values, zeros and positive values",`2 3
-4 7 0
0 3 -2`,"1 2","neg"],["Only zeros",`2 3
0 0 0
0 0 0`,"1 2","zero"],["A row and a column of zeros",`2 3
5 0 -2
0 0 0`,"1 2","zero"],["A single zero",`1 1
0`,"1","zero"],["Everything on one line","2 3 3 4 5 6 -4 2","1 2","layout"],["One value on each line",`2
3
3
4
5
6
-4
2`,"1 2","layout"],["The same numbers, written in unusual ways",`+2 003
+03 +4 005
+06 -04 2`,"1 2","odd"],["Text where a number should be",`2 3
3 4 5
6 -4 hello`,0,"bad"],["Almost a number",`2 3
3 4 --4
6 -4 2`,0,"bad"],["A number just below the limits",`2 3
-10001 4 5
6 -4 2`,0,"out"],["A number just above the limits",`2 3
3 4 5
6 -4 10001`,0,"out"],["A matrix without rows","0 3",0,"out"],["A matrix without columns","3 0",0,"out"],["A negative number of rows","-2 3",0,"out"],["A negative number of columns","3 -2",0,"out"],["One row more than the limits allow",`101 1
⟦i,101,1,9,351,1⟧`,0,"out"],["One column more than the limits allow",`1 101
⟦i,101,1,9,351⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`2 3
3 4 5
6 -4`,0,"miss"],["A number with 31 digits",`2 3
3 4 5
6 -4 -1000000000000000000000000000000`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000 3
3 4 5
6 -4 2`,0,"over"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,351,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTI0Ny4wLDY4MS4wLDUwNTAuMFs6InlwIixdMTQ3MDMsNTY4NywxNTAyWzoic3BldHMiLCIuc3JlYm11biB3b3IgbSB0c29tIHRhIHNkbG9oIHRzaWwgZWhUIC5ud29uayBzaSB0aSByb2YgcmV3c25hIGVodCBzYSBub29zIHNhIGVub2Qgc2kgd29yIGEgOmVjbm8gdHNvbSB0YSBzbGxlYyBuILfCIG0gZWh0IGZvIGhjYWUgc3Rpc2l2IHRJIjoieWh3IiwiKW0oTyI6ImVjYXBzIiwiKW4gt8IgbShPIjoiZW1pdCIsIm5cKSldIlxZVFBNRSJcWyBybyBzd29yKCoodG5pcnBuXF0pXWlbYSBuaSB2IHJvZiAwID09IDIgJSB2KHluYSBmaSApbShlZ25hciBuaSBpIHJvZiAxICsgaVsgPSBzd29yblxuXF0pbShlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgPSBhblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjQqKjAxID4gKXNtdW4oeGFtIHJvIDQqKjAxLSA8IClzbXVuKG5pbSBmaW5cKSJcZ25vcncgc2kgZXppcyBlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiluICogbSA9PSApc211bihuZWwgZG5hIDAwMSA9PCBuID08IDEgZG5hIDAwMSA9PCBtID08IDEoIHRvbiBmaW5cKSldMiArIG4gKiBtOjJbYXRhZCAsdG5pKHBhbSh0c2lsID0gc211bm5cKV0xW2F0YWQodG5pICwpXTBbYXRhZCh0bmkgPSBuICxtblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwid29yIGhjYWUgdHNlVCI6InQie1s6InRzaWwiew=="},359:{x:"List the indices of rows with a negative value.",in:"One decimal matrix A.",out:"Print the positions in increasing order, or `EMPTY`.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(float, data[2:m * n + 2]))
if not (1 <= m <= 100 and 1 <= n <= 100 and len(nums) == m * n):
    raise ValueError("the size is wrong")
if not all(-10**4 <= v <= 10**4 for v in nums):
    raise ValueError("a number is out of range")
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,real:1e-6,t:[["One zero entry",`1 1
0`,"EMPTY","zero"],["No entry is zero or positive",`1 3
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
-8`,"2 4","one"],["Negative values, zeros and positive values",`2 3
-4.5 7.5 0
0 3.5 -2.5`,"1 2","neg"],["Only zeros",`2 3
0 0 0
0 0 0`,"EMPTY","zero"],["A row and a column of zeros",`2 3
5.5 0 -2.5
0 0 0`,"1","zero"],["Everything on one line","2 3 2.5 0 -1 1 -3.5 2.5","1 2","layout"],["One value on each line",`2
3
2.5
0
-1
1
-3.5
2.5`,"1 2","layout"],["The same numbers, written in unusual ways",`+2 003
2.500 +.0 -1.
+1. -3.5 2.5`,"1 2","odd"],["Text where a number should be",`2 3
2.5 0 -1
1 -3.5 ?`,0,"bad"],["Almost a number",`2 3
2.5 0 3.5a
1 -3.5 2.5`,0,"bad"],["A number just below the limits",`2 3
-10000.01 0 -1
1 -3.5 2.5`,0,"out"],["A number just above the limits",`2 3
2.5 0 -1
1 -3.5 10000.01`,0,"out"],["A matrix without rows","0 3",0,"out"],["A matrix without columns","3 0",0,"out"],["A negative number of rows","-2 3",0,"out"],["A negative number of columns","3 -2",0,"out"],["One row more than the limits allow",`101 1
⟦i,101,1,9,352,1⟧`,0,"out"],["One column more than the limits allow",`1 101
⟦i,101,1,9,352⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`2 3
2.5 0 -1
1 -3.5`,0,"miss"],["A number too large for a float",`2 3
2.5 0 -1
1 -3.5 1e400`,0,"over"],["nan, which stands for “not a number”",`2 3
2.5 0 -1
1 -3.5 nan`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000 3
2.5 0 -1
1 -3.5 2.5`,0,"over"]],big:{tpl:`{n} {n}
⟦d,{nn},-10000,10000,352,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTguMSw1MzQuMCwzMTEuMFs6InlwIixdMzk2MDMsOTQ4NywzNjAyWzoic3BldHMiLCIuc3JlYm11biB3b3IgbSB0c29tIHRhIHNkbG9oIHRzaWwgZWhUIC5ud29uayBzaSB0aSByb2YgcmV3c25hIGVodCBzYSBub29zIHNhIGVub2Qgc2kgd29yIGEgOmVjbm8gdHNvbSB0YSBzbGxlYyBuILfCIG0gZWh0IGZvIGhjYWUgc3Rpc2l2IHRJIjoieWh3IiwiKW0oTyI6ImVjYXBzIiwiKW4gt8IgbShPIjoiZW1pdCIsIm5cKSldIlxZVFBNRSJcWyBybyBzd29yKCoodG5pcnBuXF0pXWlbYSBuaSB2IHJvZiAwIDwgdih5bmEgZmkgKW0oZWduYXIgbmkgaSByb2YgMSArIGlbID0gc3dvcm5cblxdKW0oZWduYXIgbmkgaSByb2YgXW4gKiApMSArIGkoOm4gKiBpW3NtdW5bID0gYW5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDopc211biBuaSB2IHJvZiA0KiowMSA9PCB2ID08IDQqKjAxLShsbGEgdG9uIGZpblwpIlxnbm9ydyBzaSBlemlzIGVodCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KW4gKiBtID09IClzbXVuKG5lbCBkbmEgMDAxID08IG4gPTwgMSBkbmEgMDAxID08IG0gPTwgMSggdG9uIGZpblwpKV0yICsgbiAqIG06MlthdGFkICx0YW9sZihwYW0odHNpbCA9IHNtdW5uXCldMVthdGFkKHRuaSAsKV0wW2F0YWQodG5pID0gbiAsbW5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsIndvciBoY2FlIHRzZVQiOiJ0IntbOiJ0c2lsIns="},360:{x:"List the indices of columns with a perfect square.",in:"One integer matrix A.",out:"Print the positions in increasing order, or `EMPTY`.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
if not (1 <= m <= 100 and 1 <= n <= 100 and len(nums) == m * n):
    raise ValueError("the size is wrong")
if min(nums) < -10**4 or max(nums) > 10**4:
    raise ValueError("a number is out of range")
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
-8`,"1","one"],["Negative values, zeros and positive values",`2 3
-4 7 0
0 3 -2`,"1 3","neg"],["Only zeros",`2 3
0 0 0
0 0 0`,"1 2 3","zero"],["A row and a column of zeros",`2 3
5 0 -2
0 0 0`,"1 2 3","zero"],["A single zero",`1 1
0`,"1","zero"],["Everything on one line","2 2 2 4 9 8","1 2","layout"],["One value on each line",`2
2
2
4
9
8`,"1 2","layout"],["The same numbers, written in unusual ways",`+2 002
+02 +4
009 +08`,"1 2","odd"],["Text where a number should be",`2 2
2 4
9 five`,0,"bad"],["Almost a number",`2 2
2 2.0
9 8`,0,"bad"],["A number just below the limits",`2 2
-10001 4
9 8`,0,"out"],["A number just above the limits",`2 2
2 4
9 10001`,0,"out"],["A matrix without rows","0 3",0,"out"],["A matrix without columns","3 0",0,"out"],["A negative number of rows","-2 3",0,"out"],["A negative number of columns","3 -2",0,"out"],["One row more than the limits allow",`101 1
⟦i,101,1,9,353,1⟧`,0,"out"],["One column more than the limits allow",`1 101
⟦i,101,1,9,353⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`2 2
2 4
9`,0,"miss"],["A number with 31 digits",`2 2
2 4
9 -1000000000000000000000000000000`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000 2
2 4
9 8`,0,"over"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,353,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTM0LjEsMjczLjAsNjk5MC4wWzoieXAiLF05OTQzNSw4NTQ0MSwyMTczWzoic3BldHMiLCIuc3JlYm11biBubXVsb2MgbiB0c29tIHRhIHNkbG9oIHRzaWwgZWhUIC50aSBuaSBkbnVvZiBzaSBlcmF1cXMgYSBzYSBub29zIHNhIGVub2Qgc2kgbm11bG9jIGEgOmVjbm8gdHNvbSB0YSBzbGxlYyBuILfCIG0gZWh0IGZvIGhjYWUgc3Rpc2l2IHRJIjoieWh3IiwiKW4oTyI6ImVjYXBzIiwiKW4gt8IgbShPIjoiZW1pdCIsIm5cKSldIlxZVFBNRSJcWyBybyBzbm11bG9jKCoodG5pcnBuXF0pYSBuaSB3b3Igcm9mICldalt3b3IoZXJhdXFzX3NpKHluYSBmaSApbihlZ25hciBuaSBqIHJvZiAxICsgalsgPSBzbm11bG9jblxuXG5cdiA9PSAyICoqICl2KHRycXNpLmh0YW0gZG5hIDAgPT4gdiBucnV0ZXIgICAgblw6KXYoZXJhdXFzX3NpIGZlZG5cblxuXF0pbShlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgPSBhblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjQqKjAxID4gKXNtdW4oeGFtIHJvIDQqKjAxLSA8IClzbXVuKG5pbSBmaW5cKSJcZ25vcncgc2kgZXppcyBlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiluICogbSA9PSApc211bihuZWwgZG5hIDAwMSA9PCBuID08IDEgZG5hIDAwMSA9PCBtID08IDEoIHRvbiBmaW5cKSldMiArIG4gKiBtOjJbYXRhZCAsdG5pKHBhbSh0c2lsID0gc211bm5cKV0xW2F0YWQodG5pICwpXTBbYXRhZCh0bmkgPSBuICxtblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWluXGh0YW0gdHJvcG1pIjoiYyIsInN0b29yIGVsb2h3IGh0aXcgbm11bG9jIGhjYWUgdHNlVCI6InQie1s6InRzaWwiew=="},361:{x:"List the indices of rows with a negative value, a zero and a positive value.",in:"One decimal matrix A.",out:"Print the positions in increasing order, or `EMPTY`.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(float, data[2:m * n + 2]))
if not (1 <= m <= 100 and 1 <= n <= 100 and len(nums) == m * n):
    raise ValueError("the size is wrong")
if not all(-10**4 <= v <= 10**4 for v in nums):
    raise ValueError("a number is out of range")
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,real:1e-6,t:[["Zero alone",`1 1
0`,"EMPTY","zero"],["One row",`1 3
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
-8`,"EMPTY","one"],["In two rows, one of the three signs is missing",`3 3
-1 0 -2
0 4 0
6 0 -3`,"3","zero"],["Negative values, zeros and positive values",`2 3
-4.5 7.5 0
0 3.5 -2.5`,"1 2","neg"],["Only zeros",`2 3
0 0 0
0 0 0`,"EMPTY","zero"],["A row and a column of zeros",`2 3
5.5 0 -2.5
0 0 0`,"1","zero"],["Everything on one line","2 3 -2 0 1 0 -1 5","1 2","layout"],["One value on each line",`2
3
-2
0
1
0
-1
5`,"1 2","layout"],["The same numbers, written in unusual ways",`+2 003
-2. +.0 1.
+0. -1.0 5`,"1 2","odd"],["Text where a number should be",`2 3
-2 0 1
0 -1 abc`,0,"bad"],["Almost a number",`2 3
-2 0 1.2.3
0 -1 5`,0,"bad"],["A number just below the limits",`2 3
-10000.01 0 1
0 -1 5`,0,"out"],["A number just above the limits",`2 3
-2 0 1
0 -1 10000.01`,0,"out"],["A matrix without rows","0 3",0,"out"],["A matrix without columns","3 0",0,"out"],["A negative number of rows","-2 3",0,"out"],["A negative number of columns","3 -2",0,"out"],["One row more than the limits allow",`101 1
⟦i,101,1,9,354,1⟧`,0,"out"],["One column more than the limits allow",`1 101
⟦i,101,1,9,354⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`2 3
-2 0 1
0 -1`,0,"miss"],["A number too large for a float",`2 3
-2 0 1
0 -1 1e400`,0,"over"],["nan, which stands for “not a number”",`2 3
-2 0 1
0 -1 nan`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000 3
-2 0 1
0 -1 5`,0,"over"]],big:{tpl:`{n} {n}
⟦d,{nn},-10000,10000,354,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTg0LjIsMjk0LjAsNDIxLjBbOiJ5cCIsXTAxMjA2LDAxMTUxLDAxODNbOiJzcGV0cyIsIi5zcmVibXVuIHdvciBtIHRzb20gdGEgc2Rsb2ggdHNpbCBlaFQgLnNwZXRzIG4gt8IgbSC3wiAzIHRzb20gdGEgc2kgdGFoVCAuMCByb2YgaGNyYWVzIGVodCBkbmEgbXVtaXhhbSBzdGkgLG11bWluaW0gc3RpIDp3b3IgaGNhZSByZXZvIHNlc3NhcCBlZXJoVCI6InlodyIsIiltKE8iOiJlY2FwcyIsIiluILfCIG0oTyI6ImVtaXQiLCJuXCkpXSJcWVRQTUUiXFsgcm8gc3dvcigqKHRuaXJwblxdXWlbYSBuaSAwIGRuYSApXWlbYSh4YW0gPCAwIDwgKV1pW2EobmltIGZpICltKGVnbmFyIG5pIGkgcm9mIDEgKyBpWyA9IHN3b3JuXG5cXSltKGVnbmFyIG5pIGkgcm9mIF1uICogKTEgKyBpKDpuICogaVtzbXVuWyA9IGFuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KXNtdW4gbmkgdiByb2YgNCoqMDEgPTwgdiA9PCA0KiowMS0obGxhIHRvbiBmaW5cKSJcZ25vcncgc2kgZXppcyBlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiluICogbSA9PSApc211bihuZWwgZG5hIDAwMSA9PCBuID08IDEgZG5hIDAwMSA9PCBtID08IDEoIHRvbiBmaW5cKSldMiArIG4gKiBtOjJbYXRhZCAsdGFvbGYocGFtKHRzaWwgPSBzbXVublwpXTFbYXRhZCh0bmkgLCldMFthdGFkKHRuaSA9IG4gLG1uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJtdW1peGFtIGVodCBkbmEgbXVtaW5pbSBlaHQgZXNVIjoidCJ7WzoidHNpbCJ7"},362:{x:"List the indices of rows with strictly decreasing entries.",in:"One integer matrix A.",out:"Print the positions in increasing order, or `EMPTY`.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
if not (1 <= m <= 100 and 1 <= n <= 100 and len(nums) == m * n):
    raise ValueError("the size is wrong")
if min(nums) < -10**4 or max(nums) > 10**4:
    raise ValueError("a number is out of range")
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
-8`,"1 2 3 4","one"],["Negative values, zeros and positive values",`2 3
-4 7 0
0 3 -2`,"EMPTY","neg"],["Only zeros",`2 3
0 0 0
0 0 0`,"EMPTY","zero"],["A row and a column of zeros",`2 3
5 0 -2
0 0 0`,"1","zero"],["A single zero",`1 1
0`,"1","zero"],["Everything on one line","2 2 2 1 3 4","1","layout"],["One value on each line",`2
2
2
1
3
4`,"1","layout"],["The same numbers, written in unusual ways",`+2 002
+02 +1
003 +04`,"1","odd"],["Text where a number should be",`2 2
2 1
3 x`,0,"bad"],["Almost a number",`2 2
2 3.5
3 4`,0,"bad"],["A number just below the limits",`2 2
-10001 1
3 4`,0,"out"],["A number just above the limits",`2 2
2 1
3 10001`,0,"out"],["A matrix without rows","0 3",0,"out"],["A matrix without columns","3 0",0,"out"],["A negative number of rows","-2 3",0,"out"],["A negative number of columns","3 -2",0,"out"],["One row more than the limits allow",`101 1
⟦i,101,1,9,355,1⟧`,0,"out"],["One column more than the limits allow",`1 101
⟦i,101,1,9,355⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`2 2
2 1
3`,0,"miss"],["A number with 31 digits",`2 2
2 1
3 -1000000000000000000000000000000`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000 2
2 1
3 4`,0,"over"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,355,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTYyNy4wLDU4MS4wLDQxNTAuMFs6InlwIixdMjg1MDMsNjA4Nyw5MTAyWzoic3BldHMiLCIuc3JlYm11biB3b3IgbSB0c29tIHRhIHNkbG9oIHRzaWwgZWhUIC5zd29yIG0gZWh0IGZvIGhjYWUgcm9mIHNub3NpcmFwbW9jIDEgkojiIG4gdHNvbSB0QSI6InlodyIsIiltKE8iOiJlY2FwcyIsIiluILfCIG0oTyI6ImVtaXQiLCJuXCkpXSJcWVRQTUUiXFsgcm8gc3dvcigqKHRuaXJwblxdKSkxIC0gbihlZ25hciBuaSBqIHJvZiBdMSArIGpbXWlbYSA+IF1qW11pW2EobGxhIGZpICltKGVnbmFyIG5pIGkgcm9mIDEgKyBpWyA9IHN3b3JuXG5cXSltKGVnbmFyIG5pIGkgcm9mIF1uICogKTEgKyBpKDpuICogaVtzbXVuWyA9IGFuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6NCoqMDEgPiApc211bih4YW0gcm8gNCoqMDEtIDwgKXNtdW4obmltIGZpblwpIlxnbm9ydyBzaSBlemlzIGVodCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KW4gKiBtID09IClzbXVuKG5lbCBkbmEgMDAxID08IG4gPTwgMSBkbmEgMDAxID08IG0gPTwgMSggdG9uIGZpblwpKV0yICsgbiAqIG06MlthdGFkICx0bmkocGFtKHRzaWwgPSBzbXVublwpXTFbYXRhZCh0bmkgLCldMFthdGFkKHRuaSA9IG4gLG1uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJ3b3IgaGNhZSBuaSBzcnVvYmhnaWVuIGVyYXBtb0MiOiJ0IntbOiJ0c2lsIns="},363:{x:"List the indices of columns with strictly increasing entries.",in:"One integer matrix A.",out:"Print the positions in increasing order, or `EMPTY`.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
if not (1 <= m <= 100 and 1 <= n <= 100 and len(nums) == m * n):
    raise ValueError("the size is wrong")
if min(nums) < -10**4 or max(nums) > 10**4:
    raise ValueError("a number is out of range")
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
-8`,"EMPTY","one"],["Negative values, zeros and positive values",`2 3
-4 7 0
0 3 -2`,"1","neg"],["Only zeros",`2 3
0 0 0
0 0 0`,"EMPTY","zero"],["A row and a column of zeros",`2 3
5 0 -2
0 0 0`,"3","zero"],["A single zero",`1 1
0`,"1","zero"],["Everything on one line","2 2 2 1 3 0","1","layout"],["One value on each line",`2
2
2
1
3
0`,"1","layout"],["The same numbers, written in unusual ways",`+2 002
+02 +1
003 +0`,"1","odd"],["Text where a number should be",`2 2
2 1
3 two`,0,"bad"],["Almost a number",`2 2
2 1O
3 0`,0,"bad"],["A number just below the limits",`2 2
-10001 1
3 0`,0,"out"],["A number just above the limits",`2 2
2 1
3 10001`,0,"out"],["A matrix without rows","0 3",0,"out"],["A matrix without columns","3 0",0,"out"],["A negative number of rows","-2 3",0,"out"],["A negative number of columns","3 -2",0,"out"],["One row more than the limits allow",`101 1
⟦i,101,1,9,356,1⟧`,0,"out"],["One column more than the limits allow",`1 101
⟦i,101,1,9,356⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`2 2
2 1
3`,0,"miss"],["A number with 31 digits",`2 2
2 1
3 1000000000000000000000000000000`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000 2
2 1
3 0`,0,"over"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,356,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTgyNy4wLDg4MS4wLDExNTAuMFs6InlwIixdODQ1MDMsNDc3NywxMzAyWzoic3BldHMiLCIuc3JlYm11biBubXVsb2MgbiB0c29tIHRhIHNkbG9oIHRzaWwgZWhUIC5zbm11bG9jIG4gZWh0IGZvIGhjYWUgcm9mIHNub3NpcmFwbW9jIDEgkojiIG0gdHNvbSB0QSI6InlodyIsIiluKE8iOiJlY2FwcyIsIiluILfCIG0oTyI6ImVtaXQiLCJuXCkpXSJcWVRQTUUiXFsgcm8gc25tdWxvYygqKHRuaXJwblxdKSkxIC0gbShlZ25hciBuaSBpIHJvZiBdaltdMSArIGlbYSA8IF1qW11pW2EobGxhIGZpICluKGVnbmFyIG5pIGogcm9mIDEgKyBqWyA9IHNubXVsb2NuXG5cXSltKGVnbmFyIG5pIGkgcm9mIF1uICogKTEgKyBpKDpuICogaVtzbXVuWyA9IGFuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6NCoqMDEgPiApc211bih4YW0gcm8gNCoqMDEtIDwgKXNtdW4obmltIGZpblwpIlxnbm9ydyBzaSBlemlzIGVodCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KW4gKiBtID09IClzbXVuKG5lbCBkbmEgMDAxID08IG4gPTwgMSBkbmEgMDAxID08IG0gPTwgMSggdG9uIGZpblwpKV0yICsgbiAqIG06MlthdGFkICx0bmkocGFtKHRzaWwgPSBzbXVublwpXTFbYXRhZCh0bmkgLCldMFthdGFkKHRuaSA9IG4gLG1uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJubXVsb2MgaGNhZSBuaSBzcnVvYmhnaWVuIGVyYXBtb0MiOiJ0IntbOiJ0c2lsIns="},364:{x:"Does A occur as a contiguous rectangle of B?",in:"Integer matrices A and B, each with its own dimensions.",out:"Print 1 for yes and 0 for no.",lim:"All dimensions are 1 to 40. Each entry v satisfies −10⁴ ≤ v ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()


def matrix(data):            # read one matrix; return its rows and what comes after it
    m, n = int(data[0]), int(data[1])
    nums = list(map(int, data[2:m * n + 2]))
    if not (1 <= m <= 40 and 1 <= n <= 40 and len(nums) == m * n):
        raise ValueError("the size is wrong")
    if min(nums) < -10**4 or max(nums) > 10**4:
        raise ValueError("a number is out of range")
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
0 -1`,"1"],["Only zeros",`1 2
0 0
2 3
0 0 0
0 0 0`,"1","zero"],["The same numbers with other signs",`1 2
-1 2
2 2
1 2
-1 -2`,"0","neg"],["Every place matches",`2 2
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
3`,"1","layout"],["The same numbers, written in unusual ways",`+2 02
001 +2
-03 4
2 01
+5
-0`,"0","odd"],["Text where a number should be",`1 2
3 3
2 3
3 3 3
3 3 hello`,0,"bad"],["Almost a number",`1 2
3 3
2 3
--4 3 3
3 3 3`,0,"bad"],["A matrix without rows",`0 2
2 1
5
6`,0,"out"],["The second matrix has no columns",`2 1
5
6
1 0`,0,"out"],["A negative number of rows",`-2 1
1 1
5`,0,"out"],["The second matrix has a negative number of columns",`2 1
5
6
1 -2`,0,"out"],["One row more than the limits allow",`41 1
⟦i,41,1,9,7,1⟧
1 1
5`,0,"out"],["One column more than the limits allow",`1 1
5
1 41
⟦i,41,1,9,7⟧`,0,"out"],["A number just below the limits",`1 2
-10001 5
2 1
3
4`,0,"out"],["A number just above the limits",`1 2
1 5
2 1
3
10001`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`2 2
1 2
3 4
2 2
5 6
7`,0,"miss"],["The second matrix is missing",`2 2
1 2
3 4`,0,"miss"],["A number with 31 digits",`1 1
1000000000000000000000000000000
1 1
2`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000 1
5
1 1
2`,0,"over"]],big:{tpl:`{h} {h}
⟦i,{hh-},1,1,1,{h}⟧ 2
{n} {n}
⟦i,{nn},1,1,1,{n}⟧`,n:40},s:"fV0wNCwwMiwwMVs6Im4iLDA6ImZlciIsXX1dOTQuMSw5MDIuMCw5NDQwLjBbOiJ5cCIsXTIyMDEwMiwyMjM2MSw3NDcxWzoic3BldHMiLCIuc2VpcnRuZSBxIHNlaXBvYyBlY2lscyBoY2FFIC53b3IgdHNyaWYgZWh0IG5vIGxpYWYgc2VjYWxwIHRzb00gLkIgc2EgZWdyYWwgc2EgZmxhaCBzaSBBIG5laHcgLGxsYSBuaSAwMDQsNjcxIHRzb20gdGEgOnNwZXRzIHEgt8IgcCB0c29tIHRhIHNla2F0IGVubyBnbmlyYXBtb2MgZG5hICxzZWNhbHAgKTEgKyBxIJKI4iBzKCkxICsgcCCSiOIgciggZXJhIGVyZWhUIC5zIJfDIHIgc2kgQiBkbmEgcSCXwyBwIHNpIEEiOiJ5aHciLCIpcShPIjoiZWNhcHMiLCIpcSC3wiBwILfCIHMgt8IgcihPIjoiZW1pdCIsIm5cKTAgZXNsZSApKTEgKyBxIC0gcyhlZ25hciBuaSBqIHJvZiApMSArIHAgLSByKGVnbmFyIG5pIGkgcm9mIClqICxpKHNlaGN0YW0oeW5hIGZpIDEodG5pcnBuXCldMFtiKG5lbCAsKWIobmVsID0gcyAscm5cKV0wW2EobmVsICwpYShuZWwgPSBxICxwblxuXG5cKSlwKGVnbmFyIG5pIHggcm9mIF14W2EgPT0gXXEgKyBqOmpbXXggKyBpW2IobGxhIG5ydXRlciAgICBuXD9CIGZvIClqICxpKCBsbGVjIG5vIHJlbnJvYyB0ZmVsIHBvdCBzdGkgaHRpdyB0aWYgQSBzZW9kICMgICAgICAgICAgIDopaiAsaShzZWhjdGFtIGZlZG5cblxuXClhdGFkKHhpcnRhbSA9IGF0YWQgLGJuXClhdGFkKHhpcnRhbSA9IGF0YWQgLGFuXG5cblxdOjIgKyBuICogbVthdGFkICxdKW0oZWduYXIgbmkgaSByb2YgXW4gKiApMSArIGkoOm4gKiBpW3NtdW5bIG5ydXRlciAgICBuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgICAgIG5cOjQqKjAxID4gKXNtdW4oeGFtIHJvIDQqKjAxLSA8IClzbXVuKG5pbSBmaSAgICBuXCkiXGdub3J3IHNpIGV6aXMgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICAgICAgblw6KW4gKiBtID09IClzbXVuKG5lbCBkbmEgMDQgPTwgbiA9PCAxIGRuYSAwNCA9PCBtID08IDEoIHRvbiBmaSAgICBuXCkpXTIgKyBuICogbToyW2F0YWQgLHRuaShwYW0odHNpbCA9IHNtdW4gICAgblwpXTFbYXRhZCh0bmkgLCldMFthdGFkKHRuaSA9IG4gLG0gICAgblx0aSByZXRmYSBzZW1vYyB0YWh3IGRuYSBzd29yIHN0aSBucnV0ZXIgO3hpcnRhbSBlbm8gZGFlciAjICAgICAgICAgICAgOilhdGFkKHhpcnRhbSBmZWRuXG5cblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwiZWNhbHAgeXJldmUgdGEgZXJhcG1vQyI6InQie1s6InRzaWwiew=="},365:{x:"Count occurrences of A as a contiguous rectangle of B. Overlaps count.",in:"Integer matrices A and B, each with its own dimensions.",out:"Print the count.",lim:"All dimensions are 1 to 40. Each entry v satisfies −10⁴ ≤ v ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()


def matrix(data):            # read one matrix; return its rows and what comes after it
    m, n = int(data[0]), int(data[1])
    nums = list(map(int, data[2:m * n + 2]))
    if not (1 <= m <= 40 and 1 <= n <= 40 and len(nums) == m * n):
        raise ValueError("the size is wrong")
    if min(nums) < -10**4 or max(nums) > 10**4:
        raise ValueError("a number is out of range")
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
0 -1`,"2"],["Only zeros",`1 2
0 0
2 3
0 0 0
0 0 0`,"4","zero"],["The same numbers with other signs",`1 2
-1 2
2 2
1 2
-1 -2`,"0","neg"],["Every place matches",`2 2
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
3`,"4","layout"],["The same numbers, written in unusual ways",`+2 02
001 +2
-03 4
2 01
+5
-0`,"0","odd"],["Text where a number should be",`1 2
3 3
2 3
3 3 3
3 3 ?`,0,"bad"],["Almost a number",`1 2
3 3
2 3
5a 3 3
3 3 3`,0,"bad"],["A matrix without rows",`0 2
2 1
5
6`,0,"out"],["The second matrix has no columns",`2 1
5
6
1 0`,0,"out"],["A negative number of rows",`-2 1
1 1
5`,0,"out"],["The second matrix has a negative number of columns",`2 1
5
6
1 -2`,0,"out"],["One row more than the limits allow",`41 1
⟦i,41,1,9,7,1⟧
1 1
5`,0,"out"],["One column more than the limits allow",`1 1
5
1 41
⟦i,41,1,9,7⟧`,0,"out"],["A number just below the limits",`1 2
-10001 5
2 1
3
4`,0,"out"],["A number just above the limits",`1 2
1 5
2 1
3
10001`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`2 2
1 2
3 4
2 2
5 6
7`,0,"miss"],["The second matrix is missing",`2 2
1 2
3 4`,0,"miss"],["A number with 31 digits",`1 1
1000000000000000000000000000000
1 1
2`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000 1
5
1 1
2`,0,"over"]],big:{tpl:`{h} {h}
⟦i,{hh},1,1,1,{h}⟧
{n} {n}
⟦i,{nn},1,1,1,{n}⟧`,n:40},s:"fV0wNCwwMiwwMVs6Im4iLDA6ImZlciIsXX1dNzQuMSw3MTIuMCw2NDQwLjBbOiJ5cCIsXTM2NDEwMiwzNDQ2MSwzODcxWzoic3BldHMiLCIuc2VpcnRuZSBxIHNlaXBvYyBlY2lscyBoY2FFIC53b3IgdHNyaWYgZWh0IG5vIGxpYWYgc2VjYWxwIHRzb00gLkIgc2EgZWdyYWwgc2EgZmxhaCBzaSBBIG5laHcgLGxsYSBuaSAwMDQsNjcxIHRzb20gdGEgOnNwZXRzIHEgt8IgcCB0c29tIHRhIHNla2F0IGVubyBnbmlyYXBtb2MgZG5hICxzZWNhbHAgKTEgKyBxIJKI4iBzKCkxICsgcCCSiOIgciggZXJhIGVyZWhUIC5zIJfDIHIgc2kgQiBkbmEgcSCXwyBwIHNpIEEiOiJ5aHciLCIpcShPIjoiZWNhcHMiLCIpcSC3wiBwILfCIHMgt8IgcihPIjoiZW1pdCIsIm5cKSkpaiAsaShzZWhjdGFtIGZpICkxICsgcSAtIHMoZWduYXIgbmkgaiByb2YgKTEgKyBwIC0gcihlZ25hciBuaSBpIHJvZiAxKG11cyh0bmlycG5cKV0wW2IobmVsICwpYihuZWwgPSBzICxyblwpXTBbYShuZWwgLClhKG5lbCA9IHEgLHBuXG5cblwpKXAoZWduYXIgbmkgeCByb2YgXXhbYSA9PSBdcSArIGo6altdeCArIGlbYihsbGEgbnJ1dGVyICAgIG5cP0IgZm8gKWogLGkoIGxsZWMgbm8gcmVucm9jIHRmZWwgcG90IHN0aSBodGl3IHRpZiBBIHNlb2QgIyAgICAgICAgICAgOilqICxpKHNlaGN0YW0gZmVkblxuXG5cKWF0YWQoeGlydGFtID0gYXRhZCAsYm5cKWF0YWQoeGlydGFtID0gYXRhZCAsYW5cblxuXF06MiArIG4gKiBtW2F0YWQgLF0pbShlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgbnJ1dGVyICAgIG5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICAgICAgblw6NCoqMDEgPiApc211bih4YW0gcm8gNCoqMDEtIDwgKXNtdW4obmltIGZpICAgIG5cKSJcZ25vcncgc2kgZXppcyBlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgICAgICBuXDopbiAqIG0gPT0gKXNtdW4obmVsIGRuYSAwNCA9PCBuID08IDEgZG5hIDA0ID08IG0gPTwgMSggdG9uIGZpICAgIG5cKSldMiArIG4gKiBtOjJbYXRhZCAsdG5pKHBhbSh0c2lsID0gc211biAgICBuXCldMVthdGFkKHRuaSAsKV0wW2F0YWQodG5pID0gbiAsbSAgICBuXHRpIHJldGZhIHNlbW9jIHRhaHcgZG5hIHN3b3Igc3RpIG5ydXRlciA7eGlydGFtIGVubyBkYWVyICMgICAgICAgICAgICA6KWF0YWQoeGlydGFtIGZlZG5cblxuXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJlY2FscCB5cmV2ZSB0YSBlcmFwbW9DIjoidCJ7WzoidHNpbCJ7"},366:{x:"Find the first even entry.",in:"One integer matrix A.",out:"Print the value, or `NONE`.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
if not (1 <= m <= 100 and 1 <= n <= 100 and len(nums) == m * n):
    raise ValueError("the size is wrong")
if min(nums) < -10**4 or max(nums) > 10**4:
    raise ValueError("a number is out of range")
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
-8`,"2","one"],["Negative values, zeros and positive values",`2 3
-4 7 0
0 3 -2`,"-4","neg"],["Only zeros",`2 3
0 0 0
0 0 0`,"0","zero"],["A row and a column of zeros",`2 3
5 0 -2
0 0 0`,"0","zero"],["A single zero",`1 1
0`,"0","zero"],["Everything on one line","2 3 3 4 5 6 -4 2","4","layout"],["One value on each line",`2
3
3
4
5
6
-4
2`,"4","layout"],["The same numbers, written in unusual ways",`+2 003
+03 +4 005
+06 -04 2`,"4","odd"],["Text where a number should be",`2 3
3 4 5
6 -4 five`,0,"bad"],["Almost a number",`2 3
3 4 2.0
6 -4 2`,0,"bad"],["A number just below the limits",`2 3
-10001 4 5
6 -4 2`,0,"out"],["A number just above the limits",`2 3
3 4 5
6 -4 10001`,0,"out"],["A matrix without rows","0 3",0,"out"],["A matrix without columns","3 0",0,"out"],["A negative number of rows","-2 3",0,"out"],["A negative number of columns","3 -2",0,"out"],["One row more than the limits allow",`101 1
⟦i,101,1,9,359,1⟧`,0,"out"],["One column more than the limits allow",`1 101
⟦i,101,1,9,359⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`2 3
3 4 5
6 -4`,0,"miss"],["A number with 31 digits",`2 3
3 4 5
6 -4 -1000000000000000000000000000000`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000 3
3 4 5
6 -4 2`,0,"over"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,359,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTY0Ny4wLDE4MS4wLDg0NDAuMFs6InlwIixdMzIxMDMsMzc1NywzMjkxWzoic3BldHMiLCIuc3JlYm11biB3ZWYgYSB5bG5vIHNwZWVrIHRpICx4aXJ0YW0gZWh0IHNlZGlzZUIgLmhjdGFtIHRzcmlmIGVodCB0YSBzcG90cyBkbmEgZWNubyB0c29tIHRhIHNsbGVjIG4gt8IgbSBlaHQgZm8gaGNhZSBzdGlzaXYgdEkiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpbiC3wiBtKE8iOiJlbWl0IiwiblwpKShoY3JhZXModG5pcnBuXG5cblwiXEVOT04iXCBucnV0ZXIgICAgblxlY25vIHRhIHBvdHMgIyAgICAgdiBucnV0ZXIgICAgICAgICAgICAgICAgblw6MCA9PSAyICUgdiBmaSAgICAgICAgICAgIG5cOndvciBuaSB2IHJvZiAgICAgICAgblw6YSBuaSB3b3Igcm9mICAgIG5cOikoaGNyYWVzIGZlZG5cblxuXF0pbShlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgPSBhblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjQqKjAxID4gKXNtdW4oeGFtIHJvIDQqKjAxLSA8IClzbXVuKG5pbSBmaW5cKSJcZ25vcncgc2kgZXppcyBlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiluICogbSA9PSApc211bihuZWwgZG5hIDAwMSA9PCBuID08IDEgZG5hIDAwMSA9PCBtID08IDEoIHRvbiBmaW5cKSldMiArIG4gKiBtOjJbYXRhZCAsdG5pKHBhbSh0c2lsID0gc211bm5cKV0xW2F0YWQodG5pICwpXTBbYXRhZCh0bmkgPSBuICxtblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwiaGN0YW0gdHNyaWYgZWh0IHRhIHBvdFMiOiJ0IntbOiJ0c2lsIns="},367:{x:"Find the largest entry.",in:"One integer matrix A.",out:"Print the value.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
if not (1 <= m <= 100 and 1 <= n <= 100 and len(nums) == m * n):
    raise ValueError("the size is wrong")
if min(nums) < -10**4 or max(nums) > 10**4:
    raise ValueError("a number is out of range")
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,t:[["A single cell belongs to one row and one column",`1 1
0`,"0","zero"],["Only one row, with no cells above or below",`1 3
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
-8`,"2","one"],["Negative values, zeros and positive values",`2 3
-4 7 0
0 3 -2`,"7","neg"],["Only zeros",`2 3
0 0 0
0 0 0`,"0","zero"],["A row and a column of zeros",`2 3
5 0 -2
0 0 0`,"5","zero"],["Everything on one line","2 3 2 -3 2 0 4 -1","4","layout"],["One value on each line",`2
3
2
-3
2
0
4
-1`,"4","layout"],["The same numbers, written in unusual ways",`+2 003
+02 -03 002
+0 +4 -1`,"4","odd"],["Text where a number should be",`2 3
2 -3 2
0 4 abc`,0,"bad"],["Almost a number",`2 3
2 -3 12x
0 4 -1`,0,"bad"],["A number just below the limits",`2 3
-10001 -3 2
0 4 -1`,0,"out"],["A number just above the limits",`2 3
2 -3 2
0 4 10001`,0,"out"],["A matrix without rows","0 3",0,"out"],["A matrix without columns","3 0",0,"out"],["A negative number of rows","-2 3",0,"out"],["A negative number of columns","3 -2",0,"out"],["One row more than the limits allow",`101 1
⟦i,101,1,9,360,1⟧`,0,"out"],["One column more than the limits allow",`1 101
⟦i,101,1,9,360⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`2 3
2 -3 2
0 4`,0,"miss"],["A number with 31 digits",`2 3
2 -3 2
0 4 1000000000000000000000000000000`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000 3
2 -3 2
0 4 -1`,0,"over"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,360,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTkwLjEsNjUyLjAsNTYwLjBbOiJ5cCIsXTcxMzA1LDU2NjIxLDUxMjNbOiJzcGV0cyIsIi5zcmVibXVuIHdlZiBhIHlsbm8gc3BlZWsgdGkgLHhpcnRhbSBlaHQgc2VkaXNlQiAuaGNhZSByb2Ygc25vaXRhcmVwbyBmbyByZWJtdW4gZGV4aWYgYSBodGl3ICxlY25vIHNsbGVjIG4gt8IgbSBlaHQgZm8gaGNhZSBzdGlzaXYgdEkiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpbiC3wiBtKE8iOiJlbWl0IiwiblwpdHNlYih0bmlycG5cdiA9IHRzZWIgICAgICAgICAgICBuXDp0c2ViID4gdiBmaSAgICAgICAgblw6d29yIG5pIHYgcm9mICAgIG5cOmEgbmkgd29yIHJvZm5cXTBbXTBbYSA9IHRzZWJuXG5cXSltKGVnbmFyIG5pIGkgcm9mIF1uICogKTEgKyBpKDpuICogaVtzbXVuWyA9IGFuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6NCoqMDEgPiApc211bih4YW0gcm8gNCoqMDEtIDwgKXNtdW4obmltIGZpblwpIlxnbm9ydyBzaSBlemlzIGVodCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KW4gKiBtID09IClzbXVuKG5lbCBkbmEgMDAxID08IG4gPTwgMSBkbmEgMDAxID08IG0gPTwgMSggdG9uIGZpblwpKV0yICsgbiAqIG06MlthdGFkICx0bmkocGFtKHRzaWwgPSBzbXVublwpXTFbYXRhZCh0bmkgLCldMFthdGFkKHRuaSA9IG4gLG1uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJyYWYgb3MgdHNlZ3JhbCBlaHQgcGVlSyI6InQie1s6InRzaWwiew=="},368:{x:"Find the second largest distinct value.",in:"One integer matrix A.",out:"Print the value, or `NONE`.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
if not (1 <= m <= 100 and 1 <= n <= 100 and len(nums) == m * n):
    raise ValueError("the size is wrong")
if min(nums) < -10**4 or max(nums) > 10**4:
    raise ValueError("a number is out of range")
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,t:[["A single cell belongs to one row and one column",`1 1
0`,"NONE","zero"],["Only one row, with no cells above or below",`1 3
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
-8`,"1","one"],["Negative values, zeros and positive values",`2 3
-4 7 0
0 3 -2`,"3","neg"],["Only zeros",`2 3
0 0 0
0 0 0`,"NONE","zero"],["A row and a column of zeros",`2 3
5 0 -2
0 0 0`,"0","zero"],["Everything on one line","2 3 2 -3 2 0 4 -1","2","layout"],["One value on each line",`2
3
2
-3
2
0
4
-1`,"2","layout"],["The same numbers, written in unusual ways",`+2 003
+02 -03 002
+0 +4 -1`,"2","odd"],["Text where a number should be",`2 3
2 -3 2
0 4 x`,0,"bad"],["Almost a number",`2 3
2 -3 3.5
0 4 -1`,0,"bad"],["A number just below the limits",`2 3
-10001 -3 2
0 4 -1`,0,"out"],["A number just above the limits",`2 3
2 -3 2
0 4 10001`,0,"out"],["A matrix without rows","0 3",0,"out"],["A matrix without columns","3 0",0,"out"],["A negative number of rows","-2 3",0,"out"],["A negative number of columns","3 -2",0,"out"],["One row more than the limits allow",`101 1
⟦i,101,1,9,361,1⟧`,0,"out"],["One column more than the limits allow",`1 101
⟦i,101,1,9,361⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`2 3
2 -3 2
0 4`,0,"miss"],["A number with 31 digits",`2 3
2 -3 2
0 4 -1000000000000000000000000000000`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000 3
2 -3 2
0 4 -1`,0,"over"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,361,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTgzLjEsNjMzLjAsNDk3MC4wWzoieXAiLF0yMjA4NCwyNjQyMSw3NzEzWzoic3BldHMiLCIuc25vc2lyYXBtb2MgTiCCguJnb2wgTiB0dW9iYSBzZXVsYXYgTiB0c29tIHRhIGduaXRyb3MgZG5hICxlZ2FyZXZhIG5vIHNwZXRzIE4gc2VrYXQgdGVzIGVodCBnbmlkbGl1QiAuc2xsZWMgZm8gcmVibXVuIGVodCBzaSBuILfCIG0gPSBOIjoieWh3IiwiKU4oTyI6ImVjYXBzIiwiKU4gZ29sIE4oTyI6ImVtaXQiLCJuXCkiXEVOT04iXCBlc2xlIDEgPiApc2V1bGF2KG5lbCBmaSBdMVtzZXVsYXYodG5pcnBuXHN0YWVwZXIgZWh0IHNwb3JkIHRlcyBhICMgICApZXVyVD1lc3JldmVyICx9d29yIG5pIHYgcm9mIGEgbmkgd29yIHJvZiB2eyhkZXRyb3MgPSBzZXVsYXZuXG5cXSltKGVnbmFyIG5pIGkgcm9mIF1uICogKTEgKyBpKDpuICogaVtzbXVuWyA9IGFuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6NCoqMDEgPiApc211bih4YW0gcm8gNCoqMDEtIDwgKXNtdW4obmltIGZpblwpIlxnbm9ydyBzaSBlemlzIGVodCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KW4gKiBtID09IClzbXVuKG5lbCBkbmEgMDAxID08IG4gPTwgMSBkbmEgMDAxID08IG0gPTwgMSggdG9uIGZpblwpKV0yICsgbiAqIG06MlthdGFkICx0bmkocGFtKHRzaWwgPSBzbXVublwpXTFbYXRhZCh0bmkgLCldMFthdGFkKHRuaSA9IG4gLG1uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJzZXVsYXYgdG5lcmVmZmlkIGVodCB0cm9TIjoidCJ7WzoidHNpbCJ7"},369:{x:"Find the first positive entry.",in:"One decimal matrix A.",out:"Print the value, or `NONE`.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(float, data[2:m * n + 2]))
if not (1 <= m <= 100 and 1 <= n <= 100 and len(nums) == m * n):
    raise ValueError("the size is wrong")
if not all(-10**4 <= v <= 10**4 for v in nums):
    raise ValueError("a number is out of range")
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,real:1e-6,t:[["One zero entry",`1 1
0`,"NONE","zero"],["No entry is zero or positive",`1 3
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
-8`,"2","one"],["Negative values, zeros and positive values",`2 3
-4.5 7.5 0
0 3.5 -2.5`,"7.5","neg"],["Only zeros",`2 3
0 0 0
0 0 0`,"NONE","zero"],["A row and a column of zeros",`2 3
5.5 0 -2.5
0 0 0`,"5.5","zero"],["Everything on one line","2 3 2.5 0 -1 1 -3.5 2.5","2.5","layout"],["One value on each line",`2
3
2.5
0
-1
1
-3.5
2.5`,"2.5","layout"],["The same numbers, written in unusual ways",`+2 003
2.500 +.0 -1.
+1. -3.5 2.5`,"2.5","odd"],["Text where a number should be",`2 3
2.5 0 -1
1 -3.5 two`,0,"bad"],["Almost a number",`2 3
2.5 0 4..5
1 -3.5 2.5`,0,"bad"],["A number just below the limits",`2 3
-10000.01 0 -1
1 -3.5 2.5`,0,"out"],["A number just above the limits",`2 3
2.5 0 -1
1 -3.5 10000.01`,0,"out"],["A matrix without rows","0 3",0,"out"],["A matrix without columns","3 0",0,"out"],["A negative number of rows","-2 3",0,"out"],["A negative number of columns","3 -2",0,"out"],["One row more than the limits allow",`101 1
⟦i,101,1,9,362,1⟧`,0,"out"],["One column more than the limits allow",`1 101
⟦i,101,1,9,362⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`2 3
2.5 0 -1
1 -3.5`,0,"miss"],["A number too large for a float",`2 3
2.5 0 -1
1 -3.5 1e400`,0,"over"],["nan, which stands for “not a number”",`2 3
2.5 0 -1
1 -3.5 nan`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000 3
2.5 0 -1
1 -3.5 2.5`,0,"over"]],big:{tpl:`{n} {n}
⟦d,{nn},-10000,10000,362,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTE4LjEsNDQ0LjAsODAxLjBbOiJ5cCIsXTMxMTAzLDM2NTcsMzE5MVs6InNwZXRzIiwiLnNyZWJtdW4gd2VmIGEgeWxubyBzcGVlayB0aSAseGlydGFtIGVodCBzZWRpc2VCIC5oY3RhbSB0c3JpZiBlaHQgdGEgc3BvdHMgZG5hIGVjbm8gdHNvbSB0YSBzbGxlYyBuILfCIG0gZWh0IGZvIGhjYWUgc3Rpc2l2IHRJIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKW4gt8IgbShPIjoiZW1pdCIsIm5cKSkoaGNyYWVzKHRuaXJwblxuXG5cIlxFTk9OIlwgbnJ1dGVyICAgIG5cZWNubyB0YSBwb3RzICMgICAgIHYgbnJ1dGVyICAgICAgICAgICAgICAgIG5cOjAgPiB2IGZpICAgICAgICAgICAgblw6d29yIG5pIHYgcm9mICAgICAgICBuXDphIG5pIHdvciByb2YgICAgblw6KShoY3JhZXMgZmVkblxuXG5cXSltKGVnbmFyIG5pIGkgcm9mIF1uICogKTEgKyBpKDpuICogaVtzbXVuWyA9IGFuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KXNtdW4gbmkgdiByb2YgNCoqMDEgPTwgdiA9PCA0KiowMS0obGxhIHRvbiBmaW5cKSJcZ25vcncgc2kgZXppcyBlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiluICogbSA9PSApc211bihuZWwgZG5hIDAwMSA9PCBuID08IDEgZG5hIDAwMSA9PCBtID08IDEoIHRvbiBmaW5cKSldMiArIG4gKiBtOjJbYXRhZCAsdGFvbGYocGFtKHRzaWwgPSBzbXVublwpXTFbYXRhZCh0bmkgLCldMFthdGFkKHRuaSA9IG4gLG1uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJoY3RhbSB0c3JpZiBlaHQgdGEgcG90UyI6InQie1s6InRzaWwiew=="},370:{x:"Find the largest negative entry.",in:"One decimal matrix A.",out:"Print the value, or `NONE`.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(float, data[2:m * n + 2]))
if not (1 <= m <= 100 and 1 <= n <= 100 and len(nums) == m * n):
    raise ValueError("the size is wrong")
if not all(-10**4 <= v <= 10**4 for v in nums):
    raise ValueError("a number is out of range")
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,real:1e-6,t:[["One zero entry",`1 1
0`,"NONE","zero"],["No entry is zero or positive",`1 3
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
-8`,"-7","one"],["Negative values, zeros and positive values",`2 3
-4.5 7.5 0
0 3.5 -2.5`,"-2.5","neg"],["Only zeros",`2 3
0 0 0
0 0 0`,"NONE","zero"],["A row and a column of zeros",`2 3
5.5 0 -2.5
0 0 0`,"-2.5","zero"],["Everything on one line","2 3 2.5 0 -1 1 -3.5 2.5","-1","layout"],["One value on each line",`2
3
2.5
0
-1
1
-3.5
2.5`,"-1","layout"],["The same numbers, written in unusual ways",`+2 003
2.500 +.0 -1.
+1. -3.5 2.5`,"-1","odd"],["Text where a number should be",`2 3
2.5 0 -1
1 -3.5 hello`,0,"bad"],["Almost a number",`2 3
2.5 0 --1.5
1 -3.5 2.5`,0,"bad"],["A number just below the limits",`2 3
-10000.01 0 -1
1 -3.5 2.5`,0,"out"],["A number just above the limits",`2 3
2.5 0 -1
1 -3.5 10000.01`,0,"out"],["A matrix without rows","0 3",0,"out"],["A matrix without columns","3 0",0,"out"],["A negative number of rows","-2 3",0,"out"],["A negative number of columns","3 -2",0,"out"],["One row more than the limits allow",`101 1
⟦i,101,1,9,363,1⟧`,0,"out"],["One column more than the limits allow",`1 101
⟦i,101,1,9,363⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`2 3
2.5 0 -1
1 -3.5`,0,"miss"],["A number too large for a float",`2 3
2.5 0 -1
1 -3.5 1e400`,0,"over"],["nan, which stands for “not a number”",`2 3
2.5 0 -1
1 -3.5 nan`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000 3
2.5 0 -1
1 -3.5 2.5`,0,"over"]],big:{tpl:`{n} {n}
⟦d,{nn},-10000,10000,363,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTY3LjIsNjU1LjAsOTMxLjBbOiJ5cCIsXTgxMzA1LDg2NjIxLDcxMjNbOiJzcGV0cyIsIi5zcmVibXVuIHdlZiBhIHlsbm8gc3BlZWsgdGkgLHhpcnRhbSBlaHQgc2VkaXNlQiAuaGNhZSByb2Ygc25vaXRhcmVwbyBmbyByZWJtdW4gZGV4aWYgYSBodGl3ICxlY25vIHNsbGVjIG4gt8IgbSBlaHQgZm8gaGNhZSBzdGlzaXYgdEkiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpbiC3wiBtKE8iOiJlbWl0IiwiblwpdHNlYiBlc2xlIGVub04gc2kgdHNlYiBmaSAiXEVOT04iXCh0bmlycG5cdiA9IHRzZWIgICAgICAgICAgICBuXDopdHNlYiA+IHYgcm8gZW5vTiBzaSB0c2ViKCBkbmEgMCA8IHYgZmkgICAgICAgIG5cOndvciBuaSB2IHJvZiAgICBuXDphIG5pIHdvciByb2ZuXGVub04gPSB0c2ViblxuXF0pbShlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgPSBhblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOilzbXVuIG5pIHYgcm9mIDQqKjAxID08IHYgPTwgNCoqMDEtKGxsYSB0b24gZmluXCkiXGdub3J3IHNpIGV6aXMgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiAqIG0gPT0gKXNtdW4obmVsIGRuYSAwMDEgPTwgbiA9PCAxIGRuYSAwMDEgPTwgbSA9PCAxKCB0b24gZmluXCkpXTIgKyBuICogbToyW2F0YWQgLHRhb2xmKHBhbSh0c2lsID0gc211bm5cKV0xW2F0YWQodG5pICwpXTBbYXRhZCh0bmkgPSBuICxtblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwicmFmIG9zIHlydG5lIGV2aXRhZ2VuIHRzZWdyYWwgZWh0IHBlZUsiOiJ0IntbOiJ0c2lsIns="},371:{x:"Which rows contain the global maximum?",in:"One integer matrix A.",out:"Print the positions in increasing order, or `EMPTY`.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
if not (1 <= m <= 100 and 1 <= n <= 100 and len(nums) == m * n):
    raise ValueError("the size is wrong")
if min(nums) < -10**4 or max(nums) > 10**4:
    raise ValueError("a number is out of range")
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,t:[["A single cell belongs to one row and one column",`1 1
0`,"1","zero"],["Plateau",`1 3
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
-8`,"1","one"],["Negative values, zeros and positive values",`2 3
-4 7 0
0 3 -2`,"1","neg"],["Only zeros",`2 3
0 0 0
0 0 0`,"1 2","zero"],["A row and a column of zeros",`2 3
5 0 -2
0 0 0`,"1","zero"],["Everything on one line","3 3 1 2 1 0 -1 0 3 3 1","3","layout"],["One value on each line",`3
3
1
2
1
0
-1
0
3
3
1`,"3","layout"],["The same numbers, written in unusual ways",`+3 003
+01 +2 001
+0 -01 0
3 3 1`,"3","odd"],["Text where a number should be",`3 3
1 2 1
0 -1 0
3 3 ?`,0,"bad"],["Almost a number",`3 3
1 2 1
5a -1 0
3 3 1`,0,"bad"],["A number just below the limits",`3 3
-10001 2 1
0 -1 0
3 3 1`,0,"out"],["A number just above the limits",`3 3
1 2 1
0 -1 0
3 3 10001`,0,"out"],["A matrix without rows","0 3",0,"out"],["A matrix without columns","3 0",0,"out"],["A negative number of rows","-2 3",0,"out"],["A negative number of columns","3 -2",0,"out"],["One row more than the limits allow",`101 1
⟦i,101,1,9,364,1⟧`,0,"out"],["One column more than the limits allow",`1 101
⟦i,101,1,9,364⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3 3
1 2 1
0 -1 0
3 3`,0,"miss"],["A number with 31 digits",`3 3
1 2 1
0 -1 0
3 3 1000000000000000000000000000000`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000 3
1 2 1
0 -1 0
3 3 1`,0,"over"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,364,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTQ4LjAsNDkxLjAsNTAuMFs6InlwIixdOTcxMDUsMzE2MjEsNTkxM1s6InNwZXRzIiwiLnNyZWJtdW4gd29yIG0gdHNvbSB0YSBzZGxvaCB0c2lsIGVoVCAud29yIGhjYWUgbmkgdGkgcm9mIGtvb2wgb3QgZW5vICxtdW1peGFtIGVodCByb2YgZW5vIDpzbGxlYyBuILfCIG0gZWh0IHJldm8gc2Vzc2FwIG93VCI6InlodyIsIiltKE8iOiJlY2FwcyIsIiluILfCIG0oTyI6ImVtaXQiLCJuXCldXWlbYSBuaSBwb3QgZmkgKW0oZWduYXIgbmkgaSByb2YgMSArIGlbKih0bmlycG5cKSlhICx4YW0ocGFtKHhhbSA9IHBvdG5cblxdKW0oZWduYXIgbmkgaSByb2YgXW4gKiApMSArIGkoOm4gKiBpW3NtdW5bID0gYW5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDo0KiowMSA+IClzbXVuKHhhbSBybyA0KiowMS0gPCApc211bihuaW0gZmluXCkiXGdub3J3IHNpIGV6aXMgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiAqIG0gPT0gKXNtdW4obmVsIGRuYSAwMDEgPTwgbiA9PCAxIGRuYSAwMDEgPTwgbSA9PCAxKCB0b24gZmluXCkpXTIgKyBuICogbToyW2F0YWQgLHRuaShwYW0odHNpbCA9IHNtdW5uXCldMVthdGFkKHRuaSAsKV0wW2F0YWQodG5pID0gbiAsbW5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInRpIGh0aXcgc3dvciBlaHQgbmVodCAsbXVtaXhhbSBlaHQgZG5pRiI6InQie1s6InRzaWwiew=="},372:{x:"Find the maximum in row k.",in:"One decimal matrix A. Next line gives row index k.",out:"Print the value.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴. 1 ≤ k ≤ m.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(float, data[2:m * n + 2]))
k = int(data[m * n + 2])
if not (1 <= m <= 100 and 1 <= n <= 100 and 1 <= k <= m):
    raise ValueError("m, n or k is out of range")
if not all(-10**4 <= v <= 10**4 for v in nums):
    raise ValueError("a number is out of range")
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,real:1e-6,t:[["A single cell belongs to one row and one column",`1 1
0
1`,"0","zero"],["Negative row",`1 3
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
4`,"-8","one"],["Negative values, zeros and positive values",`2 3
-4.5 7.5 0
0 3.5 -2.5
1`,"7.5","neg"],["Only zeros",`2 3
0 0 0
0 0 0
2`,"0","zero"],["A row and a column of zeros",`2 3
5.5 0 -2.5
0 0 0
2`,"0","zero"],["Everything on one line","2 3 2.5 0 -1 1 -3.5 2.5 2","2.5","layout"],["One value on each line",`2
3
2.5
0
-1
1
-3.5
2.5
2`,"2.5","layout"],["The same numbers, written in unusual ways",`+2 003
2.500 +.0 -1.
+1. -3.5 2.5
2`,"2.5","odd"],["Text where a number should be",`2 3
2.5 0 -1
1 -3.5 2.5
ten`,0,"bad"],["Almost a number",`2 3
2.5 0 0.5.
1 -3.5 2.5
2`,0,"bad"],["A number just below the limits",`2 3
-10000.01 0 -1
1 -3.5 2.5
2`,0,"out"],["A number just above the limits",`2 3
2.5 0 -1
1 -3.5 10000.01
2`,0,"out"],["k is just below its limits",`2 3
2.5 0 -1
1 -3.5 2.5
0`,0,"out"],["k is just above its limits",`2 3
2.5 0 -1
1 -3.5 2.5
3`,0,"out"],["k is negative",`2 3
2.5 0 -1
1 -3.5 2.5
-3`,0,"out"],["A matrix without rows",`0 3
2`,0,"out"],["A matrix without columns",`3 0
2`,0,"out"],["A negative number of rows",`-2 3
2`,0,"out"],["A negative number of columns",`3 -2
2`,0,"out"],["One row more than the limits allow",`101 1
⟦i,101,1,9,365,1⟧
2`,0,"out"],["One column more than the limits allow",`1 101
⟦i,101,1,9,365⟧
2`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`2 3
2.5 0 -1
1 -3.5
2`,0,"miss"],["The last line is missing",`2 3
2.5 0 -1
1 -3.5 2.5`,0,"miss"],["A number too large for a float",`2 3
2.5 0 -1
1 -3.5 1e400
2`,0,"over"],["nan, which stands for “not a number”",`2 3
2.5 0 -1
1 -3.5 nan
2`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000 3
2.5 0 -1
1 -3.5 2.5
2`,0,"over"]],big:{tpl:`{n} {n}
⟦d,{nn},-10000,10000,365,{n}⟧
{h}`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTEwLjIsMjE0LjAsNjAxLjBbOiJ5cCIsXTkwMjAzLDkwNjcsNDM5MVs6InNwZXRzIiwiLnNyZWJtdW4gd2VmIGEgeWxubyBzcGVlayB0aSAseGlydGFtIGVodCBzZWRpc2VCIC5zZWlydG5lIG4gc3RpIGZvIGhjYWUgcm9mIHBldHMgZW5vICxrIHdvciB0YSB5bG5vIHNrb29sIHRpICx0YWh0IHJldGZhIDtzcGV0cyBuILfCIG0gc2VrYXQgeGlydGFtIGVodCBnbmlkYWVSIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKW4gt8IgbShPIjoiZW1pdCIsIm5cMSAtIGsgeGVkbmkgc2kgayB3b3IgIyAgICAgICAgICApKV0xIC0ga1thKHhhbSh0bmlycG5cblxdKW0oZWduYXIgbmkgaSByb2YgXW4gKiApMSArIGkoOm4gKiBpW3NtdW5bID0gYW5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDopc211biBuaSB2IHJvZiA0KiowMSA9PCB2ID08IDQqKjAxLShsbGEgdG9uIGZpblwpIlxlZ25hciBmbyB0dW8gc2kgayBybyBuICxtIlwocm9yckVldWxhViBlc2lhciAgICBuXDopbSA9PCBrID08IDEgZG5hIDAwMSA9PCBuID08IDEgZG5hIDAwMSA9PCBtID08IDEoIHRvbiBmaW5cKV0yICsgbiAqIG1bYXRhZCh0bmkgPSBrblwpKV0yICsgbiAqIG06MlthdGFkICx0YW9sZihwYW0odHNpbCA9IHNtdW5uXCldMVthdGFkKHRuaSAsKV0wW2F0YWQodG5pID0gbiAsbW5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInlsbm8gayB3b3IgdGEga29vTCI6InQie1s6InRzaWwiew=="},373:{x:"Find the minimum in column k.",in:"One decimal matrix A. Next line gives column index k.",out:"Print the value.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴. 1 ≤ k ≤ n.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(float, data[2:m * n + 2]))
k = int(data[m * n + 2])
if not (1 <= m <= 100 and 1 <= n <= 100 and 1 <= k <= n):
    raise ValueError("m, n or k is out of range")
if not all(-10**4 <= v <= 10**4 for v in nums):
    raise ValueError("a number is out of range")
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,real:1e-6,t:[["Zero",`1 1
0
1`,"0","zero"],["One negative entry",`1 3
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
1`,"-8","one"],["Negative values, zeros and positive values",`2 3
-4.5 7.5 0
0 3.5 -2.5
1`,"-4.5","neg"],["Only zeros",`2 3
0 0 0
0 0 0
2`,"0","zero"],["A row and a column of zeros",`2 3
5.5 0 -2.5
0 0 0
2`,"0","zero"],["Everything on one line","2 3 2.5 0 -1 1 -3.5 2.5 2","-3.5","layout"],["One value on each line",`2
3
2.5
0
-1
1
-3.5
2.5
2`,"-3.5","layout"],["The same numbers, written in unusual ways",`+2 003
2.500 +.0 -1.
+1. -3.5 2.5
2`,"-3.5","odd"],["Text where a number should be",`2 3
2.5 0 -1
1 -3.5 2.5
abc`,0,"bad"],["Almost a number",`2 3
2.5 0 1.2.3
1 -3.5 2.5
2`,0,"bad"],["A number just below the limits",`2 3
-10000.01 0 -1
1 -3.5 2.5
2`,0,"out"],["A number just above the limits",`2 3
2.5 0 -1
1 -3.5 10000.01
2`,0,"out"],["k is just below its limits",`2 3
2.5 0 -1
1 -3.5 2.5
0`,0,"out"],["k is just above its limits",`2 3
2.5 0 -1
1 -3.5 2.5
4`,0,"out"],["k is negative",`2 3
2.5 0 -1
1 -3.5 2.5
-3`,0,"out"],["A matrix without rows",`0 3
2`,0,"out"],["A matrix without columns",`3 0
2`,0,"out"],["A negative number of rows",`-2 3
2`,0,"out"],["A negative number of columns",`3 -2
2`,0,"out"],["One row more than the limits allow",`101 1
⟦i,101,1,9,366,1⟧
2`,0,"out"],["One column more than the limits allow",`1 101
⟦i,101,1,9,366⟧
2`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`2 3
2.5 0 -1
1 -3.5
2`,0,"miss"],["The last line is missing",`2 3
2.5 0 -1
1 -3.5 2.5`,0,"miss"],["A number too large for a float",`2 3
2.5 0 -1
1 -3.5 1e400
2`,0,"over"],["nan, which stands for “not a number”",`2 3
2.5 0 -1
1 -3.5 nan
2`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000 3
2.5 0 -1
1 -3.5 2.5
2`,0,"over"]],big:{tpl:`{n} {n}
⟦d,{nn},-10000,10000,366,{n}⟧
{h}`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTEuMiw1MTQuMCw3MDEuMFs6InlwIixdOTAzMDMsOTU2Nyw5NTkxWzoic3BldHMiLCIuc3JlYm11biB3ZWYgYSB5bG5vIHNwZWVrIHRpICx4aXJ0YW0gZWh0IHNlZGlzZUIgLnN3b3IgbSBlaHQgZm8gaGNhZSBmbyB5cnRuZSBlbm8geWxubyB0YSBza29vbCB0aSAsdGFodCByZXRmYSA7c3BldHMgbiC3wiBtIHNla2F0IHhpcnRhbSBlaHQgZ25pZGFlUiI6InlodyIsIikxKE8iOiJlY2FwcyIsIiluILfCIG0oTyI6ImVtaXQiLCJuXDEgLSBrIHhlZG5pIHNpIGsgbm11bG9jICMgICApKWEgbmkgd29yIHJvZiBdMSAtIGtbd29yKG5pbSh0bmlycG5cblxdKW0oZWduYXIgbmkgaSByb2YgXW4gKiApMSArIGkoOm4gKiBpW3NtdW5bID0gYW5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDopc211biBuaSB2IHJvZiA0KiowMSA9PCB2ID08IDQqKjAxLShsbGEgdG9uIGZpblwpIlxlZ25hciBmbyB0dW8gc2kgayBybyBuICxtIlwocm9yckVldWxhViBlc2lhciAgICBuXDopbiA9PCBrID08IDEgZG5hIDAwMSA9PCBuID08IDEgZG5hIDAwMSA9PCBtID08IDEoIHRvbiBmaW5cKV0yICsgbiAqIG1bYXRhZCh0bmkgPSBrblwpKV0yICsgbiAqIG06MlthdGFkICx0YW9sZihwYW0odHNpbCA9IHNtdW5uXCldMVthdGFkKHRuaSAsKV0wW2F0YWQodG5pID0gbiAsbW5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInlsbm8gayBubXVsb2MgdGEga29vTCI6InQie1s6InRzaWwiew=="},374:{x:"Find the first prime.",in:"One integer matrix A.",out:"Print the value, or `NONE`.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
if not (1 <= m <= 100 and 1 <= n <= 100 and len(nums) == m * n):
    raise ValueError("the size is wrong")
if min(nums) < -10**4 or max(nums) > 10**4:
    raise ValueError("a number is out of range")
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
-8`,"2","one"],["Negative values, zeros and positive values",`2 3
-4 7 0
0 3 -2`,"7","neg"],["Only zeros",`2 3
0 0 0
0 0 0`,"NONE","zero"],["A row and a column of zeros",`2 3
5 0 -2
0 0 0`,"5","zero"],["A single zero",`1 1
0`,"NONE","zero"],["Everything on one line","2 3 9 3 4 7 11 -5","3","layout"],["One value on each line",`2
3
9
3
4
7
11
-5`,"3","layout"],["The same numbers, written in unusual ways",`+2 003
+09 +3 004
+07 +11 -5`,"3","odd"],["Text where a number should be",`2 3
9 3 4
7 11 x`,0,"bad"],["Almost a number",`2 3
9 3 3.5
7 11 -5`,0,"bad"],["A number just below the limits",`2 3
-10001 3 4
7 11 -5`,0,"out"],["A number just above the limits",`2 3
9 3 4
7 11 10001`,0,"out"],["A matrix without rows","0 3",0,"out"],["A matrix without columns","3 0",0,"out"],["A negative number of rows","-2 3",0,"out"],["A negative number of columns","3 -2",0,"out"],["One row more than the limits allow",`101 1
⟦i,101,1,9,367,1⟧`,0,"out"],["One column more than the limits allow",`1 101
⟦i,101,1,9,367⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`2 3
9 3 4
7 11`,0,"miss"],["A number with 31 digits",`2 3
9 3 4
7 11 -1000000000000000000000000000000`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000 3
9 3 4
7 11 -5`,0,"over"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,367,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTcwLjEsNjYyLjAsOTExLjBbOiJ5cCIsXTI2NDA0LDI2MzAxLDAxODJbOiJzcGV0cyIsIi5zZXVsYXYgMSArIFYgc2Rsb2ggZXZlaXMgZWhUIC5wdS1rb29sIGVubyBzZWthdCB5cnRuZSBuYSBnbml0c2V0ICx0YWh0IHJldGZBIC60geIwMSA9IFYgcm9mIDAwMCw3MSA6ZWNubyBzcmVibXVuIFYgZ29sIGdvbCBWIHR1b2JhIHR1byBzZXNzb3JjIGV2ZWlzIGVoVCAueXJ0bmUgdHNlZ3JhbCBlaHQgc2kgViI6InlodyIsIilWKE8iOiJlY2FwcyIsIiluILfCIG0gKyBWIGdvbCBnb2wgVihPIjoiZW1pdCIsIm5cKSkoaGNyYWVzKHRuaXJwblxuXG5cIlxFTk9OIlwgbnJ1dGVyICAgIG5cZWNubyB0YSBwb3RzICMgICAgIHYgbnJ1dGVyICAgICAgICAgICAgICAgIG5cOil2KGVtaXJwX3NpIGZpICAgICAgICAgICAgblw6d29yIG5pIHYgcm9mICAgICAgICBuXDphIG5pIHdvciByb2YgICAgblw6KShoY3JhZXMgZmVkblxuXG5cXXZbZXZlaXMgZG5hIDEgPiB2IG5ydXRlciAgICBuXDopdihlbWlycF9zaSBmZWRuXG5cblwpKWQgLDEgKyBwb3QgLGQgKiBkKGVnbmFyKG5lbCAqIF1lc2xhRlsgPSBdZDo6ZCAqIGRbZXZlaXMgICAgICAgIG5cOl1kW2V2ZWlzIGZpICAgIG5cOikxICsgKTUuMCAqKiBwb3QodG5pICwyKGVnbmFyIG5pIGQgcm9mblwpMSAtIHBvdCggKiBdZXVyVFsgKyBdZXNsYUYgLGVzbGFGWyA9IGV2ZWlzblwpMSAsKSlhICx4YW0ocGFtKHhhbSh4YW0gPSBwb3RuXC55cnRuZSB0c2VncmFsIGVodCBvdCBwdSAsZW1pcnAgaGNhZSBmbyBzZWxwaXRsdW0gZWh0IHR1byBzc29yYyA6c2VuZWh0c290YXJFIGZvIGV2ZWlTICNuXG5cXSltKGVnbmFyIG5pIGkgcm9mIF1uICogKTEgKyBpKDpuICogaVtzbXVuWyA9IGFuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6NCoqMDEgPiApc211bih4YW0gcm8gNCoqMDEtIDwgKXNtdW4obmltIGZpblwpIlxnbm9ydyBzaSBlemlzIGVodCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KW4gKiBtID09IClzbXVuKG5lbCBkbmEgMDAxID08IG4gPTwgMSBkbmEgMDAxID08IG0gPTwgMSggdG9uIGZpblwpKV0yICsgbiAqIG06MlthdGFkICx0bmkocGFtKHRzaWwgPSBzbXVublwpXTFbYXRhZCh0bmkgLCldMFthdGFkKHRuaSA9IG4gLG1uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJldmVpcyBhIGh0aXcgdHNyaWYgc2VtaXJwIGxsYSBkbmlGIjoidCJ7LH1dMTY4LjAsNTgxLjAsNDg0MC4wWzoieXAiLF0xMzMwMywxODc3LDEzMTJbOiJzcGV0cyIsIi60geIwMSA9IFYgcm9mIDAwMSBvdCBwdSA6c25vaXNpdmlkIFaaiOIgdHNvbSB0YSBzZWthdCB5cnRuZSBlbm8gZ25pdHNlVCAueXJ0bmUgdHNlZ3JhbCBlaHQgc2kgViI6InlodyIsIikxKE8iOiJlY2FwcyIsIilWmojiILfCIG4gt8IgbShPIjoiZW1pdCIsIm5cKSkoaGNyYWVzKHRuaXJwblxuXG5cIlxFTk9OIlwgbnJ1dGVyICAgIG5cZWNubyB0YSBwb3RzICMgICAgIHYgbnJ1dGVyICAgICAgICAgICAgICAgIG5cOil2KGVtaXJwX3NpIGZpICAgICAgICAgICAgblw6d29yIG5pIHYgcm9mICAgICAgICBuXDphIG5pIHdvciByb2YgICAgblw6KShoY3JhZXMgZmVkblxuXG5cZXVyVCBucnV0ZXIgICAgblwxID0rIGQgICAgICAgIG5cZXNsYUYgbnJ1dGVyICAgICAgICAgICAgblw6MCA9PSBkICUgdiBmaSAgICAgICAgblx0aSB3b2xlYiByZW50cmFwIGEgc2FoIHRvb3IgZWh0IGV2b2JhIHJvc2l2aWQgYSAjICAgICAgICA6diA9PCBkICogZCBlbGlodyAgICBuXDIgPSBkICAgIG5cZXNsYUYgbnJ1dGVyICAgICAgICBuXDoyIDwgdiBmaSAgICBuXDopdihlbWlycF9zaSBmZWRuXG5cblxdKW0oZWduYXIgbmkgaSByb2YgXW4gKiApMSArIGkoOm4gKiBpW3NtdW5bID0gYW5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDo0KiowMSA+IClzbXVuKHhhbSBybyA0KiowMS0gPCApc211bihuaW0gZmluXCkiXGdub3J3IHNpIGV6aXMgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiAqIG0gPT0gKXNtdW4obmVsIGRuYSAwMDEgPTwgbiA9PCAxIGRuYSAwMDEgPTwgbSA9PCAxKCB0b24gZmluXCkpXTIgKyBuICogbToyW2F0YWQgLHRuaShwYW0odHNpbCA9IHNtdW5uXCldMVthdGFkKHRuaSAsKV0wW2F0YWQodG5pID0gbiAsbW5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsIm5vaXNpdmlkIGxhaXJ0IHliIHlydG5lIGhjYWUgdHNlVCI6InQie1s6InRzaWwiew=="},375:{x:"Find the largest even entry.",in:"One integer matrix A.",out:"Print the value, or `NONE`.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
if not (1 <= m <= 100 and 1 <= n <= 100 and len(nums) == m * n):
    raise ValueError("the size is wrong")
if min(nums) < -10**4 or max(nums) > 10**4:
    raise ValueError("a number is out of range")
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
-8`,"2","one"],["Negative values, zeros and positive values",`2 3
-4 7 0
0 3 -2`,"0","neg"],["Only zeros",`2 3
0 0 0
0 0 0`,"0","zero"],["A row and a column of zeros",`2 3
5 0 -2
0 0 0`,"0","zero"],["A single zero",`1 1
0`,"0","zero"],["Everything on one line","2 3 3 4 5 6 -4 2","6","layout"],["One value on each line",`2
3
3
4
5
6
-4
2`,"6","layout"],["The same numbers, written in unusual ways",`+2 003
+03 +4 005
+06 -04 2`,"6","odd"],["Text where a number should be",`2 3
3 4 5
6 -4 two`,0,"bad"],["Almost a number",`2 3
3 4 1O
6 -4 2`,0,"bad"],["A number just below the limits",`2 3
-10001 4 5
6 -4 2`,0,"out"],["A number just above the limits",`2 3
3 4 5
6 -4 10001`,0,"out"],["A matrix without rows","0 3",0,"out"],["A matrix without columns","3 0",0,"out"],["A negative number of rows","-2 3",0,"out"],["A negative number of columns","3 -2",0,"out"],["One row more than the limits allow",`101 1
⟦i,101,1,9,368,1⟧`,0,"out"],["One column more than the limits allow",`1 101
⟦i,101,1,9,368⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`2 3
3 4 5
6 -4`,0,"miss"],["A number with 31 digits",`2 3
3 4 5
6 -4 1000000000000000000000000000000`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000 3
3 4 5
6 -4 2`,0,"over"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,368,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTY0LjEsODQzLjAsNzY4MC4wWzoieXAiLF05MTMwNSw5NjYyMSw4MTIzWzoic3BldHMiLCIuc3JlYm11biB3ZWYgYSB5bG5vIHNwZWVrIHRpICx4aXJ0YW0gZWh0IHNlZGlzZUIgLmhjYWUgcm9mIHNub2l0YXJlcG8gZm8gcmVibXVuIGRleGlmIGEgaHRpdyAsZWNubyBzbGxlYyBuILfCIG0gZWh0IGZvIGhjYWUgc3Rpc2l2IHRJIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKW4gt8IgbShPIjoiZW1pdCIsIm5cKXRzZWIgZXNsZSBlbm9OIHNpIHRzZWIgZmkgIlxFTk9OIlwodG5pcnBuXHYgPSB0c2ViICAgICAgICAgICAgblw6KXRzZWIgPiB2IHJvIGVub04gc2kgdHNlYiggZG5hIDAgPT0gMiAlIHYgZmkgICAgICAgIG5cOndvciBuaSB2IHJvZiAgICBuXDphIG5pIHdvciByb2ZuXGVub04gPSB0c2ViblxuXF0pbShlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgPSBhblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjQqKjAxID4gKXNtdW4oeGFtIHJvIDQqKjAxLSA8IClzbXVuKG5pbSBmaW5cKSJcZ25vcncgc2kgZXppcyBlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiluICogbSA9PSApc211bihuZWwgZG5hIDAwMSA9PCBuID08IDEgZG5hIDAwMSA9PCBtID08IDEoIHRvbiBmaW5cKSldMiArIG4gKiBtOjJbYXRhZCAsdG5pKHBhbSh0c2lsID0gc211bm5cKV0xW2F0YWQodG5pICwpXTBbYXRhZCh0bmkgPSBuICxtblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwicmFmIG9zIHlydG5lIG5ldmUgdHNlZ3JhbCBlaHQgcGVlSyI6InQie1s6InRzaWwiew=="},376:{x:"Find the smallest positive entry.",in:"One decimal matrix A.",out:"Print the value, or `NONE`.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(float, data[2:m * n + 2]))
if not (1 <= m <= 100 and 1 <= n <= 100 and len(nums) == m * n):
    raise ValueError("the size is wrong")
if not all(-10**4 <= v <= 10**4 for v in nums):
    raise ValueError("a number is out of range")
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,real:1e-6,t:[["One zero entry",`1 1
0`,"NONE","zero"],["No entry is zero or positive",`1 3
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
-8`,"1","one"],["Negative values, zeros and positive values",`2 3
-4.5 7.5 0
0 3.5 -2.5`,"3.5","neg"],["Only zeros",`2 3
0 0 0
0 0 0`,"NONE","zero"],["A row and a column of zeros",`2 3
5.5 0 -2.5
0 0 0`,"5.5","zero"],["Everything on one line","2 3 2.5 0 -1 1 -3.5 2.5","1","layout"],["One value on each line",`2
3
2.5
0
-1
1
-3.5
2.5`,"1","layout"],["The same numbers, written in unusual ways",`+2 003
2.500 +.0 -1.
+1. -3.5 2.5`,"1","odd"],["Text where a number should be",`2 3
2.5 0 -1
1 -3.5 hello`,0,"bad"],["Almost a number",`2 3
2.5 0 --1.5
1 -3.5 2.5`,0,"bad"],["A number just below the limits",`2 3
-10000.01 0 -1
1 -3.5 2.5`,0,"out"],["A number just above the limits",`2 3
2.5 0 -1
1 -3.5 10000.01`,0,"out"],["A matrix without rows","0 3",0,"out"],["A matrix without columns","3 0",0,"out"],["A negative number of rows","-2 3",0,"out"],["A negative number of columns","3 -2",0,"out"],["One row more than the limits allow",`101 1
⟦i,101,1,9,369,1⟧`,0,"out"],["One column more than the limits allow",`1 101
⟦i,101,1,9,369⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`2 3
2.5 0 -1
1 -3.5`,0,"miss"],["A number too large for a float",`2 3
2.5 0 -1
1 -3.5 1e400`,0,"over"],["nan, which stands for “not a number”",`2 3
2.5 0 -1
1 -3.5 nan`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000 3
2.5 0 -1
1 -3.5 2.5`,0,"over"]],big:{tpl:`{n} {n}
⟦d,{nn},-10000,10000,369,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTUuMiwzODUuMCwzNDEuMFs6InlwIixdMDIzMDUsNzY2MjEsNzEyM1s6InNwZXRzIiwiLnNyZWJtdW4gd2VmIGEgeWxubyBzcGVlayB0aSAseGlydGFtIGVodCBzZWRpc2VCIC5oY2FlIHJvZiBzbm9pdGFyZXBvIGZvIHJlYm11biBkZXhpZiBhIGh0aXcgLGVjbm8gc2xsZWMgbiC3wiBtIGVodCBmbyBoY2FlIHN0aXNpdiB0SSI6InlodyIsIikxKE8iOiJlY2FwcyIsIiluILfCIG0oTyI6ImVtaXQiLCJuXCl0c2ViIGVzbGUgZW5vTiBzaSB0c2ViIGZpICJcRU5PTiJcKHRuaXJwblx2ID0gdHNlYiAgICAgICAgICAgIG5cOil0c2ViIDwgdiBybyBlbm9OIHNpIHRzZWIoIGRuYSAwID4gdiBmaSAgICAgICAgblw6d29yIG5pIHYgcm9mICAgIG5cOmEgbmkgd29yIHJvZm5cZW5vTiA9IHRzZWJuXG5cXSltKGVnbmFyIG5pIGkgcm9mIF1uICogKTEgKyBpKDpuICogaVtzbXVuWyA9IGFuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KXNtdW4gbmkgdiByb2YgNCoqMDEgPTwgdiA9PCA0KiowMS0obGxhIHRvbiBmaW5cKSJcZ25vcncgc2kgZXppcyBlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiluICogbSA9PSApc211bihuZWwgZG5hIDAwMSA9PCBuID08IDEgZG5hIDAwMSA9PCBtID08IDEoIHRvbiBmaW5cKSldMiArIG4gKiBtOjJbYXRhZCAsdGFvbGYocGFtKHRzaWwgPSBzbXVublwpXTFbYXRhZCh0bmkgLCldMFthdGFkKHRuaSA9IG4gLG1uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJyYWYgb3MgeXJ0bmUgZXZpdGlzb3AgdHNlbGxhbXMgZWh0IHBlZUsiOiJ0IntbOiJ0c2lsIns="},377:{x:"Find the largest prime.",in:"One integer matrix A.",out:"Print the value, or `NONE`.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
if not (1 <= m <= 100 and 1 <= n <= 100 and len(nums) == m * n):
    raise ValueError("the size is wrong")
if min(nums) < -10**4 or max(nums) > 10**4:
    raise ValueError("a number is out of range")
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
-8`,"2","one"],["Negative values, zeros and positive values",`2 3
-4 7 0
0 3 -2`,"7","neg"],["Only zeros",`2 3
0 0 0
0 0 0`,"NONE","zero"],["A row and a column of zeros",`2 3
5 0 -2
0 0 0`,"5","zero"],["A single zero",`1 1
0`,"NONE","zero"],["Everything on one line","2 3 9 3 4 7 11 -5","11","layout"],["One value on each line",`2
3
9
3
4
7
11
-5`,"11","layout"],["The same numbers, written in unusual ways",`+2 003
+09 +3 004
+07 +11 -5`,"11","odd"],["Text where a number should be",`2 3
9 3 4
7 11 ?`,0,"bad"],["Almost a number",`2 3
9 3 5a
7 11 -5`,0,"bad"],["A number just below the limits",`2 3
-10001 3 4
7 11 -5`,0,"out"],["A number just above the limits",`2 3
9 3 4
7 11 10001`,0,"out"],["A matrix without rows","0 3",0,"out"],["A matrix without columns","3 0",0,"out"],["A negative number of rows","-2 3",0,"out"],["A negative number of columns","3 -2",0,"out"],["One row more than the limits allow",`101 1
⟦i,101,1,9,370,1⟧`,0,"out"],["One column more than the limits allow",`1 101
⟦i,101,1,9,370⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`2 3
9 3 4
7 11`,0,"miss"],["A number with 31 digits",`2 3
9 3 4
7 11 1000000000000000000000000000000`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000 3
9 3 4
7 11 -5`,0,"over"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,370,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTI1LjEsNDM0LjAsODUxLjBbOiJ5cCIsXTcxNzA2LDU4NDUxLDAyMTRbOiJzcGV0cyIsIi5zZXVsYXYgMSArIFYgc2Rsb2ggZXZlaXMgZWhUIC5wdS1rb29sIGVubyBzZWthdCB5cnRuZSBuYSBnbml0c2V0ICx0YWh0IHJldGZBIC60geIwMSA9IFYgcm9mIDAwMCw3MSA6ZWNubyBzcmVibXVuIFYgZ29sIGdvbCBWIHR1b2JhIHR1byBzZXNzb3JjIGV2ZWlzIGVoVCAueXJ0bmUgdHNlZ3JhbCBlaHQgc2kgViI6InlodyIsIilWKE8iOiJlY2FwcyIsIiluILfCIG0gKyBWIGdvbCBnb2wgVihPIjoiZW1pdCIsIm5cKXRzZWIgZXNsZSBlbm9OIHNpIHRzZWIgZmkgIlxFTk9OIlwodG5pcnBuXHYgPSB0c2ViICAgICAgICAgICAgblw6KXYoZW1pcnBfc2kgZG5hICl0c2ViID4gdiBybyBlbm9OIHNpIHRzZWIoIGZpICAgICAgICBuXDp3b3IgbmkgdiByb2YgICAgblw6YSBuaSB3b3Igcm9mblxlbm9OID0gdHNlYm5cblxuXF12W2V2ZWlzIGRuYSAxID4gdiBucnV0ZXIgICAgblw6KXYoZW1pcnBfc2kgZmVkblxuXG5cKSlkICwxICsgcG90ICxkICogZChlZ25hcihuZWwgKiBdZXNsYUZbID0gXWQ6OmQgKiBkW2V2ZWlzICAgICAgICBuXDpdZFtldmVpcyBmaSAgICBuXDopMSArICk1LjAgKiogcG90KHRuaSAsMihlZ25hciBuaSBkIHJvZm5cKTEgLSBwb3QoICogXWV1clRbICsgXWVzbGFGICxlc2xhRlsgPSBldmVpc25cKTEgLCkpYSAseGFtKHBhbSh4YW0oeGFtID0gcG90blwueXJ0bmUgdHNlZ3JhbCBlaHQgb3QgcHUgLGVtaXJwIGhjYWUgZm8gc2VscGl0bHVtIGVodCB0dW8gc3NvcmMgOnNlbmVodHNvdGFyRSBmbyBldmVpUyAjblxuXF0pbShlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgPSBhblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjQqKjAxID4gKXNtdW4oeGFtIHJvIDQqKjAxLSA8IClzbXVuKG5pbSBmaW5cKSJcZ25vcncgc2kgZXppcyBlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiluICogbSA9PSApc211bihuZWwgZG5hIDAwMSA9PCBuID08IDEgZG5hIDAwMSA9PCBtID08IDEoIHRvbiBmaW5cKSldMiArIG4gKiBtOjJbYXRhZCAsdG5pKHBhbSh0c2lsID0gc211bm5cKV0xW2F0YWQodG5pICwpXTBbYXRhZCh0bmkgPSBuICxtblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwiZXZlaXMgYSBodGl3IHRzcmlmIHNlbWlycCBsbGEgZG5pRiI6InQieyx9XTkyLjEsNzIzLjAsOTg4MC4wWzoieXAiLF00ODAyNSw2ODUzMSw3NTkzWzoic3BldHMiLCIutIHiMDEgPSBWIHJvZiAwMDEgb3QgcHUgOnNub2lzaXZpZCBWmojiIHRzb20gdGEgc2VrYXQgeXJ0bmUgZW5vIGduaXRzZVQgLnlydG5lIHRzZWdyYWwgZWh0IHNpIFYiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpVpqI4iC3wiBuILfCIG0oTyI6ImVtaXQiLCJuXCl0c2ViIGVzbGUgZW5vTiBzaSB0c2ViIGZpICJcRU5PTiJcKHRuaXJwblx2ID0gdHNlYiAgICAgICAgICAgIG5cOil2KGVtaXJwX3NpIGRuYSApdHNlYiA+IHYgcm8gZW5vTiBzaSB0c2ViKCBmaSAgICAgICAgblw6d29yIG5pIHYgcm9mICAgIG5cOmEgbmkgd29yIHJvZm5cZW5vTiA9IHRzZWJuXG5cblxldXJUIG5ydXRlciAgICBuXDEgPSsgZCAgICAgICAgblxlc2xhRiBucnV0ZXIgICAgICAgICAgICBuXDowID09IGQgJSB2IGZpICAgICAgICBuXHRpIHdvbGViIHJlbnRyYXAgYSBzYWggdG9vciBlaHQgZXZvYmEgcm9zaXZpZCBhICMgICAgICAgIDp2ID08IGQgKiBkIGVsaWh3ICAgIG5cMiA9IGQgICAgblxlc2xhRiBucnV0ZXIgICAgICAgIG5cOjIgPCB2IGZpICAgIG5cOil2KGVtaXJwX3NpIGZlZG5cblxuXF0pbShlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgPSBhblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjQqKjAxID4gKXNtdW4oeGFtIHJvIDQqKjAxLSA8IClzbXVuKG5pbSBmaW5cKSJcZ25vcncgc2kgZXppcyBlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiluICogbSA9PSApc211bihuZWwgZG5hIDAwMSA9PCBuID08IDEgZG5hIDAwMSA9PCBtID08IDEoIHRvbiBmaW5cKSldMiArIG4gKiBtOjJbYXRhZCAsdG5pKHBhbSh0c2lsID0gc211bm5cKV0xW2F0YWQodG5pICwpXTBbYXRhZCh0bmkgPSBuICxtblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwibm9pc2l2aWQgbGFpcnQgeWIgeXJ0bmUgaGNhZSB0c2VUIjoidCJ7WzoidHNpbCJ7"},378:{x:"Find the most frequent digit.",in:"One integer matrix A.",out:"Print the smallest tied digit.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
if not (1 <= m <= 100 and 1 <= n <= 100 and len(nums) == m * n):
    raise ValueError("the size is wrong")
if min(nums) < -10**4 or max(nums) > 10**4:
    raise ValueError("a number is out of range")
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,t:[["A single zero",`1 1
0`,"0","zero"],["Tie",`1 2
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
-8`,"1","one"],["Negative values, zeros and positive values",`2 3
-4 7 0
0 3 -2`,"0","neg"],["Only zeros",`2 3
0 0 0
0 0 0`,"0","zero"],["A row and a column of zeros",`2 3
5 0 -2
0 0 0`,"0","zero"],["Everything on one line","2 2 12 12 -2 0","2","layout"],["One value on each line",`2
2
12
12
-2
0`,"2","layout"],["The same numbers, written in unusual ways",`+2 002
+012 +12
-02 +0`,"2","odd"],["Text where a number should be",`2 2
12 12
-2 five`,0,"bad"],["Almost a number",`2 2
12 2.0
-2 0`,0,"bad"],["A number just below the limits",`2 2
-10001 12
-2 0`,0,"out"],["A number just above the limits",`2 2
12 12
-2 10001`,0,"out"],["A matrix without rows","0 3",0,"out"],["A matrix without columns","3 0",0,"out"],["A negative number of rows","-2 3",0,"out"],["A negative number of columns","3 -2",0,"out"],["One row more than the limits allow",`101 1
⟦i,101,1,9,371,1⟧`,0,"out"],["One column more than the limits allow",`1 101
⟦i,101,1,9,371⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`2 2
12 12
-2`,0,"miss"],["A number with 31 digits",`2 2
12 12
-2 -1000000000000000000000000000000`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000 2
12 12
-2 0`,0,"over"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,371,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTYuNyw0Ni4xLDczLjBbOiJ5cCIsXTUyMDgyMSwxNjEyMyw0MDE4Wzoic3BldHMiLCIueGlydGFtIGVodCBmbyBlemlzIGVodCByZXZldGFodyAsaGd1b25lIGVyYSBzcmV0bnVvYyBuZVQgLjUgdHNvbSB0YSAsc3RpZ2lkIGQgc3RpIHRhIHNrb29sIGRuYSBlY25vIHNsbGVjIG4gt8IgbSBlaHQgZm8gaGNhZSBzdGlzaXYgdEkiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpZCC3wiBuILfCIG0oTyI6ImVtaXQiLCJuXHRpZ2lkIHRzZWxsYW1zIGVodCBvcyAsdHNyaWYgZWh0IHNkbmlmICkoeGVkbmkgIyAgICkpKXN0bnVvYyh4YW0oeGVkbmkuc3RudW9jKHRuaXJwblwxID0rIF0pYyh0bmlbc3RudW9jICAgICAgICAgICAgblw6KSl2KHNiYShydHMgbmkgYyByb2YgICAgICAgIG5cOndvciBuaSB2IHJvZiAgICBuXDphIG5pIHdvciByb2ZuXDAxICogXTBbID0gc3RudW9jblxuXF0pbShlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgPSBhblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjQqKjAxID4gKXNtdW4oeGFtIHJvIDQqKjAxLSA8IClzbXVuKG5pbSBmaW5cKSJcZ25vcncgc2kgZXppcyBlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiluICogbSA9PSApc211bihuZWwgZG5hIDAwMSA9PCBuID08IDEgZG5hIDAwMSA9PCBtID08IDEoIHRvbiBmaW5cKSldMiArIG4gKiBtOjJbYXRhZCAsdG5pKHBhbSh0c2lsID0gc211bm5cKV0xW2F0YWQodG5pICwpXTBbYXRhZCh0bmkgPSBuICxtblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwidGlnaWQgaGNhZSB0bnVvQyI6InQie1s6InRzaWwiew=="},379:{x:"Find the frequency of the minimum.",in:"One integer matrix A.",out:"Print the value.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
if not (1 <= m <= 100 and 1 <= n <= 100 and len(nums) == m * n):
    raise ValueError("the size is wrong")
if min(nums) < -10**4 or max(nums) > 10**4:
    raise ValueError("a number is out of range")
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,t:[["A single cell belongs to one row and one column",`1 1
0`,"1","zero"],["Tied minimum",`2 2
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
-8`,"1","one"],["Negative values, zeros and positive values",`2 3
-4 7 0
0 3 -2`,"1","neg"],["Only zeros",`2 3
0 0 0
0 0 0`,"6","zero"],["A row and a column of zeros",`2 3
5 0 -2
0 0 0`,"1","zero"],["Everything on one line","2 2 1 -2 -2 0","2","layout"],["One value on each line",`2
2
1
-2
-2
0`,"2","layout"],["The same numbers, written in unusual ways",`+2 002
+01 -02
-02 +0`,"2","odd"],["Text where a number should be",`2 2
1 -2
-2 abc`,0,"bad"],["Almost a number",`2 2
1 12x
-2 0`,0,"bad"],["A number just below the limits",`2 2
-10001 -2
-2 0`,0,"out"],["A number just above the limits",`2 2
1 -2
-2 10001`,0,"out"],["A matrix without rows","0 3",0,"out"],["A matrix without columns","3 0",0,"out"],["A negative number of rows","-2 3",0,"out"],["A negative number of columns","3 -2",0,"out"],["One row more than the limits allow",`101 1
⟦i,101,1,9,372,1⟧`,0,"out"],["One column more than the limits allow",`1 101
⟦i,101,1,9,372⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`2 2
1 -2
-2`,0,"miss"],["A number with 31 digits",`2 2
1 -2
-2 1000000000000000000000000000000`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000 2
1 -2
-2 0`,0,"over"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,372,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTMzOC4wLDc5MS4wLDkwNTAuMFs6InlwIixdOTA0MDUsOTA3MjEsNDMyM1s6InNwZXRzIiwiLnNyZWJtdW4gd2VmIGEgeWxubyBzcGVlayB0aSAseGlydGFtIGVodCBzZWRpc2VCIC50aSB0bnVvYyBvdCBlbm8gLG11bWluaW0gZWh0IHJvZiBlbm8gOnNsbGVjIG4gt8IgbSBlaHQgcmV2byBzZXNzYXAgb3dUIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKW4gt8IgbShPIjoiZW1pdCIsIm5cKSlhIG5pIHdvciByb2YgKXdvbCh0bnVvYy53b3IobXVzKHRuaXJwblwpKWEgLG5pbShwYW0obmltID0gd29sblxuXF0pbShlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgPSBhblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjQqKjAxID4gKXNtdW4oeGFtIHJvIDQqKjAxLSA8IClzbXVuKG5pbSBmaW5cKSJcZ25vcncgc2kgZXppcyBlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiluICogbSA9PSApc211bihuZWwgZG5hIDAwMSA9PCBuID08IDEgZG5hIDAwMSA9PCBtID08IDEoIHRvbiBmaW5cKSldMiArIG4gKiBtOjJbYXRhZCAsdG5pKHBhbSh0c2lsID0gc211bm5cKV0xW2F0YWQodG5pICwpXTBbYXRhZCh0bmkgPSBuICxtblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwidGkgdG51b2MgbmVodCAsbXVtaW5pbSBlaHQgZG5pRiI6InQie1s6InRzaWwiew=="},380:{x:"Find the frequency of the smallest even entry.",in:"One integer matrix A.",out:"Print 0 if there is no even value, otherwise print the frequency.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
if not (1 <= m <= 100 and 1 <= n <= 100 and len(nums) == m * n):
    raise ValueError("the size is wrong")
if min(nums) < -10**4 or max(nums) > 10**4:
    raise ValueError("a number is out of range")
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
-8`,"1","one"],["Negative values, zeros and positive values",`2 3
-4 7 0
0 3 -2`,"1","neg"],["Only zeros",`2 3
0 0 0
0 0 0`,"6","zero"],["A row and a column of zeros",`2 3
5 0 -2
0 0 0`,"1","zero"],["A single zero",`1 1
0`,"1","zero"],["Everything on one line","2 2 -2 4 6 -2","2","layout"],["One value on each line",`2
2
-2
4
6
-2`,"2","layout"],["The same numbers, written in unusual ways",`+2 002
-02 +4
006 -02`,"2","odd"],["Text where a number should be",`2 2
-2 4
6 x`,0,"bad"],["Almost a number",`2 2
-2 3.5
6 -2`,0,"bad"],["A number just below the limits",`2 2
-10001 4
6 -2`,0,"out"],["A number just above the limits",`2 2
-2 4
6 10001`,0,"out"],["A matrix without rows","0 3",0,"out"],["A matrix without columns","3 0",0,"out"],["A negative number of rows","-2 3",0,"out"],["A negative number of columns","3 -2",0,"out"],["One row more than the limits allow",`101 1
⟦i,101,1,9,373,1⟧`,0,"out"],["One column more than the limits allow",`1 101
⟦i,101,1,9,373⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`2 2
-2 4
6`,0,"miss"],["A number with 31 digits",`2 2
-2 4
6 -1000000000000000000000000000000`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000 2
-2 4
6 -2`,0,"over"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,373,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTMyLjEsNTYyLjAsODY2MC4wWzoieXAiLF0zNzIwNSw5NDYyMSw1MDIzWzoic3BldHMiLCIuc3JlYm11biBuILfCIG0gdHNvbSB0YSBzZGxvaCB0c2lsIGVoVCAudGkgdG51b2Mgb3QgZW5vIGRuYSBzZWlydG5lIG5ldmUgZWh0IGZvIG11bWluaW0gZWh0IHJvZiBlbm8gbmVodCAsc2xsZWMgbiC3wiBtIGVodCByZXZvIGVubyA6c2Vzc2FwIGVlcmhUIjoieWh3IiwiKW4gt8IgbShPIjoiZWNhcHMiLCIpbiC3wiBtKE8iOiJlbWl0IiwiblwpMCBlc2xlIHNuZXZlIGZpICkpc25ldmUobmltKHRudW9jLnNuZXZlKHRuaXJwblxdMCA9PSAyICUgdiBmaSB3b3IgbmkgdiByb2YgYSBuaSB3b3Igcm9mIHZbID0gc25ldmVuXG5cXSltKGVnbmFyIG5pIGkgcm9mIF1uICogKTEgKyBpKDpuICogaVtzbXVuWyA9IGFuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6NCoqMDEgPiApc211bih4YW0gcm8gNCoqMDEtIDwgKXNtdW4obmltIGZpblwpIlxnbm9ydyBzaSBlemlzIGVodCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KW4gKiBtID09IClzbXVuKG5lbCBkbmEgMDAxID08IG4gPTwgMSBkbmEgMDAxID08IG0gPTwgMSggdG9uIGZpblwpKV0yICsgbiAqIG06MlthdGFkICx0bmkocGFtKHRzaWwgPSBzbXVublwpXTFbYXRhZCh0bmkgLCldMFthdGFkKHRuaSA9IG4gLG1uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJ0c3JpZiBzZWlydG5lIG5ldmUgZWh0IHRjZWxsb0MiOiJ0IntbOiJ0c2lsIns="},381:{x:"Find the most frequent value.",in:"One integer matrix A.",out:"Print the smallest tied value.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
if not (1 <= m <= 100 and 1 <= n <= 100 and len(nums) == m * n):
    raise ValueError("the size is wrong")
if min(nums) < -10**4 or max(nums) > 10**4:
    raise ValueError("a number is out of range")
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,t:[["A single zero",`1 1
0`,"0","zero"],["Tie",`1 2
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
-8`,"-8","one"],["Negative values, zeros and positive values",`2 3
-4 7 0
0 3 -2`,"0","neg"],["Only zeros",`2 3
0 0 0
0 0 0`,"0","zero"],["A row and a column of zeros",`2 3
5 0 -2
0 0 0`,"0","zero"],["Everything on one line","2 2 12 12 -2 0","12","layout"],["One value on each line",`2
2
12
12
-2
0`,"12","layout"],["The same numbers, written in unusual ways",`+2 002
+012 +12
-02 +0`,"12","odd"],["Text where a number should be",`2 2
12 12
-2 two`,0,"bad"],["Almost a number",`2 2
12 1O
-2 0`,0,"bad"],["A number just below the limits",`2 2
-10001 12
-2 0`,0,"out"],["A number just above the limits",`2 2
12 12
-2 10001`,0,"out"],["A matrix without rows","0 3",0,"out"],["A matrix without columns","3 0",0,"out"],["A negative number of rows","-2 3",0,"out"],["A negative number of columns","3 -2",0,"out"],["One row more than the limits allow",`101 1
⟦i,101,1,9,374,1⟧`,0,"out"],["One column more than the limits allow",`1 101
⟦i,101,1,9,374⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`2 2
12 12
-2`,0,"miss"],["A number with 31 digits",`2 2
12 12
-2 1000000000000000000000000000000`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000 2
12 12
-2 0`,0,"over"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,374,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTg2LjIsNzI1LjAsMTMxLjBbOiJ5cCIsXTIwMjY2LDk5MzcxLDY1NDRbOiJzcGV0cyIsIi5zZXVsYXYgdG5lcmVmZmlkIG4gt8IgbSB0c29tIHRhIHNkbG9oIHlyYW5vaXRjaWQgZWhUIC5lZ2FyZXZhIG5vIHBldHMgZW5vIHNla2F0IHlyYW5vaXRjaWQgYSBuaSBwdS1rb29sIGEgO3NsbGVjIG4gt8IgbSBlaHQgcmV2byBzc2FwIGVuTyI6InlodyIsIiluILfCIG0oTyI6ImVjYXBzIiwiKW4gt8IgbShPIjoiZW1pdCIsIm5cKSlwb3QgPT0gXXZbc3RudW9jIGZpIHN0bnVvYyBuaSB2IHJvZiB2KG5pbSh0bmlycG5cKSkoc2V1bGF2LnN0bnVvYyh4YW0gPSBwb3RuXDEgKyApMCAsdih0ZWcuc3RudW9jID0gXXZbc3RudW9jICAgICAgICBuXDp3b3IgbmkgdiByb2YgICAgblw6YSBuaSB3b3Igcm9mblx9eyA9IHN0bnVvY25cblxdKW0oZWduYXIgbmkgaSByb2YgXW4gKiApMSArIGkoOm4gKiBpW3NtdW5bID0gYW5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDo0KiowMSA+IClzbXVuKHhhbSBybyA0KiowMS0gPCApc211bihuaW0gZmluXCkiXGdub3J3IHNpIGV6aXMgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiAqIG0gPT0gKXNtdW4obmVsIGRuYSAwMDEgPTwgbiA9PCAxIGRuYSAwMDEgPTwgbSA9PCAxKCB0b24gZmluXCkpXTIgKyBuICogbToyW2F0YWQgLHRuaShwYW0odHNpbCA9IHNtdW5uXCldMVthdGFkKHRuaSAsKV0wW2F0YWQodG5pID0gbiAsbW5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInlyYW5vaXRjaWQgYSBodGl3IHRudW9DIjoidCJ7WzoidHNpbCJ7"},382:{x:"Find the largest perfect square.",in:"One integer matrix A.",out:"Print the value, or `NONE`.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
if not (1 <= m <= 100 and 1 <= n <= 100 and len(nums) == m * n):
    raise ValueError("the size is wrong")
if min(nums) < -10**4 or max(nums) > 10**4:
    raise ValueError("a number is out of range")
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
-8`,"1","one"],["Negative values, zeros and positive values",`2 3
-4 7 0
0 3 -2`,"0","neg"],["Only zeros",`2 3
0 0 0
0 0 0`,"0","zero"],["A row and a column of zeros",`2 3
5 0 -2
0 0 0`,"0","zero"],["A single zero",`1 1
0`,"0","zero"],["Everything on one line","2 2 2 4 9 16","16","layout"],["One value on each line",`2
2
2
4
9
16`,"16","layout"],["The same numbers, written in unusual ways",`+2 002
+02 +4
009 +016`,"16","odd"],["Text where a number should be",`2 2
2 4
9 hello`,0,"bad"],["Almost a number",`2 2
2 --4
9 16`,0,"bad"],["A number just below the limits",`2 2
-10001 4
9 16`,0,"out"],["A number just above the limits",`2 2
2 4
9 10001`,0,"out"],["A matrix without rows","0 3",0,"out"],["A matrix without columns","3 0",0,"out"],["A negative number of rows","-2 3",0,"out"],["A negative number of columns","3 -2",0,"out"],["One row more than the limits allow",`101 1
⟦i,101,1,9,375,1⟧`,0,"out"],["One column more than the limits allow",`1 101
⟦i,101,1,9,375⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`2 2
2 4
9`,0,"miss"],["A number with 31 digits",`2 2
2 4
9 -1000000000000000000000000000000`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000 2
2 4
9 16`,0,"over"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,375,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTY2LjEsNTgzLjAsNzkwLjBbOiJ5cCIsXTgxMzA2LDg2MTUxLDkzODNbOiJzcGV0cyIsIi5zcmVibXVuIHdlZiBhIHlsbm8gc3BlZWsgdGkgLHhpcnRhbSBlaHQgc2VkaXNlQiAuaGNhZSByb2Ygc25vaXRhcmVwbyBmbyByZWJtdW4gZGV4aWYgYSBodGl3ICxlY25vIHNsbGVjIG4gt8IgbSBlaHQgZm8gaGNhZSBzdGlzaXYgdEkiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpbiC3wiBtKE8iOiJlbWl0IiwiblwpdHNlYiBlc2xlIGVub04gc2kgdHNlYiBmaSAiXEVOT04iXCh0bmlycG5cdiA9IHRzZWIgICAgICAgICAgICBuXDopdHNlYiA+IHYgcm8gZW5vTiBzaSB0c2ViKCBkbmEgKXYoZXJhdXFzX3NpIGZpICAgICAgICBuXDp3b3IgbmkgdiByb2YgICAgblw6YSBuaSB3b3Igcm9mblxlbm9OID0gdHNlYm5cblxuXHYgPT0gMiAqKiApdih0cnFzaS5odGFtIGRuYSAwID0+IHYgbnJ1dGVyICAgIG5cOil2KGVyYXVxc19zaSBmZWRuXG5cblxdKW0oZWduYXIgbmkgaSByb2YgXW4gKiApMSArIGkoOm4gKiBpW3NtdW5bID0gYW5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDo0KiowMSA+IClzbXVuKHhhbSBybyA0KiowMS0gPCApc211bihuaW0gZmluXCkiXGdub3J3IHNpIGV6aXMgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiAqIG0gPT0gKXNtdW4obmVsIGRuYSAwMDEgPTwgbiA9PCAxIGRuYSAwMDEgPTwgbSA9PCAxKCB0b24gZmluXCkpXTIgKyBuICogbToyW2F0YWQgLHRuaShwYW0odHNpbCA9IHNtdW5uXCldMVthdGFkKHRuaSAsKV0wW2F0YWQodG5pID0gbiAsbW5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pblxodGFtIHRyb3BtaSI6ImMiLCJ0b29yIGVsb2h3IHN0aSBodGl3IHlydG5lIGhjYWUgdHNlVCI6InQie1s6InRzaWwiew=="},383:{x:"Find the smallest perfect number.",in:"One integer matrix A.",out:"Print the value, or `NONE`.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
if not (1 <= m <= 100 and 1 <= n <= 100 and len(nums) == m * n):
    raise ValueError("the size is wrong")
if min(nums) < -10**4 or max(nums) > 10**4:
    raise ValueError("a number is out of range")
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
-8`,"NONE","one"],["Negative values, zeros and positive values",`2 3
-4 7 0
0 3 -2`,"NONE","neg"],["Only zeros",`2 3
0 0 0
0 0 0`,"NONE","zero"],["A row and a column of zeros",`2 3
5 0 -2
0 0 0`,"NONE","zero"],["A single zero",`1 1
0`,"NONE","zero"],["Everything on one line","2 2 28 0 6 -1","6","layout"],["One value on each line",`2
2
28
0
6
-1`,"6","layout"],["The same numbers, written in unusual ways",`+2 002
+028 +0
006 -01`,"6","odd"],["Text where a number should be",`2 2
28 0
6 ?`,0,"bad"],["Almost a number",`2 2
28 5a
6 -1`,0,"bad"],["A number just below the limits",`2 2
-10001 0
6 -1`,0,"out"],["A number just above the limits",`2 2
28 0
6 10001`,0,"out"],["A matrix without rows","0 3",0,"out"],["A matrix without columns","3 0",0,"out"],["A negative number of rows","-2 3",0,"out"],["A negative number of columns","3 -2",0,"out"],["One row more than the limits allow",`101 1
⟦i,101,1,9,376,1⟧`,0,"out"],["One column more than the limits allow",`1 101
⟦i,101,1,9,376⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`2 2
28 0
6`,0,"miss"],["A number with 31 digits",`2 2
28 0
6 1000000000000000000000000000000`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000 2
28 0
6 -1`,0,"over"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,376,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwxOiJmZXIiLF19XTQ0LjEsMzIzLjAsNTE4MC4wWzoieXAiLF0zMTMwNiwzNjE1MSw3MzgzWzoic3BldHMiLCIucGV0cyBlbm8gc2VrYXQgdGVzIGVodCBuaSBwdSBldWxhdiBhIGduaWtvb0wgLnRpbWlsIGVodCBldm9iYSByYWYgLDYzMywwNTUsMzMgc2kgODIxLDggcmV0ZmEgcmVibXVuIHRjZWZyZXAgdHhlbiBlaFQiOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpbiC3wiBtKE8iOiJlbWl0IiwiblwpdHNlYiBlc2xlIGVub04gc2kgdHNlYiBmaSAiXEVOT04iXCh0bmlycG5cdiA9IHRzZWIgICAgICAgICAgICBuXDopdHNlYiA8IHYgcm8gZW5vTiBzaSB0c2ViKCBkbmEgKXYodGNlZnJlcF9zaSBmaSAgICAgICAgblw6d29yIG5pIHYgcm9mICAgIG5cOmEgbmkgd29yIHJvZm5cZW5vTiA9IHRzZWJuXG5cblxUQ0VGUkVQIG5pIHYgbnJ1dGVyICAgIG5cOil2KHRjZWZyZXBfc2kgZmVkblxuXG5cNF4wMSBvdCBwdSByZWJtdW4gdGNlZnJlcCB5cmV2ZSAjICAgfTgyMTggLDY5NCAsODIgLDZ7ID0gVENFRlJFUG5cblxdKW0oZWduYXIgbmkgaSByb2YgXW4gKiApMSArIGkoOm4gKiBpW3NtdW5bID0gYW5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDo0KiowMSA+IClzbXVuKHhhbSBybyA0KiowMS0gPCApc211bihuaW0gZmluXCkiXGdub3J3IHNpIGV6aXMgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiAqIG0gPT0gKXNtdW4obmVsIGRuYSAwMDEgPTwgbiA9PCAxIGRuYSAwMDEgPTwgbSA9PCAxKCB0b24gZmluXCkpXTIgKyBuICogbToyW2F0YWQgLHRuaShwYW0odHNpbCA9IHNtdW5uXCldMVthdGFkKHRuaSAsKV0wW2F0YWQodG5pID0gbiAsbW5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInNyZWJtdW4gdGNlZnJlcCBlaHQgd29uSyI6InQieyx9XTEuOTEsMTkuMyw2MzkuMFs6InlwIixdNTc2MjA4LDIxNjg5MSw4MzMwNVs6InNwZXRzIiwiLrSB4jAxID0gViByb2YgMDAxIG90IHB1IDpzbm9pc2l2aWQgVpqI4iB0c29tIHRhIHNla2F0IHNyaWFwIG5pIHlydG5lIGVubyBmbyBzcm9zaXZpZCBlaHQgZ25pZG5pRiAueXJ0bmUgdHNlZ3JhbCBlaHQgc2kgViI6InlodyIsIikxKE8iOiJlY2FwcyIsIilWmojiILfCIG4gt8IgbShPIjoiZW1pdCIsIm5cKXRzZWIgZXNsZSBlbm9OIHNpIHRzZWIgZmkgIlxFTk9OIlwodG5pcnBuXHYgPSB0c2ViICAgICAgICAgICAgblw6KXRzZWIgPCB2IHJvIGVub04gc2kgdHNlYiggZG5hICl2KHRjZWZyZXBfc2kgZmkgICAgICAgIG5cOndvciBuaSB2IHJvZiAgICBuXDphIG5pIHdvciByb2ZuXGVub04gPSB0c2ViblxuXG5cdiA9PSBsYXRvdCBucnV0ZXIgICAgblwxID0rIGQgICAgICAgIG5cZCAvLyB2ID0rIGxhdG90ICAgICAgICAgICAgICAgIG5cOmQgLy8gdiA9ISBkIGZpICAgICAgICAgICAgblxkID0rIGxhdG90ICAgICAgICAgICAgblw6MCA9PSBkICUgdiBmaSAgICAgICAgblw6diA9PCBkICogZCBlbGlodyAgICBuXDIgPSBkICAgIG5cZCAvLyB2IGRuYSBkIHNyaWFwIG5pIGVtb2Mgc3Jvc2l2aWQgZWh0ICMgICAgICAgICAgICAgICAgMSA9IGxhdG90ICAgIG5cZXNsYUYgbnJ1dGVyICAgICAgICBuXDoyIDwgdiBmaSAgICBuXDopdih0Y2VmcmVwX3NpIGZlZG5cblxuXF0pbShlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgPSBhblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjQqKjAxID4gKXNtdW4oeGFtIHJvIDQqKjAxLSA8IClzbXVuKG5pbSBmaW5cKSJcZ25vcncgc2kgZXppcyBlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiluICogbSA9PSApc211bihuZWwgZG5hIDAwMSA9PCBuID08IDEgZG5hIDAwMSA9PCBtID08IDEoIHRvbiBmaW5cKSldMiArIG4gKiBtOjJbYXRhZCAsdG5pKHBhbSh0c2lsID0gc211bm5cKV0xW2F0YWQodG5pICwpXTBbYXRhZCh0bmkgPSBuICxtblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwieXJ0bmUgaGNhZSBmbyBzcm9zaXZpZCBlaHQgcHUgZGRBIjoidCJ7WzoidHNpbCJ7"},384:{x:"Find all most frequent digits.",in:"One integer matrix A.",out:"Print all tied digits in increasing order.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
if not (1 <= m <= 100 and 1 <= n <= 100 and len(nums) == m * n):
    raise ValueError("the size is wrong")
if min(nums) < -10**4 or max(nums) > 10**4:
    raise ValueError("a number is out of range")
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,t:[["A single zero",`1 1
0`,"0","zero"],["Tie",`1 2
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
-8`,"1 2 7 8","one"],["Negative values, zeros and positive values",`2 3
-4 7 0
0 3 -2`,"0","neg"],["Only zeros",`2 3
0 0 0
0 0 0`,"0","zero"],["A row and a column of zeros",`2 3
5 0 -2
0 0 0`,"0","zero"],["Everything on one line","2 2 12 12 -2 0","2","layout"],["One value on each line",`2
2
12
12
-2
0`,"2","layout"],["The same numbers, written in unusual ways",`+2 002
+012 +12
-02 +0`,"2","odd"],["Text where a number should be",`2 2
12 12
-2 five`,0,"bad"],["Almost a number",`2 2
12 2.0
-2 0`,0,"bad"],["A number just below the limits",`2 2
-10001 12
-2 0`,0,"out"],["A number just above the limits",`2 2
12 12
-2 10001`,0,"out"],["A matrix without rows","0 3",0,"out"],["A matrix without columns","3 0",0,"out"],["A negative number of rows","-2 3",0,"out"],["A negative number of columns","3 -2",0,"out"],["One row more than the limits allow",`101 1
⟦i,101,1,9,377,1⟧`,0,"out"],["One column more than the limits allow",`1 101
⟦i,101,1,9,377⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`2 2
12 12
-2`,0,"miss"],["A number with 31 digits",`2 2
12 12
-2 -1000000000000000000000000000000`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000 2
12 12
-2 0`,0,"over"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,377,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTUyLjgsNTYuMSwxNjMuMFs6InlwIixdNjEwODIxLDgxMTIzLDI2MDhbOiJzcGV0cyIsIi54aXJ0YW0gZWh0IGZvIGV6aXMgZWh0IHJldmV0YWh3ICxoZ3VvbmUgZXJhIHNyZXRudW9jIG5lVCAuNSB0c29tIHRhICxzdGlnaWQgZCBzdGkgdGEgc2tvb2wgZG5hIGVjbm8gc2xsZWMgbiC3wiBtIGVodCBmbyBoY2FlIHN0aXNpdiB0SSI6InlodyIsIikxKE8iOiJlY2FwcyIsIilkILfCIG4gt8IgbShPIjoiZW1pdCIsIm5cKV1wb3QgPT0gXXRpZ2lkW3N0bnVvYyBmaSApMDEoZWduYXIgbmkgdGlnaWQgcm9mIHRpZ2lkWyoodG5pcnBuXClzdG51b2MoeGFtID0gcG90blwxID0rIF0pYyh0bmlbc3RudW9jICAgICAgICAgICAgblw6KSl2KHNiYShydHMgbmkgYyByb2YgICAgICAgIG5cOndvciBuaSB2IHJvZiAgICBuXDphIG5pIHdvciByb2ZuXDAxICogXTBbID0gc3RudW9jblxuXF0pbShlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgPSBhblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjQqKjAxID4gKXNtdW4oeGFtIHJvIDQqKjAxLSA8IClzbXVuKG5pbSBmaW5cKSJcZ25vcncgc2kgZXppcyBlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiluICogbSA9PSApc211bihuZWwgZG5hIDAwMSA9PCBuID08IDEgZG5hIDAwMSA9PCBtID08IDEoIHRvbiBmaW5cKSldMiArIG4gKiBtOjJbYXRhZCAsdG5pKHBhbSh0c2lsID0gc211bm5cKV0xW2F0YWQodG5pICwpXTBbYXRhZCh0bmkgPSBuICxtblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwidGlnaWQgaGNhZSB0bnVvQyI6InQie1s6InRzaWwiew=="},385:{x:"List all rows with the largest sum.",in:"One integer matrix A.",out:"Print the positions in increasing order, or `EMPTY`.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
if not (1 <= m <= 100 and 1 <= n <= 100 and len(nums) == m * n):
    raise ValueError("the size is wrong")
if min(nums) < -10**4 or max(nums) > 10**4:
    raise ValueError("a number is out of range")
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,t:[["A single cell belongs to one row and one column",`1 1
0`,"1","zero"],["Only one row, with no cells above or below",`1 3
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
-8`,"1","one"],["Negative values, zeros and positive values",`2 3
-4 7 0
0 3 -2`,"1","neg"],["Only zeros",`2 3
0 0 0
0 0 0`,"1 2","zero"],["A row and a column of zeros",`2 3
5 0 -2
0 0 0`,"1","zero"],["Everything on one line","2 3 2 -3 2 0 4 -1","2","layout"],["One value on each line",`2
3
2
-3
2
0
4
-1`,"2","layout"],["The same numbers, written in unusual ways",`+2 003
+02 -03 002
+0 +4 -1`,"2","odd"],["Text where a number should be",`2 3
2 -3 2
0 4 abc`,0,"bad"],["Almost a number",`2 3
2 -3 12x
0 4 -1`,0,"bad"],["A number just below the limits",`2 3
-10001 -3 2
0 4 -1`,0,"out"],["A number just above the limits",`2 3
2 -3 2
0 4 10001`,0,"out"],["A matrix without rows","0 3",0,"out"],["A matrix without columns","3 0",0,"out"],["A negative number of rows","-2 3",0,"out"],["A negative number of columns","3 -2",0,"out"],["One row more than the limits allow",`101 1
⟦i,101,1,9,378,1⟧`,0,"out"],["One column more than the limits allow",`1 101
⟦i,101,1,9,378⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`2 3
2 -3 2
0 4`,0,"miss"],["A number with 31 digits",`2 3
2 -3 2
0 4 1000000000000000000000000000000`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000 3
2 -3 2
0 4 -1`,0,"over"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,378,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTE2Ny4wLDM4MS4wLDg1NDAuMFs6InlwIixdMTE0MDQsMTEyMDEsMTE2Mls6InNwZXRzIiwiLnNyZWJtdW4gbSBzZGxvaCB0c2lsIGVoVCAuc2Vyb2NzIG0gc2VyYXBtb2MgbmVodCBkbmEgLHN3b3IgZWh0IGVyb2NzIG90IGVjbm8gc2xsZWMgbiC3wiBtIGVodCBmbyBoY2FlIHN0aXNpdiB0SSI6InlodyIsIiltKE8iOiJlY2FwcyIsIiluILfCIG0oTyI6ImVtaXQiLCJuXClddHNlYiA9PSBdaVtlcm9jcyBmaSApbShlZ25hciBuaSBpIHJvZiAxICsgaVsqKHRuaXJwblwpZXJvY3MoeGFtID0gdHNlYm5cXWEgbmkgd29yIHJvZiApd29yKG11c1sgPSBlcm9jc25cblxdKW0oZWduYXIgbmkgaSByb2YgXW4gKiApMSArIGkoOm4gKiBpW3NtdW5bID0gYW5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDo0KiowMSA+IClzbXVuKHhhbSBybyA0KiowMS0gPCApc211bihuaW0gZmluXCkiXGdub3J3IHNpIGV6aXMgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiAqIG0gPT0gKXNtdW4obmVsIGRuYSAwMDEgPTwgbiA9PCAxIGRuYSAwMDEgPTwgbSA9PCAxKCB0b24gZmluXCkpXTIgKyBuICogbToyW2F0YWQgLHRuaShwYW0odHNpbCA9IHNtdW5uXCldMVthdGFkKHRuaSAsKV0wW2F0YWQodG5pID0gbiAsbW5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsImVyYXBtb2MgbmVodCAsd29yIGhjYWUgZXJvY1MiOiJ0IntbOiJ0c2lsIns="},386:{x:"List all columns with the smallest sum.",in:"One integer matrix A.",out:"Print the positions in increasing order, or `EMPTY`.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
if not (1 <= m <= 100 and 1 <= n <= 100 and len(nums) == m * n):
    raise ValueError("the size is wrong")
if min(nums) < -10**4 or max(nums) > 10**4:
    raise ValueError("a number is out of range")
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,t:[["A single cell belongs to one row and one column",`1 1
0`,"1","zero"],["Only one row, with no cells above or below",`1 3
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
-8`,"1","one"],["Negative values, zeros and positive values",`2 3
-4 7 0
0 3 -2`,"1","neg"],["Only zeros",`2 3
0 0 0
0 0 0`,"1 2 3","zero"],["A row and a column of zeros",`2 3
5 0 -2
0 0 0`,"3","zero"],["Everything on one line","2 3 2 -3 2 0 4 -1","2 3","layout"],["One value on each line",`2
3
2
-3
2
0
4
-1`,"2 3","layout"],["The same numbers, written in unusual ways",`+2 003
+02 -03 002
+0 +4 -1`,"2 3","odd"],["Text where a number should be",`2 3
2 -3 2
0 4 x`,0,"bad"],["Almost a number",`2 3
2 -3 3.5
0 4 -1`,0,"bad"],["A number just below the limits",`2 3
-10001 -3 2
0 4 -1`,0,"out"],["A number just above the limits",`2 3
2 -3 2
0 4 10001`,0,"out"],["A matrix without rows","0 3",0,"out"],["A matrix without columns","3 0",0,"out"],["A negative number of rows","-2 3",0,"out"],["A negative number of columns","3 -2",0,"out"],["One row more than the limits allow",`101 1
⟦i,101,1,9,379,1⟧`,0,"out"],["One column more than the limits allow",`1 101
⟦i,101,1,9,379⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`2 3
2 -3 2
0 4`,0,"miss"],["A number with 31 digits",`2 3
2 -3 2
0 4 -1000000000000000000000000000000`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000 3
2 -3 2
0 4 -1`,0,"over"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,379,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTYwLjEsMTUyLjAsMTg2MC4wWzoieXAiLF0xMTQwNSwxMTcyMSw2MzIzWzoic3BldHMiLCIuc3JlYm11biBuIHNkbG9oIHRzaWwgZWhUIC5zZXJvY3MgbiBzZXJhcG1vYyBuZWh0IGRuYSAsc25tdWxvYyBlaHQgZXJvY3Mgb3QgZWNubyBzbGxlYyBuILfCIG0gZWh0IGZvIGhjYWUgc3Rpc2l2IHRJIjoieWh3IiwiKW4oTyI6ImVjYXBzIiwiKW4gt8IgbShPIjoiZW1pdCIsIm5cKV10c2ViID09IF1qW2Vyb2NzIGZpICluKGVnbmFyIG5pIGogcm9mIDEgKyBqWyoodG5pcnBuXCllcm9jcyhuaW0gPSB0c2ViblxdKW4oZWduYXIgbmkgaiByb2YgKWEgbmkgd29yIHJvZiBdalt3b3IobXVzWyA9IGVyb2NzblxuXF0pbShlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgPSBhblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjQqKjAxID4gKXNtdW4oeGFtIHJvIDQqKjAxLSA8IClzbXVuKG5pbSBmaW5cKSJcZ25vcncgc2kgZXppcyBlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiluICogbSA9PSApc211bihuZWwgZG5hIDAwMSA9PCBuID08IDEgZG5hIDAwMSA9PCBtID08IDEoIHRvbiBmaW5cKSldMiArIG4gKiBtOjJbYXRhZCAsdG5pKHBhbSh0c2lsID0gc211bm5cKV0xW2F0YWQodG5pICwpXTBbYXRhZCh0bmkgPSBuICxtblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwiZXJhcG1vYyBuZWh0ICxubXVsb2MgaGNhZSBlcm9jUyI6InQie1s6InRzaWwiew=="},387:{x:"List all rows with the most even entries.",in:"One integer matrix A.",out:"Print the positions in increasing order, or `EMPTY`.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
if not (1 <= m <= 100 and 1 <= n <= 100 and len(nums) == m * n):
    raise ValueError("the size is wrong")
if min(nums) < -10**4 or max(nums) > 10**4:
    raise ValueError("a number is out of range")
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
-8`,"1 4","one"],["Negative values, zeros and positive values",`2 3
-4 7 0
0 3 -2`,"1 2","neg"],["Only zeros",`2 3
0 0 0
0 0 0`,"1 2","zero"],["A row and a column of zeros",`2 3
5 0 -2
0 0 0`,"2","zero"],["A single zero",`1 1
0`,"1","zero"],["Everything on one line","2 3 3 4 5 6 -4 2","2","layout"],["One value on each line",`2
3
3
4
5
6
-4
2`,"2","layout"],["The same numbers, written in unusual ways",`+2 003
+03 +4 005
+06 -04 2`,"2","odd"],["Text where a number should be",`2 3
3 4 5
6 -4 two`,0,"bad"],["Almost a number",`2 3
3 4 1O
6 -4 2`,0,"bad"],["A number just below the limits",`2 3
-10001 4 5
6 -4 2`,0,"out"],["A number just above the limits",`2 3
3 4 5
6 -4 10001`,0,"out"],["A matrix without rows","0 3",0,"out"],["A matrix without columns","3 0",0,"out"],["A negative number of rows","-2 3",0,"out"],["A negative number of columns","3 -2",0,"out"],["One row more than the limits allow",`101 1
⟦i,101,1,9,380,1⟧`,0,"out"],["One column more than the limits allow",`1 101
⟦i,101,1,9,380⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`2 3
3 4 5
6 -4`,0,"miss"],["A number with 31 digits",`2 3
3 4 5
6 -4 1000000000000000000000000000000`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000 3
3 4 5
6 -4 2`,0,"over"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,380,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTQyLjEsNjcyLjAsMzI3MC4wWzoieXAiLF0xMDU1NCw3OTQxMSw4MjkyWzoic3BldHMiLCIuc3JlYm11biBtIHNkbG9oIHRzaWwgZWhUIC5zZXJvY3MgbSBzZXJhcG1vYyBuZWh0IGRuYSAsc3dvciBlaHQgZXJvY3Mgb3QgZWNubyBzbGxlYyBuILfCIG0gZWh0IGZvIGhjYWUgc3Rpc2l2IHRJIjoieWh3IiwiKW0oTyI6ImVjYXBzIiwiKW4gt8IgbShPIjoiZW1pdCIsIm5cKV10c2ViID09IF1pW2Vyb2NzIGZpICltKGVnbmFyIG5pIGkgcm9mIDEgKyBpWyoodG5pcnBuXCllcm9jcyh4YW0gPSB0c2ViblxdYSBuaSB3b3Igcm9mICkwID09IDIgJSB2IGZpIHdvciBuaSB2IHJvZiAxKG11c1sgPSBlcm9jc25cblxdKW0oZWduYXIgbmkgaSByb2YgXW4gKiApMSArIGkoOm4gKiBpW3NtdW5bID0gYW5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDo0KiowMSA+IClzbXVuKHhhbSBybyA0KiowMS0gPCApc211bihuaW0gZmluXCkiXGdub3J3IHNpIGV6aXMgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiAqIG0gPT0gKXNtdW4obmVsIGRuYSAwMDEgPTwgbiA9PCAxIGRuYSAwMDEgPTwgbSA9PCAxKCB0b24gZmluXCkpXTIgKyBuICogbToyW2F0YWQgLHRuaShwYW0odHNpbCA9IHNtdW5uXCldMVthdGFkKHRuaSAsKV0wW2F0YWQodG5pID0gbiAsbW5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsImVyYXBtb2MgbmVodCAsd29yIGhjYWUgZXJvY1MiOiJ0IntbOiJ0c2lsIns="},388:{x:"List all rows with the most primes.",in:"One integer matrix A.",out:"Print the positions in increasing order, or `EMPTY`.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
if not (1 <= m <= 100 and 1 <= n <= 100 and len(nums) == m * n):
    raise ValueError("the size is wrong")
if min(nums) < -10**4 or max(nums) > 10**4:
    raise ValueError("a number is out of range")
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
-8`,"1","one"],["Negative values, zeros and positive values",`2 3
-4 7 0
0 3 -2`,"1 2","neg"],["Only zeros",`2 3
0 0 0
0 0 0`,"1 2","zero"],["A row and a column of zeros",`2 3
5 0 -2
0 0 0`,"1","zero"],["A single zero",`1 1
0`,"1","zero"],["Everything on one line","2 3 9 3 4 7 11 -5","2","layout"],["One value on each line",`2
3
9
3
4
7
11
-5`,"2","layout"],["The same numbers, written in unusual ways",`+2 003
+09 +3 004
+07 +11 -5`,"2","odd"],["Text where a number should be",`2 3
9 3 4
7 11 hello`,0,"bad"],["Almost a number",`2 3
9 3 --4
7 11 -5`,0,"bad"],["A number just below the limits",`2 3
-10001 3 4
7 11 -5`,0,"out"],["A number just above the limits",`2 3
9 3 4
7 11 10001`,0,"out"],["A matrix without rows","0 3",0,"out"],["A matrix without columns","3 0",0,"out"],["A negative number of rows","-2 3",0,"out"],["A negative number of columns","3 -2",0,"out"],["One row more than the limits allow",`101 1
⟦i,101,1,9,381,1⟧`,0,"out"],["One column more than the limits allow",`1 101
⟦i,101,1,9,381⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`2 3
9 3 4
7 11`,0,"miss"],["A number with 31 digits",`2 3
9 3 4
7 11 -1000000000000000000000000000000`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000 3
9 3 4
7 11 -5`,0,"over"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,381,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwxOiJmZXIiLF19XTI2LjEsNDE0LjAsMjUxLjBbOiJ5cCIsXTM2MzE2LDgzNjUxLDk0MTRbOiJzcGV0cyIsIi5zcmVibXVuIG0gc2Rsb2ggc2Vyb2NzIGZvIHRzaWwgZWhUIC5zZXVsYXYgMSArIFYgc2Rsb2ggZXZlaXMgZWhUIC5wdS1rb29sIGVubyBzZWthdCB5cnRuZSBuYSBnbml0c2V0ICx0YWh0IHJldGZBIC60geIwMSA9IFYgcm9mIDAwMCw3MSA6ZWNubyBzcmVibXVuIFYgZ29sIGdvbCBWIHR1b2JhIHR1byBzZXNzb3JjIGV2ZWlzIGVoVCAueXJ0bmUgdHNlZ3JhbCBlaHQgc2kgViI6InlodyIsIiltICsgVihPIjoiZWNhcHMiLCIpbiC3wiBtICsgViBnb2wgZ29sIFYoTyI6ImVtaXQiLCJuXClddHNlYiA9PSBdaVtlcm9jcyBmaSApbShlZ25hciBuaSBpIHJvZiAxICsgaVsqKHRuaXJwblwpZXJvY3MoeGFtID0gdHNlYm5cXWEgbmkgd29yIHJvZiApKXYoZW1pcnBfc2kgZmkgd29yIG5pIHYgcm9mIDEobXVzWyA9IGVyb2NzblxuXG5cXXZbZXZlaXMgZG5hIDEgPiB2IG5ydXRlciAgICBuXDopdihlbWlycF9zaSBmZWRuXG5cblwpKWQgLDEgKyBwb3QgLGQgKiBkKGVnbmFyKG5lbCAqIF1lc2xhRlsgPSBdZDo6ZCAqIGRbZXZlaXMgICAgICAgIG5cOl1kW2V2ZWlzIGZpICAgIG5cOikxICsgKTUuMCAqKiBwb3QodG5pICwyKGVnbmFyIG5pIGQgcm9mblwpMSAtIHBvdCggKiBdZXVyVFsgKyBdZXNsYUYgLGVzbGFGWyA9IGV2ZWlzblwpMSAsKSlhICx4YW0ocGFtKHhhbSh4YW0gPSBwb3RuXC55cnRuZSB0c2VncmFsIGVodCBvdCBwdSAsZW1pcnAgaGNhZSBmbyBzZWxwaXRsdW0gZWh0IHR1byBzc29yYyA6c2VuZWh0c290YXJFIGZvIGV2ZWlTICNuXG5cXSltKGVnbmFyIG5pIGkgcm9mIF1uICogKTEgKyBpKDpuICogaVtzbXVuWyA9IGFuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6NCoqMDEgPiApc211bih4YW0gcm8gNCoqMDEtIDwgKXNtdW4obmltIGZpblwpIlxnbm9ydyBzaSBlemlzIGVodCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KW4gKiBtID09IClzbXVuKG5lbCBkbmEgMDAxID08IG4gPTwgMSBkbmEgMDAxID08IG0gPTwgMSggdG9uIGZpblwpKV0yICsgbiAqIG06MlthdGFkICx0bmkocGFtKHRzaWwgPSBzbXVublwpXTFbYXRhZCh0bmkgLCldMFthdGFkKHRuaSA9IG4gLG1uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJldmVpcyBhIGh0aXcgdHNyaWYgc2VtaXJwIGxsYSBkbmlGIjoidCJ7LH1dNzQuNCw1MC4xLDIzMi4wWzoieXAiLF01MDM5ODEsNTU4NjQsNDA0MjFbOiJzcGV0cyIsIi5zcmVibXVuIG0gc2Rsb2ggc2Vyb2NzIGZvIHRzaWwgZWhUIC60geIwMSA9IFYgcm9mIDAwMSBvdCBwdSA6c25vaXNpdmlkIFaaiOIgdHNvbSB0YSBzZWthdCB5cnRuZSBlbm8gZ25pdHNlVCAueXJ0bmUgdHNlZ3JhbCBlaHQgc2kgViI6InlodyIsIiltKE8iOiJlY2FwcyIsIilWmojiILfCIG4gt8IgbShPIjoiZW1pdCIsIm5cKV10c2ViID09IF1pW2Vyb2NzIGZpICltKGVnbmFyIG5pIGkgcm9mIDEgKyBpWyoodG5pcnBuXCllcm9jcyh4YW0gPSB0c2ViblxdYSBuaSB3b3Igcm9mICkpdihlbWlycF9zaSBmaSB3b3IgbmkgdiByb2YgMShtdXNbID0gZXJvY3NuXG5cblxldXJUIG5ydXRlciAgICBuXDEgPSsgZCAgICAgICAgblxlc2xhRiBucnV0ZXIgICAgICAgICAgICBuXDowID09IGQgJSB2IGZpICAgICAgICBuXHRpIHdvbGViIHJlbnRyYXAgYSBzYWggdG9vciBlaHQgZXZvYmEgcm9zaXZpZCBhICMgICAgICAgIDp2ID08IGQgKiBkIGVsaWh3ICAgIG5cMiA9IGQgICAgblxlc2xhRiBucnV0ZXIgICAgICAgIG5cOjIgPCB2IGZpICAgIG5cOil2KGVtaXJwX3NpIGZlZG5cblxuXF0pbShlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgPSBhblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjQqKjAxID4gKXNtdW4oeGFtIHJvIDQqKjAxLSA8IClzbXVuKG5pbSBmaW5cKSJcZ25vcncgc2kgZXppcyBlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiluICogbSA9PSApc211bihuZWwgZG5hIDAwMSA9PCBuID08IDEgZG5hIDAwMSA9PCBtID08IDEoIHRvbiBmaW5cKSldMiArIG4gKiBtOjJbYXRhZCAsdG5pKHBhbSh0c2lsID0gc211bm5cKV0xW2F0YWQodG5pICwpXTBbYXRhZCh0bmkgPSBuICxtblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwibm9pc2l2aWQgbGFpcnQgeWIgeXJ0bmUgaGNhZSB0c2VUIjoidCJ7WzoidHNpbCJ7"},389:{x:"List all rows with the most perfect numbers.",in:"One integer matrix A.",out:"Print the positions in increasing order, or `EMPTY`.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
if not (1 <= m <= 100 and 1 <= n <= 100 and len(nums) == m * n):
    raise ValueError("the size is wrong")
if min(nums) < -10**4 or max(nums) > 10**4:
    raise ValueError("a number is out of range")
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
-8`,"1 2 3 4","one"],["Negative values, zeros and positive values",`2 3
-4 7 0
0 3 -2`,"1 2","neg"],["Only zeros",`2 3
0 0 0
0 0 0`,"1 2","zero"],["A row and a column of zeros",`2 3
5 0 -2
0 0 0`,"1 2","zero"],["A single zero",`1 1
0`,"1","zero"],["Everything on one line","2 2 28 0 6 -1","1 2","layout"],["One value on each line",`2
2
28
0
6
-1`,"1 2","layout"],["The same numbers, written in unusual ways",`+2 002
+028 +0
006 -01`,"1 2","odd"],["Text where a number should be",`2 2
28 0
6 ?`,0,"bad"],["Almost a number",`2 2
28 5a
6 -1`,0,"bad"],["A number just below the limits",`2 2
-10001 0
6 -1`,0,"out"],["A number just above the limits",`2 2
28 0
6 10001`,0,"out"],["A matrix without rows","0 3",0,"out"],["A matrix without columns","3 0",0,"out"],["A negative number of rows","-2 3",0,"out"],["A negative number of columns","3 -2",0,"out"],["One row more than the limits allow",`101 1
⟦i,101,1,9,382,1⟧`,0,"out"],["One column more than the limits allow",`1 101
⟦i,101,1,9,382⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`2 2
28 0
6`,0,"miss"],["A number with 31 digits",`2 2
28 0
6 1000000000000000000000000000000`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000 2
28 0
6 -1`,0,"over"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,382,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwxOiJmZXIiLF19XTgyLjEsNjQzLjAsNTI4MC4wWzoieXAiLF02MTQwNSwyNjcyMSwyNjIzWzoic3BldHMiLCIuc3JlYm11biBtIHNkbG9oIHNlcm9jcyBmbyB0c2lsIGVoVCAucGV0cyBlbm8gc2VrYXQgdGVzIGVodCBuaSBwdSBldWxhdiBhIGduaWtvb0wgLnRpbWlsIGVodCBldm9iYSByYWYgLDYzMywwNTUsMzMgc2kgODIxLDggcmV0ZmEgcmVibXVuIHRjZWZyZXAgdHhlbiBlaFQiOiJ5aHciLCIpbShPIjoiZWNhcHMiLCIpbiC3wiBtKE8iOiJlbWl0IiwiblwpXXRzZWIgPT0gXWlbZXJvY3MgZmkgKW0oZWduYXIgbmkgaSByb2YgMSArIGlbKih0bmlycG5cKWVyb2NzKHhhbSA9IHRzZWJuXF1hIG5pIHdvciByb2YgKSl2KHRjZWZyZXBfc2kgZmkgd29yIG5pIHYgcm9mIDEobXVzWyA9IGVyb2NzblxuXG5cVENFRlJFUCBuaSB2IG5ydXRlciAgICBuXDopdih0Y2VmcmVwX3NpIGZlZG5cblxuXDReMDEgb3QgcHUgcmVibXVuIHRjZWZyZXAgeXJldmUgIyAgIH04MjE4ICw2OTQgLDgyICw2eyA9IFRDRUZSRVBuXG5cXSltKGVnbmFyIG5pIGkgcm9mIF1uICogKTEgKyBpKDpuICogaVtzbXVuWyA9IGFuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6NCoqMDEgPiApc211bih4YW0gcm8gNCoqMDEtIDwgKXNtdW4obmltIGZpblwpIlxnbm9ydyBzaSBlemlzIGVodCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KW4gKiBtID09IClzbXVuKG5lbCBkbmEgMDAxID08IG4gPTwgMSBkbmEgMDAxID08IG0gPTwgMSggdG9uIGZpblwpKV0yICsgbiAqIG06MlthdGFkICx0bmkocGFtKHRzaWwgPSBzbXVublwpXTFbYXRhZCh0bmkgLCldMFthdGFkKHRuaSA9IG4gLG1uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJzcmVibXVuIHRjZWZyZXAgZWh0IHdvbksiOiJ0InssfV05LjkxLDk2LjQsMzg5LjBbOiJ5cCIsXTAzNDY4NywwMDUxMDIsNDI4MTVbOiJzcGV0cyIsIi5zcmVibXVuIG0gc2Rsb2ggc2Vyb2NzIGZvIHRzaWwgZWhUIC60geIwMSA9IFYgcm9mIDAwMSBvdCBwdSA6c25vaXNpdmlkIFaaiOIgdHNvbSB0YSBzZWthdCBzcmlhcCBuaSB5cnRuZSBlbm8gZm8gc3Jvc2l2aWQgZWh0IGduaWRuaUYgLnlydG5lIHRzZWdyYWwgZWh0IHNpIFYiOiJ5aHciLCIpbShPIjoiZWNhcHMiLCIpVpqI4iC3wiBuILfCIG0oTyI6ImVtaXQiLCJuXClddHNlYiA9PSBdaVtlcm9jcyBmaSApbShlZ25hciBuaSBpIHJvZiAxICsgaVsqKHRuaXJwblwpZXJvY3MoeGFtID0gdHNlYm5cXWEgbmkgd29yIHJvZiApKXYodGNlZnJlcF9zaSBmaSB3b3IgbmkgdiByb2YgMShtdXNbID0gZXJvY3NuXG5cblx2ID09IGxhdG90IG5ydXRlciAgICBuXDEgPSsgZCAgICAgICAgblxkIC8vIHYgPSsgbGF0b3QgICAgICAgICAgICAgICAgblw6ZCAvLyB2ID0hIGQgZmkgICAgICAgICAgICBuXGQgPSsgbGF0b3QgICAgICAgICAgICBuXDowID09IGQgJSB2IGZpICAgICAgICBuXDp2ID08IGQgKiBkIGVsaWh3ICAgIG5cMiA9IGQgICAgblxkIC8vIHYgZG5hIGQgc3JpYXAgbmkgZW1vYyBzcm9zaXZpZCBlaHQgIyAgICAgICAgICAgICAgICAxID0gbGF0b3QgICAgblxlc2xhRiBucnV0ZXIgICAgICAgIG5cOjIgPCB2IGZpICAgIG5cOil2KHRjZWZyZXBfc2kgZmVkblxuXG5cXSltKGVnbmFyIG5pIGkgcm9mIF1uICogKTEgKyBpKDpuICogaVtzbXVuWyA9IGFuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6NCoqMDEgPiApc211bih4YW0gcm8gNCoqMDEtIDwgKXNtdW4obmltIGZpblwpIlxnbm9ydyBzaSBlemlzIGVodCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KW4gKiBtID09IClzbXVuKG5lbCBkbmEgMDAxID08IG4gPTwgMSBkbmEgMDAxID08IG0gPTwgMSggdG9uIGZpblwpKV0yICsgbiAqIG06MlthdGFkICx0bmkocGFtKHRzaWwgPSBzbXVublwpXTFbYXRhZCh0bmkgLCldMFthdGFkKHRuaSA9IG4gLG1uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJ5cnRuZSBoY2FlIGZvIHNyb3NpdmlkIGVodCBwdSBkZEEiOiJ0IntbOiJ0c2lsIns="},390:{x:"List all columns with the most decimal digits in total.",in:"One integer matrix A.",out:"Print the positions in increasing order, or `EMPTY`.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
if not (1 <= m <= 100 and 1 <= n <= 100 and len(nums) == m * n):
    raise ValueError("the size is wrong")
if min(nums) < -10**4 or max(nums) > 10**4:
    raise ValueError("a number is out of range")
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,t:[["A single zero",`1 1
0`,"1","zero"],["Only one row, with no cells above or below",`1 3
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
-8`,"1","one"],["Negative values, zeros and positive values",`2 3
-4 7 0
0 3 -2`,"1 2 3","neg"],["Only zeros",`2 3
0 0 0
0 0 0`,"1 2 3","zero"],["A row and a column of zeros",`2 3
5 0 -2
0 0 0`,"1 2 3","zero"],["Everything on one line","2 2 12 222 10 1","1 2","layout"],["One value on each line",`2
2
12
222
10
1`,"1 2","layout"],["The same numbers, written in unusual ways",`+2 002
+012 +222
0010 +01`,"1 2","odd"],["Text where a number should be",`2 2
12 222
10 five`,0,"bad"],["Almost a number",`2 2
12 2.0
10 1`,0,"bad"],["A number just below the limits",`2 2
-10001 222
10 1`,0,"out"],["A number just above the limits",`2 2
12 222
10 10001`,0,"out"],["A matrix without rows","0 3",0,"out"],["A matrix without columns","3 0",0,"out"],["A negative number of rows","-2 3",0,"out"],["A negative number of columns","3 -2",0,"out"],["One row more than the limits allow",`101 1
⟦i,101,1,9,383,1⟧`,0,"out"],["One column more than the limits allow",`1 101
⟦i,101,1,9,383⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`2 2
12 222
10`,0,"miss"],["A number with 31 digits",`2 2
12 222
10 -1000000000000000000000000000000`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000 2
12 222
10 1`,0,"over"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,383,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTQ3LjEsNzkzLjAsNDAxLjBbOiJ5cCIsXTMxNDA1LDExNzIxLDczMjNbOiJzcGV0cyIsIi5zcmVibXVuIG4gc2Rsb2ggdHNpbCBlaFQgLjUgdHNvbSB0YSA6c3RpZ2lkIGZvIHJlYm11biBzdGkgc2kgZCBlcmVodyAsc3BldHMgZCBzZWthdCB0eGV0IHNhIHJlYm11biBhIGduaXRpclcgLmVjbm8gc2xsZWMgbiC3wiBtIGVodCBmbyBoY2FlIHN0aXNpdiB0SSI6InlodyIsIiluKE8iOiJlY2FwcyIsIilkILfCIG4gt8IgbShPIjoiZW1pdCIsIm5cKV10c2ViID09IF1qW2Vyb2NzIGZpICluKGVnbmFyIG5pIGogcm9mIDEgKyBqWyoodG5pcnBuXCllcm9jcyh4YW0gPSB0c2ViblxdKW4oZWduYXIgbmkgaiByb2YgKWEgbmkgd29yIHJvZiApKSldalt3b3Ioc2JhKHJ0cyhuZWwobXVzWyA9IGVyb2NzblxuXF0pbShlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgPSBhblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjQqKjAxID4gKXNtdW4oeGFtIHJvIDQqKjAxLSA8IClzbXVuKG5pbSBmaW5cKSJcZ25vcncgc2kgZXppcyBlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiluICogbSA9PSApc211bihuZWwgZG5hIDAwMSA9PCBuID08IDEgZG5hIDAwMSA9PCBtID08IDEoIHRvbiBmaW5cKSldMiArIG4gKiBtOjJbYXRhZCAsdG5pKHBhbSh0c2lsID0gc211bm5cKV0xW2F0YWQodG5pICwpXTBbYXRhZCh0bmkgPSBuICxtblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwiZXJhcG1vYyBuZWh0ICxubXVsb2MgaGNhZSBlcm9jUyI6InQie1s6InRzaWwiew=="},391:{x:"Find a nonempty contiguous rectangle with the largest sum.",in:"One integer matrix A.",out:"Print sum, top, left, bottom and right. Break ties by the smallest coordinate tuple.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
if not (1 <= m <= 100 and 1 <= n <= 100 and len(nums) == m * n):
    raise ValueError("the size is wrong")
if min(nums) < -10**4 or max(nums) > 10**4:
    raise ValueError("a number is out of range")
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
0 0 0`,"7 1 1 2 2","one"],["Negative values, zeros and positive values",`2 3
-4 7 0
0 3 -2`,"10 1 2 2 2","neg"],["Only zeros",`2 3
0 0 0
0 0 0`,"0 1 1 1 1","zero"],["A row and a column of zeros",`2 3
5 0 -2
0 0 0`,"5 1 1 1 1","zero"],["A single zero",`1 1
0`,"0 1 1 1 1","zero"],["Everything on one line","2 3 1 -2 3 4 -1 4","9 1 1 2 3","layout"],["One value on each line",`2
3
1
-2
3
4
-1
4`,"9 1 1 2 3","layout"],["The same numbers, written in unusual ways",`+2 003
+01 -02 003
+04 -01 4`,"9 1 1 2 3","odd"],["Text where a number should be",`2 3
1 -2 3
4 -1 abc`,0,"bad"],["Almost a number",`2 3
1 -2 12x
4 -1 4`,0,"bad"],["A number just below the limits",`2 3
-10001 -2 3
4 -1 4`,0,"out"],["A number just above the limits",`2 3
1 -2 3
4 -1 10001`,0,"out"],["A matrix without rows","0 3",0,"out"],["A matrix without columns","3 0",0,"out"],["A negative number of rows","-2 3",0,"out"],["A negative number of columns","3 -2",0,"out"],["One row more than the limits allow",`101 1
⟦i,101,1,9,384,1⟧`,0,"out"],["One column more than the limits allow",`1 101
⟦i,101,1,9,384⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`2 3
1 -2 3
4 -1`,0,"miss"],["A number with 31 digits",`2 3
1 -2 3
4 -1 1000000000000000000000000000000`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000 3
1 -2 3
4 -1 4`,0,"over"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,384,{n}⟧`,n:50},s:"fV0wNSw1MiwzMVs6Im4iLDA6ImZlciIsXX1dMy44MSw1NC4yLDUwMy4wWzoieXAiLF0zNDIwNjMsMzA3OTQsOTQ4N1s6InNwZXRzIiwiLnNyZWJtdW4gbiBla2F0IHNtdXMgbm11bG9jIGVoVCAuc211cyB4aWZlcnAgaHRpdyBuZXZlICxub2lsbGltIDUyIHJldm8gZWthdCBkbHVvdyBlbGduYXRjZXIgeXJldmUgZ25peXJUIC54aXJ0YW0gMDAxIJfDIDAwMSBhIHJvZiBzcGV0cyAwMDAsNTA1IDpzc2FwIGVubyBuaSBzbm11bG9jIHRzZWIgZWh0IHNkbmlmIG1odGlyb2dsYSBzJ2VuYWRhSyByaWFwIGhjYWUgcm9mIGRuYSAsc3dvciBmbyBzcmlhcCAyLykxICsgbShtIGVyYSBlcmVoVCI6InlodyIsIiluKE8iOiJlY2FwcyIsIiluILfCILLCbShPIjoiZW1pdCIsIm5cKTEgKyB0aGdpciAsMSArIG1vdHRvYiAsMSArIHRmZWwgLDEgKyBwb3QgLGxhdG90LSh0bmlycG5cdHNlYiA9IHRoZ2lyICxtb3R0b2IgLHRmZWwgLHBvdCAsbGF0b3RuXHllayA9IHRzZWIgICAgICAgICAgICBuXDp0c2ViIDwgeWVrIHJvIGVub04gc2kgdHNlYiBmaSAgICAgICAgblwpciAsbW90dG9iICxsICxwb3QgLGRudW9mLSggPSB5ZWsgICAgICAgIG5caiAsdGZlbCAsbGF0b3QgPSByICxsICxkbnVvZiAgICAgICAgICAgICAgICBuXDpkbnVvZiA+IGxhdG90IHJvIGVub04gc2kgZG51b2YgZmkgICAgICAgICAgICBuXF1qW25tdWxvYyA9KyBsYXRvdCAgICAgICAgICAgIG5caiAsMCA9IHRmZWwgLGxhdG90ICAgICAgICAgICAgICAgIG5cOjAgPCBsYXRvdCBmaSAgICAgICAgICAgIG5cXWpbd29yID0rIF1qW25tdWxvYyAgICAgICAgICAgIG5cc211cyBubXVsb2MgZWh0IG5vIG1odGlyb2dsYSBzJ2VuYWRhSyAjICAgOiluKGVnbmFyIG5pIGogcm9mICAgICAgICBuXGVub04gPSBkbnVvZiAgICAgICAgblwwICwwID0gdGZlbCAsbGF0b3QgICAgICAgIG5cXW1vdHRvYlthID0gd29yICAgICAgICBuXDopbSAscG90KGVnbmFyIG5pIG1vdHRvYiByb2YgICAgblxtb3R0b2Igd29yIG90IG53b2QgcG90IHdvciBtb3JmIG5tdWxvYyBoY2FlIGZvIHNtdXMgIyAgICAgICAgIG4gKiBdMFsgPSBubXVsb2MgICAgblw6KW0oZWduYXIgbmkgcG90IHJvZm5cc25pdyBlbm8gdHNlbGxhbXMgZWh0IDopdGhnaXIgLG1vdHRvYiAsdGZlbCAscG90ICxtdXMgZWh0IHN1bmltKCAjICAgICAgICAgICAgICAgICAgZW5vTiA9IHRzZWJuXG5cXSltKGVnbmFyIG5pIGkgcm9mIF1uICogKTEgKyBpKDpuICogaVtzbXVuWyA9IGFuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6NCoqMDEgPiApc211bih4YW0gcm8gNCoqMDEtIDwgKXNtdW4obmltIGZpblwpIlxnbm9ydyBzaSBlemlzIGVodCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KW4gKiBtID09IClzbXVuKG5lbCBkbmEgMDAxID08IG4gPTwgMSBkbmEgMDAxID08IG0gPTwgMSggdG9uIGZpblwpKV0yICsgbiAqIG06MlthdGFkICx0bmkocGFtKHRzaWwgPSBzbXVublwpXTFbYXRhZCh0bmkgLCldMFthdGFkKHRuaSA9IG4gLG1uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJlbm8gb3RuaSBtb3R0b2IgZG5hIHBvdCBuZWV3dGViIHN3b3IgZWh0IGV6ZWV1cVMiOiJ0IntbOiJ0c2lsIns="},392:{x:"Swap rows p and q. Equal indices leave the matrix unchanged.",in:"One integer matrix A. Next line gives row indices p, q.",out:"Print the resulting matrix.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴. 1 ≤ p, q ≤ m.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
p, q = map(int, data[m * n + 2:m * n + 4])
if not (1 <= m <= 100 and 1 <= n <= 100 and 1 <= p <= m and 1 <= q <= m):
    raise ValueError("m, n, p or q is out of range")
if min(nums) < -10**4 or max(nums) > 10**4:
    raise ValueError("a number is out of range")
a = [nums[i * n:(i + 1) * n] for i in range(m)]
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
2`,"one"],["Negative values, zeros and positive values",`2 3
-4 7 0
0 3 -2
1 2`,`0 3 -2
-4 7 0`,"neg"],["Only zeros",`2 3
0 0 0
0 0 0
1 2`,`0 0 0
0 0 0`,"zero"],["A row and a column of zeros",`2 3
5 0 -2
0 0 0
1 2`,`0 0 0
5 0 -2`,"zero"],["A single zero",`1 1
0
1 1`,"0","zero"],["Everything on one line","2 3 1 2 3 4 5 6 1 2",`4 5 6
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
1 2 3`,"layout"],["The same numbers, written in unusual ways",`+2 003
+01 +2 003
+04 +5 6
1 2`,`4 5 6
1 2 3`,"odd"],["Text where a number should be",`2 3
1 2 3
4 5 6
1 x`,0,"bad"],["Almost a number",`2 3
1 2 3
3.5 5 6
1 2`,0,"bad"],["A number just below the limits",`2 3
-10001 2 3
4 5 6
1 2`,0,"out"],["A number just above the limits",`2 3
1 2 3
4 5 10001
1 2`,0,"out"],["p is just below its limits",`2 3
1 2 3
4 5 6
0 2`,0,"out"],["q is just above its limits",`2 3
1 2 3
4 5 6
1 3`,0,"out"],["p is negative",`2 3
1 2 3
4 5 6
-3 2`,0,"out"],["q is 0",`2 3
1 2 3
4 5 6
1 0`,0,"out"],["q is negative",`2 3
1 2 3
4 5 6
1 -3`,0,"out"],["A matrix without rows",`0 3
1 2`,0,"out"],["A matrix without columns",`3 0
1 2`,0,"out"],["A negative number of rows",`-2 3
1 2`,0,"out"],["A negative number of columns",`3 -2
1 2`,0,"out"],["One row more than the limits allow",`101 1
⟦i,101,1,9,385,1⟧
1 2`,0,"out"],["One column more than the limits allow",`1 101
⟦i,101,1,9,385⟧
1 2`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`2 3
1 2 3
4 5
1 2`,0,"miss"],["The last line is missing",`2 3
1 2 3
4 5 6`,0,"miss"],["A number with 31 digits",`2 3
1 2 3
4 5 6
1 1000000000000000000000000000000`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000 3
1 2 3
4 5 6
1 2`,0,"over"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,385,{n}⟧
1 {n}`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTE2LjEsMzkzLjAsMzAxLjBbOiJ5cCIsXTAxMzA0LDA2MTAxLDU4NTJbOiJzcGV0cyIsIi5zcGV0cyBuILfCIG0gc2VrYXQgeGlydGFtIGVodCBnbml0bmlyUCAuc3dvciBzdGkgb3Qgc2VjbmVyZWZlciBzZGxvaCB5bG5vIHRzaWwgZWh0IDpwZXRzIGVubyBzZWthdCBmbGVzdGkgZWduYWhjeGUgZWhUIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKW4gt8IgbShPIjoiZW1pdCIsIm5cKXdvcioodG5pcnAgICAgblw6YSBuaSB3b3Igcm9mblxdMSAtIHBbYSAsXTEgLSBxW2EgPSBdMSAtIHFbYSAsXTEgLSBwW2FuXG5cXSltKGVnbmFyIG5pIGkgcm9mIF1uICogKTEgKyBpKDpuICogaVtzbXVuWyA9IGFuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6NCoqMDEgPiApc211bih4YW0gcm8gNCoqMDEtIDwgKXNtdW4obmltIGZpblwpIlxlZ25hciBmbyB0dW8gc2kgcSBybyBwICxuICxtIlwocm9yckVldWxhViBlc2lhciAgICBuXDopbSA9PCBxID08IDEgZG5hIG0gPTwgcCA9PCAxIGRuYSAwMDEgPTwgbiA9PCAxIGRuYSAwMDEgPTwgbSA9PCAxKCB0b24gZmluXCldNCArIG4gKiBtOjIgKyBuICogbVthdGFkICx0bmkocGFtID0gcSAscG5cKSldMiArIG4gKiBtOjJbYXRhZCAsdG5pKHBhbSh0c2lsID0gc211bm5cKV0xW2F0YWQodG5pICwpXTBbYXRhZCh0bmkgPSBuICxtblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwidHNpbCBlaHQgZm8gc3dvciBvd3QgZWduYWhjeEUiOiJ0IntbOiJ0c2lsIns="},393:{x:"Swap columns p and q. Equal indices leave the matrix unchanged.",in:"One integer matrix A. Next line gives column indices p, q.",out:"Print the resulting matrix.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴. 1 ≤ p, q ≤ n.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
p, q = map(int, data[m * n + 2:m * n + 4])
if not (1 <= m <= 100 and 1 <= n <= 100 and 1 <= p <= n and 1 <= q <= n):
    raise ValueError("m, n, p or q is out of range")
if min(nums) < -10**4 or max(nums) > 10**4:
    raise ValueError("a number is out of range")
a = [nums[i * n:(i + 1) * n] for i in range(m)]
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
-8`,"one"],["Negative values, zeros and positive values",`2 3
-4 7 0
0 3 -2
1 3`,`0 7 -4
-2 3 0`,"neg"],["Only zeros",`2 3
0 0 0
0 0 0
1 3`,`0 0 0
0 0 0`,"zero"],["A row and a column of zeros",`2 3
5 0 -2
0 0 0
1 3`,`-2 0 5
0 0 0`,"zero"],["A single zero",`1 1
0
1 1`,"0","zero"],["Everything on one line","2 3 1 2 3 4 5 6 1 3",`3 2 1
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
6 5 4`,"layout"],["The same numbers, written in unusual ways",`+2 003
+01 +2 003
+04 +5 6
1 3`,`3 2 1
6 5 4`,"odd"],["Text where a number should be",`2 3
1 2 3
4 5 6
1 two`,0,"bad"],["Almost a number",`2 3
1 2 3
1O 5 6
1 3`,0,"bad"],["A number just below the limits",`2 3
-10001 2 3
4 5 6
1 3`,0,"out"],["A number just above the limits",`2 3
1 2 3
4 5 10001
1 3`,0,"out"],["p is just below its limits",`2 3
1 2 3
4 5 6
0 3`,0,"out"],["q is just above its limits",`2 3
1 2 3
4 5 6
1 4`,0,"out"],["p is negative",`2 3
1 2 3
4 5 6
-3 3`,0,"out"],["q is 0",`2 3
1 2 3
4 5 6
1 0`,0,"out"],["q is negative",`2 3
1 2 3
4 5 6
1 -3`,0,"out"],["A matrix without rows",`0 3
1 3`,0,"out"],["A matrix without columns",`3 0
1 3`,0,"out"],["A negative number of rows",`-2 3
1 3`,0,"out"],["A negative number of columns",`3 -2
1 3`,0,"out"],["One row more than the limits allow",`101 1
⟦i,101,1,9,386,1⟧
1 3`,0,"out"],["One column more than the limits allow",`1 101
⟦i,101,1,9,386⟧
1 3`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`2 3
1 2 3
4 5
1 3`,0,"miss"],["The last line is missing",`2 3
1 2 3
4 5 6`,0,"miss"],["A number with 31 digits",`2 3
1 2 3
4 5 6
1 1000000000000000000000000000000`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000 3
1 2 3
4 5 6
1 3`,0,"over"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,386,{n}⟧
1 {n}`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTguMSw3MDQuMCw3MDEuMFs6InlwIixdOTA0MDQsOTAyMDEsOTA2Mls6InNwZXRzIiwiLnNyZWJtdW4gd2VmIGEgeWxubyBzcGVlayB0aSAseGlydGFtIGVodCBzZWRpc2VCIC5zcGV0cyBuILfCIG0gc2VrYXQgeGlydGFtIGVodCBnbml0bmlyUCAuc3dvciBtIGVodCBmbyBoY2FlIHJvZiBlZ25haGN4ZSBlbk8iOiJ5aHciLCIpMShPIjoiZWNhcHMiLCIpbiC3wiBtKE8iOiJlbWl0Iiwiblwpd29yKih0bmlycCAgICBuXF0xIC0gcFt3b3IgLF0xIC0gcVt3b3IgPSBdMSAtIHFbd29yICxdMSAtIHBbd29yICAgIG5cOmEgbmkgd29yIHJvZm5cblxdKW0oZWduYXIgbmkgaSByb2YgXW4gKiApMSArIGkoOm4gKiBpW3NtdW5bID0gYW5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDo0KiowMSA+IClzbXVuKHhhbSBybyA0KiowMS0gPCApc211bihuaW0gZmluXCkiXGVnbmFyIGZvIHR1byBzaSBxIHJvIHAgLG4gLG0iXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiluID08IHEgPTwgMSBkbmEgbiA9PCBwID08IDEgZG5hIDAwMSA9PCBuID08IDEgZG5hIDAwMSA9PCBtID08IDEoIHRvbiBmaW5cKV00ICsgbiAqIG06MiArIG4gKiBtW2F0YWQgLHRuaShwYW0gPSBxICxwblwpKV0yICsgbiAqIG06MlthdGFkICx0bmkocGFtKHRzaWwgPSBzbXVublwpXTFbYXRhZCh0bmkgLCldMFthdGFkKHRuaSA9IG4gLG1uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJ3b3IgaGNhZSBuaSBzZWlydG5lIG93dCBlZ25haGN4RSI6InQie1s6InRzaWwiew=="},394:{x:"Move all rows one step down with wraparound.",in:"One integer matrix A.",out:"Print the resulting matrix.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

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
1`,"one"],["Negative values, zeros and positive values",`2 3
-4 7 0
0 3 -2`,`0 3 -2
-4 7 0`,"neg"],["Only zeros",`2 3
0 0 0
0 0 0`,`0 0 0
0 0 0`,"zero"],["A row and a column of zeros",`2 3
5 0 -2
0 0 0`,`0 0 0
5 0 -2`,"zero"],["A single zero",`1 1
0`,"0","zero"],["Everything on one line","3 2 1 2 3 4 5 6",`5 6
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
3 4`,"layout"],["The same numbers, written in unusual ways",`+3 002
+01 +2
003 +04
+5 6`,`5 6
1 2
3 4`,"odd"],["Text where a number should be",`3 2
1 2
3 4
5 hello`,0,"bad"],["Almost a number",`3 2
1 2
--4 4
5 6`,0,"bad"],["A number just below the limits",`3 2
-10001 2
3 4
5 6`,0,"out"],["A number just above the limits",`3 2
1 2
3 4
5 10001`,0,"out"],["A matrix without rows","0 3",0,"out"],["A matrix without columns","3 0",0,"out"],["A negative number of rows","-2 3",0,"out"],["A negative number of columns","3 -2",0,"out"],["One row more than the limits allow",`101 1
⟦i,101,1,9,387,1⟧`,0,"out"],["One column more than the limits allow",`1 101
⟦i,101,1,9,387⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3 2
1 2
3 4
5`,0,"miss"],["A number with 31 digits",`3 2
1 2
3 4
5 -1000000000000000000000000000000`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000 2
1 2
3 4
5 6`,0,"over"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,387,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTg2LjEsNTA0LjAsMjAxLjBbOiJ5cCIsXTkwMzA0LDk1MTAxLDQ4NTJbOiJzcGV0cyIsIi5zcGV0cyBuILfCIG0gc2VrYXQgeGlydGFtIGVodCBnbml0bmlyUCAubWVodCBmbyBtICxldm9tIHN3b3IgZWh0IG90IHNlY25lcmVmZXIgeWxuTyI6InlodyIsIiltKE8iOiJlY2FwcyIsIiluILfCIG0oTyI6ImVtaXQiLCJuXCl3b3IqKHRuaXJwICAgIG5cOmEgbmkgd29yIHJvZm5cdHNyaWYgc2Vtb2Mgd29yIHRzYWwgZWh0ICMgICAgICAgICAgXTEtOlthICsgXV0xLVthWyA9IGFuXG5cXSltKGVnbmFyIG5pIGkgcm9mIF1uICogKTEgKyBpKDpuICogaVtzbXVuWyA9IGFuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6NCoqMDEgPiApc211bih4YW0gcm8gNCoqMDEtIDwgKXNtdW4obmltIGZpblwpIlxnbm9ydyBzaSBlemlzIGVodCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KW4gKiBtID09IClzbXVuKG5lbCBkbmEgMDAxID08IG4gPTwgMSBkbmEgMDAxID08IG0gPTwgMSggdG9uIGZpblwpKV0yICsgbiAqIG06MlthdGFkICx0bmkocGFtKHRzaWwgPSBzbXVublwpXTFbYXRhZCh0bmkgLCldMFthdGFkKHRuaSA9IG4gLG1uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJzd29yIGZvIHRzaWwgZWh0IHR1QyI6InQie1s6InRzaWwiew=="},395:{x:"Move all rows one step up with wraparound.",in:"One integer matrix A.",out:"Print the resulting matrix.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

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
2`,"one"],["Negative values, zeros and positive values",`2 3
-4 7 0
0 3 -2`,`0 3 -2
-4 7 0`,"neg"],["Only zeros",`2 3
0 0 0
0 0 0`,`0 0 0
0 0 0`,"zero"],["A row and a column of zeros",`2 3
5 0 -2
0 0 0`,`0 0 0
5 0 -2`,"zero"],["A single zero",`1 1
0`,"0","zero"],["Everything on one line","3 2 1 2 3 4 5 6",`3 4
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
1 2`,"layout"],["The same numbers, written in unusual ways",`+3 002
+01 +2
003 +04
+5 6`,`3 4
5 6
1 2`,"odd"],["Text where a number should be",`3 2
1 2
3 4
5 ?`,0,"bad"],["Almost a number",`3 2
1 2
5a 4
5 6`,0,"bad"],["A number just below the limits",`3 2
-10001 2
3 4
5 6`,0,"out"],["A number just above the limits",`3 2
1 2
3 4
5 10001`,0,"out"],["A matrix without rows","0 3",0,"out"],["A matrix without columns","3 0",0,"out"],["A negative number of rows","-2 3",0,"out"],["A negative number of columns","3 -2",0,"out"],["One row more than the limits allow",`101 1
⟦i,101,1,9,388,1⟧`,0,"out"],["One column more than the limits allow",`1 101
⟦i,101,1,9,388⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3 2
1 2
3 4
5`,0,"miss"],["A number with 31 digits",`3 2
1 2
3 4
5 1000000000000000000000000000000`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000 2
1 2
3 4
5 6`,0,"over"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,388,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTcuMSwyMTQuMCwyMDEuMFs6InlwIixdOTAzMDQsOTUxMDEsNDg1Mls6InNwZXRzIiwiLnNwZXRzIG4gt8IgbSBzZWthdCB4aXJ0YW0gZWh0IGduaXRuaXJQIC5tZWh0IGZvIG0gLGV2b20gc3dvciBlaHQgb3Qgc2VjbmVyZWZlciB5bG5PIjoieWh3IiwiKW0oTyI6ImVjYXBzIiwiKW4gt8IgbShPIjoiZW1pdCIsIm5cKXdvcioodG5pcnAgICAgblw6YSBuaSB3b3Igcm9mblx0c2FsIHNlbW9jIHdvciB0c3JpZiBlaHQgIyAgICAgICAgICAgXV0wW2FbICsgXToxW2EgPSBhblxuXF0pbShlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgPSBhblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjQqKjAxID4gKXNtdW4oeGFtIHJvIDQqKjAxLSA8IClzbXVuKG5pbSBmaW5cKSJcZ25vcncgc2kgZXppcyBlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiluICogbSA9PSApc211bihuZWwgZG5hIDAwMSA9PCBuID08IDEgZG5hIDAwMSA9PCBtID08IDEoIHRvbiBmaW5cKSldMiArIG4gKiBtOjJbYXRhZCAsdG5pKHBhbSh0c2lsID0gc211bm5cKV0xW2F0YWQodG5pICwpXTBbYXRhZCh0bmkgPSBuICxtblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwic3dvciBmbyB0c2lsIGVodCB0dUMiOiJ0IntbOiJ0c2lsIns="},396:{x:"Move all columns one step left with wraparound.",in:"One integer matrix A.",out:"Print the resulting matrix.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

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
-8`,"one"],["Negative values, zeros and positive values",`2 3
-4 7 0
0 3 -2`,`7 0 -4
3 -2 0`,"neg"],["Only zeros",`2 3
0 0 0
0 0 0`,`0 0 0
0 0 0`,"zero"],["A row and a column of zeros",`2 3
5 0 -2
0 0 0`,`0 -2 5
0 0 0`,"zero"],["A single zero",`1 1
0`,"0","zero"],["Everything on one line","3 2 1 2 3 4 5 6",`2 1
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
6 5`,"layout"],["The same numbers, written in unusual ways",`+3 002
+01 +2
003 +04
+5 6`,`2 1
4 3
6 5`,"odd"],["Text where a number should be",`3 2
1 2
3 4
5 five`,0,"bad"],["Almost a number",`3 2
1 2
2.0 4
5 6`,0,"bad"],["A number just below the limits",`3 2
-10001 2
3 4
5 6`,0,"out"],["A number just above the limits",`3 2
1 2
3 4
5 10001`,0,"out"],["A matrix without rows","0 3",0,"out"],["A matrix without columns","3 0",0,"out"],["A negative number of rows","-2 3",0,"out"],["A negative number of columns","3 -2",0,"out"],["One row more than the limits allow",`101 1
⟦i,101,1,9,389,1⟧`,0,"out"],["One column more than the limits allow",`1 101
⟦i,101,1,9,389⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3 2
1 2
3 4
5`,0,"miss"],["A number with 31 digits",`3 2
1 2
3 4
5 -1000000000000000000000000000000`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000 2
1 2
3 4
5 6`,0,"over"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,389,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTcwLjIsNzM0LjAsNzAxLjBbOiJ5cCIsXTgwMjA0LDgwMTAxLDg1NTJbOiJzcGV0cyIsIi5lbWl0IGEgdGEgd29yIGVubyBzZWlwb2MgdEkgLmhjYWUgcm9mIHNub2l0YXJlcG8gZm8gcmVibXVuIGRleGlmIGEgaHRpdyAsZWNubyBzbGxlYyBuILfCIG0gZWh0IGZvIGhjYWUgc3Rpc2l2IHRJIjoieWh3IiwiKW4oTyI6ImVjYXBzIiwiKW4gt8IgbShPIjoiZW1pdCIsIm5cKV0wW3dvciAsXToxW3dvcioodG5pcnAgICAgblw6YSBuaSB3b3Igcm9mblxuXF0pbShlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgPSBhblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjQqKjAxID4gKXNtdW4oeGFtIHJvIDQqKjAxLSA8IClzbXVuKG5pbSBmaW5cKSJcZ25vcncgc2kgZXppcyBlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiluICogbSA9PSApc211bihuZWwgZG5hIDAwMSA9PCBuID08IDEgZG5hIDAwMSA9PCBtID08IDEoIHRvbiBmaW5cKSldMiArIG4gKiBtOjJbYXRhZCAsdG5pKHBhbSh0c2lsID0gc211bm5cKV0xW2F0YWQodG5pICwpXTBbYXRhZCh0bmkgPSBuICxtblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwid29yIGhjYWUgdHVDIjoidCJ7WzoidHNpbCJ7"},397:{x:"Move all columns one step right with wraparound.",in:"One integer matrix A.",out:"Print the resulting matrix.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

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
-8`,"one"],["Negative values, zeros and positive values",`2 3
-4 7 0
0 3 -2`,`0 -4 7
-2 0 3`,"neg"],["Only zeros",`2 3
0 0 0
0 0 0`,`0 0 0
0 0 0`,"zero"],["A row and a column of zeros",`2 3
5 0 -2
0 0 0`,`-2 5 0
0 0 0`,"zero"],["A single zero",`1 1
0`,"0","zero"],["Everything on one line","3 2 1 2 3 4 5 6",`2 1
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
6 5`,"layout"],["The same numbers, written in unusual ways",`+3 002
+01 +2
003 +04
+5 6`,`2 1
4 3
6 5`,"odd"],["Text where a number should be",`3 2
1 2
3 4
5 abc`,0,"bad"],["Almost a number",`3 2
1 2
12x 4
5 6`,0,"bad"],["A number just below the limits",`3 2
-10001 2
3 4
5 6`,0,"out"],["A number just above the limits",`3 2
1 2
3 4
5 10001`,0,"out"],["A matrix without rows","0 3",0,"out"],["A matrix without columns","3 0",0,"out"],["A negative number of rows","-2 3",0,"out"],["A negative number of columns","3 -2",0,"out"],["One row more than the limits allow",`101 1
⟦i,101,1,9,390,1⟧`,0,"out"],["One column more than the limits allow",`1 101
⟦i,101,1,9,390⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3 2
1 2
3 4
5`,0,"miss"],["A number with 31 digits",`3 2
1 2
3 4
5 1000000000000000000000000000000`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000 2
1 2
3 4
5 6`,0,"over"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,390,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTguMSwzMzQuMCwxMS4wWzoieXAiLF04MDIwNCw4MDEwMSw4NTUyWzoic3BldHMiLCIuZW1pdCBhIHRhIHdvciBlbm8gc2VpcG9jIHRJIC5oY2FlIHJvZiBzbm9pdGFyZXBvIGZvIHJlYm11biBkZXhpZiBhIGh0aXcgLGVjbm8gc2xsZWMgbiC3wiBtIGVodCBmbyBoY2FlIHN0aXNpdiB0SSI6InlodyIsIiluKE8iOiJlY2FwcyIsIiluILfCIG0oTyI6ImVtaXQiLCJuXCldMS06W3dvciogLF0xLVt3b3IodG5pcnAgICAgblw6YSBuaSB3b3Igcm9mblxuXF0pbShlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgPSBhblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjQqKjAxID4gKXNtdW4oeGFtIHJvIDQqKjAxLSA8IClzbXVuKG5pbSBmaW5cKSJcZ25vcncgc2kgZXppcyBlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiluICogbSA9PSApc211bihuZWwgZG5hIDAwMSA9PCBuID08IDEgZG5hIDAwMSA9PCBtID08IDEoIHRvbiBmaW5cKSldMiArIG4gKiBtOjJbYXRhZCAsdG5pKHBhbSh0c2lsID0gc211bm5cKV0xW2F0YWQodG5pICwpXTBbYXRhZCh0bmkgPSBuICxtblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwid29yIGhjYWUgdHVDIjoidCJ7WzoidHNpbCJ7"},398:{x:"Shift the border one place clockwise. Leave interior cells fixed.",in:"One integer matrix A.",out:"Print the resulting matrix.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
if not (1 <= m <= 100 and 1 <= n <= 100 and len(nums) == m * n):
    raise ValueError("the size is wrong")
if min(nums) < -10**4 or max(nums) > 10**4:
    raise ValueError("a number is out of range")
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,t:[["A single cell belongs to one row and one column",`1 1
0`,"0","zero"],["Only one row, with no cells above or below",`1 3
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
1`,"one"],["Negative values, zeros and positive values",`2 3
-4 7 0
0 3 -2`,`0 -4 7
3 -2 0`,"neg"],["Only zeros",`2 3
0 0 0
0 0 0`,`0 0 0
0 0 0`,"zero"],["A row and a column of zeros",`2 3
5 0 -2
0 0 0`,`0 5 0
0 0 -2`,"zero"],["Everything on one line","3 3 1 2 3 4 5 6 7 8 9",`4 1 2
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
8 9 6`,"layout"],["The same numbers, written in unusual ways",`+3 003
+01 +2 003
+04 +5 6
7 8 9`,`4 1 2
7 5 3
8 9 6`,"odd"],["Text where a number should be",`3 3
1 2 3
4 5 6
7 8 x`,0,"bad"],["Almost a number",`3 3
1 2 3
3.5 5 6
7 8 9`,0,"bad"],["A number just below the limits",`3 3
-10001 2 3
4 5 6
7 8 9`,0,"out"],["A number just above the limits",`3 3
1 2 3
4 5 6
7 8 10001`,0,"out"],["A matrix without rows","0 3",0,"out"],["A matrix without columns","3 0",0,"out"],["A negative number of rows","-2 3",0,"out"],["A negative number of columns","3 -2",0,"out"],["One row more than the limits allow",`101 1
⟦i,101,1,9,391,1⟧`,0,"out"],["One column more than the limits allow",`1 101
⟦i,101,1,9,391⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3 3
1 2 3
4 5 6
7 8`,0,"miss"],["A number with 31 digits",`3 3
1 2 3
4 5 6
7 8 -1000000000000000000000000000000`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000 3
1 2 3
4 5 6
7 8 9`,0,"over"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,391,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTQ4LjEsMzM0LjAsODExLjBbOiJ5cCIsXTAwOTE0LDA1OTAxLDU3OTJbOiJzcGV0cyIsIi5yZWRyb2IgZWh0IGRsb2ggc3RzaWwgb3d0IGVoVCAuc3BldHMgbiC3wiBtIGVrYXQgeGlydGFtIGVodCBnbml0bmlycCBkbmEgZ25pZGFlUiAuZWNubyBzZXZvbSBoY2FlIGRuYSAsc2xsZWMgNCCSiOIgKW4gKyBtKDIgc2FoIHJlZHJvYiBlaFQiOiJ5aHciLCIpbiArIG0oTyI6ImVjYXBzIiwiKW4gt8IgbShPIjoiZW1pdCIsIm5cKXdvcioodG5pcnAgICAgblw6YSBuaSB3b3Igcm9mblx2ID0gXWpbXWlbYSAgICBuXDopc2V1bGF2ICxyZWRyb2IocGl6IG5pIHYgLClqICxpKCByb2ZuXHJlaHRydWYgZWNhbHAgZW5vIHNlb2cgZXVsYXYgaGNhZSAjICAgIF0xLTpbc2V1bGF2ICsgXV0xLVtzZXVsYXZbID0gc2V1bGF2blxdcmVkcm9iIG5pIGogLGkgcm9mIF1qW11pW2FbID0gc2V1bGF2blxuXF0pMS0gLDAgLDIgLSBtKGVnbmFyIG5pIGkgcm9mICkwICxpKFsgPSsgcmVkcm9iICAgIG5cOjEgPiBuIGZpblxdKTEtICwxLSAsMiAtIG4oZWduYXIgbmkgaiByb2YgKWogLDEgLSBtKFsgPSsgcmVkcm9iICAgIG5cOjEgPiBtIGZpblxdKW0gLDEoZWduYXIgbmkgaSByb2YgKTEgLSBuICxpKFsgKyBdKW4oZWduYXIgbmkgaiByb2YgKWogLDAoWyA9IHJlZHJvYm5cLnJlbnJvYyB0ZmVsIHBvdCBlaHQgbW9yZiAscmVkcm8gZXNpd2tjb2xjIG5pIHNsbGVjIHJlZHJvYiBlaFQgI25cblxdKW0oZWduYXIgbmkgaSByb2YgXW4gKiApMSArIGkoOm4gKiBpW3NtdW5bID0gYW5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDo0KiowMSA+IClzbXVuKHhhbSBybyA0KiowMS0gPCApc211bihuaW0gZmluXCkiXGdub3J3IHNpIGV6aXMgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiAqIG0gPT0gKXNtdW4obmVsIGRuYSAwMDEgPTwgbiA9PCAxIGRuYSAwMDEgPTwgbSA9PCAxKCB0b24gZmluXCkpXTIgKyBuICogbToyW2F0YWQgLHRuaShwYW0odHNpbCA9IHNtdW5uXCldMVthdGFkKHRuaSAsKV0wW2F0YWQodG5pID0gbiAsbW5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInJlZHJvIG5pIHNsbGVjIHJlZHJvYiBlaHQgdHNpTCI6InQie1s6InRzaWwiew=="},399:{x:"Shift the border one place counterclockwise. Leave interior cells fixed.",in:"One integer matrix A.",out:"Print the resulting matrix.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
if not (1 <= m <= 100 and 1 <= n <= 100 and len(nums) == m * n):
    raise ValueError("the size is wrong")
if min(nums) < -10**4 or max(nums) > 10**4:
    raise ValueError("a number is out of range")
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,t:[["A single cell belongs to one row and one column",`1 1
0`,"0","zero"],["Only one row, with no cells above or below",`1 3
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
2`,"one"],["Negative values, zeros and positive values",`2 3
-4 7 0
0 3 -2`,`7 0 -2
-4 0 3`,"neg"],["Only zeros",`2 3
0 0 0
0 0 0`,`0 0 0
0 0 0`,"zero"],["A row and a column of zeros",`2 3
5 0 -2
0 0 0`,`0 -2 0
5 0 0`,"zero"],["Everything on one line","3 3 1 2 3 4 5 6 7 8 9",`2 3 6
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
4 7 8`,"layout"],["The same numbers, written in unusual ways",`+3 003
+01 +2 003
+04 +5 6
7 8 9`,`2 3 6
1 5 9
4 7 8`,"odd"],["Text where a number should be",`3 3
1 2 3
4 5 6
7 8 two`,0,"bad"],["Almost a number",`3 3
1 2 3
1O 5 6
7 8 9`,0,"bad"],["A number just below the limits",`3 3
-10001 2 3
4 5 6
7 8 9`,0,"out"],["A number just above the limits",`3 3
1 2 3
4 5 6
7 8 10001`,0,"out"],["A matrix without rows","0 3",0,"out"],["A matrix without columns","3 0",0,"out"],["A negative number of rows","-2 3",0,"out"],["A negative number of columns","3 -2",0,"out"],["One row more than the limits allow",`101 1
⟦i,101,1,9,392,1⟧`,0,"out"],["One column more than the limits allow",`1 101
⟦i,101,1,9,392⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3 3
1 2 3
4 5 6
7 8`,0,"miss"],["A number with 31 digits",`3 3
1 2 3
4 5 6
7 8 1000000000000000000000000000000`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000 3
1 2 3
4 5 6
7 8 9`,0,"over"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,392,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTcwLjIsMzQ0LjAsODExLjBbOiJ5cCIsXTAwOTE0LDA1OTAxLDU3OTJbOiJzcGV0cyIsIi5yZWRyb2IgZWh0IGRsb2ggc3RzaWwgb3d0IGVoVCAuc3BldHMgbiC3wiBtIGVrYXQgeGlydGFtIGVodCBnbml0bmlycCBkbmEgZ25pZGFlUiAuZWNubyBzZXZvbSBoY2FlIGRuYSAsc2xsZWMgNCCSiOIgKW4gKyBtKDIgc2FoIHJlZHJvYiBlaFQiOiJ5aHciLCIpbiArIG0oTyI6ImVjYXBzIiwiKW4gt8IgbShPIjoiZW1pdCIsIm5cKXdvcioodG5pcnAgICAgblw6YSBuaSB3b3Igcm9mblx2ID0gXWpbXWlbYSAgICBuXDopc2V1bGF2ICxyZWRyb2IocGl6IG5pIHYgLClqICxpKCByb2ZuXGtjYWIgZWNhbHAgZW5vIHNlb2cgZXVsYXYgaGNhZSAjICAgICAgXV0wW3NldWxhdlsgKyBdOjFbc2V1bGF2ID0gc2V1bGF2blxdcmVkcm9iIG5pIGogLGkgcm9mIF1qW11pW2FbID0gc2V1bGF2blxuXF0pMS0gLDAgLDIgLSBtKGVnbmFyIG5pIGkgcm9mICkwICxpKFsgPSsgcmVkcm9iICAgIG5cOjEgPiBuIGZpblxdKTEtICwxLSAsMiAtIG4oZWduYXIgbmkgaiByb2YgKWogLDEgLSBtKFsgPSsgcmVkcm9iICAgIG5cOjEgPiBtIGZpblxdKW0gLDEoZWduYXIgbmkgaSByb2YgKTEgLSBuICxpKFsgKyBdKW4oZWduYXIgbmkgaiByb2YgKWogLDAoWyA9IHJlZHJvYm5cLnJlbnJvYyB0ZmVsIHBvdCBlaHQgbW9yZiAscmVkcm8gZXNpd2tjb2xjIG5pIHNsbGVjIHJlZHJvYiBlaFQgI25cblxdKW0oZWduYXIgbmkgaSByb2YgXW4gKiApMSArIGkoOm4gKiBpW3NtdW5bID0gYW5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDo0KiowMSA+IClzbXVuKHhhbSBybyA0KiowMS0gPCApc211bihuaW0gZmluXCkiXGdub3J3IHNpIGV6aXMgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiAqIG0gPT0gKXNtdW4obmVsIGRuYSAwMDEgPTwgbiA9PCAxIGRuYSAwMDEgPTwgbSA9PCAxKCB0b24gZmluXCkpXTIgKyBuICogbToyW2F0YWQgLHRuaShwYW0odHNpbCA9IHNtdW5uXCldMVthdGFkKHRuaSAsKV0wW2F0YWQodG5pID0gbiAsbW5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInJlZHJvIG5pIHNsbGVjIHJlZHJvYiBlaHQgdHNpTCI6InQie1s6InRzaWwiew=="},400:{x:"Delete row k.",in:"One integer matrix A. Next line gives row index k.",out:"Print the resulting matrix. Print `EMPTY` if no cells remain.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴. 1 ≤ k ≤ m.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
k = int(data[m * n + 2])
if not (1 <= m <= 100 and 1 <= n <= 100 and 1 <= k <= m):
    raise ValueError("m, n or k is out of range")
if min(nums) < -10**4 or max(nums) > 10**4:
    raise ValueError("a number is out of range")
a = [nums[i * n:(i + 1) * n] for i in range(m)]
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
1`,"one"],["Negative values, zeros and positive values",`2 3
-4 7 0
0 3 -2
1`,"0 3 -2","neg"],["Only zeros",`2 3
0 0 0
0 0 0
2`,"0 0 0","zero"],["A row and a column of zeros",`2 3
5 0 -2
0 0 0
2`,"5 0 -2","zero"],["A single zero",`1 1
0
1`,"EMPTY","zero"],["Everything on one line","2 3 1 2 3 4 5 6 2","1 2 3","layout"],["One value on each line",`2
3
1
2
3
4
5
6
2`,"1 2 3","layout"],["The same numbers, written in unusual ways",`+2 003
+01 +2 003
+04 +5 6
2`,"1 2 3","odd"],["Text where a number should be",`2 3
1 2 3
4 5 6
hello`,0,"bad"],["Almost a number",`2 3
1 2 --4
4 5 6
2`,0,"bad"],["A number just below the limits",`2 3
-10001 2 3
4 5 6
2`,0,"out"],["A number just above the limits",`2 3
1 2 3
4 5 10001
2`,0,"out"],["k is just below its limits",`2 3
1 2 3
4 5 6
0`,0,"out"],["k is just above its limits",`2 3
1 2 3
4 5 6
3`,0,"out"],["k is negative",`2 3
1 2 3
4 5 6
-3`,0,"out"],["A matrix without rows",`0 3
2`,0,"out"],["A matrix without columns",`3 0
2`,0,"out"],["A negative number of rows",`-2 3
2`,0,"out"],["A negative number of columns",`3 -2
2`,0,"out"],["One row more than the limits allow",`101 1
⟦i,101,1,9,393,1⟧
2`,0,"out"],["One column more than the limits allow",`1 101
⟦i,101,1,9,393⟧
2`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`2 3
1 2 3
4 5
2`,0,"miss"],["The last line is missing",`2 3
1 2 3
4 5 6`,0,"miss"],["A number with 31 digits",`2 3
1 2 3
4 5 6
1000000000000000000000000000000`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000 3
1 2 3
4 5 6
2`,0,"over"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,393,{n}⟧
{h}`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTQ4LjEsNC4wLDQ4OTAuMFs6InlwIixdOTAyMDQsOTAxMDEsOTU1Mls6InNwZXRzIiwiLnNwZXRzIG4gt8IgbSB0c29tIHRhIHNla2F0IHRzZXIgZWh0IGduaXRuaXJQIC5zd29yIG90IHNlY25lcmVmZXIgMSCSiOIgbSB0c29tIHRhIHNldm9tIGduaXRlbGVEIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKW4gt8IgbShPIjoiZW1pdCIsIm5cKXdvcioodG5pcnAgICAgblw6YSBuaSB3b3Igcm9mblwpIlxZVFBNRSJcKHRuaXJwICAgIG5cOmEgdG9uIGZpblwxIC0gayB4ZWRuaSBzaSBrIHdvciAjICAgICAgICAgICAgICAgICBdMSAtIGtbYSBsZWRuXG5cXSltKGVnbmFyIG5pIGkgcm9mIF1uICogKTEgKyBpKDpuICogaVtzbXVuWyA9IGFuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6NCoqMDEgPiApc211bih4YW0gcm8gNCoqMDEtIDwgKXNtdW4obmltIGZpblwpIlxlZ25hciBmbyB0dW8gc2kgayBybyBuICxtIlwocm9yckVldWxhViBlc2lhciAgICBuXDopbSA9PCBrID08IDEgZG5hIDAwMSA9PCBuID08IDEgZG5hIDAwMSA9PCBtID08IDEoIHRvbiBmaW5cKV0yICsgbiAqIG1bYXRhZCh0bmkgPSBrblwpKV0yICsgbiAqIG06MlthdGFkICx0bmkocGFtKHRzaWwgPSBzbXVublwpXTFbYXRhZCh0bmkgLCldMFthdGFkKHRuaSA9IG4gLG1uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJ0c2lsIGVodCBmbyB3b3IgZW5vIGV0ZWxlRCI6InQie1s6InRzaWwiew=="},401:{x:"Delete column k.",in:"One integer matrix A. Next line gives column index k.",out:"Print the resulting matrix. Print `EMPTY` if no cells remain.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴. 1 ≤ k ≤ n.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
k = int(data[m * n + 2])
if not (1 <= m <= 100 and 1 <= n <= 100 and 1 <= k <= n):
    raise ValueError("m, n or k is out of range")
if min(nums) < -10**4 or max(nums) > 10**4:
    raise ValueError("a number is out of range")
a = [nums[i * n:(i + 1) * n] for i in range(m)]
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
1`,"EMPTY","one"],["Negative values, zeros and positive values",`2 3
-4 7 0
0 3 -2
1`,`7 0
3 -2`,"neg"],["Only zeros",`2 3
0 0 0
0 0 0
2`,`0 0
0 0`,"zero"],["A row and a column of zeros",`2 3
5 0 -2
0 0 0
2`,`5 -2
0 0`,"zero"],["A single zero",`1 1
0
1`,"EMPTY","zero"],["Everything on one line","2 3 1 2 3 4 5 6 2",`1 3
4 6`,"layout"],["One value on each line",`2
3
1
2
3
4
5
6
2`,`1 3
4 6`,"layout"],["The same numbers, written in unusual ways",`+2 003
+01 +2 003
+04 +5 6
2`,`1 3
4 6`,"odd"],["Text where a number should be",`2 3
1 2 3
4 5 6
?`,0,"bad"],["Almost a number",`2 3
1 2 5a
4 5 6
2`,0,"bad"],["A number just below the limits",`2 3
-10001 2 3
4 5 6
2`,0,"out"],["A number just above the limits",`2 3
1 2 3
4 5 10001
2`,0,"out"],["k is just below its limits",`2 3
1 2 3
4 5 6
0`,0,"out"],["k is just above its limits",`2 3
1 2 3
4 5 6
4`,0,"out"],["k is negative",`2 3
1 2 3
4 5 6
-3`,0,"out"],["A matrix without rows",`0 3
2`,0,"out"],["A matrix without columns",`3 0
2`,0,"out"],["A negative number of rows",`-2 3
2`,0,"out"],["A negative number of columns",`3 -2
2`,0,"out"],["One row more than the limits allow",`101 1
⟦i,101,1,9,394,1⟧
2`,0,"out"],["One column more than the limits allow",`1 101
⟦i,101,1,9,394⟧
2`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`2 3
1 2 3
4 5
2`,0,"miss"],["The last line is missing",`2 3
1 2 3
4 5 6`,0,"miss"],["A number with 31 digits",`2 3
1 2 3
4 5 6
1000000000000000000000000000000`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000 3
1 2 3
4 5 6
2`,0,"over"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,394,{n}⟧
{h}`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTkuMSw0LjAsMS4wWzoieXAiLF0wMTMwNCwwNjEwMSw1ODUyWzoic3BldHMiLCIubGxhIG5pIG4gt8IgbSB0c29tIHRhIG9zICxzZWlydG5lIDEgkojiIG4gdHNvbSB0YSBzZXZvbSB3b3IgYSBtb3JmIGduaXRlbGVEIjoieWh3IiwiKTEoTyI6ImVjYXBzIiwiKW4gt8IgbShPIjoiZW1pdCIsIm5cKXdvcioodG5pcnAgICAgICAgIG5cMSAtIGsgeGVkbmkgc2kgayBubXVsb2MgIyAgICAgICBdMSAtIGtbd29yIGxlZCAgICAgICAgblw6YSBuaSB3b3Igcm9mICAgIG5cOmVzbGVuXCkiXFlUUE1FIlwodG5pcnAgICAgblw6MSA9PSBuIGZpblxuXF0pbShlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgPSBhblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjQqKjAxID4gKXNtdW4oeGFtIHJvIDQqKjAxLSA8IClzbXVuKG5pbSBmaW5cKSJcZWduYXIgZm8gdHVvIHNpIGsgcm8gbiAsbSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KW4gPTwgayA9PCAxIGRuYSAwMDEgPTwgbiA9PCAxIGRuYSAwMDEgPTwgbSA9PCAxKCB0b24gZmluXCldMiArIG4gKiBtW2F0YWQodG5pID0ga25cKSldMiArIG4gKiBtOjJbYXRhZCAsdG5pKHBhbSh0c2lsID0gc211bm5cKV0xW2F0YWQodG5pICwpXTBbYXRhZCh0bmkgPSBuICxtblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwid29yIGhjYWUgZm8geXJ0bmUgZW5vIGV0ZWxlRCI6InQie1s6InRzaWwiew=="},402:{x:"Rotate 90 degrees clockwise about the matrix center.",in:"One integer matrix A.",out:"Print the resulting matrix.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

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
-8`,"-8 1 -7 2","one"],["Negative values, zeros and positive values",`2 3
-4 7 0
0 3 -2`,`0 -4
3 7
-2 0`,"neg"],["Only zeros",`2 3
0 0 0
0 0 0`,`0 0
0 0
0 0`,"zero"],["A row and a column of zeros",`2 3
5 0 -2
0 0 0`,`0 5
0 0
0 -2`,"zero"],["A single zero",`1 1
0`,"0","zero"],["Everything on one line","2 3 1 2 3 4 5 6",`4 1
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
6 3`,"layout"],["The same numbers, written in unusual ways",`+2 003
+01 +2 003
+04 +5 6`,`4 1
5 2
6 3`,"odd"],["Text where a number should be",`2 3
1 2 3
4 5 five`,0,"bad"],["Almost a number",`2 3
1 2 2.0
4 5 6`,0,"bad"],["A number just below the limits",`2 3
-10001 2 3
4 5 6`,0,"out"],["A number just above the limits",`2 3
1 2 3
4 5 10001`,0,"out"],["A matrix without rows","0 3",0,"out"],["A matrix without columns","3 0",0,"out"],["A negative number of rows","-2 3",0,"out"],["A negative number of columns","3 -2",0,"out"],["One row more than the limits allow",`101 1
⟦i,101,1,9,395,1⟧`,0,"out"],["One column more than the limits allow",`1 101
⟦i,101,1,9,395⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`2 3
1 2 3
4 5`,0,"miss"],["A number with 31 digits",`2 3
1 2 3
4 5 -1000000000000000000000000000000`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000 3
1 2 3
4 5 6`,0,"over"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,395,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTI5LjEsNDA0LjAsNDAxLjBbOiJ5cCIsXTgwNDA0LDgwMjAxLDgwNjJbOiJzcGV0cyIsIi5zcmVibXVuIG4gt8IgbSBzZGxvaCB4aXJ0YW0gd2VuIGVoVCAuZWNhbHAgd2VuIHN0aSBvdCBlY25vIGRlaXBvYyBzaSBzbGxlYyBuILfCIG0gZWh0IGZvIGhjYUUiOiJ5aHciLCIpbiC3wiBtKE8iOiJlY2FwcyIsIiluILfCIG0oTyI6ImVtaXQiLCJuXClubXVsb2MqKHRuaXJwICAgIG5cOildMS06OlthKihwaXogbmkgbm11bG9jIHJvZm5cLnB1IG1vdHRvYiBlaHQgbW9yZiBkYWVyICxBIGZvIGkgbm11bG9jIHNpIHRsdXNlciBlaHQgZm8gaSB3b1IgI25cblxdKW0oZWduYXIgbmkgaSByb2YgXW4gKiApMSArIGkoOm4gKiBpW3NtdW5bID0gYW5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDo0KiowMSA+IClzbXVuKHhhbSBybyA0KiowMS0gPCApc211bihuaW0gZmluXCkiXGdub3J3IHNpIGV6aXMgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiAqIG0gPT0gKXNtdW4obmVsIGRuYSAwMDEgPTwgbiA9PCAxIGRuYSAwMDEgPTwgbSA9PCAxKCB0b24gZmluXCkpXTIgKyBuICogbToyW2F0YWQgLHRuaShwYW0odHNpbCA9IHNtdW5uXCldMVthdGFkKHRuaSAsKV0wW2F0YWQodG5pID0gbiAsbW5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInN3b3IgZW1vY2ViIHNubXVsb0MiOiJ0IntbOiJ0c2lsIns="},403:{x:"Rotate 180 degrees about the matrix center.",in:"One integer matrix A.",out:"Print the resulting matrix.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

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
2`,"one"],["Negative values, zeros and positive values",`2 3
-4 7 0
0 3 -2`,`-2 3 0
0 7 -4`,"neg"],["Only zeros",`2 3
0 0 0
0 0 0`,`0 0 0
0 0 0`,"zero"],["A row and a column of zeros",`2 3
5 0 -2
0 0 0`,`0 0 0
-2 0 5`,"zero"],["A single zero",`1 1
0`,"0","zero"],["Everything on one line","2 3 1 2 3 4 5 6",`6 5 4
3 2 1`,"layout"],["One value on each line",`2
3
1
2
3
4
5
6`,`6 5 4
3 2 1`,"layout"],["The same numbers, written in unusual ways",`+2 003
+01 +2 003
+04 +5 6`,`6 5 4
3 2 1`,"odd"],["Text where a number should be",`2 3
1 2 3
4 5 abc`,0,"bad"],["Almost a number",`2 3
1 2 12x
4 5 6`,0,"bad"],["A number just below the limits",`2 3
-10001 2 3
4 5 6`,0,"out"],["A number just above the limits",`2 3
1 2 3
4 5 10001`,0,"out"],["A matrix without rows","0 3",0,"out"],["A matrix without columns","3 0",0,"out"],["A negative number of rows","-2 3",0,"out"],["A negative number of columns","3 -2",0,"out"],["One row more than the limits allow",`101 1
⟦i,101,1,9,396,1⟧`,0,"out"],["One column more than the limits allow",`1 101
⟦i,101,1,9,396⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`2 3
1 2 3
4 5`,0,"miss"],["A number with 31 digits",`2 3
1 2 3
4 5 1000000000000000000000000000000`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000 3
1 2 3
4 5 6`,0,"over"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,396,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTcuMSw1MTQuMCw1MDEuMFs6InlwIixdODAzMDQsODUxMDEsMzg1Mls6InNwZXRzIiwiLmVtaXQgYSB0YSB3b3IgZW5vIGRuYSBzd29yIGZvIHRzaWwgZWh0IHNlaXBvYyB0SSAuaGNhZSByb2Ygc25vaXRhcmVwbyBmbyByZWJtdW4gZGV4aWYgYSBodGl3ICxlY25vIHNsbGVjIG4gt8IgbSBlaHQgZm8gaGNhZSBzdGlzaXYgdEkiOiJ5aHciLCIpbiArIG0oTyI6ImVjYXBzIiwiKW4gt8IgbShPIjoiZW1pdCIsIm5cKV0xLTo6W3dvcioodG5pcnAgICAgblw6XTEtOjpbYSBuaSB3b3Igcm9mblxuXF0pbShlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgPSBhblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjQqKjAxID4gKXNtdW4oeGFtIHJvIDQqKjAxLSA8IClzbXVuKG5pbSBmaW5cKSJcZ25vcncgc2kgZXppcyBlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiluICogbSA9PSApc211bihuZWwgZG5hIDAwMSA9PCBuID08IDEgZG5hIDAwMSA9PCBtID08IDEoIHRvbiBmaW5cKSldMiArIG4gKiBtOjJbYXRhZCAsdG5pKHBhbSh0c2lsID0gc211bm5cKV0xW2F0YWQodG5pICwpXTBbYXRhZCh0bmkgPSBuICxtblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwiZG51b3JhIHNyZWRybyBodG9iIG5ydVQiOiJ0IntbOiJ0c2lsIns="},404:{x:"Rotate 270 degrees clockwise about the matrix center.",in:"One integer matrix A.",out:"Print the resulting matrix.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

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
-8`,"2 -7 1 -8","one"],["Negative values, zeros and positive values",`2 3
-4 7 0
0 3 -2`,`0 -2
7 3
-4 0`,"neg"],["Only zeros",`2 3
0 0 0
0 0 0`,`0 0
0 0
0 0`,"zero"],["A row and a column of zeros",`2 3
5 0 -2
0 0 0`,`-2 0
0 0
5 0`,"zero"],["A single zero",`1 1
0`,"0","zero"],["Everything on one line","2 3 1 2 3 4 5 6",`3 6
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
1 4`,"layout"],["The same numbers, written in unusual ways",`+2 003
+01 +2 003
+04 +5 6`,`3 6
2 5
1 4`,"odd"],["Text where a number should be",`2 3
1 2 3
4 5 x`,0,"bad"],["Almost a number",`2 3
1 2 3.5
4 5 6`,0,"bad"],["A number just below the limits",`2 3
-10001 2 3
4 5 6`,0,"out"],["A number just above the limits",`2 3
1 2 3
4 5 10001`,0,"out"],["A matrix without rows","0 3",0,"out"],["A matrix without columns","3 0",0,"out"],["A negative number of rows","-2 3",0,"out"],["A negative number of columns","3 -2",0,"out"],["One row more than the limits allow",`101 1
⟦i,101,1,9,397,1⟧`,0,"out"],["One column more than the limits allow",`1 101
⟦i,101,1,9,397⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`2 3
1 2 3
4 5`,0,"miss"],["A number with 31 digits",`2 3
1 2 3
4 5 -1000000000000000000000000000000`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000 3
1 2 3
4 5 6`,0,"over"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,397,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTc4LjEsMTQuMCw0MDEuMFs6InlwIixdODA1MDQsODUyMDEsMzM2Mls6InNwZXRzIiwiLnNyZWJtdW4gbiC3wiBtIHNkbG9oIHhpcnRhbSB3ZW4gZWhUIC5lY2FscCB3ZW4gc3RpIG90IGVjbm8gZGVpcG9jIHNpIHNsbGVjIG4gt8IgbSBlaHQgZm8gaGNhRSI6InlodyIsIiluILfCIG0oTyI6ImVjYXBzIiwiKW4gt8IgbShPIjoiZW1pdCIsIm5cKW5tdWxvYyoodG5pcnAgICAgblw6XTEtOjpbKSlhKihwaXoodHNpbCBuaSBubXVsb2Mgcm9mblwud29yIHRzcmlmIGVodCBzZW1vY2ViIEEgZm8gbm11bG9jIHRzYWwgZWhUICNuXG5cXSltKGVnbmFyIG5pIGkgcm9mIF1uICogKTEgKyBpKDpuICogaVtzbXVuWyA9IGFuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6NCoqMDEgPiApc211bih4YW0gcm8gNCoqMDEtIDwgKXNtdW4obmltIGZpblwpIlxnbm9ydyBzaSBlemlzIGVodCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KW4gKiBtID09IClzbXVuKG5lbCBkbmEgMDAxID08IG4gPTwgMSBkbmEgMDAxID08IG0gPTwgMSggdG9uIGZpblwpKV0yICsgbiAqIG06MlthdGFkICx0bmkocGFtKHRzaWwgPSBzbXVublwpXTFbYXRhZCh0bmkgLCldMFthdGFkKHRuaSA9IG4gLG1uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJzd29yIGVtb2NlYiBzbm11bG9DIjoidCJ7WzoidHNpbCJ7"},405:{x:"Reflect across the vertical axis through the center.",in:"One integer matrix A.",out:"Print the resulting matrix.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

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
-8`,"one"],["Negative values, zeros and positive values",`2 3
-4 7 0
0 3 -2`,`0 7 -4
-2 3 0`,"neg"],["Only zeros",`2 3
0 0 0
0 0 0`,`0 0 0
0 0 0`,"zero"],["A row and a column of zeros",`2 3
5 0 -2
0 0 0`,`-2 0 5
0 0 0`,"zero"],["A single zero",`1 1
0`,"0","zero"],["Everything on one line","2 3 1 2 3 4 5 6",`3 2 1
6 5 4`,"layout"],["One value on each line",`2
3
1
2
3
4
5
6`,`3 2 1
6 5 4`,"layout"],["The same numbers, written in unusual ways",`+2 003
+01 +2 003
+04 +5 6`,`3 2 1
6 5 4`,"odd"],["Text where a number should be",`2 3
1 2 3
4 5 two`,0,"bad"],["Almost a number",`2 3
1 2 1O
4 5 6`,0,"bad"],["A number just below the limits",`2 3
-10001 2 3
4 5 6`,0,"out"],["A number just above the limits",`2 3
1 2 3
4 5 10001`,0,"out"],["A matrix without rows","0 3",0,"out"],["A matrix without columns","3 0",0,"out"],["A negative number of rows","-2 3",0,"out"],["A negative number of columns","3 -2",0,"out"],["One row more than the limits allow",`101 1
⟦i,101,1,9,398,1⟧`,0,"out"],["One column more than the limits allow",`1 101
⟦i,101,1,9,398⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`2 3
1 2 3
4 5`,0,"miss"],["A number with 31 digits",`2 3
1 2 3
4 5 1000000000000000000000000000000`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000 3
1 2 3
4 5 6`,0,"over"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,398,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTY3LjEsMTE0LjAsNjAxLjBbOiJ5cCIsXTgwMzA0LDg1MTAxLDM4NTJbOiJzcGV0cyIsIi5lbWl0IGEgdGEgd29yIGVubyBzZWlwb2MgdEkgLmhjYWUgcm9mIHNub2l0YXJlcG8gZm8gcmVibXVuIGRleGlmIGEgaHRpdyAsZWNubyBzbGxlYyBuILfCIG0gZWh0IGZvIGhjYWUgc3Rpc2l2IHRJIjoieWh3IiwiKW4oTyI6ImVjYXBzIiwiKW4gt8IgbShPIjoiZW1pdCIsIm5cKV0xLTo6W3dvcioodG5pcnAgICAgblw6YSBuaSB3b3Igcm9mblxuXF0pbShlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgPSBhblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjQqKjAxID4gKXNtdW4oeGFtIHJvIDQqKjAxLSA8IClzbXVuKG5pbSBmaW5cKSJcZ25vcncgc2kgZXppcyBlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiluICogbSA9PSApc211bihuZWwgZG5hIDAwMSA9PCBuID08IDEgZG5hIDAwMSA9PCBtID08IDEoIHRvbiBmaW5cKSldMiArIG4gKiBtOjJbYXRhZCAsdG5pKHBhbSh0c2lsID0gc211bm5cKV0xW2F0YWQodG5pICwpXTBbYXRhZCh0bmkgPSBuICxtblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwiZG51b3JhIHdvciBoY2FlIG5ydVQiOiJ0IntbOiJ0c2lsIns="},406:{x:"Reflect across the horizontal axis through the center.",in:"One integer matrix A.",out:"Print the resulting matrix.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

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
2`,"one"],["Negative values, zeros and positive values",`2 3
-4 7 0
0 3 -2`,`0 3 -2
-4 7 0`,"neg"],["Only zeros",`2 3
0 0 0
0 0 0`,`0 0 0
0 0 0`,"zero"],["A row and a column of zeros",`2 3
5 0 -2
0 0 0`,`0 0 0
5 0 -2`,"zero"],["A single zero",`1 1
0`,"0","zero"],["Everything on one line","2 3 1 2 3 4 5 6",`4 5 6
1 2 3`,"layout"],["One value on each line",`2
3
1
2
3
4
5
6`,`4 5 6
1 2 3`,"layout"],["The same numbers, written in unusual ways",`+2 003
+01 +2 003
+04 +5 6`,`4 5 6
1 2 3`,"odd"],["Text where a number should be",`2 3
1 2 3
4 5 hello`,0,"bad"],["Almost a number",`2 3
1 2 --4
4 5 6`,0,"bad"],["A number just below the limits",`2 3
-10001 2 3
4 5 6`,0,"out"],["A number just above the limits",`2 3
1 2 3
4 5 10001`,0,"out"],["A matrix without rows","0 3",0,"out"],["A matrix without columns","3 0",0,"out"],["A negative number of rows","-2 3",0,"out"],["A negative number of columns","3 -2",0,"out"],["One row more than the limits allow",`101 1
⟦i,101,1,9,399,1⟧`,0,"out"],["One column more than the limits allow",`1 101
⟦i,101,1,9,399⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`2 3
1 2 3
4 5`,0,"miss"],["A number with 31 digits",`2 3
1 2 3
4 5 -1000000000000000000000000000000`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000 3
1 2 3
4 5 6`,0,"over"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,399,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTY4LjEsNzA0LjAsMTAxLjBbOiJ5cCIsXTgwMzA0LDg1MTAxLDM4NTJbOiJzcGV0cyIsIi5zcGV0cyBuILfCIG0gc2VrYXQgeGlydGFtIGVodCBnbml0bmlyUCAubWVodCBmbyBtICxldm9tIHN3b3IgZWh0IG90IHNlY25lcmVmZXIgeWxuTyI6InlodyIsIiltKE8iOiJlY2FwcyIsIiluILfCIG0oTyI6ImVtaXQiLCJuXCl3b3IqKHRuaXJwICAgIG5cOl0xLTo6W2Egbmkgd29yIHJvZm5cblxdKW0oZWduYXIgbmkgaSByb2YgXW4gKiApMSArIGkoOm4gKiBpW3NtdW5bID0gYW5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDo0KiowMSA+IClzbXVuKHhhbSBybyA0KiowMS0gPCApc211bihuaW0gZmluXCkiXGdub3J3IHNpIGV6aXMgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiAqIG0gPT0gKXNtdW4obmVsIGRuYSAwMDEgPTwgbiA9PCAxIGRuYSAwMDEgPTwgbSA9PCAxKCB0b24gZmluXCkpXTIgKyBuICogbToyW2F0YWQgLHRuaShwYW0odHNpbCA9IHNtdW5uXCldMVthdGFkKHRuaSAsKV0wW2F0YWQodG5pID0gbiAsbW5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsImRudW9yYSBzd29yIGZvIHRzaWwgZWh0IG5ydVQiOiJ0IntbOiJ0c2lsIns="},407:{x:"Sort only row k in ascending order.",in:"One integer matrix A. Next line gives row index k.",out:"Print the resulting matrix.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴. 1 ≤ k ≤ m.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
k = int(data[m * n + 2])
if not (1 <= m <= 100 and 1 <= n <= 100 and 1 <= k <= m):
    raise ValueError("m, n or k is out of range")
if min(nums) < -10**4 or max(nums) > 10**4:
    raise ValueError("a number is out of range")
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,t:[["A single cell belongs to one row and one column",`1 1
0
1`,"0","zero"],["Equal entries occupy different positions",`1 3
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
-8`,"one"],["Negative values, zeros and positive values",`2 3
-4 7 0
0 3 -2
1`,`-4 0 7
0 3 -2`,"neg"],["Only zeros",`2 3
0 0 0
0 0 0
2`,`0 0 0
0 0 0`,"zero"],["A row and a column of zeros",`2 3
5 0 -2
0 0 0
2`,`5 0 -2
0 0 0`,"zero"],["Everything on one line","3 3 9 4 1 5 3 8 2 7 6 2",`9 4 1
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
2 7 6`,"layout"],["The same numbers, written in unusual ways",`+3 003
+09 +4 001
+05 +3 8
2 7 6
2`,`9 4 1
3 5 8
2 7 6`,"odd"],["Text where a number should be",`3 3
9 4 1
5 3 8
2 7 6
?`,0,"bad"],["Almost a number",`3 3
9 4 1
5 5a 8
2 7 6
2`,0,"bad"],["A number just below the limits",`3 3
-10001 4 1
5 3 8
2 7 6
2`,0,"out"],["A number just above the limits",`3 3
9 4 1
5 3 8
2 7 10001
2`,0,"out"],["k is just below its limits",`3 3
9 4 1
5 3 8
2 7 6
0`,0,"out"],["k is just above its limits",`3 3
9 4 1
5 3 8
2 7 6
4`,0,"out"],["k is negative",`3 3
9 4 1
5 3 8
2 7 6
-3`,0,"out"],["A matrix without rows",`0 3
2`,0,"out"],["A matrix without columns",`3 0
2`,0,"out"],["A negative number of rows",`-2 3
2`,0,"out"],["A negative number of columns",`3 -2
2`,0,"out"],["One row more than the limits allow",`101 1
⟦i,101,1,9,400,1⟧
2`,0,"out"],["One column more than the limits allow",`1 101
⟦i,101,1,9,400⟧
2`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3 3
9 4 1
5 3 8
2 7
2`,0,"miss"],["The last line is missing",`3 3
9 4 1
5 3 8
2 7 6`,0,"miss"],["A number with 31 digits",`3 3
9 4 1
5 3 8
2 7 6
1000000000000000000000000000000`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000 3
9 4 1
5 3 8
2 7 6
2`,0,"over"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,400,{n}⟧
{h}`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTQ3LjEsNDA0LjAsMTAxLjBbOiJ5cCIsXTAxMzA0LDA2MTAxLDU4NTJbOiJzcGV0cyIsIi5zZWNhbHAgYXJ0eGUgMi9uIGVzdSB5YW0gdHJvcyBzJ25vaHR5UCAuc3BldHMgbiC3wiBtIHNla2F0IHhpcnRhbSBlaHQgZ25pdG5pcnAgO3Nub3NpcmFwbW9jIG4ggoLiZ29sIG4gdHVvYmEgc2VrYXQgayB3b3IgZ25pdHJvUyI6InlodyIsIiluKE8iOiJlY2FwcyIsIiluILfCIG0gKyBuIGdvbCBuKE8iOiJlbWl0Iiwiblwpd29yKih0bmlycCAgICBuXDphIG5pIHdvciByb2ZuXCkodHJvcy5dMSAtIGtbYW5cblxdKW0oZWduYXIgbmkgaSByb2YgXW4gKiApMSArIGkoOm4gKiBpW3NtdW5bID0gYW5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDo0KiowMSA+IClzbXVuKHhhbSBybyA0KiowMS0gPCApc211bihuaW0gZmluXCkiXGVnbmFyIGZvIHR1byBzaSBrIHJvIG4gLG0iXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiltID08IGsgPTwgMSBkbmEgMDAxID08IG4gPTwgMSBkbmEgMDAxID08IG0gPTwgMSggdG9uIGZpblwpXTIgKyBuICogbVthdGFkKHRuaSA9IGtuXCkpXTIgKyBuICogbToyW2F0YWQgLHRuaShwYW0odHNpbCA9IHNtdW5uXCldMVthdGFkKHRuaSAsKV0wW2F0YWQodG5pID0gbiAsbW5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsIndvciBlbm8gdHJvUyI6InQie1s6InRzaWwiew=="},408:{x:"Sort only row k in descending order.",in:"One integer matrix A. Next line gives row index k.",out:"Print the resulting matrix.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴. 1 ≤ k ≤ m.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
k = int(data[m * n + 2])
if not (1 <= m <= 100 and 1 <= n <= 100 and 1 <= k <= m):
    raise ValueError("m, n or k is out of range")
if min(nums) < -10**4 or max(nums) > 10**4:
    raise ValueError("a number is out of range")
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,t:[["A single cell belongs to one row and one column",`1 1
0
1`,"0","zero"],["Equal entries occupy different positions",`1 3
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
-8`,"one"],["Negative values, zeros and positive values",`2 3
-4 7 0
0 3 -2
1`,`7 0 -4
0 3 -2`,"neg"],["Only zeros",`2 3
0 0 0
0 0 0
2`,`0 0 0
0 0 0`,"zero"],["A row and a column of zeros",`2 3
5 0 -2
0 0 0
2`,`5 0 -2
0 0 0`,"zero"],["Everything on one line","3 3 9 4 1 5 3 8 2 7 6 2",`9 4 1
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
2 7 6`,"layout"],["The same numbers, written in unusual ways",`+3 003
+09 +4 001
+05 +3 8
2 7 6
2`,`9 4 1
8 5 3
2 7 6`,"odd"],["Text where a number should be",`3 3
9 4 1
5 3 8
2 7 6
five`,0,"bad"],["Almost a number",`3 3
9 4 1
5 2.0 8
2 7 6
2`,0,"bad"],["A number just below the limits",`3 3
-10001 4 1
5 3 8
2 7 6
2`,0,"out"],["A number just above the limits",`3 3
9 4 1
5 3 8
2 7 10001
2`,0,"out"],["k is just below its limits",`3 3
9 4 1
5 3 8
2 7 6
0`,0,"out"],["k is just above its limits",`3 3
9 4 1
5 3 8
2 7 6
4`,0,"out"],["k is negative",`3 3
9 4 1
5 3 8
2 7 6
-3`,0,"out"],["A matrix without rows",`0 3
2`,0,"out"],["A matrix without columns",`3 0
2`,0,"out"],["A negative number of rows",`-2 3
2`,0,"out"],["A negative number of columns",`3 -2
2`,0,"out"],["One row more than the limits allow",`101 1
⟦i,101,1,9,401,1⟧
2`,0,"out"],["One column more than the limits allow",`1 101
⟦i,101,1,9,401⟧
2`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3 3
9 4 1
5 3 8
2 7
2`,0,"miss"],["The last line is missing",`3 3
9 4 1
5 3 8
2 7 6`,0,"miss"],["A number with 31 digits",`3 3
9 4 1
5 3 8
2 7 6
1000000000000000000000000000000`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000 3
9 4 1
5 3 8
2 7 6
2`,0,"over"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,401,{n}⟧
{h}`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTguMSw2MDQuMCwxMDEuMFs6InlwIixdMDEzMDQsMDYxMDEsNTg1Mls6InNwZXRzIiwiLnNlY2FscCBhcnR4ZSAyL24gZXN1IHlhbSB0cm9zIHMnbm9odHlQIC5zcGV0cyBuILfCIG0gc2VrYXQgeGlydGFtIGVodCBnbml0bmlycCA7c25vc2lyYXBtb2MgbiCCguJnb2wgbiB0dW9iYSBzZWthdCBrIHdvciBnbml0cm9TIjoieWh3IiwiKW4oTyI6ImVjYXBzIiwiKW4gt8IgbSArIG4gZ29sIG4oTyI6ImVtaXQiLCJuXCl3b3IqKHRuaXJwICAgIG5cOmEgbmkgd29yIHJvZm5cKWV1clQ9ZXNyZXZlcih0cm9zLl0xIC0ga1thblxuXF0pbShlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgPSBhblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjQqKjAxID4gKXNtdW4oeGFtIHJvIDQqKjAxLSA8IClzbXVuKG5pbSBmaW5cKSJcZWduYXIgZm8gdHVvIHNpIGsgcm8gbiAsbSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KW0gPTwgayA9PCAxIGRuYSAwMDEgPTwgbiA9PCAxIGRuYSAwMDEgPTwgbSA9PCAxKCB0b24gZmluXCldMiArIG4gKiBtW2F0YWQodG5pID0ga25cKSldMiArIG4gKiBtOjJbYXRhZCAsdG5pKHBhbSh0c2lsID0gc211bm5cKV0xW2F0YWQodG5pICwpXTBbYXRhZCh0bmkgPSBuICxtblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwid29yIGVubyB0cm9TIjoidCJ7WzoidHNpbCJ7"},409:{x:"Sort only column k in ascending order.",in:"One integer matrix A. Next line gives column index k.",out:"Print the resulting matrix.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴. 1 ≤ k ≤ n.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
k = int(data[m * n + 2])
if not (1 <= m <= 100 and 1 <= n <= 100 and 1 <= k <= n):
    raise ValueError("m, n or k is out of range")
if min(nums) < -10**4 or max(nums) > 10**4:
    raise ValueError("a number is out of range")
a = [nums[i * n:(i + 1) * n] for i in range(m)]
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
2`,"one"],["Negative values, zeros and positive values",`2 3
-4 7 0
0 3 -2
1`,`-4 7 0
0 3 -2`,"neg"],["Only zeros",`2 3
0 0 0
0 0 0
2`,`0 0 0
0 0 0`,"zero"],["A row and a column of zeros",`2 3
5 0 -2
0 0 0
2`,`5 0 -2
0 0 0`,"zero"],["A single zero",`1 1
0
1`,"0","zero"],["Everything on one line","3 2 4 2 3 1 1 3 2",`4 1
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
1 3`,"layout"],["The same numbers, written in unusual ways",`+3 002
+04 +2
003 +01
+1 3
2`,`4 1
3 2
1 3`,"odd"],["Text where a number should be",`3 2
4 2
3 1
1 3
abc`,0,"bad"],["Almost a number",`3 2
4 2
12x 1
1 3
2`,0,"bad"],["A number just below the limits",`3 2
-10001 2
3 1
1 3
2`,0,"out"],["A number just above the limits",`3 2
4 2
3 1
1 10001
2`,0,"out"],["k is just below its limits",`3 2
4 2
3 1
1 3
0`,0,"out"],["k is just above its limits",`3 2
4 2
3 1
1 3
3`,0,"out"],["k is negative",`3 2
4 2
3 1
1 3
-3`,0,"out"],["A matrix without rows",`0 3
2`,0,"out"],["A matrix without columns",`3 0
2`,0,"out"],["A negative number of rows",`-2 3
2`,0,"out"],["A negative number of columns",`3 -2
2`,0,"out"],["One row more than the limits allow",`101 1
⟦i,101,1,9,402,1⟧
2`,0,"out"],["One column more than the limits allow",`1 101
⟦i,101,1,9,402⟧
2`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3 2
4 2
3 1
1
2`,0,"miss"],["The last line is missing",`3 2
4 2
3 1
1 3`,0,"miss"],["A number with 31 digits",`3 2
4 2
3 1
1 3
1000000000000000000000000000000`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000 2
4 2
3 1
1 3
2`,0,"over"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,402,{n}⟧
{h}`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTg5LjEsNjE0LjAsNTAxLjBbOiJ5cCIsXTExNjA0LDExMzAxLDE2NjJbOiJzcGV0cyIsIi5zcmVibXVuIG0gc2Rsb2ggbm11bG9jIGVoVCAuc3BldHMgbiC3wiBtIHNla2F0IHhpcnRhbSBlaHQgZ25pdG5pcnAgO3Nub3NpcmFwbW9jIG0ggoLiZ29sIG0gdHVvYmEgc2VrYXQgayBubXVsb2MgZm8gc2VpcnRuZSBtIGVodCBnbml0cm9TIjoieWh3IiwiKW0oTyI6ImVjYXBzIiwiKW4gt8IgbSArIG0gZ29sIG0oTyI6ImVtaXQiLCJuXCl3b3IqKHRuaXJwICAgIG5cOmEgbmkgd29yIHJvZm5cdiA9IF0xIC0ga1t3b3IgICAgblw6KW5tdWxvYyAsYShwaXogbmkgdiAsd29yIHJvZm5cKV1hIG5pIHdvciByb2YgXTEgLSBrW3dvclsoZGV0cm9zID0gbm11bG9jblxuXF0pbShlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgPSBhblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjQqKjAxID4gKXNtdW4oeGFtIHJvIDQqKjAxLSA8IClzbXVuKG5pbSBmaW5cKSJcZWduYXIgZm8gdHVvIHNpIGsgcm8gbiAsbSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KW4gPTwgayA9PCAxIGRuYSAwMDEgPTwgbiA9PCAxIGRuYSAwMDEgPTwgbSA9PCAxKCB0b24gZmluXCldMiArIG4gKiBtW2F0YWQodG5pID0ga25cKSldMiArIG4gKiBtOjJbYXRhZCAsdG5pKHBhbSh0c2lsID0gc211bm5cKV0xW2F0YWQodG5pICwpXTBbYXRhZCh0bmkgPSBuICxtblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwia2NhYiB0aSB0dXAgLHRpIHRyb3MgLHR1byBubXVsb2MgZWh0IGVrYVQiOiJ0IntbOiJ0c2lsIns="},410:{x:"Sort only column k in descending order.",in:"One integer matrix A. Next line gives column index k.",out:"Print the resulting matrix.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴. 1 ≤ k ≤ n.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
k = int(data[m * n + 2])
if not (1 <= m <= 100 and 1 <= n <= 100 and 1 <= k <= n):
    raise ValueError("m, n or k is out of range")
if min(nums) < -10**4 or max(nums) > 10**4:
    raise ValueError("a number is out of range")
a = [nums[i * n:(i + 1) * n] for i in range(m)]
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
-8`,"one"],["Negative values, zeros and positive values",`2 3
-4 7 0
0 3 -2
1`,`0 7 0
-4 3 -2`,"neg"],["Only zeros",`2 3
0 0 0
0 0 0
2`,`0 0 0
0 0 0`,"zero"],["A row and a column of zeros",`2 3
5 0 -2
0 0 0
2`,`5 0 -2
0 0 0`,"zero"],["A single zero",`1 1
0
1`,"0","zero"],["Everything on one line","3 2 4 2 3 1 1 3 2",`4 3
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
1 1`,"layout"],["The same numbers, written in unusual ways",`+3 002
+04 +2
003 +01
+1 3
2`,`4 3
3 2
1 1`,"odd"],["Text where a number should be",`3 2
4 2
3 1
1 3
x`,0,"bad"],["Almost a number",`3 2
4 2
3.5 1
1 3
2`,0,"bad"],["A number just below the limits",`3 2
-10001 2
3 1
1 3
2`,0,"out"],["A number just above the limits",`3 2
4 2
3 1
1 10001
2`,0,"out"],["k is just below its limits",`3 2
4 2
3 1
1 3
0`,0,"out"],["k is just above its limits",`3 2
4 2
3 1
1 3
3`,0,"out"],["k is negative",`3 2
4 2
3 1
1 3
-3`,0,"out"],["A matrix without rows",`0 3
2`,0,"out"],["A matrix without columns",`3 0
2`,0,"out"],["A negative number of rows",`-2 3
2`,0,"out"],["A negative number of columns",`3 -2
2`,0,"out"],["One row more than the limits allow",`101 1
⟦i,101,1,9,403,1⟧
2`,0,"out"],["One column more than the limits allow",`1 101
⟦i,101,1,9,403⟧
2`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3 2
4 2
3 1
1
2`,0,"miss"],["The last line is missing",`3 2
4 2
3 1
1 3`,0,"miss"],["A number with 31 digits",`3 2
4 2
3 1
1 3
1000000000000000000000000000000`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000 2
4 2
3 1
1 3
2`,0,"over"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,403,{n}⟧
{h}`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTI4LjEsMzQuMCw1MDEuMFs6InlwIixdMTE2MDQsMTEzMDEsMTY2Mls6InNwZXRzIiwiLnNyZWJtdW4gbSBzZGxvaCBubXVsb2MgZWhUIC5zcGV0cyBuILfCIG0gc2VrYXQgeGlydGFtIGVodCBnbml0bmlycCA7c25vc2lyYXBtb2MgbSCCguJnb2wgbSB0dW9iYSBzZWthdCBrIG5tdWxvYyBmbyBzZWlydG5lIG0gZWh0IGduaXRyb1MiOiJ5aHciLCIpbShPIjoiZWNhcHMiLCIpbiC3wiBtICsgbSBnb2wgbShPIjoiZW1pdCIsIm5cKXdvcioodG5pcnAgICAgblw6YSBuaSB3b3Igcm9mblx2ID0gXTEgLSBrW3dvciAgICBuXDopbm11bG9jICxhKHBpeiBuaSB2ICx3b3Igcm9mblwpZXVyVD1lc3JldmVyICxdYSBuaSB3b3Igcm9mIF0xIC0ga1t3b3JbKGRldHJvcyA9IG5tdWxvY25cblxdKW0oZWduYXIgbmkgaSByb2YgXW4gKiApMSArIGkoOm4gKiBpW3NtdW5bID0gYW5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDo0KiowMSA+IClzbXVuKHhhbSBybyA0KiowMS0gPCApc211bihuaW0gZmluXCkiXGVnbmFyIGZvIHR1byBzaSBrIHJvIG4gLG0iXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiluID08IGsgPTwgMSBkbmEgMDAxID08IG4gPTwgMSBkbmEgMDAxID08IG0gPTwgMSggdG9uIGZpblwpXTIgKyBuICogbVthdGFkKHRuaSA9IGtuXCkpXTIgKyBuICogbToyW2F0YWQgLHRuaShwYW0odHNpbCA9IHNtdW5uXCldMVthdGFkKHRuaSAsKV0wW2F0YWQodG5pID0gbiAsbW5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsImtjYWIgdGkgdHVwICx0aSB0cm9zICx0dW8gbm11bG9jIGVodCBla2FUIjoidCJ7WzoidHNpbCJ7"},411:{x:"List all even entries in descending order.",in:"One integer matrix A.",out:"Print the sorted list, or `EMPTY`.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
if not (1 <= m <= 100 and 1 <= n <= 100 and len(nums) == m * n):
    raise ValueError("the size is wrong")
if min(nums) < -10**4 or max(nums) > 10**4:
    raise ValueError("a number is out of range")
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
-8`,"2 -8","one"],["Negative values, zeros and positive values",`2 3
-4 7 0
0 3 -2`,"0 0 -2 -4","neg"],["Only zeros",`2 3
0 0 0
0 0 0`,"0 0 0 0 0 0","zero"],["A row and a column of zeros",`2 3
5 0 -2
0 0 0`,"0 0 0 0 -2","zero"],["A single zero",`1 1
0`,"0","zero"],["Everything on one line","2 3 3 4 5 6 -4 2","6 4 2 -4","layout"],["One value on each line",`2
3
3
4
5
6
-4
2`,"6 4 2 -4","layout"],["The same numbers, written in unusual ways",`+2 003
+03 +4 005
+06 -04 2`,"6 4 2 -4","odd"],["Text where a number should be",`2 3
3 4 5
6 -4 two`,0,"bad"],["Almost a number",`2 3
3 4 1O
6 -4 2`,0,"bad"],["A number just below the limits",`2 3
-10001 4 5
6 -4 2`,0,"out"],["A number just above the limits",`2 3
3 4 5
6 -4 10001`,0,"out"],["A matrix without rows","0 3",0,"out"],["A matrix without columns","3 0",0,"out"],["A negative number of rows","-2 3",0,"out"],["A negative number of columns","3 -2",0,"out"],["One row more than the limits allow",`101 1
⟦i,101,1,9,404,1⟧`,0,"out"],["One column more than the limits allow",`1 101
⟦i,101,1,9,404⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`2 3
3 4 5
6 -4`,0,"miss"],["A number with 31 digits",`2 3
3 4 5
6 -4 1000000000000000000000000000000`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000 3
3 4 5
6 -4 2`,0,"over"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,404,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTgzLjIsNDQuMCw2OTAuMFs6InlwIixdMDQyNTQsNTQzMTEsMzc4Mls6InNwZXRzIiwiLnNyZWJtdW4gTiB0c29tIHRhIHNkbG9oIHRzaWwgZWhUIC5zbm9zaXJhcG1vYyBOIIKC4mdvbCBOIHR1b2JhIHNla2F0IG1laHQgZ25pdHJvcyBkbmEgLHNlaXJ0bmUgZWh0IHN0Y2VsbG9jIHNzYXAgZW5PIC5zbGxlYyBmbyByZWJtdW4gZWh0IHNpIG4gt8IgbSA9IE4iOiJ5aHciLCIpTihPIjoiZWNhcHMiLCIpTiBnb2wgTihPIjoiZW1pdCIsIm5cKSldIlxZVFBNRSJcWyBybyBkbnVvZigqKHRuaXJwblwpZXVyVD1lc3JldmVyICxdMCA9PSAyICUgdiBmaSB3b3IgbmkgdiByb2YgYSBuaSB3b3Igcm9mIHZbKGRldHJvcyA9IGRudW9mblxuXF0pbShlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgPSBhblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjQqKjAxID4gKXNtdW4oeGFtIHJvIDQqKjAxLSA8IClzbXVuKG5pbSBmaW5cKSJcZ25vcncgc2kgZXppcyBlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiluICogbSA9PSApc211bihuZWwgZG5hIDAwMSA9PCBuID08IDEgZG5hIDAwMSA9PCBtID08IDEoIHRvbiBmaW5cKSldMiArIG4gKiBtOjJbYXRhZCAsdG5pKHBhbSh0c2lsID0gc211bm5cKV0xW2F0YWQodG5pICwpXTBbYXRhZCh0bmkgPSBuICxtblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwidHJvcyBuZWh0ICxtZWh0IHRjZWxsb0MiOiJ0IntbOiJ0c2lsIns="},412:{x:"List all primes in ascending order.",in:"One integer matrix A.",out:"Print the sorted list, or `EMPTY`.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
if not (1 <= m <= 100 and 1 <= n <= 100 and len(nums) == m * n):
    raise ValueError("the size is wrong")
if min(nums) < -10**4 or max(nums) > 10**4:
    raise ValueError("a number is out of range")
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
-8`,"2","one"],["Negative values, zeros and positive values",`2 3
-4 7 0
0 3 -2`,"3 7","neg"],["Only zeros",`2 3
0 0 0
0 0 0`,"EMPTY","zero"],["A row and a column of zeros",`2 3
5 0 -2
0 0 0`,"5","zero"],["A single zero",`1 1
0`,"EMPTY","zero"],["Everything on one line","2 3 9 3 4 7 11 -5","3 7 11","layout"],["One value on each line",`2
3
9
3
4
7
11
-5`,"3 7 11","layout"],["The same numbers, written in unusual ways",`+2 003
+09 +3 004
+07 +11 -5`,"3 7 11","odd"],["Text where a number should be",`2 3
9 3 4
7 11 hello`,0,"bad"],["Almost a number",`2 3
9 3 --4
7 11 -5`,0,"bad"],["A number just below the limits",`2 3
-10001 3 4
7 11 -5`,0,"out"],["A number just above the limits",`2 3
9 3 4
7 11 10001`,0,"out"],["A matrix without rows","0 3",0,"out"],["A matrix without columns","3 0",0,"out"],["A negative number of rows","-2 3",0,"out"],["A negative number of columns","3 -2",0,"out"],["One row more than the limits allow",`101 1
⟦i,101,1,9,405,1⟧`,0,"out"],["One column more than the limits allow",`1 101
⟦i,101,1,9,405⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`2 3
9 3 4
7 11`,0,"miss"],["A number with 31 digits",`2 3
9 3 4
7 11 -1000000000000000000000000000000`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000 3
9 3 4
7 11 -5`,0,"over"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,405,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTIyLjQsNjE5LjAsMTMyLjBbOiJ5cCIsXTM5NDY4MSw3MzY4NCw1ODIyMVs6InNwZXRzIiwiLnNyZWJtdW4gTiB0c29tIHRhIHNkbG9oIHRzaWwgZWhUIC5zbm9zaXJhcG1vYyBOIIKC4mdvbCBOIHR1b2JhIHNla2F0IGduaXRyb3MgOzAwMSBvdCBwdSAsc25vaXNpdmlkIFaaiOIgdHNvbSB0YSBzZWthdCB5cnRuZSBuYSBnbml0c2VUIC55cnRuZSB0c2VncmFsIGVodCBWIGRuYSBzbGxlYyBmbyByZWJtdW4gZWh0IHNpIG4gt8IgbSA9IE4iOiJ5aHciLCIpTihPIjoiZWNhcHMiLCIpTiBnb2wgTiArIFaaiOJOKE8iOiJlbWl0IiwiblwpKV0iXFlUUE1FIlxbIHJvIGRudW9mKCoodG5pcnBuXCkpdihlbWlycF9zaSBmaSB3b3IgbmkgdiByb2YgYSBuaSB3b3Igcm9mIHYoZGV0cm9zID0gZG51b2ZuXG5cblxldXJUIG5ydXRlciAgICBuXDEgPSsgZCAgICAgICAgblxlc2xhRiBucnV0ZXIgICAgICAgICAgICBuXDowID09IGQgJSB2IGZpICAgICAgICBuXHRpIHdvbGViIHJlbnRyYXAgYSBzYWggdG9vciBlaHQgZXZvYmEgcm9zaXZpZCBhICMgICAgICAgIDp2ID08IGQgKiBkIGVsaWh3ICAgIG5cMiA9IGQgICAgblxlc2xhRiBucnV0ZXIgICAgICAgIG5cOjIgPCB2IGZpICAgIG5cOil2KGVtaXJwX3NpIGZlZG5cblxuXF0pbShlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgPSBhblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjQqKjAxID4gKXNtdW4oeGFtIHJvIDQqKjAxLSA8IClzbXVuKG5pbSBmaW5cKSJcZ25vcncgc2kgZXppcyBlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiluICogbSA9PSApc211bihuZWwgZG5hIDAwMSA9PCBuID08IDEgZG5hIDAwMSA9PCBtID08IDEoIHRvbiBmaW5cKSldMiArIG4gKiBtOjJbYXRhZCAsdG5pKHBhbSh0c2lsID0gc211bm5cKV0xW2F0YWQodG5pICwpXTBbYXRhZCh0bmkgPSBuICxtblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwidHJvcyBuZWh0ICxtZWh0IHRjZWxsb0MiOiJ0IntbOiJ0c2lsIns="},413:{x:"Sort odd rows descending and even rows ascending.",in:"One integer matrix A.",out:"Print the resulting matrix.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
if not (1 <= m <= 100 and 1 <= n <= 100 and len(nums) == m * n):
    raise ValueError("the size is wrong")
if min(nums) < -10**4 or max(nums) > 10**4:
    raise ValueError("a number is out of range")
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,t:[["A single cell belongs to one row and one column",`1 1
0`,"0","zero"],["Equal entries occupy different positions",`1 3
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
-8`,"one"],["Negative values, zeros and positive values",`2 3
-4 7 0
0 3 -2`,`7 0 -4
-2 0 3`,"neg"],["Only zeros",`2 3
0 0 0
0 0 0`,`0 0 0
0 0 0`,"zero"],["A row and a column of zeros",`2 3
5 0 -2
0 0 0`,`5 0 -2
0 0 0`,"zero"],["Everything on one line","3 3 9 4 1 5 3 8 2 7 6",`9 4 1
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
7 6 2`,"layout"],["The same numbers, written in unusual ways",`+3 003
+09 +4 001
+05 +3 8
2 7 6`,`9 4 1
3 5 8
7 6 2`,"odd"],["Text where a number should be",`3 3
9 4 1
5 3 8
2 7 ?`,0,"bad"],["Almost a number",`3 3
9 4 1
5a 3 8
2 7 6`,0,"bad"],["A number just below the limits",`3 3
-10001 4 1
5 3 8
2 7 6`,0,"out"],["A number just above the limits",`3 3
9 4 1
5 3 8
2 7 10001`,0,"out"],["A matrix without rows","0 3",0,"out"],["A matrix without columns","3 0",0,"out"],["A negative number of rows","-2 3",0,"out"],["A negative number of columns","3 -2",0,"out"],["One row more than the limits allow",`101 1
⟦i,101,1,9,406,1⟧`,0,"out"],["One column more than the limits allow",`1 101
⟦i,101,1,9,406⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3 3
9 4 1
5 3 8
2 7`,0,"miss"],["A number with 31 digits",`3 3
9 4 1
5 3 8
2 7 1000000000000000000000000000000`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000 3
9 4 1
5 3 8
2 7 6`,0,"over"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,406,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTkzLjIsMzk0LjAsMTEuMFs6InlwIixdOTA1MDQsOTUyMDEsNDM2Mls6InNwZXRzIiwiLnNlY2FscCBhcnR4ZSAyL24gZXN1IHlhbSB0cm9zIHMnbm9odHlQIC5zd29yIG0gZXJhIGVyZWh0IGRuYSAsc25vc2lyYXBtb2MgbiCCguJnb2wgbiB0dW9iYSBzZWthdCB3b3IgZW5vIGduaXRyb1MiOiJ5aHciLCIpbihPIjoiZWNhcHMiLCIpbiBnb2wgbiC3wiBtKE8iOiJlbWl0Iiwiblwpd29yKih0bmlycCAgICBuXDphIG5pIHdvciByb2ZuXHdvciBkZG8gbmEgLDEgd29yIHNpIDAgeGVkbmkgIyAgICkwID09IDIgJSBpPWVzcmV2ZXIodHJvcy5daVthICAgIG5cOiltKGVnbmFyIG5pIGkgcm9mblxuXF0pbShlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgPSBhblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjQqKjAxID4gKXNtdW4oeGFtIHJvIDQqKjAxLSA8IClzbXVuKG5pbSBmaW5cKSJcZ25vcncgc2kgZXppcyBlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiluICogbSA9PSApc211bihuZWwgZG5hIDAwMSA9PCBuID08IDEgZG5hIDAwMSA9PCBtID08IDEoIHRvbiBmaW5cKSldMiArIG4gKiBtOjJbYXRhZCAsdG5pKHBhbSh0c2lsID0gc211bm5cKV0xW2F0YWQodG5pICwpXTBbYXRhZCh0bmkgPSBuICxtblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwibndvIHN0aSBubyB3b3IgaGNhZSB0cm9TIjoidCJ7WzoidHNpbCJ7"},414:{x:"Sort odd columns ascending and even columns descending.",in:"One integer matrix A.",out:"Print the resulting matrix.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
if not (1 <= m <= 100 and 1 <= n <= 100 and len(nums) == m * n):
    raise ValueError("the size is wrong")
if min(nums) < -10**4 or max(nums) > 10**4:
    raise ValueError("a number is out of range")
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,t:[["A single cell belongs to one row and one column",`1 1
0`,"0","zero"],["Equal entries occupy different positions",`1 3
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
2`,"one"],["Negative values, zeros and positive values",`2 3
-4 7 0
0 3 -2`,`-4 7 -2
0 3 0`,"neg"],["Only zeros",`2 3
0 0 0
0 0 0`,`0 0 0
0 0 0`,"zero"],["A row and a column of zeros",`2 3
5 0 -2
0 0 0`,`0 0 -2
5 0 0`,"zero"],["Everything on one line","3 3 9 4 1 5 3 8 2 7 6",`2 7 1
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
9 3 8`,"layout"],["The same numbers, written in unusual ways",`+3 003
+09 +4 001
+05 +3 8
2 7 6`,`2 7 1
5 4 6
9 3 8`,"odd"],["Text where a number should be",`3 3
9 4 1
5 3 8
2 7 five`,0,"bad"],["Almost a number",`3 3
9 4 1
2.0 3 8
2 7 6`,0,"bad"],["A number just below the limits",`3 3
-10001 4 1
5 3 8
2 7 6`,0,"out"],["A number just above the limits",`3 3
9 4 1
5 3 8
2 7 10001`,0,"out"],["A matrix without rows","0 3",0,"out"],["A matrix without columns","3 0",0,"out"],["A negative number of rows","-2 3",0,"out"],["A negative number of columns","3 -2",0,"out"],["One row more than the limits allow",`101 1
⟦i,101,1,9,407,1⟧`,0,"out"],["One column more than the limits allow",`1 101
⟦i,101,1,9,407⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3 3
9 4 1
5 3 8
2 7`,0,"miss"],["A number with 31 digits",`3 3
9 4 1
5 3 8
2 7 -1000000000000000000000000000000`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000 3
9 4 1
5 3 8
2 7 6`,0,"over"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,407,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTMuMiwzMzUuMCw2MTEuMFs6InlwIixdOTA2MDQsOTAzMDEsOTU2Mls6InNwZXRzIiwiLnNyZWJtdW4gbiC3wiBtIHNkbG9oIHhpcnRhbSB3ZW4gZWhUIC5zbm11bG9jIG4gZXJhIGVyZWh0IGRuYSAsc25vc2lyYXBtb2MgbSCCguJnb2wgbSB0dW9iYSBzZWthdCBubXVsb2MgZW5vIGduaXRyb1MiOiJ5aHciLCIpbiC3wiBtKE8iOiJlY2FwcyIsIiltIGdvbCBtILfCIG4oTyI6ImVtaXQiLCJuXCl3b3IqKHRuaXJwICAgIG5cbmlhZ2Egc3dvciBlbW9jZWIgc25tdWxvYyAjICAgIDopc25tdWxvYyoocGl6IG5pIHdvciByb2ZuXGVubyBkZG8gbmEgLDEgbm11bG9jIHNpIDAgeGVkbmkgIyAgIF0pKWEqKHBpeihldGFyZW11bmUgbmkgYyAsaiByb2YgKTEgPT0gMiAlIGo9ZXNyZXZlciAsYyhkZXRyb3NbID0gc25tdWxvY25cblxdKW0oZWduYXIgbmkgaSByb2YgXW4gKiApMSArIGkoOm4gKiBpW3NtdW5bID0gYW5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDo0KiowMSA+IClzbXVuKHhhbSBybyA0KiowMS0gPCApc211bihuaW0gZmluXCkiXGdub3J3IHNpIGV6aXMgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiAqIG0gPT0gKXNtdW4obmVsIGRuYSAwMDEgPTwgbiA9PCAxIGRuYSAwMDEgPTwgbSA9PCAxKCB0b24gZmluXCkpXTIgKyBuICogbToyW2F0YWQgLHRuaShwYW0odHNpbCA9IHNtdW5uXCldMVthdGFkKHRuaSAsKV0wW2F0YWQodG5pID0gbiAsbW5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsIm53byBzdGkgbm8gbm11bG9jIGhjYWUgdHJvUyI6InQie1s6InRzaWwiew=="},415:{x:"Sort all entries in ascending row-major order.",in:"One integer matrix A. Next line gives a mode.",out:"Print the resulting matrix.",lim:"1 ≤ m, n ≤ 30, −10⁴ ≤ aᵢⱼ ≤ 10⁴. B allows a buffer. I permits only constant auxiliary space for sorting.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
mode = data[m * n + 2]
if not (1 <= m <= 30 and 1 <= n <= 30 and mode in ("B", "I")):
    raise ValueError("the size or the mode is wrong")
if min(nums) < -10**4 or max(nums) > 10**4:
    raise ValueError("a number is out of range")
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,t:[["A single cell belongs to one row and one column",`1 1
0
I`,"0","zero"],["Buffer mode",`1 3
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
2`,"one"],["Buffer mode, with zeros and negative values",`2 3
-4 7 0
0 3 -2
B`,`-4 -2 0
0 3 7`,"zero"],["Negative values, zeros and positive values",`2 3
-4 7 0
0 3 -2
I`,`-4 -2 0
0 3 7`,"neg"],["Only zeros",`2 3
0 0 0
0 0 0
I`,`0 0 0
0 0 0`,"zero"],["A row and a column of zeros",`2 3
5 0 -2
0 0 0
I`,`-2 0 0
0 0 5`,"zero"],["Everything on one line","2 3 3 -2 4 2 0 9 I",`-2 0 2
3 4 9`,"layout"],["One value on each line",`2
3
3
-2
4
2
0
9
I`,`-2 0 2
3 4 9`,"layout"],["The same numbers, written in unusual ways",`+2 003
+03 -02 004
+02 -0 9
I`,`-2 0 2
3 4 9`,"odd"],["Text where a number should be",`2 3
3 -2 4
2 0 abc
I`,0,"bad"],["Almost a number",`2 3
3 -2 12x
2 0 9
I`,0,"bad"],["A number just below the limits",`2 3
-10001 -2 4
2 0 9
I`,0,"out"],["A number just above the limits",`2 3
3 -2 4
2 0 10001
I`,0,"out"],["A matrix without rows",`0 3
I`,0,"out"],["A matrix without columns",`3 0
I`,0,"out"],["A negative number of rows",`-2 3
I`,0,"out"],["A negative number of columns",`3 -2
I`,0,"out"],["One row more than the limits allow",`31 1
⟦i,31,1,9,408,1⟧
I`,0,"out"],["One column more than the limits allow",`1 31
⟦i,31,1,9,408⟧
I`,0,"out"],["There is no mode X",`2 3
3 -2 4
2 0 9
X`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`2 3
3 -2 4
2 0
I`,0,"miss"],["The last line is missing",`2 3
3 -2 4
2 0 9`,0,"miss"],["A number with 31 digits",`2 3
3 -2 4
2 0 1000000000000000000000000000000
I`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000 3
3 -2 4
2 0 9
I`,0,"over"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,408,{n}⟧
I`,n:20},s:"fV0wMiwwMSw1WzoibiIsMDoiZmVyIixdfV05LjYyLDMyLjEsNjg4MC4wWzoieXAiLF03MjYxNjMsNDY4MjIsMjg1MVs6InNwZXRzIiwiLnhpcnRhbSAwMyCXwyAwMyBhIHJvZiAwNTUsNDA0ICxzbm9zaXJhcG1vYyAyLykxIJKI4iBOKE4gLGVubyByZXRhbCB5cmV2ZSBodGl3IGxsZWMgaGNhZSBzZXJhcG1vYyB0aSA6dHNpbCBvbiBzZXN1IEkgZWRvTSAuc25vc2lyYXBtb2MgTiCCguJnb2wgTiB0dW9iYSBodGl3IHNyZWJtdW4gTiBvdCBwdSBmbyB0c2lsIGEgc3Ryb3MgQiBlZG9NIC5zbGxlYyBmbyByZWJtdW4gZWh0IHNpIG4gt8IgbSA9IE4iOiJ5aHciLCIpMShPIHJvIClOKE8iOiJlY2FwcyIsIimywk4oTyBybyApTiBnb2wgTihPIjoiZW1pdCIsIm5cKXdvcioodG5pcnAgICAgblw6YSBuaSB3b3Igcm9mblxdaltdaVthICxdeVtdeFthID0gXXlbXXhbYSAsXWpbXWlbYSAgICAgICAgICAgICAgICBuXDpdaltdaVthIDwgXXlbXXhbYSBmaSAgICAgICAgICAgIG5cKXQobGxlYyA9IHkgLHggICAgICAgICAgICBuXDopbiAqIG0gLDEgKyBzKGVnbmFyIG5pIHQgcm9mICAgICAgICBuXClzKGxsZWMgPSBqICxpICAgICAgICBuXDpzZWNhbHAgbmkgcyByb2YgICAgblx4aXJ0YW0gZWh0IGVkaXNuaSB0cm9zIG5vaXRjZWxlcyAjICAgICAgICAgICAgICAgICAgICAgICAgOmVzbGVuXHYgPSBdaltdaVthICAgICAgICBuXDopc2V1bGF2ICwpc2VjYWxwICxsbGVjKHBhbShwaXogbmkgdiAsKWogLGkoIHJvZiAgICBuXCldKXNlY2FscCAsbGxlYyhwYW0gbmkgaiAsaSByb2YgXWpbXWlbYVsoZGV0cm9zID0gc2V1bGF2ICAgIG5ccmVmZnViIGEgaHRpdyAjICAgICAgICAgICAgICA6IlxCIlwgPT0gZWRvbSBmaW5cKW4gKiBtKGVnbmFyID0gc2VjYWxwblxuXG5cbiAlIHQgLG4gLy8gdCBucnV0ZXIgICAgblxubXVsb2MgZG5hIHdvciBzdGkgOnJlZHJvIHdvciBuaSB0IGVjYWxwICMgICAgICAgICAgICAgICAgIDopdChsbGVjIGZlZG5cblxuXF0pbShlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgPSBhblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjQqKjAxID4gKXNtdW4oeGFtIHJvIDQqKjAxLSA8IClzbXVuKG5pbSBmaW5cKSJcZ25vcncgc2kgZWRvbSBlaHQgcm8gZXppcyBlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOikpIlxJIlwgLCJcQiJcKCBuaSBlZG9tIGRuYSAwMyA9PCBuID08IDEgZG5hIDAzID08IG0gPTwgMSggdG9uIGZpblxdMiArIG4gKiBtW2F0YWQgPSBlZG9tblwpKV0yICsgbiAqIG06MlthdGFkICx0bmkocGFtKHRzaWwgPSBzbXVublwpXTFbYXRhZCh0bmkgLCldMFthdGFkKHRuaSA9IG4gLG1uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJlY2FscCBuaSBzcGF3cyBybyAscmVmZnViIEEiOiJ0IntbOiJ0c2lsIns="},416:{x:"Sort positive entries in ascending row-major order. Other positions stay fixed.",in:"One integer matrix A. Next line gives a mode.",out:"Print the resulting matrix.",lim:"1 ≤ m, n ≤ 30, −10⁴ ≤ aᵢⱼ ≤ 10⁴. B allows a buffer. I permits only constant auxiliary space for sorting.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
mode = data[m * n + 2]
if not (1 <= m <= 30 and 1 <= n <= 30 and mode in ("B", "I")):
    raise ValueError("the size or the mode is wrong")
if min(nums) < -10**4 or max(nums) > 10**4:
    raise ValueError("a number is out of range")
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,t:[["A single cell belongs to one row and one column",`1 1
0
I`,"0","zero"],["Buffer mode",`1 3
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
-8`,"one"],["Buffer mode, with zeros and negative values",`2 3
-4 7 0
0 3 -2
B`,`-4 3 0
0 7 -2`,"zero"],["Negative values, zeros and positive values",`2 3
-4 7 0
0 3 -2
I`,`-4 3 0
0 7 -2`,"neg"],["Only zeros",`2 3
0 0 0
0 0 0
I`,`0 0 0
0 0 0`,"zero"],["A row and a column of zeros",`2 3
5 0 -2
0 0 0
I`,`5 0 -2
0 0 0`,"zero"],["Everything on one line","2 3 3 -2 4 2 0 9 I",`2 -2 3
4 0 9`,"layout"],["One value on each line",`2
3
3
-2
4
2
0
9
I`,`2 -2 3
4 0 9`,"layout"],["The same numbers, written in unusual ways",`+2 003
+03 -02 004
+02 -0 9
I`,`2 -2 3
4 0 9`,"odd"],["Text where a number should be",`2 3
3 -2 4
2 0 x
I`,0,"bad"],["Almost a number",`2 3
3 -2 3.5
2 0 9
I`,0,"bad"],["A number just below the limits",`2 3
-10001 -2 4
2 0 9
I`,0,"out"],["A number just above the limits",`2 3
3 -2 4
2 0 10001
I`,0,"out"],["A matrix without rows",`0 3
I`,0,"out"],["A matrix without columns",`3 0
I`,0,"out"],["A negative number of rows",`-2 3
I`,0,"out"],["A negative number of columns",`3 -2
I`,0,"out"],["One row more than the limits allow",`31 1
⟦i,31,1,9,409,1⟧
I`,0,"out"],["One column more than the limits allow",`1 31
⟦i,31,1,9,409⟧
I`,0,"out"],["There is no mode X",`2 3
3 -2 4
2 0 9
X`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`2 3
3 -2 4
2 0
I`,0,"miss"],["The last line is missing",`2 3
3 -2 4
2 0 9`,0,"miss"],["A number with 31 digits",`2 3
3 -2 4
2 0 -1000000000000000000000000000000
I`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000 3
3 -2 4
2 0 9
I`,0,"over"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,409,{n}⟧
I`,n:20},s:"fV0wMiwwMSw1WzoibiIsMDoiZmVyIixdfV02LjYxLDg1Ny4wLDc2NTAuMFs6InlwIixdNDM3NDgyLDY4NzgxLDAyMzFbOiJzcGV0cyIsIi54aXJ0YW0gMDMgl8MgMDMgYSByb2YgMDU1LDQwNCAsc25vc2lyYXBtb2MgMi8pMSCSiOIgTihOICxlbm8gcmV0YWwgeXJldmUgaHRpdyBsbGVjIGhjYWUgc2VyYXBtb2MgdGkgOnRzaWwgb24gc2VzdSBJIGVkb00gLnNub3NpcmFwbW9jIE4ggoLiZ29sIE4gdHVvYmEgaHRpdyBzcmVibXVuIE4gb3QgcHUgZm8gdHNpbCBhIHN0cm9zIEIgZWRvTSAuc2xsZWMgZm8gcmVibXVuIGVodCBzaSBuILfCIG0gPSBOIjoieWh3IiwiKTEoTyBybyApTihPIjoiZWNhcHMiLCIpssJOKE8gcm8gKU4gZ29sIE4oTyI6ImVtaXQiLCJuXCl3b3IqKHRuaXJwICAgIG5cOmEgbmkgd29yIHJvZm5cXWpbXWlbYSAsXXlbXXhbYSA9IF15W114W2EgLF1qW11pW2EgICAgICAgICAgICAgICAgICAgIG5cOl1qW11pW2EgPCBdeVtdeFthIGRuYSApdChzZXZvbSBmaSAgICAgICAgICAgICAgICBuXCl0KGxsZWMgPSB5ICx4ICAgICAgICAgICAgICAgIG5cOiluICogbSAsMSArIHMoZWduYXIgbmkgdCByb2YgICAgICAgICAgICBuXClzKGxsZWMgPSBqICxpICAgICAgICAgICAgblw6KXMoc2V2b20gZmkgICAgICAgIG5cOiluICogbShlZ25hciBuaSBzIHJvZiAgICBuXHRzaWwgb24gaHRpdyAseGlydGFtIGVodCBlZGlzbmkgdHJvcyBub2l0Y2VsZXMgIyAgICAgICAgICAgICAgICAgICAgICAgIDplc2xlblwpKV1zZWNhbHAgbmkgdCByb2YgXW4gJSB0W11uIC8vIHRbYVsoZGV0cm9zICxzZWNhbHAodHVwICAgIG5cXSl0KHNldm9tIGZpICluICogbShlZ25hciBuaSB0IHJvZiB0WyA9IHNlY2FscCAgICBuXHJlZmZ1YiBhIGh0aXcgIyAgICAgICAgICAgICAgOiJcQiJcID09IGVkb20gZmluXG5cblx2ID0gXWpbXWlbYSAgICAgICAgblwpdChsbGVjID0gaiAsaSAgICAgICAgblw6KXNldWxhdiAsc2VjYWxwKHBpeiBuaSB2ICx0IHJvZiAgICBuXDopc2V1bGF2ICxzZWNhbHAodHVwIGZlZG5cblxuXDAgPiBdaltdaVthIG5ydXRlciAgICBuXCl0KGxsZWMgPSBqICxpICAgIG5cP3RyYXAgZWthdCB0IGVjYWxwIHRhIHlydG5lIGVodCBzZW9kICMgICAgICAgICAgICAgICAgOil0KHNldm9tIGZlZG5cblxuXG4gJSB0ICxuIC8vIHQgbnJ1dGVyICAgIG5cbm11bG9jIGRuYSB3b3Igc3RpIDpyZWRybyB3b3IgbmkgdCBlY2FscCAjICAgICAgICAgICAgICAgICA6KXQobGxlYyBmZWRuXG5cblxdKW0oZWduYXIgbmkgaSByb2YgXW4gKiApMSArIGkoOm4gKiBpW3NtdW5bID0gYW5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDo0KiowMSA+IClzbXVuKHhhbSBybyA0KiowMS0gPCApc211bihuaW0gZmluXCkiXGdub3J3IHNpIGVkb20gZWh0IHJvIGV6aXMgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopKSJcSSJcICwiXEIiXCggbmkgZWRvbSBkbmEgMDMgPTwgbiA9PCAxIGRuYSAwMyA9PCBtID08IDEoIHRvbiBmaW5cXTIgKyBuICogbVthdGFkID0gZWRvbW5cKSldMiArIG4gKiBtOjJbYXRhZCAsdG5pKHBhbSh0c2lsID0gc211bm5cKV0xW2F0YWQodG5pICwpXTBbYXRhZCh0bmkgPSBuICxtblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwiZWNhbHAgbmkgc3Bhd3Mgcm8gLHJlZmZ1YiBBIjoidCJ7WzoidHNpbCJ7"},417:{x:"Sort even entries in descending row-major order. Other positions stay fixed.",in:"One integer matrix A. Next line gives a mode.",out:"Print the resulting matrix.",lim:"1 ≤ m, n ≤ 30, −10⁴ ≤ aᵢⱼ ≤ 10⁴. B allows a buffer. I permits only constant auxiliary space for sorting.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
mode = data[m * n + 2]
if not (1 <= m <= 30 and 1 <= n <= 30 and mode in ("B", "I")):
    raise ValueError("the size or the mode is wrong")
if min(nums) < -10**4 or max(nums) > 10**4:
    raise ValueError("a number is out of range")
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,t:[["A single cell belongs to one row and one column",`1 1
0
I`,"0","zero"],["Buffer mode",`1 3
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
-8`,"one"],["Buffer mode, with zeros and negative values",`2 3
-4 7 0
0 3 -2
B`,`0 7 0
-2 3 -4`,"zero"],["Negative values, zeros and positive values",`2 3
-4 7 0
0 3 -2
I`,`0 7 0
-2 3 -4`,"neg"],["Only zeros",`2 3
0 0 0
0 0 0
I`,`0 0 0
0 0 0`,"zero"],["A row and a column of zeros",`2 3
5 0 -2
0 0 0
I`,`5 0 0
0 0 -2`,"zero"],["Everything on one line","2 3 3 -2 4 2 0 9 I",`3 4 2
0 -2 9`,"layout"],["One value on each line",`2
3
3
-2
4
2
0
9
I`,`3 4 2
0 -2 9`,"layout"],["The same numbers, written in unusual ways",`+2 003
+03 -02 004
+02 -0 9
I`,`3 4 2
0 -2 9`,"odd"],["Text where a number should be",`2 3
3 -2 4
2 0 two
I`,0,"bad"],["Almost a number",`2 3
3 -2 1O
2 0 9
I`,0,"bad"],["A number just below the limits",`2 3
-10001 -2 4
2 0 9
I`,0,"out"],["A number just above the limits",`2 3
3 -2 4
2 0 10001
I`,0,"out"],["A matrix without rows",`0 3
I`,0,"out"],["A matrix without columns",`3 0
I`,0,"out"],["A negative number of rows",`-2 3
I`,0,"out"],["A negative number of columns",`3 -2
I`,0,"out"],["One row more than the limits allow",`31 1
⟦i,31,1,9,410,1⟧
I`,0,"out"],["One column more than the limits allow",`1 31
⟦i,31,1,9,410⟧
I`,0,"out"],["There is no mode X",`2 3
3 -2 4
2 0 9
X`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`2 3
3 -2 4
2 0
I`,0,"miss"],["The last line is missing",`2 3
3 -2 4
2 0 9`,0,"miss"],["A number with 31 digits",`2 3
3 -2 4
2 0 1000000000000000000000000000000
I`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000 3
3 -2 4
2 0 9
I`,0,"over"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,410,{n}⟧
I`,n:20},s:"fV0wMiwwMSw1WzoibiIsMDoiZmVyIixdfV0xLjgxLDc5Ny4wLDE1NzAuMFs6InlwIixdOTMzNjgyLDk2MTgxLDE2NTFbOiJzcGV0cyIsIi54aXJ0YW0gMDMgl8MgMDMgYSByb2YgMDU1LDQwNCAsc25vc2lyYXBtb2MgMi8pMSCSiOIgTihOICxlbm8gcmV0YWwgeXJldmUgaHRpdyBsbGVjIGhjYWUgc2VyYXBtb2MgdGkgOnRzaWwgb24gc2VzdSBJIGVkb00gLnNub3NpcmFwbW9jIE4ggoLiZ29sIE4gdHVvYmEgaHRpdyBzcmVibXVuIE4gb3QgcHUgZm8gdHNpbCBhIHN0cm9zIEIgZWRvTSAuc2xsZWMgZm8gcmVibXVuIGVodCBzaSBuILfCIG0gPSBOIjoieWh3IiwiKTEoTyBybyApTihPIjoiZWNhcHMiLCIpssJOKE8gcm8gKU4gZ29sIE4oTyI6ImVtaXQiLCJuXCl3b3IqKHRuaXJwICAgIG5cOmEgbmkgd29yIHJvZm5cXWpbXWlbYSAsXXlbXXhbYSA9IF15W114W2EgLF1qW11pW2EgICAgICAgICAgICAgICAgICAgIG5cOl1qW11pW2EgPiBdeVtdeFthIGRuYSApdChzZXZvbSBmaSAgICAgICAgICAgICAgICBuXCl0KGxsZWMgPSB5ICx4ICAgICAgICAgICAgICAgIG5cOiluICogbSAsMSArIHMoZWduYXIgbmkgdCByb2YgICAgICAgICAgICBuXClzKGxsZWMgPSBqICxpICAgICAgICAgICAgblw6KXMoc2V2b20gZmkgICAgICAgIG5cOiluICogbShlZ25hciBuaSBzIHJvZiAgICBuXHRzaWwgb24gaHRpdyAseGlydGFtIGVodCBlZGlzbmkgdHJvcyBub2l0Y2VsZXMgIyAgICAgICAgICAgICAgICAgICAgICAgIDplc2xlblwpKWV1clQ9ZXNyZXZlciAsXXNlY2FscCBuaSB0IHJvZiBdbiAlIHRbXW4gLy8gdFthWyhkZXRyb3MgLHNlY2FscCh0dXAgICAgblxdKXQoc2V2b20gZmkgKW4gKiBtKGVnbmFyIG5pIHQgcm9mIHRbID0gc2VjYWxwICAgIG5ccmVmZnViIGEgaHRpdyAjICAgICAgICAgICAgICA6IlxCIlwgPT0gZWRvbSBmaW5cblxuXHYgPSBdaltdaVthICAgICAgICBuXCl0KGxsZWMgPSBqICxpICAgICAgICBuXDopc2V1bGF2ICxzZWNhbHAocGl6IG5pIHYgLHQgcm9mICAgIG5cOilzZXVsYXYgLHNlY2FscCh0dXAgZmVkblxuXG5cMCA9PSAyICUgXWpbXWlbYSBucnV0ZXIgICAgblwpdChsbGVjID0gaiAsaSAgICBuXD90cmFwIGVrYXQgdCBlY2FscCB0YSB5cnRuZSBlaHQgc2VvZCAjICAgICAgICAgICAgICAgIDopdChzZXZvbSBmZWRuXG5cblxuICUgdCAsbiAvLyB0IG5ydXRlciAgICBuXG5tdWxvYyBkbmEgd29yIHN0aSA6cmVkcm8gd29yIG5pIHQgZWNhbHAgIyAgICAgICAgICAgICAgICAgOil0KGxsZWMgZmVkblxuXG5cXSltKGVnbmFyIG5pIGkgcm9mIF1uICogKTEgKyBpKDpuICogaVtzbXVuWyA9IGFuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6NCoqMDEgPiApc211bih4YW0gcm8gNCoqMDEtIDwgKXNtdW4obmltIGZpblwpIlxnbm9ydyBzaSBlZG9tIGVodCBybyBlemlzIGVodCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KSkiXEkiXCAsIlxCIlwoIG5pIGVkb20gZG5hIDAzID08IG4gPTwgMSBkbmEgMDMgPTwgbSA9PCAxKCB0b24gZmluXF0yICsgbiAqIG1bYXRhZCA9IGVkb21uXCkpXTIgKyBuICogbToyW2F0YWQgLHRuaShwYW0odHNpbCA9IHNtdW5uXCldMVthdGFkKHRuaSAsKV0wW2F0YWQodG5pID0gbiAsbW5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsImVjYWxwIG5pIHNwYXdzIHJvICxyZWZmdWIgQSI6InQie1s6InRzaWwiew=="},418:{x:"Sort negatives ascending and positives descending, keeping zeros fixed. Keep each group in its original slots.",in:"One integer matrix A.",out:"Print the resulting matrix.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
if not (1 <= m <= 100 and 1 <= n <= 100 and len(nums) == m * n):
    raise ValueError("the size is wrong")
if min(nums) < -10**4 or max(nums) > 10**4:
    raise ValueError("a number is out of range")
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,t:[["A single cell belongs to one row and one column",`1 1
0`,"0","zero"],["Equal entries occupy different positions",`1 3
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
-7`,"one"],["Negative values, zeros and positive values",`2 3
-4 7 0
0 3 -2`,`-4 7 0
0 3 -2`,"neg"],["Only zeros",`2 3
0 0 0
0 0 0`,`0 0 0
0 0 0`,"zero"],["A row and a column of zeros",`2 3
5 0 -2
0 0 0`,`5 0 -2
0 0 0`,"zero"],["Everything on one line","2 3 3 -1 2 4 -2 0",`4 -2 3
2 -1 0`,"layout"],["One value on each line",`2
3
3
-1
2
4
-2
0`,`4 -2 3
2 -1 0`,"layout"],["The same numbers, written in unusual ways",`+2 003
+03 -01 002
+04 -02 0`,`4 -2 3
2 -1 0`,"odd"],["Text where a number should be",`2 3
3 -1 2
4 -2 hello`,0,"bad"],["Almost a number",`2 3
3 -1 --4
4 -2 0`,0,"bad"],["A number just below the limits",`2 3
-10001 -1 2
4 -2 0`,0,"out"],["A number just above the limits",`2 3
3 -1 2
4 -2 10001`,0,"out"],["A matrix without rows","0 3",0,"out"],["A matrix without columns","3 0",0,"out"],["A negative number of rows","-2 3",0,"out"],["A negative number of columns","3 -2",0,"out"],["One row more than the limits allow",`101 1
⟦i,101,1,9,411,1⟧`,0,"out"],["One column more than the limits allow",`1 101
⟦i,101,1,9,411⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`2 3
3 -1 2
4 -2`,0,"miss"],["A number with 31 digits",`2 3
3 -1 2
4 -2 -1000000000000000000000000000000`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000 3
3 -1 2
4 -2 0`,0,"over"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,411,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTUyLjYsNjEuMSw5NDIuMFs6InlwIixdNzE1MDExLDc2NzcyLDcxMDdbOiJzcGV0cyIsIi5zZXVsYXYgZG5hIHNlY2FscCBOIHRzb20gdGEgZGxvaCBzdHNpbCBlaFQgLnNub3NpcmFwbW9jIE4ggoLiZ29sIE4gdHVvYmEgc2VrYXQgbWVodCBnbml0cm9zIDtzcGV0cyBOIHNla2F0IGtjYWIgbWVodCBnbml0dHVwIGRuYSB0dW8gc2VpcnRuZSBlaHQgZ25pa2NpUCAuc2xsZWMgZm8gcmVibXVuIGVodCBzaSBuILfCIG0gPSBOIjoieWh3IiwiKU4oTyI6ImVjYXBzIiwiKU4gZ29sIE4oTyI6ImVtaXQiLCJuXCl3b3IqKHRuaXJwICAgIG5cOmEgbmkgd29yIHJvZm5cKWV1clQ9bndvZCAsMCA+IHYgOnYgYWRibWFsKGVyZWh3X3Ryb3NuXCkwIDwgdiA6diBhZGJtYWwoZXJlaHdfdHJvc25cblxuXHYgPSBdaltdaVthICAgICAgICBuXDopc2V1bGF2ICxzZWNhbHAocGl6IG5pIHYgLClqICxpKCByb2YgICAgblwpbndvZD1lc3JldmVyICxdc2VjYWxwIG5pIGogLGkgcm9mIF1qW11pW2FbKGRldHJvcyA9IHNldWxhdiAgICBuXF0pXWpbXWlbYSh0c2V0IGZpICluKGVnbmFyIG5pIGogcm9mICltKGVnbmFyIG5pIGkgcm9mIClqICxpKFsgPSBzZWNhbHAgICAgblxzZWNhbHAgbndvIHJpZWh0IG5pICx0c2V0IGVodCBzc2FwIHRhaHQgc2VpcnRuZSBlaHQgeWxubyB0cm9zICMgICA6KWVzbGFGPW53b2QgLHRzZXQoZXJlaHdfdHJvcyBmZWRuXG5cblxdKW0oZWduYXIgbmkgaSByb2YgXW4gKiApMSArIGkoOm4gKiBpW3NtdW5bID0gYW5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDo0KiowMSA+IClzbXVuKHhhbSBybyA0KiowMS0gPCApc211bihuaW0gZmluXCkiXGdub3J3IHNpIGV6aXMgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiAqIG0gPT0gKXNtdW4obmVsIGRuYSAwMDEgPTwgbiA9PCAxIGRuYSAwMDEgPTwgbSA9PCAxKCB0b24gZmluXCkpXTIgKyBuICogbToyW2F0YWQgLHRuaShwYW0odHNpbCA9IHNtdW5uXCldMVthdGFkKHRuaSAsKV0wW2F0YWQodG5pID0gbiAsbW5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInNlY2FscCBud28gc3RpIG5pIHB1b3JnIGhjYWUgdHJvUyI6InQie1s6InRzaWwiew=="},419:{x:"Sort evens ascending and odds descending. Keep each group in its original slots.",in:"One integer matrix A.",out:"Print the resulting matrix.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
if not (1 <= m <= 100 and 1 <= n <= 100 and len(nums) == m * n):
    raise ValueError("the size is wrong")
if min(nums) < -10**4 or max(nums) > 10**4:
    raise ValueError("a number is out of range")
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,t:[["A single cell belongs to one row and one column",`1 1
0`,"0","zero"],["Equal entries occupy different positions",`1 3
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
2`,"one"],["Negative values, zeros and positive values",`2 3
-4 7 0
0 3 -2`,`-4 7 -2
0 3 0`,"neg"],["Only zeros",`2 3
0 0 0
0 0 0`,`0 0 0
0 0 0`,"zero"],["A row and a column of zeros",`2 3
5 0 -2
0 0 0`,`5 -2 0
0 0 0`,"zero"],["Everything on one line","2 3 3 -1 2 4 -2 0",`3 -1 -2
0 2 4`,"layout"],["One value on each line",`2
3
3
-1
2
4
-2
0`,`3 -1 -2
0 2 4`,"layout"],["The same numbers, written in unusual ways",`+2 003
+03 -01 002
+04 -02 0`,`3 -1 -2
0 2 4`,"odd"],["Text where a number should be",`2 3
3 -1 2
4 -2 ?`,0,"bad"],["Almost a number",`2 3
3 -1 5a
4 -2 0`,0,"bad"],["A number just below the limits",`2 3
-10001 -1 2
4 -2 0`,0,"out"],["A number just above the limits",`2 3
3 -1 2
4 -2 10001`,0,"out"],["A matrix without rows","0 3",0,"out"],["A matrix without columns","3 0",0,"out"],["A negative number of rows","-2 3",0,"out"],["A negative number of columns","3 -2",0,"out"],["One row more than the limits allow",`101 1
⟦i,101,1,9,412,1⟧`,0,"out"],["One column more than the limits allow",`1 101
⟦i,101,1,9,412⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`2 3
3 -1 2
4 -2`,0,"miss"],["A number with 31 digits",`2 3
3 -1 2
4 -2 1000000000000000000000000000000`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000 3
3 -1 2
4 -2 0`,0,"over"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,412,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTE2LjYsMzEuMSw1NjIuMFs6InlwIixdNzE1MDExLDc2NzcyLDcxMDdbOiJzcGV0cyIsIi5zZXVsYXYgZG5hIHNlY2FscCBOIHRzb20gdGEgZGxvaCBzdHNpbCBlaFQgLnNub3NpcmFwbW9jIE4ggoLiZ29sIE4gdHVvYmEgc2VrYXQgbWVodCBnbml0cm9zIDtzcGV0cyBOIHNla2F0IGtjYWIgbWVodCBnbml0dHVwIGRuYSB0dW8gc2VpcnRuZSBlaHQgZ25pa2NpUCAuc2xsZWMgZm8gcmVibXVuIGVodCBzaSBuILfCIG0gPSBOIjoieWh3IiwiKU4oTyI6ImVjYXBzIiwiKU4gZ29sIE4oTyI6ImVtaXQiLCJuXCl3b3IqKHRuaXJwICAgIG5cOmEgbmkgd29yIHJvZm5cKWV1clQ9bndvZCAsMCA9ISAyICUgdiA6diBhZGJtYWwoZXJlaHdfdHJvc25cKTAgPT0gMiAlIHYgOnYgYWRibWFsKGVyZWh3X3Ryb3NuXG5cblx2ID0gXWpbXWlbYSAgICAgICAgblw6KXNldWxhdiAsc2VjYWxwKHBpeiBuaSB2ICwpaiAsaSggcm9mICAgIG5cKW53b2Q9ZXNyZXZlciAsXXNlY2FscCBuaSBqICxpIHJvZiBdaltdaVthWyhkZXRyb3MgPSBzZXVsYXYgICAgblxdKV1qW11pW2EodHNldCBmaSApbihlZ25hciBuaSBqIHJvZiApbShlZ25hciBuaSBpIHJvZiApaiAsaShbID0gc2VjYWxwICAgIG5cc2VjYWxwIG53byByaWVodCBuaSAsdHNldCBlaHQgc3NhcCB0YWh0IHNlaXJ0bmUgZWh0IHlsbm8gdHJvcyAjICAgOillc2xhRj1ud29kICx0c2V0KGVyZWh3X3Ryb3MgZmVkblxuXG5cXSltKGVnbmFyIG5pIGkgcm9mIF1uICogKTEgKyBpKDpuICogaVtzbXVuWyA9IGFuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6NCoqMDEgPiApc211bih4YW0gcm8gNCoqMDEtIDwgKXNtdW4obmltIGZpblwpIlxnbm9ydyBzaSBlemlzIGVodCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KW4gKiBtID09IClzbXVuKG5lbCBkbmEgMDAxID08IG4gPTwgMSBkbmEgMDAxID08IG0gPTwgMSggdG9uIGZpblwpKV0yICsgbiAqIG06MlthdGFkICx0bmkocGFtKHRzaWwgPSBzbXVublwpXTFbYXRhZCh0bmkgLCldMFthdGFkKHRuaSA9IG4gLG1uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJzZWNhbHAgbndvIHN0aSBuaSBwdW9yZyBoY2FlIHRyb1MiOiJ0IntbOiJ0c2lsIns="},420:{x:"Sort all border values in ascending clockwise order. Leave all other cells fixed.",in:"One integer matrix A.",out:"Print the resulting matrix.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
if not (1 <= m <= 100 and 1 <= n <= 100 and len(nums) == m * n):
    raise ValueError("the size is wrong")
if min(nums) < -10**4 or max(nums) > 10**4:
    raise ValueError("a number is out of range")
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,t:[["A single cell belongs to one row and one column",`1 1
0`,"0","zero"],["Equal entries occupy different positions",`1 3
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
2`,"one"],["Negative values, zeros and positive values",`2 3
-4 7 0
0 3 -2`,`-4 -2 0
7 3 0`,"neg"],["Only zeros",`2 3
0 0 0
0 0 0`,`0 0 0
0 0 0`,"zero"],["A row and a column of zeros",`2 3
5 0 -2
0 0 0`,`-2 0 0
5 0 0`,"zero"],["Everything on one line","3 3 9 4 1 5 3 8 2 7 6",`1 2 4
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
8 7 6`,"layout"],["The same numbers, written in unusual ways",`+3 003
+09 +4 001
+05 +3 8
2 7 6`,`1 2 4
9 3 5
8 7 6`,"odd"],["Text where a number should be",`3 3
9 4 1
5 3 8
2 7 five`,0,"bad"],["Almost a number",`3 3
9 4 1
2.0 3 8
2 7 6`,0,"bad"],["A number just below the limits",`3 3
-10001 4 1
5 3 8
2 7 6`,0,"out"],["A number just above the limits",`3 3
9 4 1
5 3 8
2 7 10001`,0,"out"],["A matrix without rows","0 3",0,"out"],["A matrix without columns","3 0",0,"out"],["A negative number of rows","-2 3",0,"out"],["A negative number of columns","3 -2",0,"out"],["One row more than the limits allow",`101 1
⟦i,101,1,9,413,1⟧`,0,"out"],["One column more than the limits allow",`1 101
⟦i,101,1,9,413⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3 3
9 4 1
5 3 8
2 7`,0,"miss"],["A number with 31 digits",`3 3
9 4 1
5 3 8
2 7 -1000000000000000000000000000000`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000 3
9 4 1
5 3 8
2 7 6`,0,"over"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,413,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTU3LjEsNDU0LjAsMzIxLjBbOiJ5cCIsXTU5MjI0LDU0MTExLDA3MDNbOiJzcGV0cyIsIi5zcGV0cyBuILfCIG0gc2VrYXQgeGlydGFtIGVodCBnbml0bmlycCA7c25vc2lyYXBtb2MgYiCCguJnb2wgYiB0dW9iYSBzZWthdCBzZXVsYXYgcmllaHQgZ25pdHJvUyAuNjkzIHRzb20gdGEgLHNsbGVjIDQgkojiICluICsgbSgyID0gYiBzYWggcmVkcm9iIGVoVCI6InlodyIsIiliKE8iOiJlY2FwcyIsIiluILfCIG0gKyBiIGdvbCBiKE8iOiJlbWl0Iiwiblwpd29yKih0bmlycCAgICBuXDphIG5pIHdvciByb2ZuXHYgPSBdaltdaVthICAgIG5cOilzZXVsYXYgLHJlZHJvYihwaXogbmkgdiAsKWogLGkoIHJvZm5cKXJlZHJvYiBuaSBqICxpIHJvZiBdaltdaVthKGRldHJvcyA9IHNldWxhdm5cblxdKTEtICwwICwyIC0gbShlZ25hciBuaSBpIHJvZiApMCAsaShbID0rIHJlZHJvYiAgICBuXDoxID4gbiBmaW5cXSkxLSAsMS0gLDIgLSBuKGVnbmFyIG5pIGogcm9mIClqICwxIC0gbShbID0rIHJlZHJvYiAgICBuXDoxID4gbSBmaW5cXSltICwxKGVnbmFyIG5pIGkgcm9mICkxIC0gbiAsaShbICsgXSluKGVnbmFyIG5pIGogcm9mIClqICwwKFsgPSByZWRyb2JuXC5yZW5yb2MgdGZlbCBwb3QgZWh0IG1vcmYgLHJlZHJvIGVzaXdrY29sYyBuaSBzbGxlYyByZWRyb2IgZWhUICNuXG5cXSltKGVnbmFyIG5pIGkgcm9mIF1uICogKTEgKyBpKDpuICogaVtzbXVuWyA9IGFuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6NCoqMDEgPiApc211bih4YW0gcm8gNCoqMDEtIDwgKXNtdW4obmltIGZpblwpIlxnbm9ydyBzaSBlemlzIGVodCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KW4gKiBtID09IClzbXVuKG5lbCBkbmEgMDAxID08IG4gPTwgMSBkbmEgMDAxID08IG0gPTwgMSggdG9uIGZpblwpKV0yICsgbiAqIG06MlthdGFkICx0bmkocGFtKHRzaWwgPSBzbXVublwpXTFbYXRhZCh0bmkgLCldMFthdGFkKHRuaSA9IG4gLG1uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJ0cm9zIG5laHQgLHJlZHJvIG5pIHNsbGVjIHJlZHJvYiBlaHQgdHNpTCI6InQie1s6InRzaWwiew=="},421:{x:"Sort only positive border values in ascending clockwise order. Leave all other cells fixed.",in:"One integer matrix A.",out:"Print the resulting matrix.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
if not (1 <= m <= 100 and 1 <= n <= 100 and len(nums) == m * n):
    raise ValueError("the size is wrong")
if min(nums) < -10**4 or max(nums) > 10**4:
    raise ValueError("a number is out of range")
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,t:[["No entry is strictly positive",`1 1
0`,"0","zero"],["Negative fixed",`1 3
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
-8`,"one"],["Negative values, zeros and positive values",`2 3
-4 7 0
0 3 -2`,`-4 3 0
0 7 -2`,"neg"],["Only zeros",`2 3
0 0 0
0 0 0`,`0 0 0
0 0 0`,"zero"],["A row and a column of zeros",`2 3
5 0 -2
0 0 0`,`5 0 -2
0 0 0`,"zero"],["Everything on one line","3 3 3 0 2 -1 4 5 9 7 8",`2 0 3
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
9 8 7`,"layout"],["The same numbers, written in unusual ways",`+3 003
+03 +0 002
-01 +4 5
9 7 8`,`2 0 3
-1 4 5
9 8 7`,"odd"],["Text where a number should be",`3 3
3 0 2
-1 4 5
9 7 abc`,0,"bad"],["Almost a number",`3 3
3 0 2
12x 4 5
9 7 8`,0,"bad"],["A number just below the limits",`3 3
-10001 0 2
-1 4 5
9 7 8`,0,"out"],["A number just above the limits",`3 3
3 0 2
-1 4 5
9 7 10001`,0,"out"],["A matrix without rows","0 3",0,"out"],["A matrix without columns","3 0",0,"out"],["A negative number of rows","-2 3",0,"out"],["A negative number of columns","3 -2",0,"out"],["One row more than the limits allow",`101 1
⟦i,101,1,9,414,1⟧`,0,"out"],["One column more than the limits allow",`1 101
⟦i,101,1,9,414⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3 3
3 0 2
-1 4 5
9 7`,0,"miss"],["A number with 31 digits",`3 3
3 0 2
-1 4 5
9 7 1000000000000000000000000000000`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000 3
3 0 2
-1 4 5
9 7 8`,0,"over"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,414,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTQwLjIsMTQ0LjAsMjIxLjBbOiJ5cCIsXTY3ODE0LDgzOTAxLDc4OTJbOiJzcGV0cyIsIi5zcGV0cyBuILfCIG0gc2VrYXQgeGlydGFtIGVodCBnbml0bmlycCA7c25vc2lyYXBtb2MgYiCCguJnb2wgYiB0dW9iYSBzZWthdCBzZXVsYXYgcmllaHQgZ25pdHJvUyAuNjkzIHRzb20gdGEgLHNsbGVjIDQgkojiICluICsgbSgyID0gYiBzYWggcmVkcm9iIGVoVCI6InlodyIsIiliKE8iOiJlY2FwcyIsIiluILfCIG0gKyBiIGdvbCBiKE8iOiJlbWl0Iiwiblwpd29yKih0bmlycCAgICBuXDphIG5pIHdvciByb2ZuXHYgPSBdaltdaVthICAgIG5cOilzZXVsYXYgLHJlZHJvYihwaXogbmkgdiAsKWogLGkoIHJvZm5cKXJlZHJvYiBuaSBqICxpIHJvZiBdaltdaVthKGRldHJvcyA9IHNldWxhdm5cZXZvbSBzZW5vIGV2aXRpc29wIGVodCB5bG5vICMgICBdMCA+IF1qW11pW2EgZmkgcmVkcm9iIG5pIGogLGkgcm9mIClqICxpKFsgPSByZWRyb2JuXG5cXSkxLSAsMCAsMiAtIG0oZWduYXIgbmkgaSByb2YgKTAgLGkoWyA9KyByZWRyb2IgICAgblw6MSA+IG4gZmluXF0pMS0gLDEtICwyIC0gbihlZ25hciBuaSBqIHJvZiApaiAsMSAtIG0oWyA9KyByZWRyb2IgICAgblw6MSA+IG0gZmluXF0pbSAsMShlZ25hciBuaSBpIHJvZiApMSAtIG4gLGkoWyArIF0pbihlZ25hciBuaSBqIHJvZiApaiAsMChbID0gcmVkcm9iblwucmVucm9jIHRmZWwgcG90IGVodCBtb3JmICxyZWRybyBlc2l3a2NvbGMgbmkgc2xsZWMgcmVkcm9iIGVoVCAjblxuXF0pbShlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgPSBhblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjQqKjAxID4gKXNtdW4oeGFtIHJvIDQqKjAxLSA8IClzbXVuKG5pbSBmaW5cKSJcZ25vcncgc2kgZXppcyBlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiluICogbSA9PSApc211bihuZWwgZG5hIDAwMSA9PCBuID08IDEgZG5hIDAwMSA9PCBtID08IDEoIHRvbiBmaW5cKSldMiArIG4gKiBtOjJbYXRhZCAsdG5pKHBhbSh0c2lsID0gc211bm5cKV0xW2F0YWQodG5pICwpXTBbYXRhZCh0bmkgPSBuICxtblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwidHJvcyBuZWh0ICxyZWRybyBuaSBzbGxlYyByZWRyb2IgZWh0IHRzaUwiOiJ0IntbOiJ0c2lsIns="},422:{x:"Sort rows by increasing sum, retaining input order for ties.",in:"One integer matrix A.",out:"Print the resulting matrix.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
if not (1 <= m <= 100 and 1 <= n <= 100 and len(nums) == m * n):
    raise ValueError("the size is wrong")
if min(nums) < -10**4 or max(nums) > 10**4:
    raise ValueError("a number is out of range")
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,t:[["A single cell belongs to one row and one column",`1 1
0`,"0","zero"],["Tied sums",`2 2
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
2`,"one"],["Negative values, zeros and positive values",`2 3
-4 7 0
0 3 -2`,`0 3 -2
-4 7 0`,"neg"],["Only zeros",`2 3
0 0 0
0 0 0`,`0 0 0
0 0 0`,"zero"],["A row and a column of zeros",`2 3
5 0 -2
0 0 0`,`0 0 0
5 0 -2`,"zero"],["Everything on one line","3 2 3 2 1 0 -1 1",`-1 1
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
3 2`,"layout"],["The same numbers, written in unusual ways",`+3 002
+03 +2
001 +0
-01 1`,`-1 1
1 0
3 2`,"odd"],["Text where a number should be",`3 2
3 2
1 0
-1 x`,0,"bad"],["Almost a number",`3 2
3 2
3.5 0
-1 1`,0,"bad"],["A number just below the limits",`3 2
-10001 2
1 0
-1 1`,0,"out"],["A number just above the limits",`3 2
3 2
1 0
-1 10001`,0,"out"],["A matrix without rows","0 3",0,"out"],["A matrix without columns","3 0",0,"out"],["A negative number of rows","-2 3",0,"out"],["A negative number of columns","3 -2",0,"out"],["One row more than the limits allow",`101 1
⟦i,101,1,9,415,1⟧`,0,"out"],["One column more than the limits allow",`1 101
⟦i,101,1,9,415⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3 2
3 2
1 0
-1`,0,"miss"],["A number with 31 digits",`3 2
3 2
1 0
-1 -1000000000000000000000000000000`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000 2
3 2
1 0
-1 1`,0,"over"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,415,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTg2LjEsMTI0LjAsNTAxLjBbOiJ5cCIsXTkwMzA1LDk1NjIxLDkwMjNbOiJzcGV0cyIsIi53b3IgaGNhZSByb2YgbXVzIGVubyBzcGVlayB0cm9zIGVoVCAuc25vc2lyYXBtb2MgbSCCguJnb2wgbSB0dW9iYSBzZWthdCBzbXVzIG0gZ25pdHJvcyA7bGxhIG5pIHNwZXRzIG4gt8IgbSAsZWNubyBwdSBkZWRkYSBzaSB3b3IgaGNhRSI6InlodyIsIiltKE8iOiJlY2FwcyIsIiluILfCIG0gKyBtIGdvbCBtKE8iOiJlbWl0Iiwiblwpd29yKih0bmlycCAgICBuXDphIG5pIHdvciByb2ZuXGVsYmF0cyBzaSB0cm9zIGVodCA6cmVkcm8gcmllaHQgcGVlayBzbXVzIGxhdXFlICMgICAgICAgICAgICAgICltdXM9eWVrKHRyb3MuYW5cblxdKW0oZWduYXIgbmkgaSByb2YgXW4gKiApMSArIGkoOm4gKiBpW3NtdW5bID0gYW5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDo0KiowMSA+IClzbXVuKHhhbSBybyA0KiowMS0gPCApc211bihuaW0gZmluXCkiXGdub3J3IHNpIGV6aXMgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiAqIG0gPT0gKXNtdW4obmVsIGRuYSAwMDEgPTwgbiA9PCAxIGRuYSAwMDEgPTwgbSA9PCAxKCB0b24gZmluXCkpXTIgKyBuICogbToyW2F0YWQgLHRuaShwYW0odHNpbCA9IHNtdW5uXCldMVthdGFkKHRuaSAsKV0wW2F0YWQodG5pID0gbiAsbW5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInNtdXMgcmllaHQgeWIgc3dvciBlaHQgdHJvUyI6InQie1s6InRzaWwiew=="},423:{x:"Place all entries in ascending order along a clockwise inward spiral, starting at the top left and moving right.",in:"One integer matrix A.",out:"Print the resulting matrix.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
if not (1 <= m <= 100 and 1 <= n <= 100 and len(nums) == m * n):
    raise ValueError("the size is wrong")
if min(nums) < -10**4 or max(nums) > 10**4:
    raise ValueError("a number is out of range")
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,t:[["A single cell belongs to one row and one column",`1 1
0`,"0","zero"],["Equal entries occupy different positions",`1 3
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
2`,"one"],["Negative values, zeros and positive values",`2 3
-4 7 0
0 3 -2`,`-4 -2 0
7 3 0`,"neg"],["Only zeros",`2 3
0 0 0
0 0 0`,`0 0 0
0 0 0`,"zero"],["A row and a column of zeros",`2 3
5 0 -2
0 0 0`,`-2 0 0
5 0 0`,"zero"],["Everything on one line","3 3 9 4 1 5 3 8 2 7 6",`1 2 3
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
7 6 5`,"layout"],["The same numbers, written in unusual ways",`+3 003
+09 +4 001
+05 +3 8
2 7 6`,`1 2 3
8 9 4
7 6 5`,"odd"],["Text where a number should be",`3 3
9 4 1
5 3 8
2 7 two`,0,"bad"],["Almost a number",`3 3
9 4 1
1O 3 8
2 7 6`,0,"bad"],["A number just below the limits",`3 3
-10001 4 1
5 3 8
2 7 6`,0,"out"],["A number just above the limits",`3 3
9 4 1
5 3 8
2 7 10001`,0,"out"],["A matrix without rows","0 3",0,"out"],["A matrix without columns","3 0",0,"out"],["A negative number of rows","-2 3",0,"out"],["A negative number of columns","3 -2",0,"out"],["One row more than the limits allow",`101 1
⟦i,101,1,9,416,1⟧`,0,"out"],["One column more than the limits allow",`1 101
⟦i,101,1,9,416⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3 3
9 4 1
5 3 8
2 7`,0,"miss"],["A number with 31 digits",`3 3
9 4 1
5 3 8
2 7 1000000000000000000000000000000`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000 3
9 4 1
5 3 8
2 7 6`,0,"over"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,416,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTcyLjYsMjAuMSwzMi4wWzoieXAiLF0zNjcwOSw4ODgyMiw3Mjg1Wzoic3BldHMiLCIuc2V1bGF2IE4gZG5hIHNlY2FscCBOIGRsb2ggc3RzaWwgZWhUIC5zbm9zaXJhcG1vYyBOIIKC4mdvbCBOIHR1b2JhICxlbWl0IHRzb20gZWh0IHNla2F0IGduaXRyb3MgO2Vjbm8gbGxlYyBoY2FlIHN0aXNpdiBrbGF3IGVoVCAuc2xsZWMgZm8gcmVibXVuIGVodCBzaSBuILfCIG0gPSBOIjoieWh3IiwiKU4oTyI6ImVjYXBzIiwiKU4gZ29sIE4oTyI6ImVtaXQiLCJuXCl3b3IqKHRuaXJwICAgIG5cOmEgbmkgd29yIHJvZm5cdiA9IF1qW11pW2EgICAgblw6KXNldWxhdiAsaHRhcChwaXogbmkgdiAsKWogLGkoIHJvZm5cMSAtIHRoZ2lyICwxIC0gbW90dG9iICwxICsgdGZlbCAsMSArIHBvdCA9IHRoZ2lyICxtb3R0b2IgLHRmZWwgLHBvdCAgICBuXF0pMS0gLHBvdCAsMSAtIG1vdHRvYihlZ25hciBuaSBpIHJvZiApdGZlbCAsaShbID0rIGh0YXAgICAgICAgIG5cOnRoZ2lyIDwgdGZlbCBmaSAgICBuXF0pMS0gLDEgLSB0ZmVsICwxIC0gdGhnaXIoZWduYXIgbmkgaiByb2YgKWogLG1vdHRvYihbID0rIGh0YXAgICAgICAgIG5cOm1vdHRvYiA8IHBvdCBmaSAgICBuXF0pMSArIG1vdHRvYiAsMSArIHBvdChlZ25hciBuaSBpIHJvZiApdGhnaXIgLGkoWyA9KyBodGFwICAgIG5cXSkxICsgdGhnaXIgLHRmZWwoZWduYXIgbmkgaiByb2YgKWogLHBvdChbID0rIGh0YXAgICAgblw6dGhnaXIgPTwgdGZlbCBkbmEgbW90dG9iID08IHBvdCBlbGlod25ccmVkcm8gbGFyaXBzIG5pIHNsbGVjIGVodCAjICAgICAgICAgICAgICAgICAgICBdWyA9IGh0YXBuXDEgLSBuICwxIC0gbSAsMCAsMCA9IHRoZ2lyICxtb3R0b2IgLHRmZWwgLHBvdG5cKXdvciBuaSB2IHJvZiBhIG5pIHdvciByb2YgdihkZXRyb3MgPSBzZXVsYXZuXG5cXSltKGVnbmFyIG5pIGkgcm9mIF1uICogKTEgKyBpKDpuICogaVtzbXVuWyA9IGFuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6NCoqMDEgPiApc211bih4YW0gcm8gNCoqMDEtIDwgKXNtdW4obmltIGZpblwpIlxnbm9ydyBzaSBlemlzIGVodCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KW4gKiBtID09IClzbXVuKG5lbCBkbmEgMDAxID08IG4gPTwgMSBkbmEgMDAxID08IG0gPTwgMSggdG9uIGZpblwpKV0yICsgbiAqIG06MlthdGFkICx0bmkocGFtKHRzaWwgPSBzbXVublwpXTFbYXRhZCh0bmkgLCldMFthdGFkKHRuaSA9IG4gLG1uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJnbmlyIHliIGduaXIgZG51b3JhIGtsYVciOiJ0IntbOiJ0c2lsIns="},424:{x:"Place sorted entries along alternating rows, starting left to right on row 1.",in:"One integer matrix A.",out:"Print the resulting matrix.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
if not (1 <= m <= 100 and 1 <= n <= 100 and len(nums) == m * n):
    raise ValueError("the size is wrong")
if min(nums) < -10**4 or max(nums) > 10**4:
    raise ValueError("a number is out of range")
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,t:[["A single cell belongs to one row and one column",`1 1
0`,"0","zero"],["Equal entries occupy different positions",`1 3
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
2`,"one"],["Negative values, zeros and positive values",`2 3
-4 7 0
0 3 -2`,`-4 -2 0
7 3 0`,"neg"],["Only zeros",`2 3
0 0 0
0 0 0`,`0 0 0
0 0 0`,"zero"],["A row and a column of zeros",`2 3
5 0 -2
0 0 0`,`-2 0 0
5 0 0`,"zero"],["Everything on one line","3 3 9 4 1 5 3 8 2 7 6",`1 2 3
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
7 8 9`,"layout"],["The same numbers, written in unusual ways",`+3 003
+09 +4 001
+05 +3 8
2 7 6`,`1 2 3
6 5 4
7 8 9`,"odd"],["Text where a number should be",`3 3
9 4 1
5 3 8
2 7 hello`,0,"bad"],["Almost a number",`3 3
9 4 1
--4 3 8
2 7 6`,0,"bad"],["A number just below the limits",`3 3
-10001 4 1
5 3 8
2 7 6`,0,"out"],["A number just above the limits",`3 3
9 4 1
5 3 8
2 7 10001`,0,"out"],["A matrix without rows","0 3",0,"out"],["A matrix without columns","3 0",0,"out"],["A negative number of rows","-2 3",0,"out"],["A negative number of columns","3 -2",0,"out"],["One row more than the limits allow",`101 1
⟦i,101,1,9,417,1⟧`,0,"out"],["One column more than the limits allow",`1 101
⟦i,101,1,9,417⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3 3
9 4 1
5 3 8
2 7`,0,"miss"],["A number with 31 digits",`3 3
9 4 1
5 3 8
2 7 -1000000000000000000000000000000`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000 3
9 4 1
5 3 8
2 7 6`,0,"over"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,417,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTEyLjMsNzQ2LjAsNTQxLjBbOiJ5cCIsXTkwNTA2LDk1MjUxLDQ4ODNbOiJzcGV0cyIsIi5zcmVibXVuIE4gc2Rsb2ggdHNpbCBlaFQgLnNwZXRzIE4gc2VrYXQgc3dvciBlaHQgZ25pbnJ1dCBkbmEgZ25pdHR1YyA7c25vc2lyYXBtb2MgTiCCguJnb2wgTiB0dW9iYSBzZWthdCBnbml0cm9TIC5zbGxlYyBmbyByZWJtdW4gZWh0IHNpIG4gt8IgbSA9IE4iOiJ5aHciLCIpTihPIjoiZWNhcHMiLCIpTiBnb2wgTihPIjoiZW1pdCIsIm5cc2RyYXdrY2FiIHNudXIgd29yIGRub2NlcyB5cmV2ZSAjICAgKSldMS06Olt3b3IgZXNsZSAwID09IDIgJSBpIGZpIHdvcigqKHRuaXJwICAgIG5cXW4gKiApMSArIGkoOm4gKiBpW3NldWxhdiA9IHdvciAgICBuXDopbShlZ25hciBuaSBpIHJvZm5cKXdvciBuaSB2IHJvZiBhIG5pIHdvciByb2YgdihkZXRyb3MgPSBzZXVsYXZuXG5cXSltKGVnbmFyIG5pIGkgcm9mIF1uICogKTEgKyBpKDpuICogaVtzbXVuWyA9IGFuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6NCoqMDEgPiApc211bih4YW0gcm8gNCoqMDEtIDwgKXNtdW4obmltIGZpblwpIlxnbm9ydyBzaSBlemlzIGVodCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KW4gKiBtID09IClzbXVuKG5lbCBkbmEgMDAxID08IG4gPTwgMSBkbmEgMDAxID08IG0gPTwgMSggdG9uIGZpblwpKV0yICsgbiAqIG06MlthdGFkICx0bmkocGFtKHRzaWwgPSBzbXVublwpXTFbYXRhZCh0bmkgLCldMFthdGFkKHRuaSA9IG4gLG1uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJkbnVvcmEgd29yIGRub2NlcyB5cmV2ZSBucnV0IG5laHQgLHRyb1MiOiJ0IntbOiJ0c2lsIns="},425:{x:"List all negative entries in descending order.",in:"One decimal matrix A.",out:"Print the sorted list, or `EMPTY`.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(float, data[2:m * n + 2]))
if not (1 <= m <= 100 and 1 <= n <= 100 and len(nums) == m * n):
    raise ValueError("the size is wrong")
if not all(-10**4 <= v <= 10**4 for v in nums):
    raise ValueError("a number is out of range")
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,real:1e-6,t:[["One zero entry",`1 1
0`,"EMPTY","zero"],["No entry is zero or positive",`1 3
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
-8`,"-7 -8","one"],["Negative values, zeros and positive values",`2 3
-4.5 7.5 0
0 3.5 -2.5`,"-2.5 -4.5","neg"],["Only zeros",`2 3
0 0 0
0 0 0`,"EMPTY","zero"],["A row and a column of zeros",`2 3
5.5 0 -2.5
0 0 0`,"-2.5","zero"],["Everything on one line","2 3 2.5 0 -1 1 -3.5 2.5","-1 -3.5","layout"],["One value on each line",`2
3
2.5
0
-1
1
-3.5
2.5`,"-1 -3.5","layout"],["The same numbers, written in unusual ways",`+2 003
2.500 +.0 -1.
+1. -3.5 2.5`,"-1 -3.5","odd"],["Text where a number should be",`2 3
2.5 0 -1
1 -3.5 ?`,0,"bad"],["Almost a number",`2 3
2.5 0 3.5a
1 -3.5 2.5`,0,"bad"],["A number just below the limits",`2 3
-10000.01 0 -1
1 -3.5 2.5`,0,"out"],["A number just above the limits",`2 3
2.5 0 -1
1 -3.5 10000.01`,0,"out"],["A matrix without rows","0 3",0,"out"],["A matrix without columns","3 0",0,"out"],["A negative number of rows","-2 3",0,"out"],["A negative number of columns","3 -2",0,"out"],["One row more than the limits allow",`101 1
⟦i,101,1,9,418,1⟧`,0,"out"],["One column more than the limits allow",`1 101
⟦i,101,1,9,418⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`2 3
2.5 0 -1
1 -3.5`,0,"miss"],["A number too large for a float",`2 3
2.5 0 -1
1 -3.5 1e400`,0,"over"],["nan, which stands for “not a number”",`2 3
2.5 0 -1
1 -3.5 nan`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000 3
2.5 0 -1
1 -3.5 2.5`,0,"over"]],big:{tpl:`{n} {n}
⟦d,{nn},-10000,10000,418,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTEuNCwxOTguMCwzMDIuMFs6InlwIixdMzYxNTQsNjQzMTEsMjY4Mls6InNwZXRzIiwiLnNyZWJtdW4gTiB0c29tIHRhIHNkbG9oIHRzaWwgZWhUIC5zbm9zaXJhcG1vYyBOIIKC4mdvbCBOIHR1b2JhIHNla2F0IG1laHQgZ25pdHJvcyBkbmEgLHNlaXJ0bmUgZWh0IHN0Y2VsbG9jIHNzYXAgZW5PIC5zbGxlYyBmbyByZWJtdW4gZWh0IHNpIG4gt8IgbSA9IE4iOiJ5aHciLCIpTihPIjoiZWNhcHMiLCIpTiBnb2wgTihPIjoiZW1pdCIsIm5cKSldIlxZVFBNRSJcWyBybyBkbnVvZigqKHRuaXJwblwpZXVyVD1lc3JldmVyICxdMCA8IHYgZmkgd29yIG5pIHYgcm9mIGEgbmkgd29yIHJvZiB2WyhkZXRyb3MgPSBkbnVvZm5cblxdKW0oZWduYXIgbmkgaSByb2YgXW4gKiApMSArIGkoOm4gKiBpW3NtdW5bID0gYW5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDopc211biBuaSB2IHJvZiA0KiowMSA9PCB2ID08IDQqKjAxLShsbGEgdG9uIGZpblwpIlxnbm9ydyBzaSBlemlzIGVodCJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KW4gKiBtID09IClzbXVuKG5lbCBkbmEgMDAxID08IG4gPTwgMSBkbmEgMDAxID08IG0gPTwgMSggdG9uIGZpblwpKV0yICsgbiAqIG06MlthdGFkICx0YW9sZihwYW0odHNpbCA9IHNtdW5uXCldMVthdGFkKHRuaSAsKV0wW2F0YWQodG5pID0gbiAsbW5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsInRyb3MgbmVodCAsbWVodCB0Y2VsbG9DIjoidCJ7WzoidHNpbCJ7"},426:{x:"Build B with bᵢⱼ = ∣aᵢⱼ∣.",in:"One decimal matrix A.",out:"Print the resulting matrix.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(float, data[2:m * n + 2]))
if not (1 <= m <= 100 and 1 <= n <= 100 and len(nums) == m * n):
    raise ValueError("the size is wrong")
if not all(-10**4 <= v <= 10**4 for v in nums):
    raise ValueError("a number is out of range")
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,real:1e-6,t:[["One zero entry",`1 1
0`,"0","zero"],["No entry is zero or positive",`1 3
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
8`,"one"],["Negative values, zeros and positive values",`2 3
-4.5 7.5 0
0 3.5 -2.5`,`4.5 7.5 0
0 3.5 2.5`,"neg"],["Only zeros",`2 3
0 0 0
0 0 0`,`0 0 0
0 0 0`,"zero"],["A row and a column of zeros",`2 3
5.5 0 -2.5
0 0 0`,`5.5 0 2.5
0 0 0`,"zero"],["Everything on one line","2 3 2.5 0 -1 1 -3.5 2.5",`2.5 0 1
1 3.5 2.5`,"layout"],["One value on each line",`2
3
2.5
0
-1
1
-3.5
2.5`,`2.5 0 1
1 3.5 2.5`,"layout"],["The same numbers, written in unusual ways",`+2 003
2.500 +.0 -1.
+1. -3.5 2.5`,`2.5 0 1
1 3.5 2.5`,"odd"],["Text where a number should be",`2 3
2.5 0 -1
1 -3.5 ten`,0,"bad"],["Almost a number",`2 3
2.5 0 0.5.
1 -3.5 2.5`,0,"bad"],["A number just below the limits",`2 3
-10000.01 0 -1
1 -3.5 2.5`,0,"out"],["A number just above the limits",`2 3
2.5 0 -1
1 -3.5 10000.01`,0,"out"],["A matrix without rows","0 3",0,"out"],["A matrix without columns","3 0",0,"out"],["A negative number of rows","-2 3",0,"out"],["A negative number of columns","3 -2",0,"out"],["One row more than the limits allow",`101 1
⟦i,101,1,9,419,1⟧`,0,"out"],["One column more than the limits allow",`1 101
⟦i,101,1,9,419⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`2 3
2.5 0 -1
1 -3.5`,0,"miss"],["A number too large for a float",`2 3
2.5 0 -1
1 -3.5 1e400`,0,"over"],["nan, which stands for “not a number”",`2 3
2.5 0 -1
1 -3.5 nan`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000 3
2.5 0 -1
1 -3.5 2.5`,0,"over"]],big:{tpl:`{n} {n}
⟦d,{nn},-10000,10000,419,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTIuNiw4Mi4xLDc3Mi4wWzoieXAiLF05MDQwNSw5MDcyMSw0MzIzWzoic3BldHMiLCIuc3JlYm11biBuILfCIG0gc2Rsb2ggeGlydGFtIHdlbiBlaFQgLmhjYWUgcm9mIHNub2l0YXJlcG8gZm8gcmVibXVuIGRleGlmIGEgaHRpdyAsZWNubyBzbGxlYyBuILfCIG0gZWh0IGZvIGhjYWUgc3Rpc2l2IHRJIjoieWh3IiwiKW4gt8IgbShPIjoiZWNhcHMiLCIpbiC3wiBtKE8iOiJlbWl0Iiwiblwpd29yKih0bmlycCAgICBuXDpiIG5pIHdvciByb2ZuXF1hIG5pIHdvciByb2YgXXdvciBuaSB2IHJvZiApdihzYmFbWyA9IGJuXG5cXSltKGVnbmFyIG5pIGkgcm9mIF1uICogKTEgKyBpKDpuICogaVtzbXVuWyA9IGFuXCkiXGVnbmFyIGZvIHR1byBzaSByZWJtdW4gYSJcKHJvcnJFZXVsYVYgZXNpYXIgICAgblw6KXNtdW4gbmkgdiByb2YgNCoqMDEgPTwgdiA9PCA0KiowMS0obGxhIHRvbiBmaW5cKSJcZ25vcncgc2kgZXppcyBlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiluICogbSA9PSApc211bihuZWwgZG5hIDAwMSA9PCBuID08IDEgZG5hIDAwMSA9PCBtID08IDEoIHRvbiBmaW5cKSldMiArIG4gKiBtOjJbYXRhZCAsdGFvbGYocGFtKHRzaWwgPSBzbXVublwpXTFbYXRhZCh0bmkgLCldMFthdGFkKHRuaSA9IG4gLG1uXCkodGlscHMuKShkYWVyLm5pZHRzLnN5cyA9IGF0YWRuXG5cc3lzIHRyb3BtaSI6ImMiLCJ3b3IgeWIgd29yIHhpcnRhbSB3ZW4gZWh0IGRsaXVCIjoidCJ7WzoidHNpbCJ7"},427:{x:"Set bᵢⱼ to the largest entry in row i or column j of A.",in:"One integer matrix A.",out:"Print the resulting matrix.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
if not (1 <= m <= 100 and 1 <= n <= 100 and len(nums) == m * n):
    raise ValueError("the size is wrong")
if min(nums) < -10**4 or max(nums) > 10**4:
    raise ValueError("a number is out of range")
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,t:[["A single cell belongs to one row and one column",`1 1
0`,"0","zero"],["Only one row, with no cells above or below",`1 3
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
2`,"one"],["Negative values, zeros and positive values",`2 3
-4 7 0
0 3 -2`,`7 7 7
3 7 3`,"neg"],["Only zeros",`2 3
0 0 0
0 0 0`,`0 0 0
0 0 0`,"zero"],["A row and a column of zeros",`2 3
5 0 -2
0 0 0`,`5 5 5
5 0 0`,"zero"],["Everything on one line","2 3 2 -3 2 0 4 -1",`2 4 2
4 4 4`,"layout"],["One value on each line",`2
3
2
-3
2
0
4
-1`,`2 4 2
4 4 4`,"layout"],["The same numbers, written in unusual ways",`+2 003
+02 -03 002
+0 +4 -1`,`2 4 2
4 4 4`,"odd"],["Text where a number should be",`2 3
2 -3 2
0 4 abc`,0,"bad"],["Almost a number",`2 3
2 -3 12x
0 4 -1`,0,"bad"],["A number just below the limits",`2 3
-10001 -3 2
0 4 -1`,0,"out"],["A number just above the limits",`2 3
2 -3 2
0 4 10001`,0,"out"],["A matrix without rows","0 3",0,"out"],["A matrix without columns","3 0",0,"out"],["A negative number of rows","-2 3",0,"out"],["A negative number of columns","3 -2",0,"out"],["One row more than the limits allow",`101 1
⟦i,101,1,9,420,1⟧`,0,"out"],["One column more than the limits allow",`1 101
⟦i,101,1,9,420⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`2 3
2 -3 2
0 4`,0,"miss"],["A number with 31 digits",`2 3
2 -3 2
0 4 1000000000000000000000000000000`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000 3
2 -3 2
0 4 -1`,0,"over"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,420,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTE4LjMsMzI3LjAsNzcxLjBbOiJ5cCIsXTAxNjA3LDAxODcxLDUzNTRbOiJzcGV0cyIsIi5zcmVibXVuIG4gKyBtIGRsb2ggc3RzaWwgb3d0IGVoVCAuKSluICsgbSggt8IgbiC3wiBtKE8gZWthdCBkbHVvdyBsbGVjIHlyZXZlIHJvZiBubXVsb2MgYSBkbmEgd29yIGEgZ25paGNyYWVTIC5ub3NpcmFwbW9jIGVubyBzZGVlbiBsbGVjIGhjYWUgbmVodCA7c3BldHMgbiC3wiBtILfCIDIgc2VrYXQgYW1peGFtIGVodCBnbmlkbmlGIjoieWh3IiwiKW4gKyBtKE8iOiJlY2FwcyIsIiluILfCIG0oTyI6ImVtaXQiLCJuXCldKW4oZWduYXIgbmkgaiByb2YgKV1qW3hhbV9sb2MgLF1pW3hhbV93b3IoeGFtWyoodG5pcnAgICAgblw6KW0oZWduYXIgbmkgaSByb2ZuXHNubXVsb2MgZWh0IHNldmlnIClhKihwaXogIyAgIF0pYSoocGl6IG5pIG5tdWxvYyByb2YgKW5tdWxvYyh4YW1bID0geGFtX2xvY25cXWEgbmkgd29yIHJvZiApd29yKHhhbVsgPSB4YW1fd29yblxuXF0pbShlZ25hciBuaSBpIHJvZiBdbiAqICkxICsgaSg6biAqIGlbc211blsgPSBhblwpIlxlZ25hciBmbyB0dW8gc2kgcmVibXVuIGEiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOjQqKjAxID4gKXNtdW4oeGFtIHJvIDQqKjAxLSA8IClzbXVuKG5pbSBmaW5cKSJcZ25vcncgc2kgZXppcyBlaHQiXChyb3JyRWV1bGFWIGVzaWFyICAgIG5cOiluICogbSA9PSApc211bihuZWwgZG5hIDAwMSA9PCBuID08IDEgZG5hIDAwMSA9PCBtID08IDEoIHRvbiBmaW5cKSldMiArIG4gKiBtOjJbYXRhZCAsdG5pKHBhbSh0c2lsID0gc211bm5cKV0xW2F0YWQodG5pICwpXTBbYXRhZCh0bmkgPSBuICxtblwpKHRpbHBzLikoZGFlci5uaWR0cy5zeXMgPSBhdGFkblxuXHN5cyB0cm9wbWkiOiJjIiwidHNyaWYgbXVtaXhhbSBubXVsb2MgZG5hIHdvciBoY2FlIGRuaUYiOiJ0IntbOiJ0c2lsIns="},428:{x:"Set bᵢⱼ to the number of positive neighbors of cell (i, j).",in:"One integer matrix A.",out:"Print the resulting matrix.",lim:"1 ≤ m, n ≤ 100, −10⁴ ≤ aᵢⱼ ≤ 10⁴.",rd:`import sys

data = sys.stdin.read().split()
m, n = int(data[0]), int(data[1])
nums = list(map(int, data[2:m * n + 2]))
if not (1 <= m <= 100 and 1 <= n <= 100 and len(nums) == m * n):
    raise ValueError("the size is wrong")
if min(nums) < -10**4 or max(nums) > 10**4:
    raise ValueError("a number is out of range")
a = [nums[i * n:(i + 1) * n] for i in range(m)]
`,t:[["An isolated cell has no neighbors",`1 1
0`,"0","zero"],["Plateau",`1 3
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
1`,"one"],["Negative values, zeros and positive values",`2 3
-4 7 0
0 3 -2`,`2 1 2
2 1 2`,"neg"],["Only zeros",`2 3
0 0 0
0 0 0`,`0 0 0
0 0 0`,"zero"],["A row and a column of zeros",`2 3
5 0 -2
0 0 0`,`0 1 0
1 1 0`,"zero"],["Everything on one line","3 3 1 2 1 0 -1 0 3 3 1",`1 2 1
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
1 2 1`,"layout"],["The same numbers, written in unusual ways",`+3 003
+01 +2 001
+0 -01 0
3 3 1`,`1 2 1
4 6 4
1 2 1`,"odd"],["Text where a number should be",`3 3
1 2 1
0 -1 0
3 3 x`,0,"bad"],["Almost a number",`3 3
1 2 1
3.5 -1 0
3 3 1`,0,"bad"],["A number just below the limits",`3 3
-10001 2 1
0 -1 0
3 3 1`,0,"out"],["A number just above the limits",`3 3
1 2 1
0 -1 0
3 3 10001`,0,"out"],["A matrix without rows","0 3",0,"out"],["A matrix without columns","3 0",0,"out"],["A negative number of rows","-2 3",0,"out"],["A negative number of columns","3 -2",0,"out"],["One row more than the limits allow",`101 1
⟦i,101,1,9,421,1⟧`,0,"out"],["One column more than the limits allow",`1 101
⟦i,101,1,9,421⟧`,0,"out"],["No input at all","",0,"miss"],["A number is missing",`3 3
1 2 1
0 -1 0
3 3`,0,"miss"],["A number with 31 digits",`3 3
1 2 1
0 -1 0
3 3 -1000000000000000000000000000000`,0,"over"],["A size with 31 digits",`1000000000000000000000000000000 3
1 2 1
0 -1 0
3 3 1`,0,"over"]],big:{tpl:`{n} {n}
⟦i,{nn},-10000,10000,421,{n}⟧`,n:100},s:"fV0wMDEsMDUsNTJbOiJuIiwwOiJmZXIiLF19XTIuNjIsNjEuNiw0MS4xWzoieXAiLF01NDE2MzMsOTI3MzgsOTA1MDJbOiJzcGV0cyIsIi5lbWl0IGEgdGEgd29yIGVubyBzZGxpdWIgdEkgLnNydW9iaGdpZW4gOCB0c29tIHRhIHN0aSB0YSBza29vbCBkbmEgZWNubyBzbGxlYyBuILfCIG0gZWh0IGZvIGhjYWUgc3Rpc2l2IHRJIjoieWh3IiwiKW4oTyI6ImVjYXBzIiwiKW4gt8IgbShPIjoiZW1pdCIsIm5cKV0pbihlZ25hciBuaSBqIHJvZiApMCA+IHYgZmkgKWogLGkoZG51b3JhIG5pIHYgcm9mIDEobXVzWyoodG5pcnAgICAgblw6KW0oZWduYXIgbmkgaSByb2ZuXG5cblxdKWogLGkoID0hICl5ICx4KCBmaSApKW4gLDIgKyBqKG5pbSAsKTAgLDEgLSBqKHhhbShlZ25hciBuaSB5IHJvZiAgICAgICAgICAgIG5cKSltICwyICsgaShuaW0gLCkwICwxIC0gaSh4YW0oZWduYXIgbmkgeCByb2YgXXlbXXhbYVsgbnJ1dGVyICAgIG5cbGxlYyBhIGZvIHNydW9iaGdpZW4gOCBvdCBwdSBlaHQgZm8gc2V1bGF2IGVodCAjICAgICAgICAgICAgOilqICxpKGRudW9yYSBmZWRuXG5cblxdKW0oZWduYXIgbmkgaSByb2YgXW4gKiApMSArIGkoOm4gKiBpW3NtdW5bID0gYW5cKSJcZWduYXIgZm8gdHVvIHNpIHJlYm11biBhIlwocm9yckVldWxhViBlc2lhciAgICBuXDo0KiowMSA+IClzbXVuKHhhbSBybyA0KiowMS0gPCApc211bihuaW0gZmluXCkiXGdub3J3IHNpIGV6aXMgZWh0Ilwocm9yckVldWxhViBlc2lhciAgICBuXDopbiAqIG0gPT0gKXNtdW4obmVsIGRuYSAwMDEgPTwgbiA9PCAxIGRuYSAwMDEgPTwgbSA9PCAxKCB0b24gZmluXCkpXTIgKyBuICogbToyW2F0YWQgLHRuaShwYW0odHNpbCA9IHNtdW5uXCldMVthdGFkKHRuaSAsKV0wW2F0YWQodG5pID0gbiAsbW5cKSh0aWxwcy4pKGRhZXIubmlkdHMuc3lzID0gYXRhZG5cblxzeXMgdHJvcG1pIjoiYyIsImxsZWMgaGNhZSBmbyBzcnVvYmhnaWVuIGVodCB0YSBrb29MIjoidCJ7WzoidHNpbCJ7"}};
